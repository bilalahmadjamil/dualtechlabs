import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Technology",
  description:
    "Our verified engineering stack, performance standards, and architectural principles.",
};

const stackGroups = [
  {
    index: "01",
    category: "Frontend & Product UI",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "WCAG 2.1 AA"],
  },
  {
    index: "02",
    category: "Backend & Data",
    items: ["Node.js", "Python / FastAPI", "PostgreSQL", "Redis", "REST & GraphQL"],
  },
  {
    index: "03",
    category: "AI & Automation",
    items: ["OpenAI & Gemini APIs", "RAG Pipelines", "Vector Search", "Evaluation Harnesses"],
  },
  {
    index: "04",
    category: "Cloud & Delivery",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "Playwright E2E"],
  },
];

export default function TechnologyPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            Technology
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mt-4 mb-6 leading-[1.08]">
            Boringly reliable where it counts. Modern where it matters.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl">
            We choose battle-tested technologies with strong ecosystems, type
            safety, and long-term hiring availability—so your product never
            depends on obscure frameworks.
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-zinc-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-900/10">
          {stackGroups.map((group) => (
            <div
              key={group.category}
              className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline"
            >
              <span className="md:col-span-2 font-mono text-xs text-cobalt">
                {group.index}
              </span>
              <h2 className="md:col-span-4 font-serif text-2xl sm:text-3xl font-normal text-ink">
                {group.category}
              </h2>
              <div className="md:col-span-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink">
                {group.items.map((item) => (
                  <span key={item}>· {item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
