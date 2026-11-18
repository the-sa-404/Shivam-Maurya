"use client";

import { motion } from "motion/react";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04]"
    >
      <div>
        {/* Top Row: Icon + Index Number */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-200 transition-colors duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
            {service.icon}
          </div>
          <span className="font-mono text-xs text-neutral-500">
            0{index + 1}
          </span>
        </div>

        {/* Service Title & Description */}
        <h3 className="font-sans text-xl font-medium tracking-tight text-white">
          {service.title}
        </h3>
        <p className="mt-2.5 font-sans text-sm leading-relaxed text-neutral-400">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}