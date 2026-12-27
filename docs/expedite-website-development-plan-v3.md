# Expedite International India: Website Development Plan (v3, zero-bill version)

**Domain:** expediteintl.in (registered at GoDaddy, domain only; canonical address `https://www.expediteintl.in`)
**Stack:** Next.js (App Router) + TypeScript + Tailwind CSS, built as a **static export**
**Hosting (v1):** **Cloudflare Pages, free plan.** DNS also moves to Cloudflare (free).
**Docker:** an image is built with the project (nginx serving the static files) but **not deployed anywhere yet**.
**Design source of truth:** `Expedite_International_India_v4__2_.html` (single-page teal design, light and dark themes)
**Status:** FINAL and built. This copy has the project structure updated to what was actually built (see 4.2).

### What changed in v3

1. **Nothing that can create a bill in v1.** No paid AI API, no GCP deployment, no load balancer, no WhatsApp API, no paid email service.
2. **Static export on Cloudflare Pages** replaces Docker-on-GCP as the live hosting. Docker image is still produced and tested, ready for a later move to a GCP VM or Cloud Run.
3. **Chatbot is rule-based** (runs entirely in the visitor's browser, no API, no cost). AI chatbot becomes Phase 2.
4. Contact form uses a **free form service** instead of our own server route.
5. New **Logging** section (Section 4.8) and a **cost table** (Section 7).

---

## 0. How to use this file

1. Read the whole file. Edit anything you disagree with directly in this file or in your reply.
2. Fill in **Section 2 (Decisions)** and **Section 3 (Inputs I need from you)**. Unanswered items use the default shown.
3. When you are happy, reply **"FINAL"** (or "FINAL with these changes: ...").
4. Only then does development start, one phase at a time (Section 6). After each phase you review and say "next".

---

## 1. Goal and scope

Turn the approved v4 HTML design into a fast, accessible, SEO-ready company website that:

- Presents the services: Website Development, Mobile App Development, Custom Software and Web Apps, Support and Maintenance, Digital Marketing.
- Presents beginner training programs with certification, with a Web / Mobile filter.
- Lets visitors send an enquiry that reaches the company inbox, with a "Chat on WhatsApp" shortcut.
- Answers common questions through a rule-based chatbot and hands over to a human when needed.
- Looks the same as v4 (teal palette, Bricolage Grotesque + Inter, light and dark themes, 3D hero stage, tabs, FAQ).
- Costs nothing to run in v1, and can later move to a GCP VM or Cloud Run without rewriting the app.

**In scope for v1**

- One-page home site with the v4 sections: Hero, Tools, Services, Digital Marketing, How we work, Training, Career band, FAQ, Contact, Footer.
- `/privacy` and `/terms` pages.
- Contact form through a free form service, WhatsApp button, rule-based chatbot (Section 4.6).
- Dockerfile and CI build check (Section 4.7), logging and monitoring setup that needs no paid service (Section 4.8).
- SEO basics, free analytics, deployment to Cloudflare Pages, domain connected.

**Out of scope for v1 (Phase 2, may create costs)**

- AI chatbot using a paid model API with a spend cap.
- Deployment of the Docker image on a GCP VM or Cloud Run.
- Admin page (login, enquiry list with status, notes, CSV export, training enrolments). Needs a server and database.
- WhatsApp Business API auto-reply (Meta business verification, approved templates, per-message cost).
- Own enquiry API with auto-reply email, saved chat transcripts, blog or CMS, online payment, separate pages per program, portfolio and testimonials (no fake content), multiple languages.

---

## 2. Decisions to confirm

| #   | Decision                      | Default (used if you do not change it)                                                                                                                                      |
| --- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Site structure                | Single page with anchors + `/privacy` + `/terms`                                                                                                                            |
| D2  | Enquiry delivery              | Free form service (**Formspree** or **Web3Forms**, final pick in Phase 6 after checking current free limits) sends the enquiry to the company email                         |
| D3  | Hosting                       | **Cloudflare Pages free plan**, deployed automatically from GitHub on every push                                                                                            |
| D4  | Domain and DNS                | Domain stays registered at GoDaddy; **nameservers changed to Cloudflare** (free). Canonical `https://www.expediteintl.in`, root domain redirects to `www`                   |
| D5  | Company mailbox               | **Cloudflare Email Routing** (free forwarding) `info@expediteintl.in` to your Gmail. Replying from the company address needs extra setup; decide later. Check current terms |
| D6  | Logo                          | Keep current text + icon mark from v4 until a real logo exists                                                                                                              |
| D7  | Emoji in hero floating labels | Replace with small SVG icons so they look the same on every device                                                                                                          |
| D8  | Analytics                     | **Cloudflare Web Analytics** (free, no cookies) + Google Search Console. No cookie banner                                                                                   |
| D9  | Theme                         | Follows device setting, toggle saves the choice                                                                                                                             |
| D10 | Language                      | English only                                                                                                                                                                |
| D11 | Next.js and Tailwind versions | Latest stable at project creation, pinned in `package.json`                                                                                                                 |
| D12 | Chatbot type                  | **Rule-based** (buttons + keyword matching over our own content), runs in the browser, no cost                                                                              |
| D13 | Visitor auto-reply email      | Only if the chosen free form service includes it on its free plan; otherwise dropped in v1                                                                                  |
| D14 | Phone field in forms          | Country-code selector, default +91, international format                                                                                                                    |
| D15 | Docker base                   | Multi-stage: Node build stage, then **nginx (unprivileged)** serving the static `out` folder on port 8080                                                                   |
| D16 | Docker registry               | **No push** in v1 (CI only proves the image builds). Registry is chosen when deployment is decided                                                                          |
| D17 | Future deployment target      | Decide later: **Cloud Run** (easier, pay per use, billing account needed) or **GCP VM** (more work, runs all the time, static IP needed)                                    |
| D18 | Infrastructure as code        | Not in v1                                                                                                                                                                   |

---

## 3. Inputs I need from you

Anything missing becomes a visible `[TODO]` placeholder, never invented text.

**Contact**

- Public email: `______` Phone / WhatsApp number: `______`
- Office address (or "online only"): `______`
- LinkedIn / other social links: `______`

**Company**

- Legal company name, registration or GST number (footer and policies): `______`
- Founder or team names and roles (only if you want an About block): `______`

**Training programs** (v4 lists 5: Web Development for Beginners, Frontend with React, Full Stack, Flutter, Android)

- Per program: duration, mode (online / offline / hybrid), batch start, fee (or "contact us"), certificate details, enrolment method.

**Claims to confirm** (they appear on the page and the chatbot repeats them)

- "Reply within one working day"
- "Mentor-led sessions", "Real project experience", "Certificate from Expedite International India"
- Tool chips: React, Angular, Next.js, Node.js, TypeScript, Python, Java, Flutter, Android, iOS, Oracle, MySQL, PostgreSQL, MongoDB, Firebase, AWS, Docker. Remove any you do not actually offer.

**Chatbot**

- Bot name and greeting: `______` (default: "Expedite Assistant")
- Questions you expect visitors to ask, with the answers you want given: `______`
- Human handoff: email, WhatsApp number and working hours to show: `______`

**Accounts (all free)**

- GitHub account or organisation for the code.
- Cloudflare account (I guide you; you must create it and add the domain yourself).
- Form service account (Formspree or Web3Forms), created in Phase 6.
- GoDaddy login, to change nameservers (you do this step yourself; I give exact instructions).

**Assets (optional):** logo (SVG/PNG), favicon, team or office photos.

---

## 4. Technical design

### 4.1 Static-export rules (what this means for the code)

- `next.config`: `output: "export"`, `images: { unoptimized: true }`, `trailingSlash` as needed.
- No API routes, no server actions, no server-side rendering. Everything is prebuilt HTML, CSS and JavaScript.
- `sitemap.ts` and `robots.ts` are generated at build time (force-static). The Open Graph image is a static PNG.
- Security headers are set with the Cloudflare Pages `public/_headers` file (and by nginx in the Docker image). The root-to-`www` redirect is a Cloudflare Redirect Rule.
- Environment variables used in the browser must start with `NEXT_PUBLIC_` and must never contain secrets.

### 4.2 Project structure (as built)

```
expedite-intel/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx            fonts, metadata, theme script, JSON-LD
│  │  ├─ page.tsx              composes all sections
│  │  ├─ globals.css           Tailwind + design tokens (CSS variables)
│  │  ├─ privacy/page.tsx
│  │  ├─ terms/page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ sitemap.ts   robots.ts
│  │  ├─ icon.svg              favicon
│  │  ├─ opengraph-image.png   social share image (+ opengraph-image.alt.txt)
│  │  └─ fonts/                self-hosted Inter and Bricolage Grotesque + licences
│  ├─ components/
│  │  ├─ Header.tsx  ThemeToggle.tsx  MobileMenu.tsx
│  │  ├─ HeroStage.tsx         (client) tabs, auto-rotate, tilt, floating labels
│  │  ├─ TechChips.tsx  Services.tsx (client)  Marketing.tsx  Process.tsx
│  │  ├─ Training.tsx (client)  CareerBand.tsx  Faq.tsx
│  │  ├─ ContactForm.tsx (client)  Footer.tsx  BackToTop.tsx (client)
│  │  ├─ ChatWidget.tsx (client, launcher)  ChatPanel.tsx (client, lazy-loaded)
│  │  ├─ WhatsAppButton.tsx  PrefillLink.tsx (client)  TiltCard.tsx (client)
│  ├─ content/                 all text lives here, not in components
│  │  site.ts  services.ts  marketing.ts  programs.ts  faqs.ts  process.ts  tech.ts
│  │  chatbot.ts              greeting, quick replies, Q&A pairs, keywords, fallback
│  └─ lib/  validation.ts  use-scroll-spy.ts  chat-engine.ts  logger.ts
│           enquiry-context.tsx  tabs.ts
├─ public/_headers             Cloudflare Pages response headers
├─ docker/nginx.conf  docker/security-headers.conf
├─ Dockerfile   .dockerignore
├─ .github/workflows/ci.yml    format, lint, type-check, tests, build, Docker build and smoke test
├─ scripts/test.ts             chatbot and form validation tests (npm test)
├─ docs/GO-LIVE.md             Cloudflare Pages, form service, nameservers, email, analytics
├─ CHANGELOG.md  README.md  .env.example
```

**What differs from the first version of this plan (as built):**

1. **Social share image** is a static `opengraph-image.png` instead of `opengraph-image.tsx`. The generated version had a URL without a `.png` ending, which some sites do not accept.
2. **No `components/ui/` folder** (`Button`, `Card`, `Section`). The design's own CSS classes (`.btn`, `.card`, `section`) do this job, so extra wrapper components were not needed.
3. **`public/`** holds only `_headers`. The favicon is `src/app/icon.svg`, the logo is an inline SVG in the header and footer, the share image is in `src/app/`, and the root-to-`www` redirect is a Cloudflare Redirect Rule (`docs/GO-LIVE.md`, step 5), so there is no `_redirects` file.
4. **Added beyond the plan:** `ChatPanel`, `TiltCard`, `PrefillLink`, `enquiry-context`, `tabs.ts`, self-hosted `fonts/`, `docs/GO-LIVE.md`, `scripts/test.ts`.

### 4.3 Mapping from v4 to components

| v4 part                               | Next.js component          | Type                    |
| ------------------------------------- | -------------------------- | ----------------------- |
| `header`, `.links`, `#menu`           | Header, MobileMenu         | client (menu state)     |
| `#theme` button                       | ThemeToggle                | client                  |
| `.hero` left text                     | Hero text in `page.tsx`    | server (prebuilt)       |
| `.scene` stage, tabs, floating labels | HeroStage                  | client                  |
| `.tech` chips                         | TechChips                  | server                  |
| `#services` list + panel              | Services                   | client (tabs)           |
| `#marketing` cards                    | Marketing                  | server                  |
| `#process` steps                      | Process                    | server                  |
| `#training` filter + cards            | Training                   | client (filter)         |
| `.band`                               | CareerBand                 | server                  |
| `#faq` `<details>`                    | Faq                        | server (native details) |
| `#contact` form                       | ContactForm                | client                  |
| `footer`, `#top`                      | Footer, BackToTop          | server / client         |
| scroll-spy in script                  | `use-scroll-spy.ts`        | client hook             |
| (new)                                 | ChatWidget, WhatsAppButton | client                  |

### 4.4 Design tokens

Port the v4 CSS variables into `globals.css` and expose them to Tailwind with `@theme`:
`--bg #FBF8F2`, `--surface #fff`, `--ink #10201F`, `--muted #4F5D5B`, `--line #E4DCCB`, `--teal #0F766E`, `--teal-d #0B5A54`, `--tint #E2F2EE`, `--deep #0C2B2A`, `--mint #5EEAD4`. Dark values as in v4. Dark mode switches on `data-theme` plus `prefers-color-scheme`. Fonts load through `next/font` (self-hosted at build time, no external Google Fonts request).

### 4.5 Behaviour to keep from v4, and the contact form

- Hero tabs auto-rotate every 3.5 s and stop after the visitor clicks.
- Tilt and floating animations only when the device has hover and the visitor has not asked for reduced motion.
- "Get a quote for this" and "I am interested" buttons scroll to the form and pre-fill the service dropdown and message.
- Safe-area insets, sticky header, back-to-top button, smooth scroll with `scroll-padding-top`.

**Contact form flow**

1. Rules: name required; valid email; mobile in international format (country code + 8 to 15 digits); message at least 10 characters. Checked in the browser (zod) with inline errors.
2. The form posts to the free form service endpoint, which emails the company. A hidden honeypot field and the service's own spam filter reduce spam. Captcha is used only if the chosen service supports it on the free plan.
3. Success message with a **Chat on WhatsApp** button (opens `wa.me` with a pre-filled message to the company number). On failure: clear error plus a fallback `mailto:` link.
4. The website itself stores no data. The form service does keep submissions, and the privacy policy says so.

### 4.6 Chatbot (rule-based, free)

**Behaviour**

- Floating button bottom-right (back-to-top moves so they never overlap). Panel opens with a greeting and quick replies: _Services_, _Training programs_, _Get a quote_, _Talk to a human_.
- The bot says clearly that it is an automated assistant, not a person.
- It answers from `src/content/chatbot.ts` (Q&A pairs built from services, programs, FAQ, process and contact). If nothing matches well it says so and offers the contact form, email or WhatsApp. It never invents prices, dates or guarantees.
- **Quote or enrolment requests** open the contact form with the service or program pre-selected; the visitor submits it themselves.
- **Human handoff** is always one tap away with working hours from Section 3.

**Technical design**

- `lib/chat-engine.ts` does intent matching: quick-reply buttons first, then keyword and phrase scoring (small, no external service). Everything runs in the browser, no data leaves the device, no transcript is saved.
- Content for the bot lives in one file, so editing answers needs no code changes elsewhere.
- Widget is lazy-loaded after first interaction or idle time so Lighthouse stays 90+.
- Keyboard operable, focus trap while open, Esc closes, new messages announced with `aria-live`, respects reduced motion, light and dark themes, full-height sheet on mobile with safe-area insets.

**Upgrade path (Phase 2):** the engine sits behind a small interface, so an AI model can later answer unmatched questions through a server endpoint with a monthly spend cap, rate limits and bot protection.

### 4.7 Docker image (built now, deployed later)

- **Dockerfile (multi-stage):** stage 1 installs dependencies and runs `next build` to produce `out/`; stage 2 copies `out/` into an unprivileged nginx image. Listens on port 8080, runs as non-root.
- `docker/nginx.conf`: gzip, long cache for hashed assets, no-cache for HTML, security headers, `/healthz` returning 200, custom 404 page.
- `.dockerignore` keeps `node_modules`, `.next`, `out`, `.git` and secrets out of the build context.
- Locally: `docker build -t expedite-web .` then `docker run -p 8080:8080 expedite-web`.
- **CI (GitHub Actions) on every push and pull request:** lint, type-check, build, then `docker build` to prove the image works. No push to any registry in v1.
- **Later, when you decide to deploy (Phase 2):**
  - **Cloud Run:** push the image to Artifact Registry and deploy; HTTPS and scaling are handled by Google; needs a billing account; domain through Firebase Hosting or a load balancer.
  - **GCP VM:** install Docker, pull and run the image, reserve a static IP, open ports 80 and 443, add a reverse proxy for HTTPS, point the GoDaddy or Cloudflare DNS A record to the IP. More work and runs 24/7, so it bills continuously.

### 4.8 Logging and monitoring (nothing paid)

A static site has **no server of its own**, so there is no application log file on the live site. What we use instead:

| Where                          | What you can see                                                         | Cost                   |
| ------------------------------ | ------------------------------------------------------------------------ | ---------------------- |
| Cloudflare Pages dashboard     | Build logs and deployment history for every push                         | Free                   |
| Cloudflare Web Analytics       | Visits, pages, countries, performance, no cookies                        | Free                   |
| Form service dashboard         | Every submitted enquiry, delivery status                                 | Free plan limits apply |
| GitHub Actions                 | CI logs for every build                                                  | Free plan limits apply |
| Git history and `CHANGELOG.md` | What changed and when                                                    | Free                   |
| Browser console (development)  | `lib/logger.ts` prints structured messages while testing                 | Free                   |
| Uptime check                   | A free external uptime monitor pinging the home page                     | Free plan              |
| `docker logs <container>`      | Container and nginx logs when you run the image locally or later on a VM | Free                   |

**Logging rules for any future server deployment (Phase 2)**

- Log to **standard output** as JSON lines (level, time, event, route, status, request id); never to files inside the container, because files vanish when it restarts.
- Never log names, emails, phone numbers, message text, passwords or API keys.
- On Cloud Run the output goes to Cloud Logging automatically; on a VM keep Docker log rotation (for example max 10 MB and 3 files) so the disk does not fill.
- Keep technical logs about 30 days; the privacy policy mentions that technical logs may contain IP addresses.

---

## 5. Quality bar (definition of done)

- Lighthouse mobile: Performance, Accessibility, Best Practices, SEO all **90+**, with the chat widget present.
- WCAG AA colour contrast in both themes; full keyboard use; visible focus; correct ARIA for tabs, menu, form errors and chat.
- Works at 360 px to 1440 px wide; no horizontal scroll; no console errors; no layout shift from fonts.
- `next build` succeeds as a pure static export with no server-only features.
- Form tested: valid, each invalid field, service failure fallback, spam (honeypot), email arrives.
- **Chatbot tested with at least 30 questions:** in-scope questions get the right answer, unknown questions get the fallback and handoff, quote request pre-fills the form.
- **Docker:** `docker build` and `docker run -p 8080:8080` work locally; container runs as non-root; `/healthz` returns 200; CI docker build passes.
- Redirects work: `http` to `https`, root domain to `www`, unknown URL shows the 404 page.
- Every `[TODO]` placeholder is either filled or approved to ship.

---

## 6. Development phases (step by step)

Each phase ends with a short demo or screenshot for your review. Rough effort assumes one developer and fast replies from you.

### Phase 0: Decisions and inputs (you, 1 day)

- Answer Section 2, fill Section 3, reply "FINAL".

### Phase 1: Project setup with static export and Docker (1 day)

1. `npx create-next-app@latest` with TypeScript, Tailwind, ESLint, App Router, `src/` folder.
2. Configure static export (Section 4.1); add Prettier, `.editorconfig`, strict TypeScript, path alias `@/`.
3. Write `Dockerfile`, `docker/nginx.conf`, `.dockerignore`.
4. Git repo, first commit, push to GitHub; add `ci.yml`, `CHANGELOG.md`, `.env.example`, `README.md`.
   **Done when:** `npm run build` produces `out/`, and `docker build` + `docker run -p 8080:8080` serve it with `/healthz` returning 200.

### Phase 2: Design system (0.5 day)

1. Port design tokens and dark theme to `globals.css`.
2. Load Bricolage Grotesque and Inter with `next/font`.
3. Build `Button`, `Card`, `Section`, heading styles; `ThemeToggle` with no flash on load.
   **Done when:** a test page shows all tokens correctly in light and dark.

### Phase 3: Content layer (0.5 day)

1. Move every text block of v4 into `src/content/*.ts` with TypeScript types.
2. Create `site.ts` (company name, domain, email, phone, WhatsApp; `[TODO]` where unknown) and the `chatbot.ts` skeleton.
   **Done when:** no marketing text is hard-coded inside components.

### Phase 4: Static sections (1 day)

1. Header, Footer, Hero text, TechChips, Marketing, Process, CareerBand, Faq.
2. Responsive grid and spacing to match v4.
   **Done when:** page matches v4 visually with interactive parts still placeholders.

### Phase 5: Interactive sections (1 to 1.5 days)

1. HeroStage: tabs, six mock screens, auto-rotate, tilt, floating labels (SVG icons).
2. Services tabs and panel; Training filter; MobileMenu; scroll-spy; BackToTop.
3. Respect `prefers-reduced-motion` and `hover: hover`.
   **Done when:** every interaction in v4 works, keyboard-accessible.

### Phase 6: Contact form and WhatsApp button (1 day)

1. Check the current free limits of Formspree and Web3Forms with you, pick one, create the account.
2. `ContactForm` with zod validation, country-code phone field, honeypot and v4 pre-fill behaviour.
3. Success and failure states, `WhatsAppButton`, privacy note under the form.
   **Done when:** a real enquiry reaches the company email from the test site and the WhatsApp button opens the right chat.

### Phase 7: Rule-based chatbot (1 day)

1. `ChatWidget` UI: button, panel, quick replies, accessibility, lazy loading.
2. `chat-engine.ts` with intent matching, fallback and human handoff; quote requests pre-fill the form.
3. Fill `chatbot.ts` with the Q&A from your Section 3 list and the site content; run the 30-question test and improve.
   **Done when:** the chatbot checks in Section 5 pass and Lighthouse is still 90+.

### Phase 8: Legal pages and SEO (0.5 day)

1. `/privacy` and `/terms` from your company details, covering the form service, WhatsApp link, analytics and technical logs (have them reviewed by a professional).
2. Metadata API, Open Graph image, `sitemap.ts`, `robots.ts`, Organization JSON-LD, canonical URL, favicon set, 404 page.
   **Done when:** social share preview and sitemap validation pass.

### Phase 9: QA and polish (1 day)

1. Test on Chrome, Edge, Firefox, Safari, Android and iPhone widths.
2. Accessibility pass (keyboard, screen reader spot check, contrast); Lighthouse and fixes.
3. Run the Docker image locally one more time; review all `[TODO]` text with you.
   **Done when:** Section 5 checklist is fully ticked.

### Phase 10: Cloudflare deployment and domain (0.5 to 1 day, mostly your account steps)

1. You create the free Cloudflare account; I guide you to **Add a domain** `expediteintl.in` on the Free plan and Cloudflare shows you **two nameservers** (unique to your account).
2. You log in to GoDaddy, open the domain's DNS or Nameservers settings, choose your own nameservers and paste the two Cloudflare ones. Wait until Cloudflare shows the domain as **Active** (minutes to 24 hours). Do this step only when the site is ready.
3. Create the Cloudflare Pages project from the GitHub repo: build command `npm run build`, output directory `out`, set the Node version variable.
4. Add the custom domains `www.expediteintl.in` and the root domain; set the root-to-`www` redirect; confirm HTTPS.
5. `public/_headers` is already in the project; add the root-to-`www` Redirect Rule; enable Cloudflare Web Analytics; set up **Email Routing** for `info@expediteintl.in`.
6. Add the site to Google Search Console and submit the sitemap; set up a free uptime monitor.
   **Done when:** `https://www.expediteintl.in` loads, `http` and the root domain redirect correctly, a test enquiry arrives, and email to `info@` reaches your Gmail.

### Phase 11: Launch and after (ongoing)

1. Final click-through on the live site on a phone.
2. Create the LinkedIn company page and Google Business Profile pointing to the site.
3. Monthly: dependency updates, review chatbot unanswered questions, check form service and uptime, check domain renewal date and price at GoDaddy.
4. Phase 2 candidates (these may cost money, decide one by one): AI chatbot with spend cap, GCP Cloud Run or VM deployment of the Docker image, admin page, WhatsApp Business API, own enquiry API with auto-reply email, program detail pages, blog.

**Total rough estimate: 8 to 10 working days of development**, excluding waiting time for content, account setup and DNS.

---

## 7. Cost table

| Item                                                | v1 plan                                                | Cost                                                                 |
| --------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------- |
| Domain `expediteintl.in` (GoDaddy)                  | Already bought; first-year price was about 99 plus GST | **Renewal price may be higher. Check at GoDaddy and set a reminder** |
| Cloudflare Pages, DNS, Email Routing, Web Analytics | Free plans                                             | Free (limits apply, such as 500 builds per month)                    |
| GitHub and GitHub Actions                           | Free plan                                              | Free (limits apply)                                                  |
| Form service (Formspree or Web3Forms)               | Free plan                                              | Free, with a monthly submission limit; check before choosing         |
| Chatbot                                             | Rule-based in the browser                              | Free                                                                 |
| WhatsApp button (`wa.me` link)                      | Plain link                                             | Free                                                                 |
| Docker image                                        | Built locally and in CI, not deployed                  | Free                                                                 |
| GCP, AI API, WhatsApp API, paid email               | Not used in v1                                         | None; Phase 2 only                                                   |

Free plans have limits and may change; Cloudflare, form-service and GitHub terms should be checked when you create the accounts.

---

## 8. Risks and notes

- **Claims on the page** (response time, mentor-led, certificate) must be true on launch day; the chatbot repeats them.
- **Free plan limits:** the form service may cap submissions per month, and free plans can change. If the limit is hit, the fallback `mailto:` and WhatsApp button still work.
- **Static site limits:** no server code means no admin page, no own database and no server-side email in v1. That is the trade-off for zero running cost.
- **Nameserver change:** moving DNS to Cloudflare affects any DNS records you add at GoDaddy later (email records, for example); add them in Cloudflare instead.
- **Email:** Cloudflare Email Routing forwards incoming mail only. Sending from `info@expediteintl.in` needs extra setup, decide in Phase 10 or later.
- **Privacy:** the form service stores enquiries; the privacy policy must say so. No cookies are set by the site in v1.
- **Rule-based chatbot accuracy:** it only knows what we write into `chatbot.ts`; review unanswered questions monthly.
- **Docker image stays unused until Phase 2.** Keep it building in CI so deployment later takes hours, not days.
- **No invented content:** no fake clients, testimonials, statistics or logos will be added.

---

## 9. Start prompt (used after you say FINAL)

> Build the Expedite International India website in **Next.js (App Router) + TypeScript + Tailwind CSS** as a **static export** for **Cloudflare Pages (free plan)**, with a **Dockerfile (nginx serving the static files)** that builds in CI but is not deployed, exactly as described in `expedite-website-development-plan-v3.md`, using `Expedite_International_India_v4__2_.html` as the visual and content reference. Nothing in v1 may create a bill: no paid APIs, no GCP deployment, no server code. Apply the decisions in Section 2 as finalised and the inputs in Section 3 (use `[TODO]` for anything missing, never invent content). Include the rule-based chatbot (Section 4.6) and the logging and monitoring setup (Section 4.8). Work **phase by phase** (Section 6): finish a phase, summarise what changed and how to run or check it (including the Docker command where relevant), and **stop and wait for my "next"** before starting the following phase. Meet the quality bar in Section 5 and keep all text in `src/content/`.

---

## 10. Sign-off

| Item                                      | Your reply |
| ----------------------------------------- | ---------- |
| Section 2 decisions confirmed or changed  |            |
| Section 3 inputs provided                 |            |
| Chatbot questions and answers (Section 3) |            |
| Changes to scope or phases                |            |
| **FINAL** (yes / no)                      |            |
