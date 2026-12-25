// ─────────────────────────────────────────────────────────────────────────
// What every "we'll call you" form on the site shares: who calls and when, the
// texting consent, the ten-digit check, and sending to /api/lead/ without ever
// losing a request.
// ─────────────────────────────────────────────────────────────────────────

// Who calls, and from which number (spec B1). The role name is the brand's
// word for the person who calls every new request; change it in one place.
// Keep in step with CALLER / ROLE in public/primary-id-app.html.
export const CALLER = "Cesar"
export const ROLE = "iD Guide"
export const CALL_FROM = "(310) 826-8260"

// A call window that is true for this hour and day in Los Angeles.
// Mon to Thu 9 to 6, Fri 9 to 5. Same rule as the booking flow.
export function callWindow(): string {
  const p: Record<string, string> = {}
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
      .formatToParts(new Date()).forEach((x) => { p[x.type] = x.value })
  } catch {}
  const order = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const k = order.indexOf(p.weekday ?? "")
  const mins = ((parseInt(p.hour ?? "0", 10) || 0) % 24) * 60 + (parseInt(p.minute ?? "0", 10) || 0)
  if (k >= 1 && k <= 5) {
    const close = (k === 5 ? 17 : 18) * 60
    if (mins >= 540 && mins <= close - 30) return "within the next hour"
    if (mins < 540) return "this morning, after 9 AM"
  }
  if (k < 0) return "on the next business morning"
  let n = k, step = 0
  do { n = (n + 1) % 7; step++ } while (n === 0 || n === 6)
  return step === 1 ? "tomorrow morning, after 9 AM" : `on ${["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][n]} morning, after 9 AM`
}

// Texting consent. These two must stay word for word identical to CONSENT_VER
// and CONSENT_TEXT in public/primary-id-app.html: it is the wording filed with
// the carriers, and the version is stored with every lead. Change one, change
// both, and bump the version.
export const CONSENT_VER = "v1-2026-09-15"
export const CONSENT_TEXT = "I agree to receive text messages from Primary Integrative Dentistry at the mobile number I provided — my Primary iD results, appointment reminders and occasional care follow-ups. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of care."

// Requests that could not be sent are kept on this device and retried, the
// same way and under the same key as the booking flow (spec G6).
export const OUTBOX = "pid:outbox"

export async function send(body: unknown) {
  const r = await fetch("/api/lead/", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
  const j = await r.json()
  if (!j || j.success === false) throw new Error("not captured")
}
export function hold(body: unknown) {
  try {
    const q = JSON.parse(localStorage.getItem(OUTBOX) || "[]")
    q.push(body)
    localStorage.setItem(OUTBOX, JSON.stringify(q.slice(-5)))
  } catch {}
}
/** Retry what was held. `onSent` hears about each one that lands. */
export async function flush(onSent?: (body: unknown) => void) {
  let q: unknown[] = []
  try { q = JSON.parse(localStorage.getItem(OUTBOX) || "[]") } catch {}
  if (!q.length) return
  const left: unknown[] = []
  for (const b of q) {
    let sent = false
    try { await send(b); sent = true } catch { left.push(b) }
    if (sent) onSent?.(b)
  }
  try { localStorage.setItem(OUTBOX, JSON.stringify(left)) } catch {}
}

/** Ten digits, with or without a leading 1. */
export const isMobile = (v: string) => v.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length === 10

export const newId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now())
