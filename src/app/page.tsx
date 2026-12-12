import CareerBand from "@/components/CareerBand";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import HeroStage from "@/components/HeroStage";
import Marketing from "@/components/Marketing";
import Process from "@/components/Process";
import Services from "@/components/Services";
import TechChips from "@/components/TechChips";
import Training from "@/components/Training";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Home() {
  return (
    <main id="home" className="wrap">
      <div className="hero">
        <div>
          <span className="pill">Web, app and digital marketing</span>
          <h1>{site.tagline}</h1>
          <p className="lead" style={{ textAlign: "justify" }}>
            We design and build websites, mobile apps and business software,
            then help customers find them with digital marketing. We also train
            newcomers to start a career in tech.
          </p>
          <div className="cta">
            <a className="btn" href="#contact">
              Start your project
            </a>
            <a className="btn ghost" href="#services">
              See what we build
            </a>
          </div>
          <div className="trust">
            <span>Website and app under one team</span>
            <span>Reply {site.responseTime}</span>
            <span>Training for newcomers</span>
          </div>
        </div>
        <HeroStage />
      </div>
      <TechChips />
      <Services />
      <Marketing />
      <Process />
      <Training />
      <CareerBand />
      <Faq />
      <ContactForm />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </main>
  );
}
