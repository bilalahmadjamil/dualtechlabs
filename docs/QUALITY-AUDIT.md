# DualTech Labs — Evidence-Based Quality Audit & Scorecard

**Branch:** `feature/new-brand-website`  
**Audit Date:** 2026-12-13  
**Audit Standard:** Honest, evidence-backed evaluation against world-class studio benchmarks (Vention, Globant, Work & Co, Locomotive, Active Theory, Atomic Object). Technical correctness alone does not earn high creative scores.

---

## 1. Critical Bugs Found & Resolved in This Cycle

1. **Desktop Hero Left-Side CTA Unclickable (`InteractiveHero.tsx`)**
   - *Symptom:* Clicking `"Explore services"` on the desktop Hero (`lg+`) failed to navigate.
   - *Root Cause:* The Right World base layer had no `z-index`, while its inner full-width container had `relative z-10`. Meanwhile, the Left World `<motion.div style={{ clipPath }}>` created a stacking context at `z-index: auto` (`0`), so the Right World's invisible left half intercepted pointer events over `"Explore services"`.
   - *Fix:* Added `z-0` to the Base Layer, `z-10` to the clipped Left World `<motion.div>`, and `pointer-events-none` to decorative `<Image>` and gradient overlays. Verified via `E2E-00` real click-navigation (`Explore services` → `/services`, `Start a conversation` → `/contact`).
2. **`DiscoveryModal` Self-Inert Bug (`DiscoveryModal.tsx`)**
   - *Symptom:* Real E2E form typing (`#modal-name`) timed out because the input was `inert`.
   - *Root Cause:* `DiscoveryModal` was rendered inside `Navbar` inside `#page-shell`; setting `inert` on `#page-shell` made the modal itself `inert`.
   - *Fix:* Portaled `DiscoveryModal` into `document.body` via `createPortal` outside `#page-shell`. Verified via `E2E-04` (real form input + submit + `Escape` + focus restoration).
3. **Card-Box Monotony & Pill Overload (`/`, `/about`, `/technology`)**
   - *Fix:* Converted Home's Two Mandates into a 50/50 architectural spread aligned with the Hero split axis; converted `/about` principles into a Swiss-editorial numbered manifesto (`01`–`04`, zero card chrome on desktop); converted `/technology` from a 2×2 pill-heavy card grid into 4 editorial specification rows with concrete engineering rationales.
4. **Dead Files Removed**
   - Deleted unused `src/components/HeroSignalCanvas.tsx`, `src/components/PageCover.tsx`, and legacy `src/app/fonts/Geist*.woff`.

---

## 2. Complete Route Inventory (11 Routes)

| Route | Type | Primary Purpose | E2E Verified | Visually Inspected |
|---|---|---|---|---|
| `/` | Static | Flagship split-curtain hero, two mandates, capabilities, interactive cadence, operating model, CTA | Yes (`E2E-00`..`E2E-05`) | Yes (`audit-full-home-{desktop,tablet,mobile}.png`) |
| `/services` | Static | Split editorial cover + 4 elevated discipline cards | Yes (`E2E-07`) | Yes (`audit-full-services-desktop.png`) |
| `/services/custom-software-engineering` | SSG | Service detail: deliverables, ideal fit, core stack | Yes (`E2E-07`) | Yes (`audit-full-services-custom-software-engineering-desktop.png`) |
| `/services/ai-systems-automation` | SSG | Service detail: deliverables, ideal fit, core stack | Yes (`E2E-07`) | Yes (`audit-full-services-ai-systems-automation-desktop.png`) |
| `/services/product-design-ux` | SSG | Service detail: deliverables, ideal fit, core stack | Yes (`E2E-07`) | Yes (`audit-full-services-product-design-ux-desktop.png`) |
| `/services/cloud-platform-architecture` | SSG | Service detail: deliverables, ideal fit, core stack | Yes (`E2E-07`) | Yes (`audit-full-services-cloud-platform-architecture-desktop.png`) |
| `/about` | Static | Studio positioning, elastic team diagram, 4 numbered principles | Yes (`E2E-07`) | Yes (`audit-full-about-desktop.png`) |
| `/approach` | Static | Obsidian editorial cover + 4-phase delivery cadence | Yes (`E2E-07`) | Yes (`audit-full-approach-desktop.png`) |
| `/projects` | Static | Architectural blueprints & honest CMS-gated product notice | Yes (`E2E-07`) | Yes (`audit-full-projects-desktop.png`) |
| `/technology` | Static | Architectural grid header + 4 specification rows | Yes (`E2E-07`) | Yes (`audit-full-technology-desktop.png`) |
| `/contact` | Client | Direct-leadership brief form (local preview mode) | Yes (`E2E-07`, `E2E-08`) | Yes (`audit-full-contact-desktop.png`) |
| `/icon.svg` | Static | Candidate A Offset Signal Plane favicon | Built (`200`) | Checked in build output |

---

## 3. Corrected 12-Dimension Page Scorecards

*All 12 dimensions are explicitly listed and scored honestly against world-class agency benchmarks (not against earlier prototypes).*

| Dimension | `/` Home | `/services` | `/services/[slug]` | `/about` | `/approach` | `/projects` | `/technology` | `/contact` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. First impression | 7.5 | 7.5 | 6.5 | 7.5 | 8.0 | 7.0 | 7.0 | 7.5 |
| 2. Creative direction | 8.0 | 7.5 | 6.5 | 7.5 | 8.0 | 7.5 | 7.5 | 7.0 |
| 3. Visual composition | 7.5 | 7.5 | 6.5 | 7.5 | 8.0 | 7.0 | 7.5 | 7.5 |
| 4. Typography | 8.0 | 8.0 | 7.5 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 5. Content quality | 7.5 | 7.5 | 7.0 | 7.5 | 7.5 | 7.5 | 8.0 | 7.5 |
| 6. Spacing and rhythm | 7.5 | 7.5 | 7.5 | 8.0 | 8.0 | 7.5 | 8.0 | 7.5 |
| 7. Section flow | 7.5 | 7.0 | 6.5 | 7.5 | 8.0 | 7.0 | 7.5 | 7.5 |
| 8. Component quality | 7.5 | 7.5 | 7.0 | 7.5 | 7.5 | 7.0 | 7.5 | 7.5 |
| 9. Visual originality | 7.5 | 7.0 | 6.0 | 7.0 | 8.0 | 7.0 | 7.0 | 6.5 |
| 10. UX and usability | 8.0 | 8.0 | 7.5 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 11. Responsive execution | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 12. **Overall page quality** | **7.6/10** | **7.4/10** | **6.9/10** | **7.6/10** | **7.9/10** | **7.4/10** | **7.6/10** | **7.4/10** |

### Evidence, Strengths & Weaknesses Per Page
- **`/` Home (7.6/10):**
  - *Strengths:* Interactive split-curtain hero communicates the dual mandate immediately; 50/50 Two Mandates spread aligns with the hero axis; `#141518` Obsidian operating-model band creates strong contrast rhythm.
  - *Weaknesses:* Left hero photo (`/images/hero-editorial.jpg`) is still relatively subtle under the white gradient mask; `"What we build"` still relies on 4 uniform cards; `audit-full-home-desktop.png` shows the sticky navbar overlapping mid-page during Playwright's scrolled full-page capture.
  - *Next opportunity:* Add interactive hover/focus preview or real interactive artifact inside `"What we build"` rather than 4 static links.
- **`/services` (7.4/10):**
  - *Strengths:* Split cover with `/images/cover-services.jpg` + jump links + 4 distinct `ServiceVisual` diagrams.
  - *Weaknesses:* All 4 cards share identical internal structure (`SVG -> title -> summary -> outcome -> 4 checks -> link`), making the lower half feel uniform.
- **`/services/[slug]` (6.9/10):**
  - *Strengths:* Clean split header with matching `ServiceVisual` and legible deliverables/fit breakdown.
  - *Weaknesses:* Weakest pages visually—the two bottom cards (`What we deliver` and `Ideal for`) are sparse and templated across all 4 slugs; minor grammar slip `"Scope a AI & Automation project"` (`a` vs `an`).
- **`/about` (7.6/10):**
  - *Strengths:* Asymmetric `/images/studio-craft.jpg` cover, clear `AboutElasticTeamVisual`, and clean Swiss-editorial `01`–`04` manifesto with zero card chrome.
  - *Weaknesses:* Could benefit from concrete leadership/engagement workflow details without inventing headcount.
- **`/approach` (7.9/10):**
  - *Strengths:* Strongest visual contrast on the site—deep `#141518` Obsidian header with `ApproachCadenceVisual` transitioning into a 4-column sequenced cadence on white.
  - *Weaknesses:* Phase cards still have relatively uniform text density.
- **`/projects` (7.4/10):**
  - *Strengths:* Honest CMS-gated disclosure with zero fabricated logos/testimonials; wide architectural banner.
  - *Weaknesses:* 3 equal-height cards feel slightly static until real published products/case studies are available.
- **`/technology` (7.6/10):**
  - *Strengths:* Replacing the 2×2 pill grid with editorial specification rows and engineering rationales substantially improved readability and maturity.
  - *Weaknesses:* No live interactive filtering or architectural trade-off examples yet.
- **`/contact` (7.4/10):**
  - *Strengths:* Immediate 2-column studio layout; honest local-preview disclosure.
  - *Weaknesses:* Form is still a local-only preview until wired to an email/CRM backend; no inline field-level error message styling beyond native HTML5 validation.

---

## 4. Complete Component & Element Inventory

| Component / Element | Visual | Consistency | Usability | Responsive | Accessibility | Functional | Key Observation |
|---|---:|---:|---:|---:|---:|---:|---|
| `Navbar` | 8.0 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Clean `lg:` breakpoint, active terracotta state, `Escape` + focus restore on mobile drawer |
| `InteractiveHero` | 7.5 | 8.0 | 8.0 | 8.0 | 8.0 | 8.5 | Stacking-context click bug fixed (`E2E-00` passes); mobile stacks cleanly; left photo remains subtle |
| `Logo` (Candidate A + Wordmark) | 8.5 | 9.0 | 9.0 | 9.0 | 8.5 | 9.0 | Crisp `48×48` geometry; matches `icon.svg` favicon |
| `PageVisuals` (6 SVG families) | 7.5 | 8.5 | 8.0 | 8.5 | 8.5 | 9.0 | All SVG text overflows fixed; `aria-hidden="true"` used cleanly |
| `ProblemToProduct` | 7.5 | 8.5 | 8.5 | 8.5 | 8.0 | 9.0 | Interactive tabs, stages & AI layer verified (`E2E-03`) |
| `DiscoveryModal` | 8.0 | 8.5 | 8.5 | 8.5 | 9.0 | 8.0 | Portaled outside `#page-shell`; `inert`, `Escape`, focus restore & form preview verified (`E2E-04`); local-only backend |
| `ContactPage` Form | 7.5 | 8.5 | 8.0 | 8.5 | 8.0 | 8.0 | Preview + reset verified (`E2E-08`); relies on browser-native validation tooltips; local-only backend |
| `Footer` | 8.0 | 9.0 | 8.5 | 8.5 | 8.5 | 9.0 | Unified `zinc-*` tokens on `#141518`, unique links, clean mobile stacking |
| `.card-elevated` & Buttons | 7.5 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Tactile hover lift; horizontal snap-scroll on mobile without page overflow |
| `Reveal` | 7.5 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Uses subtle `y` transform only (no `opacity: 0` trap); respects reduced motion |

---

## 5. CI, E2E, Staging & Accessibility Verification (Strictly Factual)

### CI (Local Build Pipeline Only — No Remote CI Configured Yet)
- **Remote CI Status:** **Not configured** (`.github/` directory does not exist yet).
- **Local Production Build:** `$env:NEXT_DIST_DIR='.next-qa'; npm run build` (`Next.js 14.2.35`, Node `v24.20.0`, Windows PowerShell 5.1)
- **Result:** Exited `0`. Compiled all 15 static/SSG routes + `/icon.svg`, TypeScript typecheck passed, ESLint passed with `0` warnings/errors.

### E2E (`qa-verify.mjs` against Local Production Server `127.0.0.1:3005`)
- `E2E-00` **PASSED**: Desktop Hero `"Explore services"` → `/services` and `"Start a conversation"` → `/contact` real click navigation.
- `E2E-01` **PASSED**: Palette verified (`#FFFFFF` body, `#18181B` H1, `#B83A1E` CTA).
- `E2E-02` **PASSED**: Self-hosted `@fontsource` `Newsreader` & `Inter` verified loaded.
- `E2E-03` **PASSED**: `ProblemToProduct` tab switch (`Own products`), stage switch (`Iterate`), and `Conceptual AI layer` toggle verified.
- `E2E-04` **PASSED**: `DiscoveryModal` portaled outside `#page-shell`, background `inert` while open, form fill + `"Preview submission"` → `"Local preview recorded"`, `Escape` close, `inert` cleared, focus restored to `"Start a Project"`.
- `E2E-05` **PASSED**: Home zero horizontal overflow at `375×812`, `768×1024`, `1024×768`, `1280×800`, `1440×900`.
- `E2E-06` **PASSED**: `MobileNavDrawer` at `375×812` opens, closes on `Escape`, and restores focus to `"Open menu"`.
- `E2E-07` **PASSED**: All 10 inner routes (`/about`, `/services`, all 4 `/services/[slug]` pages, `/approach`, `/projects`, `/technology`, `/contact`) rendered at `1280×800`, `768×1024`, and `375×812` with `0` horizontal overflow.
- `E2E-08` **PASSED**: `/contact` form fill, `"Preview project brief"`, and `"Reset preview"` verified.
- `E2E-09` **PASSED**: `0` console errors and `0` HTTP `>= 400` network failures across the entire run.

### Staging
- **Status:** **No live staging deployment exists yet.** All runtime verification ran against a local production build (`next start -p 3005 -H 127.0.0.1`).

### Accessibility (Automated vs Manual)
- **Automated Verified:** Modal `role="dialog"`, `aria-modal="true"`, `#page-shell` `inert` isolation, `Escape` key handling, focus restoration on both `DiscoveryModal` and `MobileNavDrawer`, semantic landmarks, and focus-visible rings.
- **Not Yet Tested (Manual):** Full keyboard-only Tab-order sweep across every page and live screen-reader testing (NVDA / VoiceOver).

---

## 6. Production-Readiness Blockers & Prioritized Next Actions

1. **Wire `/contact` and `DiscoveryModal` to a real backend** (Resend, Postmark, or CRM webhook) and add custom inline validation states.
2. **Enrich `/services/[slug]` pages** (currently lowest-scoring at `6.9/10`) with architectural trade-off sections, engagement scope timelines, and fix `"Scope a AI"` → `"Scope an AI"`.
3. **Add GitHub Actions CI workflow** running `npm run lint`, `npx tsc --noEmit`, `npm run build`, and Playwright E2E on PRs.
4. **Deploy to a real Staging URL** (e.g., Vercel preview) and perform manual NVDA/VoiceOver + keyboard-only accessibility testing.
5. **Populate `/projects` and product listings** only when real ventures and verified client case studies are approved for public release.
