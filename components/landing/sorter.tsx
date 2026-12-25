"use client"

import { useState } from "react"

/** One question. Tap an answer and read what it means. Nothing is stored or sent. */
export function Sorter({ options }: { options: { a: string; r: string }[] }) {
  const [i, setI] = useState(-1)
  return (
    <div>
      <div className="opts">
        {options.map((o, k) => (
          <button key={o.a} type="button" className="opt" aria-pressed={i === k} onClick={() => setI(k)}>{o.a}</button>
        ))}
      </div>
      <div className={i < 0 ? "ans idle" : "ans"} aria-live="polite">{i < 0 ? null : <p>{options[i].r}</p>}</div>
    </div>
  )
}
