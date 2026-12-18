// Layout for the project map. Pure and deterministic, so the server and the browser compute the same positions.
import { projects, tech } from "@/data/content";

export type Kind = "me" | "project" | "tech";
export type Point = { x: number; y: number };

export type LayoutConfig = {
  W: number;
  H: number;
  /** Angle (degrees, 0 = right, 90 = down) for each project, in ring order */
  angles?: number[];
  project: [rx: number, ry: number];
  tech: [rx: number, ry: number];
  shared: [rx: number, ry: number];
  /** Second row for projects with many technologies */
  inner: [rx: number, ry: number];
  step: number;
  bigStep: number;
  sharedStep: number;
};

/** Wide screens: Logistics (the most technologies) on the right, where its fan has room */
export const WIDE: LayoutConfig = {
  W: 960,
  H: 580,
  angles: [180, -90, 0, 90],
  project: [220, 140],
  tech: [400, 245],
  shared: [320, 205],
  inner: [330, 200],
  step: 16,
  bigStep: 12,
  sharedStep: 15,
};

/** Phones: the same map, laid out tall and narrow */
export const TALL: LayoutConfig = {
  W: 340,
  H: 720,
  project: [100, 170],
  tech: [150, 325],
  shared: [128, 250],
  inner: [112, 262],
  step: 22,
  bigStep: 15,
  sharedStep: 18,
};

export const usedTech = [...new Set(projects.flatMap((p) => p.tech))];
export const nodeSpecs: { id: string; kind: Kind }[] = [
  { id: "me", kind: "me" },
  ...projects.map((p) => ({ id: p.slug, kind: "project" as const })),
  ...usedTech.map((t) => ({ id: t, kind: "tech" as const })),
];
export const linkSpecs: { source: string; target: string }[] = [
  ...projects.map((p) => ({ source: "me", target: p.slug })),
  ...projects.flatMap((p) => p.tech.map((t) => ({ source: p.slug, target: t }))),
];

export const radius = (k: Kind) => (k === "me" ? 34 : k === "project" ? 24 : 7);
export const PROJECT_FONT = 15;
export const TECH_FONT = 12;

// Ring order: start with the first project, then always the one sharing the most tech with the last
const ring = (() => {
  const left = [...projects];
  const out = [left.shift()!];
  while (left.length) {
    const last = out[out.length - 1];
    const shared = (q: (typeof projects)[number]) => q.tech.filter((t) => last.tech.includes(t)).length;
    let best = 0;
    left.forEach((p, i) => {
      if (shared(p) > shared(left[best])) best = i;
    });
    out.push(left.splice(best, 1)[0]);
  }
  return out.map((p) => p.slug);
})();

const toRad = (deg: number) => (deg * Math.PI) / 180;

/** Radial targets: projects on an inner ellipse, their own tech fanned out behind them,
 *  shared tech on a middle ellipse between the projects that use it. */
function targets(c: LayoutConfig): Record<string, Point> {
  const CX = c.W / 2;
  const CY = c.H / 2;
  const ellipse = (deg: number, [rx, ry]: [number, number]): Point => ({
    x: CX + rx * Math.cos(toRad(deg)),
    y: CY + ry * Math.sin(toRad(deg)),
  });
  const angle = new Map(ring.map((slug, i) => [slug, c.angles?.[i] ?? -90 + (i * 360) / ring.length]));
  const out: Record<string, Point> = { me: { x: CX, y: CY } };
  for (const slug of ring) out[slug] = ellipse(angle.get(slug)!, c.project);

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
    const big = !shared && techs.length > 5; // big fans alternate between two rows
    const step = shared ? c.sharedStep : big ? c.bigStep : c.step;
    techs.forEach((t, i) => {
      const deg = base + (i - (techs.length - 1) / 2) * step;
      out[t] = ellipse(deg, shared ? c.shared : big && i % 2 ? c.inner : c.tech);
    });
  }
  return out;
}

const labelOf = (id: string, kind: Kind) =>
  kind === "me" ? "" : kind === "project" ? projects.find((p) => p.slug === id)!.name : tech[id].label;

/** The area a node takes up, including its label underneath */
function box(id: string, kind: Kind, p: Point) {
  const r = radius(kind);
  const font = kind === "project" ? PROJECT_FONT : TECH_FONT;
  const w = Math.max(labelOf(id, kind).length * font * 0.58, 2 * r);
  const bottom = kind === "me" ? p.y + r : p.y + r + 8 + font;
  return { l: p.x - w / 2, r: p.x + w / 2, t: p.y - r, b: bottom };
}

/** Starts from the radial targets, then pushes apart any nodes whose dots or labels would overlap. */
export function computeLayout(c: LayoutConfig): Record<string, Point> {
  const goal = targets(c);
  const nodes = nodeSpecs.map((n) => ({ ...n, ...goal[n.id] }));
  const weight = (k: Kind) => (k === "me" ? 0 : k === "project" ? 0.3 : 1);
  const pad = 6;
  for (let it = 0; it < 600; it++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const A = box(a.id, a.kind, a);
        const B = box(b.id, b.kind, b);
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
      const B = box(n.id, n.kind, n);
      if (B.l < 2) n.x += 2 - B.l;
      if (B.r > c.W - 2) n.x -= B.r - (c.W - 2);
      if (B.t < 2) n.y += 2 - B.t;
      if (B.b > c.H - 2) n.y -= B.b - (c.H - 2);
    }
  }
  return Object.fromEntries(nodes.map((n) => [n.id, { x: Math.round(n.x * 10) / 10, y: Math.round(n.y * 10) / 10 }]));
}
