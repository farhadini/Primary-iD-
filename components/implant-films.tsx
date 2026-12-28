"use client"

import { useEffect, useRef, useState } from "react"
import { IMPLANT_FILMS } from "@/components/implant-films-data"
import { Clip } from "@/components/full-arch/clip"
import { Swipe } from "@/components/full-arch/swipe"

// ─────────────────────────────────────────────────────────────────────────
// The treatment options on /dental-implant/: four choices side by side, each a
// short moving preview with one line. Farhad, 26 Dec 2026: no questions and no
// switches ("a puzzle"), and not even a heading that asks one ("mental load").
// A visitor must understand the options without pressing anything. Opening a
// card plays the whole film, large, with the facts.
//
// - The previews are <id>-preview.mp4, cut from the films, 100 to 160 KB each.
//   The whole film loads only when its card is opened. Neither has sound.
// - The words are in implant-films-data.ts, not in the picture, so they stay
//   readable on a phone and to screen readers. `at` is the second each step
//   starts in the film. If a film is made again, change `at` to match.
// - People who ask their device for less motion press play themselves.
// - The films are illustrations. Source, and the script that builds them:
//   site-redesign/full-arch-3d in the project files.
// ─────────────────────────────────────────────────────────────────────────

const src = (id: string, ext: "mp4" | "webp") => `/videos/implants/${id}.${ext}`

export function ImplantOptions() {
  const box = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [pick, setPick] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const film = pick === null ? null : IMPLANT_FILMS[pick]

  useEffect(() => {
    if (pick === null) return
    box.current?.showModal()
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.play().catch(() => {})
  }, [pick])

  const open = (i: number) => { setStep(0); setPlaying(false); setPick(i) }
  const toggle = () => {
    const v = video.current
    if (v?.paused) v.play().catch(() => {})
    else v?.pause()
  }
  const onTime = () => {
    const t = video.current?.currentTime ?? 0
    setStep(Math.max(0, film?.steps.findLastIndex(s => t >= s.at) ?? 0))
  }

  return (
    <div className="opt">
      <Swipe className="opt-cards" label="Treatment options">
        {IMPLANT_FILMS.map((f, i) => (
          <button key={f.id} type="button" className="opt-card" onClick={() => open(i)}>
            <i>
              <Clip name={`${f.id}-preview`} alt="" loop />
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6 3.5l15 8.5-15 8.5z" /></svg>
            </i>
            <h3>{f.title}</h3>
            <strong>{f.name}</strong>
            <span>{f.line}</span>
            <em>Watch the full film</em>
          </button>
        ))}
      </Swipe>

      <dialog
        ref={box}
        className="fa-dialog opt-dialog"
        aria-label={film?.name}
        onClose={() => setPick(null)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      >
        {film ? (
          <div className="fa-dialog-in opt-in">
            <button type="button" className="fa-dialog-x opt-x" onClick={() => box.current?.close()} aria-label="Close">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
            <div>
              <div className="opt-stage">
                <video
                  ref={video}
                  src={src(film.id, "mp4")}
                  poster={src(film.id, "webp")}
                  muted
                  loop
                  playsInline
                  aria-label={`${film.name}, shown step by step: ${film.steps.map(s => s.name.toLowerCase()).join(", ")}.`}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={onTime}
                />
                <button type="button" className="opt-play" onClick={toggle} aria-label={playing ? "Pause the film" : "Play the film"}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                    {playing ? <path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" /> : <path d="M8 5l11 7-11 7z" />}
                  </svg>
                </button>
              </div>
              <p className="opt-now"><strong>{film.steps[step].name}</strong>{film.steps[step].note}</p>
            </div>
            <div className="opt-side">
              <h3>{film.name}</h3>
              <p>{film.def}</p>
              <dl>
                <div><dt>Do they come out?</dt><dd>{film.out}</dd></div>
                <div><dt>Implants</dt><dd>{film.count}</dd></div>
                <div><dt>Teeth made of</dt><dd>{film.made}</dd></div>
                <div><dt>Good to know</dt><dd>{film.note}</dd></div>
              </dl>
              <a href="#virtual-consult" data-consult-track="consult" data-consult-cta={`option-${film.id}`} className="fa-btn" onClick={() => box.current?.close()}>Ask if this fits you</a>
              <p className="fa-fine">This film is an illustration, and it shows titanium posts. It leaves out healing time between steps, and your own plan may differ.</p>
            </div>
          </div>
        ) : null}
      </dialog>

      <style>{`
        /* Every card shares the same rows, so pictures, titles and lines sit level. */
        .opt-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 20px; }
        .opt-cards > li { display: grid; grid-row: span 5; grid-template-rows: subgrid; }
        .opt-card { display: grid; grid-row: span 5; grid-template-rows: subgrid; align-content: start; padding: 0; border: 0; border-radius: 16px; overflow: hidden; background: #FEFCF9; color: var(--soft); font: inherit; font-size: 16px; line-height: 1.5; text-align: left; cursor: pointer; }
        .opt-card i { position: relative; display: block; overflow: hidden; background: #EEF3F7; }
        .opt-card .fa-clip { transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1); }
        .opt-card i > svg { position: absolute; right: 14px; bottom: 14px; box-sizing: border-box; width: 42px; height: 42px; padding: 13px 12px 13px 14px; border-radius: 50%; background: var(--navy); color: #FFFFFF; transition: background 0.2s; }
        @media (hover: hover) { .opt-card:hover .fa-clip { transform: scale(1.05); } .opt-card:hover i > svg { background: #1378A8; } }
        .opt-card > :not(i) { margin-left: 22px; margin-right: 22px; }
        .opt-card h3 { margin-top: 24px; font-size: 22px; }
        .opt-card strong { margin-top: 8px; font-size: 14.5px; font-weight: 600; color: #1378A8; }
        .opt-card > span { margin-top: 12px; text-wrap: pretty; }
        .fa .opt-card em { padding: 22px 0 26px; font-style: normal; font-weight: 600; font-size: 15px; color: var(--navy); text-decoration: underline; text-underline-offset: 5px; }
        .opt-dialog { width: min(1040px, calc(100vw - 24px)); color: var(--soft); }
        .opt-in { display: grid; grid-template-columns: 1.3fr 1fr; }
        .opt-x { background: rgba(255, 255, 255, 0.86); }
        .opt-stage { position: relative; background: #EEF3F7; }
        .opt-stage video { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
        .opt-play { position: absolute; left: 16px; bottom: 16px; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; display: grid; place-items: center; background: rgba(255, 255, 255, 0.92); color: var(--navy); cursor: pointer; }
        .opt-now { padding: 20px 28px; min-height: 92px; box-sizing: border-box; font-size: 15.5px; line-height: 1.5; }
        .opt-now strong { display: block; font-size: 17px; font-weight: 600; color: var(--navy); }
        .opt-side { padding: 56px 36px 28px; font-size: 16px; }
        .opt-side h3 { font-size: 30px; line-height: 1.15; }
        .opt-side > p { margin-top: 10px; }
        .opt-side dl { display: grid; gap: 12px; margin-top: 22px; font-size: 15px; line-height: 1.45; }
        .opt-side dt { font-weight: 600; color: var(--navy); }
        .fa .opt-side .fa-btn { width: 100%; margin-top: 24px; background: var(--navy); color: #FFFFFF; }
        .opt-side .fa-btn + .fa-fine { margin-top: 14px; font-size: 12.5px; }
        @media (max-width: 980px) {
          .opt-cards { grid-template-columns: 1fr 1fr; }
          .opt-cards > li:nth-child(n + 3) { margin-top: 20px; }
          .opt-in { grid-template-columns: 1fr; }
          .opt-side { padding: 8px 28px 28px; }
        }
        @media (max-width: 759px) {
          .opt-cards > li:nth-child(n) { display: flex; margin-top: 0; }
          .opt-card { display: flex; flex-direction: column; width: 100%; }
          .opt-card h3 { font-size: 24px; }
          .fa .opt-card em { margin-top: auto; }
          .opt-now { padding: 16px 20px; }
          .opt-side { padding: 4px 20px 24px; }
        }
      `}</style>
    </div>
  )
}
