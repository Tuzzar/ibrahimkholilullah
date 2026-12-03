# ibrahimkholilullah.com

Personal site, portfolio and content platform of **Ibrahim Kholilullah**, a full-stack developer in Dhaka.
Designed and built end to end by me: UI/UX, front end, database, admin, analytics and deployment.

**Live:** https://ibrahimkholilullah.com

![Homepage](docs/screenshot.jpg)

## What it does

- **Bilingual site.** Full English and Bangla versions (`/` and `/bn/...`) with hreflang, localized routing and Bangla typography rules.
- **Admin CMS.** Role-based admin to edit homepage copy, stats, testimonials, services, FAQs, case studies, projects and blog posts in both languages. Edits go live without a redeploy.
- **Image uploads.** Project covers and blog images are uploaded to object storage (Supabase Storage).
- **User management.** Admins create and remove users, reset passwords and assign roles through a server-side edge function, so the service key never reaches the browser.
- **First-party analytics.** Cookie-free page views, unique visitors, time on page, referrers and contact clicks, shown in an admin dashboard.
- **Lead capture.** A project estimator sends the brief to WhatsApp and also saves it to the admin inbox.
- **SEO.** Every route is prerendered at build time with Puppeteer, with structured data (Person, Article, FAQ), canonical tags, a sitemap and Open Graph images.

## Tech stack

| Layer | Tools |
| --- | --- |
| Front end | React 18, TypeScript, Vite, React Router, Tailwind CSS, shadcn/ui |
| Back end | Supabase: PostgreSQL, Auth, Row-Level Security, Storage, Edge Functions (Deno) |
| Security | Role-based access (`has_role` policies), RLS on every table, protected admin routes |
| Build & SEO | Puppeteer prerendering, static SEO fallback, react-helmet-async |
| Deploy | Cloudflare Workers (static assets), auto-deploy on every push to `main` |

## Project structure

```
src/
  pages/            public pages (Home, About, Services, Projects, Case Study, Blog)
  pages/admin/      admin dashboard: content, services, case studies, projects, blog, messages, users, analytics
  components/       UI, effects (command palette, estimator, showcase) and admin building blocks
  i18n/             English and Bangla dictionaries, localized routing and SEO helper
  lib/              data access: site content, overrides, analytics, leads
supabase/
  migrations/       database schema and security policies
  functions/        edge functions (admin user management)
scripts/            build-time prerendering, static SEO and screenshot tooling
```

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file with your own Supabase project:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
```

---

© Ibrahim Kholilullah. The code is shared to show my work. Please don't reuse the design or content as your own site.
