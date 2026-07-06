"use client";
import { useEffect, useState } from "react";
export default function ScrollUtils() {
  const [prog, setProg] = useState(0);
  useEffect(() => {
    const fn = () => {
      setProg(Math.min(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100,100));
    };
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);
  return (
    <div style={{position:"fixed",top:0,left:0,zIndex:500,height:2,width:`${prog}%`,background:"linear-gradient(90deg,#4466ff,#9933ff,#ff33aa)",boxShadow:"0 0 8px rgba(100,100,255,.6)",transition:"width .05s linear"}} />
  );
}
