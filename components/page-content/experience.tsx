"use client";
import { motion } from "framer-motion";
import BlueprintCard from "@/components/ui/BlueprintCard";
import ExperienceCard from "@/components/sections/ExperienceCard";
import { experiences } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export default function ExperienceContent() {
  const [current, ...previous] = experiences;

  return (
    <div className="min-h-screen pt-24 pb-28 px-4 md:pl-32 md:pr-12 max-w-[90rem] mx-auto">
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-8 md:mb-12 border-b border-blue-500/30 pb-4"
      >
        <h1 className="text-2xl md:text-4xl font-bold text-white tracking-widest uppercase">
          Career Blueprint
        </h1>
        <div className="flex justify-between items-end mt-2">
          <p className="text-xs font-mono text-blue-200">CONTACT: MARNIN AUDU</p>
          <div className="text-xs font-mono text-blue-200 border border-blue-500/30 px-2 py-1">
            SCALE 1:1 REV A
          </div>
        </div>
      </motion.header>

      <section aria-labelledby="professional-experience" className="mb-12">
        <h2 id="professional-experience" className="text-sm font-mono text-blue-100 tracking-widest uppercase mb-4">
          Professional experience
        </h2>
        <div className="space-y-6">
          <ExperienceCard experience={current} index={0} />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {previous.map((exp, index) => (
              <ExperienceCard key={exp.id} experience={exp} index={index + 1} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="education" className="mb-6">
        <h2 id="education" className="text-sm font-mono text-blue-100 tracking-widest uppercase mb-4">Education</h2>
        <BlueprintCard className="bg-blue-900/20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="p-4 rounded-full bg-blue-500/10 border border-blue-400/30 shrink-0">
              <GraduationCap size={32} className="text-blue-200" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-white">AIR FORCE INSTITUTE OF TECHNOLOGY, KADUNA</h3>
              <p className="text-blue-100 font-mono text-sm mt-1">BSc COMPUTER SCIENCE</p>
              <p className="text-blue-100 font-mono text-xs mt-1">2021–2024 · CGPA: 4.40/5.00</p>
            </div>
          </div>
        </BlueprintCard>
      </section>
    </div>
  );
}
