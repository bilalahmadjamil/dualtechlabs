import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ProblemToProduct } from "@/components/ProblemToProduct";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <div className="bg-paper text-ink">
      {/* 1. HERO — CONCEPT A: EDITORIAL MONUMENT + FULL-BLEED TACTILE ANCHOR */}
      <section className="border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-24 sm:pb-24">
          <div className="max-w-5xl">
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.75rem] font-normal tracking-[-0.03em] text-ink leading-[1.03] mb-8">
              We build our own software products, and engineer{" "}
              <span className="italic text-cobalt">
                ambitious products for clients.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-inkMuted leading-relaxed max-w-2xl mb-10">
              DualTech Labs is a product engineering studio. We take complex
              ideas from early discovery through architecture, interface design,
              and production release.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-14 sm:mb-16">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm transition-colors"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-cobalt transition-colors min-h-[44px]"
              >
                Explore services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative w-full aspect-[16/9] max-h-[560px] overflow-hidden border border-zinc-900/10 bg-paperAlt">
            <Image
              src="/images/hero-editorial.jpg"
              alt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
          </div>
        </div>
      </section>

      {/* 2. TWO MANDATES — CALM EDITORIAL SPLIT */}
      <section className="border-b border-zinc-900/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-900/10">
              <div className="py-14 sm:py-20 md:pr-14 space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-tight">
                  Products we build and own.
                </h2>
                <p className="text-base text-inkMuted leading-relaxed">
                  We develop and operate our own software and AI ventures.
                  Running products in production keeps our engineering standards
                  grounded in real operational ownership rather than theory.
                </p>
                <p className="text-sm text-inkMuted pt-2">
                  Our public product catalog is database-driven and remains
                  hidden until each venture reaches its published release.
                </p>
              </div>

              <div className="py-14 sm:py-20 md:pl-14 space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink leading-tight">
                  Systems we engineer for you.
                </h2>
                <p className="text-base text-inkMuted leading-relaxed">
                  We partner with founders and growing businesses to design,
                  architect, and ship custom software, AI workflows, and cloud
                  platforms built for long-term maintainability.
                </p>
                <p className="text-sm text-inkMuted pt-2">
                  Clients own their commissioned deliverables and agreed
                  intellectual property, while reusable internal tooling is
                  licensed transparently.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CAPABILITIES — ASYMMETRIC STICKY LEFT + HAIRLINE RIGHT */}
      <section className="py-16 sm:py-24 bg-paper border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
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

              <div className="lg:col-span-8 divide-y divide-zinc-900/10 border-t border-b border-zinc-900/10">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group py-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 hover:bg-white/70 transition-colors px-3"
                  >
                    <div className="space-y-2 max-w-xl">
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink group-hover:text-cobalt transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-inkMuted leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-inkMuted group-hover:text-cobalt transition-colors shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. HOW WE WORK — INTERACTIVE DEMONSTRATION */}
      <section className="py-16 sm:py-24 bg-paper border-b border-zinc-900/10">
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
      <section className="py-16 sm:py-24 bg-obsidian text-paper border-b border-slateBorder">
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
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-slateBorder">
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
      <section className="py-20 sm:py-28 bg-white">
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
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm transition-colors"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/approach"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-paper hover:bg-paperAlt text-ink border border-zinc-300 font-medium text-sm transition-colors"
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
