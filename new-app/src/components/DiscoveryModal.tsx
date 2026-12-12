"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, CheckCircle2, Send } from "lucide-react";

interface DiscoveryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DiscoveryModal({ isOpen, onClose }: DiscoveryModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      // Move focus into the dialog
      requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
        }
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    } else if (previousFocusRef.current) {
      // Restore focus to the element that triggered the modal
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/70 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="discovery-modal-title"
        className="w-full max-w-lg rounded-2xl bg-paper border border-zinc-200 shadow-2xl p-6 sm:p-8 relative"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt">
              Discovery Call
            </span>
            <h2
              id="discovery-modal-title"
              className="font-grotesque text-2xl font-bold text-ink mt-1"
            >
              Scope your product with us
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-inkMuted hover:text-ink hover:bg-zinc-200/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-cobalt mx-auto" />
            <h3 className="font-grotesque text-lg font-bold text-ink">
              Request Logged
            </h3>
            <p className="text-sm text-inkMuted">
              Thank you, {name || "there"}. Our core engineering leadership will
              respond within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setEmail("");
                setBrief("");
                onClose();
              }}
              className="mt-2 px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="modal-name"
                className="block font-mono text-xs uppercase text-inkMuted mb-1.5"
              >
                Name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt"
              />
            </div>
            <div>
              <label
                htmlFor="modal-email"
                className="block font-mono text-xs uppercase text-inkMuted mb-1.5"
              >
                Work Email
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@company.com"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt"
              />
            </div>
            <div>
              <label
                htmlFor="modal-brief"
                className="block font-mono text-xs uppercase text-inkMuted mb-1.5"
              >
                Project Brief
              </label>
              <textarea
                id="modal-brief"
                rows={3}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="What are you building and what is your target timeline?"
                className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2 text-sm text-ink focus:outline-none focus:border-cobalt"
              />
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-sm font-medium text-ink hover:bg-zinc-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobaltHover text-paper text-sm font-medium transition-colors"
              >
                Send Request
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
