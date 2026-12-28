"use client"

import { useEffect, useRef, useState } from "react"
import { Clip } from "./clip"
import { Swipe } from "./swipe"

type Step = { when: string; name: string; body: string; alt: string }

const src = (i: number, ext: "mp4" | "webp") => `/videos/implants/process-${i + 1}.${ext}`

// How the teeth are planned and made. One screen holds still while the steps
// scroll past it, and each step plays its own short film. Every film starts
// where the one before it ends, so the case builds up as the visitor reads,
// without pressing anything. The first, the CBCT scan, keeps turning. On a
// phone each step is a swipe card with its own film. The films come from
// clips.py in site-redesign/full-arch-3d/process in the project files.
export function Process({ steps }: { steps: Step[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  const [live, setLive] = useState(false)      // close enough to load the films, on a wide screen that allows motion
  const [playing, setPlaying] = useState(-1)   // the film being shown; the still shows until it moves

  useEffect(() => {
    const items = box.current?.querySelectorAll<HTMLElement>(".fa-made-steps > li")
    if (!box.current || !items?.length) return
    const wide = window.matchMedia("(min-width: 760px) and (prefers-reduced-motion: no-preference)")
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * 0.5
      let now = 0
      items.forEach((el, i) => { if (el.getBoundingClientRect().top < line) now = i })
      setAt(now)
      const r = box.current?.getBoundingClientRect()
      if (r) setLive(wide.matches && r.top < window.innerHeight * 1.4 && r.bottom > -200)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read) }
    read()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  useEffect(() => {
    if (!live) { setPlaying(-1); return }
    const videos = box.current?.querySelectorAll<HTMLVideoElement>(".fa-made-pic video")
    videos?.forEach((v, i) => {
      if (i !== at) return v.pause()
      v.currentTime = 0
      v.play().catch(() => setPlaying(-1))
    })
  }, [at, live])

  return (
    <div className="fa-made" ref={box}>
      <div className="fa-made-pic">
        {steps.map((s, i) => (
          <img key={s.name} src={src(i, "webp")} width={1080} height={810} loading="lazy" alt={i === at ? s.alt : ""} data-on={i === at} />
        ))}
        {live ? steps.map((s, i) => (
          <video key={s.name} src={src(i, "mp4")} muted playsInline loop={i === 0} preload={Math.abs(i - at) < 2 ? "auto" : "none"} aria-hidden="true" data-on={i === playing} onPlaying={() => setPlaying(i)} />
        )) : null}
        <span className="fa-made-count" aria-hidden="true">{steps.map((s, i) => <i key={s.name} data-on={i <= at} />)}</span>
      </div>
      <Swipe className="fa-made-steps" label="How your teeth are planned and made, in order">
        {steps.map((s, i) => (
          <div key={s.name} data-now={i === at}>
            <Clip name={`process-${i + 1}`} alt={s.alt} loop={i === 0} />
            <b>{s.when}</b>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </Swipe>
    </div>
  )
}
