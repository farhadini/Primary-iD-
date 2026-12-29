"use client"

// One film on /clear-aligners/. It plays on a tap, with sound, in the site's own player.
// Nothing loads until then (poster only), and starting one film pauses any other.

import { useRef, useState } from "react"
import type { Film } from "@/lib/aligner-page"

export function AlignerFilm({ film }: { film: Film }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const play = () => {
    const v = ref.current
    if (!v) return
    setStarted(true)
    v.controls = true
    v.focus()
    v.play().catch(() => {})
  }
  return (
    <div className="alf">
      <video
        ref={ref}
        preload="none"
        playsInline
        poster={film.poster}
        width={1280}
        height={720}
        aria-label={film.label}
        onPlay={(e) => document.querySelectorAll<HTMLVideoElement>(".alf video").forEach((v) => v !== e.currentTarget && v.pause())}
      >
        <source src={film.src} type="video/mp4" />
        {film.captions ? <track kind="captions" srcLang="en" label="English" src={film.captions} /> : null}
      </video>
      {!started && (
        <button type="button" onClick={play} aria-label={`Watch ${film.title}, ${film.length}, with sound`}>
          <span className="watch">
            <svg width="16" height="18" viewBox="0 0 20 22" aria-hidden="true"><path d="M4 2l14 9-14 9z" fill="currentColor" /></svg>
            Watch <small>{film.length}</small>
          </span>
        </button>
      )}
    </div>
  )
}
