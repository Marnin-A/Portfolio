"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";
import BlueprintCard from "@/components/ui/BlueprintCard";
import { caseStudies } from "@/lib/case-studies";

export default function Home() {
  return (
    <>
    <div className="flex min-h-screen flex-col items-center justify-center p-4 md:pl-24 pb-24 lg:pb-4 relative z-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-5xl min-h-[450px] aspect-[4/5] lg:aspect-video relative"
      >
        {/* Main Blueprint Container */}
        <div className="absolute inset-0 border-2 border-white/20 rounded-3xl bg-[#1e40af]/10 backdrop-blur-sm overflow-hidden">
           {/* Inner Border (Offset) */}
           <div className="absolute inset-3 border border-blue-400/30 rounded-2xl"></div>
           
           {/* Top Info Tag */}
           <div className="absolute hidden lg:block top-8 left-1/2 -translate-x-1/2 flex flex-col items-start border-l border-blue-400/50 pl-2">
              <span className="text-[10px] font-mono text-white/80">100</span>
              <div className="text-xs font-bold text-white tracking-widest">NEXDISCOVERY</div>
              <div className="text-[10px] text-blue-100">Mar 2026 – Present</div>
              <div className="text-[10px] text-white/80">SOFTWARE ENGINEER (CONTRACT)</div>
           </div>

           {/* Content Area */}
           <div className="relative h-full flex flex-col lg:flex-row items-center justify-center p-6 lg:pr-12 lg:pl-24 gap-8 lg:gap-12 overflow-visible">
              
              <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12">
                 {/* Profile Picture with Dimensions */}
                 <div className="relative">
                    {/* Top Dim */}
                    <div className="absolute -top-6 left-0 right-0 flex justify-center">
                       <div className="h-[1px] w-full bg-white/30 relative top-1/2"></div>
                       <div className="bg-[#1e40af] px-2 text-[10px] text-white">60</div>
                    </div>
                    
                    {/* Left Dim */}
                    <div className="absolute top-0 -left-6 bottom-0 flex flex-col justify-center">
                       <div className="w-[1px] h-full bg-white/30 relative left-1/2"></div>
                       <div className="bg-[#1e40af] py-1 text-[10px] text-white -rotate-90">85</div>
                    </div>

                     {/* Bottom Dim */}
                    <div className="hidden md:flex absolute -bottom-6 left-0 right-0 justify-center">
                       <div className="h-[1px] w-full bg-white/30 relative top-1/2"></div>
                       <div className="bg-[#1e40af] px-2 text-[10px] text-white">100</div>
                    </div>

                    <div className="relative w-32 h-32 lg:w-56 lg:h-56 border-2 border-white/80 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                       {/* Corner Brackets */}
                       <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-white"></div>
                       <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-white"></div>
                       <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-white"></div>
                       <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-white"></div>
                       
                       
                       <Image 
                         src="/images/marnin-studio-symbol-ivory.svg"
                         alt="Marnin Studio Calibration Mark"
                         fill 
                         unoptimized
                         className="object-contain p-5 md:p-9"
                       />
                    </div>
                 </div>

                  {/* Text Content */}
                 <div className="space-y-1 text-center lg:text-left">
                    <h1 className="text-4xl lg:text-5xl xl:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200" style={{ fontFamily: "Arial, sans-serif" }}>
                      MARNIN AUDU
                    </h1>
                    <h2 className="text-base lg:text-xl xl:text-2xl text-white tracking-[0.15em] font-light">
                      SOFTWARE & PLATFORM ENGINEER
                    </h2>
                    
                    <p className="lg:hidden text-xs font-mono text-blue-100 pt-1">NexDiscovery · Mar 2026 – Present</p>
                    <div className="pt-5 lg:pt-8">
                       <p className="font-handwriting text-xl md:text-2xl text-white/90 italic" style={{ fontFamily: "cursive" }}>
                         I build software and the infrastructure that keeps it running.
                       </p>
                    </div>

                     {/* Side Notes */}
                    <div className="hidden lg:block pt-4 text-[10px] text-blue-100 font-mono space-y-1 md:pl-4 md:border-l border-blue-500/30 flex flex-col items-center md:items-start">
                       <p>• Cloud infrastructure & release engineering</p>
                       <p>• Observability & systems reliability</p>
                       <p>• Full-stack product development</p>
                    </div>
                 </div>
              </div>

           </div>

           {/* Footer */}
           <div className="absolute hidden md:block -bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center z-[999999]">
              <span className="text-xs font-mono text-white/80 tracking-widest">HOME PAGE LAYOUT - SCALE 1:1</span>
           </div>
           
           {/* Left/Right external rulers */}
           <div className="absolute top-0 bottom-0 left-2 w-[1px] bg-white/20"></div>
           <div className="absolute top-0 bottom-0 right-2 w-[1px] bg-white/20"></div>

           {/* Info Box - Bottom Left */}
           <section
             aria-labelledby="engineering-focus"
             className="absolute hidden lg:block bottom-8 left-12 font-mono text-[10px] leading-tight text-blue-100"
           >
              <h2 id="engineering-focus" className="font-bold text-white mb-1">ENGINEERING FOCUS</h2>
              <ul role="list">
                {[
                  "AWS & Linux infrastructure",
                  "Automated testing, scanning & deployment",
                  "Monitoring & database recovery validation",
                  "BSc Computer Science · 4.40/5.00",
                  "Research: resilient cloud systems",
                ].map((focus) => (
                  <li
                    key={focus}
                    tabIndex={0}
                    className="flex h-[18px] w-fit cursor-zoom-in items-center rounded-sm leading-none motion-safe:transition-[font-size,color] duration-150 hover:text-base hover:text-white focus-visible:text-base focus-visible:text-white focus-visible:outline-1 focus-visible:outline-white"
                  >
                    • {focus}
                  </li>
                ))}
              </ul>
           </section>

        </div>

           {/* Social Media - Bottom Right */}
           <div className="absolute -bottom-12 lg:bottom-8 right-12 flex gap-4 pointer-events-auto">
              <a href="https://github.com/Marnin-A" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                <Github/>
              </a>
              <a href="https://www.linkedin.com/in/marnin-a-agyubok/" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <Linkedin/>
              </a>
               <a href="mailto:msmaudu@gmail.com" className="text-blue-300 hover:text-white transition-colors">
                <span className="sr-only">Email</span>
                <Mail/>
              </a>
              <a href="https://twitter.com/marnin_a" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <Twitter/>
              </a>
           </div>
      </motion.div>
      <a href="#selected-work" className="mt-16 lg:mt-0 lg:absolute lg:bottom-4 lg:left-1/2 lg:-translate-x-1/2 flex items-center gap-2 text-blue-100 text-xs font-mono hover:text-white focus-visible:outline-2 focus-visible:outline-white rounded px-2 py-1">
        SELECTED WORK <ArrowDown size={16} />
      </a>
    </div>
    <section id="selected-work" aria-labelledby="selected-work-title" className="scroll-mt-8 min-h-[50vh] max-w-6xl mx-auto px-6 md:pl-32 md:pr-12 pt-12 pb-28 border-t border-blue-300/30">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <h2 id="selected-work-title" className="text-2xl md:text-4xl font-bold text-white tracking-widest uppercase">Selected work</h2>
        <Link href="/projects" className="flex gap-2 items-center text-sm font-mono text-blue-100 hover:text-white">ALL PROJECTS <ArrowUpRight size={16} /></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {caseStudies.map((study) => (
          <Link key={study.slug} href={`/projects/${study.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-white rounded-xl">
            <BlueprintCard className="h-full">
              <p className="text-blue-100 text-xs font-mono uppercase mb-2">{study.category}</p>
              <h3 className="text-xl font-bold text-white flex justify-between gap-4">{study.title}<ArrowUpRight className="shrink-0" size={20} /></h3>
              <p className="text-blue-100 text-sm leading-relaxed mt-3">{study.summary}</p>
            </BlueprintCard>
          </Link>
        ))}
        <Link href="/research" className="group block focus-visible:outline-2 focus-visible:outline-white rounded-xl">
          <BlueprintCard className="h-full">
            <p className="text-blue-100 text-xs font-mono uppercase mb-2">Research</p>
            <h3 className="text-xl font-bold text-white flex justify-between gap-4">Host Configuration-Agnostic Task Scheduling<ArrowUpRight className="shrink-0" size={20} /></h3>
            <p className="text-blue-100 text-sm leading-relaxed mt-3">Undergraduate research into resource allocation and energy efficiency across cloud and fog hosts.</p>
          </BlueprintCard>
        </Link>
      </div>
    </section>
    </>
  );
}
