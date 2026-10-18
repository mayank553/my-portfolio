// node scripts/lighthouse.mjs <path> [desktop|mobile]  — needs `next start -p 3100` running.
// Uses the system Edge/Chrome via CHROME_PATH; prints the four category scores and failing audits.
import { execFileSync } from "node:child_process";
import { readFileSync, mkdirSync } from "node:fs";

const [path = "/", form = "desktop"] = process.argv.slice(2);
const out = `screenshots/lh/${path === "/" ? "home" : path.replace(/\W+/g, "-").replace(/^-/, "")}-${form}.json`;
mkdirSync("screenshots/lh", { recursive: true });
const args = [
  "--yes",
  "lighthouse@12.6.1",
  `http://localhost:3100${path}`,
  ...(form === "desktop" ? ["--preset=desktop"] : ["--form-factor=mobile"]),
  "--chrome-flags=--headless=new --no-first-run",
  "--output=json",
  `--output-path=${out}`,
  "--quiet",
];
execFileSync("npx", args, { stdio: "inherit", shell: true });

const r = JSON.parse(readFileSync(out, "utf8"));
const score = (k) => Math.round(r.categories[k].score * 100);
console.log(`${path} [${form}]  perf ${score("performance")}  a11y ${score("accessibility")}  bp ${score("best-practices")}  seo ${score("seo")}`);
const a = r.audits;
console.log(
  "  " + ["largest-contentful-paint", "total-blocking-time", "cumulative-layout-shift", "speed-index"].map((id) => `${id.split("-").map((w) => w[0]).join("").toUpperCase()} ${a[id].displayValue}`).join("  "),
);
for (const [id, x] of Object.entries(a)) {
  const graded = !["informative", "manual", "notApplicable"].includes(x.scoreDisplayMode);
  const cat = Object.entries(r.categories).find(([, c]) => c.auditRefs.some((ref) => ref.id === id && ref.weight > 0));
  if (graded && x.score !== null && x.score < 0.9 && cat && cat[0] !== "performance") console.log(`  ! [${cat[0]}] ${id}`);
}
