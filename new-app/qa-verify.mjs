import { chromium } from "playwright";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3005;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = path.resolve("docs/screenshots");
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Server did not start within ${timeoutMs}ms`);
}

// Server is managed externally on port 3005
const server = { kill: () => {} };

const results = [];
function record(id, name, status, detail) {
  results.push({ id, name, status, detail });
  console.log(`[${status}] ${id} - ${name}: ${detail}`);
}

try {
  await waitForServer(BASE_URL);
  const browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const networkFailures = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("response", (res) => {
    if (res.status() >= 400) {
      networkFailures.push(`${res.status()} ${res.url()}`);
    }
  });

  await page.goto(BASE_URL, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  // 1. Palette check
  const palette = await page.evaluate(() => {
    const bodyBg = getComputedStyle(document.body).backgroundColor;
    const h1 = document.querySelector("h1");
    const h1Color = h1 ? getComputedStyle(h1).color : "";
    const cta = document.querySelector("header button");
    const ctaBg = cta ? getComputedStyle(cta).backgroundColor : "";
    return { bodyBg, h1Color, ctaBg };
  });

  const paletteOk =
    palette.bodyBg === "rgb(248, 247, 244)" &&
    palette.h1Color === "rgb(24, 24, 27)" &&
    palette.ctaBg === "rgb(184, 58, 30)";
  record(
    "V522-01",
    "Approved Palette (#F8F7F4, #18181B, #B83A1E)",
    paletteOk ? "PASSED" : "FAILED",
    JSON.stringify(palette)
  );

  // 2. Typefaces check
  const fonts = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    return {
      h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
      bodyFont: getComputedStyle(document.body).fontFamily,
    };
  });
  const fontsOk =
    (fonts.h1Font.toLowerCase().includes("space grotesk") ||
      fonts.h1Font.toLowerCase().includes("space_grotesk")) &&
    fonts.bodyFont.toLowerCase().includes("inter");
  record(
    "V522-02",
    "Real Typefaces Loaded (Space Grotesk & Inter)",
    fontsOk ? "PASSED" : "FAILED",
    JSON.stringify(fonts)
  );

  // 3. Modal accessibility: open, Escape close, focus restore
  const trigger = page.getByRole("button", { name: "Start a Project" });
  await trigger.focus();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor({ state: "visible", timeout: 5000 });
  const modalVisible = await dialog.isVisible();
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden", timeout: 5000 });
  const focusRestored = await page.evaluate(
    () => document.activeElement?.textContent?.trim() === "Start a Project"
  );
  record(
    "V522-03",
    "Modal Accessibility, Escape Close & Focus Restoration",
    modalVisible && focusRestored ? "PASSED" : "FAILED",
    `modalVisible=${modalVisible}, focusRestored=${focusRestored}`
  );

  // 4. Responsive viewports + screenshots
  const viewports = [
    { name: "desktop", width: 1440, height: 900 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "mobile", width: 390, height: 844 },
  ];
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.waitForTimeout(200);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `home-${vp.name}.png`),
      fullPage: false,
    });
    record(
      `V522-04-${vp.name}`,
      `Responsive Layout (${vp.width}x${vp.height})`,
      !overflow ? "PASSED" : "FAILED",
      overflow ? "Horizontal overflow detected" : "No horizontal overflow"
    );
  }

  // 5. Console & network errors
  record(
    "V522-05",
    "Zero Console Errors & Network Failures",
    consoleErrors.length === 0 && networkFailures.length === 0
      ? "PASSED"
      : "FAILED",
    `consoleErrors=${consoleErrors.length}, networkFailures=${networkFailures.length}`
  );

  await browser.close();
} finally {
  server.kill();
}

const failed = results.filter((r) => r.status === "FAILED");
if (failed.length > 0) process.exit(1);
