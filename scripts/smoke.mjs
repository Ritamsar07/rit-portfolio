import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const baseURL = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });

async function check(width, height, reducedMotion) {
  const page = await browser.newPage({ baseURL, viewport: { width, height }, reducedMotion });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().startsWith(baseURL)) {
      errors.push(`${response.status()} ${response.url()}`);
    }
  });

  async function visit(path) {
    await page.goto(path);
    await page.locator("#site-intro[hidden]").waitFor({ state: "attached" });
    assert.equal(await page.locator("h1").count(), 1, path);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `${path} overflows at ${width}px`);
  }

  await visit("/");
  await page.locator(".hero[data-printed]").waitFor();
  if (await page.locator(".studio-mobile-menu").isVisible()) {
    await page.locator(".studio-mobile-menu").click();
    await page.locator('.studio-sheet a[href="#work"]').click();
    await page.waitForURL("**/#work");
  }
  await page.locator("#work .project").first().scrollIntoViewIfNeeded();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await visit("/work");
  const cards = page.locator("main article");
  const total = await cards.count();
  assert.ok(total > 1);
  await page.locator('a[href="#seo"]').click();
  await page.locator('a[href="#seo"][aria-current]').waitFor();
  assert.ok(await cards.count() > 0 && await cards.count() < total);
  await page.getByRole("button", { name: "Gallery" }).click();
  const gallery = page.getByRole("region", { name: "Project gallery" });
  const link = gallery.locator("article a").first();
  const first = await link.getAttribute("href");
  await gallery.getByRole("button", { name: "Next project" }).click();
  await gallery.locator(`article a[href="${first}"]`).first().waitFor({ state: "detached" });
  await visit(await link.getAttribute("href"));
  await visit("/about");
  await visit("/contact");
  await page.locator("main time").filter({ hasText: /\d{2}:\d{2}/ }).first().waitFor();
  await page.close();
  assert.deepEqual(errors, []);
  console.log(`Passed at ${width} × ${height}`);
}

try {
  await check(1440, 900, "no-preference");
  await check(768, 1024, "reduce");
  await check(390, 844, "reduce");
} finally {
  await browser.close();
}
