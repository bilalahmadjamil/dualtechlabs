"use client";

import React, { useState } from "react";

type Axis = "proprietary" | "client";

export function HeroSignalCanvas() {
  const [active, setActive] = useState<Axis>("proprietary");

  return (
    <div className="relative py-4">
      {/* Subtle Top Axis Pill Switcher */}
      <div className="flex items-center justify-end gap-2 mb-6">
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

      {/* Floating Interconnected Software Architecture Diagram */}
      <div className="relative w-full aspect-[4/3] max-w-[540px] mx-auto">
        {/* Curved Bezier Signal Connectors */}
        <svg
          viewBox="0 0 540 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {/* Left-top to Center */}
          <path
            d="M150 95 C 200 95, 200 185, 240 185"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          {/* Left-mid to Center */}
          <path
            d="M135 215 C 185 215, 195 200, 240 200"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          {/* Center to Top-right */}
          <path
            d="M330 175 C 370 175, 370 85, 405 85"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
          {/* Center to Mid-right */}
          <path
            d="M330 198 C 365 198, 375 215, 405 215"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />
          {/* Center to Bottom-right */}
          <path
            d="M310 230 C 330 290, 355 320, 395 320"
            stroke="#B83A1E"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          {/* Center to Bottom-left */}
          <path
            d="M250 230 C 230 285, 205 315, 165 315"
            stroke="#18181B"
            strokeWidth="1.25"
            strokeOpacity="0.25"
          />

          {/* Connection Anchor Nodes */}
          <circle cx="240" cy="185" r="3.5" fill="#B83A1E" />
          <circle cx="330" cy="175" r="3.5" fill="#B83A1E" />
          <circle cx="310" cy="230" r="3" fill="#B83A1E" />
        </svg>

        {/* Node 1: Top-Left (UI / Discovery Card) */}
        <div className="absolute top-[8%] left-[2%] w-[36%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3.5 transition-transform duration-300 hover:-translate-y-0.5">
          <div className="flex items-center gap-1.5 mb-2.5">
            <span className="w-2 h-2 rounded-full bg-cobalt" />
            <span className="w-2 h-2 rounded-full bg-zinc-300" />
            <span className="font-mono text-[9px] text-inkMuted ml-auto uppercase">
              {active === "proprietary" ? "VENTURE.SPEC" : "DISCOVERY"}
            </span>
          </div>
          <div className="space-y-1.5 mb-3">
            <div className="h-2 w-4/5 rounded bg-zinc-200" />
            <div className="h-1.5 w-3/5 rounded bg-zinc-100" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-4 w-12 rounded bg-cobalt/90" />
            <span className="h-4 w-10 rounded border border-zinc-200 bg-paper" />
          </div>
        </div>

        {/* Node 2: Mid-Left (Workflow Pipeline) */}
        <div className="absolute top-[46%] left-[0%] w-[32%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3 transition-transform duration-300 hover:-translate-y-0.5">
          <span className="font-mono text-[9px] text-inkMuted block mb-2">
            {active === "proprietary" ? "PRODUCT CORE" : "WORKFLOW"}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-5 flex-1 rounded bg-paperAlt border border-zinc-200" />
            <span className="text-[10px] text-cobalt">→</span>
            <span className="h-5 flex-1 rounded bg-cobalt/15 border border-cobalt/30" />
          </div>
        </div>

        {/* Center Core Node: System / Code Engine */}
        <div className="absolute top-[36%] left-[37%] w-[28%] rounded-xl bg-white border border-cobalt/35 shadow-md p-3.5 transition-transform duration-300 hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[9px] font-semibold text-cobalt uppercase">
              {active === "proprietary" ? "LAB ENGINE" : "CORE ARCH"}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
          </div>
          <div className="space-y-1.5 font-mono text-[8px] text-inkMuted">
            <div className="h-1.5 w-full rounded bg-zinc-800/80" />
            <div className="h-1.5 w-4/5 rounded bg-cobalt/60" />
            <div className="h-1.5 w-3/4 rounded bg-zinc-300" />
            <div className="h-1.5 w-5/6 rounded bg-zinc-200" />
          </div>
        </div>

        {/* Node 3: Top-Right (Graph / AI Reasoning) */}
        <div className="absolute top-[6%] right-[2%] w-[30%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3 transition-transform duration-300 hover:-translate-y-0.5">
          <span className="font-mono text-[9px] text-inkMuted block mb-2">
            AI PIPELINE
          </span>
          <div className="flex items-center justify-between px-1 py-1">
            <span className="w-3 h-3 rounded-full bg-cobalt/20 border border-cobalt" />
            <span className="h-[1px] flex-1 bg-zinc-300 mx-1" />
            <span className="w-3 h-3 rounded-full bg-cobalt" />
            <span className="h-[1px] flex-1 bg-zinc-300 mx-1" />
            <span className="w-3 h-3 rounded-full bg-ink" />
          </div>
        </div>

        {/* Node 4: Mid-Right (API / Telemetry) */}
        <div className="absolute top-[44%] right-[0%] w-[30%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3 transition-transform duration-300 hover:-translate-y-0.5">
          <span className="font-mono text-[9px] text-inkMuted block mb-2">
            {active === "proprietary" ? "OWNED IP" : "CLIENT IP"}
          </span>
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              <span className="h-1.5 flex-1 rounded bg-zinc-200" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-ink" />
              <span className="h-1.5 flex-1 rounded bg-zinc-200" />
            </div>
          </div>
        </div>

        {/* Node 5: Bottom-Left (Document / Release) */}
        <div className="absolute bottom-[4%] left-[10%] w-[30%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3 transition-transform duration-300 hover:-translate-y-0.5">
          <span className="font-mono text-[9px] text-inkMuted block mb-1.5">
            QA &amp; HANDOFF
          </span>
          <div className="space-y-1">
            <div className="h-1.5 w-full rounded bg-zinc-200" />
            <div className="h-1.5 w-2/3 rounded bg-cobalt/40" />
          </div>
        </div>

        {/* Node 6: Bottom-Right (Production Ship) */}
        <div className="absolute bottom-[6%] right-[6%] w-[30%] rounded-xl bg-white border border-zinc-900/10 shadow-sm p-3 transition-transform duration-300 hover:-translate-y-0.5">
          <span className="font-mono text-[9px] text-cobalt font-semibold block mb-1.5">
            PRODUCTION
          </span>
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded bg-zinc-800" />
            <span className="font-mono text-[9px] text-inkMuted">v1.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
