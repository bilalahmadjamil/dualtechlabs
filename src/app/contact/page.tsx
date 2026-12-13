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
    <div className="bg-paper">
      <section className="architectural-grid border-b border-slate-200 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
            Contact
          </span>
          <h1 className="font-grotesque text-4xl sm:text-5xl font-bold text-ink mt-3 mb-4 leading-tight">
            Start a project conversation.
          </h1>
          <p className="text-lg text-inkMuted leading-relaxed">
            Share your product goals or technical challenge. You will hear back
            directly from our engineering leadership within one business day.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-2xl border border-cobalt/30 bg-cobalt/5 p-8 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
              <h2 className="font-grotesque text-2xl font-bold text-ink">
                Inquiry Received
              </h2>
              <p className="text-sm text-inkMuted max-w-md mx-auto">
                Thank you, {name || "there"}. Your project brief for{" "}
                <span className="font-medium text-ink">{scope}</span> has been
                logged. Note: Connect your preferred form endpoint (e.g., Resend
                or Formspree) before production launch.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setMessage("");
                }}
                className="mt-4 inline-flex items-center px-4 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-ink hover:bg-slate-50 transition-colors"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-paper p-6 sm:p-8 space-y-6"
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
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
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
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-white text-sm font-medium transition-colors"
              >
                Send Project Brief
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
