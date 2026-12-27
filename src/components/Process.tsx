import { processSteps } from "@/content/process";

export default function Process() {
  return (
    <section id="process">
      <div className="head">
        <h2>How we work</h2>
        <p>Simple steps, clear communication, and no surprises.</p>
      </div>
      <div className="steps">
        {processSteps.map((s) => (
          <div className="step" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
