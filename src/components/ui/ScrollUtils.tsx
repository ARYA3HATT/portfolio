"use client";
import { useEffect, useRef } from "react";
export default function ScrollUtils() {
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (!barRef.current) {
        ticking = false;
        return;
      }
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(window.scrollY / scrollHeight, 1) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
      ticking = false;
    };
    const fn = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    update();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <div ref={barRef} style={{position:"fixed",top:0,left:0,zIndex:500,height:2,width:"100%",transform:"scaleX(0)",transformOrigin:"left",background:"linear-gradient(90deg,#4466ff,#9933ff,#ff33aa)",boxShadow:"0 0 8px rgba(100,100,255,.6)"}} />
  );
}
