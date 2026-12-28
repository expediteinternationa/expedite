"use client";

import { useEffect, useRef } from "react";

const nodes = ["Web", "Apps", "Growth", "Systems", "3D", "Support"];

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const field = fieldRef.current;
    if (!stage || !field || !window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      field.style.setProperty("--mx", `${x * 18}px`);
      field.style.setProperty("--my", `${y * 14}px`);
    };
    const onLeave = () => { field.style.setProperty("--mx", "0px"); field.style.setProperty("--my", "0px"); };
    stage.addEventListener("pointermove", onMove); stage.addEventListener("pointerleave", onLeave);
    return () => { stage.removeEventListener("pointermove", onMove); stage.removeEventListener("pointerleave", onLeave); };
  }, []);

  return (
    <div className="orbit-scene" ref={stageRef}>
      <div className="orbit-label orbit-label-top"><span className="status-dot" /> Live digital ecosystem</div>
      <div className="orbit-field" ref={fieldRef} aria-hidden="true"><span className="orb orb-main"><span className="orb-monogram">EI</span></span><span className="orb orb-small orb-small-a" /><span className="orb orb-small orb-small-b" /><span className="orbit-path path-a" /><span className="orbit-path path-b" />{nodes.map((node, index) => <span className={`orbit-node node-${index + 1}`} key={node}>{node}</span>)}</div>
    </div>
  );
}
