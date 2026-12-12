import type { Metadata } from "next";
import Link from "next/link";
import { mailtoLink, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles the information you share through this website.`,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <main id="home" className="wrap legal">
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: December 2026</p>

      <p>
        This policy explains what information {site.name} (&quot;we&quot;, &quot;us&quot;) collects
        through this website, <Link href="/">www.{site.domain}</Link>, and how we use it.
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li>
          <b>Contact form.</b> Your name, mobile number, email address, the service you are
          interested in and your message.
        </li>
        <li>
          <b>Chat assistant.</b> The assistant runs in your browser. What you type stays on your
          device and is not sent to our servers or stored by us.
        </li>
        <li>
          <b>Technical data.</b> Our hosting and analytics providers may process your IP address,
          browser type and the pages you visit. We use privacy-friendly analytics that does not use
          cookies.
        </li>
        <li>
          <b>Theme choice.</b> If you switch between light and dark mode, your choice is saved in
          your browser storage on your device. It is not sent to us.
        </li>
      </ul>

      <h2>2. How we use it</h2>
      <p>
        We use your details to reply to your enquiry, to discuss a project or a training program
        with you, and to keep business records. We do not sell your information and we do not use it
        for advertising.
      </p>

      <h2>3. Who else handles your data</h2>
      <ul>
        <li>A third-party form service that delivers form submissions to our email.</li>
        <li>Our email provider, where your enquiry arrives.</li>
        <li>Our hosting and content delivery provider, which serves this website.</li>
        <li>
          WhatsApp, if you click a WhatsApp link. WhatsApp&apos;s own privacy policy applies to that
          conversation.
        </li>
      </ul>

      <h2>4. Cookies</h2>
      <p>This website does not set cookies for tracking or advertising.</p>

      <h2>5. How long we keep it</h2>
      <p>
        We keep enquiries for as long as needed to respond and for our business records. Technical
        logs kept by our providers are retained for a limited period under their own policies.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You can ask us to show, correct or delete the personal information we hold about you, in
        line with applicable Indian law, including the Digital Personal Data Protection Act, 2023.
        Write to <a href={mailtoLink("Privacy request")}>{site.email}</a>.
      </p>

      <h2>7. Children</h2>
      <p>If you are under 18, please ask a parent or guardian to contact us on your behalf.</p>

      <h2>8. Security</h2>
      <p>
        We take reasonable steps to protect your information. No method of transmission over the
        internet is completely secure, so please do not send passwords or financial details through
        the form or the chat.
      </p>

      <h2>9. Changes</h2>
      <p>We may update this policy. The date at the top shows when it was last changed.</p>

      <h2>10. Contact</h2>
      <p>
        {site.name}, {site.address}. Email: <a href={mailtoLink()}>{site.email}</a>. Working hours:{" "}
        {site.hours}.
      </p>
    </main>
  );
}
