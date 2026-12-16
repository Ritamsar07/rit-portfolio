import { chromium } from "playwright-core";

const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Users/ritam/AppData/Local/ms-playwright/chromium_headless_shell-1243/chrome-headless-shell-win64/chrome-headless-shell.exe",
});
const issues = [];
for (const width of [1440, 768, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  page.on("pageerror", (error) => issues.push(width + " pageerror: " + error.message));
  const response = await page.goto("http://localhost:3001", { waitUntil: "networkidle" });
  if (response?.status() !== 200) issues.push(width + " HTTP " + response?.status());
  await page.screenshot({ path: "docs/qa/revision4/home-" + width + "-full.png", fullPage: true });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) issues.push(width + " horizontal overflow: " + overflow);
  for (const id of ["hero", "services", "work", "process", "about", "contact"]) {
    await page.locator("#" + id).screenshot({ path: "docs/qa/revision4/" + id + "-" + width + ".png" });
  }
  console.log(width + ": title=" + (await page.title()) + " overflow=" + overflow);
  await page.close();
}
for (const width of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  page.on("pageerror", (error) => issues.push(width + " inner pageerror: " + error.message));
  for (const route of ["work", "services", "about", "contact"]) {
    const response = await page.goto("http://localhost:3001/" + route, { waitUntil: "networkidle" });
    if (response?.status() !== 200) issues.push(width + " /" + route + " HTTP " + response?.status());
    await page.screenshot({ path: "docs/qa/revision4/" + route + "-page-" + width + ".png" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (overflow > 1) issues.push(width + " /" + route + " horizontal overflow: " + overflow);
  }
  await page.locator("footer").screenshot({ path: "docs/qa/revision4/footer-" + width + ".png" });
  await page.close();
}
const interactionPage = await browser.newPage({ viewport: { width: 390, height: 844 } });
await interactionPage.goto("http://localhost:3001", { waitUntil: "networkidle" });
await interactionPage.locator('a[href="#work"]').first().click();
await interactionPage.waitForFunction(() => Math.abs(document.querySelector("#work").getBoundingClientRect().top) < 120, { timeout: 10000 });
await interactionPage.goto("http://localhost:3001", { waitUntil: "networkidle" });
await interactionPage.getByRole("button", { name: "Menu" }).click();
if ((await interactionPage.getByRole("button", { name: "Close" }).getAttribute("aria-expanded")) !== "true") issues.push("Mobile menu did not open");
await interactionPage.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: /Work/ }).click();
await interactionPage.waitForURL("**/work", { timeout: 5000 }).catch(() => {});
if (!interactionPage.url().endsWith("/work")) issues.push("Mobile menu Work link did not navigate");
await interactionPage.close();
await browser.close();
console.log(issues.length ? issues.join("\n") : "No browser errors or horizontal overflow.");
if (issues.length) process.exitCode = 1;

