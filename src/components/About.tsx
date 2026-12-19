"use client";

import { motion } from "framer-motion";
import { Briefcase, Mail } from "lucide-react";
import Image from "next/image";
import { useContent } from "@/i18n";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Strengths } from "./Strengths";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function About() {
  const { about, site, skillGroups, ui } = useContent();
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow={ui.aboutEyebrow} title={ui.aboutTitle} />

      <div className="grid gap-14 lg:grid-cols-[280px_1fr]">
        <Reveal className="mx-auto lg:mx-0">
          <div className="relative mx-auto size-56 sm:size-64 lg:mx-0">
            <motion.div
              aria-hidden="true"
              className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent))] opacity-80 blur-[2px]"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <Image
              src={`${basePath}/images/profile-pic.jpg`}
              alt={`${ui.portraitOf} ${site.name}`}
              width={256}
              height={256}
              priority
              className="relative size-full rounded-full border-4 border-bg object-cover"
            />
          </div>

          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex items-center gap-3 text-muted">
              <Briefcase className="size-4 text-accent" />
              {site.title}
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 text-accent" />
              <a href={`mailto:${site.email}`} className="text-muted underline-offset-4 hover:text-fg hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </Reveal>

        <div>
          <Reveal delay={0.1}>
            {about.intro.map((p) => (
              <p key={p.slice(0, 24)} className="mb-5 text-lg leading-relaxed text-muted first:text-fg">
                {p}
              </p>
            ))}
          </Reveal>

          <div className="mt-10">
            <Strengths />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <Reveal>
              <h3 className="mb-4 font-mono text-xs tracking-widest text-muted uppercase">{group.label}</h3>
            </Reveal>
            <Stagger className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <StaggerItem key={skill}>
                  <span className="inline-block rounded-full border border-line bg-elevated px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent">
                    {skill}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        ))}
      </div>
    </section>
  );
}
