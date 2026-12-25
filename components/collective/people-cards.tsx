"use client"

import { useRef, useState } from "react"
import type { PublicPerson } from "./collective-page"

/** Four cards. A tap opens the person's own page-width card. */
export function People({ people, tel }: { people: PublicPerson[]; tel: string }) {
  const box = useRef<HTMLDialogElement>(null)
  const [k, setK] = useState(0)
  const p = people[k]
  return (
    <>
      <ul className="ppl">
        {people.map((q, i) => (
          <li key={q.name}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setK(i)
                box.current?.showModal()
              }}
            >
              <img src={`/api/collective-page/${i}/`} alt="" loading="lazy" />
              <span className="in">
                <b>{q.name}</b>
                <small>{q.role}</small>
                <span>{q.line}</span>
                <u>Read more</u>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={box}
        className="who-box"
        aria-labelledby="who-name"
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
      >
        <div>
          <img src={`/api/collective-page/${k}/`} alt={p.name} loading="lazy" />
          <div className="in">
            <div className="nm">
              <small>{p.role}</small>
              <h3 id="who-name">{p.name}</h3>
            </div>
            {p.detail.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <div className="bt">
              <a className="pill" href={tel}>
                Call to book
              </a>
            </div>
          </div>
          <button type="button" className="x" aria-label="Close" onClick={() => box.current?.close()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
      </dialog>
    </>
  )
}
