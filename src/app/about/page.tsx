import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "DualTech Labs is a product engineering studio built on senior core leadership and elastic, project-specific delivery teams.",
};

const principles = [
  {
    index: "01",
    title: "Senior-Led From Day One",
    description:
      "Every engagement is led directly by our core engineering and product leadership—never handed off to unvetted juniors after kickoff.",
  },
  {
    index: "02",
    title: "Elastic Project Teams",
    description:
      "We maintain a lean core team and assemble specialized engineers, designers, or AI practitioners when a project's scope genuinely requires them.",
  },
  {
    index: "03",
    title: "Proprietary Product Mindset",
    description:
      "Because we build our own software products, we treat client systems with the same long-term maintainability, performance, and cost discipline.",
  },
  {
    index: "04",
    title: "Hybrid IP & Honest Claims",
    description:
      "Clients own their commissioned deliverables and agreed IP; DualTech Labs retains its own ventures. Zero fabricated clients, logos, or headcount.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            About DualTech Labs
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mt-4 mb-6 leading-[1.08]">
            A product engineering company built for clarity and execution.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl">
            DualTech Labs operates with two equal mandates: building
            proprietary software and AI products, and helping ambitious
            businesses build theirs. We combine the architectural rigor of a
            product company with the flexibility of a specialized studio.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-zinc-900/15">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
              Operating Structure
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mt-2 mb-3">
              How we structure our teams
            </h2>
            <p className="text-inkMuted leading-relaxed">
              Our model is intentionally lean: a core team owns delivery
              leadership, system architecture, and quality standards, while
              dedicated project-specific specialists join when scope requires.
            </p>
          </div>

          <div className="divide-y divide-zinc-900/10">
            {principles.map((p) => (
              <div
                key={p.title}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 font-mono text-xs text-cobalt">
                  {p.index}
                </span>
                <h3 className="md:col-span-4 font-serif text-2xl font-normal text-ink">
                  {p.title}
                </h3>
                <p className="md:col-span-6 text-sm text-inkMuted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-paper text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-6">
            Want to work directly with our core team?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
          >
            Book a Discovery Call
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
