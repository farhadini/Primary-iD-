"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

const BEATS = [
  { id: "biology", label: "Biology", word: "your biology.", at: "72% 40%", alt: "A woman resting her fingertips along her jaw, eyes closed" },
  { id: "jaw", label: "Jaw", word: "your jaw.", at: "50% 40%", alt: "Fine acupuncture needles along a relaxed woman's jaw" },
  { id: "face", label: "Face", word: "your face.", at: "50% 35%", alt: "A brass gua sha tool gliding along a cheekbone" },
  { id: "spine", label: "Spine", word: "your spine.", at: "50% 35%", alt: "A chiropractor assessing a seated patient's neck" },
  { id: "you", label: "You", word: "you.", at: "50% 50%", alt: "A treatment room with a dental chair and a treatment table" },
]

const LINES = [
  "Dentistry, acupuncture, facial therapy and chiropractic under one roof. Your Primary iD and your first visit show the team where to begin.",
  "Clenching often shows up in the dental chair before you ever feel it. Our acupuncturist works on the muscles that hold it.",
  "Deep tissue facial work in the room, and a gua sha ritual you take home with you.",
  "Chiropractic care for the neck, shoulders and posture that sit around your jaw.",
  "One team and one record, in one place in Brentwood. What Dr. Gabi sees in your mouth is shared with the clinicians who care for the rest of you.",
]

/**
 * The opening. A full-width photo shrinks into a card as you scroll, the last
 * word steps through five beats with its photo and small card, then the photo
 * opens back up. --o is how open the photo is (1 full width, 0 card); --n is
 * the same for the menu, which stays frosted once the opening has passed.
 */
export function Opening({ tel, scores, acu, chiro }: { tel: string; scores: ReactNode; acu: string; chiro: string }) {
  const root = useRef<HTMLElement>(null)
  const [beat, setBeat] = useState(0)

  useEffect(() => {
    const el = root.current
    const page = el?.closest<HTMLElement>(".cp")
    if (!el || !page) return
    let raf = 0
    const read = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const pin = el.firstElementChild as HTMLElement
      const span = r.height - pin.offsetHeight
      const p = Math.min(Math.max(-r.top / span, 0), 1)
      const o = p < 0.05 ? 1 : p < 0.17 ? 1 - (p - 0.05) / 0.12 : p < 0.83 ? 0 : p < 0.95 ? (p - 0.83) / 0.12 : 1
      const ease = o * o * (3 - 2 * o)
      page.style.setProperty("--o", ease.toFixed(3))
      page.style.setProperty("--n", r.bottom > 90 ? ease.toFixed(3) : "0")
      setBeat(Math.min(4, Math.floor(p * 5)))
    }
    const on = () => {
      raf ||= requestAnimationFrame(read)
    }
    // Phones: the photo card ends where the words begin.
    const words = el.querySelector<HTMLElement>(".say > div")
    const size = new ResizeObserver(() => words && page.style.setProperty("--say", `${words.offsetHeight + 28}px`))
    if (words) size.observe(words)
    read()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      cancelAnimationFrame(raf)
      size.disconnect()
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
    }
  }, [])

  const go = (k: number) => {
    const el = root.current
    if (!el) return
    const span = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight
    const top = window.scrollY + el.getBoundingClientRect().top + span * [0.185, 0.3, 0.5, 0.7, 0.97][k]
    window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
  }
  const on = (k: number, c = "") => `${c} ${beat === k ? "on" : ""}`.trim() || undefined

  return (
    <section className="open" id="top" ref={root}>
      <div className="pin">
        <div className="shot">
          <div className="ph">
            {BEATS.map((b, i) => (
              <img
                key={b.id}
                className={on(i)}
                src={`/api/collective-page/${b.id}/`}
                alt={b.alt}
                aria-hidden={beat !== i}
                fetchPriority={i ? "low" : "high"}
                style={{ objectPosition: b.at }}
              />
            ))}
            <div className="shade" />
            <span className="mono">Stand-in photo</span>
          </div>

          <div className={on(0, "note")} aria-hidden="true">
            {scores}
          </div>
          <div className={on(1, "note")} aria-hidden="true">
            <small>PRIMARY iD · ALEX RIVERA</small>
            <b>Noted at your visit</b>
            <p>Wear on the back teeth, consistent with clenching.</p>
            <span className="foot">Shared with {acu}</span>
          </div>
          <div className={on(2, "note rit")} aria-hidden="true">
            <small>THE DAILY RITUAL</small>
            <ol>
              {["Cleanse", "Nourish", "Release", "Breathe"].map((t, i) => (
                <li key={t}>
                  <i>0{i + 1}</i> {t}
                </li>
              ))}
            </ol>
          </div>
          <div className={on(3, "note ping")} aria-hidden="true">
            <svg width="32" height="32" viewBox="-8 -8 32 32">
              <rect x="-8" y="-8" width="32" height="32" rx="8" fill="#0E2240" />
              <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="#fff" strokeWidth="1.4" />
              <path d="M2 6.5h12M5 1.5v3M11 1.5v3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <span>
              <em>PRIMARY · now</em>
              <b>Your session with {chiro} is confirmed</b>
              <em>Thursday, 10:00 · Brentwood</em>
            </span>
          </div>
          <div className={on(3, "note chat")} aria-hidden="true">
            <span>Can I add acupuncture after my cleaning on Thursday?</span>
            <span>Yes. {acu.split(",")[0].replace(/^Dr\. \S+ /, "Dr. ")} has 11:30 open, right after you. Shall we hold it?</span>
          </div>
        </div>

        <div className="say">
          <div>
            <p className="eye">THE PRIMARY COLLECTIVE</p>
            <h1>
              Integrated care built for{" "}
              <span className="w">
                {BEATS.map((b, i) => (
                  <em key={b.id} className={on(i)} aria-hidden={i > 0}>
                    {b.word}
                  </em>
                ))}
              </span>
            </h1>
            <div className="sub">
              {LINES.map((t, i) => (
                <p key={t} className={on(i)}>
                  {t}
                </p>
              ))}
            </div>
            <div className="bt">
              <a className="btn blue" href={tel}>
                Book a session
              </a>
              <a className="btn navy" href="#questions">
                Talk to us
              </a>
            </div>
            <div className="chips" role="group" aria-label="What the Collective cares for">
              {BEATS.map((b, i) => (
                <button key={b.id} type="button" aria-pressed={beat === i} onClick={() => go(i)}>
                  {b.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
