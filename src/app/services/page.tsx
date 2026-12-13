import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceVisual } from "@/components/PageVisuals";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software engineering, AI systems and automation, product design and UX, and cloud platform architecture.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white text-ink">
      {/* SPLIT 50/50 EDITORIAL COVER */}
      <section className="py-12 sm:py-16 border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-6 items-center">
          <div className="lg:col-span-7 lg:self-end space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink leading-[1.08]">
              Engineering and product capabilities built for production.
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed max-w-2xl">
              From initial domain modeling to production infrastructure, each
              discipline is led by senior engineers and product designers.
            </p>
          </div>

          <div className="lg:col-span-5 lg:row-span-2 lg:self-center">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
              <Image
                src="/images/cover-services.jpg"
                alt="Four modular architectural blocks in basalt charcoal, travertine, and oxidized terracotta"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:self-start flex overflow-x-auto no-scrollbar gap-2.5 pt-1 max-w-full">
            {servicesData.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="shrink-0 min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-lg border border-zinc-200 bg-paper/70 hover:border-cobalt hover:text-cobalt text-xs font-medium text-ink transition-colors"
              >
                {s.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ELEVATED 2x2 SERVICE CARDS (HORIZONTAL SNAP RAIL ON MOBILE) */}
      <section className="py-12 sm:py-20 bg-paper/40 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar gap-6 max-w-full pb-2 lg:pb-0">
            {servicesData.map((service) => (
              <article
                id={service.slug}
                key={service.slug}
                className="min-w-[86%] sm:min-w-[68%] lg:min-w-0 snap-start rounded-xl overflow-hidden card-elevated flex flex-col scroll-mt-24"
              >
                <div className="h-44 sm:h-48 w-full border-b border-zinc-200/80 bg-paper">
                  <ServiceVisual slug={service.slug} />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                      {service.title}
                    </h2>
                    <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                      {service.summary}
                    </p>
                    <p className="text-sm text-ink border-l-2 border-cobalt pl-3 py-1 bg-paper/60 rounded-r">
                      {service.typicalEngagement}
                    </p>
                    <ul className="space-y-2 pt-1">
                      {service.deliverables.slice(0, 3).map((item) => (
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

                  <div className="pt-4 border-t border-zinc-200/70">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors min-h-[44px]"
                    >
                      Explore {service.shortTitle}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
