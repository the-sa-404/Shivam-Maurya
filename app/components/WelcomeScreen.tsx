"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// Testing ke liye isse false rakhein, production mein true kar dein
const SHOW_ONCE_PER_SESSION = false;

const TIMING = {
  textEntry: 0.5,     // Text ke upar aane ki speed (seconds)
  readHold: 500,     // Text poora dikhne ke baad kitni der ruke (ms)
  curtainExit: 0.5,   // Curtain ke upar slide hone ki speed (seconds)
};

export default function WelcomeScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showWelcome, setShowWelcome] = useState(true);
  const [textRevealed, setTextRevealed] = useState(false);

  useEffect(() => {
    if (SHOW_ONCE_PER_SESSION && sessionStorage.getItem("hasVisited")) {
      setShowWelcome(false);
    }
  }, []);

  // Ye timer TABHI chalega jab text poori tarah screen par aa chuka hoga
  useEffect(() => {
    if (!textRevealed) return;

    const timer = setTimeout(() => {
      setShowWelcome(false);
      if (SHOW_ONCE_PER_SESSION) {
        sessionStorage.setItem("hasVisited", "true");
      }
    }, TIMING.readHold);

    return () => clearTimeout(timer);
  }, [textRevealed]);

  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <motion.div
            key="welcome-overlay"
            initial={{ y: 0 }}
            exit={{
              y: "-100%",
              transition: {
                duration: TIMING.curtainExit,
                ease: [0.76, 0, 0.24, 1],
              },
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-(--bg) text-white"
          >
            <div className="overflow-hidden px-4 py-2">
              <motion.h1
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{
                  y: "-40%",
                  opacity: 0,
                  transition: { duration: 0.45, ease: "easeInOut" },
                }}
                transition={{
                  duration: TIMING.textEntry,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() => setTextRevealed(true)}
                className="font-sans text-3xl md:text-5xl font-medium tracking-tight"
              >
                Hi, namaste 🙏
              </motion.h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </>
  );
}