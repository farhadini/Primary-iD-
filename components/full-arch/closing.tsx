"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

// The last band of /dental-implant/: the "Things We Miss" campaign, edge to
// edge. Farhad, 26 Dec 2026: the carousel "feels a bit stale", make it pop and
// keep it on brand. So each picture fills its side and runs into a ground of its
// own color, the line comes in big, the picture keeps moving, and the bars fill
// as it plays. When a bar is full the next slide comes in, so pausing the bars
// pauses everything.
//
// Words: one italic phrase in blue. No "built to last" or "for life" (reads as
// a guarantee) and no line that says good teeth make you age well. The people
// are models, and California wants that said on the picture.
//
// A slide can hold a film: put <name>.mp4 and <name>.webp in
// /public/videos/implants/ and set `film`. Jordan's clips go here once his
// signed release is in.
type Slide = {
  lead: string; accent: string; sub: string; alt: string
  /** The ground the picture fades into. */
  ground: string
  navy?: boolean
  img?: string
  /** Turn the picture around, so the person faces the words. */
  turn?: boolean
  film?: string
  model?: boolean
}

const SLIDES: Slide[] = [
  { lead: "I missed", accent: "steak.", sub: "Restoring more than teeth.", img: "/images/campaign/twm-steak.jpg", turn: true, ground: "#E8E5DC", model: true, alt: "A man laughing with his head thrown back." },
  { lead: "Eat well.", accent: "Chew well.", sub: "New teeth, planned in 3D by Dr. Gabi, a prosthodontist.", film: "process-4", navy: true, ground: "#0B2140", alt: "A full set of new teeth being designed on screen over the planned implants." },
  { lead: "Some things shouldn\u2019t come out", accent: "at night.", sub: "Fixed teeth stay in while you eat, talk and sleep.", img: "/images/campaign/twm-night.jpg", ground: "#E6EBEE", alt: "A denture soaking in a glass of water." },
  { lead: "Stop planning your life around", accent: "your mouth.", sub: "No more hiding. No more managing.", img: "/images/campaign/twm-her.jpg", ground: "#DFE0DD", model: true, alt: "A woman laughing with her eyes closed." },
]

export function Closing({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [near, setNear] = useState(false)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const close = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true) }, { rootMargin: "500px" })
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    close.observe(box.current!)
    view.observe(box.current!)
    return () => { close.disconnect(); view.disconnect() }
  }, [])

  const playing = seen && !paused
  useEffect(() => {
    box.current?.querySelectorAll("video").forEach(v => {
      const on = v.closest("[data-active]")?.getAttribute("data-active") === "true"
      if (on && playing) v.play().catch(() => {})
      else v.pause()
      if (!on) v.currentTime = 0
    })
  }, [active, playing, near])

  const step = (d: number) => setActive(a => (a + d + SLIDES.length) % SLIDES.length)

  return (
    <div
      ref={box}
      className="fa-end"
      role="group"
      aria-roledescription="carousel"
      aria-label="The Things We Miss"
      data-navy={!!SLIDES[active].navy}
      data-playing={playing}
      style={{ "--ground": SLIDES[active].ground } as CSSProperties}
      onTouchStart={e => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={e => {
        const dx = e.changedTouches[0].clientX - (touchX.current ?? 0)
        if (touchX.current !== null && Math.abs(dx) > 44) step(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      {SLIDES.map((s, i) => (
        <div key={s.accent} className="fa-end-slide" data-active={i === active} aria-hidden={i !== active}>
          <div className="fa-end-pic" data-film={!!s.film} data-turn={!!s.turn}>
            <div>
              <img src={s.film ? `/videos/implants/${s.film}.webp` : s.img} alt={s.alt} loading="lazy" decoding="async" />
              {s.film && near ? <video src={`/videos/implants/${s.film}.mp4`} muted playsInline preload="auto" aria-hidden="true" /> : null}
            </div>
          </div>
          <div className="fa-in fa-end-copy">
            <p className="fa-end-line"><span>{s.lead}</span> <em>{s.accent}</em></p>
            <p className="fa-end-sub">{s.sub}</p>
          </div>
          {s.model ? <p className="fa-end-model">Model, not a patient</p> : null}
        </div>
      ))}
      <div className="fa-in fa-end-foot">
        {children}
        <div className="fa-end-ctl">
          {SLIDES.map((s, i) => (
            <button key={s.accent} type="button" aria-label={`Show slide ${i + 1} of ${SLIDES.length}`} aria-current={i === active ? "true" : undefined} onClick={() => setActive(i)}>
              <i><b key={active} onAnimationEnd={() => step(1)} /></i>
            </button>
          ))}
          <button type="button" className="fa-end-pause" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused(p => !p)}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d={paused ? "M3 1l9 6-9 6z" : "M2 1h3.5v12H2zM8.5 1H12v12H8.5z"} fill="currentColor" /></svg>
          </button>
        </div>
      </div>
    </div>
  )
}
