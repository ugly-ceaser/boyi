/**
 * BOYI journey tree: one continuous line-art tree, generated once from a fixed
 * seed so the server and browser draw exactly the same illustration.
 *
 * Growth is measured in "stage time" T from 0 to 6:
 *   0  seed · 1 roots · 2 shoot · 3 growing stem · 4.2 branches · 5.2 canopy · 6 complete
 * Each element has draw keyframes [T, progress 0..1] and may fade away
 * (e.g. the seed coat, the young stem once the trunk has thickened).
 *
 * Drawing space: 600 × 900. Ground at y = 600.
 */

export type Key = [t: number, v: number];

export type TreePath = {
  type: "path";
  d: string;
  w: number;
  stroke: string;
  fill?: string;
  fillOpacity?: number;
  draw: Key[];
  fade?: [number, number];
};

/** A small shape (leaf, seed) that grows in by scaling from its base. */
export type TreeGlyph = {
  type: "glyph";
  d: string;
  x: number;
  y: number;
  rot: number;
  w: number;
  stroke: string;
  fill: string;
  fillOpacity: number;
  draw: Key[];
  fade?: [number, number];
  /** Optional translation keyframes [T, x, y] (the falling seed). */
  move?: [number, number, number][];
};

export type TreeElement = TreePath | TreeGlyph;

export const T_END = 6;
export const VIEW = { w: 600, h: 900 };
const GROUND = 600;
const CX = 300;

const INK = {
  line: "#1F4A36",
  root: "#2E5643",
  ground: "#8AA47A",
  leaf: "#8AA47A",
  leafLine: "#4E7560",
  seed: "#A47A52",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let rng = mulberry32(1);
const rand = (a: number, b: number) => a + rng() * (b - a);
const f = (n: number) => (Math.round(n * 10) / 10).toString();
const angleDiff = (target: number, a: number) => Math.atan2(Math.sin(target - a), Math.cos(target - a));
const UP = -Math.PI / 2;
const DOWN = Math.PI / 2;

type Pt = { x: number; y: number; a: number; s: number };

/** An organic walk: curvature drifts smoothly, gently pulled towards a growth direction. */
function walk(x: number, y: number, a: number, len: number, o: { step: number; target: (p: Pt) => number; pull: number; wiggle: number }) {
  const pts: Pt[] = [{ x, y, a, s: 0 }];
  const n = Math.max(2, Math.round(len / o.step));
  let k = 0;
  for (let i = 0; i < n; i++) {
    const cur = pts[pts.length - 1];
    k = k * 0.6 + (rng() - 0.5) * o.wiggle;
    a += k + angleDiff(o.target(cur), a) * o.pull;
    x += Math.cos(a) * o.step;
    y += Math.sin(a) * o.step;
    if (x < 26 || x > 574 || y < 28 || y > 884) break;
    pts.push({ x, y, a, s: (i + 1) * o.step });
  }
  return pts;
}

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smooth(pts: { x: number; y: number }[]) {
  let d = `M${f(pts[0].x)} ${f(pts[0].y)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}

/** Leaf outline with a midrib, pointing along +x from its base at the origin. */
function leafD(len: number, round = 0.3, rib = true) {
  const r = len * round;
  let d = `M0 0C${f(len * 0.28)} ${f(-r)} ${f(len * 0.72)} ${f(-r * 0.85)} ${f(len)} 0C${f(len * 0.72)} ${f(r * 0.85)} ${f(len * 0.28)} ${f(r)} 0 0Z`;
  if (rib) d += `M${f(len * 0.1)} 0L${f(len * 0.78)} 0`;
  return d;
}
const SEED_D = "M0 -6C3.4 -6 5 -2.4 5 1C5 4.2 2.7 6.4 0 6.4C-2.7 6.4 -5 4.2 -5 1C-5 -2.4 -3.4 -6 0 -6Z";
const deg = (a: number) => Math.round((a * 180) / Math.PI);

let out: TreeElement[] = [];
const leaf = (x: number, y: number, a: number, size: number, draw: Key[], fade?: [number, number], round = 0.3) =>
  out.push({ type: "glyph", d: leafD(size, round, size > 8), x, y, rot: deg(a), w: 0.6, stroke: INK.leafLine, fill: INK.leaf, fillOpacity: 0.4, draw, fade });

/** Build the whole tree from a seed value (fixed below, so every render matches). */
export function buildTree(seedValue: number): TreeElement[] {
rng = mulberry32(seedValue);
out = [];
/* ------------------------------------------------------------------ */
/* 1 · Seed and ground                                                 */
/* ------------------------------------------------------------------ */
function groundLine(x0: number, x1: number) {
  const pts = [];
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / 18));
  for (let i = 0; i <= n; i++) pts.push({ x: x0 + ((x1 - x0) * i) / n, y: GROUND + (i === 0 ? 0 : rand(-1.1, 1.1)) });
  return smooth(pts);
}
out.push({ type: "path", d: groundLine(CX - 1, CX - 44), w: 0.9, stroke: INK.ground, draw: [[0, 1]] });
out.push({ type: "path", d: groundLine(CX + 1, CX + 44), w: 0.9, stroke: INK.ground, draw: [[0, 1]] });
out.push({ type: "path", d: groundLine(CX - 44, 64), w: 0.9, stroke: INK.ground, draw: [[0.8, 0], [3.4, 1]] });
out.push({ type: "path", d: groundLine(CX + 44, 536), w: 0.9, stroke: INK.ground, draw: [[0.8, 0], [3.4, 1]] });

out.push({ type: "glyph", d: SEED_D, x: CX, y: GROUND - 5, rot: 18, w: 1.1, stroke: INK.seed, fill: INK.seed, fillOpacity: 0.22, draw: [[0, 1]], fade: [3.0, 3.8] });
// The seed coat splits as it germinates.
out.push({ type: "path", d: "M299 589.5C300.5 592.5 301 595.5 300.2 599", w: 0.8, stroke: INK.seed, draw: [[0.5, 0], [0.95, 1]], fade: [3.0, 3.8] });

/* ------------------------------------------------------------------ */
/* 2 · Roots                                                           */
/* ------------------------------------------------------------------ */
function root(x: number, y: number, a: number, len: number, depth: number, t0: number, dur: number) {
  const pts = walk(x, y, a, len, { step: Math.max(5, 9 - depth * 1.5), target: () => DOWN, pull: depth === 0 ? 0.14 : 0.02, wiggle: depth === 0 ? 0.1 : 0.15 });
  if (pts.length < 2) return;
  out.push({ type: "path", d: smooth(pts), w: Math.max(0.5, 1.3 * Math.pow(0.7, depth)), stroke: INK.root, draw: [[t0, 0], [t0 + dur, 1]] });
  const kids = [8, 3, 1][depth] ?? 0;
  let side = rng() < 0.5 ? 1 : -1;
  for (let i = 0; i < kids; i++) {
    const fr = Math.min(0.9, 0.1 + ((i + rng() * 0.6) / kids) * 0.8);
    const p = pts[Math.round(fr * (pts.length - 1))];
    side = -side;
    const clen = len * rand(0.4, 0.62) * (1 - fr * 0.45);
    root(p.x, p.y, p.a + side * (depth === 0 ? rand(0.85, 1.25) : rand(0.45, 0.8)), clen, depth + 1, t0 + fr * dur, dur * 1.25 * (clen / len) + 0.15);
  }
}
root(CX, GROUND + 1, DOWN, 245, 0, 1.0, 1.1);
// Flare roots spread wide as the tree matures.
root(CX - 6, GROUND + 3, Math.PI - 0.42, 190, 1, 4.4, 1.0);
root(CX + 6, GROUND + 3, 0.4, 185, 1, 4.5, 1.0);

/* ------------------------------------------------------------------ */
/* 3–4 · Shoot and growing stem                                         */
/* ------------------------------------------------------------------ */
const axis = walk(CX, GROUND - 3, UP, 285, { step: 6, target: () => UP, pull: 0.05, wiggle: 0.05 });
const L = axis[axis.length - 1].s;
const SHOOT = 72; // length of the first shoot (stage 3)
const at = (s: number) => axis[Math.min(axis.length - 1, Math.round(s / 6))];
const stemT = (s: number) => (s <= SHOOT ? 2.1 + (s / SHOOT) * 0.75 : 3.05 + ((s - SHOOT) / (L - SHOOT)) * 1.15);

out.push({
  type: "path",
  d: smooth(axis),
  w: 1.3,
  stroke: INK.line,
  draw: [[2.1, 0], [2.85, SHOOT / L], [3.05, SHOOT / L], [4.2, 1]],
  fade: [4.55, 4.95],
});

// Seed leaves (cotyledons) open at the tip of the first shoot.
{
  const p = at(SHOOT);
  leaf(p.x, p.y, UP - 1.05, 13, [[2.72, 0], [3.0, 1]], [4.5, 4.9], 0.46);
  leaf(p.x, p.y, UP + 1.05, 13, [[2.78, 0], [3.04, 1]], [4.5, 4.9], 0.46);
}
// True leaves appear along the stem as it climbs.
{
  let side = 1;
  for (let s = SHOOT + 22; s < L - 14; s += 26) {
    const p = at(s);
    side = -side;
    const t = stemT(s);
    leaf(p.x, p.y, p.a + side * rand(0.85, 1.05), rand(10, 12.5), [[t, 0], [t + 0.28, 1]], p.y > 430 ? [4.6, 5.0] : undefined);
  }
  const top = axis[axis.length - 1];
  leaf(top.x, top.y, UP - 0.5, 10, [[4.05, 0], [4.3, 1]]);
  leaf(top.x, top.y, UP + 0.5, 10, [[4.1, 0], [4.35, 1]]);
}

/* ------------------------------------------------------------------ */
/* 5 · Trunk thickens and branches extend                               */
/* ------------------------------------------------------------------ */
const halfWidth = (s: number) => 2.6 + 12 * Math.pow(1 - s / L, 1.2) + 9 * Math.exp(-s / 16);
function contour(side: 1 | -1) {
  const pts = axis
    .filter((p) => p.s <= L * 0.97)
    .map((p) => ({ x: p.x + -Math.sin(p.a) * halfWidth(p.s) * side, y: p.y + Math.cos(p.a) * halfWidth(p.s) * side }));
  pts.unshift({ x: pts[0].x + side * 7, y: GROUND + 4 });
  return smooth(pts);
}
out.push({ type: "path", d: contour(1), w: 1.35, stroke: INK.line, draw: [[4.0, 0], [4.85, 1]] });
out.push({ type: "path", d: contour(-1), w: 1.35, stroke: INK.line, draw: [[4.05, 0], [4.9, 1]] });
// A few bark marks, drawn last.
for (let i = 0; i < 4; i++) {
  const s = 30 + i * 42 + rand(-6, 6);
  const p = at(s);
  const off = (i % 2 ? 1 : -1) * rand(0.35, 0.6) * halfWidth(s);
  const x = p.x - Math.sin(p.a) * off;
  const y = p.y + Math.cos(p.a) * off;
  const len = rand(10, 18);
  out.push({ type: "path", d: `M${f(x)} ${f(y)}Q${f(x + rand(-2, 2))} ${f(y - len / 2)} ${f(x + rand(-1.5, 1.5))} ${f(y - len)}`, w: 0.7, stroke: INK.line, draw: [[4.8 + i * 0.05, 0], [5.1 + i * 0.05, 1]] });
}

type Twig = { pts: Pt[]; depth: number };
const branchEls: TreePath[] = [];
const twigs: Twig[] = [];
const outward = (p: Pt) => UP + Math.max(-1, Math.min(1, (p.x - CX) / 250)) * 0.8;

function branch(x: number, y: number, a: number, len: number, depth: number, t0: number, dur: number) {
  const pts = walk(x, y, a, len, { step: 7, target: outward, pull: 0.028, wiggle: 0.09 });
  if (pts.length < 2) return;
  const el: TreePath = { type: "path", d: smooth(pts), w: Math.max(0.6, 2 * Math.pow(0.64, depth)), stroke: INK.line, draw: [[t0, 0], [t0 + dur, 1]] };
  branchEls.push(el);
  out.push(el);
  const kids = [3, 3, 2][depth] ?? 0;
  if (!kids || depth >= 2) twigs.push({ pts, depth });
  let side = rng() < 0.5 ? 1 : -1;
  for (let i = 0; i < kids; i++) {
    const fr = Math.min(0.95, 0.3 + ((i + rng() * 0.5) / kids) * 0.65);
    const p = pts[Math.round(fr * (pts.length - 1))];
    side = -side;
    branch(p.x, p.y, p.a + side * rand(0.4, 0.8), len * rand(0.58, 0.74), depth + 1, t0 + fr * dur, dur * 0.8);
  }
}
{
  const side = (s: number, k: 1 | -1) => {
    const p = at(s);
    const hw = halfWidth(s) * 0.8;
    return { x: p.x + -Math.sin(p.a) * hw * k, y: p.y + Math.cos(p.a) * hw * k };
  };
  const limbs: [s: number, k: 1 | -1, a: number, len: number, t0: number][] = [
    [L * 0.6, -1, UP - 0.95, 190, 4.2],
    [L * 0.66, 1, UP + 0.95, 186, 4.26],
    [L * 0.8, -1, UP - 0.52, 158, 4.34],
    [L * 0.86, 1, UP + 0.5, 156, 4.4],
  ];
  for (const [s, k, a, len, t0] of limbs) {
    const o = side(s, k);
    branch(o.x, o.y, a, len, 0, t0, 0.55);
  }
  const top = axis[axis.length - 1];
  branch(top.x, top.y, UP, 140, 0, 4.48, 0.55);
}

// Branches finish growing by T = 5.6.
{
  const start = 4.2;
  const end = Math.max(...branchEls.map((e) => e.draw[1][0]));
  const remap = (t: number) => start + ((t - start) * (5.6 - start)) / (end - start);
  for (const e of branchEls) e.draw = e.draw.map(([t, v]) => [remap(t), v] as Key);
}

/* ------------------------------------------------------------------ */
/* 6 · Canopy: leaves open from the centre outwards                     */
/* ------------------------------------------------------------------ */
{
  const crown = { x: CX, y: 300 };
  const spots: { x: number; y: number; a: number; size: number }[] = [];
  for (const tw of twigs) {
    const n = tw.depth >= 2 ? 4 : 2;
    for (let i = 0; i < n; i++) {
      const fr = i === n - 1 ? 1 : rand(0.45, 0.95);
      const p = tw.pts[Math.round(fr * (tw.pts.length - 1))];
      const a = fr === 1 ? p.a + rand(-0.3, 0.3) : p.a + (rng() < 0.5 ? -1 : 1) * rand(0.55, 1.0) + 0.15;
      spots.push({ x: p.x, y: p.y, a, size: rand(8.5, 12.5) });
    }
  }
  const maxD = Math.max(...spots.map((s) => Math.hypot(s.x - crown.x, s.y - crown.y)));
  for (const s of spots) {
    const t = 5.15 + 0.58 * (Math.hypot(s.x - crown.x, s.y - crown.y) / maxD) + rand(0, 0.06);
    leaf(s.x, s.y, s.a, s.size, [[t, 0], [Math.min(t + 0.22, T_END), 1]]);
  }
}

/* ------------------------------------------------------------------ */
/* Passing it forward: a seed falls and a seedling begins               */
/* ------------------------------------------------------------------ */
{
  const nx = 472;
  out.push({
    type: "glyph",
    d: SEED_D,
    x: nx,
    y: GROUND - 5,
    rot: -14,
    w: 0.9,
    stroke: INK.seed,
    fill: INK.seed,
    fillOpacity: 0.22,
    draw: [[5.6, 0], [5.66, 1]],
    move: [[5.62, 448, 318], [5.82, nx, GROUND - 5]],
  });
  out.push({ type: "path", d: `M${nx} ${GROUND + 1}C${nx + 1} ${GROUND + 6} ${nx - 1} ${GROUND + 10} ${nx + 1} ${GROUND + 15}`, w: 0.6, stroke: INK.root, draw: [[5.82, 0], [5.9, 1]] });
  out.push({ type: "path", d: `M${nx} ${GROUND - 8}C${nx - 1} ${GROUND - 14} ${nx + 1.5} ${GROUND - 20} ${nx} ${GROUND - 26}`, w: 0.9, stroke: INK.line, draw: [[5.86, 0], [5.94, 1]] });
  leaf(nx, GROUND - 26, UP - 1.0, 7, [[5.92, 0], [6, 1]], undefined, 0.46);
  leaf(nx, GROUND - 26, UP + 1.0, 7, [[5.93, 0], [6, 1]], undefined, 0.46);
}

return out;
}

/** The chosen tree (picked for a balanced canopy). */
export const TREE_SEED = 9001;
export const TREE: readonly TreeElement[] = buildTree(TREE_SEED);

/* ------------------------------------------------------------------ */
/* Evaluation                                                          */
/* ------------------------------------------------------------------ */
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (v: number) => v * v * (3 - 2 * v);

export function keyed(keys: Key[], t: number) {
  if (t <= keys[0][0]) return keys.length === 1 ? keys[0][1] : keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      return v0 + (v1 - v0) * clamp01((t - t0) / (t1 - t0 || 1));
    }
  }
  return keys[keys.length - 1][1];
}

export type ElementState = { p: number; opacity: number; x?: number; y?: number };

export function stateAt(e: TreeElement, t: number): ElementState {
  const p = keyed(e.draw, t);
  const fade = e.fade ? 1 - clamp01((t - e.fade[0]) / (e.fade[1] - e.fade[0])) : 1;
  const st: ElementState = { p, opacity: p > 0.001 ? fade : 0 };
  if (e.type === "glyph" && e.move) {
    const m = e.move;
    const k = smoothstep(clamp01((t - m[0][0]) / (m[1][0] - m[0][0])));
    st.x = m[0][1] + (m[1][1] - m[0][1]) * k;
    st.y = m[0][2] + (m[1][2] - m[0][2]) * k;
  }
  return st;
}

/** Camera: close on the seed at first, drawing back as the tree grows. [T, cx, cy, width] */
const CAMERA: [number, number, number, number][] = [
  [0, 300, 580, 210],
  [0.9, 300, 592, 290],
  [2.0, 300, 652, 440],
  [3.0, 300, 600, 470],
  [4.2, 300, 520, 560],
  [5.2, 300, 450, 600],
];
export function viewBoxAt(t: number) {
  let c = CAMERA[CAMERA.length - 1];
  let [, cx, cy, w] = c;
  if (t <= CAMERA[0][0]) [, cx, cy, w] = CAMERA[0];
  else
    for (let i = 1; i < CAMERA.length; i++) {
      if (t <= CAMERA[i][0]) {
        const a = CAMERA[i - 1];
        c = CAMERA[i];
        const k = smoothstep(clamp01((t - a[0]) / (c[0] - a[0])));
        cx = a[1] + (c[1] - a[1]) * k;
        cy = a[2] + (c[2] - a[2]) * k;
        w = a[3] + (c[3] - a[3]) * k;
        break;
      }
    }
  const h = (w * VIEW.h) / VIEW.w;
  return `${(cx - w / 2).toFixed(1)} ${(cy - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
}
