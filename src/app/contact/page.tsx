"use client";

import React, { useState } from "react";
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
    <div className="bg-paper text-ink">
      <section className="architectural-grid border-b border-zinc-900/10 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
            Contact · Local Prototype Preview
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink mt-3 mb-4 leading-tight">
            Start a project conversation.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            Share your product goals or technical challenge. Note: this form is
            currently a local preview until your preferred email/CRM endpoint is
            connected.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-xl border border-cobalt/30 bg-paper p-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
              <h2 className="font-serif text-2xl font-normal text-ink">
                Local Preview Recorded
              </h2>
              <p className="text-sm text-inkMuted max-w-md mx-auto">
                Thank you, {name || "there"}. Your brief for{" "}
                <span className="font-medium text-ink">{scope}</span> was
                validated locally—no external email has been sent yet.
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
              className="rounded-xl border border-zinc-900/15 bg-paper p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase text-inkMuted mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full min-h-[44px] rounded-lg border border-zinc-600 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase text-inkMuted mb-2"
                  >
                    Work Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full min-h-[44px] rounded-lg border border-zinc-600 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="scope"
                  className="block font-mono text-xs uppercase text-inkMuted mb-2"
                >
                  Primary Focus
                </label>
                <select
                  id="scope"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-zinc-600 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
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
                  className="block font-mono text-xs uppercase text-inkMuted mb-2"
                >
                  Project Context
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are building, your timeline, and what success looks like..."
                  className="w-full rounded-lg border border-zinc-600 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
              >
                Preview Project Brief
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
