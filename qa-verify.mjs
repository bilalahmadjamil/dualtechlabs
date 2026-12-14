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

// 0. Desktop Hero Hover Expansion & Dual-Layer CTA Clickability
const heroSlider = page.getByRole("slider", { name: "Explore DualTech Labs two mandates" });
await page.mouse.move(250, 350);
await page.waitForTimeout(350);
const leftHoverVal = Number(await heroSlider.getAttribute("aria-valuenow"));
await page.screenshot({
  path: path.join(SCREENSHOT_DIR, "hero-hover-left-1440.png"),
  fullPage: false,
});
await page.mouse.move(1190, 350);
await page.waitForTimeout(350);
const rightHoverVal = Number(await heroSlider.getAttribute("aria-valuenow"));
await page.screenshot({
  path: path.join(SCREENSHOT_DIR, "hero-hover-right-1440.png"),
  fullPage: false,
});
await page.mouse.move(720, 50);
await page.waitForTimeout(250);
const heroHoverOk = leftHoverVal > 50 && rightHoverVal < 50;

await page.getByRole("link", { name: "Explore services" }).first().click();
await page.waitForURL("**/services");
const leftHeroNavOk = page.url().endsWith("/services");
await page.goto(BASE_URL, { waitUntil: "networkidle" });
await page.getByRole("link", { name: "Start a conversation" }).first().click();
await page.waitForURL("**/contact");
const rightHeroNavOk = page.url().endsWith("/contact");
await page.goto(BASE_URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
record(
  "E2E-00",
  "Desktop Hero Hover Expansion & Dual-Layer CTA Clickability",
  heroHoverOk && leftHeroNavOk && rightHeroNavOk ? "PASSED" : "FAILED",
  `leftHoverVal=${leftHoverVal}, rightHoverVal=${rightHoverVal}, leftHeroNav=${leftHeroNavOk}, rightHeroNav=${rightHeroNavOk}`
);

// 1. Approved Palette check (#FFFFFF canvas, #18181B ink, #B83A1E accent)
const palette = await page.evaluate(() => {
  const bodyBg = getComputedStyle(document.body).backgroundColor;
  const h1 = document.querySelector("h1");
  const h1Color = h1 ? getComputedStyle(h1).color : "";
  const cta = document.querySelector("header button.bg-cobalt");
  const ctaBg = cta ? getComputedStyle(cta).backgroundColor : "";
  return { bodyBg, h1Color, ctaBg };
});
const paletteOk =
  palette.bodyBg === "rgb(255, 255, 255)" &&
  palette.h1Color === "rgb(24, 24, 27)" &&
  palette.ctaBg === "rgb(184, 58, 30)";
record(
  "E2E-01",
  "Approved Palette (#FFFFFF, #18181B, #B83A1E)",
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
  "E2E-02",
  "Self-Hosted Typefaces Loaded (Newsreader & Inter)",
  fontsOk ? "PASSED" : "FAILED",
  JSON.stringify(fonts)
);

// 3. ProblemToProduct interactive journey (tabs, stages, AI layer toggle)
await page.getByRole("tab", { name: "Own products" }).click();
const ownTabVisible = await page.getByText("Venture Thesis and Economic Model").isVisible();
await page.getByRole("button", { name: "Iterate" }).click();
const stageUpdated = await page.getByText("Verified Partner Releases").isVisible();
await page.getByRole("button", { name: "Conceptual AI layer" }).click();
const aiNoteVisible = await page.getByText("automated prompt and model evaluation").isVisible();
await page.getByRole("tab", { name: "Client projects" }).click();
await page.getByRole("button", { name: "Conceptual AI layer: On" }).click();
record(
  "E2E-03",
  "ProblemToProduct Interactive Cadence (Tabs, Stages & AI Layer)",
  ownTabVisible && stageUpdated && aiNoteVisible ? "PASSED" : "FAILED",
  `ownTab=${ownTabVisible}, stageUpdated=${stageUpdated}, aiNote=${aiNoteVisible}`
);

// 4. DiscoveryModal accessibility + form preview submission + Escape + focus restore
const trigger = page.getByRole("button", { name: "Start a Project" });
await trigger.focus();
await trigger.click();
const dialog = page.getByRole("dialog");
await dialog.waitFor({ state: "visible", timeout: 5000 });
await page.waitForTimeout(150);
await page.screenshot({
  path: path.join(SCREENSHOT_DIR, "modal-open-desktop.png"),
  fullPage: false,
});
const shellInertWhileOpen = await page.evaluate(() =>
  document.getElementById("page-shell")?.hasAttribute("inert")
);
await page.locator("#modal-name").fill("Jordan Lee");
await page.locator("#modal-email").fill("jordan@example.com");
await page.locator("#modal-brief").fill("Need a B2B workflow platform.");
await dialog.getByRole("button", { name: "Preview submission" }).click();
const modalPreviewRecorded = await dialog.getByText("Local preview recorded").isVisible();
await page.keyboard.press("Escape");
await dialog.waitFor({ state: "hidden", timeout: 5000 });
const shellInertAfterClose = await page.evaluate(() =>
  document.getElementById("page-shell")?.hasAttribute("inert")
);
const focusRestored = await page.evaluate(
  () => document.activeElement?.textContent?.trim() === "Start a Project"
);
record(
  "E2E-04",
  "DiscoveryModal Form Preview, Inert Isolation, Escape & Focus Restoration",
  shellInertWhileOpen && modalPreviewRecorded && !shellInertAfterClose && focusRestored
    ? "PASSED"
    : "FAILED",
  `inertOpen=${shellInertWhileOpen}, previewRecorded=${modalPreviewRecorded}, inertClosed=${shellInertAfterClose}, focusRestored=${focusRestored}`
);

// 5. All 6 Responsive Viewports (including 360px & 480px) + Full-Page Audits on Home
const viewports = [
  { name: "360-narrow", width: 360, height: 800, fullAlias: null },
  { name: "375-mobile", width: 375, height: 812, fullAlias: "audit-full-home-mobile.png" },
  { name: "480-wide-mobile", width: 480, height: 854, fullAlias: null },
  { name: "768-tablet", width: 768, height: 1024, fullAlias: "audit-full-home-tablet.png" },
  { name: "1024-laptop", width: 1024, height: 768, fullAlias: null },
  { name: "1280-desktop", width: 1280, height: 800, fullAlias: null },
  { name: "1440-large", width: 1440, height: 900, fullAlias: "audit-full-home-desktop.png" },
];
for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `home-${vp.name}.png`),
    fullPage: false,
  });
  if (vp.fullAlias) {
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, vp.fullAlias),
      fullPage: true,
    });
  }
  record(
    `E2E-05-${vp.width}`,
    `Home Responsive Layout (${vp.width}x${vp.height})`,
    !overflow ? "PASSED" : "FAILED",
    overflow ? "Horizontal overflow detected" : "No horizontal overflow"
  );
}

// 6. MobileNavDrawer open, Escape close & focus restore at 375x812
await page.setViewportSize({ width: 375, height: 812 });
const openMenuBtn = page.getByRole("button", { name: "Open menu" });
await openMenuBtn.click();
const drawerVisible = await page.locator("#mobile-nav-drawer").isVisible();
await page.keyboard.press("Escape");
const drawerHidden = !(await page.locator("#mobile-nav-drawer").isVisible());
const mobileFocusRestored = await page.evaluate(
  () => document.activeElement?.getAttribute("aria-label") === "Open menu"
);
record(
  "E2E-06",
  "MobileNavDrawer Open, Escape Close & Focus Restoration (375px)",
  drawerVisible && drawerHidden && mobileFocusRestored ? "PASSED" : "FAILED",
  `drawerVisible=${drawerVisible}, drawerHidden=${drawerHidden}, focusRestored=${mobileFocusRestored}`
);

// 7. Complete Route Coverage (All 9 Inner Routes + 4 Service Detail Pages) across 1280px, 768px & 375px
const routes = [
  "/about",
  "/services",
  "/services/custom-software-engineering",
  "/services/ai-systems-automation",
  "/services/product-design-ux",
  "/services/cloud-platform-architecture",
  "/approach",
  "/projects",
  "/technology",
  "/contact",
];
let routeFailures = [];
for (const r of routes) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE_URL}${r}`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
    { timeout: 10000 }
  );
  await page.waitForTimeout(150);
  const desktopOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  if (desktopOverflow) routeFailures.push(`${r}(1280)`);
  const slug = r.replace(/\//g, "-").replace(/^-/, "");
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `audit-full-${slug}-desktop.png`),
    fullPage: true,
  });

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(150);
  const tabletOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  if (tabletOverflow) routeFailures.push(`${r}(768)`);

  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(150);
  const mobileOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth
  );
  if (mobileOverflow) routeFailures.push(`${r}(375)`);
  if ([
    "services",
    "services-ai-systems-automation",
    "projects",
    "about",
    "approach",
    "technology",
    "contact",
  ].includes(slug)) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(100);
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `audit-full-${slug}-mobile.png`),
      fullPage: true,
    });
  }
}
record(
  "E2E-07-routes",
  "All 10 Inner Routes Render Cleanly Without Overflow (Desktop, Tablet, Mobile)",
  routeFailures.length === 0 ? "PASSED" : "FAILED",
  routeFailures.length === 0
    ? `Verified ${routes.length} inner routes at 1280px, 768px & 375px`
    : `Overflow on: ${routeFailures.join(", ")}`
);

// 8. Contact Page Inline Validation, Local Preview & Reset Journey
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(`${BASE_URL}/contact`, { waitUntil: "domcontentloaded" });
await page.getByRole("button", { name: "Preview project brief" }).click();
const inlineErrorsVisible =
  (await page.locator("#name-error").isVisible()) &&
  (await page.locator("#email-error").isVisible()) &&
  (await page.locator("#message-error").isVisible());
await page.locator("#name").fill("Alex Morgan");
await page.locator("#email").fill("alex@company.com");
await page.locator("#message").fill("Scoping a customer portal.");
await page.getByRole("button", { name: "Preview project brief" }).click();
const contactRecorded = await page.getByText("Local preview recorded").isVisible();
await page.getByRole("button", { name: "Reset preview" }).click();
const contactReset = await page.locator("#name").isVisible();
record(
  "E2E-08",
  "Contact Form Inline Validation, Local Preview & Reset Journey",
  inlineErrorsVisible && contactRecorded && contactReset ? "PASSED" : "FAILED",
  `inlineErrors=${inlineErrorsVisible}, contactRecorded=${contactRecorded}, contactReset=${contactReset}`
);

// 9. BlueprintExplorer Keyboard Tab Switching (/projects) & Service CTA Grammar (/services/ai-systems-automation)
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(`${BASE_URL}/projects`, { waitUntil: "domcontentloaded" });
const firstTab = page.getByRole("tab", { name: /Internal Product R&D/i });
await firstTab.focus();
await page.keyboard.press("ArrowRight");
const saasVisible = await page.getByText("PostgreSQL row-level tenant isolation").isVisible();
await page.getByRole("tab", { name: /Deterministic AI Document Pipeline/i }).click();
const aiPipeVisible = await page.getByText("Strict JSON-schema validation").isVisible();
await page.goto(`${BASE_URL}/services/ai-systems-automation`, { waitUntil: "domcontentloaded" });
const grammarOk = await page.getByRole("link", { name: "Scope an AI & Automation project" }).isVisible();
record(
  "E2E-10",
  "BlueprintExplorer Keyboard Tabs & Service Detail Copy/Grammar",
  saasVisible && aiPipeVisible && grammarOk ? "PASSED" : "FAILED",
  `saasVisible=${saasVisible}, aiPipeVisible=${aiPipeVisible}, grammarOk=${grammarOk}`
);

// 10. Console & network errors
record(
  "E2E-09",
  "Zero Console Errors & Network Failures",
  consoleErrors.length === 0 && networkFailures.length === 0
    ? "PASSED"
    : "FAILED",
  `consoleErrors=${consoleErrors.length}, networkFailures=${networkFailures.length}`
);

await browser.close();

const failed = results.filter((r) => r.status === "FAILED");
if (failed.length > 0) process.exit(1);
