import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutElasticTeamVisual } from "@/components/PageVisuals";

export const metadata: Metadata = {
  title: "About",
  description:
    "DualTech Labs is a product engineering studio built on senior core leadership and elastic, project-specific delivery teams.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | DUALTECH LABS",
    description:
      "DualTech Labs is a product engineering studio built on senior core leadership and elastic, project-specific delivery teams.",
    url: "/about",
  },
};

const principles = [
  {
    title: "Senior-led from day one",
    description:
      "Every engagement is led directly by our core engineering and product leadership, never handed off to unvetted juniors after kickoff.",
  },
  {
    title: "Elastic project teams",
    description:
      "We maintain a lean core team and bring in specialized engineers, designers, or AI practitioners only when a project's scope genuinely requires them.",
  },
  {
    title: "Proprietary product mindset",
    description:
      "Because we build and operate our own software products, we treat client systems with the same long-term maintainability and cost discipline.",
  },
  {
    title: "Hybrid IP and honest claims",
    description:
      "Clients own their commissioned deliverables and agreed intellectual property, while DualTech Labs retains its own ventures. Zero fabricated clients, logos, or headcount.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      {/* ASYMMETRIC GALLERY COVER */}
      <section className="py-12 sm:py-16 border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
              A product engineering company built for clarity and execution.
            </h1>
            <p className="text-base text-inkMuted leading-relaxed">
              DualTech Labs operates with two equal mandates: building
              proprietary software and AI products, and helping ambitious
              businesses build theirs.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
              <Image
                src="/images/studio-craft.jpg"
                alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ELASTIC OPERATING MODEL DIAGRAM BAND */}
      <section className="py-12 sm:py-16 bg-paper/60 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              How we structure our teams
            </h2>
            <p className="text-base text-inkMuted leading-relaxed">
              Our model is intentionally lean: a core team owns delivery
              leadership, system architecture, and quality standards, while
              dedicated project-specific specialists join when scope requires.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden shadow-sm">
              <AboutElasticTeamVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SWISS-EDITORIAL NUMBERED PRINCIPLES (HORIZONTAL SNAP RAIL ON MOBILE, OPEN GRID ON DESKTOP) */}
      <section className="py-14 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex md:grid md:grid-cols-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-6 md:gap-x-14 md:gap-y-12 max-w-full pb-2 md:pb-0">
            {principles.map((p, idx) => (
              <div
                key={p.title}
                className="min-w-[84%] sm:min-w-[60%] md:min-w-0 snap-start border md:border-0 md:border-t border-zinc-200 rounded-xl md:rounded-none p-6 md:p-0 md:pt-7 space-y-3 bg-white"
              >
                <span className="font-serif italic text-xl text-cobalt block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base text-inkMuted leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-paper/40 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink mb-6">
            Want to work directly with our core team?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
          >
            Start a conversation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
