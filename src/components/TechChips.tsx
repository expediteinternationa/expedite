import { tools } from "@/content/tech";

export default function TechChips() {
  return (
    <div className="tech">
      <b>Tools we build with</b>
      {tools.map((t) => (
        <span className="chip" key={t}>
          {t}
        </span>
      ))}
    </div>
  );
}
