"use client"

// Booking on our own page. First how they'd like to come in, then Subscribili's
// calendar in place, then the Primary iD. A way in that Subscribili doesn't have
// yet shows the short call form instead (see lib/booking.ts).

import { useCallback, useEffect, useRef, useState } from "react"
import { RequestForm } from "@/components/landing/request-form"
import { CHECKOUT, isBooked, pay, schedulerUrl, visits, type Way } from "@/lib/booking"
import { newId } from "@/lib/call-request"
import { touchForLead } from "@/lib/click-ids"
import { trackVisitBooked } from "@/lib/google-tag"

type View = "choose" | Way | "existing" | "booked"

const TEL = "tel:+13108268260"

const WAYS: { way: Way; name: string; line: string; go: string }[] = [
  { way: "insurance", name: "With your insurance", line: "We take PPO plans. The full visit is billed to your plan.", go: "Pick a time" },
  { way: "member", name: "As a member, $499 a year", line: "No insurance needed. Your first visit and 3D scan are included, with your cleanings and exams.", go: "Join and book" },
  { way: "express", name: "Express Visit, $99", line: "Photos, a gum check and time with Dr. Gabi, with x-rays if you need them. No 3D scan.", go: "Book an Express Visit" },
]

// While a visit isn't in the calendar yet.
const BY_CALL: Record<Way, { h: string; p: string; reason: string; visit: string; submit: string; purpose: string }> = {
  insurance: { h: "Your first visit", p: "We’ll call to check your plan and find a time.", reason: "First visit with insurance", visit: "New patient visit", submit: "Call me to book", purpose: "to find you a time" },
  member: { h: "Join, then book your first visit", p: "We’ll call to start your membership and find a time for your first visit. We never take card numbers by phone.", reason: "First visit as a member", visit: "Member first visit", submit: "Call me to join and book", purpose: "to start your membership and find you a time" },
  express: { h: "Book your $99 Express Visit", p: "We’ll call to find a time. You pay the $99 when you come in, never by phone.", reason: "Express Visit", visit: "Express Visit", submit: "Call me to book", purpose: "to find you a time" },
}

// Said above the calendar when something still has to happen after the time is picked.
const AFTER_PICKING: Partial<Record<Way, string>> = {
  member: "Pick your time first. Then start your membership online. We never take card numbers by phone.",
  express: "Pick your time first. Then pay the $99 online. We never take card numbers by phone.",
}

const fromAddress = (): View => {
  const w = new URLSearchParams(window.location.search).get("way")
  return w === "insurance" || w === "member" || w === "express" || w === "existing" ? w : "choose"
}

export function Booking({ door }: { door?: string }) {
  const [view, setView] = useState<View>("choose")
  const [src, setSrc] = useState("")
  const [loaded, setLoaded] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  const booking = useRef("")

  const show = useCallback((v: View) => {
    if (v === "existing" || (v !== "choose" && v !== "booked" && visits[v])) {
      setLoaded(false)
      setSrc(schedulerUrl(v === "existing" ? null : visits[v as Way], touchForLead()))
    }
    setView(v)
  }, [])

  // The address keeps the choice, so a link can open on it and Back works.
  useEffect(() => {
    const sync = () => show(fromAddress())
    sync()
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [show])

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (!isBooked(e)) return
      if (!booking.current) booking.current = newId()
      trackVisitBooked(booking.current)
      setView("booked")
      window.scrollTo({ top: 0 })
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  const go = (v: View) => {
    const u = new URL(window.location.href)
    if (v === "choose") u.searchParams.delete("way")
    else u.searchParams.set("way", v)
    window.history.pushState(null, "", u)
    show(v)
    window.scrollTo({ top: 0 })
  }

  const way = view === "booked" ? fromAddress() : view
  // The Primary iD opens knowing they have a time, so it never asks them to
  // request one. Existing patients go to their own version of it.
  const primaryId = way === "existing"
    ? "/primary-id/?for=existing"
    : `/primary-id/?for=booked${way !== "choose" && way !== "booked" ? `&way=${way}` : ""}${door ? `&door=${door}` : ""}`
  const due = way === "member" || way === "express" ? pay[way] : undefined

  if (view === "booked" && due)
    return (
      <div className="booked">
        <div role="status">
          <p className="eb" style={{ margin: 0 }}>One more step</p>
          <h1 style={{ marginTop: 12 }}>Now <em>{due.h}</em></h1>
          <p>{due.line} On the next page, choose <b>{due.plan}</b> under Plan Type.</p>
          <div className="acts">
            <a className="pill" href={CHECKOUT} target="_blank" rel="noopener">{due.go}</a>
            <a className="txt" href={primaryId}>Then build my Primary iD</a>
          </div>
        </div>
      </div>
    )

  if (view === "booked")
    return (
      <div className="booked">
        <div role="status">
          <p className="eb" style={{ margin: 0 }}>You’re booked</p>
          <h1 style={{ marginTop: 12 }}>Now help us <em>get ready for you.</em></h1>
          <p>Build your Primary iD before you come in. It takes about six minutes, and your visit starts with what matters to you.</p>
          <div className="acts">
            <a className="pill" href={primaryId}>Build my Primary iD</a>
            <a className="txt" href="/new-patient/">What happens at your visit</a>
          </div>
        </div>
      </div>
    )

  if (view === "existing" || (view !== "choose" && visits[view]))
    return (
      <div className="cal" ref={top}>
        <div className="bar">
          <h1>{view === "existing" ? "Welcome back" : WAYS.find((w) => w.way === view)?.name}</h1>
          <button type="button" className="txt" onClick={() => go("choose")}>Change</button>
        </div>
        {view !== "existing" && AFTER_PICKING[view] ? <p className="note">{AFTER_PICKING[view]}</p> : null}
        <div className="frame">
          {!loaded ? (
            <div className="wait">
              <p>Opening the calendar</p>
              <p style={{ fontSize: 15 }}>Taking a while? <a href={src} target="_blank" rel="noopener">Open it in a new page</a> or call <a href={TEL}>(310) 826-8260</a>.</p>
            </div>
          ) : null}
          {src ? <iframe key={src} src={src} title="Pick a time for your visit" allow="payment" onLoad={() => setLoaded(true)} style={{ background: loaded ? "#fff" : "transparent" }} /> : null}
        </div>
        <div className="after">
          <button type="button" className={due ? "pill" : "txt"} onClick={() => { setView("booked"); window.scrollTo({ top: 0 }) }}>{due ? `I’ve booked. ${due.go}` : "I’ve booked. What’s next?"}</button>
          <a className="txt" href={src} target="_blank" rel="noopener">Open the calendar in a new page</a>
          <a className="txt" href={TEL}>No time that works? Call us</a>
        </div>
      </div>
    )

  if (view !== "choose") {
    const c = BY_CALL[view]
    return (
      <div className="bk">
        <button type="button" className="txt" onClick={() => go("choose")}>Change how you come in</button>
        <div className="ask" style={{ marginTop: 6 }}>
          <div className="hd">
            <h1 style={{ fontSize: "clamp(28px, 3.6vw, 44px)" }}>{c.h}</h1>
            <p>{c.p}</p>
            <a className="txt" href={TEL}>Or call (310) 826-8260</a>
          </div>
          <RequestForm page={door ? `book/${door}` : "book"} pathway={door ?? "preventive"} cta={view} heading="Where should we reach you?" {...c} />
        </div>
      </div>
    )
  }

  return (
    <div className="bk">
      <div className="hd">
        <h1 style={{ fontSize: "clamp(30px, 4vw, 48px)" }}>How would you like <em>to come in?</em></h1>
      </div>
      <div className="ways">
        {WAYS.map((w) => (
          <a key={w.way} className="way" href={`?way=${w.way}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(w.way) }}>
            <b>{w.name}</b>
            <span>{w.line}</span>
            <u>{w.go}</u>
          </a>
        ))}
      </div>
      <div className="else">
        {door === "implants" ? <a className="txt" href="/dental-implant/#virtual-consult">Start with a complimentary call</a> : null}
        <a className="txt" href="/emergency-dentist/">Something hurts</a>
        <button type="button" className="txt" onClick={() => go("existing")}>I’m already a patient</button>
      </div>
    </div>
  )
}
