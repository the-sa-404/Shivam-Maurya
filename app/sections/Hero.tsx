"use client";

import Image from "next/image";
import Icon from "../../public/shivam.png";
import { Download, ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-12 px-6 py-24 lg:flex-row lg:justify-between lg:py-0"
    >
      {/* Left Content Column */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full flex-col items-start lg:w-[55%] "
      >
        {/* Live Status Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-neutral-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>Developing &amp; Designing</span>
        </div>

        {/* Main Heading */}
        <h1 className="mt-6 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Hi, I&apos;m Shivam Maurya.
        </h1>

        {/* Developer-Focused Bio (Replace with your own words anytime) */}
        <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-neutral-400 md:text-lg">
          A full-stack developer and interface designer building fast, scalable
          web applications with Next.js, MERN Stack, and clean aesthetics look.
        </p>

        {/* Action Links */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#works"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 font-mono text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.02] hover:bg-neutral-200"
          >
            <span>View Work</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href="/resume.pdf"
            download="Shivam_Maurya_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs font-medium text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.08]"
          >
            <Download className="h-4 w-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </motion.div>

      {/* Right Visual Column */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full items-center justify-center lg:w-[45%]" // change here
      >
        <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[440px]">
          <Image
            src={Icon}
            alt="Shivam Maurya Developer Illustration"
            priority
            className="h-auto w-full object-contain drop-shadow-[0_0_35px_rgba(255,255,255,0.06)] border border-white/15 bg-white/3 transition-colors duration-200 hover:border-white/40 rounded-2xl"
          />
        </div>
      </motion.div>
    </section>
  );
}