import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How DualTech Labs turns ambiguous product problems into resilient, production-grade software.",
};

const phases = [
  {
    phase: "01",
    title: "Discovery & Technical Scoping",
    timeline: "Week 1",
    summary:
      "We align on business goals, user workflows, and technical constraints—producing a concrete architecture brief and milestone roadmap before committing to full build.",
  },
  {
    phase: "02",
    title: "System Architecture & UX",
    timeline: "Weeks 2–3",
    summary:
      "Database schemas, API contracts, and WCAG-verified UI components are designed together so engineering and design never drift apart.",
  },
  {
    phase: "03",
    title: "Iterative Engineering",
    timeline: "Weekly Sprints",
    summary:
      "Continuous integration, automated testing, and live staging previews every week. You see real working software, not slide decks.",
  },
  {
    phase: "04",
    title: "Hardening & Handoff",
    timeline: "Launch & Beyond",
    summary:
      "Performance tuning, security review, observability setup, and clean documentation so your internal team can operate and extend the system.",
  },
];

export default function ApproachPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            Our Approach
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mt-4 mb-6 leading-[1.08]">
            Disciplined engineering, transparent cadence.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl">
            Great software is the result of clear architectural decisions made
            early, tight feedback loops, and zero tolerance for unnecessary
            complexity.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-zinc-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-900/10">
          {phases.map((item) => (
            <div
              key={item.phase}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs font-semibold text-cobalt">
                  PHASE {item.phase}
                </span>
                <p className="font-mono text-[11px] text-inkMuted mt-1">
                  {item.timeline}
                </p>
              </div>
              <h2 className="md:col-span-4 font-serif text-2xl sm:text-3xl font-normal text-ink">
                {item.title}
              </h2>
              <p className="md:col-span-5 text-sm text-inkMuted leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-paper text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-6">
            Ready to scope your next release?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
