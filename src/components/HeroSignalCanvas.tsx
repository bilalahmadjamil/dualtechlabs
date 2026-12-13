"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Axis = "proprietary" | "client";

const axisCopy: Record<
  Axis,
  {
    code: string;
    thesis: string;
    meta: string[];
  }
> = {
  proprietary: {
    code: "AXIS 01 · PROPRIETARY VENTURES",
    thesis:
      "Independent software & AI products conceived, owned, and operated in production.",
    meta: ["Owned IP", "CMS-Gated Releases", "Production Telemetry"],
  },
  client: {
    code: "AXIS 02 · CLIENT ENGINEERING",
    thesis:
      "Senior core leadership with elastic specialist teams—taking products from discovery to handoff.",
    meta: ["Hybrid IP Model", "Weekly Staged Builds", "Clean Repo Transfer"],
  },
};

export function HeroSignalCanvas() {
  const [active, setActive] = useState<Axis>("proprietary");
  const prefersReduced = useReducedMotion();
  const current = axisCopy[active];

  return (
    <div className="border-t lg:border-t-0 lg:border-l border-zinc-900/15 pt-8 lg:pt-0 lg:pl-10">
      {/* Top Axis Switcher */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cobalt font-semibold">
          {current.code}
        </span>
        <div
          role="tablist"
          aria-label="DualTech Labs dual mandate"
          className="inline-flex border border-zinc-900/15 bg-white p-0.5 font-mono text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === "proprietary"}
            onClick={() => setActive("proprietary")}
            className={`px-3 py-1.5 transition-colors ${active === "proprietary"
                ? "bg-ink text-paper"
                : "text-inkMuted hover:text-ink"
              }`}
          >
            01 · Own
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === "client"}
            onClick={() => setActive("client")}
            className={`px-3 py-1.5 transition-colors ${active === "client"
                ? "bg-ink text-paper"
                : "text-inkMuted hover:text-ink"
              }`}
          >
            02 · Client
          </button>
        </div>
      </div>

      {/* Sculptural Offset Signal Plane Stage */}
      <div className="relative bg-paperAlt/60 border border-zinc-900/10 architectural-grid px-6 py-10 sm:py-12 overflow-hidden">
        <svg
          viewBox="0 0 480 240"
          className="w-full h-auto max-h-[220px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Architectural Datum Lines */}
          <line
            x1="0"
            y1="120"
            x2="480"
            y2="120"
            stroke="#18181B"
            strokeOpacity="0.1"
            strokeDasharray="4 4"
          />
          <line
            x1="240"
            y1="0"
            x2="240"
            y2="240"
            stroke="#18181B"
            strokeOpacity="0.1"
            strokeDasharray="4 4"
          />

          {/* Base Slab (Basalt Charcoal) */}
          <motion.g
            animate={
              prefersReduced
                ? undefined
                : {
                  x: active === "proprietary" ? 0 : -18,
                  y: active === "proprietary" ? 0 : 12,
                }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M138 78H238V192H138V78Z" fill="#18181B" />
          </motion.g>

          {/* Offset Signal Plane (Oxidized Terracotta) */}
          <motion.g
            animate={
              prefersReduced
                ? undefined
                : {
                  x: active === "proprietary" ? 0 : 18,
                  y: active === "proprietary" ? 0 : -12,
                }
            }
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M206 32H316V142H270V62H206V32Z" fill="#B83A1E" />
          </motion.g>

          {/* Coordinate Ticks & Architectural Labels */}
          <circle cx="138" cy="78" r="3.5" fill="#B83A1E" />
          <circle cx="316" cy="32" r="3.5" fill="#18181B" />
          <text x="28" y="190" fill="#52525B" fontSize="10" fontFamily="monospace">
            BASE: PRODUCT CORE
          </text>
          <text x="330" y="36" fill="#52525B" fontSize="10" fontFamily="monospace">
            SIGNAL: DELIVERY
          </text>
          <text x="330" y="220" fill="#71717A" fontSize="9" fontFamily="monospace">
            48×48 DATUM · 5U GAP
          </text>
        </svg>
      </div>

      {/* Editorial Caption */}
      <div className="pt-5 space-y-3">
        <p className="font-serif text-xl sm:text-2xl text-ink leading-snug">
          {current.thesis}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-inkMuted">
          {current.meta.map((item) => (
            <span key={item}>· {item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
