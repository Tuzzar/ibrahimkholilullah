/**
 * prerender.mjs — Static HTML pre-rendering script
 *
 * Run AFTER `npm run build`:
 *   node scripts/prerender.mjs
 *
 * Or use the combined command:
 *   npm run build:seo
 *
 * What this does:
 *   1. Starts a local static HTTP server to serve the built `dist/` folder.
 *   2. Opens each public route in a headless Chromium browser (Puppeteer).
 *   3. Waits for the 'prerender-ready' event fired by LoadingScreen once visible.
 *   4. Captures the fully-rendered HTML and saves it to dist/<route>/index.html.
 *
 * Result: Google and other crawlers see real HTML content instead of an empty
 * <div id="root"></div>.
 */

import puppeteer from "puppeteer";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "../dist");
const PORT = 4174; // avoid conflict with `vite preview` default (4173)

/** Routes to pre-render. Add more here as the site grows. */
const ROUTES = ["/", "/about", "/projects"];

/** MIME types for the tiny static file server. */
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
// Lightweight static file server (no external deps)
// ─────────────────────────────────────────────────────────────────────────────
function startServer() {
  const server = http.createServer((req, res) => {
    // Strip query strings
    const urlPath = req.url.split("?")[0];
    let filePath = path.join(DIST, urlPath);

    // Directory → try index.html inside it
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    // Unknown path → SPA fallback: serve root index.html
    if (!fs.existsSync(filePath)) {
      filePath = path.join(DIST, "index.html");
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] ?? "application/octet-stream";

    try {
      const content = fs.readFileSync(filePath);
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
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
// Pre-render a single route and write its HTML to dist/
// ─────────────────────────────────────────────────────────────────────────────
async function prerenderRoute(browser, route) {
  const page = await browser.newPage();

  // Suppress non-critical console noise from the rendered page
  page.on("console", (msg) => {
    if (msg.type() === "error") console.error(`  [page error] ${msg.text()}`);
  });

  await page.setViewport({ width: 1280, height: 800 });

  await page.goto(`http://localhost:${PORT}${route}`, {
    waitUntil: "networkidle0",
    timeout: 30_000,
  });

  // Wait for the LoadingScreen to finish and fire 'prerender-ready'.
  // A 6-second hard timeout ensures the script never hangs indefinitely.
  await page.evaluate(() => {
    return new Promise((resolve) => {
      window.addEventListener("prerender-ready", resolve, { once: true });
      setTimeout(resolve, 6_000); // fallback safety net
    });
  });

  // Small extra delay so React has time to finish any post-event renders
  await new Promise((r) => setTimeout(r, 300));

  let html = await page.content();

  // Remove localhost references that puppeteer might have left in the HTML
  html = html.replace(/http:\/\/localhost:\d+/g, "");

  // Write to the correct path in dist/
  const outDir = route === "/" ? DIST : path.join(DIST, route);
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");

  await page.close();
  return outFile;
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────
async function main() {
  console.log("\n🚀 Starting pre-render...\n");

  if (!fs.existsSync(DIST)) {
    console.error('❌  dist/ folder not found. Run `npm run build` first.');
    process.exit(1);
  }

  const server = await startServer();

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    for (const route of ROUTES) {
      process.stdout.write(`  📄 ${route.padEnd(15)}`);
      const outFile = await prerenderRoute(browser, route);
      const size = (fs.statSync(outFile).size / 1024).toFixed(1);
      console.log(`→ ${path.relative(DIST, outFile)} (${size} KB) ✅`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log("\n🎉 Pre-render complete! Google will now see real HTML content.\n");
}

main().catch((err) => {
  console.error("\n❌ Pre-render failed:", err.message);
  process.exit(1);
});
