/**
 * Captures full-page screenshots of live client sites for the homepage
 * showcase (hover to scroll). Run: node scripts/capture-projects.mjs
 * Then shrink them for the web:
 *   cd public/projects/full && for f in *.jpg; do sips --resampleWidth 900 "$f" --out "$f"; cwebp -q 62 "$f" -o "${f%.jpg}.webp" && rm "$f"; done
 */
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/projects/full");
const SITES = {
  "ibn-mobarak-art-gallery": "https://ibn-mobarak.ibrahimkholilullah.workers.dev/",
  "byat-al-qalam": "https://byatalqalam.com/en",
  "nuqtah-naturals": "https://nuqtahnaturals.com/",
  "nuqtah-institute": "https://nuqtahinstitute.com/",
  "osman-al-ahnaf": "https://osmanalahnaf.online/",
  nexnish: "https://nexnish.com/",
  "withu-bd": "https://withubd.com/",
};
const MAX_H = 4200;

const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
for (const [slug, url] of Object.entries(SITES)) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: "networkidle2", timeout: 45000 });
    // Scroll through so lazy images and reveal animations load.
    await page.evaluate(async (max) => {
      for (let y = 0; y < Math.min(document.body.scrollHeight, max); y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    }, MAX_H);
    await new Promise((r) => setTimeout(r, 1500));
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewport({ width: 1280, height: Math.min(h, MAX_H) });
    await new Promise((r) => setTimeout(r, 800));
    await page.screenshot({ path: path.join(OUT, `${slug}.jpg`), type: "jpeg", quality: 72, clip: { x: 0, y: 0, width: 1280, height: Math.min(h, MAX_H) } });
    console.log("✓", slug, Math.min(h, MAX_H));
  } catch (e) {
    console.log("✗", slug, e.message);
  }
  await page.close();
}
await browser.close();
