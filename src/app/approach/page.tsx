import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ApproachCadenceVisual } from "@/components/PageVisuals";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How DualTech Labs turns ambiguous product problems into resilient, production-grade software.",
  alternates: {
    canonical: "/approach",
  },
  openGraph: {
    title: "Our Approach | DUALTECH LABS",
    description:
      "How DualTech Labs turns ambiguous product problems into resilient, production-grade software.",
    url: "/approach",
  },
};

const phases = [
  {
    title: "Discovery and technical scoping",
    timeline: "Week 1",
    summary:
      "We align on business goals, user workflows, and technical constraints, producing a concrete architecture brief and milestone roadmap before committing to a full build.",
  },
  {
    title: "System architecture and UX",
    timeline: "Weeks 2–3",
    summary:
      "Database schemas, API contracts, and accessible UI components are designed together so engineering and design never drift apart.",
  },
  {
    title: "Iterative engineering",
    timeline: "Weekly sprints",
    summary:
      "Continuous integration, automated testing, and live staging previews every week. You see working software rather than slide decks.",
  },
  {
    title: "Hardening and handover",
    timeline: "Launch and beyond",
    summary:
      "Performance tuning, security review, observability setup, and clear documentation so your internal team can operate and extend the system.",
  },
];

export default function ApproachPage() {
  return (
    <div className="bg-white text-ink">
      {/* DISTINCT DEEP OBSIDIAN EDITORIAL COVER */}
      <section className="py-12 sm:py-20 bg-obsidian text-paper border-b border-slateBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-paper leading-[1.08]">
              Disciplined engineering, transparent cadence.
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              Dependable software comes from sound architectural decisions made
              early, weekly staging releases, and disciplined scope control.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ApproachCadenceVisual />
          </div>
        </div>
      </section>

      {/* 4-COLUMN ARCHITECTURAL HAIRLINE TIMELINE ON DESKTOP, HORIZONTAL SNAP RAIL ON MOBILE */}
      <section className="py-12 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 lg:gap-0 lg:divide-x divide-zinc-200 max-w-full pb-2 lg:pb-0">
            {phases.map((item, idx) => (
              <article
                key={item.title}
                className="min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-start border lg:border-0 border-zinc-200/90 rounded-xl lg:rounded-none p-6 lg:px-8 lg:first:pl-0 lg:last:pr-0 lg:py-2 bg-white flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3">
                    <span className="font-serif italic text-base text-cobalt">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-inkMuted">
                      {item.timeline}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-normal text-ink leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-sm text-inkMuted leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-paper/40 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-6">
            Ready to scope your next release?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
          >
            Start a conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
