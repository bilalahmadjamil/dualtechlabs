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
      "Server-first interfaces engineered for fast initial paint, strict type safety, and accessible keyboard navigation.",
    specs: [
      { name: "Next.js (App Router) & React", note: "Hybrid static/dynamic rendering with minimal client bundle." },
      { name: "TypeScript & Tailwind CSS", note: "End-to-end type safety and consistent design tokens." },
      { name: "WCAG 2.1 AA Baseline", note: "Verified focus management, contrast, and semantic landmarks." },
    ],
  },
  {
    category: "Backend and Data",
    summary:
      "Strongly typed APIs and relational storage with clear schema migrations and predictable latency.",
    specs: [
      { name: "Node.js & Python / FastAPI", note: "Typed REST/RPC services matched to domain workload." },
      { name: "PostgreSQL & Redis", note: "Relational integrity, row-level isolation, and low-latency caching." },
      { name: "Schema Migrations", note: "Versioned, reversible database changes across environments." },
    ],
  },
  {
    category: "AI and Automation",
    summary:
      "Production AI workflows grounded in schema validation, retrieval accuracy, and evaluation suites.",
    specs: [
      { name: "OpenAI & Gemini APIs", note: "Structured JSON outputs with strict schema validation." },
      { name: "RAG & Vector Search", note: "Source-grounded retrieval with verifiable inline citations." },
      { name: "Evaluation Harnesses", note: "Automated accuracy and latency regression checks before release." },
    ],
  },
  {
    category: "Cloud and Delivery",
    summary:
      "Reproducible infrastructure, automated browser verification, and clean repository handover.",
    specs: [
      { name: "AWS, Vercel & Docker", note: "Containerized or edge deployments sized to actual traffic." },
      { name: "GitHub Actions CI", note: "Automated lint, typecheck, and production build gates." },
      { name: "Playwright E2E", note: "Browser verification across desktop, tablet, and mobile viewports." },
    ],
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

      {/* EDITORIAL ARCHITECTURAL SPECIFICATION ROWS (ZERO PILL OVERLOAD) */}
      <section className="py-12 sm:py-16 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-200">
          {stackGroups.map((group, idx) => (
            <article
              key={group.category}
              className="py-10 sm:py-14 first:pt-2 last:pb-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-lg overflow-hidden border border-zinc-200/80 bg-paper/70 p-3">
                  <TechnologyVisual index={idx} />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink pt-1">
                  {group.category}
                </h2>
                <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                  {group.summary}
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-zinc-200/80 border-t lg:border-t-0 border-zinc-200/80">
                {group.specs.map((spec) => (
                  <div
                    key={spec.name}
                    className="py-4 sm:py-5 first:pt-4 lg:first:pt-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-ink shrink-0 sm:w-52">
                      {spec.name}
                    </h3>
                    <p className="text-sm text-inkMuted leading-relaxed">
                      {spec.note}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
