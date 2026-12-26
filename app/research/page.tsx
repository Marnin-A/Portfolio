import type { Metadata } from "next";
import BlueprintCard from "@/components/ui/BlueprintCard";

export const metadata: Metadata = {
  title: "Marnin Audu | Research",
  description: "Undergraduate computing research and interests in resource allocation, cloud infrastructure, and reliable AI-intensive systems.",
};

const interests = [
  "Distributed systems reliability",
  "Cloud resource allocation",
  "Infrastructure for AI workloads",
  "Energy-efficient computing",
  "Service resilience under peak demand",
  "Infrastructure security",
];

export default function ResearchPage() {
  return (
    <article className="min-h-screen pt-24 pb-28 px-6 md:pl-32 md:pr-12 max-w-6xl mx-auto">
      <header className="border-b border-blue-300/30 mb-8 pb-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-widest text-white uppercase">Research</h1>
        <p className="mt-3 text-blue-100 max-w-3xl leading-relaxed">I am interested in reliable and resource-efficient infrastructure, particularly as people and automated workloads share more of the same computing resources.</p>
      </header>
      <div className="grid gap-6">
        <BlueprintCard>
          <p className="text-blue-100 font-mono text-xs uppercase mb-3">Undergraduate research · 2024</p>
          <h2 className="text-2xl font-bold text-white mb-3">Host Configuration-Agnostic Task Scheduling</h2>
          <p className="text-blue-100 leading-relaxed mb-4">During my BSc in Computer Science at the Air Force Institute of Technology, Kaduna, I investigated whether a single training dataset could support task scheduling across different cloud and fog host configurations.</p>
          <p className="text-blue-100 leading-relaxed">Building on HunterPlus, I normalized CPU utilization, memory use and power consumption data to train a convolutional neural network. The study explored approaches to resource allocation and energy efficiency across heterogeneous hosts.</p>
        </BlueprintCard>
        <BlueprintCard>
          <p className="text-blue-100 font-mono text-xs uppercase mb-3">Planned public experiment · 2027</p>
          <h2 className="text-2xl font-bold text-white mb-3">Can automated retries delay service recovery?</h2>
          <p className="text-blue-100 leading-relaxed">I plan to investigate how automated background jobs and interactive user requests compete for shared capacity during a dependency slowdown. The experiment will compare retry strategies using synthetic workloads, measuring tail latency, job completion and recovery time. Results are not yet available.</p>
        </BlueprintCard>
        <BlueprintCard>
          <h2 className="text-xl font-bold text-white mb-4">Research interests</h2>
          <ul className="flex flex-wrap gap-2">
            {interests.map((interest) => <li key={interest} className="border border-blue-300/40 rounded px-3 py-2 text-sm text-blue-100">{interest}</li>)}
          </ul>
        </BlueprintCard>
      </div>
    </article>
  );
}
