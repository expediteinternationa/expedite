"use client";

import Image from "next/image";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";

type Project = { title: string; category: "web" | "mobile" | "marketing"; summary: string; image: string; tags: string[] };
const projects: Project[] = [
  { title: "Ecommerce Growth Platform", category: "web", summary: "A fast storefront, conversion-focused product pages, and automation for payments, shipping, and follow-up journeys.", image: "/images/phase2/portfolio-ecommerce.jpg", tags: ["Next.js", "Checkout", "Analytics"] },
  { title: "Food Delivery Companion App", category: "mobile", summary: "Cross-platform app with live order tracking, wallet support, and push campaigns built for repeat retention.", image: "/images/phase2/portfolio-foodapp.jpg", tags: ["Flutter", "Realtime", "Payments"] },
  { title: "Clinic Lead Funnel", category: "marketing", summary: "Search and social campaign engine with landing pages, conversion tracking, and monthly optimization loops.", image: "/images/phase2/portfolio-clinic.jpg", tags: ["SEO", "Ads", "CRM"] },
  { title: "SaaS Dashboard Revamp", category: "web", summary: "Role-based dashboard architecture with clean reporting and delightful interactions for daily power users.", image: "/images/phase2/portfolio-saas.jpg", tags: ["Dashboard", "UX", "APIs"] },
  { title: "Education Learning App", category: "mobile", summary: "Lesson player, assignments, progress dashboards, and mentor chat crafted for scale and low-friction onboarding.", image: "/images/phase2/portfolio-education.jpg", tags: ["Android", "iOS", "Notifications"] },
  { title: "Brand Visibility Sprint", category: "marketing", summary: "Content calendar, creative testing, and ad intelligence focused on predictable inbound pipeline growth.", image: "/images/phase2/portfolio-brand.jpg", tags: ["Social Media", "Content", "Performance"] },
];

export default function InspiredPortfolio() {
  return (
    <AnimatedSectionContainer as="section" id="projects" className="portfolio-editorial" aria-labelledby="showcase-heading">
      <div className="section-intro split-intro"><p className="eyebrow">Selected work · 04</p><div><h2 id="showcase-heading">Recent work style and capability</h2><p>Explore how we blend strategy, design, engineering, and marketing into growth-focused digital products.</p></div></div>
      <div className="project-list">{projects.map((project, index) => <article className={`project-row ${index % 2 ? "reverse" : ""}`} key={project.title}><div className="project-image"><Image src={project.image} alt={project.title} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 90vw, 65vw" /><span>{String(index + 1).padStart(2, "0")} / {project.category}</span></div><div className="project-copy"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.summary}</p><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a className="text-link" href="#contact">Discuss a similar project <span aria-hidden="true">↗</span></a></div></article>)}</div>
    </AnimatedSectionContainer>
  );
}
