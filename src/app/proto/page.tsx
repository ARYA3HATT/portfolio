"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import * as si from "simple-icons";
import Background from "@/components/ui/Background";
import "./proto.css";

// Recreate Project interface locally with id to remain 100% self-contained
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

// VERSION 2: Palette-matched SVG Visual Zone Renderer (generative constellation net)
function Version2Vis({ id, name }: { id: string; name: string }) {
  const seed = getHash(id + name);
  const rand = createPrng(seed);
  
  const nodesCount = 22;
  const nodes: { x: number; y: number; r: number; opacity: number; isHub: boolean }[] = [];
  
  for (let i = 0; i < nodesCount; i++) {
    nodes.push({
      x: 40 + rand() * 320,
      y: 25 + rand() * 135,
      r: 1.5 + rand() * 2.5,
      opacity: 0.5 + rand() * 0.3, // ranges 0.5 to 0.8
      isHub: i < 4, // 4 hub nodes
    });
  }

  // Draw lines connecting points that are close
  const connections: React.ReactNode[] = [];
  for (let i = 0; i < nodesCount; i++) {
    for (let j = i + 1; j < nodesCount; j++) {
      const n1 = nodes[i];
      const n2 = nodes[j];
      const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
      if (dist < 85) {
        const opacity = 0.25 + (1.0 - dist / 85) * 0.15; // ranges 0.25 to 0.4
        connections.push(
          <line
            key={`${i}-${j}`}
            x1={n1.x}
            y1={n1.y}
            x2={n2.x}
            y2={n2.y}
            stroke="var(--accent)"
            strokeWidth="1.2"
            opacity={opacity}
          />
        );
      }
    }
  }

  return (
    <svg viewBox="0 0 400 185" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
      <defs>
        <radialGradient id={`v2-glow-${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      
      {/* Background glow pool */}
      <circle cx="200" cy="92" r="140" fill={`url(#v2-glow-${id})`} />
      
      <g>
        {connections}
        {nodes.map((node, i) => {
          const nodeColor = node.isHub 
            ? "color-mix(in srgb, var(--accent) 70%, var(--text))" 
            : "var(--accent)";
          
          return (
            <g key={i}>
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
              <circle
                cx={node.x}
                cy={node.y}
                r={node.isHub ? node.r + 1.5 : node.r}
                fill={nodeColor}
                opacity={node.isHub ? 0.9 : node.opacity}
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

  // Determine dynamic row glow index mapping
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
              <Version2Vis id={project.id} name={project.name} />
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
              <Version2Vis id={project.id} name={project.name} />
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
