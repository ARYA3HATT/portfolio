"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as si from "simple-icons";
import { skills } from "@/data";

import type { Variants } from "framer-motion";
const fi: Variants = { hidden:{opacity:0,y:40}, show:{opacity:1,y:0,transition:{duration:.9,ease:[.16,1,.3,1]}} };

// Helper to resolve simple-icons SVG path details
const getIconPath = (tech: string): string => {
  const normalized = tech.toLowerCase().replace(/[^a-z0-9]/g, "");
  let mappedKey = "";
  
  if (normalized === "python") mappedKey = "siPython";
  else if (normalized === "pytorch") mappedKey = "siPytorch";
  else if (normalized === "scikitlearn") mappedKey = "siScikitlearn";
  else if (normalized === "xgboost") mappedKey = "siXgboost";
  else if (normalized === "lightgbm") mappedKey = "siLightgbm";
  else if (normalized === "pandas") mappedKey = "siPandas";
  else if (normalized === "numpy") mappedKey = "siNumpy";
  else if (normalized === "langchain") mappedKey = "siLangchain";
  else if (normalized === "langgraph") mappedKey = "siLanggraph";
  else if (normalized === "huggingface") mappedKey = "siHuggingface";
  else if (normalized === "chromadb") mappedKey = "siChromadb";
  else if (normalized === "fastapi") mappedKey = "siFastapi";
  else if (normalized === "docker") mappedKey = "siDocker";
  else if (normalized === "celery") mappedKey = "siCelery";
  else if (normalized === "redis") mappedKey = "siRedis";
  else if (normalized === "git") mappedKey = "siGit";
  else if (normalized === "mongodb") mappedKey = "siMongodb";
  else if (normalized === "sql") mappedKey = "siPostgresql"; // fallback style
  else if (normalized === "postgresql") mappedKey = "siPostgresql";
  else if (normalized === "scipy") mappedKey = "siScipy";
  else if (normalized === "jupyter") mappedKey = "siJupyter";
  else if (normalized === "nmap") mappedKey = "siNmap";
  else if (normalized === "owasp") mappedKey = "siOwasp";

  if (mappedKey && (si as any)[mappedKey]) {
    return (si as any)[mappedKey].path;
  }
  
  return "M12 3L3 12l9 9 9-9z";
};

export default function Skills() {
  const [active, setActive] = useState("genai");
  const tab = skills.find(s=>s.id===active)??skills[0];

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={fi}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: 56 }}
        >
          <div className="section-eyebrow">// 02 — Skills</div>
          <h2 className="section-title">What I <em>Build With</em></h2>
        </motion.div>

        <div style={{display:"grid",gridTemplateColumns:"clamp(160px,20%,200px) 1fr",gap:40,alignItems:"start"}}>
          <motion.div initial="hidden" whileInView="show" viewport={{once:true,margin:"-40px"}} variants={fi}
            style={{display:"flex",flexDirection:"column",gap:2,position:"sticky",top:120}}>
            {skills.map(s => (
              <button key={s.id} onClick={()=>setActive(s.id)}
                style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"11px 14px",fontSize:12,textAlign:"left",cursor:"pointer",background:"transparent",border:"none",borderLeft:`2px solid ${active===s.id?"var(--accent)":"transparent"}`,backgroundColor:active===s.id?"rgba(255,255,255,.03)":"transparent",color:active===s.id?"var(--text)":"var(--muted)",transition:"all .2s",fontFamily:"'DM Mono',monospace"}}>
                <span>{s.label}</span>
              </button>
            ))}
          </motion.div>

          <div>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.3,ease:[.16,1,.3,1]}}>
                <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:26,letterSpacing:"-.02em",marginBottom:8,color:"var(--text)"}}>{tab.label}</h3>
                <p style={{fontSize:12,lineHeight:1.8,marginBottom:22,color:"var(--muted)"}}>{tab.desc}</p>
                <div className="proto-tech-container" style={{ gap: "8px" }}>
                  {tab.chips.map((item) => {
                    const path = getIconPath(item);
                    return (
                      <div key={item} className="proto-tech-chip">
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
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
