"use client"

import { Children, useEffect, useRef, useState } from "react"

// Cards that sit in a grid on a laptop and swipe on a phone: one idea per
// card, the next one showing at the edge, and one set of dots. Farhad's rule
// for phones (25 Dec 2026). The layout is in full-arch.css.
export function Swipe({ children, className, label }: { children: React.ReactNode; className: string; label: string }) {
  const track = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const cards = Children.toArray(children)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const read = () => {
      const max = el.scrollWidth - el.clientWidth
      setAt(max > 0 ? Math.round((el.scrollLeft / max) * (cards.length - 1)) : 0)
    }
    el.addEventListener("scroll", read, { passive: true })
    return () => el.removeEventListener("scroll", read)
  }, [cards.length])

  return (
    <div className="fa-swipe">
      <ul ref={track} className={`fa-track ${className}`} aria-label={label}>
        {cards.map((c, i) => <li key={i}>{c}</li>)}
      </ul>
      <div className="fa-dots" aria-hidden="true">
        {cards.map((_, i) => <i key={i} data-on={i === at} />)}
      </div>
    </div>
  )
}
