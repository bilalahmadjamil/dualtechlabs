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
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Our Approach
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            Disciplined engineering, transparent cadence.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            Great software is the result of clear architectural decisions made
            early, tight feedback loops, and zero tolerance for unnecessary
            complexity.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {phases.map((item) => (
            <div
              key={item.phase}
              className="rounded-2xl border border-slate-200 bg-paper p-7 sm:p-8 flex flex-col sm:flex-row sm:items-start gap-6"
            >
              <div className="shrink-0">
                <span className="inline-block font-mono text-xs font-bold text-cobalt bg-cobalt/10 px-3 py-1.5 rounded-lg">
                  PHASE {item.phase}
                </span>
                <p className="font-mono text-[11px] text-inkMuted mt-2">
                  {item.timeline}
                </p>
              </div>
              <div>
                <h2 className="font-grotesque text-xl font-bold text-ink mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-paper text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-grotesque text-2xl sm:text-3xl font-bold text-ink mb-4">
            Ready to scope your next release?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-white text-sm font-medium transition-colors"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
