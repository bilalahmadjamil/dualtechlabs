import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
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
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | DUALTECH LABS`,
      description: service.summary,
      url: `/services/${service.slug}`,
      images: [
        {
          url: service.imageSrc,
          alt: service.imageAlt,
        },
      ],
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const isObsidian = service.headerTheme === "obsidian";
  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-white text-ink">
      {/* 1. TAILORED HEADER (LIGHT OR OBSIDIAN BY DISCIPLINE) */}
      <section
        className={`py-12 sm:py-16 border-b ${
          isObsidian
            ? "bg-obsidian text-paper border-slateBorder"
            : "bg-white text-ink border-zinc-200/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <Link
              href="/services"
              className={`inline-flex items-center gap-1.5 text-xs font-medium min-h-[44px] transition-colors ${
                isObsidian
                  ? "text-zinc-400 hover:text-paper"
                  : "text-inkMuted hover:text-ink"
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All services
            </Link>
            <h1
              className={`font-serif text-4xl sm:text-5xl font-normal leading-[1.08] ${
                isObsidian ? "text-paper" : "text-ink"
              }`}
            >
              {service.title}
            </h1>
            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl ${
                isObsidian ? "text-zinc-300" : "text-inkMuted"
              }`}
            >
              {service.summary}
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
              >
                {service.ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className={`relative rounded-xl overflow-hidden border shadow-sm aspect-[16/10] ${
                isObsidian
                  ? "border-slateBorder bg-slateSurface"
                  : "border-zinc-200 bg-paper"
              }`}
            >
              <Image
                src={service.imageSrc}
                alt={service.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM & WHY IT MATTERS */}
      <section className="py-12 sm:py-16 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-medium text-cobalt block">
              Why this matters
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink leading-snug">
              {service.problemHeadline}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-base text-inkMuted leading-relaxed">
              {service.problemBody}
            </p>
            <p className="text-sm text-ink border-l-2 border-cobalt pl-4 py-1.5 bg-paper/70 rounded-r">
              {service.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW WE EXECUTE IT — SEQUENCED METHODOLOGY (HORIZONTAL RAIL ON MOBILE) */}
      <section className="py-12 sm:py-16 bg-paper/45 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
            How we approach{" "}
            {service.shortTitle.startsWith("AI")
              ? "AI & automation"
              : service.shortTitle.toLowerCase()}
          </h2>
          <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-6 md:gap-10 max-w-full pb-2 md:pb-0">
            {service.approachSteps.map((step, idx) => (
              <div
                key={step.title}
                className="min-w-[82%] sm:min-w-[60%] md:min-w-0 snap-start border md:border-0 md:border-t border-zinc-200 rounded-xl md:rounded-none p-6 md:p-0 md:pt-6 bg-white md:bg-transparent space-y-2.5"
              >
                <span className="font-serif italic text-lg text-cobalt block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl font-normal text-ink">
                  {step.title}
                </h3>
                <p className="text-sm text-inkMuted leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DELIVERABLES, IDEAL FIT & STACK — EDITORIAL SPREAD */}
      <section className="py-14 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
              What is delivered
            </h2>
            <ul className="divide-y divide-zinc-200/80 border-t border-b border-zinc-200/80">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-3.5 flex items-start gap-3 text-sm sm:text-base text-ink"
                >
                  <Check className="w-4 h-4 text-cobalt shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                Best suited for
              </h2>
              <ul className="space-y-2.5">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="text-sm sm:text-base text-inkMuted flex items-start gap-2.5"
                  >
                    <span className="text-cobalt font-bold">·</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-medium text-inkMuted mb-2">
                  Typical engagement
                </h3>
                <p className="text-sm text-ink leading-relaxed">
                  {service.typicalEngagement}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-medium text-inkMuted mb-2">
                  Core technologies
                </h3>
                <p className="text-sm text-ink leading-relaxed">
                  {service.stack.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OTHER DISCIPLINES */}
      <section className="py-12 sm:py-16 bg-paper/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl sm:text-2xl font-normal text-ink">
              Other engineering disciplines
            </h2>
            <Link
              href="/services"
              className="text-xs font-medium text-cobalt hover:text-cobaltHover inline-flex items-center gap-1"
            >
              All services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 max-w-full pb-2 md:pb-0">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="group min-w-[78%] sm:min-w-[50%] md:min-w-0 snap-start rounded-xl p-5 card-elevated flex items-center justify-between gap-4"
              >
                <span className="font-serif text-lg text-ink group-hover:text-cobalt transition-colors">
                  {other.shortTitle}
                </span>
                <ArrowUpRight className="w-4 h-4 text-inkMuted group-hover:text-cobalt shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
