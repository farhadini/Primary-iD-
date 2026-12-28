"use client"

import { useEffect, useRef, useState } from "react"

// A short silent film that plays by itself while it is on screen, over a still
// of its last frame. The film is not downloaded until it is close. People who
// ask their device for less motion, and phones that block films, see the still.
export function Clip({ name, alt, loop = false }: {
  /** File name in /public/videos/implants/, without the ending. */
  name: string
  alt: string
  /** Without it the film plays once and rests on its last frame. */
  loop?: boolean
}) {
  const box = useRef<HTMLSpanElement>(null)
  const [near, setNear] = useState(false)
  const [moving, setMoving] = useState(false)

  useEffect(() => {
    const el = box.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); seen.disconnect() }
    }, { rootMargin: "300px" })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  useEffect(() => {
    const el = box.current
    const video = el?.querySelector("video")
    if (!el || !video) return
    const play = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio < 0.6) return video.pause()
      if (video.ended || !loop) video.currentTime = 0
      video.play().catch(() => {})
    }, { threshold: [0, 0.6] })
    play.observe(el)
    return () => play.disconnect()
  }, [near, loop])

  return (
    <span className="fa-clip" ref={box}>
      <img src={`/videos/implants/${name}.webp`} width={1080} height={810} loading="lazy" alt={alt} />
      {near ? <video src={`/videos/implants/${name}.mp4`} muted playsInline loop={loop} preload="auto" aria-hidden="true" data-on={moving} onPlaying={() => setMoving(true)} /> : null}
    </span>
  )
}
