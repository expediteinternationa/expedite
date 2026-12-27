import Link from "next/link";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
  title: "Projects",
  description: "Selected website, app and growth projects delivered by Expedite.",
};

const items = [
  "Ecommerce Growth Platform",
  "Food Delivery Companion App",
  "Clinic Lead Funnel",
  "SaaS Dashboard Revamp",
  "Education Learning App",
  "Brand Visibility Sprint",
];

export default function ProjectsPage() {
  return (
    <main className="wrap" style={{ padding: "42px 24px 24px" }}>
      <section className="head" style={{ marginBottom: 22 }}>
        <h1>Projects</h1>
        <p>These are selected project styles from our current delivery portfolio.</p>
      </section>

      <AnimatedSectionContainer as="section" className="inspire-brand-grid" aria-label="Project list">
        {items.map((item) => (
          <FeatureCard key={item} title={item} description="Design · Development · Growth" />
        ))}
      </AnimatedSectionContainer>

      <p style={{ marginTop: 24 }}>
        Want the full case study pack? <Link href="/#contact">Contact us</Link>.
      </p>
    </main>
  );
}
