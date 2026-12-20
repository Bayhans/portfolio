"use client";

import { useContent } from "@/i18n";
import { pageHref } from "@/lang";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Footer() {
  const { lang, landing, site, ui } = useContent();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.firstName}.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1" aria-label={ui.morePages}>
          <a href={pageHref("restaurants", lang)} className="transition-colors hover:text-fg">
            {landing.restaurants.navLabel}
          </a>
          <a href={pageHref("logistics", lang)} className="transition-colors hover:text-fg">
            {landing.logistics.navLabel}
          </a>
        </nav>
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
