import { faqs } from "@/content/faqs";

export default function Faq() {
  return (
    <section id="faq">
      <div className="head">
        <h2>Common questions</h2>
      </div>
      <div style={{ maxWidth: 780 }}>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
