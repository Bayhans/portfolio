"use client";

import { Languages } from "lucide-react";
import { useContent } from "@/i18n";
import { homeHref } from "@/lang";

/** Switches between the English and Norwegian page and remembers the choice */
export function LangSwitch() {
  const { lang, ui } = useContent();
  const target = lang === "en" ? "no" : "en";

  return (
    <a
      href={homeHref(target)}
      hrefLang={ui.otherLang.hreflang}
      lang={ui.otherLang.hreflang}
      aria-label={ui.otherLang.label}
      title={ui.otherLang.label}
      onClick={(e) => {
        e.preventDefault();
        try {
          localStorage.setItem("lang", target);
        } catch {}
        // keep the visitor on the same section
        window.location.href = homeHref(target) + window.location.hash;
      }}
      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-3 font-mono text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
    >
      <Languages className="size-4" aria-hidden="true" />
      {ui.otherLang.code}
    </a>
  );
}
