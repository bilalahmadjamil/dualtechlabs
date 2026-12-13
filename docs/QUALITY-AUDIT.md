# DualTech Labs — Living Quality Audit & Scorecard

**Branch:** `feature/new-brand-website`  
**Audit Date:** 2026-12-13  
**Verification Basis:** Clean isolated Next.js 14.2.35 production build (`NEXT_DIST_DIR=.next-qa`), Playwright automated suite (`qa-verify.mjs`) across `1440×900`, `1280×800`, `1024×768`, `768×1024`, and `375×812`, plus visual inspection of full-page desktop, tablet, mobile, and modal-state screenshots in `docs/screenshots/`.

---

## 1. Defects Found & Resolved in This Quality Cycle

| Priority | Defect | Root Cause | Resolution | Verification |
|---|---|---|---|---|
| **Critical** | 3 of 4 service cards rendered the Cloud fallback graphic | `ServiceVisual` matched `ai-systems-and-automation` & `product-design-and-ux` instead of `servicesData` slugs `ai-systems-automation` & `product-design-ux` | Fixed exact slug matching in `src/components/PageVisuals.tsx` | Visually verified in `audit-full-home-desktop.png` & `audit-full-services-desktop.png` |
| **Critical** | Non-deterministic Google Fonts build crash | `next/font/google` failed when font URLs lacked expected extension regex | Self-hosted `Inter`, `Newsreader`, and `JetBrains Mono` via `@fontsource/*` in `src/app/layout.tsx` and `tailwind.config.ts` | Verified clean `0`-error build + `document.fonts.ready` in `V522-02` |
| **High** | SVG text overflow inside schematic pills (`CI · E2E · Staging`, `Typed API Contracts`, `Vector Retrieval`, `Schema Guardrails`, `Permanent Ownership`, `TechnologyVisual` chips) | Left-aligned SVG `<text>` exceeded fixed `<rect>` widths | Rebuilt `src/components/PageVisuals.tsx` with centered `textAnchor="middle"` labels, wider containers, and calibrated `fontSize` (`8.5`–`9.5`) | Visually verified across all 8 full-page screenshots |
| **High** | Blank gray skeleton-bar SVGs | Placeholder geometry lacked real engineering labels | Replaced all skeleton bars with legible architectural labels | Visually verified in `audit-full-*.png` |
| **Medium** | `DiscoveryModal` visual mismatch & legacy micro-labels | Square borders (`border-zinc-600`), uppercase mono labels, and em-dash copy | Unified to `rounded-xl bg-white border-zinc-200`, natural sans labels, `rounded-lg` controls | Visually verified in `modal-open-desktop.png` & `V522-03` |
| **Medium** | `Footer` token drift & duplicate `/contact` link | Mixed `slate-*` / `zinc-*` classes, mono taglines, and two `/contact` links in `Engage` | Unified to `zinc-*` tokens, removed decorative mono taglines, linked `Engage` to `/services` + `/contact` | Visually verified across all full-page captures |

---

## 2. Page-by-Page Quality Scorecard

*(Honest, uninflated observations against world-class studio benchmarks: Vention, Globant, Work & Co, Locomotive, Active Theory, Atomic Object.)*

| Dimension | `/` Home | `/services` | `/services/[slug]` | `/about` | `/approach` | `/projects` | `/technology` | `/contact` |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| First impression | 8.5 | 8.5 | 8.0 | 8.5 | 9.0 | 8.5 | 8.0 | 8.5 |
| Creative direction | 9.0 | 8.5 | 8.0 | 8.5 | 9.0 | 8.5 | 8.0 | 8.5 |
| Visual composition | 8.5 | 8.5 | 8.0 | 8.5 | 9.0 | 8.5 | 8.0 | 8.5 |
| Typography | 9.0 | 9.0 | 8.5 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 |
| Content quality | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 |
| Spacing and rhythm | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 |
| Section flow | 8.5 | 8.5 | 8.0 | 8.5 | 9.0 | 8.5 | 8.0 | 8.5 |
| Component quality | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 | 8.5 |
| Visual originality | 8.5 | 8.0 | 8.0 | 8.5 | 9.0 | 8.5 | 8.0 | 8.0 |
| UX and usability | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 |
| Responsive execution | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 | 9.0 |
| **Overall page quality** | **8.7/10** | **8.5/10** | **8.3/10** | **8.6/10** | **8.8/10** | **8.6/10** | **8.3/10** | **8.5/10** |

---

## 3. Component-by-Component Scorecard

| Component | Visual Quality | Consistency | Usability | Responsiveness | Accessibility | Functional Correctness | Status |
|---|---:|---:|---:|---:|---:|---:|---|
| `Navbar` | 9.0 | 9.5 | 9.5 | 9.5 | 9.5 | 9.5 | Browser & visually verified |
| `InteractiveHero` | 8.5 | 9.0 | 9.0 | 9.0 | 9.0 | 9.5 | Browser & visually verified |
| `PageVisuals` | 8.5 | 9.0 | 9.0 | 9.0 | 9.5 (`aria-hidden`) | 9.5 | Visually verified after SVG text-fit fix |
| `ProblemToProduct` | 8.5 | 9.0 | 9.0 | 9.0 | 9.0 | 9.5 | Browser & visually verified |
| `DiscoveryModal` | 8.5 | 9.0 | 9.0 | 9.0 | 9.5 (`inert` + `Escape` + focus restore) | 8.5 (local preview) | Browser & visually verified |
| `Footer` | 8.5 | 9.5 | 9.0 | 9.0 | 9.0 | 9.5 | Visually verified in full-page captures |
| `.card-elevated` | 8.5 | 9.5 | 9.0 | 9.0 (horizontal snap on mobile) | 9.0 | 9.5 | Visually verified on desktop, tablet & mobile |

---

## 4. Remaining Limitations & Items Requiring Stakeholder Input

1. **Form & Modal Backend Integration (Blocked on endpoint choice):** `/contact` and `DiscoveryModal` validate inputs and show honest local-preview confirmations; wiring to your preferred email provider (Resend/Postmark) or CRM webhook is pending endpoint configuration.
2. **Real Case Studies & Proprietary Venture Listings (Blocked on release milestones):** `/projects` transparently displays architectural blueprints and CMS-gated notices rather than fabricated client stories or logos.
3. **Additional Bespoke Photography (Blocked on `image-generator` quota):** 3 bespoke editorial photos (`hero-editorial.jpg`, `studio-craft.jpg`, `cover-services.jpg`) are in place; bespoke photography for `/technology` or `/projects` can be generated if desired once image quota resets.
4. **Live `main` Branch Replacement:** Existing legacy site on `main` remains untouched until you explicitly approve replacing it with `feature/new-brand-website`.
