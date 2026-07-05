"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import * as si from "simple-icons";
import Background from "@/components/ui/Background";
import "./proto.css";

// Recreate Project interface locally to remain 100% self-contained
interface ProtoProject {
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
  
  // Generic outlined/filled diamond glyph path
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

  // Mock data for Prototype v3 Flagship Rows
  const row1Project: ProtoProject = {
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
  };

  const row2Project: ProtoProject = {
    num: "02",
    name: "Distributed Multi-Agent AI Content Pipeline",
    tagline: "Fault-tolerant multimodal orchestration",
    status: "Production Prototype",
    desc: "A fault-tolerant multi-agent system that orchestrates multimodal content generation. A 7-node state machine moves work through research → strategy → generation → critique → packaging, with parallel critics and fallback chains.",
    stack: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "async"],
    repo: "https://github.com/ARYA3HATT/ai-creative-pipeline",
    coreIdea: "A LangGraph state machine where parallel VLM critics score generated assets and automatically retry the low-scoring ones through fallback chains — fault tolerance as a first-class design goal, not an afterthought.",
  };

  const row3Project: ProtoProject = {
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
  };

  // Staggered Entrance-on-arrival motion variants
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
        {/* ROW 1 — panel LEFT — Results mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={rowVariantsLeft}
          className="proto-row"
        >
          {/* Unified Glass Pane Backing */}
          <div className="proto-glass-pane proto-glass-pane-left">
            <div className="proto-pane-fill proto-pane-fill-left" />
            <div className="proto-pane-glow proto-pane-glow-row1" />
            <div className="proto-pane-grain" />
          </div>

          {/* LEFT Identity Panel */}
          <div className="proto-identity-panel">
            <motion.div variants={childVariants} className="proto-identity-content">
              <h2 className="proto-name-hero">{row1Project.name}</h2>
              <p className="proto-tagline">{row1Project.tagline}</p>
              <div className="proto-status-pill">
                <span className="pulse-dot" />
                <span>{row1Project.status}</span>
              </div>
              <div className="proto-actions">
                <a
                  href={row1Project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ fontSize: "11px", padding: "10px 20px" }}
                >
                  Code
                </a>
                {row1Project.paper && (
                  <a
                    href={row1Project.paper}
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

          {/* RIGHT Story Panel */}
          <div className="proto-story-panel">
            {/* 1. Overview */}
            <motion.div variants={childVariants} className="proto-block-story">
              <p className="proto-story-overview">{row1Project.desc}</p>
            </motion.div>
            <div className="proto-story-gap-sm" />

            {/* 2. Tech Stack Chips */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <TechStack stack={row1Project.stack} />
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 3. Results Crescendo */}
            {row1Project.results && (
              <motion.div variants={childVariants} className="proto-block-story">
                <span className="proto-story-label">Results</span>
                <div className="proto-crescendo-container">
                  {row1Project.results.map((metric) => (
                    <div key={metric.label} className="proto-metric-box">
                      <span className="proto-metric-value">{metric.val}</span>
                      <span className="proto-metric-lbl">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* ROW 2 — panel RIGHT — Core Idea mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={rowVariantsRight}
          className="proto-row proto-row-rev"
        >
          {/* Unified Glass Pane Backing */}
          <div className="proto-glass-pane proto-glass-pane-right">
            <div className="proto-pane-fill proto-pane-fill-right" />
            <div className="proto-pane-glow proto-pane-glow-row2" />
            <div className="proto-pane-grain" />
          </div>

          {/* LEFT Story Panel */}
          <div className="proto-story-panel">
            {/* 1. Overview */}
            <motion.div variants={childVariants} className="proto-block-story">
              <p className="proto-story-overview">{row2Project.desc}</p>
            </motion.div>
            <div className="proto-story-gap-sm" />

            {/* 2. Tech Stack Chips */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <TechStack stack={row2Project.stack} />
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 3. Core Idea payoff */}
            {row2Project.coreIdea && (
              <motion.div variants={childVariants} className="proto-block-story">
                <span className="proto-story-label">Core Idea</span>
                <div className="proto-core-idea-box">
                  <p className="proto-core-idea-text">{row2Project.coreIdea}</p>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT Identity Panel */}
          <div className="proto-identity-panel">
            <motion.div variants={childVariants} className="proto-identity-content">
              <h2 className="proto-name-hero">{row2Project.name}</h2>
              <p className="proto-tagline">{row2Project.tagline}</p>
              <div className="proto-status-pill">
                <span className="pulse-dot" />
                <span>{row2Project.status}</span>
              </div>
              <div className="proto-actions">
                <a
                  href={row2Project.repo}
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
        </motion.div>

        {/* ROW 3 — panel LEFT — Results mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={rowVariantsLeft}
          className="proto-row"
        >
          {/* Unified Glass Pane Backing */}
          <div className="proto-glass-pane proto-glass-pane-left">
            <div className="proto-pane-fill proto-pane-fill-left" />
            <div className="proto-pane-glow proto-pane-glow-row3" />
            <div className="proto-pane-grain" />
          </div>

          {/* LEFT Identity Panel */}
          <div className="proto-identity-panel">
            <motion.div variants={childVariants} className="proto-identity-content">
              <h2 className="proto-name-hero">{row3Project.name}</h2>
              <p className="proto-tagline">{row3Project.tagline}</p>
              <div className="proto-status-pill">
                <span className="pulse-dot" />
                <span>{row3Project.status}</span>
              </div>
              <div className="proto-actions">
                <a
                  href={row3Project.repo}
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

          {/* RIGHT Story Panel */}
          <div className="proto-story-panel">
            {/* 1. Overview */}
            <motion.div variants={childVariants} className="proto-block-story">
              <p className="proto-story-overview">{row3Project.desc}</p>
            </motion.div>
            <div className="proto-story-gap-sm" />

            {/* 2. Tech Stack Chips */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <TechStack stack={row3Project.stack} />
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 3. Results Crescendo */}
            {row3Project.results && (
              <motion.div variants={childVariants} className="proto-block-story">
                <span className="proto-story-label">Results</span>
                <div className="proto-crescendo-container">
                  {row3Project.results.map((metric) => (
                    <div key={metric.label} className="proto-metric-box">
                      <span className="proto-metric-value">{metric.val}</span>
                      <span className="proto-metric-lbl">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 2-Card Grid Strip */}
        <div className="proto-grid-strip">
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
