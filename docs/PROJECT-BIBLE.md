# DualTech Labs — Project Bible (Single Source of Truth)

> **Branch:** `feature/new-brand-website` (single clean application at repository root; `main` preserves legacy baseline).  
> **Status:** Gate 1 Audit Complete → Ready for Gate 2 Creative Direction Approval.

---

## 1. Original Competitor & Studio Research (16 Benchmarks)
From the ChatGPT research phase:
- **Direct Software & Engineering Benchmarks:** Vention (business & service clarity), Globant (brand identity & visual storytelling), Thoughtworks (outcome-led engineering), Netguru (clear service taxonomy), BairesDev (separating dedicated teams vs. full product delivery), EPAM, Endava, Xebia, Atomic Object (benefit-driven outcomes), Tighten (focused stack authority).
- **Design-Led Product Studios:** Work & Co (minimalist editorial typography + project presentation), thoughtbot (human-centered clarity), Very Good Ventures (product demonstrations), 10up.
- **Visual Effects & Craft:** Locomotive, Active Theory, Resn (studied for interaction discipline—never copying gimmicks).
- **Editorial References (`Downloads`):** `gentlemonster.com`, `ssense.com`, `loewe.com`, `bottegaveneta.com`, `nike.com`, `zara.com` (generous negative space, hairline grids, editorial serif + sans contrast).

---

## 2. Locked Brand & Strategic Decisions
1. **Two Equal Business Arms:**
   - **Arm 01 — Proprietary Ventures:** Developing and owning our own software & AI products (database/CMS-driven; hidden until marked `Published` — no fake/empty portfolio at launch).
   - **Arm 02 — Client Product Engineering:** Idea-to-launch-to-growth engineering for startups, growing businesses, and enterprises globally.
2. **Operating & IP Model:**
   - **Core Team + On-Demand Specialist Teams:** Core leadership owns architecture, delivery, and quality; elastic specialists join when scope requires (no inflated headcount claims).
   - **Hybrid IP Ownership:** Clients own commissioned deliverables and agreed IP; DualTech Labs retains proprietary products and reusable internal technology.
3. **Honesty & Credibility:** Brand-led (no forced team profiles), zero fabricated clients, logos, testimonials, stats, awards, or dates.
4. **Approved Color Palette:**
   - Warm Alabaster (Primary Canvas): `#F8F7F4`
   - Basalt Charcoal (Primary Ink): `#18181B`
   - Oxidized Terracotta (Brand Accent): `#B83A1E`
   - Deep Obsidian (Selective Dark Surface): `#141518`

---

## 3. Approved vs. Rejected Decisions
| Area | Approved Direction | Rejected / Prohibited |
|---|---|---|
| Theme | Light-first, editorial, architectural | Dark-only, neon glows, purple/cyan AI gradients |
| Layout | Hairline-divided asymmetric editorial bands | Generic SaaS `rounded-2xl` 3-card grids |
| Typography | `Newsreader` (display) + `Inter` (UI) + `JetBrains Mono` (spec) | Trendy SaaS templates without typographic hierarchy |
| Proof | Interactive `Problem → Product` demonstrator + honest disclosures | Fake case studies, invented stats, "40+ products", "EST. 2021" |
| Logo | **Candidate A** (Paired Offset Signal Planes, 5-unit gutter) | Generic cubes, infinity loops, overlapping rounded rects |

---

## 4. Technical Architecture & QA Criteria (v5.2.2)
- **Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Lucide Icons, Playwright.
- **Accessibility:** `inert` background isolation on open dialogs, `Escape`-key closing for modals and mobile drawer, focus restoration to trigger element, skip-link inside `#page-shell`, `@media (prefers-reduced-motion: reduce)`, WCAG 2.1 AA contrast.
- **Playwright QA:** Real browser verification across `375px`, `768px`, `1024px`, `1280px`, `1440px` after `document.fonts.ready` + `networkidle`, with 0 console errors, 0 network failures, and 0 horizontal overflow.

---

## 5. Version History
- **v1–v4:** Creative territory exploration (Monolithic Synthesis evolved → light editorial alabaster/terracotta).
- **v5 / v5.1:** Identity validation suite; palette & accessibility corrections.
- **v5.2 / v5.2.1:** Conditional approval; identified palette drift, logo/wordmark mismatch, modal/mobile `Escape`, and QA fixture issues.
- **v5.2.2 (Current):** Consolidated single root application on `feature/new-brand-website`; Gate 1 audit completed.
