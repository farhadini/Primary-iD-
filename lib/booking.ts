// ─────────────────────────────────────────────────────────────────────────
// Booking: the one place that knows about Subscribili's calendar.
//
// The calendar is Subscribili's own page, shown inside ours on /book/. Nothing
// a patient types there passes through this site.
//
// `visits` holds the code of each visit's booking link in Subscribili (Sync,
// Booking Links, "Website - ..."): the part after ?ref=. The link is what opens
// the calendar on the right visit; the visit's name in the address is ignored.
// Deleting a link in Subscribili breaks that way in. A null means there is no
// such visit yet: that way in shows a short "we'll call you" form instead.
//
// The three ways to come in were decided by Farhad on 15 Dec 2026 (Journey
// Board, first visit): insurance and member are the full visit, self-pay is the
// $99 Express Visit, and nobody takes a card number by phone.
// ─────────────────────────────────────────────────────────────────────────

export type Way = "insurance" | "member" | "express"

export const SCHEDULER_ORIGIN = "https://myprimaryid.subscribili.com"

export const visits: Record<Way, string | null> = {
  insurance: "uNdSy4l9", // New Patient Visit, 60 min
  member: "tP3gLZyt", // Member New Patient Visit, 90 min
  express: "u4Ir6FHs", // Express Visit, 40 min
}

// The calendar can't take a payment yet, so paying is its own step after booking:
// Subscribili's checkout, on their page, where the patient picks the plan. It has
// no address that opens on a plan, so we say which one to choose. A card number
// never passes through this site.
export const CHECKOUT = `${SCHEDULER_ORIGIN}/checkout`

export const pay: Partial<Record<Way, { plan: string; h: string; line: string; go: string }>> = {
  member: { plan: "Primary Membership", h: "start your membership.", line: "The $499 covers your first year, this visit included.", go: "Join for $499" },
  express: { plan: "New Patient", h: "pay the $99.", line: "It covers your whole Express Visit.", go: "Pay the $99" },
}

// The doors that share the booking page. Aligners, second opinion and pain keep
// their own question flow (see next.config.mjs).
export const BOOKING_DOORS = ["preventive", "airway", "cosmetic", "implants", "longevity"] as const
export type BookingDoor = (typeof BOOKING_DOORS)[number]

/** Campaign tags only. Never the reason for the visit, an answer or a name. */
const PASS_ON = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"]

export function schedulerUrl(visit: string | null, touch: Record<string, string> = {}): string {
  const u = new URL("/appointments", SCHEDULER_ORIGIN)
  if (visit) u.searchParams.set("ref", visit)
  for (const k of PASS_ON) if (touch[k]) u.searchParams.set(k, touch[k])
  return u.toString()
}

/** True when the calendar tells us a visit was booked. Subscribili must list our address first. */
export function isBooked(e: MessageEvent): boolean {
  if (e.origin !== SCHEDULER_ORIGIN) return false
  const d = e.data as { source?: string; event?: string; event_type?: string } | null
  return !!d && d.source === "subscribili_scheduler" && d.event_type === "schedulingSuccess"
}
