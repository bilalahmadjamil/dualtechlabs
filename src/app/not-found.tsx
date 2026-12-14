import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28 bg-white text-ink">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <span className="font-mono text-xs uppercase tracking-widest text-cobalt block">
          404 — Page not found
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
          This route does not exist.
        </h1>
        <p className="text-base text-inkMuted leading-relaxed max-w-xl">
          The page you requested may have moved or been retired. You can return
          to the homepage, explore our engineering capabilities, or reach our
          team directly.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-300 bg-white hover:bg-paper text-ink text-sm font-medium transition-colors"
          >
            Contact our team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
