import type { VisualType } from "@/data";

// Decorative node-network visuals. Each project gets a layout that mirrors
// what it does (retrieval graph, pipeline, outliers…), seeded from its id so
// it renders identically on server and client. Pure SVG — no client JS.
// Hub rings pulse via CSS only while the parent `.group` is hovered.

type Variant = VisualType | "hero";
type Node = { x: number; y: number; r: number; o: number; hub: boolean; strong: boolean };
type Line = { a: Node; b: Node; o: number };

const VIEWBOX: Record<"wide" | "square", { w: number; h: number }> = {
  wide: { w: 400, h: 185 },
  square: { w: 400, h: 400 },
};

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
  const lines: Line[] = [];
  const node = (x: number, y: number, r: number, o: number, hub = false, strong = false) => {
    nodes.push({ x: round(x + (rand() - 0.5) * 6), y: round(y + (rand() - 0.5) * 6), r: round(r), o: round(o, 100), hub, strong });
    return nodes.length - 1;
  };
  const line = (i: number, j: number, o: number) => lines.push({ a: nodes[i], b: nodes[j], o });
  const linkNearby = (ids: number[], maxDist: number, base: number, extra: number) => {
    for (let i = 0; i < ids.length; i++)
      for (let j = i + 1; j < ids.length; j++) {
        const d = Math.hypot(nodes[ids[i]].x - nodes[ids[j]].x, nodes[ids[i]].y - nodes[ids[j]].y);
        if (d < maxDist) line(ids[i], ids[j], base + (1 - d / maxDist) * extra);
      }
  };

  switch (variant) {
    case "retrieval-graph": {
      // Parent-child retrieval: 3 parent hubs, each fed by 4 child chunks, converge on one answer.
      const out = node(330, 92, 4.5, 0.95, true, true);
      const hubs = [48, 92, 136].map((y) => node(130, y, 3.5, 0.9, true, true));
      hubs.forEach((h) => {
        line(h, out, 0.38);
        for (let c = 0; c < 4; c++) {
          const angle = Math.PI - 0.7 + (c / 3) * 1.4;
          const dist = 32 + rand() * 12;
          const child = node(nodes[h].x + Math.cos(angle) * dist, nodes[h].y + Math.sin(angle) * dist, 1.5, 0.5 + rand() * 0.3);
          line(child, h, 0.3);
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
      line(s[0], s[1], 0.4);
      line(s[1], s[2], 0.35);
      line(s[1], s[3], 0.35);
      line(s[2], s[4], 0.35);
      line(s[3], s[4], 0.35);
      line(s[4], s[5], 0.4);
      line(s[5], s[6], 0.4);
      line(s[2], node(160, 20, 1.5, 0.6), 0.3);
      line(s[3], node(160, 162, 1.5, 0.6), 0.3);
      const critic = node(270, 50, 1.5, 0.5);
      line(s[5], critic, 0.25);
      line(s[4], critic, 0.2);
      break;
    }
    case "scatter-outliers": {
      // Dense normal cluster plus four far-flung outliers.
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
      // Rising, noisy time series.
      const pts = [[40, 140], [68, 125], [96, 135], [124, 100], [152, 115], [180, 80], [208, 95], [236, 60], [264, 75], [292, 45], [320, 55], [348, 30]];
      const ids = pts.map(([x, y], i) => {
        const hub = i === 5 || i === 9 || i === 11;
        return node(x, y, hub ? 3 : 1.8, hub ? 0.9 : 0.65, hub, hub);
      });
      ids.slice(1).forEach((id, i) => line(ids[i], id, 0.38));
      break;
    }
    case "decision-tree": {
      // Adaptive test: root → splits → leaves → converged ability estimate.
      const root = node(50, 92, 3.5, 0.9, true, true);
      const l2 = [node(120, 55, 3, 0.85, true), node(120, 129, 3, 0.85, true)];
      l2.forEach((n) => line(root, n, 0.35));
      const l3 = [35, 75, 109, 149].map((y) => node(190, y, 2.5, 0.8));
      l3.forEach((n, i) => line(l2[i < 2 ? 0 : 1], n, 0.3));
      const leaves = [25, 45, 65, 85, 99, 119, 139, 159].map((y, i) => {
        const leaf = node(270, y, 1.5, 0.55);
        line(l3[Math.floor(i / 2)], leaf, 0.28);
        return leaf;
      });
      const out = node(340, 92, 4, 0.95, true, true);
      [2, 3, 4, 5].forEach((i) => line(leaves[i], out, 0.27));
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
      break;
    }
    default: {
      // Generic seeded cluster (compact project cards).
      const ids = Array.from({ length: 22 }, (_, i) =>
        node(40 + rand() * 320, 25 + rand() * 135, 1.5 + rand() * 2.5, 0.5 + rand() * 0.3, i < 4, i < 4),
      );
      linkNearby(ids, 85, 0.25, 0.15);
    }
  }
  return { nodes, lines };
}

export default function Constellation({
  variant,
  seed,
  className = "",
}: {
  variant: Variant;
  seed: string;
  className?: string;
}) {
  const { w, h } = VIEWBOX[variant === "hero" ? "square" : "wide"];
  const { nodes, lines } = build(variant, seed);
  const glowId = `cst-glow-${variant}-${seed}`;
  // Batch lines into one <path> per opacity step instead of hundreds of <line>s.
  const paths = new Map<number, string>();
  for (const l of lines) {
    const o = Math.round(l.o * 20) / 20;
    paths.set(o, `${paths.get(o) ?? ""}M${l.a.x} ${l.a.y}L${l.b.x} ${l.b.y}`);
  }

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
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

      <g stroke="var(--accent)" strokeWidth="1.2" fill="none">
        {[...paths].map(([o, d]) => (
          <path key={o} d={d} strokeOpacity={o} />
        ))}
      </g>

      <g fill="var(--accent)" stroke="var(--accent)" strokeWidth="0">
        {nodes.map((n, i) => (
          <g key={i}>
            {n.hub && <circle className="cst-ring" cx={n.x} cy={n.y} r={round(n.r + 4)} fill="none" strokeWidth="1" />}
            {variant === "scatter-outliers" && n.strong && (
              <circle cx={n.x} cy={n.y} r={round(n.r + 6)} fill="none" strokeOpacity="0.4" strokeWidth="0.8" strokeDasharray="3 3" />
            )}
            <circle cx={n.x} cy={n.y} r={n.hub ? round(n.r + 1.5) : n.r} className={n.strong ? "cst-strong" : undefined} opacity={n.strong ? 0.92 : n.o} />
          </g>
        ))}
      </g>
    </svg>
  );
}
