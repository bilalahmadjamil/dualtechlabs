import type { Metadata } from "next";
import { TechnologyVisual } from "@/components/PageVisuals";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Our verified engineering stack, performance standards, and architectural principles.",
};

const stackGroups = [
  {
    category: "Frontend and Product UI",
    summary:
      "Accessible, server-first interfaces built for fast initial paint and long-term maintainability.",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "WCAG 2.1 AA"],
  },
  {
    category: "Backend and Data",
    summary:
      "Strongly typed APIs and relational storage with clear schema migrations and predictable latency.",
    items: ["Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "REST & GraphQL"],
  },
  {
    category: "AI and Automation",
    summary:
      "Production AI workflows grounded in schema validation, retrieval accuracy, and evaluation suites.",
    items: ["OpenAI & Gemini APIs", "RAG Pipelines", "Vector Search", "Evaluation Harnesses"],
  },
  {
    category: "Cloud and Delivery",
    summary:
      "Reproducible infrastructure, automated browser verification, and clean repository handover.",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Playwright E2E"],
  },
];

export default function TechnologyPage() {
  return (
    <div className="bg-white text-ink">
      {/* ARCHITECTURAL GRID EDITORIAL HEADER */}
      <section className="py-14 sm:py-20 bg-white architectural-grid border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink leading-[1.08]">
              Boringly reliable where it counts. Modern where it matters.
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed">
              We choose battle-tested technologies with strong ecosystems, type
              safety, and long-term hiring availability so your product never
              depends on obscure frameworks.
            </p>
          </div>
        </div>
      </section>

      {/* 2x2 BENTO STACK MATRIX (HORIZONTAL SNAP RAIL ON MOBILE) */}
      <section className="py-12 sm:py-20 bg-paper/40 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex md:grid md:grid-cols-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-6 max-w-full pb-2 md:pb-0">
            {stackGroups.map((group, idx) => (
              <article
                key={group.category}
                className="min-w-[84%] sm:min-w-[60%] md:min-w-0 snap-start rounded-xl overflow-hidden card-elevated flex flex-col justify-between"
              >
                <div className="p-5 sm:p-6 bg-paper/70 border-b border-zinc-200/80">
                  <TechnologyVisual index={idx} />
                </div>
                <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                      {group.category}
                    </h2>
                    <p className="text-sm text-inkMuted leading-relaxed">
                      {group.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-zinc-200/80">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-md bg-paper text-xs font-medium text-ink border border-zinc-200/80"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
