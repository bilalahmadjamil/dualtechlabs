import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { contactEmail, getMailtoUrl, getWhatsAppUrl } from "@/config/contact";

export function Footer() {
  return (
    <footer className="bg-obsidian text-zinc-300 border-t border-slateBorder">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slateBorder">
          <div className="md:col-span-4 space-y-4">
            <Logo variant="white" size={30} />
            <p className="text-sm text-zinc-300 max-w-sm leading-relaxed">
              Building proprietary software products and helping businesses
              build theirs. Senior-led product architecture, engineering, and
              elastic delivery teams.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-medium text-zinc-400">
              Studio
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/approach" className="hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Capabilities
                </Link>
              </li>
              <li>
                <Link href="/technology" className="hover:text-white transition-colors">
                  Technology
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-zinc-400">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/custom-software-engineering"
                  className="hover:text-white transition-colors"
                >
                  Custom Software Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ai-systems-automation"
                  className="hover:text-white transition-colors"
                >
                  AI Systems &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/product-design-ux"
                  className="hover:text-white transition-colors"
                >
                  Product Design &amp; UX
                </Link>
              </li>
              <li>
                <Link
                  href="/services/cloud-platform-architecture"
                  className="hover:text-white transition-colors"
                >
                  Cloud &amp; Platform Architecture
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium text-zinc-400">
              Engage
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Explore Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Start a Project
                </Link>
              </li>
              <li>
                <a
                  href={getMailtoUrl("Project Inquiry — DualTech Labs")}
                  className="hover:text-white transition-colors break-all"
                >
                  {contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} DualTech Labs. All rights reserved.</p>
          <p>Senior-led architecture and product engineering.</p>
        </div>
      </div>
    </footer>
  );
}
