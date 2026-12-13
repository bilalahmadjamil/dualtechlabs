"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Custom Software Engineering");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-white text-ink">
      <section className="py-12 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT STUDIO CONTEXT */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
              Start a project conversation.
            </h1>
            <p className="text-base text-inkMuted leading-relaxed">
              Share your product goals or technical challenge. You will speak
              directly with the engineering leadership who will scope and
              architect your system.
            </p>
            <p className="text-xs text-inkMuted border-l-2 border-cobalt pl-3 py-1 bg-paper/70 rounded-r">
              Note: this form is currently a local preview until your preferred
              email or CRM endpoint is connected.
            </p>
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
              <Image
                src="/images/studio-craft.jpg"
                alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* RIGHT ELEVATED FORM CARD */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl border border-cobalt/30 bg-paper p-8 sm:p-10 text-center space-y-4 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  Local preview recorded
                </h2>
                <p className="text-sm text-inkMuted max-w-md mx-auto">
                  Thank you, {name || "there"}. Your brief for{" "}
                  <span className="font-medium text-ink">{scope}</span> was
                  validated locally, and no external email has been sent yet.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="mt-4 inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-600 bg-white text-xs font-medium text-ink hover:bg-paperAlt transition-colors"
                >
                  Reset preview
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-zinc-200 bg-paper/70 p-6 sm:p-9 space-y-6 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium text-inkMuted mb-2"
                    >
                      Your name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full min-h-[44px] rounded-lg border border-zinc-400 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium text-inkMuted mb-2"
                    >
                      Work email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full min-h-[44px] rounded-lg border border-zinc-400 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="scope"
                    className="block text-xs font-medium text-inkMuted mb-2"
                  >
                    Primary focus
                  </label>
                  <select
                    id="scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border border-zinc-400 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                  >
                    <option>Custom Software Engineering</option>
                    <option>AI Systems &amp; Automation</option>
                    <option>Product Design &amp; UX</option>
                    <option>Cloud &amp; Platform Architecture</option>
                    <option>Technical Scoping / Advisory</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium text-inkMuted mb-2"
                  >
                    Project context
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you are building, your timeline, and what success looks like..."
                    className="w-full rounded-lg border border-zinc-400 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors"
                >
                  Preview project brief
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
