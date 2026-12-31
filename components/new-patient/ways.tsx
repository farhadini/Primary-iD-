// Three ways to come in, and what each costs. Used on the first visit page and the integrative page.
// The three visits, their length and price were set on 15 Dec 2026.

const WAYS = [
  { way: "insurance", t: "With your insurance", v: "Billed to your PPO plan", cta: "Book with insurance", has: ["About an hour", "Complete exam, with gum measurements and an oral cancer check", "Close-up photos and x-rays", "3D scan", "Full plan with fees in writing"] },
  { way: "member", t: "As a member", v: "$499 a year", cta: "Join and book", has: ["The same full visit, included", "3D scan, included", "No insurance needed", "Unlimited cleanings and exams", "Whitening"] },
  { way: "express", t: "Express Visit", v: "$99", cta: "Book an Express Visit", has: ["About 40 minutes", "Close-up photos and a gum check", "Focused exam with Dr. Gabi", "X-rays if you need them"], not: ["No 3D scan or full treatment plan"] },
]

export function Ways() {
  return (
    <section className="sec" id="cost">
      <div className="hd"><h2>Three ways <em>to come in</em></h2><p>Pick the one that fits. You can become a member later.</p></div>
      <div className="ways">
        {WAYS.map((w) => (
          <a key={w.way} className="way" href={`/book/?way=${w.way}`}>
            <b>{w.t}</b>
            <strong className="pr">{w.v}</strong>
            <ul>
              {w.has.map((x) => <li key={x}>{x}</li>)}
              {w.not?.map((x) => <li key={x} className="no">{x}</li>)}
            </ul>
            <u>{w.cta}</u>
          </a>
        ))}
      </div>
      <p className="note"><a className="txt" href="/membership/">See everything in the membership</a></p>
    </section>
  )
}
