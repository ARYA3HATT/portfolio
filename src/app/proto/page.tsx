"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import * as si from "simple-icons";
import Background from "@/components/ui/Background";
import "./proto.css";

// Recreate Project types and interfaces locally to remain 100% self-contained
type ConstellationType =
  | "retrieval-graph"
  | "pipeline-flow"
  | "scatter-outliers"
  | "series-line"
  | "decision-tree"
  | "generic";

interface ProtoProject {
  id: string;
  num: string;
  name: string;
  tagline: string;
  status: string;
  desc: string;
  stack: string[];
  repo: string;
  paper?: string;
  results?: { val: string; label: string }[];
  coreIdea?: string;
  visualType: ConstellationType;
}

// Map tech names to simple-icons SVG path details
const getIconPath = (tech: string): string => {
  const normalized = tech.toLowerCase().replace(/[^a-z0-9]/g, "");
  let mappedKey = "";
  
  if (normalized === "python") mappedKey = "siPython";
  else if (normalized === "langchain") mappedKey = "siLangchain";
  else if (normalized === "langgraph") mappedKey = "siLanggraph";
  else if (normalized === "fastapi") mappedKey = "siFastapi";
  else if (normalized === "celery") mappedKey = "siCelery";
  else if (normalized === "redis") mappedKey = "siRedis";
  else if (normalized === "scikitlearn") mappedKey = "siScikitlearn";
  else if (normalized === "pandas") mappedKey = "siPandas";
  else if (normalized === "docker") mappedKey = "siDocker";
  else if (normalized === "pytorch") mappedKey = "siPytorch";

  if (mappedKey && (si as any)[mappedKey]) {
    return (si as any)[mappedKey].path;
  }
  
  return "M12 3L3 12l9 9 9-9z";
};

// Custom TechStack component with ResizeObserver offset wrap check
function TechStack({ stack }: { stack: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [wrappedIndices, setWrappedIndices] = useState<Set<number>>(new Set());

  useEffect(() => {
    const checkWrap = () => {
      if (!containerRef.current) return;
      const children = Array.from(containerRef.current.children) as HTMLElement[];
      const newWrapped = new Set<number>();

      for (let i = 0; i < children.length - 1; i++) {
        const current = children[i];
        const next = children[i + 1];
        if (current && next && current.offsetTop !== next.offsetTop) {
          newWrapped.add(i); // hide connector before next chip
        }
      }
      setWrappedIndices(newWrapped);
    };

    checkWrap();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(checkWrap);
      if (containerRef.current) observer.observe(containerRef.current);
      return () => observer.disconnect();
    } else {
      window.addEventListener("resize", checkWrap);
      return () => window.removeEventListener("resize", checkWrap);
    }
  }, [stack]);

  return (
    <div ref={containerRef} className="proto-tech-container">
      {stack.map((item, idx) => {
        const path = getIconPath(item);
        return (
          <div key={item} className="proto-tech-item-wrapper">
            {idx > 0 && (
              <span
                className="proto-tech-connector"
                style={{
                  visibility: wrappedIndices.has(idx - 1) ? "hidden" : "visible",
                }}
              />
            )}
            <div className="proto-tech-chip">
              <span className="proto-tech-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="currentColor"
                >
                  <path d={path} />
                </svg>
              </span>
              <span className="proto-tech-name">{item}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// VERSION 1: Colored SVG Visual Zone Renderer (original portfolio style)
function Version1Vis({ id }: { id: string }) {
  if (id === "vapt-agent") {
    return (
      <svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <rect width="400" height="185" fill="#050912" />
        <g stroke="rgba(0,255,200,.04)" strokeWidth="1">
          <line x1="0" y1="37" x2="400" y2="37" /><line x1="0" y1="74" x2="400" y2="74" />
          <line x1="0" y1="111" x2="400" y2="111" /><line x1="0" y1="148" x2="400" y2="148" />
          <line x1="80" y1="0" x2="80" y2="185" /><line x1="160" y1="0" x2="160" y2="185" />
          <line x1="240" y1="0" x2="240" y2="185" /><line x1="320" y1="0" x2="320" y2="185" />
        </g>
        <g opacity=".8">
          <circle cx="105" cy="92" r="50" fill="none" stroke="#00ccaa" strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="105" cy="92" r="32" fill="none" stroke="#00ffcc" strokeWidth="1.5" />
          <circle cx="105" cy="92" r="8" fill="#00ffcc" opacity=".7" />
          <line x1="105" y1="92" x2="140" y2="57" stroke="#00ffcc" strokeWidth="2" strokeLinecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 105 92" to="360 105 92" dur="4s" repeatCount="indefinite" />
          </line>
        </g>
        <rect x="238" y="24" width="144" height="137" rx="3" fill="rgba(0,0,0,.65)" stroke="rgba(0,255,200,.2)" strokeWidth="1" />
        <text x="248" y="44" fontFamily="monospace" fontSize="8" fill="rgba(0,255,200,.8)" fontWeight="bold">[LOCAL RAG AUDIT]</text>
        <text x="248" y="62" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,.5)">&gt; SCANNING report.xml</text>
        <text x="248" y="78" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,.5)">&gt; OWASP A01-A10 [LOADED]</text>
        <text x="248" y="94" fontFamily="monospace" fontSize="8" fill="#ff3b5c">&gt; Severity: HIGH (8.8)</text>
        <text x="248" y="110" fontFamily="monospace" fontSize="8" fill="rgba(0,255,200,.75)">&gt; LLM VAPT AUDIT OK</text>
        <text x="248" y="126" fontFamily="monospace" fontSize="7" fill="rgba(0,255,200,.4)">Zero-egress Local Inference</text>
      </svg>
    );
  }

  if (id === "agent-pipeline") {
    return (
      <svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <rect width="400" height="185" fill="#080512" />
        <g stroke="rgba(153,102,255,.04)" strokeWidth="1">
          <line x1="0" y1="46" x2="400" y2="46" /><line x1="0" y1="92" x2="400" y2="92" />
          <line x1="0" y1="138" x2="400" y2="138" />
          <line x1="100" y1="0" x2="100" y2="185" /><line x1="200" y1="0" x2="200" y2="185" />
          <line x1="300" y1="0" x2="300" y2="185" />
        </g>
        <g opacity=".8">
          <path d="M40,92 L90,42 L150,42 L200,92 L150,142 L90,142 Z" fill="none" stroke="rgba(153,102,255,.3)" strokeWidth="1.5" />
          <circle cx="40" cy="92" r="6" fill="#9966ff" opacity=".9"><animate attributeName="r" values="6;8;6" dur="2.2s" repeatCount="indefinite" /></circle>
          <circle cx="90" cy="42" r="5" fill="#a87cff" opacity=".8" />
          <circle cx="150" cy="42" r="5" fill="#a87cff" opacity=".8" />
          <circle cx="200" cy="92" r="6" fill="#9966ff" opacity=".9" />
          <circle cx="150" cy="142" r="5" fill="#a87cff" opacity=".8" />
          <circle cx="90" cy="142" r="5" fill="#a87cff" opacity=".8" />
          <circle cx="40" cy="92" r="3" fill="#ff66cc">
            <animate attributeName="cx" values="40;90;150;200;150;90;40" dur="4.5s" repeatCount="indefinite" />
            <animate attributeName="cy" values="92;42;42;92;142;142;92" dur="4.5s" repeatCount="indefinite" />
          </circle>
        </g>
        <rect x="238" y="24" width="144" height="137" rx="3" fill="rgba(0,0,0,.65)" stroke="rgba(153,102,255,.2)" strokeWidth="1" />
        <text x="248" y="44" fontFamily="monospace" fontSize="8" fill="rgba(153,102,255,.85)" fontWeight="bold">[7-NODE PIPELINE]</text>
        <text x="248" y="62" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,.5)">State: PIPELINE_EXEC</text>
        <text x="248" y="76" fontFamily="monospace" fontSize="7" fill="rgba(255,255,255,.5)">Critic Consensus: 0.94</text>
        <text x="248" y="90" fontFamily="monospace" fontSize="7" fill="#00ffcc">Status: GENERATION_OK</text>
        <text x="248" y="104" fontFamily="monospace" fontSize="7" fill="rgba(255,100,200,.85)">Queue: Celery (6 workers)</text>
        <text x="248" y="118" fontFamily="monospace" fontSize="7" fill="rgba(153,102,255,.45)">Broker: Redis cluster</text>
      </svg>
    );
  }

  if (id === "trader-sentiment") {
    return (
      <svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <rect width="400" height="185" fill="#060a12"/>
        <rect x="28" y="88" width="13" height="52" fill="rgba(0,200,100,.42)" rx="1"/><rect x="50" y="68" width="13" height="72" fill="rgba(0,200,100,.42)" rx="1"/><rect x="72" y="84" width="13" height="44" fill="rgba(220,50,50,.38)" rx="1"/><rect x="94" y="98" width="13" height="58" fill="rgba(220,50,50,.38)" rx="1"/><rect x="116" y="62" width="13" height="78" fill="rgba(0,200,100,.42)" rx="1"/><rect x="138" y="78" width="13" height="50" fill="rgba(0,200,100,.42)" rx="1"/><rect x="160" y="92" width="13" height="56" fill="rgba(220,50,50,.38)" rx="1"/><rect x="182" y="52" width="13" height="80" fill="rgba(0,200,100,.5)" rx="1"/><rect x="204" y="68" width="13" height="68" fill="rgba(0,200,100,.42)" rx="1"/>
        <polyline fill="none" stroke="rgba(100,150,255,.5)" strokeWidth="1.5" points="28,115 72,95 116,80 160,110 204,68 248,92"/>
        <g transform="translate(308,90)"><path d="M-52,0 A52,52 0 0,1 52,0" fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="9"/><path d="M-52,0 A52,52 0 0,1 18,-32" fill="none" stroke="#ff6600" strokeWidth="9" strokeLinecap="round" opacity=".65"/><text x="0" y="22" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#ff9944">FEAR</text><text x="0" y="5" textAnchor="middle" fontFamily="monospace" fontSize="17" fill="#ffaa44" fontWeight="bold">32</text><line x1="0" y1="0" x2="14" y2="-29" stroke="#ffaa44" strokeWidth="2" strokeLinecap="round" opacity=".75"/></g>
      </svg>
    );
  }

  return null;
}

// Deterministic hash utility
const getHash = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
};

// Deterministic PRNG generator
const createPrng = (seed: number) => {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};

// VERSION 2: Reusable, Type-Driven Bespoke Constellation component
function ProjectConstellation({ visualType, projectId }: { visualType: ConstellationType; projectId: string }) {
  const seed = getHash(projectId + visualType);
  const rand = createPrng(seed);
  
  const nodes: { x: number; y: number; r: number; opacity: number; isHub: boolean; colorType: "accent" | "emphasis" }[] = [];
  const connections: { x1: number; y1: number; x2: number; y2: number; opacity: number }[] = [];

  // Helper to add nodes with jitter
  const addNode = (x: number, y: number, r: number, opacity: number, isHub = false, colorType: "accent" | "emphasis" = "accent") => {
    const jx = (rand() - 0.5) * 6;
    const jy = (rand() - 0.5) * 6;
    nodes.push({ x: x + jx, y: y + jy, r, opacity, isHub, colorType });
    return nodes.length - 1;
  };

  // Helper to add connections
  const addLine = (i: number, j: number, opacity: number) => {
    if (nodes[i] && nodes[j]) {
      connections.push({
        x1: nodes[i].x,
        y1: nodes[i].y,
        x2: nodes[j].x,
        y2: nodes[j].y,
        opacity,
      });
    }
  };

  if (visualType === "retrieval-graph") {
    // Hierarchical Parent-Child retrieval layout
    // 1. Output Node on far right
    const outIdx = addNode(330, 92, 4.5, 0.95, true, "emphasis");

    // 3 Parent Hub Nodes on middle-left
    const hubs = [
      addNode(130, 48, 3.5, 0.9, true, "emphasis"),
      addNode(130, 92, 3.5, 0.9, true, "emphasis"),
      addNode(130, 136, 3.5, 0.9, true, "emphasis"),
    ];

    // Connect parents to output
    hubs.forEach(h => addLine(h, outIdx, 0.38));

    // For each hub, add a child cluster of 4 small nodes branching off
    hubs.forEach((h) => {
      const cy = nodes[h].y;
      const cx = nodes[h].x;
      for (let c = 0; c < 4; c++) {
        // Child coordinates spread to the left
        const angle = Math.PI - 0.7 + (c / 3) * 1.4; // spread leftwards
        const dist = 32 + rand() * 12;
        const x = cx + Math.cos(angle) * dist;
        const y = cy + Math.sin(angle) * dist;
        const childIdx = addNode(x, y, 1.5, 0.5 + rand() * 0.3, false, "accent");
        addLine(childIdx, h, 0.3);
      }
    });

  } else if (visualType === "pipeline-flow") {
    // Left-to-right sequential path nodes (staged pipeline)
    const stages = [
      addNode(50, 92, 3.5, 0.9, true, "emphasis"),
      addNode(105, 92, 3.0, 0.85, true, "emphasis"),
      // Parallel split
      addNode(160, 52, 3.0, 0.85, true, "accent"),
      addNode(160, 132, 3.0, 0.85, true, "accent"),
      addNode(215, 92, 3.0, 0.85, true, "emphasis"),
      addNode(270, 92, 3.0, 0.85, true, "emphasis"),
      addNode(335, 92, 4.0, 0.95, true, "emphasis"),
    ];

    // Connect stage nodes
    addLine(stages[0], stages[1], 0.4);
    addLine(stages[1], stages[2], 0.35);
    addLine(stages[1], stages[3], 0.35);
    addLine(stages[2], stages[4], 0.35);
    addLine(stages[3], stages[4], 0.35);
    addLine(stages[4], stages[5], 0.4);
    addLine(stages[5], stages[6], 0.4);

    // Parallel sub-nodes branching off split hubs
    const sub1 = addNode(160, 20, 1.5, 0.6, false, "accent");
    addLine(stages[2], sub1, 0.3);
    const sub2 = addNode(160, 162, 1.5, 0.6, false, "accent");
    addLine(stages[3], sub2, 0.3);
    
    // Add micro feedback/critic loops
    const subCrit = addNode(270, 50, 1.5, 0.5, false, "accent");
    addLine(stages[5], subCrit, 0.25);
    addLine(stages[4], subCrit, 0.2);

  } else if (visualType === "scatter-outliers") {
    // Dense central cluster of standard nodes
    const denseCount = 20;
    const denseIndices: number[] = [];
    for (let i = 0; i < denseCount; i++) {
      const r = rand() * 45;
      const angle = rand() * Math.PI * 2;
      const x = 180 + Math.cos(angle) * r;
      const y = 92 + Math.sin(angle) * r;
      denseIndices.push(addNode(x, y, 1.2 + rand() * 1.5, 0.45 + rand() * 0.25, false, "accent"));
    }

    // Connect close nodes in dense cluster
    for (let i = 0; i < denseCount; i++) {
      for (let j = i + 1; j < denseCount; j++) {
        const n1 = nodes[denseIndices[i]];
        const n2 = nodes[denseIndices[j]];
        const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
        if (dist < 42) {
          addLine(denseIndices[i], denseIndices[j], (1 - dist / 42) * 0.3);
        }
      }
    }

    // 4 large outlier nodes scattered far away
    addNode(60, 40, 3.5, 0.95, true, "emphasis");
    addNode(340, 50, 3.5, 0.95, true, "emphasis");
    addNode(75, 145, 3.5, 0.95, true, "emphasis");
    addNode(325, 140, 3.5, 0.95, true, "emphasis");

  } else if (visualType === "series-line") {
    // Sequential price curve path
    const traceCoords = [
      [40, 140], [68, 125], [96, 135], [124, 100], [152, 115],
      [180, 80], [208, 95], [236, 60], [264, 75], [292, 45],
      [320, 55], [348, 30]
    ];
    const traceIndices = traceCoords.map((coord, idx) => {
      const isHub = idx === 5 || idx === 9 || idx === 11;
      return addNode(coord[0], coord[1], isHub ? 3.0 : 1.8, isHub ? 0.9 : 0.65, isHub, isHub ? "emphasis" : "accent");
    });

    // Connect sequentially
    for (let i = 0; i < traceIndices.length - 1; i++) {
      addLine(traceIndices[i], traceIndices[i+1], 0.38);
    }

  } else if (visualType === "decision-tree") {
    // Root node
    const root = addNode(50, 92, 3.5, 0.9, true, "emphasis");

    // Level 2 split
    const l2 = [
      addNode(120, 55, 3.0, 0.85, true, "accent"),
      addNode(120, 129, 3.0, 0.85, true, "accent"),
    ];
    l2.forEach(n => addLine(root, n, 0.35));

    // Level 3 split
    const l3 = [
      addNode(190, 35, 2.5, 0.8, false, "accent"),
      addNode(190, 75, 2.5, 0.8, false, "accent"),
      addNode(190, 109, 2.5, 0.8, false, "accent"),
      addNode(190, 149, 2.5, 0.8, false, "accent"),
    ];
    addLine(l2[0], l3[0], 0.3);
    addLine(l2[0], l3[1], 0.3);
    addLine(l2[1], l3[2], 0.3);
    addLine(l2[1], l3[3], 0.3);

    // Level 4 leaf nodes on the right
    const leafY = [25, 45, 65, 85, 99, 119, 139, 159];
    const leafs = leafY.map((y, idx) => {
      const leafIdx = addNode(270, y, 1.5, 0.55, false, "accent");
      const parentIdx = l3[Math.floor(idx / 2)];
      addLine(parentIdx, leafIdx, 0.28);
      return leafIdx;
    });

    // Converging output node at far right
    const finalOut = addNode(340, 92, 4.0, 0.95, true, "emphasis");
    addLine(leafs[2], finalOut, 0.25);
    addLine(leafs[3], finalOut, 0.28);
    addLine(leafs[4], finalOut, 0.28);
    addLine(leafs[5], finalOut, 0.25);

  } else {
    // "generic" - fallback random constellation
    const nodesCount = 22;
    for (let i = 0; i < nodesCount; i++) {
      addNode(
        40 + rand() * 320,
        25 + rand() * 135,
        1.5 + rand() * 2.5,
        0.5 + rand() * 0.3,
        i < 4,
        i < 4 ? "emphasis" : "accent"
      );
    }
    // Connect close nodes
    for (let i = 0; i < nodesCount; i++) {
      for (let j = i + 1; j < nodesCount; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < 85) {
          addLine(i, j, 0.25 + (1.0 - dist / 85) * 0.15);
        }
      }
    }
  }

  return (
    <svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id={`v2-glow-${projectId}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Background glow pool */}
      <circle cx="200" cy="92" r="140" fill={`url(#v2-glow-${projectId})`} />

      {/* Trader Sentiment time-series vertical ticks */}
      {visualType === "series-line" && (
        <g stroke="rgba(68,102,255,0.06)" strokeWidth="1" strokeDasharray="3,3">
          <line x1="124" y1="20" x2="124" y2="165" />
          <line x1="208" y1="20" x2="208" y2="165" />
          <line x1="292" y1="20" x2="292" y2="165" />
        </g>
      )}
      
      <g>
        {connections.map((c, idx) => (
          <line
            key={`line-${idx}`}
            x1={c.x1}
            y1={c.y1}
            x2={c.x2}
            y2={c.y2}
            stroke="var(--accent)"
            strokeWidth="1.2"
            opacity={c.opacity}
          />
        ))}
        {nodes.map((node, i) => {
          const nodeColor = node.colorType === "emphasis"
            ? "color-mix(in srgb, var(--accent) 70%, var(--text))"
            : "var(--accent)";
          
          return (
            <g key={`node-${i}`}>
              {node.isHub && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r + 5}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  opacity={0.35}
                >
                  <animate attributeName="r" values={`${node.r + 2};${node.r + 8};${node.r + 2}`} dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.35;0.1;0.35" dur="3s" repeatCount="indefinite" />
                </circle>
              )}
              {visualType === "scatter-outliers" && node.colorType === "emphasis" && (
                /* Highlight ring for outliers */
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r + 6}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.8"
                  opacity="0.4"
                  strokeDasharray="3,3"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.isHub ? node.r + 1.5 : node.r}
                fill={nodeColor}
                opacity={node.colorType === "emphasis" ? 0.9 : node.opacity}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

// Single visual row layout component to prevent massive code repetition
function ProjectRow({
  project,
  index,
  isRev,
  visualVersion,
}: {
  project: ProtoProject;
  index: number;
  isRev: boolean;
  visualVersion: 1 | 2;
}) {
  const rowVariantsLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
        staggerChildren: 0.06,
      },
    },
  };

  const rowVariantsRight = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
        staggerChildren: 0.06,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const glowClass = index === 0 ? "proto-pane-glow-row1" : index === 1 ? "proto-pane-glow-row2" : "proto-pane-glow-row3";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={isRev ? rowVariantsRight : rowVariantsLeft}
      className={`proto-row ${isRev ? "proto-row-rev" : ""}`}
    >
      {/* Unified Glass Pane Backing */}
      <div className={`proto-glass-pane ${isRev ? "proto-glass-pane-right" : "proto-glass-pane-left"}`}>
        <div className={`proto-pane-fill ${isRev ? "proto-pane-fill-right" : "proto-pane-fill-left"}`} />
        <div className={`proto-pane-glow ${glowClass}`} />
        <div className="proto-pane-grain" />
      </div>

      {/* LEFT Identity Panel (L / R / L) */}
      {!isRev ? (
        <div className="proto-identity-panel">
          {/* Upper Visual Zone */}
          <div className="proto-identity-visual-zone" style={{ opacity: visualVersion === 2 ? 0.95 : 0.6 }}>
            {visualVersion === 1 ? (
              <Version1Vis id={project.id} />
            ) : (
              <ProjectConstellation visualType={project.visualType} projectId={project.id} />
            )}
          </div>
          <motion.div variants={childVariants} className="proto-identity-content">
            <h2 className="proto-name-hero">{project.name}</h2>
            <p className="proto-tagline">{project.tagline}</p>
            <div className="proto-status-pill">
              <span className="pulse-dot" />
              <span>{project.status}</span>
            </div>
            <div className="proto-actions">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "11px", padding: "10px 20px" }}
              >
                Code
              </a>
              {project.paper && (
                <a
                  href={project.paper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proto-paper-link"
                >
                  Paper ↗
                </a>
              )}
            </div>
          </motion.div>
        </div>
      ) : (
        /* Left Story Panel for Right-Aligned Rows */
        <div className="proto-story-panel">
          <motion.div variants={childVariants} className="proto-block-story">
            <p className="proto-story-overview">{project.desc}</p>
          </motion.div>
          <div className="proto-story-gap-sm" />
          <motion.div variants={childVariants} className="proto-block-story">
            <span className="proto-story-label">Tech Stack</span>
            <TechStack stack={project.stack} />
          </motion.div>
          <div className="proto-story-gap-lg" />
          {project.coreIdea && (
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Core Idea</span>
              <div className="proto-core-idea-box">
                <p className="proto-core-idea-text">{project.coreIdea}</p>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* RIGHT Story Panel / RIGHT Identity Panel */}
      {!isRev ? (
        /* Right Story Panel for Left-Aligned Rows */
        <div className="proto-story-panel">
          <motion.div variants={childVariants} className="proto-block-story">
            <p className="proto-story-overview">{project.desc}</p>
          </motion.div>
          <div className="proto-story-gap-sm" />
          <motion.div variants={childVariants} className="proto-block-story">
            <span className="proto-story-label">Tech Stack</span>
            <TechStack stack={project.stack} />
          </motion.div>
          <div className="proto-story-gap-lg" />
          {project.results && (
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Results</span>
              <div className="proto-crescendo-container">
                {project.results.map((metric) => (
                  <div key={metric.label} className="proto-metric-box">
                    <span className="proto-metric-value">{metric.val}</span>
                    <span className="proto-metric-lbl">{metric.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      ) : (
        /* Right Identity Panel for Right-Aligned Rows */
        <div className="proto-identity-panel">
          {/* Upper Visual Zone */}
          <div className="proto-identity-visual-zone" style={{ opacity: visualVersion === 2 ? 0.95 : 0.6 }}>
            {visualVersion === 1 ? (
              <Version1Vis id={project.id} />
            ) : (
              <ProjectConstellation visualType={project.visualType} projectId={project.id} />
            )}
          </div>
          <motion.div variants={childVariants} className="proto-identity-content">
            <h2 className="proto-name-hero">{project.name}</h2>
            <p className="proto-tagline">{project.tagline}</p>
            <div className="proto-status-pill">
              <span className="pulse-dot" />
              <span>{project.status}</span>
            </div>
            <div className="proto-actions">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "11px", padding: "10px 20px" }}
              >
                Code
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

export default function ProtoPage() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    setTheme(currentTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    setTheme(nextTheme);
  };

  // Mock data for visual visual validation rows
  const projectsList: ProtoProject[] = [
    {
      id: "vapt-agent",
      num: "01",
      name: "RAG-Powered VAPT Analyst Agent",
      tagline: "Zero-egress security assessment on local LLMs",
      status: "Research · paper under review",
      desc: "An air-gapped, zero-egress agent that automates vulnerability assessment using local LLMs. It maps pentest scan inputs to the right vulnerability contexts over OWASP Top-10 and NVD/CVE data, then emits structured JSON audit reports — entirely offline on edge hardware.",
      stack: ["Python", "LangChain", "ChromaDB", "Llama-3", "Gemma-2", "Sentence-Transformers", "FastAPI"],
      repo: "https://github.com/ARYA3HATT/sovereign-vapt-x-core",
      paper: "https://github.com/ARYA3HATT/sovereign-vapt-x-paper",
      results: [
        { val: "68.57%", label: "HIT RATE@3" },
        { val: "0.433", label: "MRR" },
      ],
      visualType: "retrieval-graph",
    },
    {
      id: "agent-pipeline",
      num: "02",
      name: "Distributed Multi-Agent AI Content Pipeline",
      tagline: "Fault-tolerant multimodal orchestration",
      status: "Production Prototype",
      desc: "A fault-tolerant multi-agent system that orchestrates multimodal content generation. A 7-node state machine moves work through research → strategy → generation → critique → packaging, with parallel critics and fallback chains.",
      stack: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "async"],
      repo: "https://github.com/ARYA3HATT/ai-creative-pipeline",
      coreIdea: "A LangGraph state machine where parallel VLM critics score generated assets and automatically retry the low-scoring ones through fallback chains — fault tolerance as a first-class design goal, not an afterthought.",
      visualType: "pipeline-flow",
    },
    {
      id: "trader-sentiment",
      num: "03",
      name: "Trader Behavior & Market-Sentiment Analysis",
      tagline: "Sentiment-driven trading signals at scale",
      status: "Data Science",
      desc: "How crypto market sentiment (the Bitcoin Fear/Greed Index) drives trader behaviour on Hyperliquid, across 200K+ records. End-to-end: data cleaning, statistical testing, behavioural segmentation, and a next-day profitability classifier.",
      stack: ["Python", "scikit-learn", "pandas", "K-Means", "time-series CV"],
      repo: "https://github.com/ARYA3HATT/trader-sentiment-analysis",
      results: [
        { val: "0.89", label: "AVG PRECISION" },
        { val: "200K+", label: "RECORDS" },
      ],
      visualType: "series-line",
    },
  ];

  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "var(--bg)", overflow: "hidden" }}>
      {/* Visual background elements */}
      <Background />

      {/* Proto Controls fixed panel */}
      <div className="proto-controls">
        <span className="proto-controls-title">Proto Controls</span>
        <div className="proto-controls-btns">
          <button onClick={toggleTheme} className="proto-ctrl-btn">
            Theme: {theme === "dark" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>

      <div className="proto-wrapper">
        
        {/* Aesthetic Pass 1: Version 1 (Colored SVGs) */}
        <div className="proto-compare-header">
          Version 1: Colored (Existing ProjectVis Style)
        </div>
        
        {projectsList.map((project, idx) => (
          <ProjectRow
            key={`v1-${project.id}`}
            project={project}
            index={idx}
            isRev={idx === 1} // Row 2 alternates to the right side
            visualVersion={1}
          />
        ))}

        {/* Aesthetic Pass 2: Version 2 (Palette-Matched Constellations) */}
        <div className="proto-compare-header" style={{ marginTop: "160px" }}>
          Version 2: Palette-Matched (Generative Constellation)
        </div>

        {projectsList.map((project, idx) => (
          <ProjectRow
            key={`v2-${project.id}`}
            project={project}
            index={idx}
            isRev={idx === 1} // Row 2 alternates to the right side
            visualVersion={2}
          />
        ))}

        {/* 2-Card Grid Strip */}
        <div className="proto-grid-strip" style={{ marginTop: "120px" }}>
          {/* Grid Card 1 */}
          <div className="proto-grid-card">
            {/* Glass backing */}
            <div className="proto-glass-pane proto-glass-pane-left">
              <div className="proto-pane-fill proto-pane-fill-left" />
              <div className="proto-pane-grain" />
            </div>

            {/* Grid Card Visual Zone */}
            <div className="proto-grid-card-visual-zone">
              <ProjectConstellation visualType="generic" projectId="voice-recognition" />
            </div>

            <h3 className="proto-grid-card-title">Voice Recognition Classifier</h3>
            <p className="proto-grid-card-desc">
              Acoustic classifier over 40+ features (MFCCs, chroma) via Librosa, cross-validated to 98% accuracy.
            </p>
            <div className="proto-grid-card-tech">Python · Librosa · SVM · scikit-learn</div>
            <div style={{ marginTop: "8px", position: "relative", zIndex: 5 }}>
              <a
                href="https://github.com/ARYA3HATT/voice-recognition"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "10px", padding: "8px 16px" }}
              >
                Code
              </a>
            </div>
          </div>

          {/* Grid Card 2 */}
          <div className="proto-grid-card">
            {/* Glass backing */}
            <div className="proto-glass-pane proto-glass-pane-left">
              <div className="proto-pane-fill proto-pane-fill-left" />
              <div className="proto-pane-grain" />
            </div>

            {/* Grid Card Visual Zone */}
            <div className="proto-grid-card-visual-zone">
              <ProjectConstellation visualType="generic" projectId="network-scanner" />
            </div>

            <h3 className="proto-grid-card-title">Python Network Scanner</h3>
            <p className="proto-grid-card-desc">
              A lightweight network and port scanner built to learn socket programming.
            </p>
            <div className="proto-grid-card-tech">Python · sockets</div>
            <div style={{ marginTop: "8px", position: "relative", zIndex: 5 }}>
              <a
                href="https://github.com/ARYA3HATT/python_network_scanner"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "10px", padding: "8px 16px" }}
              >
                Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
