"use client";

import { motion } from "framer-motion";
import { Briefcase, Mail } from "lucide-react";
import Image from "next/image";
import { about, site, skillGroups, skillLevels } from "@/data/content";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow="About" title="Let me introduce myself." />

      <div className="grid gap-14 lg:grid-cols-[280px_1fr]">
        <Reveal className="mx-auto lg:mx-0">
          <div className="relative size-56 sm:size-64">
            <motion.div
              aria-hidden="true"
              className="absolute -inset-1 rounded-full bg-[conic-gradient(from_0deg,var(--accent),var(--accent-2),var(--accent))] opacity-80 blur-[2px]"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <Image
              src={`${basePath}/images/profile-pic.jpg`}
              alt={`Portrait of ${site.name}`}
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

          <div className="mt-10 space-y-5">
            {skillLevels.map((s, i) => (
              <Reveal key={s.label} delay={0.1 * i}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium">{s.label}</span>
                  <span className="font-mono text-muted">{s.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-line">
                  <motion.div
                    className="h-full rounded-full bg-linear-to-r from-accent to-accent-2"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 + 0.15 * i }}
                  />
                </div>
              </Reveal>
            ))}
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
