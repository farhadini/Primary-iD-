// ─────────────────────────────────────────────────────────────────────────
// Which people in GoHighLevel already have a chart in Open Dental.
// Rules from the field map, section 4, strongest first. A guess is never a
// match: anything weaker, or two charts that both fit, is "check".
// Nothing here talks to either system.
// ─────────────────────────────────────────────────────────────────────────
import type { Chart } from "@/lib/opendental"

export type Contact = { id: string; first: string; last: string; phone: string; email: string; dob: string; chartId: string }

export type Match =
  | { kind: "exact" | "strong" | "good"; chart: number }
  | { kind: "check"; why: "number" | "two" | "conflict" | "name" | "reach" }
  | { kind: "none" }

const name = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}]/gu, "")
const phone = (s: string) => {
  const d = s.replace(/\D/g, "").slice(-10)
  return d.length === 10 && !/^(\d)\1+$/.test(d) ? d : ""
}
const email = (s: string) => (s.includes("@") ? s.trim().toLowerCase() : "")

/** yyyy-mm-dd from what the website, GoHighLevel or Open Dental hold; "" when it is not a real date. */
export function day(v: unknown): string {
  const s = String(v ?? "").trim()
  let y = 0, m = 0, d = 0
  let p: RegExpMatchArray | null
  if ((p = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, m, d] = [+p[1], +p[2], +p[3]]
  else if ((p = s.match(/^(\d{1,2})\s*[/\-.]\s*(\d{1,2})\s*[/\-.]\s*(\d{4})$/))) [y, m, d] = [+p[3], +p[1], +p[2]]
  else if (/^-?\d{9,14}$/.test(s)) {
    const t = new Date(Number(s))
    ;[y, m, d] = [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]
  }
  const t = new Date(Date.UTC(y, m - 1, d))
  if (y < 1900 || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return ""
  return t.toISOString().slice(0, 10)
}

export function matcher(charts: Chart[]) {
  const byId = new Map<string, Chart>()
  const byName = new Map<string, Chart[]>()
  const byReach = new Map<string, Chart[]>()
  const add = (m: Map<string, Chart[]>, k: string, c: Chart) => {
    const l = m.get(k)
    if (!l) m.set(k, [c])
    else if (!l.includes(c)) l.push(c)
  }
  const full = (f: string, l: string) => (name(f) && name(l) ? `${name(f)}|${name(l)}` : "")
  for (const c of charts) {
    byId.set(String(c.id), c)
    const n = full(c.first, c.last)
    if (n) add(byName, n, c)
    for (const p of c.phones) if (phone(p)) add(byReach, phone(p), c)
    if (email(c.email)) add(byReach, email(c.email), c)
  }

  return (p: Contact): Match => {
    // A patient number on the contact, as long as the last name agrees.
    if (p.chartId.trim()) {
      const c = byId.get(p.chartId.trim())
      if (c && name(c.last) && name(c.last) === name(p.last)) return { kind: "exact", chart: c.id }
      return { kind: "check", why: "number" }
    }
    const n = full(p.first, p.last)
    const named = n ? byName.get(n) ?? [] : []
    const dob = day(p.dob)

    const strong = dob ? named.filter((c) => day(c.dob) === dob) : []
    if (strong.length === 1) return { kind: "strong", chart: strong[0].id }
    if (strong.length > 1) return { kind: "check", why: "two" }

    const reach = [phone(p.phone), email(p.email)].filter(Boolean)
    const good = named.filter((c) => reach.some((r) => byReach.get(r)?.includes(c)))
    if (good.length > 1) return { kind: "check", why: "two" }
    if (good.length === 1) {
      // Same name and phone but a different date of birth: a parent and child, or a typo.
      if (dob && day(good[0].dob) && day(good[0].dob) !== dob) return { kind: "check", why: "conflict" }
      return { kind: "good", chart: good[0].id }
    }
    if (reach.some((r) => byReach.has(r))) return { kind: "check", why: "reach" }
    if (named.length) return { kind: "check", why: "name" }
    return { kind: "none" }
  }
}
