"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Background from "@/components/ui/Background";
import ProjectVis from "@/components/ui/ProjectVis";
import "./proto.css";

// Recreate Project interface locally to remain 100% self-contained
interface ProtoProject {
  id: string;
  num: string;
  cat: "ml" | "cyber" | "fs" | "data";
  name: string;
  tagline: string;
  desc: string;
  stack: string[];
  repo: string;
  color: string;
  featured?: boolean;
}

export default function ProtoPage() {
  const [dividerStyle, setDividerStyle] = useState<"spacing" | "hairline">("spacing");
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

  // Mock data for the 3 flagship rows
  const row1Project: ProtoProject = {
    id: "network-scanner",
    num: "01",
    cat: "cyber",
    name: "RAG-Powered VAPT Analyst Agent",
    tagline: "Research · paper under review",
    desc: "An air-gapped, zero-egress agent that automates vulnerability assessment using local LLMs. It maps pentest scan inputs to the right vulnerability contexts over OWASP Top-10 and NVD/CVE data, then emits structured JSON audit reports — entirely offline on edge hardware.",
    stack: ["Python", "LangChain", "ChromaDB", "Llama-3", "Gemma-2", "Sentence-Transformers", "FastAPI"],
    repo: "https://github.com/ARYA3HATT/sovereign-vapt-x-core",
    color: "var(--accent)",
  };

  const row2Project: ProtoProject = {
    id: "api-visualizer",
    num: "02",
    cat: "ml",
    name: "Distributed Multi-Agent AI Content Pipeline",
    tagline: "Production Prototype",
    desc: "A fault-tolerant multi-agent system that orchestrates multimodal content generation. A 7-node state machine moves work through research → strategy → generation → multimodal critique → packaging, with parallel critics and fallback chains.",
    stack: ["Python", "LangGraph", "FastAPI", "Celery", "Redis", "async"],
    repo: "https://github.com/ARYA3HATT/ai-creative-pipeline",
    color: "var(--accent)",
  };

  const row3Project: ProtoProject = {
    id: "trader-sentiment",
    num: "03",
    cat: "data",
    name: "Trader Behavior & Market-Sentiment Analysis",
    tagline: "Data Science",
    desc: "How crypto market sentiment (the Bitcoin Fear/Greed Index) drives trader behaviour on Hyperliquid, across 200K+ records. End-to-end: data cleaning, statistical testing, behavioural segmentation, and a next-day profitability classifier.",
    stack: ["Python", "scikit-learn", "pandas", "K-Means", "time-series CV"],
    repo: "https://github.com/ARYA3HATT/trader-sentiment-analysis",
    color: "var(--accent)",
  };

  // Entrance-on-arrival motion variants
  const cardLeftVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const cardRightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const dividerClass = dividerStyle === "spacing" ? "proto-divider-spacing" : "proto-divider-hairline";

  return (
    <main className="relative min-h-screen" style={{ backgroundColor: "var(--bg)", overflow: "hidden" }}>
      {/* Visual background elements */}
      <Background />

      {/* Proto Controls fixed panel */}
      <div className="proto-controls">
        <span className="proto-controls-title">Proto Controls</span>
        <div className="proto-controls-btns">
          <button
            onClick={() => setDividerStyle(dividerStyle === "spacing" ? "hairline" : "spacing")}
            className="proto-ctrl-btn"
          >
            Divider: {dividerStyle === "spacing" ? "Spacing only" : "Hairline"}
          </button>
          <button onClick={toggleTheme} className="proto-ctrl-btn">
            Theme: {theme === "dark" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </div>

      <div className="proto-wrapper">
        {/* Row 1: card LEFT, Results mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={cardLeftVariants}
          className={`proto-row ${dividerClass}`}
        >
          {/* Glass Surface */}
          <div className="proto-glass-surface proto-gradient-left" />

          {/* Left Column: Anchor */}
          <div className="proto-anchor-col">
            <div className="proto-vis-container">
              <ProjectVis project={row1Project} />
            </div>
            <h2 className="proto-title">{row1Project.name}</h2>
            <div className="proto-status">
              <span className="proto-status-dot" />
              {row1Project.tagline}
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
              <a
                href="https://github.com/ARYA3HATT/sovereign-vapt-x-paper"
                target="_blank"
                rel="noopener noreferrer"
                className="proto-paper-link"
              >
                Paper ↗
              </a>
            </div>
          </div>

          {/* Right Column: Story Blocks */}
          <div className="proto-story-col">
            {/* Block 1: Overview */}
            <div className="proto-block">
              <span className="proto-block-label">Overview</span>
              <p className="proto-block-overview">{row1Project.desc}</p>
            </div>

            {/* Block 2: Architecture */}
            <div className="proto-block">
              <span className="proto-block-label">Architecture</span>
              <div className="proto-block-arch">
                <div className="proto-arch-step">Scan Input</div>
                <div className="proto-arch-arrow">↓</div>
                <div className="proto-arch-step">Retrieval (Parent-Child RAG)</div>
                <div className="proto-arch-arrow">↓</div>
                <div className="proto-arch-step">Vulnerability Context (OWASP · NVD/CVE)</div>
                <div className="proto-arch-arrow">↓</div>
                <div className="proto-arch-step">Local Quantized LLM (Llama-3 / Gemma-2)</div>
                <div className="proto-arch-arrow">↓</div>
                <div className="proto-arch-step">Structured JSON Audit Report</div>
              </div>
            </div>

            {/* Block 3: Tech Stack */}
            <div className="proto-block">
              <span className="proto-block-label">Tech Stack</span>
              <p className="proto-block-tech">{row1Project.stack.join(" · ")}</p>
            </div>

            {/* Block 4: Payoff - Results */}
            <div className="proto-block">
              <span className="proto-block-label">Results</span>
              <div className="proto-results-container">
                <div className="proto-metric-unit">
                  <span className="proto-metric-val">68.57%</span>
                  <span className="proto-metric-lbl">Hit Rate@3</span>
                </div>
                <div className="proto-metric-unit">
                  <span className="proto-metric-val">0.433</span>
                  <span className="proto-metric-lbl">MRR</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Row 2: card RIGHT, Core Idea mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={cardRightVariants}
          className={`proto-row proto-row-rev ${dividerClass}`}
        >
          {/* Glass Surface */}
          <div className="proto-glass-surface proto-gradient-right" />

          {/* Left Column in Rev Layout: Story Blocks */}
          <div className="proto-story-col">
            {/* Block 1: Overview */}
            <div className="proto-block">
              <span className="proto-block-label">Overview</span>
              <p className="proto-block-overview">{row2Project.desc}</p>
            </div>

            {/* Block 2: Tech Stack */}
            <div className="proto-block">
              <span className="proto-block-label">Tech Stack</span>
              <p className="proto-block-tech">{row2Project.stack.join(" · ")}</p>
            </div>

            {/* Block 3: Payoff - Core Idea */}
            <div className="proto-block">
              <span className="proto-block-label">Core Idea</span>
              <p className="proto-core-idea">
                A LangGraph state machine where parallel VLM critics score generated assets and automatically retry the
                low-scoring ones through fallback chains — fault tolerance treated as a first-class design goal, not an
                afterthought.
              </p>
            </div>
          </div>

          {/* Right Column in Rev Layout: Anchor */}
          <div className="proto-anchor-col">
            <div className="proto-vis-container">
              <ProjectVis project={row2Project} />
            </div>
            <h2 className="proto-title">{row2Project.name}</h2>
            <div className="proto-status">
              <span className="proto-status-dot" />
              {row2Project.tagline}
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
          </div>
        </motion.div>

        {/* Row 3: card LEFT, Results mode */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={cardLeftVariants}
          className={`proto-row ${dividerClass}`}
        >
          {/* Glass Surface */}
          <div className="proto-glass-surface proto-gradient-left" />

          {/* Left Column: Anchor */}
          <div className="proto-anchor-col">
            <div className="proto-vis-container">
              <ProjectVis project={row3Project} />
            </div>
            <h2 className="proto-title">{row3Project.name}</h2>
            <div className="proto-status">
              <span className="proto-status-dot" />
              {row3Project.tagline}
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
          </div>

          {/* Right Column: Story Blocks */}
          <div className="proto-story-col">
            {/* Block 1: Overview */}
            <div className="proto-block">
              <span className="proto-block-label">Overview</span>
              <p className="proto-block-overview">{row3Project.desc}</p>
            </div>

            {/* Block 2: Tech Stack */}
            <div className="proto-block">
              <span className="proto-block-label">Tech Stack</span>
              <p className="proto-block-tech">{row3Project.stack.join(" · ")}</p>
            </div>

            {/* Block 3: Payoff - Results */}
            <div className="proto-block">
              <span className="proto-block-label">Results</span>
              <div className="proto-results-container">
                <div className="proto-metric-unit">
                  <span className="proto-metric-val">0.89</span>
                  <span className="proto-metric-lbl">Average Precision</span>
                </div>
                <div className="proto-metric-unit">
                  <span className="proto-metric-val">25%</span>
                  <span className="proto-metric-lbl">Trades (Timezone bug caught)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 2-Card Grid Strip */}
        <div className="proto-grid-strip">
          {/* Card 1 */}
          <div className="proto-grid-card glass-card">
            <h3 className="proto-grid-card-title">Voice Recognition Classifier</h3>
            <p className="proto-grid-card-desc">
              Acoustic classifier over 40+ features (MFCCs, chroma) via Librosa, cross-validated to 98% accuracy.
            </p>
            <div className="proto-grid-card-tech">Python · Librosa · SVM · scikit-learn</div>
            <div style={{ marginTop: "12px" }}>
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

          {/* Card 2 */}
          <div className="proto-grid-card glass-card">
            <h3 className="proto-grid-card-title">Python Network Scanner</h3>
            <p className="proto-grid-card-desc">
              A lightweight network and port scanner built to learn socket programming.
            </p>
            <div className="proto-grid-card-tech">Python</div>
            <div style={{ marginTop: "12px" }}>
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
