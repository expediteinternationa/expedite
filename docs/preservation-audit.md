# Expedite International India — Content & Functionality Preservation Audit

Audit baseline: current live site at `https://www.expediteintl.in/` and the local Next.js static-export project, 28 December 2026.

## Route and navigation inventory

| Route | Live behavior/content | Local route |
| --- | --- | --- |
| `/` | Homepage with hero, services, marketing, recent work, process, brands, testimonials, training, FAQ, contact | `src/app/page.tsx` |
| `/projects/` | Projects index with six project titles and contact CTA | `src/app/projects/page.tsx` |
| `/pages/` | Quick links to Privacy, Terms, Projects and Blog | `src/app/pages/page.tsx` |
| `/blog/` | Four article-title teasers and contact CTA | `src/app/blog/page.tsx` |
| `/privacy/` | Privacy Policy | `src/app/privacy/page.tsx` |
| `/terms/` | Terms of Use | `src/app/terms/page.tsx` |

Header links confirmed: Home, Services, Training, Projects, How We Work, Pages, Blog, FAQ, Contact, Get a Free Quote, and theme toggle. The live header has a responsive mobile menu; no dropdown menu was present in the inspected live navigation. The live Blog route has four teaser titles without article links, and no individual post route was discoverable from the listing. Do not fabricate blog routes or article bodies.

## Homepage content inventory

- Hero: exact heading “We build websites, stores and apps that grow your business.”, existing description, two CTAs, three trust statements, and a live delivery-preview composition on the current live site. The local redesign has the requested premium 3D globe, EI, and Live Digital Ecosystem treatment; retain that requested visual.
- Services: 6 services, each with one supplied image, one original service-name heading, one description, and 4 features (24 total).
- SEO/performance marketing: 4 services (SEO, Social Media, Google and Meta Ads, Content and Email), descriptions, and contact-prefill CTAs.
- Recent work: 6 projects: 2 Web, 2 Mobile, 2 Marketing. Each has an image, title, description, tags, and contact CTA. Live filter labels: All / Web / Mobile / Marketing.
- How we work: 4 process stages.
- Brands we’ve built for: 5 names with associated business descriptions; no brand-logo image assets are supplied in the audited content.
- Client feedback: 3 quotes and 3 attribution lines.
- Training: 5 courses (3 Web, 2 Mobile), each with duration, level, description, learning details, project details, and interest CTA. Live filters: All programs / Web / Mobile apps.
- Career band: 4 benefit statements and a program CTA.
- FAQ: 6 question/answer pairs.
- Contact: name, country code, phone, email, service interest, message, privacy consent, validation, configured form endpoint/key, email fallback, and WhatsApp contact.
- Floating assistant: “Chat” button (accessible name “Open chat with Expedite Assistant”) opens the in-page assistant dialog. Keep its existing assistant data and keyboard behavior; do not substitute a contact link.
- Technology list: 17 names: React, Angular, Next.js, Node.js, TypeScript, Python, Java, Flutter, Android, iOS, Oracle, MySQL, PostgreSQL, MongoDB, Firebase, AWS, Docker.

## Functionality and integration inventory

- Internal anchors: `#home`, `#services`, `#marketing`, `#projects`, `#process`, `#training`, `#faq`, `#contact`.
- Dedicated static routes above; Next config uses `output: "export"` and `trailingSlash: true`.
- Header mobile menu, theme switch, scroll-spy, back-to-top, FAQ disclosure, training filters/prefill, project filters, chat assistant, and form validation/submission code.
- External links: WhatsApp and email. Optional Cloudflare Analytics is controlled by `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`; form submission uses `NEXT_PUBLIC_FORM_ENDPOINT` and `NEXT_PUBLIC_WEB3FORMS_KEY`.
- No API/database/authentication implementation was found in the inspected frontend. Do not change endpoint configuration, content data, or backend behavior.

## Preservation checklist

- [x] Audit current live routes and route content before implementation.
- [x] Inventory navigation, homepage content counts, chat, filters, form integrations, and external links.
- [x] Record absent live functionality accurately (no blog-post routes/links; no dropdown menu; no brand-logo assets).
- [x] Keep all six live routes and their page content intact; all returned HTTP 200 locally.
- [x] Keep the floating assistant button and verify it opens the existing assistant dialog.
- [x] Restore Recent Work All / Web / Mobile / Marketing filtering without losing project data (6 / 2 / 2 / 2).
- [x] Restore Training All programs / Web / Mobile apps filtering and keep course prefill behavior (5 / 3 / 2).
- [x] Keep all original image assets, service/project data, brand details, testimonials, FAQs, and form fields.
- [x] Preserve the requested premium 3D hero and full-width background treatment; EI and ecosystem label remain present.
- [x] Verify desktop, tablet, and mobile behavior (390 / 768 / 1024 / 1440px, no horizontal overflow); lint, typecheck, and production build pass.
