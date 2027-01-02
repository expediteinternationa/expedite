# Expedite International India: website

Company website for **Expedite International India** (`www.expediteintl.in`).

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS, built as a **static export** (plain HTML, CSS and JavaScript). A Cloudflare Pages Function sends enquiry emails; the rest runs without a server.
- **Live hosting:** Cloudflare Pages, free plan. See `docs/GO-LIVE.md`.
- **Docker:** the image serves the static files with unprivileged nginx. CI builds and tests it; it is not deployed anywhere yet.
- **Plan and content:** `docs/expedite-website-development-plan-v3.md`, `docs/expedite-section3-content-draft.md`.

## What the site contains

One home page (Hero, Tools, Services, Digital Marketing, How we work, Training, Career band, FAQ, Contact), plus `/privacy/`, `/terms/` and a 404 page. Light and dark themes, a rule-based chat assistant, a contact form, a WhatsApp button, sitemap, robots file, social share image and structured data.

## Requirements

| Tool           | Version                            |
| -------------- | ---------------------------------- |
| Node.js        | 20.9 or newer (22 LTS recommended) |
| npm            | 10 or newer                        |
| Git            | any recent                         |
| Docker Desktop | optional, only to test the image   |

## Run locally (Windows PowerShell or Command Prompt)

```powershell
npm install
copy .env.example .env.local      # PowerShell: Copy-Item .env.example .env.local
npm run dev                       # http://localhost:3000
```

## Scripts

| Command                           | What it does                                                              |
| --------------------------------- | ------------------------------------------------------------------------- |
| `npm run dev`                     | Development server on http://localhost:3000                               |
| `npm run build`                   | Builds the static site into `out/`                                        |
| `npm run serve`                   | Serves `out/` locally to check the real build (run `npm run build` first) |
| `npm test`                        | Checks the chatbot answers (46 questions) and the form validation rules   |
| `npm run lint`                    | ESLint                                                                    |
| `npm run typecheck`               | TypeScript check                                                          |
| `npm run format` / `format:check` | Prettier (write / check)                                                  |

Before every commit: `npm run format:check && npm run lint && npm run typecheck && npm test && npm run build`.

## Run with Docker

```powershell
docker build -t expedite-web .
docker run --rm -p 8080:8080 expedite-web
```

- Site: http://localhost:8080, health check: http://localhost:8080/healthz
- Logs: `docker logs <container-name>` (nginx writes to standard output)

## Where to change things

| To change                                            | Edit                                                                          |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| Email, WhatsApp number, working hours, address       | `src/content/site.ts`                                                         |
| Services, marketing cards, process steps, FAQ, tools | `src/content/services.ts`, `marketing.ts`, `process.ts`, `faqs.ts`, `tech.ts` |
| Training programs (name, duration, level, text)      | `src/content/programs.ts`                                                     |
| Chatbot questions, keywords and answers              | `src/content/chatbot.ts`, then run `npm test`                                 |
| Colours, fonts, spacing                              | `src/app/globals.css` (CSS variables at the top)                              |
| Privacy Policy and Terms text                        | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`                          |
| Social share image                                   | `src/app/opengraph-image.png` (1200 x 630)                                    |

Text lives in `src/content/`, not inside components.

## Environment variables

`NEXT_PUBLIC_*` values are public and bundled into the browser. Never put secrets there. See `.env.example`.

The contact form sends through a Cloudflare Pages Function (`functions/api/enquiry.ts`) using Gmail SMTP. The client calls `/api/enquiry` by default, so no variable is required; set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` only to override it. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `SMTP_USE_SSL`, `SMTP_STARTTLS` and `MAIL_TO` as Cloudflare Pages secrets (never commit them). `SMTP_PASSWORD` must be a Gmail app password, not the account password. Without a working function, the form opens the visitor's email app; Formspree/Web3Forms via `NEXT_PUBLIC_FORM_ENDPOINT` remain an alternative.

## Static-export rules

The site is a static export (`images.unoptimized`, no server rendering). The only server code is the Cloudflare Pages Function for enquiries; the Docker/nginx image is static and has no function, so it uses the mailto fallback. Admin pages, an AI chatbot and the WhatsApp API are Phase 2.

## Notes

- `AGENTS.md` is generated by the Next.js scaffold for AI coding tools and is kept as generated.
- Fonts (Inter and Bricolage Grotesque, SIL Open Font License) are stored in `src/app/fonts/`, so the site never calls Google Fonts.
- Chat messages are processed in the visitor's browser only. Nothing is sent or saved.
