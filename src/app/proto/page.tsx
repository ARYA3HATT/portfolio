"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Background from "@/components/ui/Background";
import "./proto.css";

// Recreate Project interface locally to remain 100% self-contained
interface ProtoProject {
  num: string;
  name: string;
  tagline: string;
  status: string;
  desc: string;
  archNodes?: string[];
  stack: string[];
  repo: string;
  paper?: string;
  results?: { val: string; label: string }[];
  coreIdea?: string;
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

  // Mock data for Prototype v2 Flagship Rows
  const row1Project: ProtoProject = {
    num: "01",
    name: "RAG-Powered VAPT Analyst Agent",
    tagline: "Zero-egress security assessment on local LLMs",
    status: "Research · paper under review",
    desc: "An air-gapped, zero-egress agent that automates vulnerability assessment using local LLMs. It maps pentest scan inputs to the right vulnerability contexts over OWASP Top-10 and NVD/CVE data, then emits structured JSON audit reports — entirely offline on edge hardware.",
    archNodes: ["Scan", "Retrieval", "Context", "Local LLM", "JSON Report"],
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
    archNodes: ["Research", "Strategy", "Generation", "Critique", "Packaging"],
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

            {/* 2. Architecture Nodes */}
            {row1Project.archNodes && (
              <motion.div variants={childVariants} className="proto-block-story">
                <span className="proto-story-label">Architecture</span>
                <div className="proto-nodes-container">
                  {row1Project.archNodes.map((node, idx) => (
                    <div key={node} style={{ display: "flex", alignItems: "center" }}>
                      {idx > 0 && <span className="proto-node-line" />}
                      <span className="proto-node-chip">{node}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {row1Project.archNodes && <div className="proto-story-gap-sm" />}

            {/* 3. Tech Stack */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <p className="proto-tech-items">
                {row1Project.stack.map((item, idx) => (
                  <span key={item}>
                    {idx > 0 && <span className="proto-middot-tint"> · </span>}
                    {item}
                  </span>
                ))}
              </p>
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 4a. Results Crescendo */}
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

            {/* 2. Architecture Nodes */}
            {row2Project.archNodes && (
              <motion.div variants={childVariants} className="proto-block-story">
                <span className="proto-story-label">Architecture</span>
                <div className="proto-nodes-container">
                  {row2Project.archNodes.map((node, idx) => (
                    <div key={node} style={{ display: "flex", alignItems: "center" }}>
                      {idx > 0 && <span className="proto-node-line" />}
                      <span className="proto-node-chip">{node}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
            {row2Project.archNodes && <div className="proto-story-gap-sm" />}

            {/* 3. Tech Stack */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <p className="proto-tech-items">
                {row2Project.stack.map((item, idx) => (
                  <span key={item}>
                    {idx > 0 && <span className="proto-middot-tint"> · </span>}
                    {item}
                  </span>
                ))}
              </p>
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 4b. Core Idea payoff */}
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

            {/* 2. Tech Stack */}
            <motion.div variants={childVariants} className="proto-block-story">
              <span className="proto-story-label">Tech Stack</span>
              <p className="proto-tech-items">
                {row3Project.stack.map((item, idx) => (
                  <span key={item}>
                    {idx > 0 && <span className="proto-middot-tint"> · </span>}
                    {item}
                  </span>
                ))}
              </p>
            </motion.div>
            <div className="proto-story-gap-lg" />

            {/* 4a. Results Crescendo */}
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
