import { contact } from "@/content/site";

/** Builds a readable WhatsApp message from form fields, skipping empty values. */
export function buildWhatsAppMessage(title: string, fields: Record<string, string | undefined>) {
  const lines = Object.entries(fields)
    .filter(([, value]) => value && value.trim().length > 0)
    .map(([label, value]) => `${label}: ${value!.trim()}`);
  return [`Namaste! ${title}`, "", ...lines].join("\n").trim();
}

/** wa.me link to the studio's WhatsApp number, optionally with a pre-filled message. */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
