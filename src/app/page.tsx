import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import CareerBand from "@/components/CareerBand";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import HeroMotionBackground from "@/components/HeroMotionBackground";
import HeroStage from "@/components/HeroStage";
import InspiredPortfolio from "@/components/InspiredPortfolio";
import Marketing from "@/components/Marketing";
import Process from "@/components/Process";
import Services from "@/components/Services";
import TechChips from "@/components/TechChips";
import Training from "@/components/Training";
import { faqs } from "@/content/faqs";
import { site } from "@/content/site";
import motionStyles from "@/components/HeroMotion.module.css";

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

export default function Home() {
  return (
    <main id="home" className="wrap editorial-home">
      <section className={`editorial-hero ${motionStyles.heroScope}`} aria-labelledby="hero-heading">
        <div className="hero-background" aria-hidden="true"><HeroMotionBackground /></div>
        <div className={`hero-copy reveal ${motionStyles.contentLayer}`}>
          <p className="eyebrow">Expedite International India · Digital partner</p>
          <h1 id="hero-heading"><span>We build </span><span className="heading-gradient">websites, stores and apps</span><span> that </span><span className="heading-accent">grow your business.</span></h1>
          <p className={`lead ${motionStyles.copyReveal}`}>
            {site.name} plans, designs and develops high-performing digital products, then drives
            growth through SEO, performance campaigns and continuous conversion improvements.
          </p>
          <div className={`cta ${motionStyles.ctaReveal}`}>
            <a className="btn" href="#contact">Start your project <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#services">View services <span aria-hidden="true">↓</span></a>
          </div>
          <div className={`hero-proof ${motionStyles.badgesReveal}`} aria-label="What we do">
            {trustPoints.map((point) => <span key={point}>{point}</span>)}
          </div>
        </div>
        <div className={`hero-art reveal reveal-delay ${motionStyles.contentLayer}`} aria-label="Interactive digital ecosystem preview">
          <HeroStage />
        </div>
        <div className="hero-scroll" aria-hidden="true"><span /> Scroll to explore</div>
      </section>

      <TechChips />

      <Services />
      <Marketing />
      <InspiredPortfolio />
      <Process />

      <AnimatedSectionContainer as="section" className="brand-zone" aria-labelledby="brands-heading">
        <div className="section-intro split-intro"><p className="eyebrow">Selected collaborations</p><div><h2 id="brands-heading">Brands we’ve built for</h2><p>Selected collaborations delivered across multiple digital verticals.</p></div></div>
        <div className="brand-list">
          {brandList.map((brand) => (
            <div className="brand-row reveal" key={brand.name}><strong>{brand.name}</strong><span>{brand.focus}</span><span className="row-arrow" aria-hidden="true">↗</span></div>
          ))}
        </div>
      </AnimatedSectionContainer>

      <AnimatedSectionContainer as="section" className="testimonials" aria-labelledby="testimonials-heading">
        <div className="section-intro split-intro"><p className="eyebrow">What it feels like to work together</p><h2 id="testimonials-heading">Client feedback</h2></div>
        <div className="testimonial-stage"><span className="quote-mark" aria-hidden="true">“</span><div className="testimonial-list">
          {testimonials.map((item, index) => <blockquote key={item.author} className={index === 0 ? "featured" : ""}><p>{item.quote}</p><cite>{item.author}</cite></blockquote>)}
        </div></div>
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
