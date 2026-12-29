"use client"

import { useRef, useState } from "react"

// The full arch film, on the first screen of /dental-implant/. The picture is
// the same patient photo as before, so its caption rules still apply (see
// hero-story.tsx). The film opens large, and YouTube loads only when someone
// presses play. Speech is captioned in the picture itself.
export function Film({ id, length, title, poster, alt, children }: { id: string; length: string; title: string; poster: string; alt: string; children: React.ReactNode }) {
  const box = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <figure className="fa-hs">
      <div className="fa-hs-frame">
        <button type="button" aria-label={`Watch the film, ${length}`} onClick={() => { setOpen(true); box.current?.showModal() }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt={alt} fetchPriority="high" />
          <span className="watch">
            <svg width="16" height="18" viewBox="0 0 20 22" aria-hidden="true"><path d="M4 2l14 9-14 9z" fill="currentColor" /></svg>
            Watch <small>{length}</small>
          </span>
        </button>
      </div>
      <figcaption>{children}</figcaption>
      <dialog
        ref={box}
        className="fa-dialog fa-watch-dialog"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
      >
        <button type="button" className="fa-watch-x" onClick={() => box.current?.close()}>Close</button>
        {open ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : null}
      </dialog>
    </figure>
  )
}
