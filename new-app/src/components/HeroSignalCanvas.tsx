"use client";

import React, { useState } from "react";

type Axis = "proprietary" | "client";

const axisData: Record<
  Axis,
  {
    code: string;
    label: string;
    headline: string;
    detail: string;
    specs: string[];
  }
> = {
  proprietary: {
    code: "AXIS 01",
    label: "Proprietary Ventures",
    headline: "Independent software & AI products built from zero.",
    detail:
      "We conceive, architect, and operate our own products—keeping our engineering discipline sharp through real production ownership.",
    specs: ["Owned IP & Product Roadmap", "Database-Driven Release Pipeline", "Production Telemetry & SLA"],
  },
  client: {
    code: "AXIS 02",
    label: "Client Product Engineering",
    headline: "Idea-to-launch engineering for ambitious businesses.",
    detail:
      "Senior core leadership paired with elastic specialist capacity—delivering resilient software with clean IP handover.",
    specs: ["Core Leadership + Elastic Teams", "Hybrid IP Ownership Model", "Weekly Staged Releases"],
  },
};

export function HeroSignalCanvas() {
  const [active, setActive] = useState<Axis>("proprietary");
  const current = axisData[active];

  return (
    <div className="border border-zinc-900/15 bg-white">
      {/* Top Interactive Axis Switcher */}
      <div className="grid grid-cols-2 border-b border-zinc-900/10 font-mono text-[11px] uppercase tracking-wider">
        <button
          type="button"
          onClick={() => setActive("proprietary")}
          className={`py-3.5 px-4 text-left transition-colors border-r border-zinc-900/10 ${
            active === "proprietary"
              ? "bg-obsidian text-paper font-semibold"
              : "bg-paperAlt/50 text-inkMuted hover:text-ink"
          }`}
        >
          01 · Proprietary
        </button>
        <button
          type="button"
          onClick={() => setActive("client")}
          className={`py-3.5 px-4 text-left transition-colors ${
            active === "client"
              ? "bg-obsidian text-paper font-semibold"
              : "bg-paperAlt/50 text-inkMuted hover:text-ink"
          }`}
        >
          02 · Client Systems
        </button>
      </div>

      {/* Live Architectural Geometry Stage */}
      <div className="p-6 sm:p-8 architectural-grid relative overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <span className="font-mono text-[11px] text-cobalt font-semibold tracking-widest uppercase">
            {current.code} · {current.label}
          </span>
          <span className="font-mono text-[11px] text-inkMuted">
            48×48 DATUM
          </span>
        </div>

        {/* Interactive Offset Signal Plane SVG Composition */}
        <div className="flex items-center justify-center py-6">
          <svg
            viewBox="0 0 240 160"
            className="w-full max-w-[260px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Datum Hairlines */}
            <line x1="0" y1="80" x2="240" y2="80" stroke="#18181B" strokeOpacity="0.08" strokeDasharray="3 3" />
            <line x1="120" y1="0" x2="120" y2="160" stroke="#18181B" strokeOpacity="0.08" strokeDasharray="3 3" />

            {/* Base Plane (Charcoal) */}
            <g
              className="transition-transform duration-500 ease-out"
              style={{
                transform:
                  active === "proprietary"
                    ? "translate(0px, 0px)"
                    : "translate(-8px, 6px)",
              }}
            >
              <path d="M54 54H116V124H54V54Z" fill="#18181B" />
            </g>

            {/* Offset Signal Plane (Terracotta) */}
            <g
              className="transition-transform duration-500 ease-out"
              style={{
                transform:
                  active === "proprietary"
                    ? "translate(0px, 0px)"
                    : "translate(10px, -6px)",
              }}
            >
              <path d="M94 24H156V86H130V41H94V24Z" fill="#B83A1E" />
            </g>

            {/* Coordinate Markers */}
            <circle cx="54" cy="54" r="2.5" fill="#B83A1E" />
            <circle cx="156" cy="24" r="2.5" fill="#18181B" />
          </svg>
        </div>

        <div className="pt-6 border-t border-zinc-900/10 space-y-3">
          <h3 className="font-serif text-xl sm:text-2xl text-ink leading-snug">
            {current.headline}
          </h3>
          <p className="text-xs sm:text-sm text-inkMuted leading-relaxed">
            {current.detail}
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            {current.specs.map((spec) => (
              <span
                key={spec}
                className="font-mono text-[10px] px-2.5 py-1 bg-paper border border-zinc-900/15 text-ink"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
