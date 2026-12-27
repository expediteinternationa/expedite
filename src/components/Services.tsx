"use client";

import { useState } from "react";
import PrefillLink from "@/components/PrefillLink";
import { services } from "@/content/services";
import { tabKeys } from "@/lib/tabs";

export default function Services() {
  const [index, setIndex] = useState(0);
  const s = services[index];

  return (
    <section id="services">
      <div className="head">
        <h2>What we build for you</h2>
        <p>
          Tell us your idea. We take it from design to launch. Choose a service to see what is
          included.
        </p>
      </div>
      <div className="svc">
        <div className="svc-list" role="tablist" aria-label="Services" aria-orientation="vertical">
          {services.map((x, i) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`svc-tab-${i}`}
              aria-selected={index === i}
              aria-controls="svc-panel"
              tabIndex={index === i ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => tabKeys(e, i, services.length, setIndex, "svc")}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div
          className="svc-panel"
          id="svc-panel"
          role="tabpanel"
          aria-labelledby={`svc-tab-${index}`}
          aria-live="polite"
        >
          <h3>{s.title}</h3>
          <p>{s.description}</p>
          <ul>
            {s.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <PrefillLink
            className="btn"
            service={s.name}
            message={`I would like a quote for ${s.name}.`}
          >
            Get a quote for this
          </PrefillLink>
        </div>
      </div>
    </section>
  );
}
