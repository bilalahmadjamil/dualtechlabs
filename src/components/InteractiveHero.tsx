"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export function InteractiveHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [ariaVal, setAriaVal] = useState(50);

  const rawSplit = useMotionValue(50);
  const smoothSplit = useSpring(rawSplit, {
    stiffness: 180,
    damping: 26,
    mass: 0.4,
  });

  const clipPath = useMotionTemplate`inset(0 calc(100% - ${smoothSplit}%) 0 0)`;
  const dividerLeft = useMotionTemplate`${smoothSplit}%`;

  function updateSplit(pct: number) {
    const clamped = Math.min(58, Math.max(42, pct));
    rawSplit.set(clamped);
    setAriaVal(Math.round(clamped));
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    // Expand the hovered side: hovering left (<50%) pushes divider right (>50%)
    updateSplit(100 - pct);
  }

  function handlePointerLeave() {
    if (prefersReduced) return;
    updateSplit(50);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      updateSplit(ariaVal - 3);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      updateSplit(ariaVal + 3);
    }
  }

  return (
    <section className="relative border-b border-zinc-900/15">
      {/* DESKTOP DUAL-APERTURE SPLIT CURTAIN (lg+) */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="hidden lg:block relative w-full h-[calc(100svh-5rem)] min-h-[620px] max-h-[860px] overflow-hidden select-none"
      >
        {/* BASE LAYER (RIGHT WORLD): DEEP OBSIDIAN #141518 — CLIENT ENGINEERING */}
        <div className="absolute inset-0 z-0 bg-obsidian architectural-grid-dark text-paper">
          <div className="absolute inset-y-0 right-0 w-[58%] pointer-events-none">
            <Image
              src="/images/studio-craft.jpg"
              alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
              fill
              priority
              className="object-cover object-[22%_50%] opacity-45 pointer-events-none"
              sizes="58vw"
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-l from-[#141518] via-[#141518]/92 via-55% to-[#141518]/30"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 h-full max-w-7xl mx-auto px-8 flex items-center justify-end">
            <div className="max-w-[340px] xl:max-w-[430px] text-right space-y-6">
              <p className="font-serif italic text-4xl xl:text-[3.75rem] font-normal text-paper leading-[1.04] tracking-[-0.025em]">
                And engineer <span className="text-cobaltLight">yours.</span>
              </p>
              <p className="text-sm xl:text-base text-zinc-300 leading-relaxed ml-auto">
                Senior core leadership paired with elastic specialist teams,
                taking your software from discovery to clean repository
                handover.
              </p>
              <div className="pt-2 flex justify-end">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm shadow-sm transition-colors"
                >
                  Start a conversation
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <span className="absolute bottom-6 right-8 text-xs font-medium text-zinc-400">
              Client Engineering
            </span>
          </div>
        </div>

        {/* CLIPPED FOREGROUND LAYER (LEFT WORLD): PURE WHITE #FFFFFF — PROPRIETARY VENTURES */}
        <motion.div
          style={
            prefersReduced
              ? { clipPath: "inset(0 50% 0 0)" }
              : { clipPath }
          }
          className="absolute inset-0 z-10 bg-white architectural-grid text-ink"
        >
          <div className="absolute inset-y-0 left-0 w-[58%] pointer-events-none">
            <Image
              src="/images/hero-editorial.jpg"
              alt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
              fill
              priority
              className="object-cover object-[78%_50%] opacity-60 pointer-events-none"
              sizes="58vw"
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-white via-white/95 via-55% to-white/20"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 h-full max-w-7xl mx-auto px-8 flex items-center justify-start">
            <div className="max-w-[340px] xl:max-w-[430px] text-left space-y-6">
              <h1 className="font-serif text-4xl xl:text-[3.75rem] font-normal text-ink leading-[1.04] tracking-[-0.025em]">
                We build our own products.
              </h1>
              <p className="text-sm xl:text-base text-inkMuted leading-relaxed">
                Independent software and AI ventures conceived, owned, and
                operated in production by DualTech Labs.
              </p>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3.5 rounded-lg bg-white hover:bg-paperAlt text-ink border border-zinc-300 font-medium text-sm shadow-sm transition-colors"
                >
                  Explore services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <span className="absolute bottom-6 left-8 text-xs font-medium text-inkMuted">
              Proprietary Ventures
            </span>
          </div>
        </motion.div>

        {/* CENTER APERTURE DIVIDER & INTERACTIVE HANDLE */}
        <motion.div
          style={prefersReduced ? { left: "50%" } : { left: dividerLeft }}
          className="absolute top-0 bottom-0 z-20 -translate-x-1/2 flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="w-px flex-1 bg-cobalt/70" />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Explore DualTech Labs two mandates"
            aria-valuemin={42}
            aria-valuemax={58}
            aria-valuenow={ariaVal}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto w-11 h-11 rounded-full bg-paper border border-cobalt text-cobalt shadow-md flex items-center justify-center cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2"
          >
            <MoveHorizontal className="w-4 h-4" />
          </div>
          <div className="w-px flex-1 bg-cobalt/70" />
        </motion.div>
      </div>

      {/* MOBILE & TABLET STACKED DUAL WORLDS (< lg) — CRISP FRAMED EDITORIAL ART DIRECTION */}
      <div className="lg:hidden">
        {/* Top White World */}
        <div className="bg-white architectural-grid text-ink px-4 sm:px-6 py-9 sm:py-12 border-b border-zinc-200">
          <div className="max-w-xl mx-auto space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.06] tracking-[-0.025em]">
                We build our own products.
              </h1>
              <p className="text-base text-inkMuted leading-relaxed">
                Independent software and AI ventures conceived, owned, and
                operated in production by DualTech Labs.
              </p>
              <div className="pt-1">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-white text-ink border border-zinc-300 font-medium text-sm shadow-sm"
                >
                  Explore services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/7] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
              <Image
                src="/images/hero-editorial.jpg"
                alt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
                fill
                priority
                className="object-cover object-[75%_50%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>

        {/* Bottom Obsidian World */}
        <div className="bg-obsidian architectural-grid-dark text-paper px-4 sm:px-6 py-9 sm:py-12">
          <div className="max-w-xl mx-auto space-y-6">
            <div className="space-y-4">
              <p className="font-serif italic text-4xl sm:text-5xl font-normal text-paper leading-[1.06] tracking-[-0.025em]">
                And engineer <span className="text-cobaltLight">yours.</span>
              </p>
              <p className="text-base text-zinc-300 leading-relaxed">
                Senior core leadership paired with elastic specialist teams,
                taking your software from discovery to clean repository handover.
              </p>
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm shadow-sm transition-colors"
                >
                  Start a conversation
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/7] w-full rounded-xl overflow-hidden border border-slateBorder">
              <Image
                src="/images/studio-craft.jpg"
                alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
