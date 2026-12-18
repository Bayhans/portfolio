"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Keyboard, Pizza, Truck } from "lucide-react";
import type { MouseEvent } from "react";
import { clientWork, projects, type Project } from "@/data/content";
import { ProjectGraph } from "./ProjectGraph";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = { book: BookOpen, truck: Truck, keyboard: Keyboard, pizza: Pizza };

// Moves the card's glow to follow the mouse
function trackPointer(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

function ProjectCard({ project }: { project: Project }) {
  const Icon = icons[project.icon];
  return (
    <motion.article
      id={`project-${project.slug}`}
      onMouseMove={trackPointer}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative h-full scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-elevated p-5 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "radial-gradient(420px circle at var(--x) var(--y), var(--ring), transparent 45%)",
        }}
      />

      <div className="relative flex h-full flex-col">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-accent/15 to-accent-2/15 text-accent ring-1 ring-line">
            <Icon className="size-5" />
          </div>
          {project.status && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              {project.status}
            </span>
          )}
        </div>

        <p className="font-mono text-xs tracking-wide text-muted uppercase">{project.tag}</p>
        <h3 className="mt-1 text-xl font-semibold">{project.name}</h3>
        <p className="mt-2 font-medium text-fg/90">{project.summary}</p>
        <p className="mt-3 flex-1 leading-relaxed text-muted">{project.description}</p>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Visit the live site
            <ArrowUpRight className="size-4" />
          </a>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="rounded-md bg-bg px-2.5 py-1 font-mono text-xs text-muted ring-1 ring-line">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow="Projects"
        title="What I'm building, and what I've built."
        intro="Most of my current work lives in private repositories. Here's how it fits together, and what each project covers."
      />

      <Reveal className="mb-16 rounded-3xl border border-line bg-elevated/40 p-4 sm:p-8">
        {/* The same map in two shapes: wide on tablets and up, tall on phones */}
        <div className="hidden md:block">
          <ProjectGraph variant="wide" />
        </div>
        <div className="mx-auto max-w-sm md:hidden">
          <ProjectGraph variant="tall" />
        </div>
      </Reveal>

      <Stagger className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <StaggerItem key={p.name}>
            <ProjectCard project={p} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="mt-24 mb-8 scroll-mt-28" id="client-work">
        <h3 className="text-2xl font-semibold tracking-tight">Client work</h3>
        <p className="mt-2 text-muted">Projects delivered for clients as a web developer at CoreTrek.</p>
      </Reveal>

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clientWork.map((w) => (
          <StaggerItem key={w.name}>
            <a
              id={`work-${w.slug}`}
              href={w.url}
              target="_blank"
              rel="noreferrer"
              className="group block h-full scroll-mt-28 rounded-xl border border-line p-5 transition-colors hover:border-accent/60 hover:bg-elevated"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{w.name}</h4>
                <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <p className="mt-1 font-mono text-xs text-accent">{w.client}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{w.description}</p>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
