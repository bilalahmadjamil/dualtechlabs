"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";

export function HomeServicesShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = servicesData[activeIdx];

  return (
    <div className="space-y-8">
      {/* DESKTOP (lg+): INTERACTIVE WORK & CO / VENTION EDITORIAL INDEX + FRAMED GALLERY PLATE */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
          {servicesData.map((service, idx) => {
            const isActive = idx === activeIdx;
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                className={`group flex items-start justify-between gap-6 py-6 px-3 transition-colors ${
                  isActive ? "bg-paper/70" : "hover:bg-paper/40"
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`font-serif italic text-lg shrink-0 transition-colors ${
                      isActive ? "text-cobalt" : "text-inkMuted"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="space-y-1.5">
                    <h3
                      className={`font-serif text-2xl font-normal transition-colors ${
                        isActive ? "text-cobalt" : "text-ink group-hover:text-cobalt"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-sm text-inkMuted leading-relaxed line-clamp-2">
                      {service.summary}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                    isActive
                      ? "text-cobalt translate-x-0.5 -translate-y-0.5"
                      : "text-inkMuted group-hover:text-cobalt"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-5">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm bg-paper">
            <Image
              key={active.slug}
              src={active.imageSrc}
              alt={active.imageAlt}
              fill
              priority
              className="object-cover transition-opacity duration-300"
              sizes="(max-width: 1280px) 45vw, 560px"
            />
          </div>
          <div className="flex items-start justify-between gap-6 px-1">
            <div className="space-y-1">
              <p className="text-xs font-medium text-cobalt">
                {active.shortTitle}
              </p>
              <p className="text-sm text-inkMuted leading-relaxed">
                {active.outcome}
              </p>
            </div>
            <Link
              href={`/services/${active.slug}`}
              className="shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-cobalt transition-colors min-h-[44px]"
            >
              Details
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET (< lg): COMPACT HORIZONTAL SNAP-SCROLL GALLERY CARDS */}
      <div className="flex lg:hidden overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 max-w-full pb-2">
        {servicesData.map((service, idx) => (
          <Link
            key={service.slug}
            href={`/services/${service.slug}`}
            className="group min-w-[82%] sm:min-w-[58%] snap-start rounded-xl overflow-hidden card-elevated flex flex-col"
          >
            <div className="relative aspect-[16/10] w-full border-b border-zinc-200/80 bg-paper">
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 82vw, 58vw"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="font-serif italic text-sm text-cobalt block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-normal text-ink group-hover:text-cobalt transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {service.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cobalt">
                Explore discipline
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
