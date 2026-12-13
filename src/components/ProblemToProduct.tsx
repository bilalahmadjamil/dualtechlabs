"use client";

import React, { useRef, useState } from "react";
import { Check } from "lucide-react";

type Track = "client" | "proprietary";

interface Stage {
  id: string;
  label: string;
  summary: string;
  deliverable: string;
  specs: string[];
  aiNote: string;
}

const stagesByTrack: Record<Track, Stage[]> = {
  client: [
    {
      id: "discover",
      label: "Discover",
      summary:
        "We map business constraints, user workflows, and technical risks before writing production code.",
      deliverable: "Architecture Brief and Milestone Plan",
      specs: [
        "Core domain entities and user role matrix",
        "Fixed milestone schedule and acceptance criteria",
        "Client ownership of commissioned deliverables",
      ],
      aiNote:
        "Illustrative preview: automated workflow bottleneck and document-volume audit.",
    },
    {
      id: "architect",
      label: "Architect",
      summary:
        "Senior engineers and product designers define the data model, API contracts, and accessible UI system together.",
      deliverable: "Schema, API Contracts, and Design System",
      specs: [
        "PostgreSQL schema with row-level tenant isolation",
        "Type-safe REST and RPC contracts",
        "Accessible editorial tokens and component library",
      ],
      aiNote:
        "Illustrative preview: schema-validated structured extraction and retrieval index design.",
    },
    {
      id: "build",
      label: "Build",
      summary:
        "Iterative weekly releases with automated tests, staging previews, and direct access to the engineers shipping your product.",
      deliverable: "Tested Weekly Staging Releases",
      specs: [
        "Automated TypeScript and Playwright end-to-end checks",
        "Live staging preview URL per pull request",
        "Security and Core Web Vitals regression gates",
      ],
      aiNote:
        "Illustrative preview: deterministic evaluation harness and latency guardrails.",
    },
    {
      id: "ship",
      label: "Ship",
      summary:
        "Production hardening, observability, and clear documentation so your internal team owns every line.",
      deliverable: "Production Cutover and Repository Handover",
      specs: [
        "Zero-downtime deployment and rollback runbook",
        "Full repository, infrastructure, and documentation transfer",
        "Optional ongoing engineering partnership",
      ],
      aiNote:
        "Illustrative preview: human-in-the-loop review queue and drift monitoring.",
    },
  ],
  proprietary: [
    {
      id: "discover",
      label: "Validate",
      summary:
        "We identify high-friction operational problems and validate unit economics before committing to a full build.",
      deliverable: "Venture Thesis and Economic Model",
      specs: [
        "Problem frequency and unit-economics validation",
        "Independent brand identity under DualTech Labs",
        "Lean initial scope with zero feature bloat",
      ],
      aiNote:
        "Illustrative preview: signal synthesis across domain workflows and user interviews.",
    },
    {
      id: "architect",
      label: "Design",
      summary:
        "Shared engineering standards, multi-tenant foundations, and editorial-grade product UX.",
      deliverable: "Multi-Tenant Platform Core",
      specs: [
        "Reusable authentication, billing, and audit-log primitives",
        "Edge-first Next.js App Router architecture",
        "WCAG 2.1 AA design system",
      ],
      aiNote:
        "Illustrative preview: domain-specific copilot with strict citation grounding.",
    },
    {
      id: "build",
      label: "Iterate",
      summary:
        "Weekly production releases tested with early adopters under strict reliability baselines.",
      deliverable: "Verified Partner Releases",
      specs: [
        "Continuous telemetry and error tracking",
        "Automated browser and API test suites",
        "Fast feedback loops with design partners",
      ],
      aiNote:
        "Illustrative preview: automated prompt and model evaluation on golden datasets.",
    },
    {
      id: "ship",
      label: "Operate",
      summary:
        "Long-term ownership, sustainable unit economics, and continuous product compounding.",
      deliverable: "Published Venture and Service Level",
      specs: [
        "Predictable cloud cost and latency budgets",
        "CMS-gated public release when ready",
        "Battle-tested patterns fed back into client work",
      ],
      aiNote:
        "Illustrative preview: cost-routed inference and continuous accuracy monitoring.",
    },
  ],
};

export function ProblemToProduct() {
  const [track, setTrack] = useState<Track>("client");
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAiLayer, setShowAiLayer] = useState(false);
  const clientTabRef = useRef<HTMLButtonElement>(null);
  const propTabRef = useRef<HTMLButtonElement>(null);

  const stages = stagesByTrack[track];
  const activeStage = stages[activeIndex];

  function handleTrackKeyDown(e: React.KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next: Track = track === "client" ? "proprietary" : "client";
      setTrack(next);
      setActiveIndex(0);
      if (next === "client") clientTabRef.current?.focus();
      else propTabRef.current?.focus();
    }
  }

  return (
    <div className="rounded-xl border border-zinc-200/90 bg-white shadow-sm overflow-hidden">
      <div className="px-5 sm:px-8 py-4 border-b border-zinc-200/80 bg-paper/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex items-center gap-6"
          role="tablist"
          aria-label="Engineering track"
        >
          <button
            ref={clientTabRef}
            id="cadence-tab-client"
            type="button"
            role="tab"
            aria-selected={track === "client"}
            aria-controls="cadence-tabpanel"
            tabIndex={track === "client" ? 0 : -1}
            onClick={() => {
              setTrack("client");
              setActiveIndex(0);
            }}
            onKeyDown={handleTrackKeyDown}
            className={`text-sm pb-1 transition-colors border-b-2 ${
              track === "client"
                ? "border-cobalt text-ink font-medium"
                : "border-transparent text-inkMuted hover:text-ink"
            }`}
          >
            Client projects
          </button>
          <button
            ref={propTabRef}
            id="cadence-tab-proprietary"
            type="button"
            role="tab"
            aria-selected={track === "proprietary"}
            aria-controls="cadence-tabpanel"
            tabIndex={track === "proprietary" ? 0 : -1}
            onClick={() => {
              setTrack("proprietary");
              setActiveIndex(0);
            }}
            onKeyDown={handleTrackKeyDown}
            className={`text-sm pb-1 transition-colors border-b-2 ${
              track === "proprietary"
                ? "border-cobalt text-ink font-medium"
                : "border-transparent text-inkMuted hover:text-ink"
            }`}
          >
            Own products
          </button>
        </div>

        <button
          type="button"
          aria-pressed={showAiLayer}
          onClick={() => setShowAiLayer(!showAiLayer)}
          className={`text-xs font-medium px-3.5 py-2 border transition-colors self-start sm:self-auto ${
            showAiLayer
              ? "bg-obsidian text-paper border-obsidian"
              : "bg-white border-zinc-300 text-inkMuted hover:text-ink"
          }`}
        >
          {showAiLayer ? "Conceptual AI layer: On" : "Conceptual AI layer"}
        </button>
      </div>

      <div className="flex overflow-x-auto no-scrollbar sm:grid sm:grid-cols-4 border-b border-zinc-200/80 divide-x divide-zinc-200/80 max-w-full">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`shrink-0 min-w-[130px] sm:min-w-0 py-4 sm:py-5 px-5 text-left transition-colors ${
                isActive
                  ? "bg-white border-b-2 border-b-cobalt"
                  : "bg-paper/40 hover:bg-paper"
              }`}
            >
              <span className="font-serif text-lg sm:text-2xl text-ink block">
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="cadence-tabpanel"
        role="tabpanel"
        aria-labelledby={
          track === "client" ? "cadence-tab-client" : "cadence-tab-proprietary"
        }
        className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
            {activeStage.deliverable}
          </h3>
          <p className="text-base text-inkMuted leading-relaxed">
            {activeStage.summary}
          </p>

          {showAiLayer && (
            <div className="border-l-2 border-cobalt pl-4 py-1 mt-4">
              <p className="text-sm text-ink leading-relaxed">
                {activeStage.aiNote}
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 lg:border-l border-zinc-900/10 lg:pl-10 space-y-4">
          <p className="text-xs font-medium text-inkMuted">
            Illustrative deliverables
          </p>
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
