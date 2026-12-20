"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Keyboard, Pizza, Truck } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { MouseEvent } from "react";
import abjadDesktop from "@/assets/abjad-desktop.webp";
import abjadPhone from "@/assets/abjad-phone.webp";
import restaurantDesktop from "@/assets/restaurant-desktop.webp";
import restaurantPhone from "@/assets/restaurant-phone.webp";
import type { Project } from "@/data/content";
import { useContent } from "@/i18n";
import { pageHref } from "@/lang";
import { ProjectGraph } from "./ProjectGraph";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = { book: BookOpen, truck: Truck, keyboard: Keyboard, pizza: Pizza };

// Screenshots shown on a project card: the desktop site in a browser frame, the phone version over it
export const screenshots: Record<string, { desktop: StaticImageData; phone: StaticImageData }> = {
  abjad: { desktop: abjadDesktop, phone: abjadPhone },
  restaurants: { desktop: restaurantDesktop, phone: restaurantPhone },
};

export function Screens({ shots, alt }: { shots: (typeof screenshots)[string]; alt: string }) {
  return (
    <div className="relative mb-6 pe-10 pb-6 sm:pe-14">
      <div className="overflow-hidden rounded-lg bg-bg shadow-lg ring-1 ring-line transition-transform duration-500 group-hover:-translate-y-1">
        <div aria-hidden="true" className="flex gap-1.5 border-b border-line px-3 py-2">
          <span className="size-2 rounded-full bg-[#fb7185]/70" />
          <span className="size-2 rounded-full bg-[#f59e0b]/70" />
          <span className="size-2 rounded-full bg-accent/70" />
        </div>
        <Image src={shots.desktop} alt={alt} sizes="(min-width: 768px) 40vw, 90vw" className="h-auto w-full" />
      </div>
      <div className="absolute end-0 bottom-0 w-[26%] overflow-hidden rounded-xl border-4 border-bg bg-bg shadow-2xl ring-1 ring-line transition-transform duration-500 group-hover:-translate-y-2">
        <Image src={shots.phone} alt="" sizes="20vw" className="h-auto w-full" />
      </div>
    </div>
  );
}

// Moves the card's glow to follow the mouse
function trackPointer(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
}

function ProjectCard({ project }: { project: Project }) {
  const { lang, ui } = useContent();
  const servicePage = project.slug === "restaurants" || project.slug === "logistics" ? project.slug : null;
  const Icon = icons[project.icon];
  const shots = screenshots[project.slug];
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
        {shots && <Screens shots={shots} alt={ui.screenshotAlt[project.slug] ?? project.name} />}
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

        {(servicePage || project.url) && (
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            {servicePage && (
              <a
                href={pageHref(servicePage, lang)}
                className="group/more inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {ui.readMore}
                <ArrowRight className="size-4 transition-transform group-hover/more:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/more:-translate-x-0.5" />
              </a>
            )}
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {ui.liveExample}
                <ArrowUpRight className="size-4 rtl:-scale-x-100" />
              </a>
            )}
          </div>
        )}

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={ui.techStack}>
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
  const { clientWork, projects, ui } = useContent();
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        eyebrow={ui.projectsEyebrow}
        title={ui.projectsTitle}
        intro={ui.projectsIntro}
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
        <h3 className="text-2xl font-semibold tracking-tight">{ui.clientWorkTitle}</h3>
        <p className="mt-2 text-muted">{ui.clientWorkText}</p>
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
                <ArrowUpRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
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
