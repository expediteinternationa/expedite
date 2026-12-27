import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import CareerBand from "@/components/CareerBand";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import FeatureCard from "@/components/FeatureCard";
import HeroMotionBackground from "@/components/HeroMotionBackground";
import HeroStage from "@/components/HeroStage";
import IconCard from "@/components/IconCard";
import InspiredPortfolio from "@/components/InspiredPortfolio";
import {
  AdsIcon,
  MailSparkIcon,
  MegaphoneIcon,
  SearchIcon,
} from "@/components/PhaseIcons";
import TechChips from "@/components/TechChips";
import ThreeDCard from "@/components/ThreeDCard";
import Training from "@/components/Training";
import { faqs } from "@/content/faqs";
import { marketing } from "@/content/marketing";
import { processSteps } from "@/content/process";
import { services } from "@/content/services";
import { site } from "@/content/site";
import motionStyles from "@/components/HeroMotion.module.css";

const serviceMedia = [
  "/images/phase2/service-web.jpg",
  "/images/phase2/service-mobile.jpg",
  "/images/phase2/service-software.jpg",
  "/images/phase2/service-support.jpg",
  "/images/phase2/service-marketing.jpg",
  "/images/phase2/service-3d.jpg",
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const trustPoints = [
  "Websites, eCommerce, Apps, CRM and Marketing",
  "Delivery-focused team with weekly progress updates",
  "Fast launch plans with post-launch support",
];

const brandList = [
  { name: "DForm", focus: "Civil & Architecture Company" },
  { name: "Axis Architect", focus: "Civil & Architecture Company" },
  { name: "Aheli Publishers", focus: "West Bengal's Best Book Publication Store" },
  { name: "Chowdhury Airbnb", focus: "Airbnb & Hotels" },
  { name: "Kidz School", focus: "School Website" },
];

const testimonials = [
  {
    quote:
      "The team translated our vague brief into a polished website and lead system that started generating qualified calls in weeks.",
    author: "Founder, Healthcare Startup",
  },
  {
    quote:
      "From app UX to campaign dashboards, everything felt coordinated. We had one accountable team and clear weekly progress.",
    author: "Director, Education Business",
  },
  {
    quote:
      "We needed speed without looking generic. The final product felt premium, fast, and tailored to our brand voice.",
    author: "Marketing Head, D2C Brand",
  },
];

const marketingIcons = {
  SEO: SearchIcon,
  "Social Media": MegaphoneIcon,
  "Google and Meta Ads": AdsIcon,
  "Content and Email": MailSparkIcon,
} as const;

export default function Home() {
  return (
    <main id="home" className="wrap inspire-home">
      <section className={`inspire-hero-shell ${motionStyles.heroScope} ${motionStyles.heroShellTight}`} aria-labelledby="hero-heading">
        <div className={motionStyles.motionCanvas}>
          <HeroMotionBackground />
        </div>

        <div className={`inspire-hero-copy inspire-fade-up ${motionStyles.contentLayer} ${motionStyles.copyLift}`}>
          <h1 id="hero-heading" className={motionStyles.titleReveal}>We build websites, stores and apps that grow your business.</h1>
          <p className={`lead ${motionStyles.copyReveal}`}>
            {site.name} plans, designs and develops high-performing digital products, then drives
            growth through SEO, performance campaigns and continuous conversion improvements.
          </p>
          <div className={`cta ${motionStyles.ctaReveal} ${motionStyles.heroButtons}`}>
            <a className="btn" href="#contact">
              Start your project
            </a>
            <a className="btn ghost" href="#services">
              View services
            </a>
          </div>
          <div className={`inspire-trust-inline ${motionStyles.badgesReveal}`}>
            {trustPoints.map((point) => (
              <span key={point}>{point}</span>
            ))}
          </div>
        </div>

        <div className={`inspire-hero-visual inspire-fade-up ${motionStyles.visualFloat} ${motionStyles.contentLayer} ${motionStyles.visualLift}`} aria-label="Interactive delivery preview">
          <HeroStage />
        </div>
      </section>

      <TechChips />

      <AnimatedSectionContainer as="section" id="services" className="inspire-services" aria-labelledby="services-heading">
        <div className="head">
          <h2 id="services-heading">Services designed for business outcomes</h2>
          <p>
            Product, design, engineering and marketing under one roof, aligned to conversion and
            growth.
          </p>
        </div>
        <div className="inspire-service-grid">
          {services.map((service, index) => (
            <ThreeDCard key={service.name} as="article" className="inspire-service-card inspire-point-card inspire-fade-up">
              <img src={serviceMedia[index]} alt={service.name} loading="lazy" decoding="async" />
              <div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </ThreeDCard>
          ))}
        </div>
      </AnimatedSectionContainer>

      <AnimatedSectionContainer as="section" id="marketing" className="inspire-marketing" aria-labelledby="marketing-heading">
        <div className="head">
          <h2 id="marketing-heading">SEO and performance marketing built-in</h2>
          <p>
            We plan discoverability from day one, so your launch is optimized for visibility,
            clicks, and lead flow.
          </p>
        </div>
        <div className="inspire-marketing-grid">
          {marketing.map((item) => {
            const Icon = marketingIcons[item.title as keyof typeof marketingIcons] ?? SearchIcon;
            return (
              <IconCard
                key={item.title}
                className="inspire-fade-up inspire-marketing-card"
                title={item.title}
                description={item.description}
                icon={<Icon />}
              />
            );
          })}
        </div>
      </AnimatedSectionContainer>

      <InspiredPortfolio />

      <AnimatedSectionContainer as="section" id="process" className="inspire-process" aria-labelledby="process-heading">
        <div className="head">
          <h2 id="process-heading">How we work</h2>
          <p>Simple phases, clear ownership and measurable delivery milestones.</p>
        </div>
        <div className="inspire-process-grid">
          {processSteps.map((step, index) => (
            <ThreeDCard key={step.title} as="article" className="inspire-point-card inspire-fade-up">
              <span>0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </ThreeDCard>
          ))}
        </div>
      </AnimatedSectionContainer>

      <AnimatedSectionContainer as="section" className="inspire-brand-zone inspire-fade-up" aria-labelledby="brands-heading">
        <div className="head">
          <h2 id="brands-heading">Brands we’ve built for</h2>
          <p>Selected collaborations delivered across multiple digital verticals.</p>
        </div>
        <div className="inspire-brand-grid inspire-brand-grid-five">
          {brandList.map((brand) => (
            <FeatureCard key={brand.name} className="inspire-fade-up" title={brand.name} description={brand.focus} />
          ))}
        </div>
      </AnimatedSectionContainer>

      <AnimatedSectionContainer as="section" className="inspire-testimonials" aria-labelledby="testimonials-heading">
        <div className="head">
          <h2 id="testimonials-heading">Client feedback</h2>
        </div>
        <div className="inspire-testimonial-grid">
          {testimonials.map((item) => (
            <ThreeDCard key={item.author} as="blockquote" className="inspire-point-card inspire-fade-up">
              <p>“{item.quote}”</p>
              <cite>{item.author}</cite>
            </ThreeDCard>
          ))}
        </div>
      </AnimatedSectionContainer>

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
