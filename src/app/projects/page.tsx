import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "Capabilities & Projects",
  description:
    "Proprietary lab initiatives and architectural blueprints engineered by DualTech Labs.",
};

const blueprints = [
  {
    category: "PROPRIETARY LAB",
    title: "Internal Product R&D",
    status: "Active Development",
    description:
      "DualTech Labs actively designs and ships its own software products. Building our own products keeps our engineering, UX, and infrastructure standards grounded in real production ownership.",
    highlights: [
      "Edge-first Next.js & TypeScript architecture",
      "Automated CI/CD & observability pipelines",
      "WCAG 2.1 AA verified design systems",
    ],
  },
  {
    category: "ARCHITECTURAL BLUEPRINT",
    title: "Multi-Tenant B2B SaaS Foundation",
    status: "Client-Ready Pattern",
    description:
      "A production-ready blueprint for B2B platforms requiring strict tenant isolation, role-based access control, audit logs, and predictable billing integration.",
    highlights: [
      "Row-level data isolation & RBAC",
      "Type-safe API contracts",
      "Sub-second dashboard rendering",
    ],
  },
  {
    category: "ARCHITECTURAL BLUEPRINT",
    title: "Deterministic AI Document Pipeline",
    status: "Client-Ready Pattern",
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
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Capabilities &amp; Initiatives
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            Architectural blueprints &amp; lab initiatives.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            Below are the core system architectures and proprietary lab
            initiatives we build around. Verified client case studies will be
            published here as engagements conclude and permissions are granted.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {blueprints.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-paper p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-semibold text-cobalt">
                    {item.category}
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white border border-slate-200 text-inkMuted">
                    {item.status}
                  </span>
                </div>
                <h2 className="font-grotesque text-xl font-bold text-ink mb-3">
                  {item.title}
                </h2>
                <p className="text-sm text-inkMuted leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>
              <ul className="space-y-2 pt-4 border-t border-slate-200">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 font-mono text-xs text-ink"
                  >
                    <Layers className="w-3.5 h-3.5 text-cobalt shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto px-4 text-center mt-16">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-white text-sm font-medium transition-colors"
          >
            Discuss Your Architecture
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
