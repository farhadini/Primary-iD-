"use client"

import { useEffect, useRef, useState } from "react"
import { countRequest } from "@/lib/google-tag"
import { touchForLead } from "@/lib/click-ids"
import { CALLER, CALL_FROM, CONSENT_TEXT, CONSENT_VER, ROLE, callWindow, flush, hold, isMobile, newId, send } from "@/lib/call-request"

// ─────────────────────────────────────────────────────────────────────────
// The consult card on /dental-implant/: the Pathfinder, asked on the page.
//
// This is NOT a second quiz. It asks the one Pathfinder's own questions under
// the one Pathfinder's own ids, and sends them to the same place the booking
// flow does (POST /api/lead/, same shape, door "implants"). Spec P1-01 L4:
// no page runs its own quiz whose answers the flow never receives.
//
//   track "consult"    what  · where · pay
//   track "financing"  where · fin_applied · fin_help
//
// `what` and `where` are the live restorative track, word for word from the
// question bank. `pay`, `fin_applied` and `fin_help` are new unscored flags
// (bank v2.2). `what` shows one option the bank lists as proposed ("Most or
// all of my teeth are missing or failing") and leaves out the cosmetic one.
// Nothing here is scored (PF2). No track asks more than three (PF1).
//
// What it sends, and where it lands in GoHighLevel, is in app/api/lead/route.ts:
// the answers go to the existing pathfinder_answers field and to tags, so the
// request lands even before the three new custom fields are created.
//
// Accepted for now (7 Oct 2026), because this card is a direct request for a
// virtual consult and does not lead into the flow:
//   · PF3  the flow does not pick these answers up, so someone who later
//          starts /primary-id/ on their own is asked `what` and `where` again.
//   · G1   mobile is checked for ten digits here; email and last name, which
//          P1-06 requires, are not asked on this card.
// Settled:
//   · V3   the offer is a "complimentary virtual consult". The word "free" is
//          not used. The booking menu in the spec has no such visit yet.
// ─────────────────────────────────────────────────────────────────────────

const NAVY = "#0E2240"
const BLUE = "#24A7E0"
const WARM = "#FEFCF9"
const INK_SOFT = "#3a4a66"
const MUTED = "#7A8695"
const DANGER = "#D97757"
const LINE = "rgba(14,34,64,0.12)"

const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "var(--font-montserrat), 'Montserrat', 'Helvetica Neue', Arial, sans-serif"

type Step = { key: string; q: string; help?: string; options: string[] }
export type TrackName = "consult" | "financing" | "aligners"
type Track = {
  /** pfTrack sent to /api/lead/. "restorative" is the live implants track. */
  pfTrack: string
  /** The button that brought them here, for attribution (spec P1-01 L3). */
  cta: string
  steps: Step[]
  submit: string
  note: string
  done: string
  /** The page the card sits on, its Primary iD door, and what is being asked for. */
  page: string
  pathway: string
  visit: string
  reason: string
}

const IMPLANTS = { page: "dental-implant", pathway: "implants", visit: "Virtual consult", reason: "Something to fix" }

// Bank ids `where`, word for word. Shared by both tracks.
const WHERE: Step = {
  key: "where",
  q: "Where are you with it?",
  options: ["Just starting to look", "I've been told I need work", "I have a quote elsewhere", "Ready to move now"],
}

const TRACKS: Record<TrackName, Track> = {
  consult: {
    pfTrack: "restorative",
    cta: "virtual-consult",
    steps: [
      {
        key: "what",
        q: "What's going on?",
        options: [
          "A missing tooth or teeth",
          "Most or all of my teeth are missing or failing",
          "A tooth that's failing or loose",
          "Old work failing (crown / bridge / implant)",
          "Dentures I don't love",
        ],
      },
      WHERE,
      {
        key: "pay",
        q: "How are you thinking of paying?",
        help: "There is no wrong answer. It helps us bring the right options to your call.",
        options: ["I would pay in full", "I would want monthly payments", "A mix of both", "I'm not sure yet"],
      },
    ],
    submit: "Request my virtual consult",
    note: `Your ${ROLE} will call you to set a time.`,
    done: "to set a time for your virtual consult",
    ...IMPLANTS,
  },
  financing: {
    pfTrack: "financing",
    cta: "payment-options",
    steps: [
      WHERE,
      {
        key: "fin_applied",
        q: "Have you applied for financing for dental work before?",
        help: "A no from one lender is not a no from all of them.",
        options: ["No, not yet", "Yes, and I was approved", "Yes, but not for enough", "Yes, and I was turned down"],
      },
      {
        key: "fin_help",
        q: "What would help you most?",
        options: ["Monthly payments", "The Primary Scholarship", "Membership pricing", "I'm not sure. Walk me through it"],
      },
    ],
    submit: "Show me my options",
    note: `Your ${ROLE} will call you to go through them.`,
    done: "to go through your options with you",
    ...IMPLANTS,
  },
  // /clear-aligners/. The aligner door's own questions and ids, so the lead
  // route tags them the same way (public/primary-id-app.html, "alignment").
  aligners: {
    pfTrack: "alignment",
    cta: "aligner-questions",
    steps: [
      {
        key: "what",
        q: "What would you like from straightening?",
        options: ["A straighter smile, for photos and on camera", "Teeth that moved back after braces", "Getting ready for veneers or crowns", "A bite or wear concern", "Not sure yet"],
      },
      {
        key: "ortho_history",
        q: "Have you had braces or aligners at any point?",
        help: "Teeth that have moved before tend to move again, and that changes the plan.",
        options: ["Never", "As a teenager", "As an adult", "I'm in treatment now"],
      },
      {
        key: "wear_tolerance",
        q: "Realistically, how much of the day could you wear aligners?",
        help: "There's no wrong answer. It helps Dr. Gabi plan hours you can keep.",
        options: ["All day — that's fine", "Evenings and overnight only", "This is why I've put treatment off", "I'm not sure"],
      },
    ],
    submit: "Call me about aligners",
    note: `Your ${ROLE} will call you to talk it through.`,
    done: "to talk through aligners and find you a time",
    page: "clear-aligners",
    pathway: "aligners",
    visit: "Aligner consult",
    reason: "Straighter teeth",
  },
}

export function VirtualConsult({ track = "consult", cta, place }: {
  track?: TrackName
  /** Names the button or spot for attribution, when a page has more than one card. */
  cta?: string
  /** "band" lays the questions out sideways, for the first screen of /dental-implant/. */
  place?: "band"
}) {
  const T = TRACKS[track]
  const STEPS = T.steps
  const LAST = STEPS.length // index of the contact step
  const DONE = STEPS.length + 1
  const id = (name: string) => `vc-${place ? `${place}-` : ""}${track}-${name}`
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [phoneError, setPhoneError] = useState(false)
  const [when, setWhen] = useState("")
  const [who, setWho] = useState("")
  // One reference per card for the whole visit, so a second tap on Request
  // updates the same contact instead of making another (G5).
  const assessmentId = useRef("")

  useEffect(() => { void flush(countRequest) }, [])

  const choose = (key: string, value: string) => {
    setAnswers(a => ({ ...a, [key]: value }))
    setStep(s => s + 1)
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    const data = new FormData(e.currentTarget)
    const firstName = String(data.get("firstName") || "").trim()
    const mobile = String(data.get("phone") || "").trim()
    if (!isMobile(mobile)) { setPhoneError(true); return }
    setPhoneError(false)
    const consent = data.get("smsConsent") === "on"
    const at = new Date().toISOString()
    if (!assessmentId.current) assessmentId.current = newId()

    const body = {
      mode: "appt",
      phase: "request",
      assessmentId: assessmentId.current,
      form: { firstName, mobile, reason: T.reason },
      visit: T.visit,
      idStatus: "Pathfinder",
      pathway: T.pathway,
      pathfinder: true,
      pfTrack: T.pfTrack,
      pf: answers,
      leadSource: { ...touchForLead(), from: T.page, cta: cta ?? T.cta },
      smsConsent: consent
        ? { given: true, at, version: CONSENT_VER, text: CONSENT_TEXT, source: `/${T.page}/` }
        : { given: false, at, version: CONSENT_VER },
      context: "web",
    }

    setBusy(true)
    // Google Ads counts the request only once /api/lead/ confirms it landed
    // (OPS-18 section 4). A held request counts when flush() delivers it.
    let sent = false
    try { await send(body); sent = true } catch { hold(body) }
    if (sent) countRequest(body)
    setBusy(false)
    // The patient sees the confirmation either way (G6).
    setWhen(callWindow())
    setWho(firstName)
    setStep(DONE)
  }

  const label: React.CSSProperties = { fontFamily: SANS, fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: BLUE, margin: "0 0 10px" }
  const question: React.CSSProperties = { fontFamily: SERIF, fontSize: 24, fontWeight: 400, letterSpacing: "-0.015em", lineHeight: 1.2, color: NAVY, margin: "0 0 8px" }
  const option: React.CSSProperties = { display: "block", width: "100%", textAlign: "left", fontFamily: SANS, fontSize: 15.5, fontWeight: 500, lineHeight: 1.4, color: NAVY, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 16, padding: "14px 18px", cursor: "pointer" }
  const input: React.CSSProperties = { display: "block", width: "100%", fontFamily: SERIF, fontSize: 16, color: NAVY, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 8, padding: "14px 14px" }
  const back: React.CSSProperties = { fontFamily: SANS, fontSize: 14, fontWeight: 600, color: MUTED, background: "transparent", border: "none", padding: "12px 4px", minHeight: 44, marginTop: 8, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }

  return (
    <div className={place ? `vc vc-${place}` : "vc"} data-vc={track} style={{ background: WARM, border: `1px solid ${LINE}`, borderRadius: 24, padding: "28px 28px 26px", boxShadow: "0 24px 60px -28px rgba(14,34,64,0.28)" }}>
      {STEPS.map((s, i) => (
        <div key={s.key} data-vc-step={i} hidden={step !== i}>
          <p style={label}>Question {i + 1} of {STEPS.length}</p>
          <h3 style={question}>{s.q}</h3>
          {s.help ? <p style={{ fontFamily: SANS, fontSize: 14.5, lineHeight: 1.55, color: INK_SOFT, margin: "0 0 4px" }}>{s.help}</p> : null}
          <div className="vc-opts" style={{ display: "grid", gap: 10, marginTop: 16 }}>
            {s.options.map(o => (
              <button key={o} type="button" className="vc-opt" data-vc-opt aria-pressed={answers[s.key] === o} onClick={() => choose(s.key, o)} style={option}>
                {o}
              </button>
            ))}
          </div>
          {i > 0 ? (
            <button type="button" data-vc-back onClick={() => setStep(i - 1)} style={back}>Back</button>
          ) : null}
        </div>
      ))}

      <form data-vc-step={LAST} hidden={step !== LAST} onSubmit={submit}>
        <p style={label}>Last step</p>
        <h3 style={question}>Where should we reach you?</h3>
        <div className="vc-fields" style={{ display: "grid", gap: 12, marginTop: 16 }}>
          <label htmlFor={id("name")} style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>
            First name
            <input id={id("name")} name="firstName" type="text" autoComplete="given-name" autoCapitalize="words" enterKeyHint="next" required style={{ ...input, marginTop: 6 }} />
          </label>
          <label htmlFor={id("phone")} style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>
            Mobile number
            <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" enterKeyHint="send" required aria-invalid={phoneError} aria-describedby={phoneError ? id("phone-error") : undefined} style={{ ...input, marginTop: 6, borderColor: phoneError ? DANGER : LINE }} />
          </label>
          {phoneError ? (
            <p id={id("phone-error")} role="alert" style={{ fontFamily: SANS, fontSize: 13, lineHeight: 1.5, color: DANGER, margin: "-4px 0 0" }}>
              Please enter a ten-digit mobile number so we can call you.
            </p>
          ) : null}
          {/* Texting consent: starts unticked, and the request goes through either way (G2). */}
          <label htmlFor={id("sms")} style={{ display: "grid", gridTemplateColumns: "20px 1fr", gap: 10, alignItems: "start", fontFamily: SANS, fontSize: 12.5, lineHeight: 1.55, color: INK_SOFT, cursor: "pointer" }}>
            <input id={id("sms")} name="smsConsent" type="checkbox" style={{ width: 22, height: 22, marginTop: 1, flex: "none" }} />
            <span>
              {CONSENT_TEXT} See our <a href="/terms/" target="_blank" rel="noopener" style={{ color: NAVY }}>Terms</a> and <a href="/privacy/" target="_blank" rel="noopener" style={{ color: NAVY }}>Privacy Policy</a>.
            </span>
          </label>
        </div>
        <button type="submit" disabled={busy} style={{ display: "block", width: "100%", marginTop: 18, background: NAVY, color: "#FFFFFF", fontFamily: SANS, fontSize: 15, fontWeight: 600, letterSpacing: "0.02em", border: "none", borderRadius: 999, padding: "15px 24px", cursor: busy ? "default" : "pointer", opacity: busy ? 0.7 : 1 }}>
          {busy ? "Sending" : T.submit}
        </button>
        <p style={{ fontFamily: SANS, fontSize: 12.5, lineHeight: 1.5, color: MUTED, margin: "12px 0 0" }}>
          {T.note}
        </p>
        <button type="button" data-vc-back onClick={() => setStep(LAST - 1)} style={{ ...back, marginTop: 12 }}>Back</button>
      </form>

      <div data-vc-step={DONE} hidden={step !== DONE} role="status">
        <p style={label}>Request received</p>
        <h3 style={question}>Thank you{who ? `, ${who}` : ""}.</h3>
        <p style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.6, color: NAVY, margin: "8px 0 0" }}>
          {CALLER}, your {ROLE}, will call you {when || "soon"} from {CALL_FROM} {T.done}.
        </p>
        <p style={{ fontFamily: SANS, fontSize: 15.5, lineHeight: 1.6, color: INK_SOFT, margin: "8px 0 0" }}>
          If you would rather talk now, call us at {CALL_FROM}.
        </p>
      </div>

      <style>{`
        .vc-opt:hover { border-color: ${BLUE} !important; }
        .vc-opt[aria-pressed="true"] { border-color: ${NAVY} !important; box-shadow: inset 0 0 0 1px ${NAVY}; }
        @media (min-width: 981px) {
          .vc-band .vc-opts { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)) !important; }
          .vc-band .vc-opt { min-height: 78px; }
          .vc-band form { max-width: 720px; }
          .vc-band .vc-fields { grid-template-columns: 1fr 1fr !important; }
          .vc-band .vc-fields > :nth-child(n+3) { grid-column: 1 / -1; }
        }
        @media (max-width: 980px) { .vc-band { padding: 22px 18px 18px !important; } }
        .vc button:focus-visible, .vc input:focus-visible { outline: 3px solid ${BLUE}; outline-offset: 2px; }
      `}</style>
    </div>
  )
}
