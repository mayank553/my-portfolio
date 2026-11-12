import { expect, test, type Page } from "@playwright/test";
import { cases } from "../content/site";

// In dev the App Router changes the URL only once the target route has compiled and
// its payload has arrived; the first visit to /work/[slug] can take several seconds.
const NAV_TIMEOUT = 20_000;

/** Wait until Lenis has finished any smooth scroll and the scroll position is stable. */
async function scrollSettled(page: Page) {
  await expect
    .poll(
      async () => {
        const a = await page.evaluate(() => ({ y: scrollY, busy: document.documentElement.classList.contains("lenis-scrolling") }));
        await page.waitForTimeout(120);
        const b = await page.evaluate(() => scrollY);
        return !a.busy && a.y === b;
      },
      { timeout: 10_000 },
    )
    .toBe(true);
}

/**
 * Mouse-click the centre of an element, the way a person would (not a synthetic .click()).
 * Lenis animates hash jumps and overrides native scrolling while it does, so wait for it to
 * settle before and after bringing the element into view, and check it really is on screen.
 */
async function mouseClick(page: Page, selector: string) {
  const el = page.locator(selector).first();
  await scrollSettled(page);
  await el.scrollIntoViewIfNeeded();
  await scrollSettled(page);
  const box = await el.boundingBox();
  if (!box) throw new Error(`no box for ${selector}`);
  const vh = page.viewportSize()?.height ?? 0;
  expect(box.y >= 0 && box.y + box.height <= vh, `${selector} is inside the viewport`).toBe(true);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
}

test.describe("Read the case study links", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#work")).toBeVisible();
  });

  test("each link is a real <a href> and is the top element at its centre", async ({ page }) => {
    for (const study of cases) {
      const link = page.locator(`#work a[href="/work/${study.slug}"]`);
      await expect(link).toHaveCount(1);
      await link.scrollIntoViewIfNeeded();
      const onTop = await link.evaluate((a) => {
        const r = a.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return { tag: a.tagName, isTop: !!hit && (hit === a || a.contains(hit)) };
      });
      expect(onTop, `${study.slug} link`).toEqual({ tag: "A", isTop: true });
    }
  });

  for (const study of cases) {
    test(`opens ${study.title}`, async ({ page }) => {
      await mouseClick(page, `#work a[href="/work/${study.slug}"]`);
      await expect(page).toHaveURL(new RegExp(`/work/${study.slug}$`), { timeout: NAV_TIMEOUT });
      await expect(page.locator("h1")).toHaveText(study.title);
    });
  }

  // the reported state: a same-page hash link (handled by Lenis) was used first
  test("still navigates after jumping to #contact", async ({ page }) => {
    await mouseClick(page, `main a[href="#contact"]`);
    await expect(page).toHaveURL(/#contact$/);
    const study = cases[1];
    await mouseClick(page, `#work a[href="/work/${study.slug}"]`);
    await expect(page).toHaveURL(new RegExp(`/work/${study.slug}$`), { timeout: NAV_TIMEOUT });
    await expect(page.locator("h1")).toHaveText(study.title);
  });
});

test.describe("nav fits", () => {
  // window widths 1024–1440 at 100%, 110% and 125% browser zoom (CSS width = window / zoom)
  const cssWidths = [...new Set([1024, 1152, 1280, 1300, 1366, 1440].flatMap((w) => [w, Math.floor(w / 1.1), Math.floor(w / 1.25)]))];

  for (const width of cssWidths) {
    test(`no overflow or overlap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const m = await page.evaluate(() => {
        const items = [...document.querySelectorAll<HTMLElement>("header a, header button")]
          .filter((el) => el.getClientRects().length > 0)
          .map((el) => ({ text: el.textContent?.trim() ?? "", r: el.getBoundingClientRect(), clipped: el.scrollWidth > el.clientWidth + 1 }));
        const overlaps: string[] = [];
        for (let i = 0; i < items.length; i++)
          for (let j = i + 1; j < items.length; j++) {
            const a = items[i].r;
            const b = items[j].r;
            if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom && b.top < a.bottom) overlaps.push(`${items[i].text} × ${items[j].text}`);
          }
        return {
          docOverflow: document.documentElement.scrollWidth - window.innerWidth,
          beyondViewport: items.filter((i) => i.r.right > window.innerWidth || i.r.left < 0).map((i) => i.text),
          clipped: items.filter((i) => i.clipped).map((i) => i.text),
          overlaps,
        };
      });
      expect(m).toEqual({ docOverflow: 0, beyondViewport: [], clipped: [], overlaps: [] });
    });
  }
});
