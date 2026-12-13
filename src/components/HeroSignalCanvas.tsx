"use client";

import React, { useState } from "react";

type Axis = "proprietary" | "client";

export function HeroSignalCanvas() {
  const [active, setActive] = useState<Axis>("proprietary");

  return (
    <div className="relative py-2">
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="font-mono text-[10px] uppercase tracking-widest text-inkMuted">
          Architecture View
        </span>
        <div
          role="tablist"
          aria-label="DualTech Labs architecture view"
          className="inline-flex p-1 rounded-lg bg-paperAlt border border-zinc-900/10 font-mono text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === "proprietary"}
            onClick={() => setActive("proprietary")}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              active === "proprietary"
                ? "bg-white text-ink shadow-sm font-semibold"
                : "text-inkMuted hover:text-ink"
            }`}
          >
            01 · Proprietary
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === "client"}
            onClick={() => setActive("client")}
            className={`px-3 py-1.5 rounded-md transition-colors ${
              active === "client"
                ? "bg-white text-ink shadow-sm font-semibold"
                : "text-inkMuted hover:text-ink"
            }`}
          >
            02 · Client Systems
          </button>
        </div>
      </div>

      {/* Interconnected Architectural Workflow */}
      <div className="relative w-full aspect-[4/3] max-w-[540px] mx-auto">
        <svg
          viewBox="0 0 540 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M165 92 C 205 92, 205 185, 240 185"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M150 218 C 190 218, 200 202, 240 202"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          <path
            d="M335 178 C 370 178, 370 86, 405 86"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          <path
            d="M335 200 C 365 200, 375 216, 405 216"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          <path
            d="M312 235 C 332 292, 355 322, 395 322"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <path
            d="M250 235 C 230 288, 205 318, 165 318"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          <circle cx="240" cy="185" r="3" fill="#B83A1E" />
          <circle cx="335" cy="178" r="3" fill="#B83A1E" />
          <circle cx="312" cy="235" r="3" fill="#B83A1E" />
        </svg>

        {/* Node 1: Scope / Thesis */}
        <div className="absolute top-[7%] left-[1%] w-[36%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-cobalt font-semibold uppercase block mb-1">
            {active === "proprietary" ? "01 · THESIS" : "01 · DISCOVERY"}
          </span>
          <p className="font-serif text-xs text-ink leading-snug">
            {active === "proprietary"
              ? "Validate unit economics & core problem."
              : "Map workflows, constraints & scope."}
          </p>
        </div>

        {/* Node 2: Architecture */}
        <div className="absolute top-[46%] left-[0%] w-[33%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-inkMuted uppercase block mb-1">
            02 · DATA MODEL
          </span>
          <p className="text-[11px] text-ink font-medium leading-snug">
            Schema &amp; API contracts
          </p>
        </div>

        {/* Center Core Node */}
        <div className="absolute top-[36%] left-[37%] w-[28%] rounded-lg bg-obsidian text-paper border border-obsidian shadow-md p-3.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[9px] font-semibold text-zinc-300 uppercase">
              {active === "proprietary" ? "LAB CORE" : "STUDIO CORE"}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
          </div>
          <p className="font-serif text-sm text-paper leading-snug">
            {active === "proprietary"
              ? "Owned Product Engine"
              : "Senior-Led Delivery"}
          </p>
        </div>

        {/* Node 3: AI & Logic */}
        <div className="absolute top-[6%] right-[1%] w-[31%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-inkMuted uppercase block mb-1">
            03 · APPLIED AI
          </span>
          <p className="text-[11px] text-ink font-medium leading-snug">
            Deterministic guardrails &amp; evals
          </p>
        </div>

        {/* Node 4: IP & Ownership */}
        <div className="absolute top-[45%] right-[0%] w-[31%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-cobalt font-semibold uppercase block mb-1">
            {active === "proprietary" ? "OWNED IP" : "HYBRID IP"}
          </span>
          <p className="text-[11px] text-ink font-medium leading-snug">
            {active === "proprietary"
              ? "DualTech Labs venture"
              : "Client owns deliverables"}
          </p>
        </div>

        {/* Node 5: QA */}
        <div className="absolute bottom-[4%] left-[8%] w-[31%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-inkMuted uppercase block mb-1">
            04 · VERIFY
          </span>
          <p className="text-[11px] text-ink font-medium leading-snug">
            Automated E2E &amp; WCAG AA
          </p>
        </div>

        {/* Node 6: Release */}
        <div className="absolute bottom-[5%] right-[5%] w-[31%] rounded-lg bg-white border border-zinc-900/15 shadow-sm p-3">
          <span className="font-mono text-[9px] text-cobalt font-semibold uppercase block mb-1">
            05 · PRODUCTION
          </span>
          <p className="text-[11px] text-ink font-medium leading-snug">
            {active === "proprietary"
              ? "CMS-gated release"
              : "Clean repo handoff"}
          </p>
        </div>
      </div>
    </div>
  );
}
