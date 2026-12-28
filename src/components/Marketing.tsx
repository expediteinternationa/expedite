import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import PrefillLink from "@/components/PrefillLink";
import { marketing } from "@/content/marketing";

const symbols = ["⌕", "✦", "◎", "✉"];

export default function Marketing() {
  return (
    <AnimatedSectionContainer as="section" id="marketing" className="marketing-ecosystem" aria-labelledby="marketing-heading">
      <div className="section-intro split-intro">
        <p className="eyebrow">Growth systems</p>
        <div>
          <h2 id="marketing-heading">SEO and performance marketing built-in</h2>
          <p>We plan discoverability from day one, so your launch is optimized for visibility, clicks, and lead flow.</p>
        </div>
      </div>
      <div className="marketing-stage">
        <div className="marketing-orbit" aria-hidden="true"><span className="orbit-ring ring-one" /><span className="orbit-ring ring-two" /><span className="orbit-core">✦</span><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /></div>
        <div className="marketing-list">
          {marketing.map((item, index) => (
            <article className="marketing-item" key={item.title}>
              <span className="marketing-symbol" aria-hidden="true">{symbols[index]}</span>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
              <PrefillLink className="text-link" service="Digital Marketing" message={`I would like to know about ${item.title}.`} ariaLabel="Ask about marketing">Ask about marketing <span aria-hidden="true">↗</span></PrefillLink>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSectionContainer>
  );
}
