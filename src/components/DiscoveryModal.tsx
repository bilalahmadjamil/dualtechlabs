"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, CheckCircle2, Send, AlertCircle, Loader2 } from "lucide-react";
import { contactEmail, getMailtoUrl } from "@/config/contact";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const INQUIRY_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_INQUIRY_FORM_ACCESS_KEY || "";

interface DiscoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
  restoreFocusTo?: React.MutableRefObject<HTMLElement | null>;
}

interface ModalErrors {
  name?: string;
  email?: string;
  brief?: string;
}

export function DiscoveryModal({
  isOpen,
  onClose,
  restoreFocusTo,
}: DiscoveryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<ModalErrors>({});

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const fallbackFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const shell = document.getElementById("page-shell");

    if (isOpen) {
      fallbackFocusRef.current = document.activeElement as HTMLElement | null;
      shell?.setAttribute("inert", "");

      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !isSubmitting) {
          e.preventDefault();
          onClose();
        }
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
        shell?.removeAttribute("inert");
      };
    } else {
      shell?.removeAttribute("inert");
      const target = restoreFocusTo?.current || fallbackFocusRef.current;
      if (target && document.contains(target)) {
        target.focus();
      }
      fallbackFocusRef.current = null;
    }
  }, [isOpen, isSubmitting, onClose, restoreFocusTo]);

  function validate(): ModalErrors {
    const next: ModalErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (brief.trim().length < 10) {
      next.brief = "Please share at least a brief sentence (10+ characters).";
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

    if (!INQUIRY_ACCESS_KEY) {
      setSubmitError(
        `Inquiry service is not configured. Please email ${contactEmail} directly.`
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
          access_key: INQUIRY_ACCESS_KEY,
          subject: "New Discovery Inquiry — DualTech Labs",
          from_name: "DualTech Labs Website",
          name: name.trim(),
          email: email.trim(),
          message: brief.trim(),
          botcheck,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message ||
            "We could not send your inquiry right now. Please try again."
        );
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setBrief("");
      setBotcheck(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "We could not send your inquiry right now. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="discovery-modal-title"
        className="w-full max-w-lg rounded-xl bg-white border border-zinc-200 shadow-2xl p-6 sm:p-8 relative"
      >
        <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-zinc-200">
          <div>
            <span className="text-xs font-medium text-cobalt">
              Discovery inquiry
            </span>
            <h2
              id="discovery-modal-title"
              className="font-serif text-2xl sm:text-3xl font-normal text-ink mt-1"
            >
              Scope your product with us
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[44px] min-h-[44px] rounded-lg inline-flex items-center justify-center text-inkMuted hover:text-ink border border-transparent hover:border-zinc-300 transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div role="status" className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
            <h3 className="font-serif text-xl font-medium text-ink">
              Inquiry received
            </h3>
            <p className="text-sm text-inkMuted">
              Thank you for reaching out. Our engineering leadership will review
              your brief and reply within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setSubmitError(null);
                onClose();
              }}
              className="mt-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="space-y-4">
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
                className="rounded-lg border border-cobalt/40 bg-paper px-3.5 py-2.5 text-xs text-ink flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                <div>
                  <p>{submitError}</p>
                  <a
                    href={getMailtoUrl("Discovery Inquiry — DualTech Labs")}
                    className="inline-block mt-1 font-medium text-cobalt underline underline-offset-2"
                  >
                    Email {contactEmail} directly
                  </a>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-medium text-inkMuted mb-1.5"
              >
                Your name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                disabled={isSubmitting}
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "modal-name-error" : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Alex Morgan"
                className={`w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                  errors.name ? "border-cobalt" : "border-zinc-400"
                }`}
              />
              {errors.name && (
                <p
                  id="modal-name-error"
                  role="alert"
                  className="mt-1 text-xs text-cobalt"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="modal-email"
                className="block text-xs font-medium text-inkMuted mb-1.5"
              >
                Work email
              </label>
              <input
                id="modal-email"
                type="email"
                required
                disabled={isSubmitting}
                value={email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "modal-email-error" : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="alex@company.com"
                className={`w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                  errors.email ? "border-cobalt" : "border-zinc-400"
                }`}
              />
              {errors.email && (
                <p
                  id="modal-email-error"
                  role="alert"
                  className="mt-1 text-xs text-cobalt"
                >
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="modal-brief"
                className="block text-xs font-medium text-inkMuted mb-1.5"
              >
                Project brief
              </label>
              <textarea
                id="modal-brief"
                rows={3}
                required
                disabled={isSubmitting}
                value={brief}
                aria-invalid={Boolean(errors.brief)}
                aria-describedby={errors.brief ? "modal-brief-error" : undefined}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief)
                    setErrors((prev) => ({ ...prev, brief: undefined }));
                }}
                placeholder="What are you building and what is your target timeline?"
                className={`w-full rounded-lg border bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt disabled:opacity-60 ${
                  errors.brief ? "border-cobalt" : "border-zinc-400"
                }`}
              />
              {errors.brief && (
                <p
                  id="modal-brief-error"
                  role="alert"
                  className="mt-1 text-xs text-cobalt"
                >
                  {errors.brief}
                </p>
              )}
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm font-medium text-ink hover:bg-paper transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium shadow-sm transition-colors disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    Sending inquiry...
                    <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Send inquiry
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
