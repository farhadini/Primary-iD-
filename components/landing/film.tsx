"use client"

import { useEffect, useRef, useState } from "react"
import type { Landing } from "@/lib/landing/types"

type Film = NonNullable<Landing["film"]>

/**
 * The treatment film with its parts beside it. The film plays without sound
 * while it is on screen. Every part's line is already on the page, so nothing
 * has to be pressed to follow it; pressing a part jumps the film to it.
 */
export function Film({ film }: { film: Film }) {
  const v = useRef<HTMLVideoElement>(null)
  const [at, setAt] = useState(0)
  const [part, setPart] = useState(0)
  const [playing, setPlaying] = useState(false)
  const stopped = useRef(false)
  const [gone, setGone] = useState(false)
  const starts = film.parts.map((p) => p.at)
  const ends = [...starts.slice(1), film.length]

  useEffect(() => {
    const el = v.current
    if (!el) return
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !still && !stopped.current) void el.play().catch(() => {})
        else if (!e.isIntersecting) el.pause()
      },
      { threshold: 0.5 },
    )
    o.observe(el)
    const tick = () => {
      const t = el.currentTime
      setAt(t)
      let k = 0
      starts.forEach((s, i) => { if (t >= s) k = i })
      setPart(k)
    }
    const on = () => setPlaying(true)
    const off = () => setPlaying(false)
    el.addEventListener("timeupdate", tick)
    el.addEventListener("play", on)
    el.addEventListener("pause", off)
    return () => {
      o.disconnect()
      el.removeEventListener("timeupdate", tick)
      el.removeEventListener("play", on)
      el.removeEventListener("pause", off)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggle = () => {
    const el = v.current
    if (!el) return
    stopped.current = !el.paused
    if (el.paused) void el.play().catch(() => {})
    else el.pause()
  }
  const go = (i: number) => {
    const el = v.current
    if (!el) return
    stopped.current = false
    el.currentTime = starts[i] + 0.05
    void el.play().catch(() => {})
  }

  if (gone) return null

  return (
    <div className="filmband">
      <section className="sec film">
        <div className="scr">
          <video ref={v} src={film.src} poster={film.poster} muted loop playsInline preload="metadata" onClick={toggle} onError={() => setGone(true)} aria-label={film.alt} />
          <button type="button" className="pp" onClick={toggle}>{playing ? "Pause" : "Play the film"}</button>
        </div>
        <div className="tx">
          <p className="eb">{film.eyebrow}</p>
          <h2>{film.h[0]} {film.h[1] ? <em>{film.h[1]}</em> : null}</h2>
          <p className="lead">{film.p}</p>
          <ol className="parts">
            {film.parts.map((p, i) => {
              const done = i < part ? 1 : i > part ? 0 : Math.min(1, Math.max(0, (at - starts[i]) / (ends[i] - starts[i])))
              return (
                <li key={p.t} className={i === part ? "on" : ""}>
                  <button type="button" onClick={() => go(i)} aria-current={i === part ? "step" : undefined}>
                    <i aria-hidden="true"><b style={{ transform: `scaleX(${done})` }} /></i>
                    <strong>{p.t}</strong>
                    <span>{p.p}</span>
                  </button>
                </li>
              )
            })}
          </ol>
          {film.note ? <p className="note">{film.note}</p> : null}
        </div>
      </section>
    </div>
  )
}
