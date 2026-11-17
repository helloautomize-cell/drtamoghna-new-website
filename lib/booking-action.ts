"use server";

import {
  STANDARD_SLOTS,
  dayName,
  slotLabel,
} from "@/data/booking-options";
import {
  addDays,
  istDateString,
} from "@/lib/booking-schema";
import {
  getAvailability,
  sheetsConfigured,
  type AvailabilityDate,
  type AvailabilityResponse,
} from "@/lib/google-sheets";

/**
 * Server action for the slot booking form's availability. getSlots feeds
 * the day strip; nothing else is stored or sent from here. Requests now
 * leave the site through WhatsApp (see lib/whatsapp.ts).
 */

const STRIP_MAX_DAYS = 14;

export type SlotsResult =
  | AvailabilityResponse
  | { ok: false; offline?: boolean };

const YMD = /^\d{4}-\d{2}-\d{2}$/;

function devLog(note: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.log(`[booking] ${note}`);
  }
}

/* ---------------------------- Dev fallback ---------------------------- */

/**
 * With the Sheet env vars unset in development, the standard slot table
 * stands in for live availability (every slot open, four places left).
 */
function devAvailability(from: string, days: number): AvailabilityResponse {
  const today = istDateString();
  const lastDate = addDays(today, 30);
  const dates: AvailabilityDate[] = [];
  for (let i = 0; i < days; i++) {
    const date = addDays(from, i);
    if (date < today || date > lastDate) continue;
    const dow = dayName(date);
    const slots = STANDARD_SLOTS.filter((r) => r.day === dow).map((r) => ({
      start: r.start,
      end: r.end,
      label: slotLabel(r.start, r.end),
      capacity: 4,
      left: 4,
      open: true,
    }));
    dates.push({
      date,
      closed: slots.length === 0,
      reason: slots.length ? "" : "Clinic closed",
      slots,
    });
  }
  return { ok: true, today, lastDate, dates };
}

/* ------------------------------ Actions ------------------------------- */

/** Slots for the day strip (1 to 14 days) or one picked date. */
export async function getSlots(
  from: string,
  days: number,
): Promise<SlotsResult> {
  if (!YMD.test(from) || !Number.isInteger(days) || days < 1 || days > STRIP_MAX_DAYS) {
    return { ok: false };
  }
  if (!sheetsConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      return devAvailability(from, days);
    }
    return { ok: false, offline: true };
  }
  try {
    const res = await getAvailability(from, days);
    if (res.ok !== true) return { ok: false, offline: true };
    return res;
  } catch {
    devLog("availability fetch failed");
    return { ok: false, offline: true };
  }
}
