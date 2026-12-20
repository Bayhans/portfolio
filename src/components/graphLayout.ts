// Layout for the project map. Pure and deterministic, so the server and the browser compute the same positions.
import { clientWork, coretrek, en, projects, type Content } from "@/data/content";
import { ar } from "@/data/content.ar";
import { no } from "@/data/content.no";

export type Kind = "me" | "project" | "work" | "tech";
export type Point = { x: number; y: number };
type Ellipse = [rx: number, ry: number];

export type LayoutConfig = {
  W: number;
  H: number;
  /** Show names under the points (wide) or only icons (tall, names appear on tap) */
  labels: boolean;
  /** Circle radius per kind of point */
  r: Record<Kind, number>;
  /** Angle (degrees, 0 = right, 90 = down) for each hub, in ring order */
  angles?: number[];
  project: Ellipse;
  tech: Ellipse;
  shared: Ellipse;
  /** Second row for hubs with many points */
  inner: Ellipse;
  step: number;
  bigStep: number;
  sharedStep: number;
  /** Fan each hub's points out around the hub itself (near/far rows) instead of on the outer ellipses;
   *  shared points sit at `sharedDist` from the centre, between their hubs */
  local?: { near: number; far: number; sharedDist: number };
};

/** Tablets and up: names under every point; Logistics (most points) on the right, CoreTrek at the bottom */
export const WIDE: LayoutConfig = {
  W: 960,
  H: 680,
  labels: true,
  r: { me: 34, project: 24, work: 12, tech: 7 },
  angles: [-150, -80, -5, 75, 170],
  project: [235, 170],
  tech: [415, 295],
  shared: [330, 245],
  inner: [340, 230],
  step: 16,
  bigStep: 12,
  sharedStep: 15,
};

/** Phones: the same map, tall and narrow, icons only (names appear on tap).
 *  Logistics on top, CoreTrek at the bottom, BayBoard left, KomplettPizza and Abjad right. */
export const TALL: LayoutConfig = {
  W: 340,
  H: 800,
  labels: false,
  r: { me: 30, project: 22, work: 15, tech: 14 },
  angles: [15, -40, -90, 80, 160],
  project: [100, 205],
  tech: [0, 0],
  shared: [0, 0],
  inner: [0, 0],
  step: 30,
  bigStep: 22,
  sharedStep: 20,
  local: { near: 85, far: 135, sharedDist: 135 },
};

/** The map's own project order, so reordering the project cards never moves the map around */
const mapOrder = ["abjad", "logistics", "bayboard", "restaurants"];

/** Hubs are the points around me: my projects plus CoreTrek */
export const hubs: { slug: string; name: string; tech: string[]; children: string[] }[] = [
  ...mapOrder.map((slug) => projects.find((p) => p.slug === slug)!).map((p) => ({ slug: p.slug, name: p.name, tech: p.tech, children: [] })),
  { slug: coretrek.slug, name: coretrek.name, tech: coretrek.tech, children: clientWork.map((w) => w.slug) },
];

export const usedTech = [...new Set(hubs.flatMap((h) => h.tech))];
export const nodeSpecs: { id: string; kind: Kind }[] = [
  { id: "me", kind: "me" },
  ...hubs.map((h) => ({ id: h.slug, kind: "project" as const })),
  ...clientWork.map((w) => ({ id: w.slug, kind: "work" as const })),
  ...usedTech.map((t) => ({ id: t, kind: "tech" as const })),
];
export const linkSpecs: { source: string; target: string }[] = [
  ...hubs.map((h) => ({ source: "me", target: h.slug })),
  ...hubs.flatMap((h) => h.children.map((c) => ({ source: h.slug, target: c }))),
  ...hubs.flatMap((h) => h.tech.map((t) => ({ source: h.slug, target: t }))),
];

export const PROJECT_FONT = 15;
export const TECH_FONT = 12;

/** The name shown for a point, in the given language */
export function labelOf(id: string, kind: Kind, c: Content = en): string {
  if (kind === "me") return "";
  if (kind === "project") return id === c.coretrek.slug ? c.coretrek.name : c.projects.find((p) => p.slug === id)!.name;
  if (kind === "work") return c.clientWork.find((w) => w.slug === id)!.name;
  return c.tech[id].label;
}

/** The layout makes room for the longest name across all languages, so it fits every version */
const longestLabel = (id: string, kind: Kind) =>
  [en, no, ar].map((c) => labelOf(id, kind, c)).reduce((a, b) => (b.length > a.length ? b : a));

// Ring order: start with the first hub, then always the one sharing the most tech with the last
const ring = (() => {
  const left = [...hubs];
  const out = [left.shift()!];
  while (left.length) {
    const last = out[out.length - 1];
    const shared = (q: (typeof hubs)[number]) => q.tech.filter((t) => last.tech.includes(t)).length;
    let best = 0;
    left.forEach((h, i) => {
      if (shared(h) > shared(left[best])) best = i;
    });
    out.push(left.splice(best, 1)[0]);
  }
  return out.map((h) => h.slug);
})();

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Radial targets: hubs on an inner ellipse, their own points fanned out behind them,
 *  shared tech on a middle ellipse between the hubs that use it. */
function targets(c: LayoutConfig): Record<string, Point> {
  const CX = c.W / 2;
  const CY = c.H / 2;
  const ellipse = (deg: number, [rx, ry]: Ellipse): Point => ({
    x: CX + rx * Math.cos(toRad(deg)),
    y: CY + ry * Math.sin(toRad(deg)),
  });
  const angle = new Map(ring.map((slug, i) => [slug, c.angles?.[i] ?? -90 + (i * 360) / ring.length]));
  const out: Record<string, Point> = { me: { x: CX, y: CY } };
  for (const slug of ring) out[slug] = ellipse(angle.get(slug)!, c.project);

  // Group every outer point by the hubs it belongs to
  const groups = new Map<string, { owners: string[]; items: string[] }>();
  const add = (owners: string[], id: string) => {
    const key = owners.join("+");
    if (!groups.has(key)) groups.set(key, { owners, items: [] });
    groups.get(key)!.items.push(id);
  };
  for (const h of hubs) for (const child of h.children) add([h.slug], child);
  for (const t of usedTech) add(ring.filter((slug) => hubs.find((h) => h.slug === slug)!.tech.includes(t)), t);

  for (const { owners, items } of groups.values()) {
    const sx = owners.reduce((a, o) => a + Math.cos(toRad(angle.get(o)!)), 0);
    const sy = owners.reduce((a, o) => a + Math.sin(toRad(angle.get(o)!)), 0);
    const base = (Math.atan2(sy, sx) * 180) / Math.PI;
    const shared = owners.length > 1;
    const big = !shared && items.length > 5; // big fans alternate between two rows
    const step = shared ? c.sharedStep : big ? c.bigStep : c.step;
    if (c.local) {
      const L = c.local;
      if (shared) {
        // between the hubs, pushed out from the centre
        const ax = owners.reduce((a, o) => a + out[o].x, 0) / owners.length - CX;
        const ay = owners.reduce((a, o) => a + out[o].y, 0) / owners.length - CY;
        const dir = (Math.atan2(ay, ax) * 180) / Math.PI;
        const dist = Math.max(Math.hypot(ax, ay), L.sharedDist);
        items.forEach((id, i) => {
          const deg = dir + (i - (items.length - 1) / 2) * step;
          out[id] = { x: CX + dist * Math.cos(toRad(deg)), y: CY + dist * Math.sin(toRad(deg)) };
        });
      } else {
        // fanned out behind the hub, pointing away from the centre
        const hub = out[owners[0]];
        const dir = (Math.atan2(hub.y - CY, hub.x - CX) * 180) / Math.PI;
        items.forEach((id, i) => {
          const deg = dir + (i - (items.length - 1) / 2) * step;
          const d = big && i % 2 ? L.far : L.near;
          out[id] = { x: hub.x + d * Math.cos(toRad(deg)), y: hub.y + d * Math.sin(toRad(deg)) };
        });
      }
    } else {
      items.forEach((id, i) => {
        const deg = base + (i - (items.length - 1) / 2) * step;
        out[id] = ellipse(deg, shared ? c.shared : big && i % 2 ? c.inner : c.tech);
      });
    }
  }
  return out;
}

/** The area a point takes up, including its name underneath when names are shown */
export function box(c: LayoutConfig, id: string, kind: Kind, p: Point) {
  const r = c.r[kind];
  if (!c.labels || kind === "me") return { l: p.x - r, r: p.x + r, t: p.y - r, b: p.y + r };
  const font = kind === "project" ? PROJECT_FONT : TECH_FONT;
  const w = Math.max(longestLabel(id, kind).length * font * 0.58, 2 * r);
  return { l: p.x - w / 2, r: p.x + w / 2, t: p.y - r, b: p.y + r + 8 + font };
}

/** Starts from the radial targets, then pushes apart any points (and names) that would overlap. */
export function computeLayout(c: LayoutConfig): Record<string, Point> {
  const goal = targets(c);
  const nodes = nodeSpecs.map((n) => ({ ...n, ...goal[n.id] }));
  const weight = (k: Kind) => (k === "me" ? 0 : k === "project" ? 0.3 : 1);
  const pad = c.labels ? 6 : 8;
  for (let it = 0; it < 600; it++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const A = box(c, a.id, a.kind, a);
        const B = box(c, b.id, b.kind, b);
        const ox = Math.min(A.r, B.r) - Math.max(A.l, B.l) + pad;
        const oy = Math.min(A.b, B.b) - Math.max(A.t, B.t) + pad;
        if (ox <= 0 || oy <= 0) continue;
        const wa = weight(a.kind);
        const wb = weight(b.kind);
        const sum = wa + wb || 1;
        if (ox < oy) {
          const s = Math.sign(b.x - a.x) || 1;
          a.x -= (s * ox * wa) / sum;
          b.x += (s * ox * wb) / sum;
        } else {
          const s = Math.sign(b.y - a.y) || 1;
          a.y -= (s * oy * wa) / sum;
          b.y += (s * oy * wb) / sum;
        }
      }
    }
    for (const n of nodes) {
      if (n.kind === "me") continue;
      n.x += (goal[n.id].x - n.x) * 0.02;
      n.y += (goal[n.id].y - n.y) * 0.02;
      const B = box(c, n.id, n.kind, n);
      if (B.l < 2) n.x += 2 - B.l;
      if (B.r > c.W - 2) n.x -= B.r - (c.W - 2);
      if (B.t < 2) n.y += 2 - B.t;
      if (B.b > c.H - 2) n.y -= B.b - (c.H - 2);
    }
  }
  return Object.fromEntries(nodes.map((n) => [n.id, { x: Math.round(n.x * 10) / 10, y: Math.round(n.y * 10) / 10 }]));
}
