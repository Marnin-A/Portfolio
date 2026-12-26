import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import BlueprintCard from "@/components/ui/BlueprintCard";
import { caseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  return study ? { title: `${study.title} | Marnin Audu`, description: study.summary } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return (
    <article className="min-h-screen px-6 md:pl-32 md:pr-12 pt-24 pb-28 max-w-6xl mx-auto">
      <Link href="/projects" className="inline-flex items-center gap-2 mb-8 text-blue-100 hover:text-white font-mono text-sm"><ArrowLeft size={16} /> All projects</Link>
      <header className="border-b border-blue-300/30 pb-8 mb-8">
        <p className="text-blue-100 font-mono uppercase text-sm mb-3">{study.category}</p>
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{study.title}</h1>
        <p className="text-blue-100 text-lg max-w-3xl">{study.summary}</p>
        <div className="flex flex-wrap gap-2 mt-6">
          {study.technologies.map((technology) => <span key={technology} className="border border-blue-300/40 rounded px-3 py-1 text-xs text-blue-100 font-mono">{technology}</span>)}
        </div>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {study.sections.map((section) => (
          <BlueprintCard key={section.title} className="h-full">
            <h2 className="font-bold text-xl text-white mb-3">{section.title}</h2>
            <p className="text-blue-100 leading-relaxed">{section.body}</p>
          </BlueprintCard>
        ))}
      </div>
      <Link className="inline-block mt-8 text-blue-100 underline hover:text-white" href="https://nexdiscovery.com" target="_blank" rel="noopener noreferrer">Visit NexDiscovery</Link>
    </article>
  );
}
