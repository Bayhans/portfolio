"use client";

import {
  forceCollide,
  forceLink,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from "d3-force";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { clientWork, coretrek, projects, site, tech, techCategories, type TechCategory } from "@/data/content";
import { hubIcons, SvgIcon, techIcon, workIcons } from "./graphIcons";
import {
  computeLayout,
  labelOf,
  linkSpecs,
  nodeSpecs,
  PROJECT_FONT,
  TALL,
  TECH_FONT,
  WIDE,
  type Kind,
  type LayoutConfig,
  type Point,
} from "./graphLayout";

// An interactive map: me in the middle, my projects and CoreTrek around me, and what each one is built with.
// Two shapes of the same map: wide (with names) for tablets and up, tall (icons, names on tap) for phones.

export const categoryColor: Record<TechCategory, string> = {
  frontend: "var(--accent)",
  backend: "var(--accent-2)",
  data: "#f59e0b",
  tools: "#fb7185",
};

type GNode = SimulationNodeDatum & { id: string; kind: Kind };
type GLink = SimulationLinkDatum<GNode>;

const kindOf = new Map(nodeSpecs.map((n) => [n.id, n.kind]));
const order = new Map(nodeSpecs.map((n, i) => [n.id, i]));

const neighbours = new Map<string, Set<string>>();
for (const { source, target } of linkSpecs) {
  if (!neighbours.has(source)) neighbours.set(source, new Set());
  if (!neighbours.has(target)) neighbours.set(target, new Set());
  neighbours.get(source)!.add(target);
  neighbours.get(target)!.add(source);
}

const hubIcon = (slug: string) =>
  slug === coretrek.slug ? hubIcons.briefcase : hubIcons[projects.find((p) => p.slug === slug)!.icon];
const workIcon = (slug: string) => workIcons[clientWork.find((w) => w.slug === slug)!.icon];
const hasStatus = (slug: string) => Boolean(projects.find((p) => p.slug === slug)?.status);

/** The page element a point opens: its project card, or the client work list for CoreTrek */
function targetElement(id: string): string | null {
  const kind = kindOf.get(id);
  if (kind === "work") return `work-${id}`;
  if (kind === "project") return id === coretrek.slug ? "client-work" : `project-${id}`;
  return null;
}

export function scrollToTarget(elementId: string) {
  const el = document.getElementById(elementId);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  el.animate([{ boxShadow: "0 0 0 0 var(--ring)" }, { boxShadow: "0 0 0 10px transparent" }], {
    duration: 1400,
    delay: reduce ? 0 : 450,
    easing: "ease-out",
  });
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** When each point starts to appear (seconds after the map scrolls into view) */
function appearDelay(id: string, kind: Kind) {
  return kind === "me" ? 0 : kind === "project" ? 0.25 + order.get(id)! * 0.08 : 0.7 + order.get(id)! * 0.02;
}

const ENTRANCE = 2.2; // seconds each point takes to drift into place
const TAU = Math.PI * 2;

/**
 * Slow floating motion: every point drifts in from a little below and nearer the centre,
 * then keeps gently bobbing on its own rhythm. Returns an offset from the point's position.
 * With reduced motion there is no drift-in and the floating is smaller and slower.
 */
function floatOffset(id: string, kind: Kind, t: number, c: LayoutConfig, home: Point, reduced: boolean): Point {
  const i = order.get(id)!;
  const phase = i * 2.39996; // golden angle, so neighbours never move in step
  const period = (7 + (i % 5) * 1.1) * (reduced ? 1.6 : 1);
  const amp = (c.labels ? 4.5 : 3.5) * (reduced ? 0.7 : 1) * (kind === "me" ? 0.5 : 1);
  const sway = {
    x: amp * 0.6 * Math.sin((TAU * t) / (period * 1.4) + phase),
    y: amp * Math.sin((TAU * t) / period + phase),
  };
  if (reduced) return sway;
  const f = clamp((t - appearDelay(id, kind)) / ENTRANCE, 0, 1);
  const e = 1 - Math.pow(1 - f, 3); // ease out
  const cx = c.W / 2;
  const cy = c.H / 2;
  const away = 1 - e;
  return {
    x: away * (cx - home.x) * 0.3 + e * sway.x,
    y: away * ((cy - home.y) * 0.3 + 26) + e * sway.y,
  };
}

const variants: Record<"wide" | "tall", { config: LayoutConfig; home: Record<string, Point> }> = {
  wide: { config: WIDE, home: computeLayout(WIDE) },
  tall: { config: TALL, home: computeLayout(TALL) },
};

const snapshot = (nodes: GNode[]): Record<string, Point> =>
  Object.fromEntries(
    nodes.map((n) => [n.id, { x: Math.round((n.x ?? 0) * 10) / 10, y: Math.round((n.y ?? 0) * 10) / 10 }]),
  );

// Used only while dragging: springs pull every point back home, links drag neighbours along a little
function createSimulation(nodes: GNode[], home: Record<string, Point>, c: LayoutConfig): Simulation<GNode, GLink> {
  const links: GLink[] = linkSpecs.map((l) => ({ ...l }));
  const margin = c.labels ? 40 : 20;
  const collide = (d: GNode) =>
    c.labels ? (d.kind === "tech" ? 30 : d.kind === "work" ? 34 : c.r[d.kind] + 24) : c.r[d.kind] + 6;
  return forceSimulation(nodes)
    .force(
      "link",
      forceLink<GNode, GLink>(links)
        .id((d) => d.id)
        .distance((l) => {
          const a = home[(l.source as GNode).id];
          const b = home[(l.target as GNode).id];
          return Math.hypot(a.x - b.x, a.y - b.y);
        })
        .strength(0.2),
    )
    .force("x", forceX<GNode>((d) => home[d.id].x).strength(0.12))
    .force("y", forceY<GNode>((d) => home[d.id].y).strength(0.12))
    .force("collide", forceCollide<GNode>(collide))
    .on("tick", () => {
      for (const n of nodes) {
        n.x = clamp(n.x ?? 0, margin, c.W - margin);
        n.y = clamp(n.y ?? 0, margin, c.H - margin);
      }
    });
}

export function ProjectGraph({ variant = "wide" }: { variant?: "wide" | "tall" }) {
  const { config: c, home } = variants[variant];
  const { W, H } = c;
  const gradient = `graph-accent-${variant}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-120px" });
  const [pos, setPos] = useState(home);
  const [active, setActive] = useState<string | null>(null);
  const sim = useRef<{ sim: Simulation<GNode, GLink>; byId: Map<string, GNode> } | null>(null);
  const drag = useRef<{ id: string; startX: number; startY: number; moved: boolean; touch: boolean } | null>(null);
  const reduced = Boolean(useReducedMotion());
  const nodeEls = useRef(new Map<string, SVGGElement>());
  const lineEls = useRef(new Map<string, SVGLineElement>());
  const pillEl = useRef<SVGGElement>(null);
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);
  const posRef = useRef(pos);
  useEffect(() => {
    posRef.current = pos;
  }, [pos]);

  // Floating: moves the points (and the lines between them) straight in the DOM every frame,
  // so React doesn't re-render the whole map 60 times a second
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const offsets = new Map<string, Point>();
    const frame = (now: number) => {
      const t = (now - start) / 1000;
      const P = posRef.current;
      const dragged = drag.current?.moved ? drag.current.id : null;
      for (const { id, kind } of nodeSpecs) {
        const o = id === dragged ? { x: 0, y: 0 } : floatOffset(id, kind, t, c, home[id], reduced);
        offsets.set(id, o);
        const el = nodeEls.current.get(id);
        if (el) el.style.transform = `translate(${P[id].x + o.x}px, ${P[id].y + o.y}px)`;
      }
      for (const { source, target } of linkSpecs) {
        const el = lineEls.current.get(`${source}-${target}`);
        if (!el) continue;
        const a = offsets.get(source)!;
        const b = offsets.get(target)!;
        el.setAttribute("x1", String(P[source].x + a.x));
        el.setAttribute("y1", String(P[source].y + a.y));
        el.setAttribute("x2", String(P[target].x + b.x));
        el.setAttribute("y2", String(P[target].y + b.y));
      }
      // the name label on phones follows its point
      const a = activeRef.current;
      if (pillEl.current && a) {
        const o = offsets.get(a)!;
        pillEl.current.style.transform = `translate(${o.x}px, ${o.y}px)`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, c, home]);

  // Touching a point drags it instead of scrolling the page; touching empty space still scrolls
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onTouchStart = (e: TouchEvent) => {
      if ((e.target as Element).closest("[data-node]")) e.preventDefault();
    };
    svg.addEventListener("touchstart", onTouchStart, { passive: false });
    return () => svg.removeEventListener("touchstart", onTouchStart);
  }, []);

  const related = active ? new Set([active, ...(neighbours.get(active) ?? [])]) : null;
  const dim = (id: string) => (related && !related.has(id) ? 0.15 : 1);
  const linkDim = (s: string, t: string) =>
    related && !(related.has(s) && related.has(t) && (s === active || t === active)) ? 0.08 : 1;

  // The physics only wakes up when someone drags a point
  function ensureSimulation() {
    if (sim.current) return sim.current;
    const nodes: GNode[] = nodeSpecs.map((n) =>
      n.kind === "me"
        ? { ...n, x: pos[n.id].x, y: pos[n.id].y, fx: pos[n.id].x, fy: pos[n.id].y }
        : { ...n, x: pos[n.id].x, y: pos[n.id].y },
    );
    const s = createSimulation(nodes, home, c).alpha(0).stop();
    s.on("tick.render", () => setPos(snapshot(nodes)));
    sim.current = { sim: s, byId: new Map(nodes.map((n) => [n.id, n])) };
    return sim.current;
  }

  function toSvgPoint(e: ReactPointerEvent): Point | null {
    const ctm = svgRef.current?.getScreenCTM();
    if (!ctm) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function onNodeDown(e: ReactPointerEvent, id: string) {
    drag.current = { id, startX: e.clientX, startY: e.clientY, moved: false, touch: e.pointerType !== "mouse" };
    if (id !== "me") svgRef.current?.setPointerCapture(e.pointerId);
  }

  function onMove(e: ReactPointerEvent) {
    const d = drag.current;
    if (!d || d.id === "me") return;
    if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < (d.touch ? 8 : 4)) return;
    const p = toSvgPoint(e);
    if (!p) return;
    if (!d.moved) setActive(d.id);
    d.moved = true;
    const { sim: s, byId } = ensureSimulation();
    const node = byId.get(d.id)!;
    const margin = c.labels ? 40 : 20;
    node.fx = clamp(p.x, margin, W - margin);
    node.fy = clamp(p.y, margin, H - margin);
    s.alphaTarget(0.3).restart();
  }

  function onUp() {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.moved && sim.current) {
      const node = sim.current.byId.get(d.id)!;
      node.fx = null;
      node.fy = null;
      sim.current.sim.alphaTarget(0);
      return;
    }
    const target = targetElement(d.id);
    if (c.labels) {
      // wide: names are visible, so a click opens straight away
      if (target) scrollToTarget(target);
    } else if (active === d.id && target) {
      // tall: first tap shows the name, a second tap opens it
      scrollToTarget(target);
    } else {
      setActive(d.id === "me" ? null : d.id);
    }
  }

  const activeKind = active ? kindOf.get(active) : null;

  return (
    <div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto block w-full select-none"
        textRendering="geometricPrecision"
        role="group"
        aria-label="Map of my projects, my client work at CoreTrek and the technologies behind them"
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerDown={(e) => {
          if (!(e.target as Element).closest("[data-node]")) setActive(null);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setActive(null);
        }}
      >
        <defs>
          <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-2)" />
          </linearGradient>
        </defs>

        {/* Links */}
        <g>
          {linkSpecs.map(({ source, target }, i) => {
            const a = pos[source];
            const b = pos[target];
            const fromMe = source === "me";
            const t = tech[target];
            return (
              <g key={`${source}-${target}`} style={{ opacity: linkDim(source, target), transition: "opacity 0.25s" }}>
                <motion.line
                  ref={(el) => {
                    if (el) lineEls.current.set(`${source}-${target}`, el);
                    else lineEls.current.delete(`${source}-${target}`);
                  }}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={fromMe ? `url(#${gradient})` : t ? categoryColor[t.category] : "var(--muted)"}
                  strokeWidth={fromMe ? 2 : 1.25}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: fromMe ? 0.7 : 0.45 } : {}}
                  transition={{ duration: 1.6, delay: (fromMe ? 0.1 : 0.6) + i * 0.015 }}
                />
              </g>
            );
          })}
        </g>

        {/* Points */}
        {nodeSpecs.map(({ id, kind }) => {
          const p = pos[id];
          const r = c.r[kind];
          const t = kind === "tech" ? tech[id] : null;
          const opens = targetElement(id) !== null;
          const delay = appearDelay(id, kind);

          return (
            <g
              key={id}
              data-node={id}
              ref={(el) => {
                if (el) nodeEls.current.set(id, el);
                else nodeEls.current.delete(id);
              }}
              transform={`translate(${p.x} ${p.y})`}
              style={{
                opacity: dim(id),
                transition: "opacity 0.25s",
                cursor: kind === "me" ? "default" : "pointer",
                outline: "none",
                WebkitTapHighlightColor: "transparent",
                touchAction: kind === "me" ? "auto" : "none",
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setActive(id);
              }}
              onPointerDown={(e) => onNodeDown(e, id)}
              tabIndex={opens ? 0 : undefined}
              role={opens ? "link" : undefined}
              aria-label={opens ? `${labelOf(id, kind)}: show details` : undefined}
              onFocus={() => setActive(id)}
              onBlur={() => setActive(null)}
              onKeyDown={(e) => {
                const target = targetElement(id);
                if (target && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  scrollToTarget(target);
                }
              }}
            >
              <motion.g initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay }}>
                {/* bigger invisible hit area, easier to grab with a finger */}
                <circle r={Math.max(r + 6, 20)} fill="transparent" />

                {kind === "me" && (
                  <>
                    <circle r={r + 10} fill={`url(#${gradient})`} opacity={0.18} className="animate-pulse" />
                    <motion.circle
                      fill={`url(#${gradient})`}
                      initial={{ r: 0 }}
                      animate={inView ? { r } : {}}
                      transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    />
                    <text
                      textAnchor="middle"
                      dy="0.35em"
                      className="pointer-events-none fill-white font-semibold"
                      style={{ fontSize: c.labels ? 15 : 13 }}
                    >
                      {site.firstName}
                    </text>
                  </>
                )}

                {kind === "project" && (
                  <>
                    {hasStatus(id) && (
                      <circle r={r + 6} fill="none" stroke="var(--accent)" strokeDasharray="3 5" opacity={0.7} />
                    )}
                    <motion.circle
                      fill="var(--bg-elevated)"
                      stroke={`url(#${gradient})`}
                      strokeWidth={2.5}
                      initial={{ r: 0 }}
                      animate={inView ? { r } : {}}
                      transition={{ type: "spring", stiffness: 220, damping: 15, delay }}
                    />
                    <SvgIcon icon={hubIcon(id)} size={c.labels ? 22 : 20} className="pointer-events-none text-accent" />
                    {c.labels && (
                      <text
                        y={r + 20}
                        textAnchor="middle"
                        className="pointer-events-none fill-fg font-semibold"
                        style={{ fontSize: PROJECT_FONT }}
                      >
                        {labelOf(id, kind)}
                      </text>
                    )}
                  </>
                )}

                {kind === "work" && (
                  <>
                    <motion.circle
                      fill="var(--bg-elevated)"
                      stroke="var(--muted)"
                      strokeWidth={1.5}
                      initial={{ r: 0 }}
                      animate={inView ? { r } : {}}
                      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
                    />
                    <SvgIcon icon={workIcon(id)} size={c.labels ? 13 : 16} className="pointer-events-none text-muted" />
                    {c.labels && (
                      <text
                        y={r + 15}
                        textAnchor="middle"
                        className="pointer-events-none fill-muted"
                        style={{ fontSize: TECH_FONT }}
                      >
                        {labelOf(id, kind)}
                      </text>
                    )}
                  </>
                )}

                {t &&
                  (c.labels ? (
                    <>
                      <motion.circle
                        fill={categoryColor[t.category]}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
                      />
                      <text
                        y={r + 15}
                        textAnchor="middle"
                        className="pointer-events-none fill-muted"
                        style={{ fontSize: TECH_FONT }}
                      >
                        {t.label}
                      </text>
                    </>
                  ) : (
                    <>
                      <motion.circle
                        fill="var(--bg-elevated)"
                        stroke={categoryColor[t.category]}
                        strokeWidth={2}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
                      />
                      <g style={{ color: categoryColor[t.category] }}>
                        <SvgIcon icon={techIcon(id)} size={15} className="pointer-events-none" />
                      </g>
                    </>
                  ))}
              </motion.g>
            </g>
          );
        })}

        {/* Name of the tapped point (tall map only, where names are hidden) */}
        {!c.labels && active && activeKind !== "me" && (
          <g ref={pillEl}>
          <NamePill
            text={labelOf(active, activeKind!) + (targetElement(active) ? "  ›" : "")}
            at={pos[active]}
            r={c.r[activeKind!]}
            W={W}
          />
          </g>
        )}
      </svg>

      <MapLegend
        hint={
          c.labels
            ? "Hover to trace a project, drag the points around, click to open"
            : "Tap a point to see its name, tap again to open it. Drag the points around."
        }
      />
    </div>
  );
}

function NamePill({ text, at, r, W }: { text: string; at: Point; r: number; W: number }) {
  const w = text.length * 7.4 + 22;
  const h = 26;
  const above = at.y - r - 12 - h > 4;
  const y = above ? at.y - r - 12 - h : at.y + r + 12;
  const x = clamp(at.x - w / 2, 4, W - w - 4);
  return (
    <motion.g
      key={text}
      initial={{ opacity: 0, y: above ? 4 : -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none"
    >
      <rect x={x} y={y} width={w} height={h} rx={13} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={1.25} />
      <text x={x + w / 2} y={y + h / 2} dy="0.35em" textAnchor="middle" className="fill-fg font-medium" style={{ fontSize: 13 }}>
        {text}
      </text>
    </motion.g>
  );
}

export function MapLegend({ hint }: { hint: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
      {(Object.keys(techCategories) as TechCategory[]).map((cat) => (
        <span key={cat} className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full" style={{ background: categoryColor[cat] }} />
          {techCategories[cat]}
        </span>
      ))}
      <span className="inline-flex items-center gap-2">
        <span className="size-2.5 rounded-full border border-muted" />
        Client work at CoreTrek
      </span>
      <span className="basis-full text-center text-xs">{hint}</span>
    </div>
  );
}
