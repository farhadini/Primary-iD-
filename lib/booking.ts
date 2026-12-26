// ─────────────────────────────────────────────────────────────────────────
// Booking: the one place that knows about Subscribili's calendar.
//
// The calendar is Subscribili's own page, shown inside ours on /book/. Nothing
// a patient types there passes through this site.
//
// `visits` holds the exact name of each visit as it is set up in Subscribili,
// which is how the calendar opens on the right one. A null means Subscribili
// does not have that visit yet: that way in shows a short "we'll call you" form
// instead, and switches to the calendar as soon as the name is filled in here.
//
// The three ways to come in were decided by Farhad on 15 Dec 2026 (Journey
// Board, first visit): insurance and member are the full visit, self-pay is the
// $99 Express Visit, and nobody takes a card number by phone.
// ─────────────────────────────────────────────────────────────────────────

export type Way = "insurance" | "member" | "express"

export const SCHEDULER_ORIGIN = "https://myprimaryid.subscribili.com"

export const visits: Record<Way, string | null> = {
  insurance: "New Patient Visit",
  member: "Member New Patient Visit",
  express: "Express Visit", // the $99 isn't taken at booking yet; the team arranges it before the visit
}

// The doors that share the booking page. Aligners, second opinion and pain keep
// their own question flow (see next.config.mjs).
export const BOOKING_DOORS = ["preventive", "airway", "cosmetic", "implants", "longevity"] as const
export type BookingDoor = (typeof BOOKING_DOORS)[number]

/** Campaign tags only. Never the reason for the visit, an answer or a name. */
const PASS_ON = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]

export function schedulerUrl(visit: string | null, touch: Record<string, string> = {}): string {
  const u = new URL("/appointments", SCHEDULER_ORIGIN)
  if (visit) u.searchParams.set("appointment-type-name", visit)
  for (const k of PASS_ON) if (touch[k]) u.searchParams.set(k, touch[k])
  return u.toString()
}

/** True when the calendar tells us a visit was booked. Subscribili must list our address first. */
export function isBooked(e: MessageEvent): boolean {
  if (e.origin !== SCHEDULER_ORIGIN) return false
  const d = e.data as { source?: string; event?: string; event_type?: string } | null
  return !!d && d.source === "subscribili_scheduler" && d.event_type === "schedulingSuccess"
}
