"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Shows the first phrase, then deletes it and types the next one, in a loop.
 * The first render is always the full first phrase, on the server and in the browser,
 * so hydration matches. With reduced motion it simply stays on the first phrase.
 */
export function TypingRoles({ phrases }: { phrases: string[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const full = phrases[index];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === full) delay = 2200;
    if (deleting && text === "") delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, reduce]);

  return (
    <span>
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="text-gradient">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-[caret_1s_steps(1)_infinite] rounded-full bg-accent"
      />
    </span>
  );
}
