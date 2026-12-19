"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { useContent } from "@/i18n";
import { Reveal } from "./Reveal";

export function Contact() {
  const { contact, site, ui } = useContent();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-elevated px-6 py-16 text-center sm:px-16">
          <motion.div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative">
            <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">{ui.contactEyebrow}</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">{contact.heading}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{contact.text}</p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <motion.a
                href={`mailto:${site.email}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-7 py-3.5 font-medium text-white shadow-lg shadow-accent/25"
              >
                <Mail className="size-4" />
                {ui.emailMe}
              </motion.a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-line px-4 py-3.5 font-mono text-xs break-all text-muted transition-colors hover:border-accent hover:text-fg sm:px-5 sm:text-sm"
              >
                {site.email}
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? "check" : "copy"}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                  </motion.span>
                </AnimatePresence>
                <span className="sr-only" aria-live="polite">
                  {copied ? ui.emailCopied : ui.copyEmail}
                </span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
