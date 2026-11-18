"use client";

import Image from "next/image";
import { motion } from "motion/react";

export interface ProjectItem {
  id: string;
  title: string;
  image: string;      // e.g., "/projects/the-summaries.png"
  liveUrl: string;    // Project link
  tag?: string;       // Optional: e.g., "Full Stack" ya "2026"
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.55,
          delay: index * 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04]"
      >
        {/* Project Image Wrapper */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {project.tag && (
            <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-[11px] text-neutral-300 backdrop-blur-md">
              {project.tag}
            </span>
          )}
        </div>
  
        {/* Card Footer: Title + View Button */}
        <div className="flex items-center justify-between gap-4 p-5">
          <h3 className="font-sans text-lg font-medium tracking-tight text-white">
            {project.title}
          </h3>
  
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-black"
          >
            <span>View Project</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </motion.article>
    );
}