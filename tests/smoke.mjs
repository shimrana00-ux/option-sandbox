import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
try {
  await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle" });
  assert.equal(await page.title(), "Option Sandbox — payoff calculator by Shimran Alam");
  assert.equal(await page.locator("#be").innerText(), "$103.00");
  assert.equal(await page.locator("#mp").innerText(), "Unlimited");
  assert.equal(await page.locator("#ml").innerText(), "-$300");

  await page.locator('#dirSeg button[data-v="short"]').click();
  await page.locator('#typeSeg button[data-v="put"]').click();
  await page.locator("#qty").fill("2");
  assert.equal(await page.locator("#be").innerText(), "$97.00");
  assert.equal(await page.locator("#mp").innerText(), "$600");
  assert.equal(await page.locator("#ml").innerText(), "-$19,400");
  assert.equal(await page.locator('#dirSeg button[data-v="short"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator('#typeSeg button[data-v="put"]').getAttribute("aria-pressed"), "true");

  await page.setViewportSize({ width: 390, height: 844 });
  assert.ok(await page.locator("#chart").isVisible(), "payoff chart remains visible on mobile");
  console.log("Option Sandbox smoke test passed: initial long call, short put, payoff metrics, controls, and mobile chart.");
} finally {
  await browser.close();
}
