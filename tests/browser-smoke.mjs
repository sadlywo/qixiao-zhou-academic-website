import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";

import { chromium } from "playwright";

const BASE_URL = (process.env.BASE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const tactId = "zhou-2026-tact-crawl-space-traversal";
const oceansId = "zhou-paired-fin-surface-pressure";
const tactTitle = "TACT: Top-Contact Admittance-Guided Compliance Training for Proprioceptive Crawl-Space Traversal";
const oceansTitle = "Paired Fin-Surface Pressure Patterns for Short-Window Motion and Inflow Estimation";
const screenshotDirectory = path.resolve("tmp/browser-review");
const routes = [
  ["", "Qixiao Zhou"],
  ["/publications", "Research output"],
  ["/projects", "Marine sensing and monitoring projects"],
  ["/patents", "Invention patents"],
  ["/campus", "Sport & Student Leadership"],
  ["/awards", "Awards"],
  ["/cv", "Academic CV"],
  ["/contact", "Get in touch"]
];

async function assertNoHorizontalOverflow(page) {
  const dimensions = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth
  }));
  assert.ok(dimensions.content <= dimensions.viewport + 1, `${page.url()}: horizontal overflow ${JSON.stringify(dimensions)}`);
}

async function assertImagesLoaded(page) {
  const images = page.locator("img");
  for (let index = 0; index < await images.count(); index++) {
    const image = images.nth(index);
    if (!await image.isVisible()) continue;
    await image.scrollIntoViewIfNeeded();
    await page.waitForFunction(element => element.complete, await image.elementHandle());
    const result = await image.evaluate(element => ({
      source: element.currentSrc,
      width: element.naturalWidth,
      height: element.naturalHeight
    }));
    assert.ok(result.width > 0 && result.height > 0, `${page.url()}: image failed to load ${result.source}`);
  }
}

async function visit(page, route, heading) {
  const response = await page.goto(`${BASE_URL}${route}/`, { waitUntil: "domcontentloaded" });
  assert.ok(response?.ok(), `${route || "/"}: HTTP ${response?.status()}`);
  await page.waitForLoadState("networkidle");
  await (heading ? page.getByRole("heading", { name: heading, exact: true }) : page.locator("h1")).waitFor({ state: "visible" });
  await assertImagesLoaded(page);
  await assertNoHorizontalOverflow(page);
}

async function capture(page, size, route) {
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
  await page.waitForFunction(() => window.scrollY === 0);
  await page.screenshot({ path: path.join(screenshotDirectory, `${size}-${route.slice(1) || "home"}.png`), fullPage: true });
}

await mkdir(screenshotDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const runtimeErrors = [];
page.on("pageerror", error => runtimeErrors.push(`${page.url()}: ${error.message}`));
page.on("console", message => {
  if (message.type() === "error") runtimeErrors.push(`${page.url()}: ${message.text()}`);
});
page.setDefaultTimeout(15000);
page.setDefaultNavigationTimeout(120000);

try {
  await visit(page, "", "周琦骁");
  const recentNews = page.locator('#news li').filter({ has: page.locator('time[datetime="2026-12-02"]') });
  assert.equal(await recentNews.count(), 3);
  const tactNews = recentNews.getByRole("link", { name: /已接收论文《TACT:/ });
  assert.equal(new URL(await tactNews.getAttribute("href"), BASE_URL).hash, `#${tactId}`);
  const oceansNews = recentNews.getByRole("link", { name: /向 OCEANS 投稿.*审稿中/ });
  assert.equal(new URL(await oceansNews.getAttribute("href"), BASE_URL).hash, `#${oceansId}`);
  const patentNews = recentNews.getByRole("link", { name: /时间增强二阶路径签名.*自漂移校准/ });
  assert.equal(new URL(await patentNews.getAttribute("href"), BASE_URL).hash, "#patent-submissions");
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
  await page.waitForFunction(() => window.scrollY === 0);
  await page.screenshot({ path: path.join(screenshotDirectory, "desktop-zh-home-top.png") });
  await visit(page, "/campus", "体育与学生工作");
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
  await page.waitForFunction(() => window.scrollY === 0);
  await page.screenshot({ path: path.join(screenshotDirectory, "desktop-zh-campus-top.png") });
  await page.setViewportSize({ width: 390, height: 844 });
  await assertImagesLoaded(page);
  await assertNoHorizontalOverflow(page);
  await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }));
  await page.waitForFunction(() => window.scrollY === 0);
  await page.screenshot({ path: path.join(screenshotDirectory, "mobile-zh-campus.png"), fullPage: true });
  await page.setViewportSize({ width: 1366, height: 900 });
  await visit(page, "", "周琦骁");
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page.getByRole("heading", { name: "Qixiao Zhou", exact: true }).waitFor({ state: "visible" });
  for (const heading of ["Research", "Selected Publications", "Projects", "Representative Patents", "News", "Research impact"]) {
    await page.getByRole("heading", { name: heading, exact: true }).waitFor({ state: "visible" });
  }
  assert.equal(await page.locator('img[alt^="Graphical abstract"]').count(), 4);
  assert.equal(await page.locator('a[href="https://doi.org/10.1109/JSEN.2026.3673176"]').count(), 1);

  for (const [route, heading] of routes) {
    await visit(page, route, heading);
    await capture(page, "desktop", route);
    console.log(`Verified desktop ${route || "/"}`);
  }

  await visit(page, "/projects", "Marine sensing and monitoring projects");
  const doctoralProgram = page.locator("#cast-doctoral-sponsorship");
  await doctoralProgram.getByText("Selected in the 2025 cohort", { exact: true }).waitFor({ state: "visible" });
  await page.locator("#singularity-mengxi-2026 summary").click();
  await assertImagesLoaded(page);
  const posterResponse = await page.request.get(`${BASE_URL}/documents/singularity-mengxi-2026-poster.pdf`);
  assert.ok(posterResponse.ok());
  assert.match(posterResponse.headers()["content-type"], /application\/pdf/);
  await page.setViewportSize({ width: 390, height: 844 });
  await assertNoHorizontalOverflow(page);
  await page.getByRole("button", { name: "切换到中文" }).click();
  await doctoralProgram.getByRole("heading", { name: "中国科协青年科技人才培育工程博士生专项计划", exact: true }).waitFor({ state: "visible" });
  await page.locator("#singularity-mengxi-2026").getByRole("heading", { name: "奇点科学会议（梦溪）", exact: true }).waitFor({ state: "visible" });
  await page.getByRole("button", { name: "Switch to English" }).click();
  await page.setViewportSize({ width: 1366, height: 900 });
  console.log("Verified doctoral program, Mengxi conference gallery, poster disclosure, PDF response and bilingual mobile layout");

  await visit(page, "/patents", "Invention patents");
  assert.equal(await page.locator("#patent-submissions li").count(), 6);
  assert.equal(await page.locator("#software-submissions li").count(), 7);
  const inertialPatent = page.locator("#time-augmented-path-signature-inertial-prediction");
  await inertialPatent.getByText("Application submitted", { exact: true }).waitFor({ state: "visible" });
  assert.equal(await inertialPatent.locator("time").count(), 0);
  assert.equal(await page.locator("#continuum-shape-self-drift-calibration time").getAttribute("datetime"), "2026-11-01");
  const daylog = page.locator("#daylog-shared-video-software");
  await daylog.getByText("Application submitted", { exact: true }).waitFor({ state: "visible" });
  await daylog.getByText("Personal software copyright", { exact: true }).waitFor({ state: "visible" });
  await page.locator("#slip-compensated-flexible-array").getByText("Application submitted", { exact: true }).waitFor({ state: "visible" });
  const softwareSection = page.locator('section[aria-labelledby="software-copyrights-heading"]');
  await softwareSection.getByRole("heading", { name: "Software copyrights", exact: true }).waitFor({ state: "visible" });
  await softwareSection.getByText("Real-Time Multifunctional Node Angle and Displacement Analysis Software", { exact: false }).waitFor({ state: "visible" });
  assert.equal(await softwareSection.locator("article").count(), 4);
  assert.ok(await page.locator("main article").count() > await softwareSection.locator("article").count());

  const patentSearch = page.locator("#patent-search");
  const patentStatus = page.locator("#patent-status");
  await page.getByText("28 patent records", { exact: true }).waitFor({ state: "visible" });
  await patentStatus.selectOption("granted");
  await page.getByText("19 patent records", { exact: true }).waitFor({ state: "visible" });
  await patentSearch.fill("CN122329368B");
  await page.getByText("1 patent records", { exact: true }).waitFor({ state: "visible" });
  await patentSearch.fill("");
  await patentStatus.selectOption("unknown");
  await page.getByText("2 patent records", { exact: true }).waitFor({ state: "visible" });
  await patentStatus.selectOption("rejected");
  await page.getByText("1 patent records", { exact: true }).waitFor({ state: "visible" });
  await patentSearch.fill("no-matching-patent-xyz");
  await page.getByText("0 patent records", { exact: true }).waitFor({ state: "visible" });
  await page.getByText("No matching patents. Try another keyword or status.", { exact: true }).waitFor({ state: "visible" });
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await page.getByText("28 patent records", { exact: true }).waitFor({ state: "visible" });
  assert.equal(await patentSearch.inputValue(), "");
  assert.equal(await patentStatus.inputValue(), "all");
  console.log("Verified patent filtering: 28 → granted 19 → number 1 → unknown 2 → rejected 1 → no match → reset 28");

  await visit(page, "/publications", "Research output");
  const underReview = page.locator("#under-review");
  await underReview.getByText("First author", { exact: true }).waitFor({ state: "visible" });
  assert.equal(await underReview.getByText("Under review · Round 1", { exact: false }).count(), 2);
  assert.equal(await underReview.getByText("Contributing author", { exact: true }).count(), 2);
  assert.equal(await underReview.locator(`#${tactId}`).count(), 0);
  const tact = page.locator(`#${tactId}`);
  assert.equal(await page.getByRole("heading", { name: tactTitle, exact: true }).count(), 1);
  await tact.getByText("Accepted", { exact: true }).waitFor({ state: "visible" });
  await tact.getByText("Third author", { exact: true }).waitFor({ state: "visible" });
  const oceans = underReview.locator(`#${oceansId}`);
  await oceans.getByRole("heading", { name: oceansTitle, exact: true }).waitFor({ state: "visible" });
  await oceans.getByText("OCEANS", { exact: true }).waitFor({ state: "visible" });
  await oceans.getByText("Under review", { exact: true }).waitFor({ state: "visible" });
  assert.equal(await page.getByRole("heading", { name: "Physics-Informed Gated Hybrid Network for IMU Missing Data Imputation: An Integrated BiLNN-BiLSTM Model", exact: true }).count(), 1);
  await page.getByRole("link", { name: "Google Scholar · Cited by 21", exact: true }).waitFor({ state: "visible" });
  assert.equal(await page.getByRole("link", { name: "Scholar: citation count not shown", exact: true }).count(), 2);
  assert.equal(await page.getByRole("link", { name: "Not listed on Scholar profile · Search", exact: true }).count(), 6);
  await page.getByLabel("Keyword").fill("sea level");
  await page.getByLabel("Year").selectOption("2025");
  await page.getByLabel("Type").selectOption("Journal Article");
  await page.getByText("1 publication", { exact: true }).waitFor({ state: "visible" });
  await page.getByText("Towards Cost-effective and Interpretable Sea Level Prediction", { exact: false }).waitFor({ state: "visible" });

  await visit(page, "/campus", "Sport & Student Leadership");
  for (const heading of ["Basketball & Sport", "University 10×50 m Relay", "Student Leadership", "Outstanding Graduate Student Leader"]) {
    await page.getByRole("heading", { name: heading, exact: true }).waitFor({ state: "visible" });
  }

  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, heading] of routes) {
    await visit(page, route, heading);
    await capture(page, "mobile", route);
    console.log(`Verified mobile ${route || "/"}`);
  }
  assert.deepEqual(runtimeErrors, [], `Browser runtime errors:\n${runtimeErrors.join("\n")}`);
  console.log(`Browser smoke passed: ${routes.length} desktop routes, ${routes.length} mobile routes, image loading, overflow, language switch, patent and publication filtering, Scholar states, and software certificates. Screenshots: ${screenshotDirectory}`);
} finally {
  await browser.close();
}
