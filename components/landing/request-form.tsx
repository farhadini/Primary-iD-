"use client"

// The short "we'll call you" form: one question, a first name and a mobile
// number, sent to /api/lead/ like the implant page's consult card.

import { useEffect, useRef, useState } from "react"
import { touchForLead } from "@/lib/click-ids"
import { countRequest } from "@/lib/google-tag"
import { CALL_FROM, CALLER, CONSENT_TEXT, CONSENT_VER, ROLE, callWindow, flush, hold, isMobile, newId, send } from "@/lib/call-request"

export type RequestFormProps = {
  /** The page this form sits on, without slashes. Kept with the lead. */
  page: string
  /** Which door of the Primary iD this belongs to. */
  pathway: string
  /** Why they are getting in touch, in our words. */
  reason: string
  /** What the front desk is being asked to set up. */
  visit: string
  question?: { key: string; q: string; options: string[] }
  heading?: string
  submit: string
  /** Finishes "Cesar, your iD Guide, will call you within the next hour ...". */
  purpose: string
  cta?: string
}

export function RequestForm({ page, pathway, reason, visit, question, heading, submit, purpose, cta = "request-form" }: RequestFormProps) {
  const [answer, setAnswer] = useState("")
  const [busy, setBusy] = useState(false)
  const [phoneError, setPhoneError] = useState(false)
  const [done, setDone] = useState<{ who: string; when: string } | null>(null)
  const id = useRef("")
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => { void flush(countRequest) }, [])

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    const data = new FormData(e.currentTarget)
    const firstName = String(data.get("firstName") || "").trim()
    const mobile = String(data.get("phone") || "").trim()
    if (!isMobile(mobile)) {
      setPhoneError(true)
      return
    }
    setPhoneError(false)
    const at = new Date().toISOString()
    // One reference per visit, so a second tap updates the same request.
    if (!id.current) id.current = newId()
    const body = {
      mode: "appt",
      phase: "request",
      assessmentId: id.current,
      form: { firstName, mobile, reason },
      visit,
      pathway,
      ...(question && answer ? { pf: { [question.key]: answer } } : {}),
      leadSource: { ...touchForLead(), from: page, cta },
      smsConsent: data.get("smsConsent") === "on"
        ? { given: true, at, version: CONSENT_VER, text: CONSENT_TEXT, source: window.location.pathname }
        : { given: false, at, version: CONSENT_VER },
      context: "web",
    }
    setBusy(true)
    // Counted only once /api/lead/ confirms it. A held one counts when flush() delivers it.
    let sent = false
    try { await send(body); sent = true } catch { hold(body) }
    if (sent) countRequest(body)
    setBusy(false)
    setDone({ who: firstName, when: callWindow() })
    box.current?.scrollIntoView({ block: "nearest" })
  }

  if (done)
    return (
      <div className="rf" ref={box}>
        <div className="ok" role="status">
          <h3>Thank you{done.who ? `, ${done.who}` : ""}.</h3>
          <p>
            {CALLER}, your {ROLE}, will call you {done.when} {purpose}. The call comes from {CALL_FROM}.
          </p>
        </div>
      </div>
    )

  return (
    <div className="rf" ref={box}>
      <form onSubmit={onSubmit}>
        {question ? (
          <fieldset style={{ border: 0, margin: "0 0 18px", padding: 0, minWidth: 0 }}>
            <legend style={{ padding: 0 }}><h3>{question.q}</h3></legend>
            <div className="opts">
              {question.options.map((o) => (
                <button key={o} type="button" className="opt" aria-pressed={answer === o} onClick={() => setAnswer(o)}>
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
        ) : heading ? <h3>{heading}</h3> : null}
        <div className="two">
          <label className="f">
            First name
            <input name="firstName" type="text" autoComplete="given-name" autoCapitalize="words" enterKeyHint="next" required />
          </label>
          <label className="f">
            Mobile number
            <input name="phone" type="tel" autoComplete="tel" inputMode="tel" enterKeyHint="send" required aria-invalid={phoneError} />
          </label>
        </div>
        {phoneError ? <p className="err" role="alert">Please enter a ten-digit mobile number so we can call you.</p> : null}
        <label className="sms">
          <input name="smsConsent" type="checkbox" />
          <span>
            {CONSENT_TEXT} See our <a href="/terms/" target="_blank" rel="noopener">Terms</a> and{" "}
            <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
          </span>
        </label>
        <button type="submit" className="pill" disabled={busy}>{busy ? "Sending" : submit}</button>
      </form>
    </div>
  )
}
