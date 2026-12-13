import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlueprintVisual } from "@/components/PageVisuals";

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
    <div className="bg-white text-ink">
      {/* GALLERY BANNER COVER */}
      <section className="py-12 sm:py-16 border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink leading-[1.08]">
              Architectural blueprints and lab focus.
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed">
              We do not fabricate case studies or invent client logos. Below are
              the core system architectures we build around; verified client work
              and published ventures appear only when formally released.
            </p>
          </div>

          <div className="relative aspect-[21/8] sm:aspect-[21/6] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
            <Image
              src="/images/hero-editorial.jpg"
              alt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* 3 GALLERY SHOWCASE CARDS (HORIZONTAL SNAP RAIL ON MOBILE, 3-COL ON DESKTOP) */}
      <section className="py-12 sm:py-20 bg-paper/40 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar gap-6 max-w-full pb-2 lg:pb-0">
            {blueprints.map((item, idx) => (
              <article
                key={item.title}
                className="min-w-[85%] sm:min-w-[65%] lg:min-w-0 snap-start rounded-xl overflow-hidden card-elevated flex flex-col"
              >
                <div className="h-40 w-full border-b border-zinc-200/80 bg-paper">
                  <BlueprintVisual index={idx} />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <span className="inline-block text-xs font-medium text-cobalt">
                      {item.status}
                    </span>
                    <h2 className="font-serif text-2xl font-normal text-ink">
                      {item.title}
                    </h2>
                    <p className="text-sm text-inkMuted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-ink pt-4 border-t border-zinc-200/80">
                    {item.highlights.map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white text-center">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
        >
          Discuss your architecture
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
