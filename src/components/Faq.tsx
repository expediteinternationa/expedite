import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import ThreeDCard from "@/components/ThreeDCard";
import { faqs } from "@/content/faqs";

export default function Faq() {
  return (
    <AnimatedSectionContainer as="section" id="faq" className="faq-editorial">
      <div className="section-intro split-intro"><p className="eyebrow">Clear answers · 06</p><h2>Common questions</h2></div>
      <div className="faq-list">
        {faqs.map((f) => (
          <ThreeDCard as="details" className="faq-card" key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </ThreeDCard>
        ))}
      </div>
    </AnimatedSectionContainer>
  );
}
