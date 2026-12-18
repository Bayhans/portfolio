"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Atom, Database, Server } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { skillLevels } from "@/data/content";

const icons = [Atom, Database, Server];
const SIZE = 104;
const STROKE = 8;
const R = (SIZE - STROKE) / 2;

function Ring({ label, value, detail, index }: { label: string; value: number; detail: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const gradientId = useId();
  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => Math.round(v));
  const Icon = icons[index % icons.length];
  const delay = 0.15 + index * 0.15;

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, count, value, delay]);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-line bg-elevated/70 p-5 backdrop-blur transition-[border-color,translate] duration-300 hover:border-accent/50 motion-safe:hover:-translate-y-1"
    >
      <div
        aria-hidden="true"
        className="absolute -top-10 -right-10 size-32 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60"
      />
      <div className="relative flex items-center gap-5 sm:flex-col sm:gap-4 sm:text-center">
        <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
          <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="-rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--accent-2)" />
              </linearGradient>
            </defs>
            <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="var(--border)" strokeWidth={STROKE} />
            <motion.circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={STROKE}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: value / 100 } : {}}
              transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <span aria-hidden="true" className="font-mono text-xl font-semibold tabular-nums">
              <motion.span>{shown}</motion.span>
              <span className="text-sm text-muted">%</span>
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <Icon className="mb-2 size-5 text-accent sm:mx-auto" aria-hidden="true" />
          <h3 className="font-semibold">{label}</h3>
          <p className="mt-1 text-sm text-muted">{detail}</p>
        </div>
      </div>
      <span className="sr-only">{`${label}: ${value} percent`}</span>
    </div>
  );
}

export function SkillRings() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {skillLevels.map((s, i) => (
        <Ring key={s.label} {...s} index={i} />
      ))}
    </div>
  );
}
