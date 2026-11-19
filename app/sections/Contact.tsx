"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

const CONTACT_INFO = {
  email: "sm21082007@gmail.com", // Apna email yahan update karein
  location: "Uttar Pradesh, India (Remote Available)",
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/sm21082007/" },
    { name: "GitHub", url: "https://github.com/the-sa-404" },
    { name: "X", url: "https://x.com/the_sa_404" },
    { name: "Instagram", url: "https://www.instagram.com/the_sa_404/" },
  ],
};

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CONTACT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Web3Forms Access Key (.env.local se aayegi)
    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY"
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Side: Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              Get in Touch
            </p>
            <h2 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Let&apos;s Talk
            </h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-400 md:text-base">
              Have a project in mind, need a full-stack web app, or just want
              to connect? Drop a message and I&apos;ll get back to you soon.
            </p>

            {/* Direct Info Cards */}
            <div className="mt-8 space-y-4">
              {/* Email with Copy Action */}
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-200">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-sans text-sm text-white hover:underline"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-neutral-200">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                    Location
                  </p>
                  <p className="font-sans text-sm text-white">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="mb-3 font-mono text-xs text-neutral-500">
              Connect elsewhere
            </p>
            <div className="flex flex-wrap gap-3">
              {CONTACT_INFO.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 font-mono text-xs text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Side: Web3Forms Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-sm md:p-8"
          >
            {/* Optional Web3Forms Custom Email Subject & Honeypot Spam Protection */}
            <input
              type="hidden"
              name="subject"
              value="New Portfolio Inquiry — Shivam Maurya"
            />
            <input
              type="checkbox"
              name="botcheck"
              className="hidden"
              style={{ display: "none" }}
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Name Input */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-xs text-neutral-400"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-neutral-950/70 px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-white/40"
                />
              </div>

              {/* Email Input */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs text-neutral-400"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-xl border border-white/10 bg-neutral-950/70 px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-white/40"
                />
              </div>
            </div>

            {/* Project / Topic Input */}
            <div className="mt-5">
              <label
                htmlFor="topic"
                className="mb-2 block font-mono text-xs text-neutral-400"
              >
                Subject / Service
              </label>
              <input
                id="topic"
                name="topic"
                type="text"
                placeholder="Website Development, UI/UX, or Collaboration"
                className="w-full rounded-xl border border-white/10 bg-neutral-950/70 px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-white/40"
              />
            </div>

            {/* Message Textarea */}
            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs text-neutral-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                placeholder="Tell me a bit about your project or idea..."
                className="w-full resize-none rounded-xl border border-white/10 bg-neutral-950/70 px-4 py-3 font-sans text-sm text-white placeholder-neutral-600 outline-none transition-colors focus:border-white/40"
              />
            </div>

            {/* Submit Button & Status Feedback */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-mono text-xs font-semibold text-black transition-all duration-200 hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="h-3.5 w-3.5" />
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="font-mono text-xs text-emerald-400">
                  Message sent! I&apos;ll reply soon.
                </p>
              )}

              {status === "error" && (
                <p className="font-mono text-xs text-red-400">
                  Something went wrong. Please try again or email directly.
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}