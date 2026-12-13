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
    <div className="bg-paper text-ink">
      <section className="border-b border-zinc-900/10 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mb-6 leading-[1.08]">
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
              key={item.title}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <div className="md:col-span-3">
                <p className="text-xs font-medium text-cobalt">
                  {item.timeline}
                </p>
              </div>
              <h2 className="md:col-span-4 font-serif text-2xl sm:text-3xl font-normal text-ink">
                {item.title}
              </h2>
              <p className="md:col-span-5 text-sm sm:text-base text-inkMuted leading-relaxed">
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
            Start a conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
