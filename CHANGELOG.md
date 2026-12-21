# Changelog

All notable changes to this project. Newest first.

## [Unreleased]

### Logo (2026-12)

- New logo (concept C, "Ei" mark) in header and footer, favicon set (`icon.svg`, `favicon.ico`, `apple-icon.png`), social share image, `logo` in the Organization structured data, logo kit in `public/logo/`.

### Fix (2026-12)

- Domain corrected to `expediteintl.in` everywhere (site config, social image, docs, Docker and env defaults).
- Phones: nothing can make the page wider than the screen any more (the Chat button was half off-screen).

- The hamburger menu button was visible on desktop screens. It is now shown only on screens 860 px wide or narrower.

### Full build: phases 2 to 9 (2026-12)

- Design system ported from the approved v4 HTML: tokens, light and dark themes (saved, no flash), self-hosted fonts, cascade layers so Tailwind utilities still work.
- Home page sections as components with all text in `src/content/`: header with scroll-spy and mobile menu, hero stage (tabs, auto-rotate, 3D tilt, SVG icons instead of emoji), tools, services tabs, digital marketing, process, training with Web / Mobile filter, career band, FAQ, contact, footer, back-to-top.
- Keyboard-accessible tabs (arrow keys, Home, End), skip link, visible focus, reduced-motion support.
- Contact form: zod validation, country-code phone field, honeypot, pre-fill from service, program and chatbot buttons, free form service support (Formspree or Web3Forms), email fallback, WhatsApp button.
- Rule-based chat assistant (lazy-loaded, 46 test questions), human handoff, quote and enrolment shortcuts.
- `/privacy/`, `/terms/`, 404 page, sitemap, robots, social share image, Organization and FAQ structured data, icon.
- Tests (`npm test`), CI now also runs tests and smoke-tests the privacy and terms pages.
- `docs/GO-LIVE.md`: Cloudflare Pages, form service, nameserver change, email forwarding, analytics.

### Phase 1: project setup (2026-12)

- Next.js (App Router) + TypeScript + Tailwind CSS project created, `src/` folder, `@/` import alias.
- Static export configured (`output: "export"`), output goes to `out/`.
- Prettier, EditorConfig, ESLint, type-check script.
- Dockerfile (Node 22 build stage, unprivileged nginx runtime on port 8080), nginx config with `/healthz`, `.dockerignore`.
- GitHub Actions CI and Docker smoke test (no image is pushed).
