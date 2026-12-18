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
import { motion, useInView } from "framer-motion";
import { BookOpen, Keyboard, Pizza, Truck } from "lucide-react";
import { useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { projects, site, tech, techCategories, type TechCategory } from "@/data/content";
import {
  computeLayout,
  linkSpecs,
  nodeSpecs,
  radius,
  TALL,
  WIDE,
  type Kind,
  type LayoutConfig,
  type Point,
} from "./graphLayout";

// An interactive map: me in the middle, my projects around me, and the technologies each one uses.
// Two shapes of the same map: wide for tablets and up, tall for phones.

const icons = { book: BookOpen, truck: Truck, keyboard: Keyboard, pizza: Pizza };

export const categoryColor: Record<TechCategory, string> = {
  frontend: "var(--accent)",
  backend: "var(--accent-2)",
  data: "#f59e0b",
  tools: "#fb7185",
};

type GNode = SimulationNodeDatum & { id: string; kind: Kind };
type GLink = SimulationLinkDatum<GNode>;

const neighbours = new Map<string, Set<string>>();
for (const { source, target } of linkSpecs) {
  if (!neighbours.has(source)) neighbours.set(source, new Set());
  if (!neighbours.has(target)) neighbours.set(target, new Set());
  neighbours.get(source)!.add(target);
  neighbours.get(target)!.add(source);
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const collideRadius = (d: GNode) => (d.kind === "tech" ? 30 : d.kind === "project" ? 48 : 52);

const variants: Record<"wide" | "tall", { config: LayoutConfig; home: Record<string, Point> }> = {
  wide: { config: WIDE, home: computeLayout(WIDE) },
  tall: { config: TALL, home: computeLayout(TALL) },
};

const snapshot = (nodes: GNode[]): Record<string, Point> =>
  Object.fromEntries(
    nodes.map((n) => [n.id, { x: Math.round((n.x ?? 0) * 10) / 10, y: Math.round((n.y ?? 0) * 10) / 10 }]),
  );

// Used only while dragging: springs pull every node back home, links drag neighbours along a little
function createSimulation(nodes: GNode[], home: Record<string, Point>, W: number, H: number): Simulation<GNode, GLink> {
  const links: GLink[] = linkSpecs.map((l) => ({ ...l }));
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
    .force("collide", forceCollide<GNode>(collideRadius))
    .on("tick", () => {
      for (const n of nodes) {
        n.x = clamp(n.x ?? 0, 40, W - 40);
        n.y = clamp(n.y ?? 0, 40, H - 40);
      }
    });
}

export function scrollToProject(slug: string) {
  const card = document.getElementById(`project-${slug}`);
  if (!card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  card.animate(
    [{ boxShadow: "0 0 0 0 var(--ring)" }, { boxShadow: "0 0 0 10px transparent" }],
    { duration: 1400, delay: reduce ? 0 : 450, easing: "ease-out" },
  );
}

export function ProjectGraph({ variant = "wide" }: { variant?: "wide" | "tall" }) {
  const { config, home } = variants[variant];
  const { W, H } = config;
  const gradient = `graph-accent-${variant}`;
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-120px" });
  const [pos, setPos] = useState(home);
  const [active, setActive] = useState<string | null>(null);
  const sim = useRef<{ sim: Simulation<GNode, GLink>; byId: Map<string, GNode> } | null>(null);
  const drag = useRef<{ id: string; startX: number; startY: number; moved: boolean } | null>(null);

  const order = useMemo(() => new Map(nodeSpecs.map((n, i) => [n.id, i])), []);
  const related = active ? new Set([active, ...(neighbours.get(active) ?? [])]) : null;
  const dim = (id: string) => (related && !related.has(id) ? 0.15 : 1);
  const linkDim = (s: string, t: string) => (related && !(related.has(s) && related.has(t) && (s === active || t === active)) ? 0.08 : 1);

  // The physics only wakes up when someone drags a node
  function ensureSimulation() {
    if (sim.current) return sim.current;
    const nodes: GNode[] = nodeSpecs.map((n) =>
      n.kind === "me"
        ? { ...n, x: pos[n.id].x, y: pos[n.id].y, fx: pos[n.id].x, fy: pos[n.id].y }
        : { ...n, x: pos[n.id].x, y: pos[n.id].y },
    );
    const s = createSimulation(nodes, home, W, H).alpha(0).stop();
    s.on("tick.render", () => setPos(snapshot(nodes)));
    sim.current = { sim: s, byId: new Map(nodes.map((n) => [n.id, n])) };
    return sim.current;
  }

  function toSvgPoint(e: ReactPointerEvent): Point | null {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }

  function onNodeDown(e: ReactPointerEvent, id: string) {
    drag.current = { id, startX: e.clientX, startY: e.clientY, moved: false };
    if (e.pointerType === "touch" || id === "me") return; // touch: tap only, so the page still scrolls
    svgRef.current?.setPointerCapture(e.pointerId);
  }

  function onMove(e: ReactPointerEvent) {
    const d = drag.current;
    if (!d || e.pointerType === "touch" || d.id === "me") return;
    if (!d.moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) < 4) return;
    const p = toSvgPoint(e);
    if (!p) return;
    d.moved = true;
    const { sim: s, byId } = ensureSimulation();
    const node = byId.get(d.id)!;
    node.fx = clamp(p.x, 40, W - 40);
    node.fy = clamp(p.y, 40, H - 40);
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
    } else if (projects.some((p) => p.slug === d.id)) {
      scrollToProject(d.id);
    }
  }

  return (
    <div>
      <div>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="mx-auto block w-full select-none"
          role="group"
          aria-label="Map of my projects and the technologies each one uses"
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => setActive(null)}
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
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={fromMe ? `url(#${gradient})` : t ? categoryColor[t.category] : "var(--border)"}
                  strokeWidth={fromMe ? 2 : 1.25}
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: fromMe ? 0.7 : 0.45 } : {}}
                  transition={{ duration: 0.9, delay: (fromMe ? 0.1 : 0.6) + i * 0.015 }}
                />
                </g>
              );
            })}
          </g>

          {/* Nodes */}
          {nodeSpecs.map(({ id, kind }) => {
            const p = pos[id];
            const r = radius(kind);
            const project = kind === "project" ? projects.find((x) => x.slug === id)! : null;
            const t = kind === "tech" ? tech[id] : null;
            const Icon = project ? icons[project.icon] : null;
            const delay = kind === "me" ? 0 : kind === "project" ? 0.25 + order.get(id)! * 0.08 : 0.8 + order.get(id)! * 0.025;
            const interactive = kind === "project";

            return (
              <g
                key={id}
                transform={`translate(${p.x} ${p.y})`}
                style={{ opacity: dim(id), transition: "opacity 0.25s", cursor: kind === "me" ? "default" : interactive ? "pointer" : "grab" }}
                onPointerEnter={() => setActive(id)}
                onPointerDown={(e) => onNodeDown(e, id)}
                tabIndex={interactive ? 0 : undefined}
                role={interactive ? "link" : undefined}
                aria-label={project ? `${project.name}: show project details` : undefined}
                onFocus={() => setActive(id)}
                onBlur={() => setActive(null)}
                onKeyDown={(e) => {
                  if (interactive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    scrollToProject(id);
                  }
                }}
              >
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay }}
                >
                  {kind === "me" && (
                    <>
                      <circle r={r + 10} fill={`url(#${gradient})`} opacity={0.18} className="animate-pulse" />
                      <motion.circle
                        fill={`url(#${gradient})`}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 200, damping: 14 }}
                      />
                      <text textAnchor="middle" dy="0.35em" className="fill-white text-[15px] font-semibold">
                        {site.firstName}
                      </text>
                    </>
                  )}

                  {project && Icon && (
                    <>
                      {project.status && (
                        <circle r={r + 7} fill="none" stroke="var(--accent)" strokeDasharray="3 5" opacity={0.7} />
                      )}
                      <motion.circle
                        fill="var(--bg-elevated)"
                        stroke={`url(#${gradient})`}
                        strokeWidth={2.5}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 220, damping: 15, delay }}
                      />
                      <g transform="translate(-11 -11)" className="pointer-events-none text-accent">
                        <Icon width={22} height={22} aria-hidden="true" />
                      </g>
                      <text y={r + 20} textAnchor="middle" className="pointer-events-none fill-fg text-[15px] font-semibold">
                        {project.name}
                      </text>
                    </>
                  )}

                  {t && (
                    <>
                      <circle r={14} fill="transparent" />
                      <motion.circle
                        fill={categoryColor[t.category]}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
                      />
                      <text y={r + 15} textAnchor="middle" className="pointer-events-none fill-muted text-[12px]">
                        {t.label}
                      </text>
                    </>
                  )}
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>

      <MapLegend
        hint={variant === "wide" ? "Hover to trace a project, drag to rearrange, click to read more" : "Tap a project to read more"}
      />
    </div>
  );
}

export function MapLegend({ hint }: { hint: string }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
      {(Object.keys(techCategories) as TechCategory[]).map((c) => (
        <span key={c} className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full" style={{ background: categoryColor[c] }} />
          {techCategories[c]}
        </span>
      ))}
      <span className="basis-full text-center text-xs">{hint}</span>
    </div>
  );
}
