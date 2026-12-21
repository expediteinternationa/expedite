import Link from "next/link";
import { careerPoints } from "@/content/programs";

export default function CareerBand() {
  return (
    <section>
      <div className="band">
        <div>
          <h2>Start your tech career with us.</h2>
          <p>
            No experience needed for our beginner programs. Learn step by step, build projects you
            can show to employers, and receive a certificate from Expedite International India.
          </p>
        </div>
        <div>
          <ul>
            {careerPoints.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Link className="btn" href="/#training">
            Choose a program
          </Link>
        </div>
      </div>
    </section>
  );
}
