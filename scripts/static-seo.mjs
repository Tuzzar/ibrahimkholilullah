/**
 * static-seo.mjs — Browser-free SEO fallback, run right after `vite build`.
 *
 * The Puppeteer pre-render (scripts/prerender.mjs) needs Chromium, which is
 * not available on every build server (e.g. Cloudflare). When it fails, the
 * site ships an empty <div id="root"></div> with the homepage's head tags on
 * every URL — Google then sees blank, duplicate pages.
 *
 * This script guarantees that every public route gets its own
 * dist/<route>/index.html with:
 *   - its own <title>, description, canonical and Open Graph tags
 *   - crawlable text + links inside #root (React replaces it on load)
 * and that dist/sitemap.xml lists every published blog post.
 *
 * If prerender.mjs runs afterwards and succeeds, it overwrites these files
 * with the full rendered HTML.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const SITE_URL = "https://ibrahimkholilullah.com";

const STATIC_PAGES = [
  {
    route: "/",
    title: "Ibrahim Kholilullah — Web Developer & UI/UX Designer, Dhaka",
    description:
      "Ibrahim Kholilullah (Khalilullah) — custom web developer & UI/UX designer in Dhaka. Websites, web apps, admin dashboards and e-commerce built with React & Next.js.",
    ogTitle: "Ibrahim Kholilullah — Custom Web Developer & UI/UX Designer",
    ogDescription:
      "Custom websites, web apps, admin dashboards and e-commerce systems — built with React, Next.js and Node.js.",
    heading: "Ibrahim Kholilullah — Web Developer & UI/UX Designer, Dhaka",
    freq: "weekly",
    pri: "1.0",
  },
  {
    route: "/about",
    title: "About Ibrahim Kholilullah — Web Developer in Dhaka",
    description:
      "Learn about Ibrahim Kholilullah, a Dhaka-based web designer and developer with 6+ years of experience building websites for growing businesses.",
    ogTitle: "About Ibrahim Kholilullah — Web Developer & UI/UX Designer",
    ogDescription:
      "Dhaka-based web designer and developer with 6+ years of experience.",
    heading: "About Ibrahim Kholilullah",
    freq: "monthly",
    pri: "0.8",
  },
  {
    route: "/projects",
    title: "Projects & Case Studies — Ibrahim Kholilullah",
    description:
      "Custom websites, e-commerce stores and web apps designed and built by Ibrahim Kholilullah — with case studies for selected projects.",
    ogTitle: "Projects & Case Studies — Ibrahim Kholilullah",
    ogDescription:
      "Custom websites, e-commerce stores and web apps — with case studies.",
    heading: "Selected Projects by Ibrahim Kholilullah",
    freq: "weekly",
    pri: "0.9",
  },
  {
    route: "/services",
    title: "Services — Custom Web Development | Ibrahim Kholilullah",
    description:
      "Custom websites, web apps, admin dashboards, e-commerce systems and server-side tracking by Ibrahim Kholilullah — web developer & UI/UX designer in Dhaka.",
    ogTitle: "Services — Ibrahim Kholilullah",
    ogDescription: "Custom websites, web apps, admin dashboards and e-commerce systems for growing businesses.",
    heading: "Web Design & Development Services by Ibrahim Kholilullah",
    freq: "monthly",
    pri: "0.9",
  },
  {
    route: "/blog",
    title: "Blog — Web Development Insights | Ibrahim Kholilullah",
    description:
      "Articles by Ibrahim Kholilullah on web design, development, Meta Ads, and growing a business online — from Dhaka, Bangladesh.",
    ogTitle: "Blog — Ibrahim Kholilullah",
    ogDescription:
      "Articles by Ibrahim Kholilullah on web design, development, Meta Ads, and growing a business online.",
    heading: "Blog — Ibrahim Kholilullah",
    freq: "weekly",
    pri: "0.9",
  },
];

/** Bangla versions of the static pages (titles mirror src/i18n/dict.ts). */
const BN_PAGES = [
  {
    route: "/bn",
    base: "/",
    title: "ইব্রাহিম খলিলুল্লাহ — ঢাকার ওয়েব ডেভেলপার ও UI/UX ডিজাইনার",
    description: "ইব্রাহিম খলিলুল্লাহ (Ibrahim Kholilullah) — ঢাকার কাস্টম ওয়েব ডেভেলপার ও UI/UX ডিজাইনার। React ও Next.js দিয়ে ওয়েবসাইট, ওয়েব অ্যাপ, অ্যাডমিন ড্যাশবোর্ড ও ই-কমার্স তৈরি করি।",
    heading: "ইব্রাহিম খলিলুল্লাহ — ঢাকার ওয়েব ডেভেলপার ও UI/UX ডিজাইনার",
    freq: "weekly",
    pri: "0.9",
  },
  {
    route: "/bn/about",
    base: "/about",
    title: "ইব্রাহিম খলিলুল্লাহ সম্পর্কে — ঢাকার ওয়েব ডেভেলপার",
    description: "ইব্রাহিম খলিলুল্লাহ ঢাকার একজন ওয়েব ডিজাইনার ও ডেভেলপার। ৬ বছরের বেশি সময় ধরে ব্যবসার জন্য ওয়েবসাইট তৈরি করছেন।",
    heading: "ইব্রাহিম খলিলুল্লাহ সম্পর্কে",
    freq: "monthly",
    pri: "0.7",
  },
  {
    route: "/bn/projects",
    base: "/projects",
    title: "প্রজেক্ট ও কেস স্টাডি — ইব্রাহিম খলিলুল্লাহ",
    description: "ইব্রাহিম খলিলুল্লাহর ডিজাইন ও ডেভেলপ করা কাস্টম ওয়েবসাইট, ই-কমার্স স্টোর ও ওয়েব অ্যাপ — নির্বাচিত কাজের কেস স্টাডিসহ।",
    heading: "ইব্রাহিম খলিলুল্লাহর প্রজেক্ট",
    freq: "weekly",
    pri: "0.8",
  },
  {
    route: "/bn/services",
    base: "/services",
    title: "সার্ভিস — কাস্টম ওয়েব ডেভেলপমেন্ট | ইব্রাহিম খলিলুল্লাহ",
    description: "ইব্রাহিম খলিলুল্লাহর কাস্টম ওয়েবসাইট, ওয়েব অ্যাপ, অ্যাডমিন ড্যাশবোর্ড, ই-কমার্স সিস্টেম ও সার্ভার-সাইড ট্র্যাকিং সার্ভিস — ঢাকা থেকে।",
    heading: "ইব্রাহিম খলিলুল্লাহর ওয়েব ডেভেলপমেন্ট সার্ভিস",
    freq: "monthly",
    pri: "0.8",
  },
  {
    route: "/bn/blog",
    base: "/blog",
    title: "ব্লগ — ওয়েব ডেভেলপমেন্ট নিয়ে লেখা | ইব্রাহিম খলিলুল্লাহ",
    description: "ওয়েব ডিজাইন, ডেভেলপমেন্ট, Meta Ads আর অনলাইনে ব্যবসা বড় করা নিয়ে ইব্রাহিম খলিলুল্লাহর লেখা — ঢাকা থেকে।",
    heading: "ইব্রাহিম খলিলুল্লাহর ব্লগ",
    freq: "weekly",
    pri: "0.8",
  },
];

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Env comes from the build server's environment first, then the local .env file.
function readEnv() {
  const env = { ...process.env };
  const envPath = path.resolve(__dirname, "../.env");
  if (fs.existsSync(envPath)) {
    fs.readFileSync(envPath, "utf8")
      .split("\n")
      .forEach((line) => {
        const [k, ...v] = line.split("=");
        if (k && v.length && !env[k.trim()]) {
          env[k.trim()] = v.join("=").trim().replace(/^"|"$/g, "");
        }
      });
  }
  return env;
}

async function fetchBlogPosts() {
  const env = readEnv();
  const url = env.VITE_SUPABASE_URL;
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    console.warn("  ⚠️  Supabase env missing — blog posts skipped.");
    return [];
  }
  try {
    const headers = { apikey: key };
    if (!key.startsWith("sb_publishable_") && !key.startsWith("sb_secret_")) {
      headers.Authorization = `Bearer ${key}`;
    }
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=slug,title,excerpt,published_at,updated_at&published=eq.true&order=published_at.desc`,
      { headers }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn(`  ⚠️  Could not fetch blog posts: ${err.message}`);
    return [];
  }
}

/** Replace the content attribute of a <meta>/<link> tag matched by `attrMatch`. */
function setTag(html, attrMatch, valueAttr, value) {
  const re = new RegExp(`(<(?:meta|link)[^>]*${attrMatch}[^>]*${valueAttr}=")[^"]*(")`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function renderPage(template, page, navLinks) {
  const url = `${SITE_URL}${page.route === "/" ? "/" : page.route}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  html = setTag(html, 'name="description"', "content", page.description);
  html = setTag(html, 'rel="canonical"', "href", url);
  html = setTag(html, 'property="og:url"', "content", url);
  html = setTag(html, 'property="og:title"', "content", page.ogTitle ?? page.title);
  html = setTag(html, 'property="og:description"', "content", page.ogDescription ?? page.description);
  if (page.ogType) html = setTag(html, 'property="og:type"', "content", page.ogType);

  // Language: <html lang> and hreflang alternates (blog posts exist once, so they have none).
  if (page.route.startsWith("/bn")) html = html.replace(/<html lang="[^"]*"/, '<html lang="bn"');
  const base = page.base ?? (page.route.startsWith("/blog/") ? null : page.route);
  if (base) {
    const bnPath = base === "/" ? "/bn" : `/bn${base}`;
    const alt = (lang, p) => `<link rel="alternate" hreflang="${lang}" data-rh="true" href="${SITE_URL}${p}" />`;
    html = html.replace("</head>", `${alt("en", base)}${alt("bn", bnPath)}${alt("x-default", base)}</head>`);
  }

  const links = navLinks
    .map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`)
    .join("");
  const body = `<main class="seo-fallback"><h1>${esc(page.heading)}</h1><p>${esc(page.description)}</p><nav><ul>${links}</ul></nav></main>`;

  return html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`);
}

async function main() {
  console.log("\n🔎 Writing static SEO pages…");
  const templatePath = path.join(DIST, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error("❌  dist/index.html not found. Run `vite build` first.");
    process.exit(1);
  }
  const template = fs.readFileSync(templatePath, "utf8");
  const posts = await fetchBlogPosts();

  const caseSrc = fs.readFileSync(path.resolve(__dirname, "../src/data/caseStudies.ts"), "utf8");
  const casePages = [...caseSrc.matchAll(/slug: "([^"]+)",\s*title: "([^"]+)",[\s\S]*?tagline: "([^"]+)"/g)].map(
    ([, slug, title, tagline]) => ({
      route: `/projects/${slug}`,
      title: `${title} — Case Study | Ibrahim Kholilullah`,
      description: `${tagline} How Ibrahim Kholilullah designed and built the ${title} website.`,
      heading: `${title} — Case Study`,
      ogType: "article",
      freq: "monthly",
      pri: "0.7",
    })
  );

  const caseBnSrc = fs.readFileSync(path.resolve(__dirname, "../src/data/caseStudies.bn.ts"), "utf8");
  const titleOf = Object.fromEntries(casePages.map((c) => [c.route, c.title.split(" — ")[0]]));
  const caseBnPages = [...caseBnSrc.matchAll(/slug: "([^"]+)",\s*tagline: "([^"]+)"/g)].map(([, slug, tagline]) => {
    const title = titleOf[`/projects/${slug}`] ?? slug;
    return {
      route: `/bn/projects/${slug}`,
      base: `/projects/${slug}`,
      title: `${title} — কেস স্টাডি | ইব্রাহিম খলিলুল্লাহ`,
      description: `${tagline} ইব্রাহিম খলিলুল্লাহ যেভাবে ${title}-এর ওয়েবসাইট ডিজাইন ও তৈরি করেছেন।`,
      heading: `${title} — কেস স্টাডি`,
      ogType: "article",
      freq: "monthly",
      pri: "0.6",
    };
  });

  const postPages = posts.map((p) => ({
    route: `/blog/${p.slug}`,
    title: /ibrahim|ইব্রাহিম/i.test(p.title) ? p.title : `${p.title} | Ibrahim Kholilullah`,
    description: p.excerpt || `${p.title} — an article by Ibrahim Kholilullah.`,
    heading: p.title,
    ogType: "article",
    lastmod: (p.updated_at || p.published_at || "").slice(0, 10),
    freq: "monthly",
    pri: "0.8",
  }));

  const navLinks = [
    { href: "/", label: "Home — Ibrahim Kholilullah" },
    { href: "/bn", label: "বাংলা — ইব্রাহিম খলিলুল্লাহ" },
    { href: "/about", label: "About Ibrahim Kholilullah" },
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    ...casePages.map((p) => ({ href: p.route, label: p.heading })),
    { href: "/blog", label: "Blog" },
    ...postPages.map((p) => ({ href: p.route, label: p.heading })),
    { href: "https://www.facebook.com/ibrahimkholilullah76", label: "Facebook" },
    { href: "https://www.instagram.com/ibrahimkholilullah.official", label: "Instagram" },
    { href: "https://www.linkedin.com/in/ibrahimofficail/", label: "LinkedIn" },
    { href: "https://www.threads.com/@ibrahimkholilullah.official", label: "Threads" },
    { href: "https://www.pinterest.com/ibrahimkholilullahofficial/", label: "Pinterest" },
  ];

  const allPages = [...STATIC_PAGES, ...casePages, ...BN_PAGES, ...caseBnPages, ...postPages];
  for (const page of allPages) {
    const outDir = page.route === "/" ? DIST : path.join(DIST, page.route);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "index.html"), renderPage(template, page, navLinks), "utf8");
    console.log(`  ✓ ${page.route}`);
  }

  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p.route}</loc>
    <lastmod>${p.lastmod || today}</lastmod>
    <changefreq>${p.freq}</changefreq>
    <priority>${p.pri}</priority>
  </url>`
  )
  .join("\n")}
</urlset>\n`;
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml, "utf8");
  console.log(`  🗺️  sitemap.xml: ${allPages.length} URLs\n`);
}

main().catch((err) => {
  console.error("❌ static-seo failed:", err.message);
  process.exit(1);
});
