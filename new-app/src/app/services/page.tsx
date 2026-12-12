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
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Services
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            Engineering &amp; product capabilities built for production.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            We focus on four core disciplines where senior architecture, clean
            implementation, and business outcomes intersect.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {servicesData.map((service) => (
            <div
              key={service.slug}
              className="rounded-2xl border border-slate-200 bg-paper p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <span className="font-mono text-xs font-semibold text-cobalt">
                  {service.eyebrow}
                </span>
                <h2 className="font-grotesque text-2xl sm:text-3xl font-bold text-ink">
                  {service.title}
                </h2>
                <p className="text-inkMuted leading-relaxed">
                  {service.summary}
                </p>
                <p className="text-sm font-medium text-ink bg-white border border-slate-200 rounded-lg px-4 py-3">
                  Outcome: {service.outcome}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-cobaltHover transition-colors"
                  >
                    Explore {service.shortTitle} details
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-wider text-inkMuted">
                  Key Deliverables
                </h3>
                <ul className="space-y-2.5">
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
