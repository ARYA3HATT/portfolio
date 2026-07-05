"use client";

import React from "react";
import { Project } from "@/data";
import ProjectConstellation from "./ProjectConstellation";
import FadeIn from "./FadeIn";

interface ProjectGridCardProps {
  project: Project;
}

export default function ProjectGridCard({ project }: ProjectGridCardProps) {
  return (
    <FadeIn className="proto-grid-card">
      {/* Glass backing */}
      <div className="proto-glass-pane proto-glass-pane-left">
        <div className="proto-pane-fill proto-pane-fill-left" />
        <div className="proto-pane-grain" />
      </div>

      {/* Grid Card Visual Zone */}
      <div className="proto-grid-card-visual-zone">
        <ProjectConstellation visualType="generic" projectId={project.id} />
      </div>

      <h3 className="proto-grid-card-title">{project.name}</h3>
      <p className="proto-grid-card-desc">{project.overview}</p>
      
      <div className="proto-grid-card-tech">
        {project.stack.join(" · ")}
      </div>

      <div style={{ marginTop: "8px", position: "relative", zIndex: 5 }}>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ fontSize: "10px", padding: "8px 16px" }}
        >
          Code ↗
        </a>
      </div>
    </FadeIn>
  );
}
