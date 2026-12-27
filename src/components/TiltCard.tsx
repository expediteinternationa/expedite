"use client";

import ThreeDCard from "@/components/ThreeDCard";
import type { ReactNode } from "react";

export default function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ThreeDCard as="article" className={`card inspire-point-card tilt ${className}`.trim()}>
      {children}
    </ThreeDCard>
  );
}
