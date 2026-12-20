"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { useContent } from "@/i18n";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { timeline, ui } = useContent();
  const ref = useRef<HTMLOListElement>(null);
  // The timeline line draws itself as you scroll through the section
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading eyebrow={ui.experienceEyebrow} title={ui.experienceTitle} />

      <ol ref={ref} className="relative ms-4 max-w-3xl sm:ms-6">
        <div aria-hidden="true" className="absolute top-2 bottom-2 start-0 w-px bg-line" />
        <motion.div
          aria-hidden="true"
          className="absolute top-2 bottom-2 start-0 w-px origin-top bg-linear-to-b from-accent to-accent-2"
          style={{ scaleY }}
        />

        {timeline.map((entry, i) => {
          const Icon = entry.kind === "work" ? Briefcase : GraduationCap;
          return (
            <li key={entry.title} className="relative pb-14 ps-10 last:pb-0 sm:ps-12">
              <motion.span
                className="absolute top-0.5 -start-4 grid size-8 place-items-center rounded-full border border-line bg-elevated text-accent"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.05 * i }}
              >
                <Icon className="size-4" />
              </motion.span>

              <Reveal y={16}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-semibold">{entry.title}</h3>
                  {"period" in entry && entry.period && (
                    <span className="font-mono text-xs text-accent">{entry.period}</span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-muted">{entry.org}</p>
                <p className="mt-3 leading-relaxed text-muted">{entry.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
