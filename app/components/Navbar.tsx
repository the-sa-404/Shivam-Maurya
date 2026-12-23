"use client";

import { useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Works", href: "#works" },
  { name: "Services", href: "#services" },
];

const LOK_URL = "https://the-lok.vercel.app";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50 && !isScrolled) {
      setIsScrolled(true);
    } else if (latest <= 50 && isScrolled) {
      setIsScrolled(false);
    }
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col items-center px-4 pt-4 pointer-events-none">
      {/* Click-outside Backdrop (Mobile only) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-auto md:hidden bg-black/20 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      {/* Main Floating Pill Bar */}
      <motion.nav
        initial={false}
        animate={{
          width: isScrolled ? "min(90%, 1024px)" : "100%",
          y: isScrolled ? 8 : 0,
          borderRadius: isScrolled ? "16px" : "14px",
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 28,
          mass: 0.8,
        }}
        className={`relative z-10 pointer-events-auto flex items-center justify-between px-5 py-3 transition-colors duration-300 ${
          isScrolled || isOpen
            ? "bg-neutral-900/85 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="text-sm font-semibold tracking-tight text-white hover:opacity-80 transition-opacity"
        >
          SHIVAM MAURYA
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Subtle Vertical Divider */}
          <span className="h-4 w-px bg-white/10" aria-hidden="true" />

          {/* Distinct LOK Pill Link */}
          <a
            href={LOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-medium tracking-wide text-white transition-all hover:border-white/30 hover:bg-white/10"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            <span>LOK</span>
            <span className="text-[10px] text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
              ↗
            </span>
          </a>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors"
          >
            Let's Talk
          </Link>

          {/* Mobile Three-Dot Menu Trigger Button */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            {isOpen ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="5" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="19" cy="12" r="2" />
              </svg>
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: isScrolled ? 16 : 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            style={{ width: isScrolled ? "min(92%, 640px)" : "100%" }}
            className="relative z-10 pointer-events-auto md:hidden overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/95 p-3 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-neutral-500">↗</span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            {/* Highlighted LOK Card inside Mobile Menu */}
            <div className="mt-2 border-t border-white/10 pt-2">
              <a
                href={LOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white transition-colors hover:bg-white/10"
              >
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>
                  <div className="flex flex-col">
                    <span className="font-mono text-xs font-semibold tracking-wider">
                      LOK
                    </span>
                    <span className="text-[11px] text-neutral-400">
                      Architecture & Pre-launch Audits
                    </span>
                  </div>
                </div>
                <span className="text-xs text-neutral-300">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}