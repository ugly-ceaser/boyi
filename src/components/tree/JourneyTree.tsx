"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { stateAt, TREE, T_END, viewBoxAt } from "./treeModel";
import styles from "./JourneyTree.module.css";

/**
 * Where each growth stage lands on the page: [section id, stage time T].
 * T reaches each value as that section's top passes 65% of the viewport,
 * and is interpolated in between, so the tree grows (and un-grows) with scroll.
 */
const STAGES: [string, number][] = [
  ["why", 1.0], // roots: foundations, mentorship, opportunity
  ["start", 1.7],
  ["farm", 2.2], // the shoot: the learning environment and the farm
  ["experience", 3.0], // the growing stem: practice, skills, responsibility
  ["journey", 3.6],
  ["becoming", 4.2], // branches: competence and independence
  ["beyond", 4.8],
  ["future", 5.25], // the mature tree and its canopy
  ["stories", 5.55],
  ["partners", 5.72],
  ["final-cta", 5.95], // a new seed falls: passing knowledge forward
];

/** Server render shows the finished tree (also the no-JS and reduced-motion view). */
const FINAL = TREE.map((e) => stateAt(e, T_END));
const FINAL_VIEWBOX = viewBoxAt(T_END);

export function JourneyTree() {
  const svgRef = useRef<SVGSVGElement>(null);
  const nodes = useRef<(SVGPathElement | null)[]>([]);
  const groups = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The close-up camera suits the desktop plate; behind text on small screens
    // the tree keeps its full framing so the seed stays small and out of the way.
    const plate = window.matchMedia("(min-width: 75rem)");
    const last = TREE.map(() => ({ p: -1, o: -1, x: NaN, y: NaN }));
    const paint = (t: number) => {
      svg.setAttribute("viewBox", plate.matches ? viewBoxAt(t) : FINAL_VIEWBOX);
      for (let i = 0; i < TREE.length; i++) {
        const node = nodes.current[i];
        if (!node) continue;
        const e = TREE[i];
        const s = stateAt(e, t);
        const prev = last[i];
        if (Math.abs(s.p - prev.p) > 0.0005) {
          if (e.type === "path") node.style.strokeDashoffset = String(1 - s.p);
          else node.setAttribute("transform", `scale(${s.p.toFixed(3)})`);
          prev.p = s.p;
        }
        if (Math.abs(s.opacity - prev.o) > 0.002) {
          node.style.opacity = String(s.opacity);
          prev.o = s.opacity;
        }
        if (e.type === "glyph" && s.x !== undefined && s.y !== undefined && (s.x !== prev.x || s.y !== prev.y)) {
          groups.current[i]?.setAttribute("transform", `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${e.rot})`);
          prev.x = s.x;
          prev.y = s.y;
        }
      }
    };

    if (reduce) {
      paint(T_END);
      svg.dataset.ready = "true";
      return;
    }

    // Scroll position → stage time, from the real positions of the sections.
    let marks: [number, number][] = [[0, 0]];
    const measure = () => {
      const vh = window.innerHeight;
      const m: [number, number][] = [[0, 0]];
      for (const [id, t] of STAGES) {
        const el = document.querySelector<HTMLElement>(`[data-section="${id}"]`);
        if (!el) continue;
        const y = el.getBoundingClientRect().top + window.scrollY - vh * 0.65;
        if (y > m[m.length - 1][0]) m.push([y, t]);
      }
      const end = document.documentElement.scrollHeight - vh;
      if (end > m[m.length - 1][0]) m.push([end, T_END]);
      marks = m;
    };
    const target = () => {
      const y = window.scrollY;
      if (y <= marks[0][0]) return marks[0][1];
      for (let i = 1; i < marks.length; i++) {
        if (y <= marks[i][0]) {
          const [y0, t0] = marks[i - 1];
          const [y1, t1] = marks[i];
          return t0 + ((t1 - t0) * (y - y0)) / (y1 - y0);
        }
      }
      return T_END;
    };

    // Ease towards the scroll target so wheel steps feel like continuous drawing.
    let t = 0;
    let raf = 0;
    let started = false;
    let completed = false;
    const frame = () => {
      const goal = target();
      t += (goal - t) * 0.16;
      if (Math.abs(goal - t) < 0.0008) t = goal;
      paint(t);
      if (!started && t > 0.3) {
        started = true;
        track("hero_animation_started");
      }
      if (!completed && t >= T_END - 0.01) {
        completed = true;
        track("hero_animation_completed");
      }
      raf = t === goal ? 0 : requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    measure();
    t = target();
    paint(t);
    svg.dataset.ready = "true";

    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", kick, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", kick);
    };
  }, []);

  return (
    <aside className={styles.panel} aria-hidden="true">
      <div className={styles.sticky}>
        <svg
          ref={svgRef}
          className={styles.svg}
          viewBox={FINAL_VIEWBOX}
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-ready="false"
          focusable="false"
        >
          {TREE.map((e, i) => {
            const s = FINAL[i];
            if (e.type === "path") {
              return (
                <path
                  key={i}
                  ref={(el) => {
                    nodes.current[i] = el;
                  }}
                  d={e.d}
                  pathLength={1}
                  stroke={e.stroke}
                  strokeWidth={e.w}
                  fill={e.fill ?? "none"}
                  style={{ strokeDasharray: "1 1", strokeDashoffset: 1 - s.p, opacity: s.opacity }}
                />
              );
            }
            return (
              <g
                key={i}
                ref={(el) => {
                  groups.current[i] = el;
                }}
                transform={`translate(${(s.x ?? e.x).toFixed(1)} ${(s.y ?? e.y).toFixed(1)}) rotate(${e.rot})`}
              >
                <path
                  ref={(el) => {
                    nodes.current[i] = el;
                  }}
                  d={e.d}
                  stroke={e.stroke}
                  strokeWidth={e.w}
                  fill={e.fill}
                  fillOpacity={e.fillOpacity}
                  transform={`scale(${s.p})`}
                  style={{ opacity: s.opacity }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </aside>
  );
}
