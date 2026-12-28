import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import { processSteps } from "@/content/process";

export default function Process() {
  return (
    <AnimatedSectionContainer as="section" id="process" className="process-editorial" aria-labelledby="process-heading">
      <div className="section-intro split-intro"><p className="eyebrow">Our method · 03</p><div><h2 id="process-heading">How we work</h2><p>Simple phases, clear ownership and measurable delivery milestones.</p></div></div>
      <div className="process-line">{processSteps.map((step, index) => <article key={step.title} className="process-step reveal"><span className="process-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div>
    </AnimatedSectionContainer>
  );
}
