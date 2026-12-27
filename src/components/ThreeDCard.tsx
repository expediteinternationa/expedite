"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { useEffect, useRef } from "react";

type CardTag = "article" | "div" | "blockquote" | "details";

type ThreeDCardProps = HTMLAttributes<HTMLElement> & {
  as?: CardTag;
  children: ReactNode;
  intensity?: number;
};

export default function ThreeDCard({
  as = "article",
  className,
  children,
  intensity = 8,
  ...rest
}: ThreeDCardProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * intensity;
      const rotateX = -py * (intensity * 0.75);
      el.style.transform = `perspective(1100px) translateY(-3px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
    };

    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [intensity]);

  const Tag = as;
  return (
    <Tag ref={ref as never} className={["three-d-card", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </Tag>
  );
}
