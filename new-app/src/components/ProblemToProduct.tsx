"use client";

import React, { useState } from "react";
import { Check, Cpu, Layers, ShieldCheck, Terminal } from "lucide-react";

type Track = "client" | "proprietary";

interface Stage {
  id: string;
  step: string;
  title: string;
  summary: string;
  artifactTitle: string;
  artifactLines: string[];
  aiEnhancement: string;
}

const stagesByTrack: Record<Track, Stage[]> = {
  client: [
    {
      id: "discover",
      step: "01",
      title: "Discover & Scope",
      summary:
        "We map business constraints, user workflows, and technical risks before writing production code.",
      artifactTitle: "SCOPE_BRIEF.md",
      artifactLines: [
        "• Core domain entities & user roles",
        "• Fixed milestone plan & acceptance criteria",
        "• Hybrid IP boundary: client owns commissioned deliverables",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Automated workflow bottleneck & document-volume audit.",
    },
    {
      id: "architect",
      step: "02",
      title: "Architect & Design",
      summary:
        "Senior engineers and product designers define the data model, API contracts, and WCAG-verified UI system in parallel.",
      artifactTitle: "SYSTEM_ARCHITECTURE.ts",
      artifactLines: [
        "• PostgreSQL schema + row-level tenant isolation",
        "• Type-safe REST / RPC contracts",
        "• Accessible component tokens (#F8F7F4 / #18181B / #B83A1E)",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Schema-validated structured extraction & RAG index design.",
    },
    {
      id: "build",
      step: "03",
      title: "Build & Verify",
      summary:
        "Iterative weekly releases with automated tests, CI/CD previews, and direct access to the engineers shipping your product.",
      artifactTitle: "CI_PIPELINE.yml",
      artifactLines: [
        "• Automated TypeScript & Playwright E2E checks",
        "• Staging preview URL per pull request",
        "• Security & Core Web Vitals regression gates",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Deterministic evaluation harness & latency/cost guardrails.",
    },
    {
      id: "ship",
      step: "04",
      title: "Ship & Scale",
      summary:
        "Production hardening, observability, and clean documentation so your internal team owns every line.",
      artifactTitle: "HANDOFF_RUNBOOK.md",
      artifactLines: [
        "• Zero-downtime deployment & rollback scripts",
        "• Full repository, infra & documentation transfer",
        "• Optional ongoing engineering partnership",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Human-in-the-loop review queue & drift monitoring.",
    },
  ],
  proprietary: [
    {
      id: "discover",
      step: "01",
      title: "Thesis & Validation",
      summary:
        "We identify high-friction operational problems and validate willingness to pay before building.",
      artifactTitle: "PRODUCT_THESIS.md",
      artifactLines: [
        "• Problem frequency & unit-economics model",
        "• Independent brand identity under DualTech Labs",
        "• Lean v1 scope with zero feature bloat",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Signal synthesis across domain workflows & user interviews.",
    },
    {
      id: "architect",
      step: "02",
      title: "Core Platform Design",
      summary:
        "Shared engineering standards, multi-tenant foundations, and editorial-grade product UX.",
      artifactTitle: "PLATFORM_CORE.ts",
      artifactLines: [
        "• Reusable auth, billing & audit-log primitives",
        "• Edge-first Next.js App Router architecture",
        "• WCAG 2.1 AA design system",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Domain-specific copilot with strict citation grounding.",
    },
    {
      id: "build",
      step: "03",
      title: "Rapid Product Iteration",
      summary:
        "Weekly production releases tested with real early adopters under strict reliability baselines.",
      artifactTitle: "RELEASE_CADENCE.log",
      artifactLines: [
        "• Continuous telemetry & error tracking",
        "• Automated browser & API test suites",
        "• Fast feedback loops with design partners",
      ],
      aiEnhancement:
        "Illustrative AI Layer: Automated prompt/model evaluation on golden datasets.",
    },
    {
      id: "ship",
      step: "04",
      title: "Operate & Compound",
      summary:
        "Long-term ownership, sustainable unit economics, and continuous product compounding.",
      artifactTitle: "OPERATIONS_SLA.md",
      artifactLines: [
        "• Predictable cloud cost & latency budgets",
        "• Independent product growth & distribution",
        "• Battle-tested patterns fed back into client work",
      ],
      aiEnhancement:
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
    <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm">
      {/* Top Control Bar */}
      <div className="px-6 py-4 bg-paperAlt/70 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Engineering track">
          <button
            type="button"
            role="tab"
            aria-selected={track === "client"}
            onClick={() => {
              setTrack("client");
              setActiveIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              track === "client"
                ? "bg-ink text-paper"
                : "bg-white text-inkMuted border border-zinc-200 hover:text-ink"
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
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              track === "proprietary"
                ? "bg-ink text-paper"
                : "bg-white text-inkMuted border border-zinc-200 hover:text-ink"
            }`}
          >
            Proprietary Lab Products
          </button>
        </div>

        <button
          type="button"
          aria-pressed={showAiLayer}
          onClick={() => setShowAiLayer(!showAiLayer)}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
            showAiLayer
              ? "bg-cobalt/10 border-cobalt text-cobalt font-semibold"
              : "bg-white border-zinc-300 text-inkMuted hover:text-ink"
          }`}
        >
          <Cpu className="w-3.5 h-3.5" />
          {showAiLayer ? "AI Layer Preview: ON" : "Preview Optional AI Layer"}
        </button>
      </div>

      {/* Stage Selector + Live Artifact Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-zinc-200 divide-y divide-zinc-200">
          {stages.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full text-left p-5 transition-colors flex items-start gap-4 ${
                  isActive ? "bg-paper" : "bg-white hover:bg-paper/60"
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold px-2 py-1 rounded shrink-0 ${
                    isActive
                      ? "bg-cobalt text-paper"
                      : "bg-paperAlt text-inkMuted"
                  }`}
                >
                  {stage.step}
                </span>
                <div>
                  <h3 className="font-grotesque font-bold text-base text-ink">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-inkMuted mt-1 leading-relaxed">
                    {stage.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 bg-obsidian text-paper flex flex-col justify-between architectural-grid-dark">
          <div>
            <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-slateBorder">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
                <Terminal className="w-4 h-4 text-cobaltLight" />
                <span>{activeStage.artifactTitle}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-slateSurface border border-slateBorder text-zinc-400">
                Illustrative Architecture
              </span>
            </div>

            <ul className="space-y-3 mb-6">
              {activeStage.artifactLines.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm text-zinc-200 font-mono"
                >
                  <Check className="w-4 h-4 text-cobaltLight shrink-0 mt-0.5" />
                  <span>{line.replace(/^•\s*/, "")}</span>
                </li>
              ))}
            </ul>

            {showAiLayer && (
              <div className="rounded-xl bg-slateSurface border border-cobalt/50 p-4 mb-6">
                <div className="flex items-center gap-2 font-mono text-xs text-cobaltLight mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>CONCEPTUAL AI LAYER</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  {activeStage.aiEnhancement}
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slateBorder flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-cobaltLight" />
              Deterministic-first engineering
            </span>
            <span>Stage {activeStage.step} of 04</span>
          </div>
        </div>
      </div>
    </div>
  );
}
