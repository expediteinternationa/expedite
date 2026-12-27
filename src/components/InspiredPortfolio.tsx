"use client";

import { useMemo, useState } from "react";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import ThreeDCard from "@/components/ThreeDCard";

type Category = "all" | "web" | "mobile" | "marketing";

type Project = {
  title: string;
  category: Exclude<Category, "all">;
  summary: string;
  image: string;
  tags: string[];
};

const filters: { id: Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "marketing", label: "Marketing" },
];

const projects: Project[] = [
  {
    title: "Ecommerce Growth Platform",
    category: "web",
    summary:
      "A fast storefront, conversion-focused product pages, and automation for payments, shipping, and follow-up journeys.",
    image: "/images/phase2/portfolio-ecommerce.jpg",
    tags: ["Next.js", "Checkout", "Analytics"],
  },
  {
    title: "Food Delivery Companion App",
    category: "mobile",
    summary:
      "Cross-platform app with live order tracking, wallet support, and push campaigns built for repeat retention.",
    image: "/images/phase2/portfolio-foodapp.jpg",
    tags: ["Flutter", "Realtime", "Payments"],
  },
  {
    title: "Clinic Lead Funnel",
    category: "marketing",
    summary:
      "Search and social campaign engine with landing pages, conversion tracking, and monthly optimization loops.",
    image: "/images/phase2/portfolio-clinic.jpg",
    tags: ["SEO", "Ads", "CRM"],
  },
  {
    title: "SaaS Dashboard Revamp",
    category: "web",
    summary:
      "Role-based dashboard architecture with clean reporting and delightful interactions for daily power users.",
    image: "/images/phase2/portfolio-saas.jpg",
    tags: ["Dashboard", "UX", "APIs"],
  },
  {
    title: "Education Learning App",
    category: "mobile",
    summary:
      "Lesson player, assignments, progress dashboards, and mentor chat crafted for scale and low-friction onboarding.",
    image: "/images/phase2/portfolio-education.jpg",
    tags: ["Android", "iOS", "Notifications"],
  },
  {
    title: "Brand Visibility Sprint",
    category: "marketing",
    summary:
      "Content calendar, creative testing, and ad intelligence focused on predictable inbound pipeline growth.",
    image: "/images/phase2/portfolio-brand.jpg",
    tags: ["Social Media", "Content", "Performance"],
  },
];

export default function InspiredPortfolio() {
  const [active, setActive] = useState<Category>("all");

  const filtered = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((project) => project.category === active);
  }, [active]);

  return (
    <AnimatedSectionContainer as="section" id="projects" className="inspire-showcase" aria-labelledby="showcase-heading">
      <div className="head">
        <h2 id="showcase-heading">Recent work style and capability</h2>
        <p>
          Explore how we blend strategy, design, engineering, and marketing into growth-focused
          digital products.
        </p>
      </div>

      <div className="inspire-filter" role="tablist" aria-label="Project categories">
        {filters.map((filter) => {
          const selected = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={selected ? "on" : undefined}
              onClick={() => setActive(filter.id)}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="inspire-showcase-grid" aria-live="polite">
        {filtered.map((project) => (
          <ThreeDCard key={project.title} as="article" className="inspire-project-card inspire-point-card inspire-fade-up">
            <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
            <div className="inspire-project-content">
              <span>{project.category.toUpperCase()}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <div className="inspire-tag-row">
                {project.tags.map((tag) => (
                  <i key={tag}>{tag}</i>
                ))}
              </div>
            </div>
          </ThreeDCard>
        ))}
      </div>
    </AnimatedSectionContainer>
  );
}
