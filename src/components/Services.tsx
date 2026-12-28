import Image from "next/image";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import { services } from "@/content/services";

const serviceMedia = [
  "/images/phase2/service-web.jpg",
  "/images/phase2/service-mobile.jpg",
  "/images/phase2/service-software.jpg",
  "/images/phase2/service-support.jpg",
  "/images/phase2/service-marketing.jpg",
  "/images/phase2/service-3d.jpg",
];

export default function Services() {
  return (
    <AnimatedSectionContainer as="section" id="services" className="services-editorial" aria-labelledby="services-heading">
      <div className="section-intro split-intro">
        <p className="eyebrow">What we do</p>
        <div>
          <h2 id="services-heading">Services designed for business outcomes</h2>
          <p>Product, design, engineering and marketing under one roof, aligned to conversion and growth.</p>
        </div>
      </div>
      <div className="service-list">
        {services.map((service, index) => (
          <article className={`service-row reveal ${index % 2 ? "reverse" : ""}`} key={service.name}>
            <div className="service-image-wrap">
              <Image src={serviceMedia[index]} alt={service.name} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 90vw, 58vw" />
            </div>
            <div className="service-copy">
              <p className="eyebrow">{service.name}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <a className="text-link" href="#contact">Talk to us about this <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSectionContainer>
  );
}
