import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { servicesData } from "@/data/services";

const processSteps = [
  {
    step: "01",
    title: "Discover & Scope",
    description:
      "We map business constraints, user workflows, and technical risks before writing production code—delivering a clear architecture brief and fixed milestone plan.",
  },
  {
    step: "02",
    title: "Architect & Design",
    description:
      "Senior engineers and product designers define the data model, API contracts, and WCAG-verified UI system in parallel.",
  },
  {
    step: "03",
    title: "Build & Verify",
    description:
      "Iterative weekly releases with automated tests, CI/CD previews, and direct access to the engineers shipping your product.",
  },
  {
    step: "04",
    title: "Ship & Scale",
    description:
      "Production hardening, Core Web Vitals optimization, observability, and clean documentation so your team owns every line.",
  },
];

const capabilities = [
  {
    tag: "PROPRIETARY LAB",
    title: "Internal Product R&D",
    description:
      "We build and operate our own software products—keeping our engineering standards sharp through real-world production ownership.",
    metrics: ["Zero-bloat architecture", "Edge-first performance"],
  },
  {
    tag: "CLIENT ARCHITECTURE",
    title: "B2B SaaS & Operations Platforms",
    description:
      "End-to-end design and engineering for founders and businesses replacing fragmented tools with unified, reliable software.",
    metrics: ["Type-safe full stack", "Role-based access & auditability"],
  },
  {
    tag: "APPLIED AI",
    title: "Deterministic AI Workflows",
    description:
      "Document extraction, RAG knowledge systems, and human-in-the-loop automation built with strict evaluation harnesses.",
    metrics: ["Measurable accuracy", "Cost & latency guardrails"],
  },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden architectural-grid border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-cobalt" />
              <span className="font-mono text-xs font-medium text-inkMuted tracking-wide uppercase">
                Software Product Engineering Studio
              </span>
            </div>

            <h1 className="font-grotesque text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink leading-[1.06] mb-6">
              Building proprietary software products and helping businesses{" "}
              <span className="font-serif italic font-normal text-cobalt">
                build theirs.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-inkMuted leading-relaxed max-w-2xl mb-10">
              DualTech Labs pairs senior product architecture with disciplined
              full-stack engineering. We design, build, and ship resilient
              digital products—without agency bloat or buzzword theater.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-white font-medium text-sm shadow-sm transition-colors"
              >
                Book a Discovery Call
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-ink border border-slate-300 font-medium text-sm transition-colors"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE SERVICES */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                Core Capabilities
              </span>
              <h2 className="font-grotesque text-3xl sm:text-4xl font-bold text-ink mt-2">
                Focused engineering, end to end.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors"
            >
              View all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {servicesData.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-slate-200 bg-paper p-7 hover:border-cobalt/50 hover:bg-white transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-inkMuted">
                    {service.eyebrow}
                  </span>
                  <h3 className="font-grotesque text-xl font-bold text-ink mt-2 mb-3 group-hover:text-cobalt transition-colors flex items-center justify-between">
                    {service.title}
                    <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm text-inkMuted leading-relaxed mb-6">
                    {service.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200/80">
                  {service.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-white border border-slate-200 text-inkMuted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FLEXIBLE DELIVERY MODEL */}
      <section className="py-20 sm:py-24 bg-obsidian text-white architectural-grid-dark border-b border-slateBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyanSignal">
                Delivery Model
              </span>
              <h2 className="font-grotesque text-3xl sm:text-4xl font-bold leading-tight">
                Senior core leadership.{" "}
                <span className="text-slate-400">
                  Elastic specialist teams when scope demands it.
                </span>
              </h2>
              <p className="text-slate-300 leading-relaxed">
                Traditional agencies sell you senior partners in the pitch and
                hand your codebase to junior generalists. We operate differently:
                a dedicated core team owns architecture, product quality, and
                delivery leadership from day one—assembling vetted,
                project-specific specialists only when the scope requires them.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyanSignal hover:text-white transition-colors"
                >
                  How our studio operates
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slateSurface border border-slateBorder p-6 space-y-3">
                <ShieldCheck className="w-6 h-6 text-cobaltLight" />
                <h3 className="font-grotesque font-bold text-lg">
                  Core Leadership
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Direct accountability for system architecture, code review,
                  and product decisions—no account-manager telephone game.
                </p>
              </div>
              <div className="rounded-2xl bg-slateSurface border border-slateBorder p-6 space-y-3">
                <Users className="w-6 h-6 text-cyanSignal" />
                <h3 className="font-grotesque font-bold text-lg">
                  Project-Specific Scale
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Flexible capacity for specialized AI, infrastructure, or
                  design sprints without carrying permanent overhead.
                </p>
              </div>
              <div className="rounded-2xl bg-slateSurface border border-slateBorder p-6 space-y-3">
                <Code2 className="w-6 h-6 text-cobaltLight" />
                <h3 className="font-grotesque font-bold text-lg">
                  Production Ownership
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Clean repositories, automated tests, and full IP handoff so
                  your internal team can take over seamlessly.
                </p>
              </div>
              <div className="rounded-2xl bg-slateSurface border border-slateBorder p-6 space-y-3">
                <Layers className="w-6 h-6 text-cyanSignal" />
                <h3 className="font-grotesque font-bold text-lg">
                  Transparent Cadence
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Weekly shipped milestones, staging previews, and clear scope
                  tracking from kickoff to launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROBLEM-TO-PRODUCT PROCESS */}
      <section className="py-20 sm:py-24 bg-paper border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
              How We Work
            </span>
            <h2 className="font-grotesque text-3xl sm:text-4xl font-bold text-ink mt-2">
              From ambiguous problem to production software.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-cobalt bg-cobalt/10 px-2.5 py-1 rounded">
                    STEP {item.step}
                  </span>
                  <h3 className="font-grotesque text-lg font-bold text-ink mt-4 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-inkMuted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SELECTED CAPABILITIES */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                Capabilities &amp; Lab Focus
              </span>
              <h2 className="font-grotesque text-3xl sm:text-4xl font-bold text-ink mt-2">
                Built for real-world operational load.
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cobalt hover:text-cobaltHover transition-colors"
            >
              Explore capabilities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-2xl border border-slate-200 bg-paperAlt/60 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-cobalt">
                    {cap.tag}
                  </span>
                  <h3 className="font-grotesque text-xl font-bold text-ink mt-2 mb-3">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-inkMuted leading-relaxed mb-6">
                    {cap.description}
                  </p>
                </div>
                <ul className="space-y-2 pt-4 border-t border-slate-200">
                  {cap.metrics.map((m) => (
                    <li
                      key={m}
                      className="flex items-center gap-2 font-mono text-xs text-ink"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cobalt shrink-0" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="py-20 sm:py-24 bg-paper architectural-grid">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Start a Conversation
          </span>
          <h2 className="font-grotesque text-3xl sm:text-4xl font-bold text-ink mt-3 mb-4">
            Have a product problem worth solving properly?
          </h2>
          <p className="text-base sm:text-lg text-inkMuted max-w-2xl mx-auto mb-8">
            Tell us what you are building. You will speak directly with the
            engineering leadership who will scope and architect your system.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-white font-medium text-sm shadow-sm transition-colors"
            >
              Scope Your Project
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/approach"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-ink border border-slate-300 font-medium text-sm transition-colors"
            >
              Read Our Approach
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
