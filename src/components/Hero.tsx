"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { heroRoles, heroTagline, site } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { TypingRoles } from "./TypingRoles";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease } },
};

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      {/* Background: dotted grid + two slowly drifting gradient lights */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <motion.div
          className="absolute -top-32 left-1/4 size-[32rem] rounded-full bg-accent/25 blur-3xl"
          animate={{ x: [0, 80, -40, 0], y: [0, 40, 80, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-1/5 -bottom-40 size-[28rem] rounded-full bg-accent-2/25 blur-3xl"
          animate={{ x: [0, -60, 40, 0], y: [0, -50, -20, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-6xl px-6 pt-24 pb-16"
      >
        <motion.p variants={item} className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-elevated/60 px-4 py-1.5 text-sm text-muted backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Open to freelance projects
        </motion.p>

        <motion.h1 variants={item} className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Hi, I&apos;m {site.firstName}.
        </motion.h1>

        <motion.p variants={item} className="mt-4 min-h-[1.3em] text-3xl font-semibold tracking-tight sm:text-5xl">
          <TypingRoles phrases={heroRoles} />
        </motion.p>

        <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {heroTagline} From the database and API to the interface people use every day.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            See my work
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <Mail className="size-4" />
            Get in touch
          </a>
          <div className="flex items-center gap-1 sm:ml-2">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
              <GitHubIcon />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-fg">
              <LinkedInIcon />
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-fg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
      >
        <ChevronDown className="size-6" />
      </motion.a>
    </section>
  );
}
