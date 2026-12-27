"use client";

import { useState } from "react";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import PrefillLink from "@/components/PrefillLink";
import TiltCard from "@/components/TiltCard";
import { programs, type Track } from "@/content/programs";
import { TRAINING_OPTION } from "@/content/services";

const filters: { id: "all" | Track; label: string }[] = [
  { id: "all", label: "All programs" },
  { id: "Web", label: "Web" },
  { id: "Mobile", label: "Mobile apps" },
];

export default function Training() {
  const [filter, setFilter] = useState<"all" | Track>("all");
  const shown = programs.filter((p) => filter === "all" || p.track === filter);

  return (
    <AnimatedSectionContainer as="section" id="training">
      <div className="head">
        <h2>Training for newcomers</h2>
        <p>
          New to IT? Learn web and app development by building real projects with working
          developers, and earn a certificate.
        </p>
      </div>
      <div className="filters" role="group" aria-label="Filter programs">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid" aria-live="polite">
        {shown.map((p) => (
          <TiltCard key={p.id}>
            <span className="meta">
              {p.duration} · {p.level}
            </span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <PrefillLink
              className="btn ghost"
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
