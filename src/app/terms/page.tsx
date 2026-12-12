import type { Metadata } from "next";
import Link from "next/link";
import { mailtoLink, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using the ${site.name} website.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <main id="home" className="wrap legal">
      <h1>Terms of Use</h1>
      <p className="updated">Last updated: December 2026</p>

      <p>
        By using <Link href="/">www.{site.domain}</Link> you agree to these terms. If you do not
        agree, please do not use the website.
      </p>

      <h2>1. About this website</h2>
      <p>
        This website is run by {site.name}. It describes our services and training programs and lets
        you contact us. The information is general and may change without notice.
      </p>

      <h2>2. Services and quotes</h2>
      <p>
        Nothing on this website is a binding offer. Prices, timelines and deliverables for a project
        are agreed with you in writing before work starts.
      </p>

      <h2>3. Training programs</h2>
      <p>
        Program descriptions, durations and levels are a guide. Fees, batch dates and the way a
        program is delivered are confirmed when you enrol. A certificate is issued after you
        complete the program requirements. We do not guarantee jobs, placements or any particular
        outcome.
      </p>

      <h2>4. Using the website</h2>
      <p>
        Please use the website lawfully. Do not try to disrupt it, send spam through the contact
        form or chat, or copy its content in a misleading way.
      </p>

      <h2>5. Our content</h2>
      <p>
        The text, design and logo on this website belong to {site.name} unless stated otherwise. You
        may not reuse them without our written permission.
      </p>

      <h2>6. Chat assistant</h2>
      <p>
        The chat assistant is automated. It answers from the information on this website and can
        make mistakes. Please confirm important details with our team.
      </p>

      <h2>7. Links to other services</h2>
      <p>
        This website links to services such as WhatsApp. We do not control them and are not
        responsible for their content or policies.
      </p>

      <h2>8. Limits of liability</h2>
      <p>
        We try to keep the website accurate and available, but we provide it as it is. To the extent
        the law allows, we are not liable for loss that comes from using the website or relying on
        its content.
      </p>

      <h2>9. Governing law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>10. Changes and contact</h2>
      <p>
        We may update these terms; the date at the top shows the latest change. Questions? Write to{" "}
        <a href={mailtoLink()}>{site.email}</a>.
      </p>
    </main>
  );
}
