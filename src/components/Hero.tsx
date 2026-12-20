"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import { useContent } from "@/i18n";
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
  const { heroRoles, heroTagline, site, ui } = useContent();
  return (
    <section id="top" className="relative isolate flex min-h-svh items-center overflow-hidden">
      {/* Background: dotted grid + two slowly floating gradient lights (pure CSS, see globals.css) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="light-a absolute -top-24 -left-16 size-[22rem] rounded-full bg-accent/30 blur-[80px] will-change-transform sm:-top-40 sm:left-[10%] sm:size-[36rem] sm:blur-[110px]" />
        <div className="light-b absolute -right-16 -bottom-24 size-[20rem] rounded-full bg-accent-2/30 blur-[80px] will-change-transform sm:right-[8%] sm:-bottom-48 sm:size-[34rem] sm:blur-[110px]" />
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
          {ui.heroBadge}
        </motion.p>

        {/* One heading with my name and role, so search engines read "Bayan, full-stack developer" */}
        <h1>
          <motion.span variants={item} className="block text-[2.6rem] leading-tight font-semibold tracking-tight sm:text-7xl">
            {ui.heroHello} {site.firstName}.
          </motion.span>
          <motion.span variants={item} className="mt-3 block min-h-[1.3em] text-[clamp(1.25rem,6.4vw,1.5rem)] font-semibold tracking-tight whitespace-nowrap sm:mt-4 sm:text-5xl">
            <TypingRoles phrases={heroRoles} />
          </motion.span>
        </h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {heroTagline} {ui.heroTaglineEnd}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            {ui.heroSeeWork}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <Mail className="size-4" />
            {ui.heroContact}
          </a>
          <div className="flex items-center gap-1 sm:ms-2">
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
        aria-label={ui.scrollToAbout}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted hover:text-fg sm:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.2 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut" } }}
      >
        <ChevronDown className="size-6" />
      </motion.a>
    </section>
  );
}
