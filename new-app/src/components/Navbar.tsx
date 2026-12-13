"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { DiscoveryModal } from "./DiscoveryModal";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/projects", label: "Capabilities" },
  { href: "/technology", label: "Technology" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  function openModal(fromMobile = false) {
    if (fromMobile) {
      setMobileOpen(false);
      modalTriggerRef.current = hamburgerRef.current;
    } else {
      modalTriggerRef.current = document.activeElement as HTMLElement | null;
    }
    setModalOpen(true);
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b border-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="min-h-[44px] inline-flex items-center py-1"
            aria-label="DualTech Labs Home"
          >
            <Logo size={28} />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-2 min-h-[44px] inline-flex items-center text-sm font-medium transition-colors ${
                    isActive
                      ? "text-cobalt"
                      : "text-inkMuted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/contact"
              className="text-sm font-medium text-inkMuted hover:text-ink transition-colors min-h-[44px] inline-flex items-center px-2"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => openModal(false)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 border border-zinc-600 text-ink hover:border-ink transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-zinc-900/10 bg-paper px-4 py-5 space-y-1"
          >
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center min-h-[44px] px-3 py-2 text-base font-medium transition-colors ${
                    isActive ? "text-cobalt" : "text-inkMuted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-zinc-900/10 space-y-2">
              <button
                type="button"
                onClick={() => openModal(true)}
                className="flex items-center justify-center gap-1.5 w-full min-h-[44px] px-4 py-2.5 bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <DiscoveryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        restoreFocusTo={modalTriggerRef}
      />
    </>
  );
}
