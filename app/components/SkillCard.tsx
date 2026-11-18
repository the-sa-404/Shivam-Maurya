"use client";

import { motion } from "motion/react";

export interface SkillCategory {
    id: string;
    title: string;
    subtitle: string;
    skills: string[];
}
  
interface SkillCardProps {
    category: SkillCategory;
    index: number;
}

export default function SkillCard({ category, index }: SkillCardProps) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.5,
          delay: index * 0.12, // Har card thode stagger delay ke saath aayega
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04]"
      >
        <div>
          {/* Card Header */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-sans text-xl font-medium tracking-tight text-white">
                {category.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-neutral-400">
                {category.subtitle}
              </p>
            </div>
            <span className="font-mono text-xs text-neutral-500">
              0{index + 1}
            </span>
          </div>
  
          {/* Skills Pills / Badges */}
          <div className="flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-white/10 bg-neutral-900/80 px-3 py-1.5 font-mono text-xs text-neutral-300 transition-all duration-200 group-hover:border-white/15 hover:!border-white/40 hover:!text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    );
}