"use client"

import { useState } from "react"
import { FIRST_LOOK } from "./chapters"

/** Five questions, one from each part. No score, no contact details, nothing sent. */
export function FirstLook() {
  const [i, setI] = useState(0)
  const [picks, setPicks] = useState<number[]>([])
  const done = i >= FIRST_LOOK.length
  const flagged = FIRST_LOOK.filter((q, k) => !q.fine.includes(picks[k]))
  const first = flagged[0]

  const pick = (o: number) => {
    setPicks((p) => { const n = [...p]; n[i] = o; return n })
    setI(i + 1)
  }

  return (
    <div className="fl">
      <div className="bars" aria-hidden="true">
        {FIRST_LOOK.map((q, k) => <i key={q.name} style={{ background: k < i ? q.color : undefined }} />)}
      </div>
      {done ? (
        <div aria-live="polite">
          <h3>{first ? "Here’s where we’d look first." : "Nothing here worries us."}</h3>
          <ul className="res">
            {FIRST_LOOK.map((q, k) => {
              const ok = q.fine.includes(picks[k])
              return <li key={q.name}><i style={{ background: q.color }} /><b>{q.name}</b><span>{ok ? "Looks fine so far" : "Worth a closer look"}</span></li>
            })}
          </ul>
          <p>{first ? first.next : "The full set of questions looks further, and gives you a starting point to keep."}</p>
          <div className="acts" style={{ marginTop: 16 }}>
            <a className="pill" href={first?.href ?? "/primary-id/"}>Build my Primary iD</a>
            <button type="button" className="txt" onClick={() => { setI(0); setPicks([]) }}>Start again</button>
          </div>
        </div>
      ) : (
        <div>
          <p className="eb">{FIRST_LOOK[i].name}</p>
          <h3>{FIRST_LOOK[i].q}</h3>
          <div className="opts">
            {FIRST_LOOK[i].options.map((o, k) => <button key={o} type="button" className="opt" onClick={() => pick(k)}>{o}</button>)}
          </div>
          {i > 0 ? <button type="button" className="txt" onClick={() => setI(i - 1)}>Back</button> : null}
        </div>
      )}
    </div>
  )
}
