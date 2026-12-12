import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/data/services";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-inkMuted hover:text-ink mb-8 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ALL SERVICES
          </Link>
          <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            {service.eyebrow}
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-6 leading-tight">
            {service.title}
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed mb-8">
            {service.summary}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-white text-sm font-medium transition-colors"
          >
            Scope a {service.shortTitle} Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-slate-200 bg-paper p-7 space-y-4">
            <h2 className="font-grotesque text-xl font-bold text-ink">
              What We Deliver
            </h2>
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

          <div className="rounded-2xl border border-slate-200 bg-paper p-7 space-y-6">
            <div>
              <h2 className="font-grotesque text-xl font-bold text-ink mb-3">
                Ideal For
              </h2>
              <ul className="space-y-2.5">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-inkMuted flex items-start gap-2"
                  >
                    <span className="text-cobalt font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200">
              <h3 className="font-mono text-xs uppercase tracking-wider text-inkMuted mb-3">
                Core Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded bg-white border border-slate-200 text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
