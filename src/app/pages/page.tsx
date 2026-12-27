import Link from "next/link";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
  title: "Pages",
  description: "Useful pages and legal information.",
};

const quickPages = [
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Use" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
];

export default function PagesIndex() {
  return (
    <main className="wrap" style={{ padding: "42px 24px 24px" }}>
      <section className="head" style={{ marginBottom: 22 }}>
        <h1>Pages</h1>
        <p>Quick navigation to important pages.</p>
      </section>

      <AnimatedSectionContainer as="section" className="inspire-brand-grid" aria-label="Useful pages list">
        {quickPages.map((item) => (
          <FeatureCard key={item.href} title={<Link href={item.href}>{item.label}</Link>} description="Open page" />
        ))}
      </AnimatedSectionContainer>
    </main>
  );
}
