import type { ReactNode } from "react";
import ThreeDCard from "@/components/ThreeDCard";

type FeatureCardProps = {
  title: ReactNode;
  description: ReactNode;
  className?: string;
};

export default function FeatureCard({ title, description, className }: FeatureCardProps) {
  return (
    <ThreeDCard as="article" className={["inspire-point-card", "feature-card", className].filter(Boolean).join(" ")}>
      <h3>{title}</h3>
      <p>{description}</p>
    </ThreeDCard>
  );
}
