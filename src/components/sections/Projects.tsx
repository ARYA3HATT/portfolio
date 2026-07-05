"use client";

import React from "react";
import { motion } from "framer-motion";
import { projects } from "@/data";
import FlagshipRow from "@/components/ui/FlagshipRow";
import ProjectGridCard from "@/components/ui/ProjectGridCard";

const headerVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Projects() {
  const flagships = projects.filter((p) => p.tier === "flagship");
  const grids = projects.filter((p) => p.tier === "grid");

  return (
    <section id="projects" className="section">
      <div className="section-inner">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={headerVariants}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: "80px" }}
        >
          <div className="section-eyebrow">// SELECTED WORK</div>
          <h2 className="section-title">
            Selected <em>Work</em>
          </h2>
        </motion.div>

        {/* Flagship Projects Staggered Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: "120px" }}>
          {flagships.map((project, idx) => (
            <FlagshipRow key={project.id} project={project} index={idx} />
          ))}
        </div>

        {/* Grid Projects Strip */}
        <div className="proto-grid-strip" style={{ marginTop: "120px" }}>
          {grids.map((project) => (
            <ProjectGridCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
