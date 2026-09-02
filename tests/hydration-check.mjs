import assert from "node:assert/strict";

import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3002";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const messages = [];

page.on("console", (message) => {
  messages.push({
    type: message.type(),
    text: message.text()
  });
});

page.on("pageerror", (error) => {
  messages.push({
    type: "pageerror",
    text: error.message
  });
});

await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
await page.waitForLoadState("networkidle");
await page.waitForTimeout(1500);

const hydrationMessages = messages.filter((message) =>
  /hydrated|hydration|server rendered html|didn't match/i.test(message.text)
);

console.log(JSON.stringify(hydrationMessages, null, 2));
assert.equal(hydrationMessages.length, 0);

await browser.close();
