import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlueprintExplorer } from "@/components/BlueprintExplorer";

export const metadata: Metadata = {
  title: "Capabilities & Blueprints",
  description:
    "Proprietary lab initiatives and architectural blueprints engineered by DualTech Labs.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Capabilities & Blueprints | DUALTECH LABS",
    description:
      "Proprietary lab initiatives and architectural blueprints engineered by DualTech Labs.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="bg-white text-ink">
      {/* GALLERY BANNER COVER */}
      <section className="py-12 sm:py-16 border-b border-zinc-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink leading-[1.08]">
              Architectural blueprints and lab focus.
            </h1>
            <p className="text-base sm:text-lg text-inkMuted leading-relaxed">
              We do not fabricate case studies or invent client logos. Inspect
              the core system architectures we build around below; verified
              client engagements and published ventures appear only when formally
              released.
            </p>
          </div>

          <div className="relative aspect-[21/8] sm:aspect-[21/6] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
            <Image
              src="/images/hero-editorial.jpg"
              alt="Interlocking basalt charcoal and oxidized terracotta monoliths on warm travertine"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* INTERACTIVE ARCHITECTURAL BLUEPRINT EXPLORER */}
      <section className="py-12 sm:py-20 bg-paper/40 border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlueprintExplorer />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4 space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            Need a similar architecture for your product?
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
          >
            Discuss your architecture
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
