"use client"

import { useState } from "react"

// ─────────────────────────────────────────────────────────────────────────
// Click-to-load YouTube embed.
//
// Renders only the video thumbnail and a play button. The YouTube player
// (roughly 1 MB of script per video) loads when the visitor presses play,
// so a page with several videos stays fast for ad traffic.
//
// Uses the privacy-enhanced youtube-nocookie.com domain and rel=0, which
// limits end-of-video suggestions to our own channel.
// ─────────────────────────────────────────────────────────────────────────

export function YouTubeFacade({
  id,
  title,
  duration,
  poster,
  cover,
  label,
  note,
}: {
  /** The 11-character YouTube video ID. */
  id: string
  /** Read by screen readers and used as the player title. */
  title: string
  /** Shown on the thumbnail, e.g. "1:18". Optional. */
  duration?: string
  /** A local still to show instead of YouTube's own thumbnail. Optional. */
  poster?: string
  /** A designed cover to show instead of any image, e.g. <VideoCover />. Optional. */
  cover?: React.ReactNode
  /** Words beside the play button on a designed cover, e.g. "Watch the explainer". */
  label?: string
  /** A small label on the still, e.g. "Edited photo". Optional. */
  note?: string
}) {
  const [playing, setPlaying] = useState(false)
  const [thumb, setThumb] = useState(poster ?? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`)

  const frame: React.CSSProperties = {
    position: "relative",
    width: "100%",
    aspectRatio: "16 / 9",
    borderRadius: 24,
    overflow: "hidden",
    background: "#D8EEFA",
    border: 0,
  }

  if (playing) {
    return (
      <div style={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        />
      </div>
    )
  }

  // Designed cover: the drawing or title card fills the frame, and the play
  // control sits bottom left.
  if (cover) {
    return (
      <button
        type="button"
        className="yt-facade yt-cover"
        data-yt={id}
        data-yt-cover
        onClick={() => setPlaying(true)}
        aria-label={`Play video: ${title}${duration ? `, ${duration}` : ""}`}
        style={{ ...frame, display: "block", padding: 0, cursor: "pointer", background: "#EDF3F7", border: "1px solid rgba(14,34,64,0.12)", textAlign: "left" }}
      >
        {cover}
        <span className="watch" aria-hidden="true">
          <svg width="16" height="18" viewBox="0 0 20 22"><path d="M4 2l14 9-14 9z" fill="currentColor" /></svg>
          {label ?? "Watch"} {duration ? <small>{duration}</small> : null}
        </span>
        <style>{`.yt-cover:focus-visible { outline: 3px solid #24A7E0; outline-offset: 3px; }`}</style>
      </button>
    )
  }

  return (
    <button
      type="button"
      className="yt-facade"
      data-yt={id}
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${title}`}
      style={{ ...frame, display: "block", padding: 0, cursor: "pointer" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt=""
        loading="lazy"
        decoding="async"
        // YouTube answers a missing high-res thumbnail with a 120px grey
        // placeholder rather than an error, so check the size and fall back.
        onLoad={e => {
          if (!poster && e.currentTarget.naturalWidth <= 120 && !thumb.includes("hqdefault")) {
            setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
          }
        }}
        onError={() => {
          if (thumb === poster || !thumb.includes("hqdefault")) setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
        }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      {note ? <span className="photo-note">{note}</span> : null}
      <span className="watch" aria-hidden="true">
        <svg width="16" height="18" viewBox="0 0 20 22"><path d="M4 2l14 9-14 9z" fill="currentColor" /></svg>
        Watch {duration ? <small>{duration}</small> : null}
      </span>
      <style>{`.yt-facade:focus-visible { outline: 3px solid #24A7E0; outline-offset: 3px; }`}</style>
    </button>
  )
}
