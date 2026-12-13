import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/data/services";
import { ServiceVisual } from "@/components/PageVisuals";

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
    <div className="bg-white text-ink">
      <section className="py-12 sm:py-16 border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-inkMuted hover:text-ink min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All services
            </Link>
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed max-w-2xl">
              {service.summary}
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
              >
                Scope a {service.shortTitle} project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-zinc-200 bg-paper shadow-sm aspect-[16/10]">
              <ServiceVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-paper/40 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="rounded-xl p-6 sm:p-8 card-elevated space-y-5">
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

          <div className="rounded-xl p-6 sm:p-8 card-elevated space-y-8">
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

            <div className="pt-6 border-t border-zinc-200/80">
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
