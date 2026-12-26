"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

// ─────────────────────────────────────────────────────────────────────────
// "How each treatment works": five short films, one per treatment, for the
// options section of /dental-implant/.
//
// - Only the chosen film is loaded, and only once the section is near the
//   screen. It plays without sound while it is on screen.
// - The words are here, not in the picture, so they stay readable on a phone
//   and to screen readers. `at` is the second each step starts in the film.
//   If a film is made again with other timings, change `at` to match.
// - People who ask their device for less motion get the still and a play button.
// - The films are illustrations made from rendered pictures. Source, and the
//   script that builds them: site-redesign/full-arch-3d in the project files.
// ─────────────────────────────────────────────────────────────────────────

type Step = { at: number; name: string; note: string }
export type ImplantFilm = { id: string; tab: string; name: string; def: string; when: string; made: string; steps: Step[] }

const OUT: Step[] = [
  { at: 0, name: "Where it starts", note: "Teeth that can no longer be saved, top and bottom." },
  { at: 3.2, name: "The failing teeth come out", note: "This clears the way for the implants." },
]

export const IMPLANT_FILMS: ImplantFilm[] = [
  {
    id: "all-on-4", tab: "All-on-4", name: "All-on-4",
    def: "A full set of teeth fixed to four implants in each jaw. They stay in, and only your dentist takes them off.",
    when: "All the teeth in one jaw or both, if you want teeth that stay in",
    made: "Titanium or zirconia posts. Acrylic, hybrid or zirconia teeth.",
    steps: [...OUT,
      { at: 5.3, name: "Four implants in the upper jaw", note: "The back two lean, to reach more solid bone." },
      { at: 9.6, name: "Four implants in the lower jaw", note: "Each one works like a new root." },
      { at: 13.6, name: "Connectors go on", note: "One on each implant." },
      { at: 15.7, name: "Your new teeth are attached", note: "One full set on top, one below." },
    ],
  },
  {
    id: "all-on-6", tab: "All-on-6", name: "All-on-6",
    def: "The same fixed teeth, held by six implants in each jaw instead of four. It needs enough healthy bone for the extra two.",
    when: "All the teeth in one jaw or both, when there is bone for six implants",
    made: "Titanium or zirconia posts. Acrylic, hybrid or zirconia teeth.",
    steps: [...OUT,
      { at: 5.3, name: "Six implants in the upper jaw", note: "Two more than All-on-4, to share the load." },
      { at: 10.3, name: "Six implants in the lower jaw", note: "Each one works like a new root." },
      { at: 14.6, name: "Connectors go on", note: "One on each implant." },
      { at: 16.6, name: "Your new teeth are attached", note: "One full set on top, one below." },
    ],
  },
  {
    id: "snap-on-denture", tab: "Snap-on denture", name: "Implant-supported denture",
    def: "A full denture that snaps onto two to four implants. It stays put while you eat and talk, and you take it out to clean it.",
    when: "All the teeth in one jaw, if you are comfortable with removable teeth",
    made: "Titanium posts. Acrylic teeth.",
    steps: [...OUT,
      { at: 5.2, name: "A few implants go in", note: "Four on top and two below in this example." },
      { at: 10.3, name: "Snaps go on", note: "One on each implant." },
      { at: 12.4, name: "The denture clicks on", note: "It holds while you eat and talk." },
      { at: 16, name: "It comes off to be cleaned", note: "You take it out yourself, then click it back on." },
    ],
  },
  {
    id: "implant-bridge", tab: "Implant bridge", name: "Implant bridge",
    def: "Two implants hold a bridge of three or four teeth. The teeth next to the gap don’t have to be ground down to support it.",
    when: "Three or four missing teeth in a row",
    made: "Titanium or zirconia posts. Ceramic teeth.",
    steps: [
      { at: 0, name: "Where it starts", note: "Four missing teeth in a row." },
      { at: 3.3, name: "Two implants go into the bone", note: "One at each end of the gap." },
      { at: 7.7, name: "Connectors go on", note: "One on each implant." },
      { at: 9.9, name: "The bridge is attached", note: "Two implants hold all four teeth." },
    ],
  },
  {
    id: "single-tooth", tab: "Single tooth", name: "Single-tooth implant",
    def: "One post with a crown on top. It replaces a single missing tooth and leaves the teeth on either side alone.",
    when: "One missing tooth",
    made: "A titanium or zirconia post. A ceramic tooth.",
    steps: [
      { at: 0, name: "Where it starts", note: "One missing tooth, with healthy teeth either side." },
      { at: 3.3, name: "One implant goes into the bone", note: "It takes the place of the missing root." },
      { at: 7, name: "A connector goes on", note: "It holds the new tooth." },
      { at: 8.9, name: "The crown is attached", note: "Matched to the teeth beside it." },
    ],
  },
]

const src = (id: string, ext: "mp4" | "webp") => `/videos/implants/${id}.${ext}`

export function ImplantFilms() {
  const [pick, setPick] = useState(0)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [near, setNear] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const wants = useRef(true) // false once the visitor pauses, or asks for less motion
  const seen = useRef(false)
  const chosen = useRef(false)
  const film = IMPLANT_FILMS[pick]

  const play = () => { video.current?.play().catch(() => {}) }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) wants.current = false
    const el = box.current
    if (!el) return
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect() } }, { rootMargin: "500px 0px" })
    const show = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting
      if (e.isIntersecting && wants.current) play()
      else video.current?.pause()
    }, { threshold: 0.4 })
    load.observe(el)
    show.observe(el)
    return () => { load.disconnect(); show.disconnect() }
  }, [])

  // The first film arriving after the section came near, or a film just chosen.
  useEffect(() => {
    if (near && wants.current && (seen.current || chosen.current)) play()
  }, [near, pick])

  const choose = (i: number) => {
    if (i === pick) return
    chosen.current = true
    setNear(true)
    setPick(i)
    setStep(0)
    setPlaying(false)
  }
  const onKey = (e: React.KeyboardEvent) => {
    const n = IMPLANT_FILMS.length
    const to = e.key === "ArrowRight" ? (pick + 1) % n : e.key === "ArrowLeft" ? (pick + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1
    if (to < 0) return
    e.preventDefault()
    choose(to)
    tabs.current[to]?.focus()
  }
  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) { wants.current = true; play() } else { wants.current = false; v.pause() }
  }
  const goTo = (i: number) => {
    const v = video.current
    if (!v) return
    v.currentTime = film.steps[i].at + 0.05
    setStep(i)
    wants.current = true
    play()
    // On a phone the steps sit under the film, so bring the film back into view.
    const r = box.current?.getBoundingClientRect()
    if (r && r.top < 60) window.scrollTo({ top: window.scrollY + r.top - 130, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  }
  const onTime = () => {
    const t = video.current?.currentTime ?? 0
    let i = 0
    film.steps.forEach((s, k) => { if (t >= s.at) i = k })
    setStep(i)
  }

  return (
    <div className="ifm">
      <div className="ifm-tabs" role="tablist" aria-label="Choose a treatment" onKeyDown={onKey}>
        {IMPLANT_FILMS.map((f, i) => (
          <button key={f.id} ref={el => { tabs.current[i] = el }} type="button" role="tab" id={`ifm-tab-${f.id}`} aria-selected={i === pick} aria-controls="ifm-panel" tabIndex={i === pick ? 0 : -1} onClick={() => choose(i)}>
            {f.tab}
          </button>
        ))}
      </div>

      <div className="ifm-panel" role="tabpanel" id="ifm-panel" aria-labelledby={`ifm-tab-${film.id}`}>
        <div className="ifm-stage" ref={box}>
          <video
            key={film.id}
            ref={video}
            src={near ? src(film.id, "mp4") : undefined}
            poster={near ? src(film.id, "webp") : undefined}
            muted
            loop
            playsInline
            preload={near ? "metadata" : "none"}
            aria-label={`${film.name}, shown step by step: ${film.steps.map(s => s.name.toLowerCase()).join(", ")}.`}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={onTime}
          />
          <button type="button" className="ifm-play" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
              {playing ? <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
        </div>

        {/* Phones: the words for the step on screen, right under the film. */}
        <p className="ifm-now" aria-hidden="true"><strong>{film.steps[step].name}</strong>{film.steps[step].note}</p>

        <div className="ifm-side">
          <h3>{film.name}</h3>
          <p className="ifm-def">{film.def}</p>
          <ol className="ifm-steps">
            {film.steps.map((s, i) => (
              <li key={s.name}>
                <button type="button" onClick={() => goTo(i)} aria-current={i === step ? "step" : undefined}>
                  <span className="ifm-n" aria-hidden="true">{i + 1}</span>
                  <span>
                    <strong>{s.name}</strong>
                    <span className="ifm-note">{s.note}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <dl>
            <div><dt>Best for</dt><dd>{film.when}</dd></div>
          </dl>
        </div>
      </div>
      <p className="ifm-fine">
        These films are illustrations, and they show titanium posts. They leave out healing time between steps, and your own plan may differ.
      </p>

      <style>{`
        .ifm { --navy: #0E2240; --blue: #24A7E0; --soft: #3a4a66; --line: rgba(14,34,64,0.12); --sans: var(--font-montserrat), 'Montserrat', 'Helvetica Neue', Arial, sans-serif; }
        .ifm button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left; }
        .ifm button:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
        .ifm-tabs { display: flex; gap: 8px; margin: 0 0 20px; }
        .ifm-tabs button { flex: none; min-height: 44px; padding: 0 20px; border: 1px solid var(--line); border-radius: 999px; background: #FFFFFF; font-family: var(--sans); font-size: 14px; font-weight: 600; color: var(--navy); white-space: nowrap; }
        .ifm-tabs button[aria-selected="true"] { background: var(--navy); border-color: var(--navy); color: #FFFFFF; }
        .ifm-panel { display: grid; grid-template-columns: 1.45fr 1fr; background: #FEFCF9; border: 1px solid var(--line); border-radius: 24px; overflow: hidden; }
        .ifm-stage { position: relative; background: #EEF3F7; min-height: 100%; }
        .ifm-stage video { display: block; width: 100%; height: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
        .ifm .ifm-play { position: absolute; left: 16px; bottom: 16px; width: 44px; height: 44px; border-radius: 999px; display: grid; place-items: center; background: rgba(255,255,255,0.9); color: var(--navy); box-shadow: 0 6px 18px -8px rgba(14,34,64,0.5); }
        .ifm-now { display: none; }
        .ifm-side { padding: 34px 32px 30px; display: flex; flex-direction: column; min-height: 520px; }
        .ifm-side h3 { font-family: Georgia, 'Times New Roman', serif; font-weight: 400; font-size: 26px; line-height: 1.2; letter-spacing: -0.01em; color: var(--navy); margin: 0 0 10px; }
        .ifm-def { font-family: var(--sans); font-size: 14.5px; line-height: 1.6; color: var(--soft); margin: 0 0 18px; }
        .ifm-steps { list-style: none; margin: 0 0 18px; padding: 0; display: grid; gap: 2px; }
        .ifm-steps button { display: grid; grid-template-columns: 26px 1fr; gap: 12px; width: 100%; padding: 8px 10px; margin: 0 -10px; border-radius: 12px; font-family: var(--sans); transition: background 0.25s; }
        .ifm-steps button[aria-current] { background: #E8F6FC; }
        .ifm-n { width: 26px; height: 26px; border-radius: 999px; border: 1px solid var(--line); display: grid; place-items: center; font-size: 12px; font-weight: 600; color: var(--navy); background: #FFFFFF; }
        .ifm-steps button[aria-current] .ifm-n { background: var(--navy); border-color: var(--navy); color: #FFFFFF; }
        .ifm-steps strong { display: block; font-size: 14px; font-weight: 600; line-height: 26px; color: var(--navy); }
        .ifm-steps button:not([aria-current]) .ifm-note { display: none; }
        .ifm-note { display: block; font-size: 13px; line-height: 1.45; color: var(--soft); }
        .ifm-side dl { margin: auto 0 0; padding-top: 16px; border-top: 1px solid var(--line); display: grid; gap: 10px; }
        .ifm-side dl div { display: grid; grid-template-columns: 84px 1fr; gap: 10px; font-family: var(--sans); font-size: 13px; line-height: 1.5; }
        .ifm-side dt { font-weight: 600; color: var(--navy); }
        .ifm-side dd { margin: 0; color: var(--soft); }
        .ifm-fine { font-family: var(--sans); font-size: 12.5px; line-height: 1.55; color: var(--soft); margin: 14px 4px 0; }
        @media (max-width: 980px) {
          .ifm-panel { grid-template-columns: 1fr; }
          .ifm-now { display: block; margin: 0; padding: 14px 20px; min-height: 72px; box-sizing: border-box; background: #E8F6FC; font-family: var(--sans); font-size: 13.5px; line-height: 1.5; color: var(--soft); }
          .ifm-now strong { display: block; font-size: 15px; font-weight: 600; color: var(--navy); }
          .ifm-side { min-height: 0; }
          .ifm-steps { display: none; }
        }
        @media (max-width: 759px) {
          .ifm-tabs { margin: 0 -20px 18px; padding: 4px 20px; overflow-x: auto; scrollbar-width: none; }
          .ifm-tabs::-webkit-scrollbar { display: none; }
          .ifm-tabs button { padding: 0 16px; font-size: 13.5px; }
          .ifm-side { padding: 22px 20px 22px; }
        }
        @media (prefers-reduced-motion: reduce) { .ifm-steps button { transition: none; } }
      `}</style>
    </div>
  )
}
