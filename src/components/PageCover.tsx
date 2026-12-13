import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageCoverProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
  backHref?: string;
  backLabel?: string;
  imagePosition?: string;
  children?: React.ReactNode;
}

export function PageCover({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  backHref,
  backLabel,
  imagePosition = "object-right",
  children,
}: PageCoverProps) {
  return (
    <section className="relative overflow-hidden border-b border-zinc-900/10 py-16 sm:py-24">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className={`object-cover ${imagePosition}`}
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-[#F8F7F4]/[0.90] lg:bg-transparent lg:bg-gradient-to-r lg:from-[#F8F7F4] lg:via-[#F8F7F4]/90 lg:via-50% lg:to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {backHref && backLabel && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-inkMuted hover:text-ink mb-6 min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {backLabel}
            </Link>
          )}

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-ink mb-6 leading-[1.08]">
            {title}
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">{subtitle}</p>
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
