# DualTech Labs — Evidence-Based Quality Audit & Scorecard

**Branch:** `feature/new-brand-website`  
**Audit Date:** 2026-12-13  
**Audit Standard:** Honest, evidence-backed evaluation against world-class studio benchmarks (Vention, Globant, Work & Co, Locomotive, Active Theory, Atomic Object). Technical correctness alone does not earn high creative scores.

---

## 1. Improvements & Fixes Completed in Cycle 3

1. **Rebuilt `/services/[slug]` Experience (Previously Weakest at `6.9/10`)**
   - *What was weak:* All 4 service-detail pages shared a sparse, generic two-card layout (`What we deliver` + `Ideal for`) with no problem framing or methodology, plus `"Scope a AI & Automation project"` grammar error.
   - *What changed:* Enriched `src/data/services.ts` and rebuilt `src/app/services/[slug]/page.tsx` with alternating discipline-specific header themes (`light` for Software Engineering & Product Design, `obsidian` for AI & Automation & Cloud Architecture), a `"Why this matters"` problem/impact spread, a 3-step `01`–`03` execution methodology, structured deliverables & typical engagement spread, cross-discipline navigation, and fixed grammar (`"Scope an AI & Automation project"` and `"How we approach AI & automation"`).
   - *Evidence:* Visually inspected all 4 rendered pages in `docs/screenshots/audit-full-services-*-desktop.png` and verified `"Scope an AI & Automation project"` via `E2E-10`.
2. **Fixed Desktop Hero Left-World Sculpture (`InteractiveHero.tsx`)**
   - *What was weak:* `-scale-x-100` flipped the interlocking basalt/terracotta monolith in `/images/hero-editorial.jpg` directly underneath the left white reading gradient, washing it out.
   - *What changed:* Removed `-scale-x-100`, centered the crop (`object-center opacity-80`), and tightened the left reading mask (`from-white via-white/95 via-40% to-transparent`) so the monolith sits cleanly beside the center divider.
   - *Evidence:* Visually verified in `docs/screenshots/audit-full-home-desktop.png` (`window.scrollTo(0, 0)` also fixed the sticky-navbar capture artifact).
3. **Deepened `/projects` Honestly (`BlueprintExplorer.tsx`)**
   - *What was weak:* Three static equal-height cards felt flat.
   - *What changed:* Replaced with an interactive `BlueprintExplorer` (horizontal snap-scroll selector tabs + architectural plate showing `BlueprintVisual`, problem context, key architectural decisions, and honest release/illustrative disclosures—zero fabricated clients or metrics).
   - *Evidence:* Visually inspected in `docs/screenshots/audit-full-projects-desktop.png` and verified interactive switching via `E2E-10`.
4. **Remote CI Workflow Configured (`.github/workflows/ci.yml`)**
   - Added GitHub Actions workflow running `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` on `push` and `pull_request`.

---

## 2. Complete Route Inventory (12 Routes)

| Route | Type | Primary Purpose | E2E Verified | Visually Inspected |
|---|---|---|---|---|
| `/` | Static | Split-curtain hero, 50/50 Two Mandates, capabilities, interactive cadence, operating model, CTA | Yes (`E2E-00`..`E2E-05`) | Yes (`audit-full-home-desktop.png`) |
| `/services` | Static | Split editorial cover + 4 discipline cards | Yes (`E2E-07`) | Yes (`audit-full-services-desktop.png`) |
| `/services/custom-software-engineering` | SSG | Light header, domain problem framing, 3-step approach, deliverables | Yes (`E2E-07`) | Yes (`audit-full-services-custom-software-engineering-desktop.png`) |
| `/services/ai-systems-automation` | SSG | Obsidian header, RAG/eval problem framing, 3-step approach, deliverables | Yes (`E2E-07`, `E2E-10`) | Yes (`audit-full-services-ai-systems-automation-desktop.png`) |
| `/services/product-design-ux` | SSG | Light header, UX/system problem framing, 3-step approach, deliverables | Yes (`E2E-07`) | Yes (`audit-full-services-product-design-ux-desktop.png`) |
| `/services/cloud-platform-architecture` | SSG | Obsidian header, infra/cost problem framing, 3-step approach, deliverables | Yes (`E2E-07`) | Yes (`audit-full-services-cloud-platform-architecture-desktop.png`) |
| `/about` | Static | Studio positioning, elastic team diagram, `01`–`04` Swiss-editorial principles | Yes (`E2E-07`) | Yes (`audit-full-about-desktop.png`) |
| `/approach` | Static | Obsidian editorial cover + 4-phase delivery cadence | Yes (`E2E-07`) | Yes (`audit-full-approach-desktop.png`) |
| `/projects` | Static | Cinematic cover + interactive `BlueprintExplorer` | Yes (`E2E-07`, `E2E-10`) | Yes (`audit-full-projects-desktop.png`) |
| `/technology` | Static | Architectural grid header + 4 specification rows (zero pill overload) | Yes (`E2E-07`) | Yes (`audit-full-technology-desktop.png`) |
| `/contact` | Client | Direct-leadership brief form (local preview mode) | Yes (`E2E-07`, `E2E-08`) | Yes (`audit-full-contact-desktop.png`) |
| `/icon.svg` | Static | Candidate A Offset Signal Plane favicon | Built (`200`) | Checked in build output |

---

## 3. Corrected 12-Dimension Page Scorecards

*Every dimension is scored honestly based on rendered screenshots and verified behavior.*

| Dimension | `/` Home | `/services` | `/services/[slug]` | `/about` | `/approach` | `/projects` | `/technology` | `/contact` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1. First impression | 8.0 | 7.5 | 7.5 | 7.5 | 8.0 | 7.5 | 7.0 | 7.5 |
| 2. Creative direction | 8.0 | 7.5 | 7.5 | 7.5 | 8.0 | 7.5 | 7.5 | 7.0 |
| 3. Visual composition | 8.0 | 7.5 | 7.5 | 7.5 | 8.0 | 7.5 | 7.5 | 7.5 |
| 4. Typography | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 5. Content quality | 7.5 | 7.5 | 8.0 | 7.5 | 7.5 | 8.0 | 8.0 | 7.5 |
| 6. Spacing and rhythm | 8.0 | 7.5 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 7.5 |
| 7. Section flow | 8.0 | 7.0 | 8.0 | 7.5 | 8.0 | 7.5 | 7.5 | 7.5 |
| 8. Component quality | 7.5 | 7.5 | 7.5 | 7.5 | 7.5 | 8.0 | 7.5 | 7.5 |
| 9. Visual originality | 7.5 | 7.0 | 7.5 | 7.0 | 8.0 | 7.5 | 7.0 | 6.5 |
| 10. UX and usability | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 11. Responsive execution | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 |
| 12. **Overall page quality** | **7.9/10** | **7.4/10** | **7.7/10** | **7.6/10** | **7.9/10** | **7.7/10** | **7.6/10** | **7.4/10** |

### Remaining Weaknesses by Page
- **`/services` (7.4/10):** The 4 cards share uniform internal structure (`SVG -> title -> summary -> typicalEngagement -> 3 deliverables -> link`); intentionally concise as an overview hub, though visual differentiation between cards could go further.
- **`/contact` (7.6/10):** Now has custom accessible inline validation (`#name-error`, `#email-error`, `#message-error`), though still local-preview only until wired to a live email/CRM endpoint.
- **`/technology` (7.6/10):** Clean and readable specification rows, though lacks interactive filtering or architectural trade-off case examples.

---

## 4. Complete Component & Element Inventory

| Component / Element | Visual | Consistency | Usability | Responsive | Accessibility | Functional | Key Observation |
|---|---:|---:|---:|---:|---:|---:|---|
| `Navbar` | 8.0 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Clean `lg:` breakpoint, active terracotta state, `Escape` + focus restore on mobile drawer |
| `InteractiveHero` | 8.0 | 8.0 | 8.0 | 8.0 | 8.0 | 8.5 | Both CTAs verified clickable (`E2E-00`); left monolith now visible beside divider |
| `Logo` (Candidate A + Wordmark) | 8.5 | 9.0 | 9.0 | 9.0 | 8.5 | 9.0 | Crisp `48×48` geometry; matches `icon.svg` favicon |
| `PageVisuals` (6 SVG families) | 7.5 | 8.5 | 8.0 | 8.5 | 8.5 | 9.0 | Clean centered labels; `aria-hidden="true"` |
| `BlueprintExplorer` | 8.0 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Tabbed architectural plates verified via `E2E-10` |
| `ProblemToProduct` | 7.5 | 8.5 | 8.5 | 8.5 | 8.0 | 9.0 | Interactive tabs, stages & AI layer verified (`E2E-03`) |
| `DiscoveryModal` | 8.0 | 8.5 | 8.5 | 8.5 | 9.0 | 8.0 | Portaled outside `#page-shell`; `inert`, `Escape`, focus restore & form preview verified (`E2E-04`); local-only backend |
| `ContactPage` Form | 7.5 | 8.5 | 8.0 | 8.5 | 8.0 | 8.0 | Preview + reset verified (`E2E-08`); local-only backend |
| `Footer` | 8.0 | 9.0 | 8.5 | 8.5 | 8.5 | 9.0 | Unified `zinc-*` tokens on `#141518`, unique links |
| `.card-elevated` & Buttons | 7.5 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Tactile hover lift; horizontal snap-scroll on mobile without page overflow |
| `Reveal` | 7.5 | 8.5 | 8.5 | 8.5 | 8.5 | 9.0 | Uses subtle `y` transform only; respects reduced motion |

---

## 5. CI, E2E, Staging & Accessibility Verification (Strictly Factual)

### CI
- **Remote CI Verified:** `.github/workflows/ci.yml` (`npm ci`, `npm run lint`, `npm run build`, `npx tsc --noEmit`) — **PASSED** on `ubuntu-latest` for commit `68f7d7f` (Run `49144858563`, after catching and fixing a Linux case-sensitivity issue for `Footer.tsx` & `Navbar.tsx` that failed Run `49144421792`).
- **Local Verification Results (Windows PowerShell 5.1, Node `v24.20.0`):**
  - `npm run lint`: **PASSED** (`0` warnings, `0` errors).
  - `npx tsc --noEmit`: **PASSED** (`0` errors).
  - `$env:NEXT_DIST_DIR='.next-qa'; npm run build` (`Next.js 14.2.35`): **PASSED** (15 static/SSG routes + `/icon.svg`).

### E2E (`qa-verify.mjs` against Local Production Server `127.0.0.1:3005`)
- `E2E-00` **PASSED**: Desktop Hero `"Explore services"` → `/services` and `"Start a conversation"` → `/contact` real click navigation.
- `E2E-01` **PASSED**: Palette verified (`#FFFFFF` body, `#18181B` H1, `#B83A1E` CTA).
- `E2E-02` **PASSED**: Self-hosted `@fontsource` `Newsreader` & `Inter` verified loaded.
- `E2E-03` **PASSED**: `ProblemToProduct` tab switch, stage switch, and `Conceptual AI layer` toggle verified.
- `E2E-04` **PASSED**: `DiscoveryModal` portaled outside `#page-shell`, background `inert` while open, form fill + preview submission, `Escape` close, `inert` cleared, focus restored.
- `E2E-05` **PASSED**: Home zero horizontal overflow at `360×800`, `375×812`, `480×854`, `768×1024`, `1024×768`, `1280×800`, `1440×900`.
- `E2E-06` **PASSED**: `MobileNavDrawer` at `375×812` opens, closes on `Escape`, and restores focus to `"Open menu"`.
- `E2E-07` **PASSED**: All 10 inner routes rendered at `1280×800`, `768×1024`, and `375×812` with `0` horizontal overflow + mobile full-page screenshots captured and visually inspected.
- `E2E-08` **PASSED**: `/contact` inline validation (`#name-error`, `#email-error`, `#message-error`), valid preview submission, and reset verified.
- `E2E-10` **PASSED**: `BlueprintExplorer` keyboard `ArrowRight` tab switching on `/projects` + `"Scope an AI & Automation project"` grammar on `/services/ai-systems-automation`.
- `E2E-09` **PASSED**: `0` console errors and `0` HTTP `>= 400` network failures.

### Staging
- **Status:** **No live staging deployment exists yet.** All runtime verification ran against a local production build (`127.0.0.1:3005`).

### Accessibility (Automated vs Manual)
- **Automated Verified:** Modal `role="dialog"`, `aria-modal="true"`, `#page-shell` `inert` isolation, `Escape` handling, focus restoration, semantic landmarks, and focus-visible rings.
- **Not Yet Tested (Manual):** Full keyboard-only Tab-order sweep across every page and live screen-reader testing (NVDA / VoiceOver).

---

## 6. Production-Readiness Blockers & Prioritized Next Actions

1. **Wire `/contact` and `DiscoveryModal` to a live email/CRM endpoint** (inline validation on `DiscoveryModal` can also be upgraded to match `/contact`).
2. **Push branch and verify remote GitHub Actions CI run** + deploy a real **Staging URL** (e.g., Vercel preview).
3. **Perform manual keyboard-only & screen-reader (NVDA/VoiceOver) testing** across all 11 pages.
4. **Populate `/projects` and product listings** only when real proprietary ventures and verified client case studies are formally approved for release.
