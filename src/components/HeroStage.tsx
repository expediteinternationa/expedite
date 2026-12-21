"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/content/services";
import { tabKeys } from "@/lib/tabs";

function Tiles({ items }: { items: string[] }) {
  return (
    <div className="g3">
      {items.map((t) => (
        <span className="tile" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}

function Screen({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="scr">
        <div className="url">yourbusiness.in</div>
        <div className="hb">Your business, online</div>
        <Tiles items={["Services", "About", "Contact"]} />
        <div className="ln" />
        <div className="ln" style={{ width: "60%" }} />
      </div>
    );
  if (index === 1)
    return (
      <div className="scr c">
        <div className="ph">
          <div className="hb">Book a service</div>
          <div className="ln" />
          <div className="ln" />
          <div className="ln" style={{ width: "55%" }} />
          <span className="btn">Order now</span>
        </div>
      </div>
    );
  if (index === 2)
    return (
      <div className="scr">
        <div className="url">Dashboard</div>
        <Tiles items={["Orders", "Customers", "Reports"]} />
        <div className="bars">
          {[35, 55, 45, 75, 65, 95].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    );
  if (index === 3)
    return (
      <div className="scr chk">
        <div className="url">Care plan</div>
        {["Updates installed", "Backups saved", "Fixes delivered", "Ideas for next features"].map(
          (t) => (
            <div key={t}>{t}</div>
          ),
        )}
      </div>
    );
  return (
    <div className="scr">
      <div className="url">Marketing report</div>
      <Tiles items={["Search", "Social", "Ads"]} />
      <svg viewBox="0 0 300 110" style={{ width: "100%" }} aria-hidden="true">
        <path
          d="M0 100C50 92 70 70 110 72S180 42 220 30 280 10 300 4"
          fill="none"
          stroke="#0F766E"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

const iconProps = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#0F766E",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function HeroStage() {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const sceneRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  // Rotate the examples every 3.5 seconds until the visitor picks one
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % services.length), 3500);
    return () => window.clearTimeout(timer);
  }, [index, auto]);

  // 3D tilt toward the pointer (only with a mouse and without reduced motion)
  useEffect(() => {
    const scene = sceneRef.current;
    const stage = stageRef.current;
    if (!scene || !stage) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateY(${x * 14 - 8}deg) rotateX(${4 - y * 14}deg)`;
    };
    const leave = () => {
      stage.style.transform = "";
    };
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
    return () => {
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", leave);
    };
  }, []);

  function choose(i: number) {
    setAuto(false);
    setIndex(i);
  }

  return (
    <div className="scene" ref={sceneRef}>
      <span className="fl f1">
        <svg {...iconProps}>
          <path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8z" />
        </svg>
        More visitors
      </span>
      <span className="fl f2">
        <svg {...iconProps}>
          <path d="M3 17l6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
        Found on Google
      </span>
      <span className="fl f3">
        <svg {...iconProps}>
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M11 18h2" />
        </svg>
        App ready
      </span>
      <div className="stage" ref={stageRef} role="group" aria-label="Examples of what we build">
        <div className="tabs" role="tablist" aria-label="Examples">
          {services.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              id={`hero-tab-${i}`}
              aria-selected={index === i}
              aria-controls="hero-panel"
              tabIndex={index === i ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => tabKeys(e, i, services.length, choose, "hero")}
            >
              {s.name}
            </button>
          ))}
        </div>
        <div
          id="hero-panel"
          role="tabpanel"
          aria-labelledby={`hero-tab-${index}`}
          aria-live="polite"
        >
          <Screen index={index} />
        </div>
      </div>
    </div>
  );
}
