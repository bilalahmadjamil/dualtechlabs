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
    <div className="bg-paper text-ink">
      <section className="border-b border-zinc-900/10 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-inkMuted hover:text-ink mb-8 min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All services
          </Link>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mb-6 leading-[1.08]">
            {service.title}
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed max-w-3xl mb-8">
            {service.summary}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
          >
            Scope a {service.shortTitle} project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white border-b border-zinc-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-900/10">
          <div className="pb-10 md:pb-0 md:pr-12 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              What we deliver
            </h2>
            <ul className="space-y-3.5">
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

          <div className="pt-10 md:pt-0 md:pl-12 space-y-8">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink mb-4">
                Ideal for
              </h2>
              <ul className="space-y-3">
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

            <div className="pt-6 border-t border-zinc-900/10">
              <h3 className="text-xs font-medium text-inkMuted mb-3">
                Core technologies
              </h3>
              <p className="text-sm text-ink">
                {service.stack.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
