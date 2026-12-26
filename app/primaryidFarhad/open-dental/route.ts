// The private Open Dental page: check the connection, then run the matchback
// report. Reads only, counts only. Behind the private page password, which
// proxy.ts asks for and this route checks again.
import { checkConnection, openDentalReady, OpenDentalError } from "@/lib/opendental"
import { GoHighLevelError, matchbackReport, type Report } from "@/lib/matchback-report"
import { privatePageOk } from "@/lib/private-page"

export const dynamic = "force-dynamic"
export const maxDuration = 800

const esc = (s: unknown) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!)
const n = (v: number) => v.toLocaleString("en-US")

function page(body: string, status = 200) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Open Dental connection</title><style>
body{margin:0;background:#FAF8F5;color:#4A4A5A;font:16px/1.55 Montserrat,system-ui,sans-serif}main{max-width:720px;margin:0 auto;padding:40px 20px 80px}
h1,h2{color:#0E2240;line-height:1.2}h1{font-size:30px}h2{font-size:20px;margin:36px 0 10px}table{width:100%;border-collapse:collapse;background:#fff}
td,th{padding:10px 12px;border-bottom:1px solid rgba(14,34,64,.07);text-align:left}td:not(:first-child),th:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}
.b{display:inline-block;margin:6px 10px 6px 0;padding:12px 20px;border-radius:999px;background:#0E2240;color:#fff;text-decoration:none}.b.wait{opacity:.5;pointer-events:none}.big{font-size:20px;color:#0E2240}
</style></head><body><main><h1>Open Dental connection</h1>${body}<script>document.querySelectorAll("a.b").forEach(function(a){a.addEventListener("click",function(){document.querySelectorAll("a.b").forEach(function(x){x.classList.add("wait")});a.textContent="Working. Keep this page open"})})</script></main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" } },
  )
}

const BUTTONS = `<p><a class="b" href="?do=check">1. Check the connection</a><a class="b" href="?do=report">2. Run the report</a></p><p>This only reads. It changes nothing in Open Dental or GoHighLevel, and shows counts, never names. The report can take several minutes.</p>`
const table = (rows: [string, number][]) => `<table>${rows.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${n(v)}</td></tr>`).join("")}</table>`

function reportHtml(r: Report) {
  const onBoard = r.board.reduce((a, s) => a + s.cards, 0)
  const mixed = r.board.reduce((a, s) => a + s.matched, 0)
  return `<p class="big">${n(r.matched.total)} of ${n(r.contacts)} people in GoHighLevel already have a chart in Open Dental. ${n(mixed)} of the ${n(onBoard)} open cards on the new patient board belong to them.</p>
<h2>Matching</h2>${table([
    ["Matched by patient number", r.matched.exact], ["Matched by name and date of birth", r.matched.strong], ["Matched by name and phone or email", r.matched.good],
    ["Needs a person to check", r.check.total], ["No chart found", r.none],
  ])}
<h2>Why some need a check</h2>${table([
    ["Phone or email fits, but the full name is missing or different", r.check.reach], ["Only the name fits", r.check.name], ["Two or more charts fit", r.check.two],
    ["Name and phone or email fit, date of birth does not", r.check.conflict], ["The patient number and last name disagree", r.check.number],
  ])}
<h2>Matched people, by visit</h2>${table([["Visit coming up", r.visits.upcoming], ["Seen before, nothing coming up", r.visits.seen], ["No visit either way", r.visits.neither]])}
<h2>The new patient board</h2><table><tr><th>Stage</th><th>Open cards</th><th>Have a chart</th><th>Check</th></tr>${r.board.map((s) => `<tr><td>${esc(s.stage)}</td><td>${n(s.cards)}</td><td>${n(s.matched)}</td><td>${n(s.check)}</td></tr>`).join("")}</table>
<h2>What was read</h2>${table([["Charts in Open Dental", r.charts], ["People in GoHighLevel", r.contacts], ["Of those, no last name", r.noLastName], ["Of those, with a date of birth", r.withDob], ["Test contacts left out", r.testsLeftOut]])}
${r.notes.map((x) => `<p>${esc(x)}</p>`).join("")}`
}

function explain(e: unknown): string {
  if (e instanceof OpenDentalError) {
    if (e.status === 401) return "Open Dental refused the keys (401). Check both keys in Vercel, that the customer key is enabled in the office's API setup, and that it lists Queries."
    if (e.status === 400) return "Open Dental could not answer (400). Most often the office's eConnector is not running."
    if (e.status === 504) return "Open Dental took too long to answer (504). Try again outside office hours."
    return `Open Dental answered with an error (${e.status}).`
  }
  if (e instanceof GoHighLevelError) return `GoHighLevel refused ${e.what} (${e.status}). ${e.status === 401 || e.status === 403 ? "Its key may be missing permission to read this." : ""}`
  return "The run stopped before it finished, so there are no counts to show."
}

export async function GET(req: Request) {
  if (!privatePageOk(req.headers.get("authorization"))) return new Response("This page is private.", { status: 401 })
  if (!openDentalReady())
    return page("<p>Not connected yet. The two Open Dental keys are not on this version of the website. Add them in Vercel for Production, then redeploy.</p>")
  const act = new URL(req.url).searchParams.get("do")
  try {
    if (act === "check") {
      const c = await checkConnection()
      console.log("[open-dental] check ok", JSON.stringify(c))
      return page(`<p class="big">Connected. The office is on Open Dental ${esc(c.version)}, with ${n(c.charts)} charts.</p>${BUTTONS}`)
    }
    if (act === "report") {
      const r = await matchbackReport()
      console.log("[open-dental] matchback", JSON.stringify(r)) // counts only
      return page(reportHtml(r))
    }
    return page(BUTTONS)
  } catch (e) {
    // The kind of failure only: a message from either system could carry patient details.
    const what = explain(e)
    console.error("[open-dental] stopped:", what, e instanceof Error ? e.name : "")
    return page(`<p class="big">${esc(what)}</p>${BUTTONS}`, 502)
  }
}
