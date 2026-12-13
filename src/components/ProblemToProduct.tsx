"use client";

import React, { useState } from "react";
import { Check, Cpu } from "lucide-react";

type Track = "client" | "proprietary";

interface Stage {
  id: string;
  step: string;
  title: string;
  summary: string;
  deliverable: string;
  specs: string[];
  aiNote: string;
}

const stagesByTrack: Record<Track, Stage[]> = {
  client: [
    {
      id: "discover",
      step: "01",
      title: "Discover & Scope",
      summary:
        "Map business constraints, user workflows, and technical risks before writing production code.",
      deliverable: "Architecture Brief & Milestone Plan",
      specs: [
        "Core domain entities & user role matrix",
        "Fixed milestone schedule & acceptance criteria",
        "Hybrid IP boundary: client owns commissioned deliverables",
      ],
      aiNote:
        "Illustrative AI Layer: Automated workflow bottleneck & document-volume audit.",
    },
    {
      id: "architect",
      step: "02",
      title: "Architect & Design",
      summary:
        "Senior engineers and product designers define the data model, API contracts, and WCAG-verified UI system in parallel.",
      deliverable: "Schema, API Contracts & Design System",
      specs: [
        "PostgreSQL schema with row-level tenant isolation",
        "Type-safe REST / RPC contracts",
        "Accessible editorial tokens (#F8F7F4 / #18181B / #B83A1E)",
      ],
      aiNote:
        "Illustrative AI Layer: Schema-validated structured extraction & RAG index design.",
    },
    {
      id: "build",
      step: "03",
      title: "Build & Verify",
      summary:
        "Iterative weekly releases with automated tests, CI/CD previews, and direct access to the engineers shipping your product.",
      deliverable: "Tested Weekly Staging Releases",
      specs: [
        "Automated TypeScript & Playwright E2E checks",
        "Live staging preview URL per pull request",
        "Security & Core Web Vitals regression gates",
      ],
      aiNote:
        "Illustrative AI Layer: Deterministic evaluation harness & latency/cost guardrails.",
    },
    {
      id: "ship",
      step: "04",
      title: "Ship & Scale",
      summary:
        "Production hardening, observability, and clean documentation so your internal team owns every line.",
      deliverable: "Production Cutover & Repo Handover",
      specs: [
        "Zero-downtime deployment & rollback runbook",
        "Full repository, infra & documentation transfer",
        "Optional ongoing engineering partnership",
      ],
      aiNote:
        "Illustrative AI Layer: Human-in-the-loop review queue & drift monitoring.",
    },
  ],
  proprietary: [
    {
      id: "discover",
      step: "01",
      title: "Thesis & Validation",
      summary:
        "Identify high-friction operational problems and validate unit economics before committing to a full build.",
      deliverable: "Venture Thesis & Economic Model",
      specs: [
        "Problem frequency & unit-economics validation",
        "Independent brand identity under DualTech Labs",
        "Lean v1 scope with zero feature bloat",
      ],
      aiNote:
        "Illustrative AI Layer: Signal synthesis across domain workflows & user interviews.",
    },
    {
      id: "architect",
      step: "02",
      title: "Core Platform Design",
      summary:
        "Shared engineering standards, multi-tenant foundations, and editorial-grade product UX.",
      deliverable: "Multi-Tenant Platform Core",
      specs: [
        "Reusable auth, billing & audit-log primitives",
        "Edge-first Next.js App Router architecture",
        "WCAG 2.1 AA design system",
      ],
      aiNote:
        "Illustrative AI Layer: Domain-specific copilot with strict citation grounding.",
    },
    {
      id: "build",
      step: "03",
      title: "Rapid Product Iteration",
      summary:
        "Weekly production releases tested with real early adopters under strict reliability baselines.",
      deliverable: "Verified Partner Releases",
      specs: [
        "Continuous telemetry & error tracking",
        "Automated browser & API test suites",
        "Fast feedback loops with design partners",
      ],
      aiNote:
        "Illustrative AI Layer: Automated prompt/model evaluation on golden datasets.",
    },
    {
      id: "ship",
      step: "04",
      title: "Operate & Compound",
      summary:
        "Long-term ownership, sustainable unit economics, and continuous product compounding.",
      deliverable: "Published Venture & SLA",
      specs: [
        "Predictable cloud cost & latency budgets",
        "CMS-gated public release on DualTech Labs",
        "Battle-tested patterns fed back into client work",
      ],
      aiNote:
        "Illustrative AI Layer: Cost-routed inference & continuous accuracy monitoring.",
    },
  ],
};

export function ProblemToProduct() {
  const [track, setTrack] = useState<Track>("client");
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAiLayer, setShowAiLayer] = useState(false);

  const stages = stagesByTrack[track];
  const activeStage = stages[activeIndex];

  return (
    <div className="border border-zinc-900/15 bg-white">
      {/* Top Track & AI Toggle Bar */}
      <div className="px-6 py-4 border-b border-zinc-900/10 bg-paperAlt/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Engineering track"
        >
          <button
            type="button"
            role="tab"
            aria-selected={track === "client"}
            onClick={() => {
              setTrack("client");
              setActiveIndex(0);
            }}
            className={`px-4 py-2 text-xs font-medium transition-colors ${
              track === "client"
                ? "bg-obsidian text-paper"
                : "bg-white text-inkMuted border border-zinc-900/15 hover:text-ink"
            }`}
          >
            Client Product Engineering
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={track === "proprietary"}
            onClick={() => {
              setTrack("proprietary");
              setActiveIndex(0);
            }}
            className={`px-4 py-2 text-xs font-medium transition-colors ${
              track === "proprietary"
                ? "bg-obsidian text-paper"
                : "bg-white text-inkMuted border border-zinc-900/15 hover:text-ink"
            }`}
          >
            Proprietary Lab Products
          </button>
        </div>

        <button
          type="button"
          aria-pressed={showAiLayer}
          onClick={() => setShowAiLayer(!showAiLayer)}
          className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border transition-colors ${
            showAiLayer
              ? "bg-cobalt text-paper border-cobalt"
              : "bg-white border-zinc-900/20 text-inkMuted hover:text-ink"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          {showAiLayer ? "Conceptual AI Layer: ON" : "Preview Optional AI Layer"}
        </button>
      </div>

      {/* Horizontal 4-Stage Architectural Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-zinc-900/10 divide-y sm:divide-y-0 sm:divide-x divide-zinc-900/10">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`p-5 text-left transition-colors ${
                isActive
                  ? "bg-paper border-b-2 border-b-cobalt"
                  : "bg-white hover:bg-paperAlt/40"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold block mb-1.5 ${
                  isActive ? "text-cobalt" : "text-inkMuted"
                }`}
              >
                STAGE {stage.step}
              </span>
              <span className="font-serif text-lg sm:text-xl text-ink block">
                {stage.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Specification Sheet */}
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted">
            Illustrative Demonstration · Stage {activeStage.step}
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
            {activeStage.deliverable}
          </h3>
          <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
            {activeStage.summary}
          </p>

          {showAiLayer && (
            <div className="border-l-2 border-cobalt bg-paperAlt/60 p-4 mt-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-cobalt font-semibold block mb-1">
                Conceptual AI Preview (Illustrative Only)
              </span>
              <p className="text-xs sm:text-sm text-ink leading-relaxed">
                {activeStage.aiNote}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-zinc-900/10 pt-6 lg:pt-0 lg:pl-8 space-y-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-inkMuted block">
            Stage Outputs &amp; Standards
          </span>
          <ul className="space-y-3">
            {activeStage.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-2.5 text-sm text-ink"
              >
                <Check className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
