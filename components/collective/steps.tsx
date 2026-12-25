"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

const NAMES = ["Start with your Primary iD", "Your first session", "One plan, one team", "Between sessions"]

/** Laptop: a list that stays put and marks the step you are reading. Phone: four cards you swipe. */
export function Steps({ children }: { children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const items = [...(row.current?.children ?? [])]
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAt(items.indexOf(e.target))),
      { rootMargin: "-45% -45% -45% -45%" },
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  const go = (i: number) =>
    row.current?.children[i]?.scrollIntoView({ behavior: "smooth", block: window.innerWidth > 860 ? "center" : "nearest", inline: "center" })
  return (
    <div className="sw">
      <nav aria-label="How it works">
        {NAMES.map((n, i) => (
          <button key={n} type="button" aria-current={at === i ? "step" : undefined} onClick={() => go(i)}>
            {n}
          </button>
        ))}
      </nav>
      <div className="row" ref={row}>
        {children}
      </div>
    </div>
  )
}
