"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Axis = "proprietary" | "client";

const axisSpec: Record<
  Axis,
  {
    code: string;
    title: string;
    thesis: string;
    layers: { tag: string; name: string; detail: string }[];
  }
> = {
  proprietary: {
    code: "AXIS 01 · PROPRIETARY VENTURES",
    title: "Owned Software & AI Products",
    thesis:
      "Independent software ventures conceived, architected, and operated in production by DualTech Labs.",
    layers: [
      {
        tag: "01",
        name: "Product Thesis & Economics",
        detail: "Problem validation & unit-cost modeling before build",
      },
      {
        tag: "02",
        name: "Core Platform Architecture",
        detail: "Multi-tenant data layer, auth & deterministic AI pipelines",
      },
      {
        tag: "03",
        name: "CMS-Gated Public Release",
        detail: "Published only when production-verified",
      },
    ],
  },
  client: {
    code: "AXIS 02 · CLIENT ENGINEERING",
    title: "Idea-to-Production Systems",
    thesis:
      "Senior core leadership with elastic specialist teams—shipping resilient software you own.",
    layers: [
      {
        tag: "01",
        name: "Technical Scoping & Brief",
        detail: "Fixed milestone architecture before writing code",
      },
      {
        tag: "02",
        name: "Weekly Staged Delivery",
        detail: "Automated CI/CD previews & WCAG 2.1 AA verification",
      },
      {
        tag: "03",
        name: "Hybrid IP Handover",
        detail: "Client owns commissioned deliverables & repositories",
      },
    ],
  },
};

export function HeroSignalCanvas() {
  const [active, setActive] = useState<Axis>("proprietary");
  const prefersReduced = useReducedMotion();
  const current = axisSpec[active];

  return (
    <div className="border border-zinc-900/15 bg-white">
      {/* Top Axis Control Bar */}
      <div className="px-5 py-3.5 border-b border-zinc-900/10 bg-paperAlt/60 flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cobalt font-semibold">
          {current.code}
        </span>
        <div
          role="tablist"
          aria-label="DualTech Labs dual mandate"
          className="inline-flex border border-zinc-900/15 bg-paper p-0.5 font-mono text-[11px]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={active === "proprietary"}
            onClick={() => setActive("proprietary")}
            className={`px-3 py-1 transition-colors ${
              active === "proprietary"
                ? "bg-obsidian text-paper font-semibold"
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
            className={`px-3 py-1 transition-colors ${
              active === "client"
                ? "bg-obsidian text-paper font-semibold"
                : "text-inkMuted hover:text-ink"
            }`}
          >
            02 · Client
          </button>
        </div>
      </div>

      {/* High-Contrast Obsidian Architectural Specimen */}
      <div className="bg-obsidian text-paper p-6 sm:p-7 architectural-grid-dark">
        <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-slateBorder">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-paper leading-tight">
              {current.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed max-w-md">
              {current.thesis}
            </p>
          </div>

          {/* Live Offset Signal Plane Emblem */}
          <svg
            width="44"
            height="44"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <motion.path
              d="M6 17H28V42H6V17Z"
              fill="#F8F7F4"
              animate={
                prefersReduced
                  ? undefined
                  : { x: active === "proprietary" ? 0 : -2, y: active === "proprietary" ? 0 : 2 }
              }
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
            <motion.path
              d="M20 6H42V28H33V12H20V6Z"
              fill="#B83A1E"
              animate={
                prefersReduced
                  ? undefined
                  : { x: active === "proprietary" ? 0 : 2, y: active === "proprietary" ? 0 : -2 }
              }
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
        </div>

        {/* 3-Layer Engineering Stack */}
        <div className="divide-y divide-slateBorder">
          {current.layers.map((layer) => (
            <div
              key={layer.tag}
              className="py-3.5 grid grid-cols-12 gap-3 items-baseline"
            >
              <span className="col-span-2 font-mono text-[11px] text-cobaltLight font-semibold">
                {layer.tag}
              </span>
              <span className="col-span-5 font-medium text-xs sm:text-sm text-paper">
                {layer.name}
              </span>
              <span className="col-span-5 text-[11px] sm:text-xs text-zinc-400">
                {layer.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
