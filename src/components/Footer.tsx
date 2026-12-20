"use client";

import { useContent } from "@/i18n";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  const { site } = useContent();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.firstName}.
        </p>
        <div className="flex items-center gap-2">
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-9 place-items-center rounded-full transition-colors hover:text-fg">
            <GitHubIcon />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-9 place-items-center rounded-full transition-colors hover:text-fg">
            <LinkedInIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
