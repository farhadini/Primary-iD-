"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

const NAMES = ["Start with your Primary iD", "Your first session", "One plan, one team", "Between sessions"]

/** Laptop: the list stays put and marks the step you are reading. Phone: the steps are swiped. */
export function Steps({ children, title }: { children: ReactNode; title: ReactNode }) {
  const row = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const items = [...(row.current?.children ?? [])]
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(items.indexOf(e.target))), {
      rootMargin: "-49% -45% -49% -45%",
    })
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  const go = (i: number) => {
    const el = row.current?.children[i] as HTMLElement | undefined
    if (!el || !row.current) return
    if (row.current.scrollWidth > row.current.clientWidth + 4)
      row.current.scrollTo({ left: el.offsetLeft - (row.current.clientWidth - el.offsetWidth) / 2, behavior: "smooth" })
    else window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 112, behavior: "smooth" })
  }
  return (
    <div className="sw">
      <aside>
        <p className="eye">HOW IT WORKS</p>
        {NAMES.map((n, i) => (
          <button key={n} type="button" aria-current={at === i ? "step" : undefined} onClick={() => go(i)}>
            {n}
          </button>
        ))}
      </aside>
      <div className="main">
        {title}
        <div className="row" ref={row}>
          {children}
        </div>
      </div>
    </div>
  )
}
