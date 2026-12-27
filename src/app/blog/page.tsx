import Link from "next/link";
import AnimatedSectionContainer from "@/components/AnimatedSectionContainer";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
  title: "Blog",
  description: "Insights on web, apps, SEO and digital growth.",
};

const posts = [
  "How to plan a high-converting business website in 2026",
  "SEO fundamentals for local service brands",
  "What makes an app feel premium on day one",
  "Performance marketing metrics that matter for SMEs",
];

export default function BlogPage() {
  return (
    <main className="wrap" style={{ padding: "42px 24px 24px" }}>
      <section className="head" style={{ marginBottom: 22 }}>
        <h1>Blog</h1>
        <p>Articles from our team on product, design, development and growth.</p>
      </section>

      <AnimatedSectionContainer as="section" className="inspire-brand-grid" aria-label="Blog post list">
        {posts.map((post) => (
          <FeatureCard key={post} title={post} description="Read time: 4–8 min" />
        ))}
      </AnimatedSectionContainer>

      <p style={{ marginTop: 24 }}>
        Need topic-specific guidance? <Link href="/#contact">Send us your question</Link>.
      </p>
    </main>
  );
}
