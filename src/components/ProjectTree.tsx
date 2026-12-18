"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { BookOpen, ChevronRight, Keyboard, Pizza, Truck } from "lucide-react";
import { useRef } from "react";
import { projects, site, tech } from "@/data/content";
import { categoryColor, MapLegend, scrollToProject } from "./ProjectGraph";

const icons = { book: BookOpen, truck: Truck, keyboard: Keyboard, pizza: Pizza };

/** Small-screen version of the project map: a vertical tree that fits a phone without sideways scrolling. */
export function ProjectTree() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 70%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-linear-to-br from-accent to-accent-2 text-sm font-semibold text-white shadow-lg shadow-accent/25">
          {site.firstName}
        </span>
        <p className="text-sm text-muted">{projects.length} projects, and the technologies behind each one</p>
      </div>

      <ol ref={ref} className="relative mt-2 ml-6">
        <div aria-hidden="true" className="absolute top-0 bottom-6 left-0 w-px bg-line" />
        <motion.div
          aria-hidden="true"
          className="absolute top-0 bottom-6 left-0 w-px origin-top bg-linear-to-b from-accent to-accent-2"
          style={{ scaleY }}
        />

        {projects.map((p, i) => {
          const Icon = icons[p.icon];
          return (
            <motion.li
              key={p.slug}
              className="relative pt-6 pl-9"
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              {/* branch from the trunk to the project */}
              <span aria-hidden="true" className="absolute top-[2.75rem] left-0 h-px w-9 bg-line" />

              <button
                type="button"
                onClick={() => scrollToProject(p.slug)}
                aria-label={`${p.name}: show project details`}
                className="flex w-full items-center gap-3 rounded-2xl border border-line bg-elevated p-3 text-left transition-colors active:border-accent"
              >
                <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-bg ring-2 ring-accent/60">
                  <Icon className="size-5 text-accent" aria-hidden="true" />
                  {p.status && (
                    <span className="absolute -inset-1 rounded-full border border-dashed border-accent/70" aria-hidden="true" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {p.tag}
                    {p.status ? ` · ${p.status}` : ""}
                  </span>
                </span>
                <ChevronRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
              </button>

              <ul className="mt-2.5 flex flex-wrap gap-1.5 pl-1" aria-label={`${p.name} tech`}>
                {p.tech.map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-2.5 py-1 text-xs text-muted"
                  >
                    <span className="size-2 rounded-full" style={{ background: categoryColor[tech[t].category] }} />
                    {tech[t].label}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ol>

      <MapLegend hint="Tap a project to read more" />
    </div>
  );
}
