"use client";
import { useEffect, useState } from "react";
import { meta } from "@/data";

export default function Hero() {
  const [text, setText] = useState("");

  useEffect(() => {
    let isMounted = true;
    let pi = 0;
    let ci = 0;
    let isDeleting = false;
    let timeoutId: any;

    const tick = () => {
      if (!isMounted) return;
      const fullText = meta.roles[pi];
      
      if (!isDeleting) {
        setText(fullText.substring(0, ci + 1));
        ci++;
        if (ci === fullText.length) {
          isDeleting = true;
          timeoutId = setTimeout(tick, 1800); // Hold full text
        } else {
          timeoutId = setTimeout(tick, 88);
        }
      } else {
        setText(fullText.substring(0, ci - 1));
        ci--;
        if (ci === 0) {
          isDeleting = false;
          pi = (pi + 1) % meta.roles.length;
          timeoutId = setTimeout(tick, 500); // Pause before next word
        } else {
          timeoutId = setTimeout(tick, 48);
        }
      }
    };

    timeoutId = setTimeout(tick, 500);
    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="hero" style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",position:"relative",zIndex:10,padding:"0 24px"}}>
      <div style={{maxWidth:860,width:"100%",margin:"0 auto"}}>

        <div className="hero-avatar hero-el-1"><span>PB</span></div>

        <div className="hero-badge hero-el-2">
          <span className="pulse-dot" />
          Open to AI/ML &amp; Data Science roles · internships
        </div>

        <h1 className="hero-name hero-el-3" style={{marginBottom:20}}>
          Priyanshu<br/>Bajpai
        </h1>

        <div className="hero-el-4" style={{height:24,marginBottom:20}}>
          <span style={{fontSize:14,letterSpacing:".04em",color:"var(--muted)"}}>{text}</span>
          <span style={{color:"#5566ff",animation:"blink .7s infinite"}}>|</span>
        </div>

        <p className="hero-el-5" style={{maxWidth:460,margin:"0 auto 40px",color:"var(--muted)",fontSize:14,lineHeight:1.9}}>
          I build LLM &amp; RAG systems, applied-ML models, and agentic AI pipelines. First-author on an IEEE paper (under review) on on-device RAG, with ML work spanning anomaly detection, trading signals, and multi-agent systems.
        </p>

        <div className="hero-el-6" style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <a href="#projects" className="btn-primary">View Projects ↓</a>
          <a href="#contact"  className="btn-secondary">Get in Touch</a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-accent">↡ Resume</a>
        </div>
      </div>

      <div className="hero-el-7" style={{position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,color:"var(--dim)",fontSize:10,letterSpacing:".12em",textTransform:"uppercase"}}>
        <div style={{width:1,height:36,background:"linear-gradient(to bottom,rgba(255,255,255,.3),transparent)"}} className="scroll-hint" />
        Scroll
      </div>
    </section>
  );
}
