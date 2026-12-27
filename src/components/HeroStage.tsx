"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { tabKeys } from "@/lib/tabs";

type Panel = {
  title: string;
  chips: [string, string, string];
  bars: [number, number, number, number, number, number];
  insight: string;
};

const panels: Panel[] = [
  {
    title: "Website command center",
    chips: ["Lead forms", "Fast pages", "SEO score"],
    bars: [22, 38, 48, 62, 70, 84],
    insight: "Launch-ready in 4 weeks",
  },
  {
    title: "Mobile growth funnel",
    chips: ["Installs", "Engagement", "Retention"],
    bars: [24, 34, 46, 58, 68, 82],
    insight: "Journeys optimized for conversion",
  },
  {
    title: "Software dashboard",
    chips: ["Automation", "Reports", "Team access"],
    bars: [20, 32, 44, 58, 72, 86],
    insight: "Business workflows connected",
  },
  {
    title: "Support operations",
    chips: ["Live queue", "Resolution", "SLA health"],
    bars: [28, 38, 48, 56, 64, 76],
    insight: "Post-launch care with SLAs",
  },
  {
    title: "Performance lab",
    chips: ["Search", "Social", "Paid campaigns"],
    bars: [18, 30, 42, 56, 68, 88],
    insight: "Weekly growth improvements",
  },
  {
    title: "3D experience studio",
    chips: ["Render", "Interaction", "Speed"],
    bars: [26, 34, 42, 58, 70, 90],
    insight: "Immersive visuals, production safe",
  },
];

const tabIcons = [
  "M4 13h16M8 9h8M8 17h8",
  "M7 3h10v18H7zM10 6h4M10 18h4",
  "M5 8h14M5 12h14M5 16h9",
  "M4 7h16v10H4zM8 7V5h8v2",
  "M4 17l5-6 4 4 7-8M15 7h5v5",
  "M6 17l3-10 4 6 3-4 2 8",
] as const;

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function HeroStage() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  const activePanel = panels[index] ?? panels[0];

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % services.length), 3600);
    return () => window.clearTimeout(timer);
  }, [auto, index]);

  useEffect(() => {
    const scene = sceneRef.current;
    const card = cardRef.current;
    if (!scene || !card) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

    const applyTransform = (x: number, y: number) => {
      const rotateY = -4 + x * 5.5;
      const rotateX = 2.4 - y * 4.2;
      const lift = -Math.abs(y) * 1.8;
      card.style.transform = `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) translateY(${lift.toFixed(2)}px)`;
    };

    applyTransform(0, 0);

    const tick = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.1;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.1;
      applyTransform(currentRef.current.x, currentRef.current.y);
      frameRef.current = window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);

    const move = (event: PointerEvent) => {
      const rect = scene.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      const y = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.45, 0.45);
      targetRef.current.x = x;
      targetRef.current.y = y;
    };

    const leave = () => {
      targetRef.current.x = 0;
      targetRef.current.y = 0;
    };

    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", leave);
    };
  }, []);

  function choose(nextIndex: number) {
    setAuto(false);
    setIndex(nextIndex);
  }

  return (
    <div className="nvt3d-scene" ref={sceneRef}>
      <span className="nvt3d-glow nvt3d-glow-a" aria-hidden="true" />
      <span className="nvt3d-glow nvt3d-glow-b" aria-hidden="true" />
      <span className="nvt3d-orb nvt3d-orb-a" aria-hidden="true" />
      <span className="nvt3d-orb nvt3d-orb-b" aria-hidden="true" />

      <span className="nvt3d-float nvt3d-float-b">
        <svg {...iconProps}>
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <path d="M10 18h4" />
        </svg>
        App release ready
      </span>

      <div className="nvt3d-card" ref={cardRef} role="group" aria-label="Examples of what we build">
        <header className="nvt3d-topline">
          <span>Live product preview</span>
          <strong>{activePanel.insight}</strong>
        </header>

        <div className="nvt3d-tabs" role="tablist" aria-label="Examples">
          {services.map((service, serviceIndex) => (
            <button
              key={service.name}
              type="button"
              role="tab"
              id={`hero-tab-${serviceIndex}`}
              aria-selected={index === serviceIndex}
              aria-controls="hero-panel"
              tabIndex={index === serviceIndex ? 0 : -1}
              onClick={() => choose(serviceIndex)}
              onKeyDown={(event) => tabKeys(event, serviceIndex, services.length, choose, "hero")}
            >
              <span className="nvt3d-tab-icon" aria-hidden="true">
                <svg {...iconProps}>
                  <path d={tabIcons[serviceIndex] ?? tabIcons[0]} />
                </svg>
              </span>
              {service.name}
            </button>
          ))}
        </div>

        <div id="hero-panel" role="tabpanel" aria-labelledby={`hero-tab-${index}`} aria-live="polite">
          <div className="nvt3d-screen">
            <div className="nvt3d-screen-head">
              <p>{activePanel.title}</p>
              <small>High-converting system architecture</small>
            </div>
            <div className="nvt3d-chip-row">
              {activePanel.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <div className="nvt3d-bars-wrap">
              <div className="nvt3d-bars" aria-hidden="true">
                {activePanel.bars.map((height, barIndex) => (
                  <i key={`${height}-${barIndex}`} style={{ height: `${height}%` }} />
                ))}
              </div>
              <div className="nvt3d-side">
                <aside className="nvt3d-score" aria-label="Performance score">
                  <strong>98%</strong>
                  <span>Optimization</span>
                </aside>
                <span className="nvt3d-float nvt3d-float-a nvt3d-float-inline">
                  <svg {...iconProps}>
                    <path d="M4 12h16" />
                    <path d="M8 8h8" />
                    <path d="M8 16h6" />
                  </svg>
                  Ranked on search
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
