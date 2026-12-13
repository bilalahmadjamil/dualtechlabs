import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "DualTech Labs is a product engineering studio built on senior core leadership and elastic, project-specific delivery teams.",
};

const principles = [
  {
    title: "Senior-Led From Day One",
    description:
      "Every engagement is led directly by our core engineering and product leadership—never handed off to unvetted juniors after kickoff.",
  },
  {
    title: "Elastic Project Teams",
    description:
      "We maintain a lean core team and assemble specialized engineers, designers, or AI practitioners when a project's scope genuinely requires them.",
  },
  {
    title: "Proprietary Product Mindset",
    description:
      "Because we build our own software products, we treat client systems with the same long-term maintainability, performance, and cost discipline.",
  },
  {
    title: "Zero Inflated Claims",
    description:
      "We do not pretend to be a 200-person agency. We win on architectural clarity, execution speed, and direct accountability.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            About DualTech Labs
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            A product engineering studio built for clarity and execution.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            DualTech Labs exists to do two things exceptionally well: build
            proprietary software products and help ambitious businesses build
            theirs. We combine the architectural rigor of a product company
            with the flexibility of a specialized studio.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-grotesque text-3xl font-bold text-ink mb-3">
              How we structure our teams
            </h2>
            <p className="text-inkMuted leading-relaxed">
              Our model is intentionally lean: a core team owns delivery
              leadership, system architecture, and quality standards, while
              dedicated project-specific specialists join when the scope calls
              for deep domain capacity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-slate-200 bg-paper p-7 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-cobalt shrink-0" />
                  <h3 className="font-grotesque text-lg font-bold text-ink">
                    {p.title}
                  </h3>
                </div>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-grotesque text-2xl sm:text-3xl font-bold text-ink mb-4">
            Want to work directly with our core team?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-white text-sm font-medium transition-colors"
          >
            Book a Discovery Call
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
