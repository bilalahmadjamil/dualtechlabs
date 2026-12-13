import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software engineering, AI systems & automation, product design & UX, and cloud platform architecture.",
};

export default function ServicesPage() {
  return (
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            Services
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mt-4 mb-6 leading-[1.08]">
            Engineering &amp; product capabilities built for production.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl mb-10">
            Outcome-led storytelling backed by technical depth across four core
            disciplines.
          </p>

          {/* Quick-Jump Discipline Index */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border border-zinc-900/15 bg-white divide-y sm:divide-y-0 sm:divide-x divide-zinc-900/10">
            {servicesData.map((s, i) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="p-4 hover:bg-paperAlt/60 transition-colors"
              >
                <span className="font-mono text-[10px] text-cobalt block">
                  0{i + 1}
                </span>
                <span className="font-serif text-sm sm:text-base text-ink mt-1 block">
                  {s.shortTitle}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-zinc-900/10">
          {servicesData.map((service) => (
            <div
              id={service.slug}
              key={service.slug}
              className="py-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start scroll-mt-20"
            >
              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-xs text-cobalt">
                  {service.eyebrow}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                  {service.title}
                </h2>
                <p className="text-inkMuted leading-relaxed">
                  {service.summary}
                </p>
                <p className="font-mono text-xs text-ink border-l-2 border-cobalt pl-3 py-1">
                  Outcome: {service.outcome}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors min-h-[44px]"
                  >
                    Explore {service.shortTitle} specification
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-zinc-900/10 pt-6 lg:pt-0 lg:pl-10 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-inkMuted">
                  Key Deliverables
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink"
                    >
                      <Check className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
