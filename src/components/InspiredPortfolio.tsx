"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";

type Project = {
  title: string;
  category: "web" | "mobile" | "marketing";
  summary: string;
  image: string;
  tags: string[];
};

type Category = "all" | Project["category"];

const filters: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "marketing", label: "Marketing" },
];

const projects: Project[] = [
  { title: "Ecommerce Growth Platform", category: "web", summary: "A fast storefront, conversion-focused product pages, and automation for payments, shipping, and follow-up journeys.", image: "/images/phase2/portfolio-ecommerce.jpg", tags: ["Next.js", "Checkout", "Analytics"] },
  { title: "Food Delivery Companion App", category: "mobile", summary: "Cross-platform app with live order tracking, wallet support, and push campaigns built for repeat retention.", image: "/images/phase2/portfolio-foodapp.jpg", tags: ["Flutter", "Realtime", "Payments"] },
  { title: "Clinic Lead Funnel", category: "marketing", summary: "Search and social campaign engine with landing pages, conversion tracking, and monthly optimization loops.", image: "/images/phase2/portfolio-clinic.jpg", tags: ["SEO", "Ads", "CRM"] },
  { title: "SaaS Dashboard Revamp", category: "web", summary: "Role-based dashboard architecture with clean reporting and delightful interactions for daily power users.", image: "/images/phase2/portfolio-saas.jpg", tags: ["Dashboard", "UX", "APIs"] },
  { title: "Education Learning App", category: "mobile", summary: "Lesson player, assignments, progress dashboards, and mentor chat crafted for scale and low-friction onboarding.", image: "/images/phase2/portfolio-education.jpg", tags: ["Android", "iOS", "Notifications"] },
  { title: "Brand Visibility Sprint", category: "marketing", summary: "Content calendar, creative testing, and ad intelligence focused on predictable inbound pipeline growth.", image: "/images/phase2/portfolio-brand.jpg", tags: ["Social Media", "Content", "Performance"] },
];

export default function InspiredPortfolio() {
  const [active, setActive] = useState<Category>("all");
  const filteredProjects = useMemo(
    () => active === "all" ? projects : projects.filter((project) => project.category === active),
    [active],
  );

  return (
    <AnimatedSectionContainer as="section" id="projects" className="portfolio-editorial" aria-labelledby="showcase-heading">
      <div className="section-intro split-intro">
        <p className="eyebrow">Selected work · 04</p>
        <div>
          <h2 id="showcase-heading">Recent work style and capability</h2>
          <p>Explore how we blend strategy, design, engineering, and marketing into growth-focused digital products.</p>
        </div>
      </div>
      <div className="portfolio-filter" role="tablist" aria-label="Project categories">
        {filters.map((filter) => (
          <button
            key={filter.id}
            id={`project-filter-${filter.id}`}
            type="button"
            role="tab"
            aria-selected={active === filter.id}
            aria-controls="project-results"
            className={active === filter.id ? "active" : undefined}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div id="project-results" className="project-list" role="tabpanel" aria-labelledby={`project-filter-${active}`} aria-live="polite">
        {filteredProjects.map((project, index) => (
          <article className={`project-row ${index % 2 ? "reverse" : ""}`} key={project.title}>
            <div className="project-image">
              <Image src={project.image} alt={project.title} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 45vw, 40vw" />
              <span>{project.category}</span>
            </div>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <a className="text-link" href="#contact">Discuss a similar project <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </AnimatedSectionContainer>
  );
}
