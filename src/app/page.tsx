import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ProblemToProduct } from "@/components/ProblemToProduct";
import { Reveal } from "@/components/Reveal";
import { InteractiveHero } from "@/components/InteractiveHero";
import { MandateVisual, ServiceVisual } from "@/components/PageVisuals";

export default function HomePage() {
  return (
    <div className="bg-white text-ink">
      {/* 1. REIMAGINED INTERACTIVE EDITORIAL HERO */}
      <InteractiveHero />

      {/* 2. TWO MANDATES — FULL-BLEED 50/50 ARCHITECTURAL SPREAD ALIGNED WITH HERO SPLIT */}
      <section className="border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex md:grid md:grid-cols-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-5 md:gap-0 md:divide-x divide-zinc-200 max-w-full py-10 md:py-0">
              <div className="min-w-[85%] sm:min-w-[70%] md:min-w-0 snap-start border md:border-0 border-zinc-200/90 rounded-xl md:rounded-none p-6 md:py-16 md:pl-0 md:pr-14 space-y-6 bg-white">
                <div className="h-44 sm:h-48 w-full rounded-lg overflow-hidden border border-zinc-200/80 bg-paper">
                  <MandateVisual variant="owned" />
                </div>
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink leading-tight">
                    Products we build and own.
                  </h2>
                  <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                    We develop and operate our own software and AI ventures.
                    Running products in production keeps our engineering
                    decisions grounded in real operational ownership.
                  </p>
                  <p className="text-xs sm:text-sm text-inkMuted pt-1">
                    Our public product catalog is database-driven and remains
                    hidden until each venture reaches its published release.
                  </p>
                </div>
              </div>

              <div className="min-w-[85%] sm:min-w-[70%] md:min-w-0 snap-start border md:border-0 border-zinc-200/90 rounded-xl md:rounded-none p-6 md:py-16 md:pr-0 md:pl-14 space-y-6 bg-white">
                <div className="h-44 sm:h-48 w-full rounded-lg overflow-hidden border border-zinc-200/80 bg-paper">
                  <MandateVisual variant="client" />
                </div>
                <div className="space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink leading-tight">
                    Systems we engineer for you.
                  </h2>
                  <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                    We partner with founders and growing businesses to design,
                    architect, and ship custom software, AI workflows, and cloud
                    platforms that your team can operate cleanly.
                  </p>
                  <p className="text-xs sm:text-sm text-inkMuted pt-1">
                    Clients own their commissioned deliverables and agreed
                    intellectual property, while reusable internal tooling is
                    licensed transparently.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CAPABILITIES — STICKY INTRO + ELEVATED 2x2 VISUAL CARDS (HORIZONTAL RAIL ON MOBILE) */}
      <section className="py-12 sm:py-20 bg-paper/50 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-tight">
                  What we build
                </h2>
                <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                  Four focused disciplines where architecture, design, and
                  production engineering meet.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors min-h-[44px]"
                >
                  View all services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-8 flex lg:grid lg:grid-cols-2 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar gap-5 max-w-full pb-2 lg:pb-0">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group min-w-[82%] sm:min-w-[58%] lg:min-w-0 snap-start rounded-xl overflow-hidden card-elevated flex flex-col"
                  >
                    <div className="h-36 sm:h-40 w-full border-b border-zinc-200/80 bg-paper overflow-hidden">
                      <ServiceVisual slug={service.slug} />
                    </div>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink group-hover:text-cobalt transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-inkMuted leading-relaxed">
                          {service.summary}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-cobalt">
                        Explore discipline
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. HOW WE WORK — INTERACTIVE DEMONSTRATION */}
      <section className="py-12 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-10 space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                How an idea moves to production
              </h2>
              <p className="text-base text-inkMuted leading-relaxed">
                An illustrative look at our four-stage engineering cadence across
                client projects and our own ventures.
              </p>
            </div>

            <ProblemToProduct />
          </Reveal>
        </div>
      </section>

      {/* 5. OPERATING MODEL — SELECTIVE OBSIDIAN CONTRAST BAND */}
      <section className="py-12 sm:py-20 bg-obsidian text-paper border-b border-slateBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-paper">
                  Senior core leadership, scaled cleanly when scope requires.
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed">
                  We do not pretend to be a large agency with hundreds of
                  permanent staff. A dedicated core team owns system
                  architecture, product decisions, and delivery quality from day
                  one, bringing in vetted specialists only when a project needs
                  additional capacity.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-paper underline underline-offset-4 hover:text-zinc-300 transition-colors min-h-[44px]"
                >
                  About our studio
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slateBorder">
                  <Image
                    src="/images/studio-craft.jpg"
                    alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. CLOSING CONVERSION */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-ink mb-5 leading-tight">
              Have a product problem worth solving{" "}
              <span className="italic text-cobalt">properly?</span>
            </h2>
            <p className="text-base sm:text-lg text-inkMuted max-w-2xl mx-auto mb-9">
              Tell us what you are building. You will speak directly with the
              engineering leadership who will scope and architect your system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm shadow-sm transition-colors"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/approach"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-white hover:bg-paper text-ink border border-zinc-300 font-medium text-sm transition-colors"
              >
                Read our approach
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
