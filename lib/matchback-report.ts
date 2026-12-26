// ─────────────────────────────────────────────────────────────────────────
// The matchback report: how many people in GoHighLevel are already patients in
// Open Dental. Reads both, changes neither, and returns COUNTS ONLY. No name,
// phone, email, date of birth or patient number leaves this file.
// ─────────────────────────────────────────────────────────────────────────
import { matcher, type Contact, type Match } from "@/lib/matchback"
import { readCharts, readVisits } from "@/lib/opendental"

const GHL = "https://services.leadconnectorhq.com"
// Same board as app/api/lead/route.ts.
const PIPELINE = process.env.GHL_PIPELINE_ID || "YIyCuqxNh4mc9NHrh0gx"

export class GoHighLevelError extends Error {
  constructor(public status: number, public what: string) {
    super(`GoHighLevel answered ${status} for ${what}`)
  }
}

async function ghl(what: string, path: string, search?: object) {
  for (let attempt = 0; ; attempt++) {
    // POST is GoHighLevel's way of searching contacts; it changes nothing.
    const r = await fetch(GHL + path, {
      method: search ? "POST" : "GET",
      headers: {
        Authorization: `Bearer ${process.env.GHL_API_TOKEN}`, Version: "2021-07-28",
        "Content-Type": "application/json", Accept: "application/json",
      },
      body: search ? JSON.stringify(search) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(30_000),
    })
    if (r.status === 429 && attempt < 4) {
      await new Promise((ok) => setTimeout(ok, 3000 * (attempt + 1)))
      continue
    }
    if (!r.ok) throw new GoHighLevelError(r.status, what)
    return r.json()
  }
}

type RawContact = {
  id: string; firstName?: string; lastName?: string; firstNameLowerCase?: string; lastNameLowerCase?: string
  phone?: string; email?: string; dateOfBirth?: unknown; tags?: string[]
  customFields?: { id: string; value?: unknown }[]; searchAfter?: unknown[]
}

async function readContacts() {
  const loc = process.env.GHL_LOCATION_ID ?? ""
  const defs: { id: string; fieldKey?: string }[] = (await ghl("custom fields", `/locations/${loc}/customFields`))?.customFields ?? []
  const fieldId = (key: string) => defs.find((d) => d.fieldKey === `contact.${key}`)?.id
  const dobId = fieldId("dob")
  const chartId = fieldId("opendental_patnum")

  const people: Contact[] = []
  const seen = new Set<string>()
  let tests = 0
  let searchAfter: unknown[] | undefined
  for (;;) {
    const page: RawContact[] =
      (await ghl("contacts", "/contacts/search", { locationId: loc, pageLimit: 100, ...(searchAfter ? { searchAfter } : { page: 1 }) }))?.contacts ?? []
    let fresh = 0
    for (const c of page) {
      if (seen.has(c.id)) continue
      seen.add(c.id)
      fresh++
      if (c.tags?.some((t) => t.toLowerCase() === "test contact")) { tests++; continue }
      const field = (id?: string) => String((id && c.customFields?.find((f) => f.id === id)?.value) || "")
      people.push({
        id: c.id, first: c.firstName ?? c.firstNameLowerCase ?? "", last: c.lastName ?? c.lastNameLowerCase ?? "",
        phone: c.phone ?? "", email: c.email ?? "", dob: field(dobId) || String(c.dateOfBirth ?? ""), chartId: field(chartId),
      })
    }
    if (page.length < 100) break
    searchAfter = page[page.length - 1].searchAfter
    // Stopping early would give wrong counts that look right, so say so instead.
    if (!fresh || !searchAfter?.length) throw new Error("GoHighLevel stopped paging before the end of the contacts")
  }
  return { people, tests, hasDob: Boolean(dobId), hasChartField: Boolean(chartId) }
}

async function readBoard() {
  const loc = process.env.GHL_LOCATION_ID ?? ""
  const pipes: { id: string; stages?: { id: string; name: string }[] }[] =
    (await ghl("pipelines", `/opportunities/pipelines?locationId=${loc}`))?.pipelines ?? []
  const stages = pipes.find((p) => p.id === PIPELINE)?.stages ?? []
  const stageOf = new Map<string, string>()
  const seen = new Set<string>()
  let next = ""
  for (;;) {
    const j = await ghl("the board", `/opportunities/search?location_id=${loc}&pipeline_id=${PIPELINE}&limit=100${next}`)
    const cards: { id: string; contactId?: string; contact?: { id?: string }; pipelineStageId: string; status?: string }[] = j?.opportunities ?? []
    let fresh = 0
    for (const o of cards) {
      if (seen.has(o.id)) continue
      seen.add(o.id)
      fresh++
      const who = o.contactId ?? o.contact?.id
      if (who && (o.status ?? "open") === "open") stageOf.set(who, o.pipelineStageId)
    }
    if (cards.length < 100) break
    if (!fresh || !j?.meta?.startAfterId) throw new Error("GoHighLevel stopped paging before the end of the board")
    next = `&startAfter=${encodeURIComponent(j.meta.startAfter)}&startAfterId=${encodeURIComponent(j.meta.startAfterId)}`
  }
  return { stages, stageOf }
}

export type Report = {
  ranAt: string
  contacts: number; testsLeftOut: number; charts: number
  noLastName: number; withDob: number
  matched: { exact: number; strong: number; good: number; total: number }
  check: { number: number; two: number; conflict: number; name: number; reach: number; total: number }
  none: number
  visits: { upcoming: number; seen: number; neither: number }
  board: { stage: string; cards: number; matched: number; check: number }[]
  notes: string[]
}

export async function matchbackReport(): Promise<Report> {
  const { people, tests, hasDob, hasChartField } = await readContacts()
  const { stages, stageOf } = await readBoard()
  const charts = await readCharts()
  const match = matcher(charts)
  const results = new Map<string, Match>(people.map((p) => [p.id, match(p)]))
  const all = [...results.values()]
  const matchedIds = all.flatMap((m) => ("chart" in m ? [m.chart] : []))
  const visits = await readVisits(matchedIds)

  const n = (k: Match["kind"]) => all.filter((m) => m.kind === k).length
  const why = (w: string) => all.filter((m) => m.kind === "check" && m.why === w).length
  // Each person counts once: a coming visit first, then seen before, then neither.
  const v = { upcoming: 0, seen: 0, neither: 0 }
  for (const id of matchedIds) {
    const x = visits.get(id)
    if (x?.upcoming) v.upcoming++
    else if (x?.seen) v.seen++
    else v.neither++
  }
  const board = stages.map((s) => {
    const on = people.filter((p) => stageOf.get(p.id) === s.id).map((p) => results.get(p.id)!)
    return { stage: s.name, cards: on.length, matched: on.filter((m) => "chart" in m).length, check: on.filter((m) => m.kind === "check").length }
  })
  const notes: string[] = []
  if (!hasDob) notes.push("GoHighLevel has no date of birth field, so nobody could be matched by date of birth.")
  if (!hasChartField) notes.push("GoHighLevel has no Open Dental patient number field yet, so nobody could be matched by number.")
  if (!stages.length) notes.push("The Primary iD Journey board was not found in GoHighLevel, so the board table is empty.")

  return {
    ranAt: new Date().toISOString(),
    contacts: people.length, testsLeftOut: tests, charts: charts.length,
    noLastName: people.filter((p) => !p.last.trim()).length,
    withDob: people.filter((p) => p.dob.trim()).length,
    matched: { exact: n("exact"), strong: n("strong"), good: n("good"), total: matchedIds.length },
    check: { number: why("number"), two: why("two"), conflict: why("conflict"), name: why("name"), reach: why("reach"), total: n("check") },
    none: n("none"), visits: v, board, notes,
  }
}
