"use client";

import { Atom, Rocket, Server } from "lucide-react";
import { useContent } from "@/i18n";
import { Stagger, StaggerItem } from "./Reveal";

const icons = { frontend: Atom, backend: Server, shipping: Rocket };

/** What I'm strong at, each backed by the projects that show it (no self-rated percentages). */
export function Strengths() {
  const { projects, strengths, ui } = useContent();
  const projectName = (slug: string) => projects.find((p) => p.slug === slug)?.name ?? slug;
  return (
    <Stagger className="grid gap-4 sm:grid-cols-3">
      {strengths.map((s) => {
        const Icon = icons[s.icon];
        return (
          <StaggerItem key={s.title} className="h-full">
            <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-elevated/70 p-5 backdrop-blur transition-[border-color,translate] duration-300 hover:border-accent/50 motion-safe:hover:-translate-y-1">
              <div
                aria-hidden="true"
                className="absolute -top-12 -right-12 size-32 rounded-full bg-accent/10 opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <div className="relative flex flex-1 flex-col">
                <div className="mb-4 grid size-10 place-items-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-white shadow-lg shadow-accent/20">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.text}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
                  <span className="text-muted">{ui.seeItIn}</span>
                  {s.proof.map((slug, i) => (
                    <span key={slug} className="inline-flex items-center gap-1.5">
                      <a
                        href={`#project-${slug}`}
                        className="font-medium text-accent underline-offset-4 hover:underline"
                      >
                        {projectName(slug)}
                      </a>
                      {i < s.proof.length - 1 && <span className="text-muted">·</span>}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
