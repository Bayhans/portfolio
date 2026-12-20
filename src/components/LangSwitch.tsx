"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useContent, usePage } from "@/i18n";
import { htmlLang, langs, pageHref, type Lang } from "@/lang";

const names: Record<Lang, { code: string; name: string }> = {
  en: { code: "EN", name: "English" },
  no: { code: "NO", name: "Norsk" },
  ar: { code: "AR", name: "العربية" },
};

/** Switches to the same page in another language and remembers the choice */
export function LangSwitch() {
  const { lang, ui } = useContent();
  const page = usePage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // close when clicking elsewhere or pressing Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${ui.language}: ${names[lang].name}`}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line px-3 font-mono text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
      >
        <Languages className="size-4" aria-hidden="true" />
        {names[lang].code}
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute end-0 top-12 z-50 min-w-40 overflow-hidden rounded-2xl border border-line bg-elevated p-1.5 shadow-xl shadow-black/20"
          >
            {langs.map((l) => (
              <li key={l}>
                <a
                  href={pageHref(page, l)}
                  hrefLang={htmlLang[l]}
                  lang={htmlLang[l]}
                  aria-current={l === lang ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(false);
                    try {
                      localStorage.setItem("lang", l);
                    } catch {}
                    if (l !== lang) window.location.href = pageHref(page, l) + window.location.hash;
                  }}
                  className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-bg ${
                    l === lang ? "text-accent" : "text-fg"
                  }`}
                >
                  <span>{names[l].name}</span>
                  {l === lang ? (
                    <Check className="size-4" aria-hidden="true" />
                  ) : (
                    <span className="font-mono text-xs text-muted">{names[l].code}</span>
                  )}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
