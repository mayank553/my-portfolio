import { defineConfig, devices } from "@playwright/test";

// End-to-end checks. By default against the dev server (reuses one already running on :3000);
// set E2E_BASE_URL to test another server, e.g. a production build from `next start`.
const baseURL = process.env.E2E_BASE_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: true,
  // the dev server compiles each route on first request; a few workers keep that from
  // starving navigations (production builds can run fully parallel)
  workers: process.env.E2E_BASE_URL ? undefined : 3,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : { command: "npm run dev", url: baseURL, reuseExistingServer: true, timeout: 120_000 },
  projects: [
    { name: "desktop-1280", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    { name: "desktop-1366", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 } } },
    // a 1300px window at 125% browser zoom: 1040 CSS px at DPR 1.25
    {
      name: "1300-at-125pct",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1040, height: 720 }, deviceScaleFactor: 1.25 },
    },
  ],
});
