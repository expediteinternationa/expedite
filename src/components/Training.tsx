"use client";

import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import PrefillLink from "@/components/PrefillLink";
import TiltCard from "@/components/TiltCard";
import { useMemo, useState } from "react";
import { programs, type Track } from "@/content/programs";
import { TRAINING_OPTION } from "@/content/services";

type ProgramFilter = "all" | Track;

const filters: { id: ProgramFilter; label: string }[] = [
  { id: "all", label: "All programs" },
  { id: "Web", label: "Web" },
  { id: "Mobile", label: "Mobile apps" },
];

export default function Training() {
  const [active, setActive] = useState<ProgramFilter>("all");
  const visiblePrograms = useMemo(
    () => active === "all" ? programs : programs.filter((program) => program.track === active),
    [active],
  );

  return (
    <AnimatedSectionContainer as="section" id="training" className="training-editorial">
      <div className="section-intro split-intro">
        <p className="eyebrow">Build your next chapter · 05</p>
        <div><h2>Training for newcomers</h2><p>
          New to IT? Learn web and app development by building real projects with working
          developers, and earn a certificate.
        </p></div>
      </div>
      <div className="filters" role="group" aria-label="Filter programs">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={active === filter.id}
            className={active === filter.id ? "active" : undefined}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="training-list" aria-live="polite">
        {visiblePrograms.map((p) => (
          <TiltCard key={p.id} className="training-row">
            <span className="meta">
              {p.duration} · {p.level}
            </span>
            <div><h3>{p.name}</h3><p>{p.summary}</p></div>
            <div className="training-detail"><span>Learn {p.learn}</span><span>Project: {p.project}</span></div>
            <PrefillLink
              className="text-link"
              service={TRAINING_OPTION}
              message={`I am interested in the program: ${p.name}.`}
            >
              I am interested
            </PrefillLink>
          </TiltCard>
        ))}
      </div>
    </AnimatedSectionContainer>
  );
}
