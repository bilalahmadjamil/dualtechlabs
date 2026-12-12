import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Our verified engineering stack, performance standards, and architectural principles.",
};

const stackGroups = [
  {
    category: "Frontend & Product UI",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "WCAG 2.1 AA"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "REST & GraphQL"],
  },
  {
    category: "AI & Automation",
    items: ["OpenAI & Gemini APIs", "RAG Pipelines", "Vector Search", "Evaluation Harnesses"],
  },
  {
    category: "Cloud & Delivery",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Automated Testing"],
  },
];

export default function TechnologyPage() {
  return (
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Technology
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            Boringly reliable where it counts. Modern where it matters.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            We choose battle-tested technologies with strong ecosystems, type
            safety, and long-term hiring availability—so your product never
            depends on obscure frameworks.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-paper p-7 space-y-4"
            >
              <h2 className="font-grotesque text-xl font-bold text-ink">
                {group.category}
              </h2>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
