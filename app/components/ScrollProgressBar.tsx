"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgressBar() {
  // For page scroll tracking
  const { scrollYProgress } = useScroll();

  // Add Spring physics for smooth sudden jumps
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-zinc-100 origin-left z-50 pointer-events-none"
    />
  );
}
