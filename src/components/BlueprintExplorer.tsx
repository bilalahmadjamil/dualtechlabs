"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";

interface BlueprintItem {
  id: string;
  status: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  specCaption: string;
  problem: string;
  decisions: string[];
  verification: string;
}

const blueprints: BlueprintItem[] = [
  {
    id: "internal-rd",
    status: "CMS-gated release · Owned IP",
    title: "Internal Product R&D",
    imageSrc: "/images/hero-editorial.jpg",
    imageAlt: "Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine",
    specCaption: "Next.js Core · Auth & Telemetry · Database-Gated Release",
    problem:
      "DualTech Labs actively builds and operates its own software ventures. Rather than publishing premature marketing pages, our public product catalog stays database-gated until a venture reaches production release.",
    decisions: [
      "Edge-first Next.js App Router and strict TypeScript domain boundaries",
      "Shared auth, billing, and telemetry primitives across internal ventures",
      "WCAG 2.1 AA accessibility and automated Playwright regression gates",
    ],
    verification:
      "Verified continuously in production on internal staging environments before public release.",
  },
  {
    id: "multi-tenant-saas",
    status: "Illustrative pattern · Hybrid / Client IP",
    title: "Multi-Tenant B2B SaaS Foundation",
    imageSrc: "/images/cover-services.jpg",
    imageAlt: "Four modular architectural blocks in basalt charcoal, travertine, and oxidized terracotta",
    specCaption: "PostgreSQL Row Isolation · Typed APIs · RBAC & Audit Logs",
    problem:
      "B2B platforms routinely fail enterprise security reviews when tenant isolation, audit logging, and role-based permissions are bolted on after initial launch.",
    decisions: [
      "PostgreSQL row-level tenant isolation enforced at the data boundary",
      "Type-safe REST/RPC contracts shared between server and client UI",
      "Predictable seat/usage billing hooks and immutable audit trails",
    ],
    verification:
      "Illustrative architectural pattern used as our starting blueprint for commissioned B2B platforms.",
  },
  {
    id: "deterministic-ai",
    status: "Illustrative pattern · Hybrid / Client IP",
    title: "Deterministic AI Document Pipeline",
    imageSrc: "/images/service-ai.jpg",
    imageAlt: "Smoked-glass prism and matte basalt cylinder on travertine casting geometric shadows toward an oxidized terracotta marker",
    specCaption: "Vector Retrieval · JSON Schema Guardrails · Evaluation Harness",
    problem:
      "Unconstrained LLM workflows break downstream operations when outputs drift, omit source citations, or exceed latency and token cost budgets.",
    decisions: [
      "Strict JSON-schema validation on every model extraction step",
      "Source-chunk vector retrieval with verifiable inline document citations",
      "Automated golden-dataset evaluation harnesses plus human review queues",
    ],
    verification:
      "Illustrative architectural pattern benchmarked against accuracy and latency guardrails before cutover.",
  },
];

export function BlueprintExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = blueprints[activeIdx];

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % blueprints.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + blueprints.length) % blueprints.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = blueprints.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div className="space-y-8">
      {/* HORIZONTAL SNAP SELECTOR STRIP */}
      <div
        role="tablist"
        aria-label="Architectural blueprints"
        className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-3 max-w-full pb-1 md:pb-0"
      >
        {blueprints.map((bp, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={bp.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`blueprint-tab-${bp.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`blueprint-panel-${bp.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`shrink-0 min-w-[240px] md:min-w-0 snap-start text-left rounded-xl p-5 border transition-all ${
                isActive
                  ? "bg-white border-cobalt shadow-sm"
                  : "bg-paper/60 border-zinc-200/80 hover:bg-white hover:border-zinc-300"
              }`}
            >
              <span className="text-xs font-medium text-cobalt block mb-1.5">
                {bp.status}
              </span>
              <span className="font-serif text-xl text-ink block">
                {bp.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* ACTIVE ARCHITECTURAL PLATE */}
      <div
        id={`blueprint-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`blueprint-tab-${current.id}`}
        className="rounded-xl border border-zinc-200/90 bg-white shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-5 bg-paper border-b lg:border-b-0 lg:border-r border-zinc-200/80 flex flex-col justify-between">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[220px] w-full">
            <Image
              key={current.id}
              src={current.imageSrc}
              alt={current.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="px-5 py-3.5 border-t border-zinc-200/80 bg-white">
            <p className="font-mono text-[11px] text-inkMuted">
              {current.specCaption}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-9 space-y-6">
          <div className="space-y-2.5">
            <span className="text-xs font-medium text-cobalt block">
              {current.status}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              {current.title}
            </h2>
            <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
              {current.problem}
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-zinc-200/80">
            <h3 className="text-xs font-medium text-inkMuted">
              Key architectural decisions
            </h3>
            <ul className="space-y-2.5">
              {current.decisions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink"
                >
                  <Check className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-inkMuted border-l-2 border-cobalt pl-3 py-1 bg-paper/70 rounded-r">
            {current.verification}
          </p>
        </div>
      </div>
    </div>
  );
}
