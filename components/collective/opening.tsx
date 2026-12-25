"use client"

import { useEffect, useRef, useState } from "react"

const WORDS = ["your biology.", "your jaw.", "your face.", "your spine.", "you."]
const LABELS = ["Biology", "Jaw", "Face", "Spine", "You"]

/**
 * The headline's last word changes, and the picture with it. On a laptop the
 * scroll moves it. On a phone it stays one screen: it plays through once by
 * itself, and a tap or a swipe takes over.
 */
export function Opening({ acu, chiro, tel }: { acu: string; chiro: string; tel: string }) {
  const root = useRef<HTMLElement>(null)
  const [beat, setBeat] = useState(0)
  const [seen, setSeen] = useState(1)
  const [auto, setAuto] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)

  // Load each picture one step ahead of when it is needed.
  useEffect(() => setSeen((s) => Math.max(s, beat + 1)), [beat])

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 861px)")
    const still = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onScroll = () => {
      const el = root.current
      if (!el || !wide.matches || still.matches) return
      const span = el.offsetHeight - window.innerHeight
      const p = Math.min(Math.max((64 - el.getBoundingClientRect().top) / span, 0), 0.999)
      setBeat(Math.floor(p * WORDS.length))
    }
    setAuto(!wide.matches && !still.matches)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  useEffect(() => {
    if (!auto) return
    if (beat === WORDS.length - 1) return setAuto(false)
    const t = setTimeout(() => setBeat((b) => b + 1), 3400)
    return () => clearTimeout(t)
  }, [auto, beat])

  const go = (k: number) => {
    setAuto(false)
    const el = root.current
    const span = el ? el.offsetHeight - window.innerHeight : 0
    if (el && span > 400) {
      const top = window.scrollY + el.getBoundingClientRect().top - 64 + (span * (k + 0.5)) / WORDS.length
      window.scrollTo({ top, behavior: "smooth" })
    } else setBeat(k)
  }

  const on = (k: number) => (beat === k ? "on" : undefined)
  const src = (k: number, s: string) => (k <= seen ? s : undefined)

  return (
    <section
      className="open"
      ref={root}
      data-beat={beat}
      onTouchStart={(e) => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }}
      onTouchEnd={(e) => {
        const s = touch.current
        touch.current = null
        if (!s || window.innerWidth > 860) return
        const dx = e.changedTouches[0].clientX - s.x
        const dy = e.changedTouches[0].clientY - s.y
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5)
          go(Math.min(Math.max(beat + (dx < 0 ? 1 : -1), 0), WORDS.length - 1))
      }}
    >
      <div className="pin">
        <div className="shot">
          <img className={on(0)} src="/home/body-b.webp" alt="Illustration of a woman in profile, with her jaw, airway, heart and organs drawn in light" fetchPriority="high" style={{ objectPosition: "50% 12%" }} />
          <img className={on(1)} src={src(1, "/api/collective-page/jaw/")} alt={acu} style={{ objectPosition: "50% 20%" }} />
          <img className={`map ${on(2) ?? ""}`} src={src(2, "/collective/map.webp")} alt="A map of the face and neck muscles, with arrows for the gua sha tool" />
          <img className={on(3)} src={src(3, "/api/collective-page/spine/")} alt={chiro} style={{ objectPosition: "50% 20%" }} />
          <img className={on(4)} src={src(4, "/images/stories/gabi-with-patient.jpg")} alt="Dr. Gabi and a patient looking at a tablet together" style={{ objectPosition: "62% 30%" }} />
          <div className="shade" />
        </div>
        <div className={`note ${on(1) ?? ""}`} aria-hidden="true">
          <small>Example · noted at your dental visit</small>
          <b>Wear on the back teeth, consistent with clenching.</b>
          <span>Shared with {acu}</span>
        </div>
        <div className={`note ${on(3) ?? ""}`} aria-hidden="true">
          <small>Example · your next session</small>
          <b>Neck and posture with {chiro}</b>
          <span>Thursday, 10:00 · Brentwood</span>
        </div>

        <div className="say">
          <p className="loc">The Primary Collective · Brentwood, Los Angeles</p>
          <h1>
            Integrated care built for{" "}
            <span className="w">
              {WORDS.map((w, i) => (
                <em key={w} className={on(i)} aria-hidden={i > 0}>
                  {w}
                </em>
              ))}
            </span>
          </h1>
          <div className="sub">
            <p className={on(0)}>
              Dentistry, acupuncture, facial therapy, chiropractic and craniosacral therapy, all in one clinic.
            </p>
            <p className={on(1)}>
              Clenching often shows up in the dental chair before you feel it. Our acupuncturist works on the muscles
              that hold it.
            </p>
            <p className={on(2)}>Deep tissue facial work in the room, and a gua sha ritual you take home.</p>
            <p className={on(3)}>Chiropractic care for the neck, shoulders and posture that sit around your jaw.</p>
            <p className={on(4)}>
              One team and one record. What Dr. Gabi sees in your mouth is shared with the people who care for the rest
              of you.
            </p>
          </div>
          <div className="bt">
            <a className="pill" href={tel}>
              Call to book
            </a>
            <a href="#people">Meet the people</a>
          </div>
          <div className="chips" role="group" aria-label="What the Collective cares for">
            {LABELS.map((l, i) => (
              <button key={l} type="button" aria-pressed={beat === i} onClick={() => go(i)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
