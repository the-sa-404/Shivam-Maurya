"use client";

import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1, // Smoothness intensity (0.05 = ultra smooth, 0.1 = snappy)
        duration: 1.2, // Scroll animation duration (seconds)
        smoothWheel: true, // Mouse wheel smoothing enable
      }}
    >
      {children}
    </ReactLenis>
  );
}
