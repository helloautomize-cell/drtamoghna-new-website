import { siteConfig } from "./site-config";

/**
 * whatsapp.ts · Single source for the WhatsApp pre-fill.
 * One message for every WhatsApp button on the site, plus the booking
 * form's appointment request message.
 */
export const WHATSAPP_MESSAGE =
  "Hello Medcare\nI'd like to book an appointment with Dr. Tamoghna Das.";

export function whatsappMessage(): string {
  return WHATSAPP_MESSAGE;
}

export function whatsappUrl(
  wa: string = siteConfig.whatsapp.numbers[0].wa,
): string {
  return `https://wa.me/${wa}?text=${encodeURIComponent(whatsappMessage())}`;
}

/* ------------------- Booking request message ------------------ */

/** Values the booking form collects, ready for the message body. */
export type BookingWhatsAppInput = {
  visitType: string;
  /** "Reason for visit" or "Which test", matching the field's label. */
  reasonLabel: string;
  reason: string;
  /** YYYY-MM-DD; empty means the patient has no preference. */
  date: string;
  /** The picked slot's visible label, e.g. "10 am to 11 am". */
  time: string;
  name: string;
  mobile: string;
  notes?: string;
};

const FIELD_MAX = 200;
const MESSAGE_MAX = 1500;

/** Free-text values cannot break the *bold* markup or add line breaks. */
function cleanText(value: string): string {
  return value
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, FIELD_MAX);
}

function bookingDay(ymd: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return "Flexible";
  const d = new Date(`${ymd}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return "Flexible";
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Bare host for the "Sent from" line; mirrors lib/metadata SITE_BASE. */
function siteHost(): string {
  try {
    return new URL(siteConfig.siteUrl || "https://www.medcare.org.in").host;
  } catch {
    return "www.medcare.org.in";
  }
}

/**
 * The booking form's wa.me link: one line per field, in form order, with
 * the field's visible label in *bold*. Honeypot and technical fields are
 * left out; the consent checkbox becomes the agreement line.
 */
export function bookingWhatsappUrl(values: BookingWhatsAppInput): string {
  const lines = [
    `Hello ${siteConfig.doctor.name}, I would like to request an appointment.`,
    "",
    `*What brings you in:* ${cleanText(values.visitType)}`,
    `*${cleanText(values.reasonLabel)}:* ${cleanText(values.reason)}`,
    `*Day:* ${bookingDay(values.date)}`,
    `*Time:* ${cleanText(values.time)}`,
    `*Name:* ${cleanText(values.name)}`,
    `*Mobile:* ${cleanText(values.mobile)}`,
  ];
  const notes = cleanText(values.notes ?? "");
  if (notes) lines.push(`*Anything we should know:* ${notes}`);
  lines.push(
    "",
    "I agree to be contacted about this appointment.",
    `Sent from ${siteHost()}`,
  );
  const message = lines.join("\n").slice(0, MESSAGE_MAX);
  return `https://wa.me/${siteConfig.whatsapp.numbers[0].wa}?text=${encodeURIComponent(message)}`;
}
