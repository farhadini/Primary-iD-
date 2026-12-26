// ─────────────────────────────────────────────────────────────────────────
// Open Dental, READ ONLY.
//
// The only call in this file is Open Dental's read-only query endpoint
// (Queries, ShortQuery), which Open Dental itself refuses if a query would
// change anything. There is no function here that creates, edits or deletes.
// Writing is a later step and needs Farhad's yes. Plan: "7 Systems/Primary iD
// to Open Dental - field map.md" in the Primary iD Project.
//
// Keys: OPENDENTAL_DEV_KEY and OPENDENTAL_CUSTOMER_KEY, entered in Vercel by
// Farhad, Production only. Server side only. Errors carry a status code and
// nothing else: a request or response body can hold patient details.
// ─────────────────────────────────────────────────────────────────────────

const BASE = (process.env.OPENDENTAL_API_BASE || "https://api.opendental.com/api/v1").replace(/\/+$/, "")

/** Preview and local builds never reach Open Dental, even if the keys are there. */
export const openDentalReady = () =>
  Boolean(process.env.OPENDENTAL_DEV_KEY && process.env.OPENDENTAL_CUSTOMER_KEY) && process.env.VERCEL_ENV === "production"

export class OpenDentalError extends Error {
  constructor(public status: number) {
    super(`Open Dental answered ${status}`)
  }
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// Open Dental allows one request a second for this key.
const GAP = 1100
let last = 0

export type Row = Record<string, unknown>

/** One read-only query. Open Dental returns at most 100 rows. */
export async function readQuery(sql: string): Promise<Row[]> {
  if (!openDentalReady()) throw new Error("Open Dental is not connected here")
  if (!/^\s*select\b/i.test(sql) || sql.includes(";")) throw new Error("Only a single SELECT is allowed")
  for (let attempt = 0; ; attempt++) {
    const pause = last + GAP - Date.now()
    if (pause > 0) await wait(pause)
    last = Date.now()
    const r = await fetch(`${BASE}/queries/ShortQuery`, {
      method: "PUT",
      headers: {
        Authorization: `ODFHIR ${process.env.OPENDENTAL_DEV_KEY?.trim()}/${process.env.OPENDENTAL_CUSTOMER_KEY?.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ SqlCommand: sql }),
      cache: "no-store",
      signal: AbortSignal.timeout(65_000),
    })
    if (r.status === 429 && attempt < 4) {
      await wait(Math.min(Number(r.headers.get("retry-after")) || 2 ** attempt * 2, 30) * 1000)
      continue
    }
    if (!r.ok) throw new OpenDentalError(r.status)
    const rows = await r.json()
    if (!Array.isArray(rows)) throw new Error("Open Dental sent something that is not a list of rows")
    return rows
  }
}

/** Does the connection work, which version is the office on, how many charts are there. */
export async function checkConnection(): Promise<{ version: string; charts: number }> {
  const v = await readQuery("SELECT ValueString AS v FROM preference WHERE PrefName='ProgramVersion'")
  const c = await readQuery("SELECT COUNT(*) AS n FROM patient WHERE PatStatus<>4")
  return { version: String(v[0]?.v ?? "unknown"), charts: Number(c[0]?.n ?? 0) }
}

export type Chart = { id: number; first: string; last: string; dob: string; phones: string[]; email: string }

/** Every chart that is not deleted, 100 at a time, only the columns matching needs. */
export async function readCharts(): Promise<Chart[]> {
  const out: Chart[] = []
  let after = Number.NEGATIVE_INFINITY
  for (;;) {
    const rows = await readQuery(
      "SELECT PatNum, FName, LName, DATE_FORMAT(Birthdate,'%Y-%m-%d') AS dob, WirelessPhone, HmPhone, Email " +
        `FROM patient WHERE PatStatus<>4${Number.isFinite(after) ? ` AND PatNum>${after}` : ""} ORDER BY PatNum`,
    )
    for (const r of rows) {
      const id = Number(r.PatNum)
      if (!Number.isSafeInteger(id) || id <= after) throw new Error("Open Dental sent charts out of order")
      after = id
      out.push({
        id, first: String(r.FName ?? ""), last: String(r.LName ?? ""), dob: String(r.dob ?? ""),
        phones: [String(r.WirelessPhone ?? ""), String(r.HmPhone ?? "")], email: String(r.Email ?? ""),
      })
    }
    if (rows.length < 100) return out
  }
}

/** For these charts: is a visit coming up, and has one ever been completed. */
export async function readVisits(ids: number[]): Promise<Map<number, { upcoming: boolean; seen: boolean }>> {
  const out = new Map<number, { upcoming: boolean; seen: boolean }>()
  const clean = [...new Set(ids)].filter(Number.isSafeInteger)
  for (let i = 0; i < clean.length; i += 100) {
    // AptStatus 1 is scheduled, 2 is complete.
    const rows = await readQuery(
      "SELECT PatNum, SUM(AptStatus=1 AND AptDateTime>=NOW()) AS up, SUM(AptStatus=2) AS done " +
        `FROM appointment WHERE PatNum IN (${clean.slice(i, i + 100).join(",")}) GROUP BY PatNum`,
    )
    for (const r of rows) out.set(Number(r.PatNum), { upcoming: Number(r.up) > 0, seen: Number(r.done) > 0 })
  }
  return out
}
