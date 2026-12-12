# Go-live guide (Phase 10): Cloudflare Pages, domain, form and email

Everything here uses **free plans**. Do these steps in order. Steps 1 to 3 do not touch the domain, so the live site cannot break while you set up.

Public address: `https://www.expediteintl.in`. Check the exact spelling of the domain in your GoDaddy account before you start.

---

## 1. Put the code on GitHub

1. Create a free account at github.com and a **private** repository named `expedite-intel` (empty, no README).
2. In the project folder (PowerShell or Command Prompt):

```powershell
git init -b main
git add .
git commit -m "Expedite International India website"
git remote add origin https://github.com/<your-account>/expedite-intel.git
git push -u origin main
```

3. Open the **Actions** tab on GitHub. The CI run should turn green (format, lint, type-check, tests, build, Docker build and smoke test).

---

## 2. Create the contact form service (free)

Pick **one**. Check the current free limit on its pricing page before choosing.

**Option A: Formspree**

1. Sign up at formspree.io, create a form, set the email to `expintin26@gmail.com`.
2. Copy the form URL, like `https://formspree.io/f/abcd1234`.

**Option B: Web3Forms**

1. Go to web3forms.com, enter `expintin26@gmail.com`, and copy the **access key** they email you.
2. Endpoint is `https://api.web3forms.com/submit`.

You will paste these values into Cloudflare in step 3 as **environment variables**:

| Variable                    | Formspree    | Web3Forms                          |
| --------------------------- | ------------ | ---------------------------------- |
| `NEXT_PUBLIC_FORM_ENDPOINT` | the form URL | `https://api.web3forms.com/submit` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | leave empty  | the access key                     |

These values are visible in the browser by design. Do not put real secrets in any `NEXT_PUBLIC_*` variable.

---

## 3. Create the Cloudflare Pages project

1. Create a free account at dash.cloudflare.com.
2. **Workers & Pages** > **Create** > **Pages** > **Connect to Git** > choose the `expedite-intel` repository.
3. Build settings:

| Setting                | Value                        |
| ---------------------- | ---------------------------- |
| Framework preset       | Next.js (Static HTML Export) |
| Build command          | `npm run build`              |
| Build output directory | `out`                        |

4. Add environment variables (Production):
   - `NODE_VERSION` = `22`
   - `NEXT_PUBLIC_SITE_URL` = `https://www.expediteintl.in`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `919432200828`
   - `NEXT_PUBLIC_FORM_ENDPOINT` and `NEXT_PUBLIC_WEB3FORMS_KEY` from step 2
5. **Save and deploy.** You get a test address like `expedite-intel.pages.dev`. Open it and check:
   - Home page, dark mode toggle, the chat button, `/privacy/`, `/terms/`.
   - Send a test enquiry. It must arrive in `expintin26@gmail.com`.

Fix anything on the test address first. The real domain is not involved yet.

---

## 4. Move the domain's DNS to Cloudflare (do this only when the test site is ready)

1. In Cloudflare: **Add a domain** > `expediteintl.in` > **Free** plan. Cloudflare shows **two nameservers** that are unique to your account.
2. In GoDaddy: **My Products** > **Domains** > `expediteintl.in` > **DNS** or **Nameservers** > **Change nameservers** > **I'll use my own nameservers**. Paste the two Cloudflare nameservers and save.
3. Wait until Cloudflare shows the domain as **Active** (minutes to 24 hours).

From now on, DNS records are managed in Cloudflare, not GoDaddy.

---

## 5. Connect the domain to the site

1. Pages project > **Custom domains** > **Set up a custom domain** > `www.expediteintl.in`. Cloudflare adds the DNS record.
2. Also add the root domain `expediteintl.in`.
3. Redirect root to `www`: **Rules** > **Redirect Rules** > create a rule: if hostname equals `expediteintl.in`, redirect (dynamic or static) to `https://www.expediteintl.in${uri}` with status 301.
4. Wait for the certificate (a few minutes). Check:
   - `https://www.expediteintl.in` loads.
   - `http://www.expediteintl.in` and `https://expediteintl.in` redirect to the `https://www` address.
   - A made-up page like `/nothing` shows the "Page not found" page.

---

## 6. Company email address `info@expediteintl.in` (free forwarding)

1. Cloudflare dashboard > the domain > **Email** > **Email Routing** > enable it (Cloudflare adds the needed records).
2. Create address `info@expediteintl.in` forwarding to `expintin26@gmail.com` and confirm the verification email.
3. Send a test mail to `info@expediteintl.in` from another account.
4. Email Routing only **receives and forwards**. Replying as `info@` needs extra setup; replies from Gmail will show the Gmail address until then.
5. When this works, tell me and I will switch the address shown on the website from `expintin26@gmail.com` to `info@expediteintl.in` (file `src/content/site.ts`).

---

## 7. Analytics and search

1. **Cloudflare Web Analytics** (free, no cookies): Analytics & Logs > Web Analytics > add the site, copy the token, set `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` in the Pages project variables, and redeploy.
2. **Google Search Console**: add `https://www.expediteintl.in`, verify, and submit `https://www.expediteintl.in/sitemap.xml`.
3. A free uptime monitor (for example UptimeRobot) pinging the home page every 5 minutes.

---

## 8. Final checks on the live site

- [ ] Phone check: menu, theme toggle, chat button, WhatsApp button, form.
- [ ] Test enquiry arrives; the form shows the thank-you message.
- [ ] Social share preview (paste the link into WhatsApp or LinkedIn).
- [ ] Both light and dark theme look right.
- [ ] Privacy and Terms pages open from the footer.
- [ ] Set a calendar reminder for the **domain renewal** at GoDaddy (the first-year price may be lower than the renewal price).

---

## Later: when you want to use the Docker image

The Dockerfile builds an nginx image on port 8080 (`docker build -t expedite-web .`). To run it on GCP:

- **Cloud Run** (simplest): push the image to Artifact Registry and deploy. Needs a billing account. Put Firebase Hosting or a load balancer in front for the custom domain.
- **GCP VM**: install Docker, run the image, reserve a static IP, open ports 80 and 443, add a reverse proxy for HTTPS, then point an A record at the IP. The VM bills while it runs.

Neither is needed for the free Cloudflare setup above.
