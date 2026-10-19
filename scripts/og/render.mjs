/** Renders scripts/og/og-image.html to public/og-image.png (1200×630). Run: node scripts/og/render.mjs */
import puppeteer from "puppeteer";
import path from "path";
import { fileURLToPath } from "url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--allow-file-access-from-files"] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto(`file://${path.join(dir, "og-image.html")}`, { waitUntil: "networkidle0" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(dir, "../../public/og-image.png"), type: "png" });
await browser.close();
console.log("✓ public/og-image.png");
