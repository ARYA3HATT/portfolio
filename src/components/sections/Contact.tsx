"use client";

import { motion } from "framer-motion";
import { meta } from "@/data";

import type { Variants } from "framer-motion";
const fi: Variants = { hidden:{opacity:0,y:40}, show:{opacity:1,y:0,transition:{duration:.9,ease:[.16,1,.3,1]}} };

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="section-inner">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={fi}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", marginBottom: 48 }}
        >
          <div className="section-eyebrow">// 04 — Contact</div>
          <h2 className="section-title">Let&apos;s <em>Talk</em></h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          variants={fi}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", maxWidth: 600, margin: "0 auto 40px" }}
        >
          <div style={{display:"inline-flex",alignItems:"center",gap:8,padding:"7px 13px",border:"1px solid var(--borderl)",fontSize:11,color:"var(--muted)",marginBottom:20}}>
            <span className="pulse-dot" style={{width:5,height:5,borderRadius:"50%",background:"#4ade80",animation:"pulse-dot 2s infinite",flexShrink:0}} />
            Available for AI/ML &amp; Data Science roles · internships
          </div>
          <p style={{color:"var(--muted)",lineHeight:1.8,fontSize:14}}>
            Open to AI/ML and Data Science roles, research, and collaborations — let&apos;s talk.
          </p>
        </motion.div>

        <motion.div initial="hidden" whileInView="show" viewport={{once:true,margin:"-40px"}} variants={fi} style={{transitionDelay:".1s"}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:24,justifyContent:"center",maxWidth:640,margin:"0 auto"}}>
            {/* Glass Card 1: Email */}
            <a href="mailto:priyanshubajpai101@gmail.com" className="glass-card contact-glass-card" style={{textDecoration:"none",display:"block",padding:24,position:"relative",overflow:"hidden",borderRadius:"12px",flex:"1 1 220px",maxWidth:"280px"}}>
              <div style={{fontSize:10,letterSpacing:".14em",textTransform:"uppercase",color:"var(--dim)",marginBottom:6}}>Email</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"var(--text2)",lineHeight:1.3,wordBreak:"break-all"}}>priyanshubajpai101@gmail.com</div>
              <span className="contact-arr" style={{display:"block",marginTop:16,textAlign:"right",fontSize:13,color:"var(--muted)"}}>↗</span>
            </a>
            
            {/* Glass Card 2: LinkedIn */}
            <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className="glass-card contact-glass-card" style={{textDecoration:"none",display:"block",padding:24,position:"relative",overflow:"hidden",borderRadius:"12px",flex:"1 1 220px",maxWidth:"280px"}}>
              <div style={{fontSize:10,letterSpacing:".14em",textTransform:"uppercase",color:"var(--dim)",marginBottom:6}}>LinkedIn</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"var(--text2)",lineHeight:1.3}}>priyanshu-bajpai</div>
              <span className="contact-arr" style={{display:"block",marginTop:16,textAlign:"right",fontSize:13,color:"var(--muted)"}}>↗</span>
            </a>

            {/* Glass Card 3: GitHub */}
            <a href={meta.github} target="_blank" rel="noopener noreferrer" className="glass-card contact-glass-card" style={{textDecoration:"none",display:"block",padding:24,position:"relative",overflow:"hidden",borderRadius:"12px",flex:"1 1 220px",maxWidth:"280px"}}>
              <div style={{fontSize:10,letterSpacing:".14em",textTransform:"uppercase",color:"var(--dim)",marginBottom:6}}>GitHub</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"var(--text2)",lineHeight:1.3}}>ARYA3HATT</div>
              <span className="contact-arr" style={{display:"block",marginTop:16,textAlign:"right",fontSize:13,color:"var(--muted)"}}>↗</span>
            </a>

            {/* Glass Card 4: Résumé */}
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="glass-card contact-glass-card" style={{textDecoration:"none",display:"block",padding:24,position:"relative",overflow:"hidden",borderRadius:"12px",flex:"1 1 220px",maxWidth:"280px"}}>
              <div style={{fontSize:10,letterSpacing:".14em",textTransform:"uppercase",color:"var(--dim)",marginBottom:6}}>Résumé</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,color:"var(--text2)",lineHeight:1.3}}>Download PDF</div>
              <span className="contact-arr" style={{display:"block",marginTop:16,textAlign:"right",fontSize:13,color:"var(--muted)"}}>↗</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
