"use client";

import { ArrowUp } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sm21082007/" },
  { label: "GitHub", href: "https://github.com/the-sa-404" },
  { label: "X", href: "https://x.com/the_sa_404" },
  { label: "Instagram", href: "https://www.instagram.com/the_sa_404/" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-white/[0.01]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Top Row: Brand, Navigation & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand Info */}
          <div>
            <a
              href="#about"
              className="font-sans text-lg font-semibold tracking-tight text-white"
            >
              Shivam Maurya
            </a>
            <p className="mt-1 font-mono text-xs text-neutral-400">
              Full-Stack Developer &amp; UI Designer
            </p>
          </div>

          {/* Section Navigation Links */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs text-neutral-400 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-neutral-300 transition-colors duration-200 hover:border-white/30 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Row: Copyright & Socials */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-neutral-500">
            &copy; 2026 Shivam Maurya. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-neutral-400 transition-colors duration-200 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}