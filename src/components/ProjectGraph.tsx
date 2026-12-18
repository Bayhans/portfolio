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

// An interactive map: me in the middle, my projects around me, and the technologies each one uses.

const W = 960;
const H = 580;
const icons = { book: BookOpen, truck: Truck, keyboard: Keyboard, pizza: Pizza };

export const categoryColor: Record<TechCategory, string> = {
  frontend: "var(--accent)",
  backend: "var(--accent-2)",
  data: "#f59e0b",
  tools: "#fb7185",
};

type Kind = "me" | "project" | "tech";
type GNode = SimulationNodeDatum & { id: string; kind: Kind };
type GLink = SimulationLinkDatum<GNode>;
type Point = { x: number; y: number };

const usedTech = [...new Set(projects.flatMap((p) => p.tech))];
const nodeSpecs: { id: string; kind: Kind }[] = [
  { id: "me", kind: "me" },
  ...projects.map((p) => ({ id: p.slug, kind: "project" as const })),
  ...usedTech.map((t) => ({ id: t, kind: "tech" as const })),
];
const linkSpecs: { source: string; target: string }[] = [
  ...projects.map((p) => ({ source: "me", target: p.slug })),
  ...projects.flatMap((p) => p.tech.map((t) => ({ source: p.slug, target: t }))),
];

const neighbours = new Map<string, Set<string>>();
for (const { source, target } of linkSpecs) {
  if (!neighbours.has(source)) neighbours.set(source, new Set());
  if (!neighbours.has(target)) neighbours.set(target, new Set());
  neighbours.get(source)!.add(target);
  neighbours.get(target)!.add(source);
}

const radius = (k: Kind) => (k === "me" ? 34 : k === "project" ? 24 : 7);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

const freshNodes = (): GNode[] =>
  nodeSpecs.map((n) =>
    n.kind === "me" ? { ...n, x: W / 2, y: H / 2, fx: W / 2, fy: H / 2 } : { ...n, x: target[n.id].x, y: target[n.id].y },
  );

const snapshot = (nodes: GNode[]): Record<string, Point> =>
  Object.fromEntries(
    nodes.map((n) => [n.id, { x: Math.round((n.x ?? 0) * 10) / 10, y: Math.round((n.y ?? 0) * 10) / 10 }]),
  );

// Ring order: start with the first project, then always the one sharing the most tech with the last
const ring = (() => {
  const left = [...projects];
  const out = [left.shift()!];
  while (left.length) {
    const last = out[out.length - 1];
    let best = 0;
    left.forEach((p, i) => {
      const shared = (q: typeof p) => q.tech.filter((t) => last.tech.includes(t)).length;
      if (shared(p) > shared(left[best])) best = i;
    });
    out.push(left.splice(best, 1)[0]);
  }
  return out.map((p) => p.slug);
})();

// Radial layout: projects on an inner ellipse, each project's own tech fanned out behind it,
// shared tech (used by several projects) on a middle ellipse between those projects
const CX = W / 2;
const CY = H / 2;
const toRad = (deg: number) => (deg * Math.PI) / 180;
const ellipse = (deg: number, rx: number, ry: number): Point => ({
  x: CX + rx * Math.cos(toRad(deg)),
  y: CY + ry * Math.sin(toRad(deg)),
});

const target: Record<string, Point> = (() => {
  const angle = new Map(ring.map((slug, i) => [slug, -90 + (i * 360) / ring.length]));
  const out: Record<string, Point> = { me: { x: CX, y: CY } };
  for (const slug of ring) out[slug] = ellipse(angle.get(slug)!, 230, 150);

  const groups = new Map<string, { owners: string[]; techs: string[] }>();
  for (const t of usedTech) {
    const owners = ring.filter((slug) => projects.find((p) => p.slug === slug)!.tech.includes(t));
    const key = owners.join("+");
    if (!groups.has(key)) groups.set(key, { owners, techs: [] });
    groups.get(key)!.techs.push(t);
  }
  for (const { owners, techs } of groups.values()) {
    const sx = owners.reduce((a, o) => a + Math.cos(toRad(angle.get(o)!)), 0);
    const sy = owners.reduce((a, o) => a + Math.sin(toRad(angle.get(o)!)), 0);
    const base = (Math.atan2(sy, sx) * 180) / Math.PI;
    const shared = owners.length > 1;
    // Big fans alternate between two rows so their labels don't collide
    const big = !shared && techs.length > 5;
    const step = shared ? 15 : big ? 12 : 16;
    techs.forEach((t, i) => {
      const deg = base + (i - (techs.length - 1) / 2) * step;
      out[t] = shared ? ellipse(deg, 320, 205) : big && i % 2 ? ellipse(deg, 330, 192) : ellipse(deg, 395, 235);
    });
  }
  return out;
})();

const collideRadius = (d: GNode) => (d.kind === "tech" ? 30 : d.kind === "project" ? 48 : 52);

// One short, deterministic pass that nudges nodes apart where they would touch.
// The result is identical on the server and in the browser, and becomes each node's "home".
const home: Record<string, Point> = (() => {
  const nodes = freshNodes();
  forceSimulation(nodes)
    .force("x", forceX<GNode>((d) => target[d.id].x).strength(0.4))
    .force("y", forceY<GNode>((d) => target[d.id].y).strength(0.4))
    .force("collide", forceCollide<GNode>(collideRadius))
    .stop()
    .tick(300);
  return snapshot(nodes);
})();
const initialLayout = home;

// Used only while dragging: springs pull every node back home, links drag neighbours along a little
function createSimulation(nodes: GNode[]): Simulation<GNode, GLink> {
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
        n.x = clamp(n.x ?? 0, 60, W - 60);
        n.y = clamp(n.y ?? 0, 40, H - 40);
      }
    });
}

function scrollToProject(slug: string) {
  const card = document.getElementById(`project-${slug}`);
  if (!card) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  card.animate(
    [{ boxShadow: "0 0 0 0 var(--ring)" }, { boxShadow: "0 0 0 10px transparent" }],
    { duration: 1400, delay: reduce ? 0 : 450, easing: "ease-out" },
  );
}

export function ProjectGraph() {
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, margin: "-120px" });
  const [pos, setPos] = useState(initialLayout);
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
    const nodes = freshNodes().map((n) => ({ ...n, x: pos[n.id].x, y: pos[n.id].y }));
    const s = createSimulation(nodes).alpha(0).stop();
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
    node.fx = clamp(p.x, 60, W - 60);
    node.fy = clamp(p.y, 45, H - 45);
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
      <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="mx-auto block w-full min-w-[720px] select-none"
          role="group"
          aria-label="Map of my projects and the technologies each one uses"
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => setActive(null)}
        >
          <defs>
            <linearGradient id="graph-accent" x1="0" y1="0" x2="1" y2="1">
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
                  stroke={fromMe ? "url(#graph-accent)" : t ? categoryColor[t.category] : "var(--border)"}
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
                      <circle r={r + 10} fill="url(#graph-accent)" opacity={0.18} className="animate-pulse" />
                      <motion.circle
                        fill="url(#graph-accent)"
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
                        stroke="url(#graph-accent)"
                        strokeWidth={2.5}
                        initial={{ r: 0 }}
                        animate={inView ? { r } : {}}
                        transition={{ type: "spring", stiffness: 220, damping: 15, delay }}
                      />
                      <Icon x={-10} y={-10} width={20} height={20} className="pointer-events-none text-accent" aria-hidden="true" />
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

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
        {(Object.keys(techCategories) as TechCategory[]).map((c) => (
          <span key={c} className="inline-flex items-center gap-2">
            <span className="size-2.5 rounded-full" style={{ background: categoryColor[c] }} />
            {techCategories[c]}
          </span>
        ))}
        <span className="hidden text-xs sm:inline">· Hover to trace a project, drag to rearrange, click to read more</span>
        <span className="text-xs sm:hidden">· Swipe sideways to see the whole map, tap a project to read more</span>
      </div>
    </div>
  );
}
