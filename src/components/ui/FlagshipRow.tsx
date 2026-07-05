"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import * as si from "simple-icons";
import { Project } from "@/data";
import ProjectConstellation from "./ProjectConstellation";

interface FlagshipRowProps {
  project: Project;
  index: number;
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
  else if (normalized === "numpy") mappedKey = "siNumpy";
  else if (normalized === "scipy") mappedKey = "siScipy";
  else if (normalized === "matplotlib") mappedKey = "siMatplotlib";
  else if (normalized === "xgboost") mappedKey = "siXgboost";
  else if (normalized === "lightgbm") mappedKey = "siLightgbm";
  else if (normalized === "togetherai") mappedKey = "siTogether"; // simplified
  else if (normalized === "crawl4ai") mappedKey = "siCrawl4ai";
  else if (normalized === "mongodb") mappedKey = "siMongodb";

  if (mappedKey && (si as any)[mappedKey]) {
    return (si as any)[mappedKey].path;
  }
  
  return "M12 3L3 12l9 9 9-9z";
};

// Local TechStack component with ResizeObserver offset wrap check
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

export default function FlagshipRow({ project, index }: FlagshipRowProps) {
  const isRev = index % 2 === 1;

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
  const glowClass = index % 3 === 0 ? "proto-pane-glow-row1" : index % 3 === 1 ? "proto-pane-glow-row2" : "proto-pane-glow-row3";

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
          <div className="proto-identity-visual-zone" style={{ opacity: 0.95 }}>
            <ProjectConstellation visualType={project.visualType} projectId={project.id} />
          </div>
          <motion.div variants={childVariants} className="proto-identity-content">
            <h2 className="proto-name-hero">{project.name}</h2>
            <p className="proto-tagline">{project.tagline}</p>
            
            {/* Status Pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "14px 0 20px" }}>
              {project.status.map((st) => (
                <div key={st} className="proto-status-pill">
                  <span className="pulse-dot" />
                  <span>{st}</span>
                </div>
              ))}
            </div>

            <div className="proto-actions">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "11px", padding: "10px 20px" }}
              >
                Code ↗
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
            <p className="proto-story-overview">{project.overview}</p>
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
            <p className="proto-story-overview">{project.overview}</p>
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
                    <span className="proto-metric-value">{metric.value}</span>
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
          <div className="proto-identity-visual-zone" style={{ opacity: 0.95 }}>
            <ProjectConstellation visualType={project.visualType} projectId={project.id} />
          </div>
          <motion.div variants={childVariants} className="proto-identity-content">
            <h2 className="proto-name-hero">{project.name}</h2>
            <p className="proto-tagline">{project.tagline}</p>
            
            {/* Status Pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", margin: "14px 0 20px" }}>
              {project.status.map((st) => (
                <div key={st} className="proto-status-pill">
                  <span className="pulse-dot" />
                  <span>{st}</span>
                </div>
              ))}
            </div>

            <div className="proto-actions">
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ fontSize: "11px", padding: "10px 20px" }}
              >
                Code ↗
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
      )}
    </motion.div>
  );
}
