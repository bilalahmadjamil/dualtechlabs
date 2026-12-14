"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Send, AlertCircle, Loader2, Mail, MessageCircle } from "lucide-react";
import { contactEmail, getMailtoUrl, getWhatsAppUrl } from "@/config/contact";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const CONTACT_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_CONTACT_FORM_ACCESS_KEY || "";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("Custom Software Engineering");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      next.message =
        "Please share at least a brief sentence (10+ characters) on what you are building.";
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);

    if (!CONTACT_ACCESS_KEY) {
      setSubmitError(
        `Contact form service is not configured. Please email ${contactEmail} directly.`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: CONTACT_ACCESS_KEY,
          subject: `New Project Brief — DualTech Labs (${scope})`,
          from_name: "DualTech Labs Contact Form",
          name: name.trim(),
          email: email.trim(),
          scope,
          message: message.trim(),
          botcheck,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "We could not send your project brief right now. Please try again."
        );
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setBotcheck(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "We could not send your project brief right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-white text-ink">
      <section className="py-12 sm:py-20 bg-white border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT STUDIO CONTEXT (IMAGE ABOVE COPY ON DESKTOP) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="order-2 lg:order-1 relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-zinc-200 shadow-sm">
              <Image
                src="/images/studio-craft.jpg"
                alt="Sunlit limestone design table with anodized aluminum details and architectural sketches"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-5">
              <h1 className="font-serif text-4xl sm:text-5xl font-normal text-ink leading-[1.08]">
                Start a project conversation.
              </h1>
              <p className="text-base text-inkMuted leading-relaxed">
                Share your product goals or technical challenge. You will speak
                directly with the engineering leadership who will scope and
                architect your system.
              </p>

              <div className="pt-2 border-t border-zinc-200/80 flex flex-col gap-2.5 text-sm">
                <a
                  href={getMailtoUrl("Project Inquiry — DualTech Labs")}
                  className="inline-flex items-center gap-2.5 text-ink hover:text-cobalt transition-colors min-h-[40px]"
                >
                  <Mail className="w-4 h-4 text-cobalt shrink-0" />
                  <span>{contactEmail}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-ink hover:text-cobalt transition-colors min-h-[40px]"
                >
                  <MessageCircle className="w-4 h-4 text-cobalt shrink-0" />
                  <span>Chat directly on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT ELEVATED FORM CARD */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                className="rounded-xl border border-cobalt/30 bg-paper p-8 sm:p-10 text-center space-y-4 shadow-sm"
              >
                <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink">
                  Project brief received
                </h2>
                <p className="text-sm text-inkMuted max-w-md mx-auto">
                  Thank you for sharing your brief for{" "}
                  <span className="font-medium text-ink">{scope}</span>. Our
                  engineering leadership will respond within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError(null);
                    setErrors({});
                  }}
                  className="mt-4 inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-600 bg-white text-xs font-medium text-ink hover:bg-paperAlt transition-colors"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-xl border border-zinc-200 bg-paper/70 p-6 sm:p-9 space-y-6 shadow-sm"
              >
                {/* Honeypot spam trap */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-cobalt/40 bg-white px-4 py-3 text-xs sm:text-sm text-ink flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                    <div>
                      <p>{submitError}</p>
                      <a
                        href={getMailtoUrl("Project Brief — DualTech Labs")}
                        className="inline-block mt-1 font-medium text-cobalt underline underline-offset-2"
                      >
                        Email {contactEmail} directly
                      </a>
                    </div>
                  </div>
                )}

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
                      disabled={isSubmitting}
                      value={name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Alex Morgan"
                      className={`w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                        errors.name ? "border-cobalt" : "border-zinc-400"
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="mt-1.5 text-xs text-cobalt"
                      >
                        {errors.name}
                      </p>
                    )}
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
                      disabled={isSubmitting}
                      value={email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="alex@company.com"
                      className={`w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                        errors.email ? "border-cobalt" : "border-zinc-400"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-cobalt"
                      >
                        {errors.email}
                      </p>
                    )}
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
                    disabled={isSubmitting}
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border border-zinc-400 bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60"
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
                    disabled={isSubmitting}
                    value={message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message)
                        setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell us what you are building, your timeline, and what success looks like..."
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                      errors.message ? "border-cobalt" : "border-zinc-400"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="mt-1.5 text-xs text-cobalt"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      Sending project brief...
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send project brief
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
