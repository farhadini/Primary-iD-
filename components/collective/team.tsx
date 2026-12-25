"use client"

import { useRef, useState } from "react"
import type { PublicPerson } from "./collective-page"

/** Equal cards. Opening one spreads it across the row with a longer bio. */
export function Team({ people }: { people: PublicPerson[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(-1)
  const p = people[at]
  const open = (i: number) => {
    setAt(i)
    requestAnimationFrame(() => {
      const el = box.current
      if (!el) return
      const top = el.getBoundingClientRect().top
      if (top < 80 || top > window.innerHeight * 0.4) window.scrollBy({ top: top - 96, behavior: "smooth" })
      el.querySelector<HTMLElement>(i < 0 ? `[data-i="${at}"]` : ".wide button")?.focus({ preventScroll: true })
    })
  }
  return (
    <div className="team" data-open={p ? "" : undefined} ref={box} onKeyDown={(e) => e.key === "Escape" && p && open(-1)}>
      {p && (
        <div className="wide">
          <img src={`/api/collective-page/${at}/`} alt={p.name} />
          <div className="nm">
            <small>{p.role}</small>
            <h3>{p.name}</h3>
          </div>
          <div className="bio">
            {p.detail.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <button type="button" aria-expanded="true" onClick={() => open(-1)}>
              Close
            </button>
          </div>
        </div>
      )}
      {people.map(
        (q, i) =>
          i !== at && (
            <button key={q.name} type="button" className="mini" data-i={i} aria-expanded="false" onClick={() => open(i)}>
              <img src={`/api/collective-page/${i}/`} alt="" loading="lazy" />
              <b>{q.name}</b>
              <small>{q.role}</small>
              <span>{q.line}</span>
              <strong>
                Read more <i>+</i>
              </strong>
            </button>
          ),
      )}
    </div>
  )
}
