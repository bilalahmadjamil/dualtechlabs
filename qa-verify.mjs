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

// 3. ProblemToProduct interactive journey (tabs, stages, Conceptual AI layer removed)
await page.getByRole("tab", { name: "Own products" }).click();
const ownTabVisible = await page.getByText("Venture Thesis and Economic Model").isVisible();
await page.getByRole("button", { name: "Iterate" }).click();
const stageUpdated = await page.getByText("Verified Partner Releases").isVisible();
const aiToggleRemoved = (await page.getByText(/Conceptual AI layer/i).count()) === 0;
await page.getByRole("tab", { name: "Client projects" }).click();
record(
  "E2E-03",
  "ProblemToProduct Interactive Cadence (Tabs, Stages & AI Toggle Removed)",
  ownTabVisible && stageUpdated && aiToggleRemoved ? "PASSED" : "FAILED",
  `ownTab=${ownTabVisible}, stageUpdated=${stageUpdated}, aiToggleRemoved=${aiToggleRemoved}`
);

// 4. DiscoveryModal accessibility + Web3Forms payload + Escape + focus restore
let modalPayload = null;
await page.route("https://api.web3forms.com/submit", async (route) => {
  const req = route.request();
  modalPayload = JSON.parse(req.postData() || "{}");
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ success: true, message: "Mocked success" }),
  });
});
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
await dialog.getByRole("button", { name: "Send inquiry" }).click();
await dialog.getByText("Inquiry received").waitFor({ state: "visible", timeout: 5000 });
const modalKeyOk =
  modalPayload?.access_key === "ec449fc2-34ea-4ec3-8f1a-dcaf558e405a" &&
  String(modalPayload?.subject || "").includes("Discovery Inquiry");
await page.keyboard.press("Escape");
await dialog.waitFor({ state: "hidden", timeout: 5000 });
await page.unroute("https://api.web3forms.com/submit");
const shellInertAfterClose = await page.evaluate(() =>
  document.getElementById("page-shell")?.hasAttribute("inert")
);
const focusRestored = await page.evaluate(
  () => document.activeElement?.textContent?.trim() === "Start a Project"
);
record(
  "E2E-04",
  "DiscoveryModal Web3Forms Integration, Inert Isolation, Escape & Focus Restoration",
  shellInertWhileOpen && modalKeyOk && !shellInertAfterClose && focusRestored
    ? "PASSED"
    : "FAILED",
  `inertOpen=${shellInertWhileOpen}, modalKeyOk=${modalKeyOk}, inertClosed=${shellInertAfterClose}, focusRestored=${focusRestored}`
);

// 5. All 8 Responsive Viewports (including 360px, 390px & 480px) + Full-Page Audits on Home
const viewports = [
  { name: "360-narrow", width: 360, height: 800, fullAlias: null },
  { name: "375-mobile", width: 375, height: 812, fullAlias: "audit-full-home-mobile.png" },
  { name: "390-mobile", width: 390, height: 844, fullAlias: null },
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
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.setAttribute("loading", "eager");
    });
    await document.fonts.ready;
  });
  await page.waitForTimeout(400);
  const brokenImgs = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src") || img.src)
  );
  if (brokenImgs.length > 0) {
    console.log(`[WARN] Incomplete images on ${r}:`, brokenImgs);
  }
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

// 8. Contact Page Inline Validation, Web3Forms Integration & Reset Journey
let contactPayload = null;
await page.route("https://api.web3forms.com/submit", async (route) => {
  const req = route.request();
  contactPayload = JSON.parse(req.postData() || "{}");
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ success: true, message: "Mocked success" }),
  });
});
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(`${BASE_URL}/contact`, { waitUntil: "domcontentloaded" });
await page.getByRole("button", { name: "Send project brief" }).click();
const inlineErrorsVisible =
  (await page.locator("#name-error").isVisible()) &&
  (await page.locator("#email-error").isVisible()) &&
  (await page.locator("#message-error").isVisible());
await page.locator("#name").fill("Alex Morgan");
await page.locator("#email").fill("alex@company.com");
await page.locator("#message").fill("Scoping a customer portal.");
await page.getByRole("button", { name: "Send project brief" }).click();
await page.getByText("Project brief received").waitFor({ state: "visible", timeout: 5000 });
const contactKeyOk =
  contactPayload?.access_key === "e29ddc96-1178-4b1f-9e3f-72e81f112b58" &&
  String(contactPayload?.subject || "").includes("Project Brief");
await page.unroute("https://api.web3forms.com/submit");
await page.getByRole("button", { name: "Send another brief" }).click();
const contactReset = await page.locator("#name").isVisible();
record(
  "E2E-08",
  "Contact Form Inline Validation, Web3Forms Integration & Reset Journey",
  inlineErrorsVisible && contactKeyOk && contactReset ? "PASSED" : "FAILED",
  `inlineErrors=${inlineErrorsVisible}, contactKeyOk=${contactKeyOk}, contactReset=${contactReset}`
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

// 11. SEO Endpoints, JSON-LD & Floating WhatsApp Button
const sitemapRes = await page.request.get(`${BASE_URL}/sitemap.xml`);
const sitemapText = await sitemapRes.text();
const sitemapOk =
  sitemapRes.status() === 200 &&
  sitemapText.includes("/services/custom-software-engineering") &&
  sitemapText.includes("/contact");
const robotsRes = await page.request.get(`${BASE_URL}/robots.txt`);
const robotsText = await robotsRes.text();
const robotsOk = robotsRes.status() === 200 && robotsText.includes("sitemap.xml");
const googleRes = await page.request.get(`${BASE_URL}/google2d02207ffa60465a.html`);
const googleOk = googleRes.status() === 200;

await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
const seoCheck = await page.evaluate(() => {
  const ldScript = document.querySelector('script[type="application/ld+json"]');
  let jsonLdOk = false;
  try {
    const parsed = JSON.parse(ldScript?.textContent || "{}");
    jsonLdOk = Array.isArray(parsed["@graph"]) && parsed["@graph"].length >= 3;
  } catch {
    jsonLdOk = false;
  }
  const waLink = document.querySelector('a[aria-label="Chat with DualTech Labs on WhatsApp"]');
  const waHref = waLink?.getAttribute("href") || "";
  const waRel = waLink?.getAttribute("rel") || "";
  return {
    jsonLdOk,
    waOk:
      waHref.startsWith("https://wa.me/923204749700?text=") &&
      waRel.includes("noopener") &&
      waRel.includes("noreferrer"),
  };
});
record(
  "E2E-11",
  "SEO (sitemap.xml, robots.txt, Google verification, JSON-LD) & Floating WhatsApp Button",
  sitemapOk && robotsOk && googleOk && seoCheck.jsonLdOk && seoCheck.waOk
    ? "PASSED"
    : "FAILED",
  `sitemap=${sitemapOk}, robots=${robotsOk}, google=${googleOk}, jsonLd=${seoCheck.jsonLdOk}, wa=${seoCheck.waOk}`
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
