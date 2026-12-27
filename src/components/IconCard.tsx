import type { ReactNode } from "react";
import PrefillLink from "@/components/PrefillLink";
import ThreeDCard from "@/components/ThreeDCard";

type IconCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  className?: string;
};

export default function IconCard({ title, description, icon, className }: IconCardProps) {
  return (
    <ThreeDCard as="article" className={["inspire-point-card", "icon-card", className].filter(Boolean).join(" ")}>
      <span className="inspire-marketing-icon" aria-hidden="true">
        {icon}
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <PrefillLink
        className="btn ghost inspire-marketing-cta"
        service="Digital Marketing"
        message={`I would like to know about ${title}.`}
      >
        Ask about marketing
      </PrefillLink>
    </ThreeDCard>
  );
}
