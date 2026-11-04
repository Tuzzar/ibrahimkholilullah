/**
 * prerender.mjs — Static HTML pre-rendering + dynamic sitemap generation
 *
 * Run AFTER `npm run build`:
 *   node scripts/prerender.mjs
 *
 * Or use the combined command:
 *   npm run build:seo
 *
 * What this does:
 *   1. Fetches published blog posts from Supabase to get all dynamic routes.
 *   2. Starts a local static HTTP server to serve the built `dist/` folder.
 *   3. Opens each route (static + blog posts) in headless Chromium (Puppeteer).
 *   4. Waits for the 'prerender-ready' event fired by LoadingScreen.
 *   5. Saves full HTML to dist/<route>/index.html.
 *   6. Rewrites public/sitemap.xml to include all blog post URLs.
 */

import puppeteer from "puppeteer";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const PUBLIC = path.resolve(__dirname, "../public");
const PORT = 4174;

const SITE_URL = "https://ibrahimkholilullah.com";

/** Static routes always pre-rendered. */
const CASE_STUDY_ROUTES = [
  ...fs.readFileSync(path.resolve(__dirname, "../src/data/caseStudies.ts"), "utf8").matchAll(/slug: "([^"]+)"/g),
].map((m) => `/projects/${m[1]}`);
const BN_ROUTES = ["/bn", "/bn/about", "/bn/services", "/bn/projects", "/bn/blog", ...CASE_STUDY_ROUTES.map((r) => `/bn${r}`)];
const STATIC_ROUTES = ["/", "/about", "/services", "/projects", "/blog", ...CASE_STUDY_ROUTES, ...BN_ROUTES];

/** MIME types for the static file server. */
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

// ─────────────────────────────────────────────────────────────────────────────
// Fetch published blog slugs from Supabase REST API
// ─────────────────────────────────────────────────────────────────────────────
async function fetchBlogSlugs() {
  // Read env from .env file (Vite env vars are not available in Node)
  const envPath = path.resolve(__dirname, "../.env");
  const env = {};
  if (fs.existsSync(envPath)) {
    fs.readFileSync(envPath, "utf8")
      .split("\n")
      .forEach((line) => {
        const [k, ...v] = line.split("=");
        if (k && v.length) env[k.trim()] = v.join("=").trim().replace(/^"|"$/g, "");
      });
  }

  const url = env["VITE_SUPABASE_URL"];
  const key = env["VITE_SUPABASE_PUBLISHABLE_KEY"];

  if (!url || !key) {
    console.warn("  ⚠️  VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY not found in .env");
    console.warn("      Blog posts will NOT be pre-rendered. Skipping.\n");
    return [];
  }

  try {
    const headers = { apikey: key };
    if (!key.startsWith("sb_publishable_") && !key.startsWith("sb_secret_")) {
      headers["Authorization"] = `Bearer ${key}`;
    }
    const res = await fetch(
      `${url}/rest/v1/blog_posts?select=slug,published_at&published=eq.true&order=published_at.desc`,
      { headers }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts = await res.json();
    return posts.map((p) => ({ slug: p.slug, publishedAt: p.published_at }));
  } catch (err) {
    console.warn(`  ⚠️  Could not fetch blog posts from Supabase: ${err.message}`);
    return [];
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Static file server
// ─────────────────────────────────────────────────────────────────────────────
function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = req.url.split("?")[0];
    let filePath = path.join(DIST, urlPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }
    if (!fs.existsSync(filePath)) {
      filePath = path.join(DIST, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] ?? "application/octet-stream";

    try {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(fs.readFileSync(filePath));
    } catch {
      res.writeHead(500);
      res.end("Internal Server Error");
    }
  });

  return new Promise((resolve) => {
    server.listen(PORT, "127.0.0.1", () => {
      console.log(`  🌐 Static server → http://localhost:${PORT}`);
      resolve(server);
    });
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Pre-render one route
// ─────────────────────────────────────────────────────────────────────────────
async function prerenderRoute(browser, route) {
  const page = await browser.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error(`  [page] ${msg.text()}`);
  });

  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(`http://localhost:${PORT}${route}`, {
    waitUntil: "networkidle0",
    timeout: 30_000,
  });

  await page.evaluate(() =>
    new Promise((resolve) => {
      window.addEventListener("prerender-ready", resolve, { once: true });
      setTimeout(resolve, 6_000);
    })
  );

  await new Promise((r) => setTimeout(r, 300));

  let html = await page.content();
  html = html.replace(/http:\/\/localhost:\d+/g, "");

  const outDir = route === "/" ? DIST : path.join(DIST, route);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");

  await page.close();
  return outFile;
}

// ─────────────────────────────────────────────────────────────────────────────
// Rewrite public/sitemap.xml with all URLs (static + blog posts)
// ─────────────────────────────────────────────────────────────────────────────
function writeSitemap(blogPosts) {
  const today = new Date().toISOString().slice(0, 10);

  const staticEntries = [
    { loc: "/", lastmod: today, freq: "weekly", pri: "1.0" },
    { loc: "/about", lastmod: today, freq: "monthly", pri: "0.8" },
    { loc: "/services", lastmod: today, freq: "monthly", pri: "0.9" },
    { loc: "/projects", lastmod: today, freq: "weekly", pri: "0.9" },
    { loc: "/blog", lastmod: today, freq: "weekly", pri: "0.9" },
  ];

  const caseEntries = CASE_STUDY_ROUTES.map((loc) => ({ loc, lastmod: today, freq: "monthly", pri: "0.7" }));

  const blogEntries = blogPosts.map((p) => ({
    loc: `/blog/${p.slug}`,
    lastmod: p.publishedAt ? p.publishedAt.slice(0, 10) : today,
    freq: "monthly",
    pri: "0.8",
  }));

  const bnEntries = BN_ROUTES.map((loc) => ({ loc, lastmod: today, freq: "monthly", pri: "0.7" }));

  const allEntries = [...staticEntries, ...caseEntries, ...bnEntries, ...blogEntries];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (e) => `  <url>
    <loc>${SITE_URL}${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.freq}</changefreq>
    <priority>${e.pri}</priority>
  </url>`
  )
  .join("\n")}
</urlset>\n`;

  // Write to both public/ (source) and dist/ (built)
  fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), xml, "utf8");
  fs.writeFileSync(path.join(DIST, "sitemap.xml"), xml, "utf8");

  console.log(
    `  🗺️  sitemap.xml updated: ${allEntries.length} URLs (${blogPosts.length} blog posts)`
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Browser — Puppeteer's own Chrome locally; on Linux build servers that lack
// Chrome's system libraries (e.g. Cloudflare builds) fall back to the
// self-contained @sparticuz/chromium binary.
// ─────────────────────────────────────────────────────────────────────────────
async function launchBrowser() {
  try {
    return await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });
  } catch (err) {
    if (process.platform !== "linux") throw err;
    console.warn(`  ⚠️  Default Chrome failed (${err.message.split("\n")[0]}). Trying @sparticuz/chromium…`);
    const { default: chromium } = await import("@sparticuz/chromium");
    return puppeteer.launch({
      headless: true,
      args: chromium.args,
      executablePath: await chromium.executablePath(),
    });
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
  console.log("\n🚀 Starting pre-render...\n");

  if (!fs.existsSync(DIST)) {
    console.error("❌  dist/ folder not found. Run `npm run build` first.");
    process.exit(1);
  }

  // 1. Fetch blog post slugs from Supabase
  console.log("  📡 Fetching blog posts from Supabase…");
  const blogPosts = await fetchBlogSlugs();
  const blogRoutes = blogPosts.map((p) => `/blog/${p.slug}`);
  console.log(`  ✓  Found ${blogPosts.length} published blog posts\n`);

  const allRoutes = [...STATIC_ROUTES, ...blogRoutes];

  // 2. Start server
  const server = await startServer();

  // 3. Launch browser
  const browser = await launchBrowser();

  try {
    for (const route of allRoutes) {
      process.stdout.write(`  📄 ${route.padEnd(45)}`);
      const outFile = await prerenderRoute(browser, route);
      const size = (fs.statSync(outFile).size / 1024).toFixed(1);
      console.log(`→ ${path.relative(DIST, outFile)} (${size} KB) ✅`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  // 4. Rewrite sitemap with all URLs
  console.log();
  writeSitemap(blogPosts);

  console.log("\n🎉 Pre-render complete! Google will see real HTML for all pages.\n");
}

main().catch((err) => {
  console.error("\n❌ Pre-render failed:", err.message);
  process.exit(1);
});
