"use client"

import { useRef, useState } from "react"

// One longer video, tied to the question it answers: what it is about in plain
// words, and a button that says Watch and how long it takes. It opens large.
// YouTube loads only when someone presses it.
export function Watch({ id, title, length, image, heading, children }: {
  id: string
  title: string
  length: string
  image: string
  heading: string
  children: React.ReactNode
}) {
  const box = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const show = () => { setOpen(true); box.current?.showModal() }

  return (
    <div className="fa-watch">
      <button type="button" className="fa-watch-pic" onClick={show} tabIndex={-1} aria-hidden="true">
        <img src={image} width={1080} height={810} loading="lazy" alt="" />
        <span><Triangle size={22} /></span>
      </button>
      <div>
        <h3>{heading}</h3>
        <p>{children}</p>
        <button type="button" className="fa-watch-btn" onClick={show}>
          <Triangle size={14} /> Watch the video <span>{length}</span>
        </button>
      </div>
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
    </div>
  )
}

function Triangle({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3.5l15 8.5-15 8.5z" /></svg>
}
