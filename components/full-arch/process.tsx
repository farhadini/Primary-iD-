"use client"

import { useEffect, useRef, useState } from "react"
import { Swipe } from "./swipe"

type Step = { when: string; name: string; body: string; alt: string }

const src = (i: number) => `/videos/implants/process-${i + 1}.webp`

// How the teeth are planned and made. One picture holds still while the steps
// scroll past it, and each new picture wipes in over the last, so a visitor
// watches the case build up without pressing anything. On a phone each step is
// a swipe card with its own picture. The pictures come from process.py in
// site-redesign/full-arch-3d/process in the project files.
export function Process({ steps }: { steps: Step[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState(0)

  useEffect(() => {
    const items = box.current?.querySelectorAll<HTMLElement>(".fa-made-steps > li")
    if (!items?.length) return
    let frame = 0
    const read = () => {
      frame = 0
      const line = window.innerHeight * 0.5
      let now = 0
      items.forEach((el, i) => { if (el.getBoundingClientRect().top < line) now = i })
      setAt(now)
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

  return (
    <div className="fa-made" ref={box}>
      <div className="fa-made-pic">
        {steps.map((s, i) => (
          <img key={s.name} src={src(i)} width={1080} height={810} loading="lazy" alt={i === at ? s.alt : ""} data-on={i <= at} />
        ))}
      </div>
      <Swipe className="fa-made-steps" label="How your teeth are planned and made, in order">
        {steps.map((s, i) => (
          <div key={s.name} data-now={i === at}>
            <img src={src(i)} width={1080} height={810} loading="lazy" alt={s.alt} />
            <b>{s.when}</b>
            <h3>{s.name}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </Swipe>
    </div>
  )
}
