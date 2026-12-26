"use client"

import { useEffect, useRef, useState } from "react"
import { VirtualConsult } from "@/components/virtual-consult"

// Every consult button on the page opens the three questions right where the
// visitor is, instead of sending them down the page. It listens for links to
// #virtual-consult, so the button in the bar at the bottom of a phone and the
// scholarship button open it too. Without JavaScript the links still go to the
// same card further down the page.
export function ConsultDialog() {
  const box = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<{ track: "consult" | "financing"; cta: string } | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      const link = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('a[href="#virtual-consult"]')
      if (!link || link.hasAttribute("data-snav-link")) return
      e.preventDefault()
      const track = link.dataset.consultTrack === "financing" ? "financing" : "consult"
      setOpen({ track, cta: link.dataset.consultCta ?? (track === "financing" ? "payment-options" : "page-button") })
      box.current?.showModal()
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return (
    <dialog
      ref={box}
      className="fa-dialog"
      aria-label="Three quick questions, then a complimentary call"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close() }}
    >
      <div className="fa-dialog-in">
        <button type="button" className="fa-dialog-x" onClick={() => box.current?.close()} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        {/* Kept after closing, so answers are still there if they come back. */}
        {open ? <VirtualConsult key={open.track} track={open.track} cta={open.cta} place="dialog" /> : null}
      </div>
    </dialog>
  )
}
