import type { CSSProperties, ReactNode } from "react";
import type { VisualType } from "@/data";

/*
 * Decorative node-network visuals — see docs/interactions.md.
 *
 * Each project's layout mirrors what it does (retrieval graph, pipeline,
 * outliers…) and is seeded from its id, so server and client render the same
 * SVG. Pure server component; three layers of motion, all CSS/SMIL:
 *
 * 1. Draw-in   — edges trace themselves and nodes pop in (left → right) the
 *                first time the surrounding <Reveal> enters the viewport.
 * 2. Flow      — "data packets" travel the variant's ROUTES (real paths through
 *                the architecture). SMIL timelines start paused; FlowController
 *                plays them while the visual is on screen and hovered
 *                (data-flow="hover") or simply on screen (data-flow="always").
 * 3. Pulse     — hub rings breathe while the card is hovered / the visual is live.
 *
 * Everything is static under prefers-reduced-motion and without JS.
 */

type Variant = VisualType | "hero";
type Node = { x: number; y: number; r: number; o: number; hub: boolean; strong: boolean };
type Edge = { i: number; j: number; o: number };

const VIEWBOX = { wide: { w: 400, h: 185 }, square: { w: 400, h: 400 } };

/** Packet speed in viewBox units per second, and travel share of each loop. */
const SPEED = 120;
const TRAVEL = 0.7;

// One decimal place is invisible at these sizes and keeps the HTML small.
const round = (n: number, f = 10) => Math.round(n * f) / f;

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = str.charCodeAt(i) + ((h << 5) - h);
  return Math.abs(h);
}

function prng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function build(variant: Variant, seed: string) {
  const rand = prng(hash(seed + variant));
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const routes: number[][] = []; // node-index paths packets travel along
  const node = (x: number, y: number, r: number, o: number, hub = false, strong = false) => {
    nodes.push({ x: round(x + (rand() - 0.5) * 6), y: round(y + (rand() - 0.5) * 6), r: round(r), o: round(o, 100), hub, strong });
    return nodes.length - 1;
  };
  const edge = (i: number, j: number, o: number) => edges.push({ i, j, o });
  const linkNearby = (ids: number[], maxDist: number, base: number, extra: number) => {
    for (let a = 0; a < ids.length; a++)
      for (let b = a + 1; b < ids.length; b++) {
        const d = Math.hypot(nodes[ids[a]].x - nodes[ids[b]].x, nodes[ids[a]].y - nodes[ids[b]].y);
        if (d < maxDist) edge(ids[a], ids[b], base + (1 - d / maxDist) * extra);
      }
  };
  // Seeded walk along existing edges, preferring rightward steps (reads as "flow").
  const walk = (start: number, steps: number) => {
    const path = [start];
    for (let s = 0; s < steps; s++) {
      const here = path[path.length - 1];
      const next = edges
        .filter((e) => e.i === here || e.j === here)
        .map((e) => (e.i === here ? e.j : e.i))
        .filter((n) => !path.includes(n))
        .sort((a, b) => nodes[b].x - nodes[a].x + (rand() - 0.5) * 120)[0];
      if (next === undefined) break;
      path.push(next);
    }
    return path;
  };

  switch (variant) {
    case "retrieval-graph": {
      // Parent-child retrieval: 3 parent hubs, each fed by 4 child chunks, converge on one answer.
      const out = node(330, 92, 4.5, 0.95, true, true);
      const hubs = [48, 92, 136].map((y) => node(130, y, 3.5, 0.9, true, true));
      hubs.forEach((h) => {
        edge(h, out, 0.38);
        for (let c = 0; c < 4; c++) {
          const angle = Math.PI - 0.7 + (c / 3) * 1.4;
          const dist = 32 + rand() * 12;
          const child = node(nodes[h].x + Math.cos(angle) * dist, nodes[h].y + Math.sin(angle) * dist, 1.5, 0.5 + rand() * 0.3);
          edge(child, h, 0.3);
          if (c === 1 || c === 3) routes.push([child, h, out]); // retrieved chunk → parent → answer
        }
      });
      break;
    }
    case "pipeline-flow": {
      // Staged pipeline with a parallel split and a critic feedback loop.
      const s = [
        node(50, 92, 3.5, 0.9, true, true),
        node(105, 92, 3, 0.85, true, true),
        node(160, 52, 3, 0.85, true),
        node(160, 132, 3, 0.85, true),
        node(215, 92, 3, 0.85, true, true),
        node(270, 92, 3, 0.85, true, true),
        node(335, 92, 4, 0.95, true, true),
      ];
      edge(s[0], s[1], 0.4);
      edge(s[1], s[2], 0.35);
      edge(s[1], s[3], 0.35);
      edge(s[2], s[4], 0.35);
      edge(s[3], s[4], 0.35);
      edge(s[4], s[5], 0.4);
      edge(s[5], s[6], 0.4);
      edge(s[2], node(160, 20, 1.5, 0.6), 0.3);
      edge(s[3], node(160, 162, 1.5, 0.6), 0.3);
      const critic = node(270, 50, 1.5, 0.5);
      edge(s[5], critic, 0.25);
      edge(s[4], critic, 0.2);
      routes.push([s[0], s[1], s[2], s[4], s[5], s[6]], [s[0], s[1], s[3], s[4], s[5], s[6]], [s[5], critic, s[4]]);
      break;
    }
    case "scatter-outliers": {
      // Dense normal cluster plus four far-flung outliers. Flow = a detector scan (rendered below).
      const dense = Array.from({ length: 20 }, () => {
        const r = rand() * 45;
        const a = rand() * Math.PI * 2;
        return node(180 + Math.cos(a) * r, 92 + Math.sin(a) * r, 1.2 + rand() * 1.5, 0.45 + rand() * 0.25);
      });
      linkNearby(dense, 42, 0, 0.3);
      [[60, 40], [340, 50], [75, 145], [325, 140]].forEach(([x, y]) => node(x, y, 3.5, 0.95, true, true));
      break;
    }
    case "series-line": {
      // Rising, noisy time series; a packet traces it.
      const pts = [[40, 140], [68, 125], [96, 135], [124, 100], [152, 115], [180, 80], [208, 95], [236, 60], [264, 75], [292, 45], [320, 55], [348, 30]];
      const ids = pts.map(([x, y], i) => {
        const hub = i === 5 || i === 9 || i === 11;
        return node(x, y, hub ? 3 : 1.8, hub ? 0.9 : 0.65, hub, hub);
      });
      ids.slice(1).forEach((id, i) => edge(ids[i], id, 0.38));
      routes.push(ids);
      break;
    }
    case "decision-tree": {
      // Adaptive test: root → splits → leaves → converged ability estimate.
      const root = node(50, 92, 3.5, 0.9, true, true);
      const l2 = [node(120, 55, 3, 0.85, true), node(120, 129, 3, 0.85, true)];
      l2.forEach((n) => edge(root, n, 0.35));
      const l3 = [35, 75, 109, 149].map((y) => node(190, y, 2.5, 0.8));
      l3.forEach((n, i) => edge(l2[i < 2 ? 0 : 1], n, 0.3));
      const leaves = [25, 45, 65, 85, 99, 119, 139, 159].map((y, i) => {
        const leaf = node(270, y, 1.5, 0.55);
        edge(l3[Math.floor(i / 2)], leaf, 0.28);
        return leaf;
      });
      const out = node(340, 92, 4, 0.95, true, true);
      [2, 3, 4, 5].forEach((i) => edge(leaves[i], out, 0.27));
      // Two adaptive paths a test-taker can take, both converging on the estimate.
      routes.push([root, l2[0], l3[1], leaves[3], out], [root, l2[1], l3[2], leaves[4], out]);
      break;
    }
    case "hero": {
      // Large loose network for the hero backdrop.
      const ids = Array.from({ length: 46 }, (_, i) => {
        const r = Math.sqrt(rand()) * 175;
        const a = rand() * Math.PI * 2;
        const hub = i < 6;
        return node(200 + Math.cos(a) * r, 200 + Math.sin(a) * r, hub ? 3.2 : 1.2 + rand() * 1.4, hub ? 0.9 : 0.4 + rand() * 0.35, hub, hub);
      });
      linkNearby(ids, 62, 0.12, 0.25);
      [0, 1, 2, 3].forEach((h) => routes.push(walk(ids[h], 7)));
      break;
    }
    default: {
      // Generic seeded cluster (compact project cards).
      const ids = Array.from({ length: 22 }, (_, i) =>
        node(40 + rand() * 320, 25 + rand() * 135, 1.5 + rand() * 2.5, 0.5 + rand() * 0.3, i < 4, i < 4),
      );
      linkNearby(ids, 85, 0.25, 0.15);
      [0, 2].forEach((h) => routes.push(walk(ids[h], 5)));
    }
  }
  return { nodes, edges, routes: routes.filter((r) => r.length >= 2) };
}

/** A packet: soft halo + bright core, moving along `d`, fading in/out at each end. */
function Packet({ d, dur, offset }: { d: string; dur: number; offset: number }) {
  const timing = { dur: `${dur}s`, begin: `-${offset}s`, repeatCount: "indefinite" };
  return (
    <g>
      <circle r="6" className="cst-halo" />
      <circle r="2.6" className="cst-core" />
      <animateMotion {...timing} path={d} keyPoints="0;1;1" keyTimes={`0;${TRAVEL};1`} calcMode="linear" />
      <animate {...timing} attributeName="opacity" values="0;1;1;0;0" keyTimes={`0;0.06;${TRAVEL - 0.06};${TRAVEL};1`} />
    </g>
  );
}

export default function Constellation({
  variant,
  seed,
  flow = "hover",
  className = "",
}: {
  variant: Variant;
  seed: string;
  /** When packets run: while hovered (cards) or whenever visible (backdrops). */
  flow?: "hover" | "always";
  className?: string;
}) {
  const { w, h } = VIEWBOX[variant === "hero" ? "square" : "wide"];
  const { nodes, edges, routes } = build(variant, seed);
  const glowId = `cst-glow-${variant}-${seed}`;
  const pt = (i: number) => `${nodes[i].x} ${nodes[i].y}`;

  // Batch edges into one <path> per opacity step instead of hundreds of <line>s.
  const edgePaths = new Map<number, string>();
  for (const e of edges) {
    const o = Math.round(e.o * 20) / 20;
    edgePaths.set(o, `${edgePaths.get(o) ?? ""}M${pt(e.i)}L${pt(e.j)}`);
  }

  // Each route loops on its own clock; packets are staggered so the visual never pulses in sync.
  const flows: ReactNode[] = [];
  routes.forEach((route, r) => {
    const d = "M" + route.map(pt).join("L");
    let length = 0;
    for (let k = 1; k < route.length; k++)
      length += Math.hypot(nodes[route[k]].x - nodes[route[k - 1]].x, nodes[route[k]].y - nodes[route[k - 1]].y);
    const dur = round(Math.min(Math.max(length / SPEED, 1.2), variant === "hero" ? 5 : 3.2) / TRAVEL, 100);
    const offset = round(((r * 0.37) % 1) * dur, 100);
    flows.push(<path key={`route-${r}`} d={d} className="cst-route" />);
    flows.push(<Packet key={`packet-${r}`} d={d} dur={dur} offset={offset} />);
    // A lone route would sit empty during each packet's rest; send a second one half a loop behind.
    if (routes.length === 1) flows.push(<Packet key={`packet-${r}-b`} d={d} dur={dur} offset={round(offset + dur / 2, 100)} />);
  });

  // Anomaly detection: a scan line sweeps the field; each outlier flashes as it's passed.
  const scan = variant === "scatter-outliers";
  const SCAN_DUR = 3.6;
  const scanFrom = 20;
  const scanTo = 380;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      className={`cst ${className}`}
      data-flow={flow}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Glow stays inside the viewBox so it never shows a clipped, hard edge. */}
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.46} ry={h * 0.48} fill={`url(#${glowId})`} />

      {variant === "series-line" && (
        <g stroke="var(--accent)" strokeOpacity="0.15" strokeDasharray="3 3">
          {[124, 208, 292].map((x) => <line key={x} x1={x} y1={20} x2={x} y2={165} />)}
        </g>
      )}

      <g className="cst-edges" stroke="var(--accent)" strokeWidth="1.2" fill="none">
        {[...edgePaths].map(([o, d]) => (
          <path key={o} d={d} strokeOpacity={o} pathLength={1} />
        ))}
      </g>

      <g className="cst-flow">{flows}</g>

      {scan && (
        <g className="cst-flow">
          <line className="cst-scan" x1={0} y1={8} x2={0} y2={h - 8}>
            <animateTransform attributeName="transform" type="translate" values={`${scanFrom} 0;${scanTo} 0`} dur={`${SCAN_DUR}s`} repeatCount="indefinite" />
          </line>
          {nodes.filter((n) => n.strong).map((n, k) => {
            const f = round((n.x - scanFrom) / (scanTo - scanFrom), 100);
            return (
              <circle key={k} cx={n.x} cy={n.y} r={n.r + 3} className="cst-hit" opacity={0}>
                <animate attributeName="r" values={`${n.r + 3};${n.r + 3};${n.r + 14};${n.r + 14}`} keyTimes={`0;${f};${round(Math.min(f + 0.18, 0.99), 100)};1`} dur={`${SCAN_DUR}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0;0;0.9;0;0" keyTimes={`0;${round(Math.max(f - 0.01, 0), 100)};${f};${round(Math.min(f + 0.18, 0.99), 100)};1`} dur={`${SCAN_DUR}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
        </g>
      )}

      <g fill="var(--accent)" stroke="var(--accent)" strokeWidth="0">
        {nodes.map((n, i) => (
          <g key={i} className="cst-node" style={{ "--d": round(n.x / w, 100) } as CSSProperties}>
            {n.hub && <circle className="cst-ring" cx={n.x} cy={n.y} r={round(n.r + 4)} fill="none" strokeWidth="1" />}
            {scan && n.strong && (
              <circle cx={n.x} cy={n.y} r={round(n.r + 6)} fill="none" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="3 3" />
            )}
            <circle cx={n.x} cy={n.y} r={n.hub ? round(n.r + 1.5) : n.r} className={n.strong ? "cst-strong" : undefined} opacity={n.strong ? 0.92 : n.o} />
          </g>
        ))}
      </g>
    </svg>
  );
}
