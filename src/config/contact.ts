/**
 * Centralized public contact configuration.
 * Reads NEXT_PUBLIC_* variables directly so Next.js inlines them in client bundles,
 * with verified defaults so CI builds without .env.local succeed cleanly.
 */

const DEFAULT_EMAIL = "info@dualtechlabs.com";
const DEFAULT_WHATSAPP_PHONE = "+923204749700";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hi DualTech Labs, I'm interested in discussing a project with your team.";

function readEnvOrDefault(value: string | undefined, fallback: string): string {
  if (typeof value === "string" && value.trim() !== "") {
    return value.trim();
  }
  return fallback;
}

function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

export const contactEmail = readEnvOrDefault(
  process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  DEFAULT_EMAIL
);

const rawPhone = readEnvOrDefault(
  process.env.NEXT_PUBLIC_WHATSAPP_PHONE,
  DEFAULT_WHATSAPP_PHONE
);

export const whatsappPhoneDigits =
  digitsOnly(rawPhone) || digitsOnly(DEFAULT_WHATSAPP_PHONE);

export const whatsappPrefillMessage = readEnvOrDefault(
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE,
  DEFAULT_WHATSAPP_MESSAGE
);

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || whatsappPrefillMessage);
  return `https://wa.me/${whatsappPhoneDigits}?text=${text}`;
}

export function getMailtoUrl(subject?: string): string {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${contactEmail}${q}`;
}

export function getTelUrl(): string {
  return `tel:+${whatsappPhoneDigits}`;
}

export function formatPhoneDisplay(digits: string): string {
  if (!digits) return "";
  if (digits.startsWith("92") && digits.length >= 12) {
    const rest = digits.slice(2);
    return `+92 ${rest.slice(0, 3)} ${rest.slice(3)}`;
  }
  return `+${digits}`;
}
