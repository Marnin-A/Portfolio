"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ClipboardList, FolderGit2, FileText, FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Experience", href: "/experience", icon: ClipboardList },
  { name: "Projects", href: "/projects", icon: FolderGit2 },
  { name: "Research", href: "/research", icon: FlaskConical },
  { name: "Articles", href: "/articles", icon: FileText },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="fixed bottom-4 left-4 right-4 z-50 md:hidden">
      <div className="flex justify-around items-center p-2 bg-[#1e40af]/90 backdrop-blur-xl border border-blue-400/30 rounded-2xl shadow-lg shadow-blue-900/50">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`));
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 min-w-0 min-h-12 gap-1 rounded-xl focus-visible:outline-2 focus-visible:outline-white transition-all duration-300",
                isActive
                  ? "text-white bg-blue-500/20 shadow-[0_0_10px_rgba(37,99,235,0.3)] border border-blue-400/50"
                  : "text-blue-100 hover:text-white"
              )}
            >
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              <span aria-hidden="true" className="text-[10px] leading-tight">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
