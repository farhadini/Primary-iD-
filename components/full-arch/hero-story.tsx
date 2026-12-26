"use client"

import { useState } from "react"

// The first picture on /dental-implant/: a patient holding the photo of their
// smile before treatment. It plays their story in place. The caption is part of
// the picture, not decoration: before and after photos of patients have to name
// the procedure and say that results may not occur for all patients.
export function HeroStory({ id, first, length, poster, alt, children }: { id: string; first: string; length: string; poster: string; alt: string; children: React.ReactNode }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="fa-hs">
      <div className="fa-hs-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={`${first}'s full-arch patient story`}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${first}'s story, ${length}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt={alt} fetchPriority="high" />
            <span className="fa-hs-chip" aria-hidden="true">
              <svg width="13" height="15" viewBox="0 0 22 24"><path d="M1 1.5 L21 12 L1 22.5 Z" fill="currentColor" /></svg>
              Watch <b>{first}&rsquo;s story</b> <i>{length}</i>
            </span>
          </button>
        )}
      </div>
      <figcaption>{children}</figcaption>
    </figure>
  )
}
