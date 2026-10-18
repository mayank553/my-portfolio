// Screenshot helper: node scripts/shot.mjs <phase> [path=/] [widths=1440,390]
// Saves full-page PNGs to screenshots/<phase>/ and flags horizontal overflow.
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const [phase = "dev", path = "/", widthsArg = "1440,390"] = process.argv.slice(2);
const base = process.env.BASE_URL ?? "http://localhost:3000";
const widths = widthsArg.split(",").map(Number);
const reduced = process.env.REDUCED === "1";
const outDir = `screenshots/${phase}`;
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: width < 768 ? 844 : 900 },
    deviceScaleFactor: 1,
    reducedMotion: reduced ? "reduce" : "no-preference",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(base + path, { waitUntil: "networkidle" });
  // wait for hydration, then scroll through so every reveal fires once
  await page.waitForTimeout(1200);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(Number(process.env.WAIT ?? 3200));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const slug = path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-|-$/g, "");
  const file = `${outDir}/${slug}-${width}.png`;
  await page.screenshot({ path: file, fullPage: process.env.FULL !== "0" });
  console.log(`${file}  overflow-x: ${overflow}px${errors.length ? `  errors: ${errors.join(" | ")}` : ""}`);
  await page.close();
}
await browser.close();
