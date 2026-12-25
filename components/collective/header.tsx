"use client"

import { useEffect, useRef } from "react"

/** The page's own menu: clear over the opening photo, frosted cream everywhere else. */
export function CollectiveHeader({ tel }: { tel: string }) {
  return (
    <header className="top">
      <nav aria-label="The Primary Collective">
        <a className="logo" href="/" aria-label="Primary home">
          <span>
            <img src="/collective/logo.webp" alt="" width={124} height={21} />
            <img src="/collective/logo-light.webp" alt="" width={124} height={21} />
          </span>
          <b>COLLECTIVE</b>
        </a>
        <div className="links">
          <a href="#people">The team</a>
          <a href="#how">How it works</a>
          <a href="#questions">Questions</a>
        </div>
        <div className="acts">
          <a className="btn line" href="#questions">
            Talk to us
          </a>
          <a className="btn navy" href={tel}>
            Book a session
          </a>
        </div>
      </nav>
    </header>
  )
}

/** Sections fade and rise into place the first time they come into view. */
export function Reveal() {
  const mark = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const page = mark.current?.closest(".cp")
    if (!page) return
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add("in")
          io.unobserve(e.target)
        }),
      { threshold: 0.12 },
    )
    page.querySelectorAll(".rv").forEach((el) => io.observe(el))
    page.classList.add("armed")
    return () => io.disconnect()
  }, [])
  return <span ref={mark} hidden />
}
