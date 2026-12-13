import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Capabilities & Blueprints",
  description:
    "Proprietary lab initiatives and architectural blueprints engineered by DualTech Labs.",
};

const blueprints = [
  {
    category: "PROPRIETARY LAB",
    title: "Internal Product R&D",
    status: "CMS-Gated Release",
    description:
      "DualTech Labs actively designs and ships its own software products. Public product listings remain hidden until each venture reaches its published release milestone.",
    highlights: [
      "Edge-first Next.js & TypeScript architecture",
      "Automated CI/CD & observability pipelines",
      "WCAG 2.1 AA verified design systems",
    ],
  },
  {
    category: "CLIENT BLUEPRINT",
    title: "Multi-Tenant B2B SaaS Foundation",
    status: "Illustrative Pattern",
    description:
      "A production-ready architectural pattern for B2B platforms requiring strict tenant isolation, role-based access control, audit logs, and predictable billing.",
    highlights: [
      "Row-level data isolation & RBAC",
      "Type-safe API contracts",
      "Sub-second dashboard rendering",
    ],
  },
  {
    category: "CLIENT BLUEPRINT",
    title: "Deterministic AI Document Pipeline",
    status: "Illustrative Pattern",
    description:
      "Structured extraction and RAG knowledge workflows engineered with evaluation suites, citation grounding, and human-in-the-loop review.",
    highlights: [
      "Schema-validated LLM outputs",
      "Latency & token cost guardrails",
      "Audit-ready source citations",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            Capabilities &amp; Blueprints
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mt-4 mb-6 leading-[1.08]">
            Architectural blueprints &amp; lab focus.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl">
            We do not fabricate case studies or invent client logos. Below are
            the core system architectures we build around; verified client work
            and published ventures appear only when formally released.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-900/10">
          {blueprints.map((item) => (
            <div
              key={item.title}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-3 space-y-2">
                <span className="font-mono text-xs font-semibold text-cobalt block">
                  {item.category}
                </span>
                <span className="inline-block font-mono text-[11px] px-2.5 py-0.5 rounded bg-paperAlt border border-zinc-900/10 text-inkMuted">
                  {item.status}
                </span>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  {item.title}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {item.description}
                </p>
              </div>
              <ul className="lg:col-span-4 space-y-2 font-mono text-xs text-ink">
                {item.highlights.map((h) => (
                  <li key={h}>· {h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-paper text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
        >
          Discuss Your Architecture
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
