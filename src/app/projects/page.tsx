import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageCover } from "@/components/PageCover";

export const metadata: Metadata = {
  title: "Capabilities & Blueprints",
  description:
    "Proprietary lab initiatives and architectural blueprints engineered by DualTech Labs.",
};

const blueprints = [
  {
    status: "CMS-gated release",
    title: "Internal Product R&D",
    description:
      "DualTech Labs actively designs and ships its own software products. Public product listings remain hidden until each venture reaches its published release milestone.",
    highlights: [
      "Edge-first Next.js and TypeScript architecture",
      "Automated CI/CD and observability pipelines",
      "WCAG 2.1 AA verified design systems",
    ],
  },
  {
    status: "Illustrative pattern",
    title: "Multi-Tenant B2B SaaS Foundation",
    description:
      "A production-ready architectural pattern for B2B platforms requiring strict tenant isolation, role-based access control, audit logs, and predictable billing.",
    highlights: [
      "Row-level data isolation and access control",
      "Type-safe API contracts",
      "Sub-second dashboard rendering",
    ],
  },
  {
    status: "Illustrative pattern",
    title: "Deterministic AI Document Pipeline",
    description:
      "Structured extraction and retrieval workflows engineered with evaluation suites, citation grounding, and human-in-the-loop review.",
    highlights: [
      "Schema-validated model outputs",
      "Latency and token cost guardrails",
      "Audit-ready source citations",
    ],
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-paper text-ink">
      <PageCover
        imageSrc="/images/hero-editorial.jpg"
        imageAlt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
        title="Architectural blueprints and lab focus."
        subtitle="We do not fabricate case studies or invent client logos. Below are the core system architectures we build around; verified client work and published ventures appear only when formally released."
      />

      <section className="bg-white border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-900/10">
          {blueprints.map((item) => (
            <div
              key={item.title}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-3">
                <span className="text-xs font-medium text-cobalt">
                  {item.status}
                </span>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                  {item.description}
                </p>
              </div>
              <ul className="lg:col-span-4 space-y-2 text-sm text-ink">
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
          Discuss your architecture
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
