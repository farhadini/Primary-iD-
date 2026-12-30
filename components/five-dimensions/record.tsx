"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Clip } from "@/components/new-patient/visit"

// The record we are building: an x-ray, a 3D scan and a plan inside the
// Primary iD. A sample, labelled as one, and never shown as something patients
// have today. The x-ray is drawn for this page; it is nobody's.
//
// Laptop: three tabs, and what you pick is marked on the picture.
// Phone: three swipe cards with everything marked, so nothing needs a tap.

const XRAY = "/images/primary-id-xray-sample.webp"

type Mark = { t: string; p: string; x: number; y: number }
const FOUND: Mark[] = [
  { t: "A small cavity between two teeth", p: "Too early to feel. The easiest time to fix it.", x: 43.5, y: 37 },
  { t: "An older filling", p: "Still sealed. We look at it again next year.", x: 51.7, y: 61 },
  { t: "Bone at a healthy level", p: "It’s holding your teeth well.", x: 35.8, y: 83 },
]
const SCAN: Mark[] = [
  { t: "Upper jaw", p: "The bone that holds your top teeth, right under the sinuses.", x: 59, y: 50 },
  { t: "Lower jaw", p: "Its shape and thickness, all the way back to the joint.", x: 60, y: 87 },
  { t: "The nerve, in red", p: "What we stay clear of when we plan an implant.", x: 40, y: 75 },
]
const PLAN = [
  { when: "First", t: "Calm the gums", from: "You told us they bleed", see: null },
  { when: "Next", t: "Fix one small cavity", from: "Found on your x‑ray", see: 0 },
  { when: "Can wait", t: "Watch the older filling", from: "Seen on your x‑ray", see: 1 },
] as const

const TABS = ["Your x‑ray", "Your 3D scan", "Your plan"]

function Marks({ items, on, pick }: { items: Mark[]; on: number; pick: (i: number) => void }) {
  return items.map((m, i) => (
    <button key={m.t} type="button" className={i === on ? "mk on" : "mk"} style={{ left: `${m.x}%`, top: `${m.y}%` }} aria-label={m.t} onClick={() => pick(i)}><i>{i + 1}</i></button>
  ))
}

function List({ items, on, pick }: { items: Mark[]; on: number; pick: (i: number) => void }) {
  return (
    <ol className="fnd">
      {items.map((m, i) => (
        <li key={m.t} className={i === on ? "on" : undefined}>
          <button type="button" aria-pressed={i === on} onClick={() => pick(i)}><i>{i + 1}</i><b>{m.t}</b><span>{m.p}</span></button>
        </li>
      ))}
    </ol>
  )
}

export function Record() {
  const [tab, setTab] = useState(0)
  const [x, setX] = useState(0)
  const [s, setS] = useState(0)
  const [card, setCard] = useState(0)
  const row = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = row.current
    if (!el) return
    const read = () => {
      const first = el.children[0] as HTMLElement
      setCard(Math.min(TABS.length - 1, Math.round(el.scrollLeft / (first.offsetWidth + 10))))
    }
    el.addEventListener("scroll", read, { passive: true })
    return () => el.removeEventListener("scroll", read)
  }, [])

  const show = (i: number) => { setX(i); setTab(0) }

  const panels: { pic: ReactNode; words: ReactNode }[] = [
    {
      pic: <><img src={XRAY} alt="A sample x-ray of back teeth, with three places marked" loading="lazy" /><Marks items={FOUND} on={x} pick={setX} /></>,
      words: <><h3>What the x‑ray shows, in plain words</h3><List items={FOUND} on={x} pick={setX} /><p className="by">Read by software, checked by Dr. Gabi.</p></>,
    },
    {
      pic: <><Clip src="/videos/new-patient/scan.mp4" poster="/videos/new-patient/scan.webp" label="A sample 3D scan showing teeth, roots and both jaws" /><Marks items={SCAN} on={s} pick={setS} /></>,
      words: <><h3>Your teeth, roots and jaws in 3D</h3><List items={SCAN} on={s} pick={setS} /></>,
    },
    {
      pic: (
        <ol className="stp">
          {PLAN.map((p) => {
            const m = p.see === null ? null : FOUND[p.see]
            return (
              <li key={p.t}>
                {m ? <span className="crp" style={{ backgroundImage: `url(${XRAY})`, backgroundPosition: `${((m.x * 3.4 - 50) / 240) * 100}% ${((m.y * 3.4 - 50) / 240) * 100}%` }} />
                  : <span className="crp say">Bleed when you brush?<b>Yes</b></span>}
                <div>
                  <small>{p.when}</small><b>{p.t}</b><span>{p.from}</span>
                  {p.see === null ? null : <button type="button" className="txt" onClick={() => show(p.see)}>Show me on the x‑ray</button>}
                </div>
              </li>
            )
          })}
        </ol>
      ),
      words: <><h3>What to do, in order, and why</h3><p className="pw">Every step sits beside the picture or the answer it came from, with its fee. You ask a question or book the step from the same place.</p></>,
    },
  ]

  return (
    <div className="rec">
      <div className="bar">
        <b>Sample Primary iD</b>
        <div role="tablist" aria-label="Parts of the record">
          {TABS.map((t, i) => <button key={t} type="button" role="tab" id={`rec-t${i}`} aria-controls={`rec-p${i}`} aria-selected={i === tab} onClick={() => setTab(i)}>{t}</button>)}
        </div>
      </div>
      <div className="row" ref={row}>
        {panels.map((p, i) => (
          <div key={TABS[i]} id={`rec-p${i}`} role="tabpanel" aria-labelledby={`rec-t${i}`} className={i === tab ? "pnl on" : "pnl"}>
            <div className={i === 2 ? "pic plan" : "pic"}>{p.pic}</div>
            <div className="wds">{p.words}</div>
          </div>
        ))}
      </div>
      <div className="dts" aria-hidden="true">{TABS.map((t, i) => <i key={t} className={i === card ? "on" : undefined} />)}</div>
    </div>
  )
}
