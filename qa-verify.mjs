import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.QA_PORT || 3005);
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = path.resolve("docs/screenshots");
fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

const results = [];
function record(id, name, status, detail) {
  results.push({ id, name, status, detail });
  console.log(`[${status}] ${id} - ${name}: ${detail}`);
}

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

// 1. Approved Palette check (#F8F7F4, #18181B, #B83A1E)
const palette = await page.evaluate(() => {
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const h1 = document.querySelector("h1");
  const h1Color = h1 ? getComputedStyle(h1).color : "";
  const cta = document.querySelector("header button.bg-cobalt");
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

// 2. Real Typefaces check (Newsreader & Inter)
const fonts = await page.evaluate(() => {
  const h1 = document.querySelector("h1");
  return {
    h1Font: h1 ? getComputedStyle(h1).fontFamily : "",
    bodyFont: getComputedStyle(document.body).fontFamily,
  };
});
const fontsOk =
  fonts.h1Font.toLowerCase().includes("newsreader") &&
  fonts.bodyFont.toLowerCase().includes("inter");
record(
  "V522-02",
  "Real Typefaces Loaded (Newsreader & Inter)",
  fontsOk ? "PASSED" : "FAILED",
  JSON.stringify(fonts)
);

// 3. Modal accessibility: open, background inert, Escape close, focus restore
const trigger = page.getByRole("button", { name: "Start a Project" });
await trigger.focus();
await trigger.click();
const dialog = page.getByRole("dialog");
await dialog.waitFor({ state: "visible", timeout: 5000 });
const modalVisible = await dialog.isVisible();
const shellInertWhileOpen = await page.evaluate(() =>
  document.getElementById("page-shell")?.hasAttribute("inert")
);
await page.keyboard.press("Escape");
await dialog.waitFor({ state: "hidden", timeout: 5000 });
const shellInertAfterClose = await page.evaluate(() =>
  document.getElementById("page-shell")?.hasAttribute("inert")
);
const focusRestored = await page.evaluate(
  () => document.activeElement?.textContent?.trim() === "Start a Project"
);
record(
  "V522-03",
  "Modal Accessibility, Inert Cleanup, Escape Close & Focus Restoration",
  modalVisible && shellInertWhileOpen && !shellInertAfterClose && focusRestored
    ? "PASSED"
    : "FAILED",
  `modalVisible=${modalVisible}, inertOpen=${shellInertWhileOpen}, inertClosed=${shellInertAfterClose}, focusRestored=${focusRestored}`
);

// 4. All 5 Responsive Viewports + Screenshots (375, 768, 1024, 1280, 1440)
const viewports = [
  { name: "375-mobile", width: 375, height: 812 },
  { name: "768-tablet", width: 768, height: 1024 },
  { name: "1024-laptop", width: 1024, height: 768 },
  { name: "1280-desktop", width: 1280, height: 800 },
  { name: "1440-large", width: 1440, height: 900 },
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
    `V522-04-${vp.width}`,
    `Responsive Layout (${vp.width}x${vp.height})`,
    !overflow ? "PASSED" : "FAILED",
    overflow ? "Horizontal overflow detected" : "No horizontal overflow"
  );
}

// 5. All Routes Navigation & Overflow Check at 1280x800
await page.setViewportSize({ width: 1280, height: 800 });
const routes = ["/about", "/services", "/services/custom-software-engineering", "/approach", "/projects", "/technology", "/contact"];
let routeFailures = [];
for (const r of routes) {
  await page.goto(`${BASE_URL}${r}`, { waitUntil: "networkidle" });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  if (overflow) routeFailures.push(r);
}
record(
  "V522-05-routes",
  "All Inner Routes Render Cleanly Without Overflow",
  routeFailures.length === 0 ? "PASSED" : "FAILED",
  routeFailures.length === 0 ? `Verified ${routes.length} routes` : `Overflow on: ${routeFailures.join(", ")}`
);

// 6. Console & network errors
record(
  "V522-06",
  "Zero Console Errors & Network Failures",
  consoleErrors.length === 0 && networkFailures.length === 0
    ? "PASSED"
    : "FAILED",
  `consoleErrors=${consoleErrors.length}, networkFailures=${networkFailures.length}`
);

await browser.close();

const failed = results.filter((r) => r.status === "FAILED");
if (failed.length > 0) process.exit(1);
