"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { IMPLANT_FILMS } from "@/components/implant-films-data"

// ─────────────────────────────────────────────────────────────────────────
// "Which one fits you?": the guide to the treatment options on /dental-implant/.
// Two plain questions pick one of five short films and four facts about it, so
// nobody has to know the treatment names first. Every option is also listed
// side by side under "Compare all five".
//
// - Only the chosen film is loaded, and only once the section is near the
//   screen. It plays without sound while it is on screen.
// - The words are in implant-films-data.ts, not in the picture, so they stay readable on a phone
//   and to screen readers. `at` is the second each step starts in the film.
//   If a film is made again with other timings, change `at` to match.
// - People who ask their device for less motion get the still and a play button.
// - The films are illustrations made from rendered pictures. Source, and the
//   script that builds them: site-redesign/full-arch-3d in the project files.
// ─────────────────────────────────────────────────────────────────────────

// The questions, in the visitor's words. `films` is what each answer can lead to.
const MISSING = [
  { label: "One tooth", film: "single-tooth" },
  { label: "A few in a row", film: "implant-bridge" },
  { label: "Most or all of them", film: "all-on-4" },
]
const WEAR = [
  { label: "They stay in", film: "all-on-4" },
  { label: "I can take them out", film: "snap-on-denture" },
]
const COUNT = [
  { label: "Four implants", film: "all-on-4" },
  { label: "Six implants", film: "all-on-6" },
]
const FULL = ["all-on-4", "all-on-6", "snap-on-denture"]

const src = (id: string, ext: "mp4" | "webp") => `/videos/implants/${id}.${ext}`

export function ImplantFilms() {
  const [pick, setPick] = useState(0)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [near, setNear] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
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

  const choose = (id: string) => {
    const i = IMPLANT_FILMS.findIndex(f => f.id === id)
    if (i === pick) return
    chosen.current = true
    setNear(true)
    setPick(i)
    setStep(0)
    setPlaying(false)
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
  }
  const onTime = () => {
    const t = video.current?.currentTime ?? 0
    let i = 0
    film.steps.forEach((s, k) => { if (t >= s.at) i = k })
    setStep(i)
  }

  const full = FULL.includes(film.id)
  const ask = (q: string, options: { label: string; film: string }[], on: (id: string) => boolean) => (
    <div className="ifm-q" role="group" aria-label={q}>
      <p>{q}</p>
      <div>
        {options.map(o => (
          <button key={o.label} type="button" aria-pressed={on(o.film)} onClick={() => { if (!on(o.film)) choose(o.film) }}>{o.label}</button>
        ))}
      </div>
    </div>
  )

  return (
    <div className="ifm">
      <div className="ifm-ask">
        {ask("What are you missing?", MISSING, id => id === film.id || (full && id === "all-on-4"))}
        {full ? ask("How do you want to wear them?", WEAR, id => (id === "snap-on-denture") === (film.id === "snap-on-denture")) : null}
      </div>

      <div className="ifm-panel">
        <div>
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

        {/* The words for the step on screen. Each number jumps to its step. */}
        <div className="ifm-now">
          <p><strong>{film.steps[step].name}</strong>{film.steps[step].note}</p>
          <ol>
            {film.steps.map((s, i) => (
              <li key={s.name}><button type="button" onClick={() => goTo(i)} aria-label={`Step ${i + 1}: ${s.name}`} aria-current={i === step ? "step" : undefined}><i /></button></li>
            ))}
          </ol>
        </div>
        </div>

        <div className="ifm-side" aria-live="polite">
          <h3>{film.name}</h3>
          <p className="ifm-def">{film.def}</p>
          {full && film.id !== "snap-on-denture" ? (
            <div className="ifm-count" role="group" aria-label="Number of implants">
              {COUNT.map(o => <button key={o.film} type="button" aria-pressed={o.film === film.id} onClick={() => choose(o.film)}>{o.label}</button>)}
            </div>
          ) : null}
          <dl>
            <div><dt>Do they come out?</dt><dd>{film.out}</dd></div>
            <div><dt>Implants</dt><dd>{film.count}</dd></div>
            <div><dt>Teeth made of</dt><dd>{film.made}</dd></div>
            <div><dt>Good to know</dt><dd>{film.note}</dd></div>
          </dl>
          <a href="#virtual-consult" data-consult-track="consult" data-consult-cta={`option-${film.id}`} className="ifm-cta">Ask if this fits you</a>
        </div>
      </div>
      <p className="ifm-fine">
        These films are illustrations, and they show titanium posts. They leave out healing time between steps, and your own plan may differ.
      </p>

      <style>{`
        .ifm { --navy: #0E2240; --blue: #24A7E0; --soft: #3a4a66; --line: rgba(14,34,64,0.12); --sans: var(--font-montserrat), 'Montserrat', 'Helvetica Neue', Arial, sans-serif; }
        .ifm button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left; }
        .ifm button:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
        .ifm-ask { display: flex; flex-wrap: wrap; gap: 28px 64px; margin: 0 0 32px; min-height: 86px; }
        .ifm-q p { margin: 0 0 12px; font-family: var(--sans); font-size: 16px; color: rgba(255,255,255,0.8); }
        .ifm-q > div { display: flex; flex-wrap: wrap; gap: 8px; }
        .ifm-q button { min-height: 48px; padding: 0 22px; border: 1px solid rgba(255,255,255,0.34); border-radius: 999px; font-family: var(--sans); font-size: 15px; font-weight: 600; color: #FFFFFF; }
        .ifm-q button[aria-pressed="true"] { background: #FFFFFF; border-color: #FFFFFF; color: var(--navy); }
        .ifm-panel { display: grid; grid-template-columns: 1.45fr 1fr; background: #FEFCF9; border: 1px solid var(--line); border-radius: 24px; overflow: hidden; }
        .ifm-stage { position: relative; background: #EEF3F7; }
        .ifm-stage video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
        .ifm .ifm-play { position: absolute; left: 16px; bottom: 16px; width: 44px; height: 44px; border-radius: 999px; display: grid; place-items: center; background: rgba(255,255,255,0.9); color: var(--navy); box-shadow: 0 6px 18px -8px rgba(14,34,64,0.5); }
        .ifm-now { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 18px 24px; min-height: 92px; box-sizing: border-box; }
        .ifm-now p { margin: 0; font-family: var(--sans); font-size: 14.5px; line-height: 1.5; color: var(--soft); }
        .ifm-now strong { display: block; font-size: 16px; font-weight: 600; color: var(--navy); }
        .ifm-now ol { flex: none; display: flex; list-style: none; margin: 0; padding: 0; }
        .ifm-now li button { display: grid; place-items: center; width: 24px; height: 44px; }
        .ifm-now i { width: 8px; height: 8px; border-radius: 50%; background: rgba(14,34,64,0.24); }
        .ifm-now button[aria-current] i { background: var(--navy); transform: scale(1.3); }
        .ifm-side { padding: 40px 36px 36px; display: flex; flex-direction: column; min-height: 580px; box-sizing: border-box; }
        .ifm-side h3 { font-family: Georgia, 'Times New Roman', serif; font-weight: 400; font-size: 30px; line-height: 1.15; letter-spacing: -0.015em; color: var(--navy); margin: 0 0 12px; }
        .ifm-def { font-family: var(--sans); font-size: 16px; line-height: 1.55; color: var(--soft); margin: 0 0 20px; }
        .ifm-count { display: flex; align-self: flex-start; padding: 4px; margin: 0 0 20px; border-radius: 999px; background: #E8F6FC; }
        .ifm-count button { min-height: 44px; padding: 0 18px; border-radius: 999px; font-family: var(--sans); font-size: 14px; font-weight: 600; color: var(--navy); }
        .ifm-count button[aria-pressed="true"] { background: #FFFFFF; box-shadow: 0 2px 8px -3px rgba(14,34,64,0.35); }
        .ifm-side dl { margin: 0 0 26px; display: grid; gap: 14px; }
        .ifm-side dl div { display: grid; grid-template-columns: 124px 1fr; gap: 14px; font-family: var(--sans); font-size: 15px; line-height: 1.45; }
        .ifm-side dt { font-weight: 600; color: var(--navy); }
        .ifm-side dd { margin: 0; color: var(--soft); }
        .ifm-cta { display: flex; align-items: center; justify-content: center; min-height: 54px; margin-top: auto; border-radius: 999px; background: var(--navy); color: #FFFFFF; font-family: var(--sans); font-size: 15.5px; font-weight: 600; text-decoration: none; }
        .ifm-fine { font-family: var(--sans); font-size: 12.5px; line-height: 1.55; color: var(--soft); margin: 14px 4px 0; }
        @media (max-width: 980px) {
          .ifm-panel { grid-template-columns: 1fr; }
          .ifm-side { min-height: 0; }
        }
        @media (max-width: 759px) {
          .ifm-ask { gap: 24px; margin-bottom: 24px; }
          .ifm-q button { min-height: 46px; padding: 0 16px; font-size: 14.5px; }
          .ifm-now { padding: 16px 20px; min-height: 104px; align-items: flex-start; flex-direction: column; gap: 4px; }
          .ifm-now p { min-height: 46px; }
          .ifm-now ol { margin-left: -8px; }
          .ifm-side { padding: 12px 20px 24px; }
          .ifm-side dl div { grid-template-columns: 108px 1fr; }
        }
      `}</style>
    </div>
  )
}
