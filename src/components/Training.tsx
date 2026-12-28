"use client";

import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import PrefillLink from "@/components/PrefillLink";
import TiltCard from "@/components/TiltCard";
import { programs } from "@/content/programs";
import { TRAINING_OPTION } from "@/content/services";

export default function Training() {
  return (
    <AnimatedSectionContainer as="section" id="training" className="training-editorial">
      <div className="section-intro split-intro">
        <p className="eyebrow">Build your next chapter · 05</p>
        <div><h2>Training for newcomers</h2><p>
          New to IT? Learn web and app development by building real projects with working
          developers, and earn a certificate.
        </p></div>
      </div>
      <div className="training-list" aria-live="polite">
        {programs.map((p) => (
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
