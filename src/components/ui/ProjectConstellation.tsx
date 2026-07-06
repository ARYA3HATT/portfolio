"use client";

import React from "react";

export type ConstellationType =
  | "retrieval-graph"
  | "pipeline-flow"
  | "scatter-outliers"
  | "series-line"
  | "decision-tree"
  | "generic";

interface ProjectConstellationProps {
  visualType: ConstellationType;
  projectId: string;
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

export default function ProjectConstellation({ visualType, projectId }: ProjectConstellationProps) {
  const [renderAnimation, setRenderAnimation] = React.useState(false);
  React.useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches && window.innerWidth > 768) {
      setRenderAnimation(true);
    }
  }, []);

  const { nodes, connections } = React.useMemo(() => {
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

    return { nodes, connections };
  }, [projectId, visualType]);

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
                  {renderAnimation && (
                    <>
                      <animate attributeName="r" values={`${node.r + 2};${node.r + 8};${node.r + 2}`} dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.35;0.1;0.35" dur="3s" repeatCount="indefinite" />
                    </>
                  )}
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
