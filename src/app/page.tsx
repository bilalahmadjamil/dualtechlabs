import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { ProblemToProduct } from "@/components/ProblemToProduct";
import { HeroSignalCanvas } from "@/components/HeroSignalCanvas";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <div className="bg-paper text-ink">
      {/* 1. MONUMENTAL EDITORIAL HERO */}
      <section className="border-b border-zinc-900/15 architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-24">
          <div className="pb-12 sm:pb-16 border-b border-zinc-900/15">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] text-cobalt mb-6">
              01 · Technology Products &amp; Engineering
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[5.25rem] font-normal tracking-[-0.03em] text-ink leading-[0.98] max-w-5xl">
              We build our own products.{" "}
              <span className="italic text-cobalt">
                And help ambitious teams build theirs.
              </span>
            </h1>
          </div>

          <div className="pt-10 sm:pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <p className="text-base sm:text-lg text-inkMuted leading-relaxed">
                DualTech Labs operates with two equal mandates: creating
                proprietary software and AI products, and partnering with
                businesses to take complex ideas from discovery to production.
              </p>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm shadow-sm transition-colors"
                >
                  Book a Discovery Call
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-white hover:bg-paperAlt text-ink border border-zinc-300 font-medium text-sm transition-colors"
                >
                  Explore Capabilities
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <HeroSignalCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TWO EQUAL BUSINESS ARMS — EDITORIAL SPLIT WITH STRUCTURED SCOPE */}
      <section className="border-b border-zinc-900/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-900/10">
              <div className="py-12 sm:py-16 md:pr-14 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt font-semibold">
                      Arm 01 · Proprietary Ventures
                    </span>
                    <span className="font-mono text-[11px] text-inkMuted">
                      OWNED IP
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-4 leading-tight">
                    Products we build and own.
                  </h2>
                  <p className="text-inkMuted leading-relaxed mb-6">
                    We design, engineer, and operate our own software and AI
                    products. Operating real products keeps our engineering
                    standards grounded in production ownership—not theory.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-900/10 space-y-2">
                  <p className="font-mono text-xs text-ink">
                    · Independent product brands · CMS-gated public releases
                  </p>
                  <p className="font-mono text-[11px] text-inkMuted">
                    Public product showcase stays hidden until each venture
                    reaches its published milestone.
                  </p>
                </div>
              </div>

              <div className="py-12 sm:py-16 md:pl-14 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt font-semibold">
                      Arm 02 · Client Engineering
                    </span>
                    <span className="font-mono text-[11px] text-inkMuted">
                      HYBRID IP
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-4 leading-tight">
                    Systems we engineer for you.
                  </h2>
                  <p className="text-inkMuted leading-relaxed mb-6">
                    From early-stage product discovery to full-stack
                    engineering, AI workflows, and cloud architecture—we partner
                    with founders and growing businesses to ship software they
                    own outright.
                  </p>
                </div>
                <div className="pt-4 border-t border-zinc-900/10 space-y-2">
                  <p className="font-mono text-xs text-ink">
                    · Idea-to-production delivery · Full repository transfer
                  </p>
                  <p className="font-mono text-[11px] text-inkMuted">
                    Clients own commissioned deliverables; reusable internal
                    tooling is licensed transparently.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CORE SERVICES — EDITORIAL INDEX */}
      <section className="py-16 sm:py-24 bg-paper border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-900/15">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                  02 · Capabilities
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ink mt-2">
                  Outcome-led engineering across four disciplines.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors min-h-[44px]"
              >
                All service specifications
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-zinc-900/10">
            {servicesData.map((service, idx) => (
              <Reveal key={service.slug} delay={idx * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline hover:bg-white/80 transition-colors px-2"
                >
                  <div className="lg:col-span-3 font-mono text-xs text-inkMuted">
                    {service.eyebrow}
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink group-hover:text-cobalt transition-colors flex items-center gap-2">
                      {service.title}
                      <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </h3>
                  </div>
                  <div className="lg:col-span-5 space-y-3">
                    <p className="text-sm text-inkMuted leading-relaxed">
                      {service.summary}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-ink">
                      {service.stack.slice(0, 4).map((tech) => (
                        <span key={tech}>· {tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DELIVERY MODEL — SELECTIVE OBSIDIAN CONTRAST BAND */}
      <section className="py-16 sm:py-24 bg-obsidian text-paper architectural-grid-dark border-b border-slateBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
                  03 · Operating Model
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-paper">
                  Senior core leadership.{" "}
                  <span className="italic text-zinc-400">
                    On-demand specialist teams when scope requires.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  We do not claim an inflated permanent headcount. Our core team
                  owns product architecture, technical direction, and code
                  quality from day one—assembling vetted, project-specific
                  specialists only when the scope genuinely demands it.
                </p>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-paper underline underline-offset-4 hover:text-zinc-300 transition-colors min-h-[44px]"
                >
                  Read our operating principles
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-7 divide-y divide-slateBorder border-t border-b border-slateBorder">
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs text-zinc-400">
                    01
                  </span>
                  <h3 className="sm:col-span-4 font-serif text-xl text-paper">
                    Direct Accountability
                  </h3>
                  <p className="sm:col-span-6 text-sm text-zinc-400 leading-relaxed">
                    You work directly with the senior engineers architecting
                    your system—no account-manager handoffs.
                  </p>
                </div>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs text-zinc-400">
                    02
                  </span>
                  <h3 className="sm:col-span-4 font-serif text-xl text-paper">
                    Elastic Capacity
                  </h3>
                  <p className="sm:col-span-6 text-sm text-zinc-400 leading-relaxed">
                    Scale into specialized AI, design, or infrastructure sprints
                    without carrying permanent agency overhead.
                  </p>
                </div>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs text-zinc-400">
                    03
                  </span>
                  <h3 className="sm:col-span-4 font-serif text-xl text-paper">
                    Clean IP Handover
                  </h3>
                  <p className="sm:col-span-6 text-sm text-zinc-400 leading-relaxed">
                    Automated tests, CI/CD, and clear documentation so your
                    internal team can own every repository.
                  </p>
                </div>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-mono text-xs text-zinc-400">
                    04
                  </span>
                  <h3 className="sm:col-span-4 font-serif text-xl text-paper">
                    Honest Commitments
                  </h3>
                  <p className="sm:col-span-6 text-sm text-zinc-400 leading-relaxed">
                    No fabricated metrics, no invented client logos, and no
                    inflated claims—just verifiable engineering work.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. PROBLEM-TO-PRODUCT INTERACTIVE DEMONSTRATOR */}
      <section className="py-16 sm:py-24 bg-paper border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                04 · Problem → Product
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ink mt-2">
                How an ambiguous problem becomes production software.
              </h2>
              <p className="text-sm text-inkMuted mt-3 leading-relaxed">
                Interactive illustrative demonstration of our four-stage
                workflow across client product engineering and proprietary
                ventures.
              </p>
            </div>

            <ProblemToProduct />
          </Reveal>
        </div>
      </section>

      {/* 6. EDITORIAL CONVERSION BAND */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
              05 · Start a Conversation
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl font-normal text-ink mt-4 mb-6 leading-tight">
              Have a product problem worth solving{" "}
              <span className="italic text-cobalt">properly?</span>
            </h2>
            <p className="text-base sm:text-lg text-inkMuted max-w-2xl mx-auto mb-10">
              Tell us what you are building. You will speak directly with the
              engineering leadership who will scope and architect your system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper font-medium text-sm shadow-sm transition-colors"
              >
                Submit a Project Brief
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/approach"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3.5 rounded-lg bg-white hover:bg-paperAlt text-ink border border-zinc-300 font-medium text-sm transition-colors"
              >
                Read Our Approach
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
