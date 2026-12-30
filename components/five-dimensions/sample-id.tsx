"use client"

import { useState } from "react"
import { CHAPTERS } from "./chapters"

/** One plain line for each part, shown when it is picked. */
const LINES: Record<string, string> = {
  oral: "Teeth, gums and saliva. Here, gums that bleed.",
  sleep: "How well you breathe at night. Here, loud snoring.",
  nutrition: "What you eat and drink. Here, a few sugary drinks a week.",
  family: "What runs in your family, so we know what to watch.",
  longevity: "Everyday habits. The lowest here, so the most room to improve.",
}

const C = 160
const R = 118
const at = (i: number, v: number) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / CHAPTERS.length
  return [+(C + Math.cos(a) * R * v).toFixed(2), +(C + Math.sin(a) * R * v).toFixed(2)]
}
const SHAPE = CHAPTERS.map((c, i) => at(i, c.score / 100).join(",")).join(" ")
const TOTAL = Math.round(CHAPTERS.reduce((a, c) => a + c.score, 0) / CHAPTERS.length)
const LOWEST = CHAPTERS.reduce((a, c, i) => (c.score < CHAPTERS[a].score ? i : a), 0)

/** The Primary iD itself: five scores as one shape. Pick a part to read it. */
export function SampleId() {
  const [on, setOn] = useState(LOWEST)
  const c = CHAPTERS[on]
  return (
    <figure className="pid">
      <figcaption><b>Sample Primary iD</b><span>{TOTAL}<small> / 100</small></span></figcaption>
      <div className="rad">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <defs>
            <filter id="pid-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="26" /></filter>
            <clipPath id="pid-shape"><polygon points={SHAPE} /></clipPath>
          </defs>
          {[0.25, 0.5, 0.75, 1].map((k) => <circle key={k} cx={C} cy={C} r={R * k} fill="none" stroke="rgba(14,34,64,.09)" />)}
          <g className="grow">
            <g clipPath="url(#pid-shape)">
              <rect width="320" height="320" fill="#fefcf9" />
              {CHAPTERS.map((d, i) => { const [x, y] = at(i, 0.62); return <circle key={d.slug} cx={x} cy={y} r="72" fill={d.color} opacity=".9" filter="url(#pid-soft)" /> })}
            </g>
            {CHAPTERS.map((d, i) => { const [x, y] = at(i, d.score / 100); return <circle key={d.slug} cx={x} cy={y} r={i === on ? 8 : 5} fill={d.color} stroke="#fff" strokeWidth="2.5" /> })}
          </g>
        </svg>
        {CHAPTERS.map((d, i) => {
          const [x, y0] = at(i, 1.24)
          const y = i === 1 || i === 4 ? y0 - 24 : y0
          return (
            <button key={d.slug} type="button" aria-pressed={i === on} onClick={() => setOn(i)} style={{ left: `${(x / 320) * 100}%`, top: `${(y / 320) * 100}%` }}>
              <i style={{ background: d.color }} />{d.name}<b>{d.score}</b>
            </button>
          )
        })}
      </div>
      <p aria-live="polite"><b>{c.name}, {c.score}.</b> {LINES[c.slug]}</p>
    </figure>
  )
}
