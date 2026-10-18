// Renders /dev/helmet (dev server must be running) and writes public/helmet-fallback.webp
// with a transparent background. Re-run after changing the helmet.
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 760, height: 760 }, deviceScaleFactor: 1 });
await page.goto(`${base}/dev/helmet`, { waitUntil: "networkidle" });
await page.waitForTimeout(4000);
const png = await page.locator("#helmet-capture").screenshot({ omitBackground: true });
await sharp(png).webp({ quality: 88, alphaQuality: 90 }).toFile("public/helmet-fallback.webp");
await sharp(png).toFile("screenshots/helmet-fallback.png");
console.log("wrote public/helmet-fallback.webp");
await browser.close();
