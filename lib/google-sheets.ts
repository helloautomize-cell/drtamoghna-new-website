/**
 * Google Sheets client over a private Apps Script web app
 * (script source kept outside the repo). Only the "availability" action is used:
 * it returns slots with places left for the booking form's day strip.
 * Appointment requests leave the site through WhatsApp, so the "book"
 * action is no longer called. The shared secret travels in the POST
 * body; it is server only and never logged.
 */

const TIMEOUT_MS = 15000;
const AVAIL_TTL_MS = 30_000;

export function sheetsConfigured(): boolean {
  return Boolean(
    process.env.SHEETS_WEBHOOK_URL && process.env.SHEETS_WEBHOOK_SECRET,
  );
}

/* ----------------------------- Wire types ---------------------------- */

export type AvailabilitySlot = {
  start: string;
  end: string;
  label: string;
  capacity: number;
  left: number;
  open: boolean;
};

export type AvailabilityDate = {
  date: string;
  closed: boolean;
  reason: string;
  slots: AvailabilitySlot[];
};

export type AvailabilityResponse =
  | {
      ok: true;
      today: string;
      lastDate: string;
      dates: AvailabilityDate[];
    }
  | { ok: false };

async function postToWebhook(body: Record<string, unknown>): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(process.env.SHEETS_WEBHOOK_URL as string, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...body,
        secret: process.env.SHEETS_WEBHOOK_SECRET,
      }),
      // Apps Script answers POSTs with a redirect to the web app content.
      redirect: "follow",
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`webhook ${res.status}`);
    }
    return (await res.json()) as unknown;
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------ Availability (cached) ----------------------- */

const availCache = new Map<
  string,
  { at: number; data: AvailabilityResponse }
>();

/** Availability for `days` days starting at `from` (YYYY-MM-DD). */
export async function getAvailability(
  from: string,
  days: number,
): Promise<AvailabilityResponse> {
  const key = `${from}:${days}`;
  const hit = availCache.get(key);
  if (hit && Date.now() - hit.at < AVAIL_TTL_MS) return hit.data;
  const json = (await postToWebhook({
    action: "availability",
    from,
    days,
  })) as AvailabilityResponse;
  availCache.set(key, { at: Date.now(), data: json });
  return json;
}
