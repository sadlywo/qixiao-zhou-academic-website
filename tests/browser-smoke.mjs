import assert from "node:assert/strict";

import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";

async function assertNoHorizontalOverflow(page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
  );
  assert.equal(overflow, false);
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
page.setDefaultTimeout(15000);
page.setDefaultNavigationTimeout(120000);

await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
await page.waitForLoadState("networkidle");
await page.getByRole("heading", { name: "周琦骁" }).waitFor({ state: "visible" });
await page.getByRole("button", { name: "Switch to English" }).click();
await page.getByRole("heading", { name: "Qixiao Zhou" }).waitFor({ state: "visible" });
for (const heading of ["Research", "Selected Publications", "Projects", "Representative Patents"]) {
  await page.getByRole("heading", { name: heading }).waitFor({ state: "visible" });
}
assert.equal(await page.getByRole("heading", { name: "News" }).count(), 0);
assert.equal(await page.locator('img[alt^="Graphical abstract"]').count(), 3);
assert.equal(await page.locator('a[href="https://doi.org/10.1109/JSEN.2026.3673176"]').count(), 1);
await assertNoHorizontalOverflow(page);

for (const [path, heading] of [
  ["/publications", "Research output"],
  ["/projects", "Marine sensing and monitoring projects"],
  ["/patents", "Invention patents"],
  ["/awards", "Awards"],
  ["/cv", "Academic CV"],
  ["/contact", "Get in touch"]
]) {
  await page.goto(`${BASE_URL}${path}`, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("networkidle");
  await page.getByRole("heading", { name: heading }).waitFor({ state: "visible" });
  await assertNoHorizontalOverflow(page);
}

await page.goto(`${BASE_URL}/patents`, { waitUntil: "domcontentloaded" });
await page.waitForLoadState("networkidle");
await page.getByRole("heading", { name: "Software copyrights" }).waitFor({ state: "visible" });
await page
  .getByText("Real-Time Multifunctional Node Angle and Displacement Analysis Software", {
    exact: false
  })
  .waitFor({ state: "visible" });
assert.equal(await page.locator("article").count(), 10);

await page.goto(`${BASE_URL}/publications`, { waitUntil: "domcontentloaded" });
await page.waitForLoadState("networkidle");
await page.getByLabel("Keyword").fill("sea level");
await page.getByLabel("Year").selectOption("2025");
await page.getByLabel("Type").selectOption("Journal Article");
await page.getByText("1 publication", { exact: true }).waitFor({ state: "visible" });
await page
  .getByText("Towards Cost-effective and Interpretable Sea Level Prediction", { exact: false })
  .waitFor({ state: "visible" });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
await page.waitForLoadState("networkidle");
await assertNoHorizontalOverflow(page);

await browser.close();
