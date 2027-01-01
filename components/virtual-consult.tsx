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
//   track "consult"    what  · why · where
//   track "financing"  where · fin_applied · fin_help
//
// `what`, `why` and `where` are the live restorative track, word for word from
// the question bank. `fin_applied` and `fin_help` are unscored flags (bank
// v2.2). `pay` left this card on 26 Dec 2026: Farhad asked for questions that
// are fun to answer, and cost has its own button. The lead route still reads it.
// `what` shows one option the bank lists as proposed ("Most or
// all of my teeth are missing or failing") and leaves out the cosmetic one.
// Nothing here is scored (PF2). No track asks more than three (PF1).
//
// What it sends, and where it lands in GoHighLevel, is in app/api/lead/route.ts:
// the answers go to the existing pathfinder_answers field and to tags, so the
// request lands even before the three new custom fields are created.
//
// After the request the card offers the full Primary iD (26 Dec 2026). It saves
// the answers the way the flow saves its own ("pid:v1:<id>", same shape as `S`
// in public/primary-id-app.html) and opens /primary-id/?resume=<id>, so nothing
// is asked twice and both land on one contact (PF3, G5).
//
// Accepted for now (7 Oct 2026):
//   · G1   mobile is checked for ten digits here; email and last name, which
//          P1-06 requires, are not asked on this card.
// Settled:
//   · V3   the offer is a complimentary call. It is not a video call (Farhad,
//          26 Dec 2026). The word "free" is not used. `visit` is still sent as
//          "Virtual consult": lib/google-tag.ts counts the ad conversion on it.
//   · PF4  "I'm in pain right now" on the last step marks the request urgent.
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

type Step = {
  key: string
  q: string
  help?: string
  options: string[]
  /** One picture per option, in order. "rows" sets it beside the words, "tiles" above. */
  pics?: { look: "rows" | "tiles"; names: string[] }
  /** One warm line per option, in order, shown above the next question. */
  replies?: string[]
}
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
  replies: [
    "A good time to ask. There is no rush.",
    "Good to know. We will ask what you were told.",
    "Keep that quote close. We can go through it with you.",
    "Then let's get you on the phone.",
  ],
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
        pics: { look: "rows", names: ["missing", "most", "failing", "old-work", "denture"] },
        replies: [
          "Thank you. Replacing missing teeth is what implants are for.",
          "Thank you for telling us. There is more than one way back from here.",
          "Thank you. The first thing to find out is whether it can be saved.",
          "Thank you. Dr. Gabi will want to see what was done, and why it is failing.",
          "You are not stuck with them. There are other ways to do this.",
        ],
      },
      {
        key: "why",
        q: "What would fixing it mean for you?",
        options: ["Eat normally again", "Feel confident smiling", "Stop the pain or worry", "A permanent fix, not a patch"],
        pics: { look: "tiles", names: ["eat", "smile", "ease", "fix"] },
        replies: [
          "Then eating well is what we plan around.",
          "Then your smile is what we plan around.",
          "Then settling that is what we plan around.",
          "Then we plan around something built to stay.",
        ],
      },
      WHERE,
    ],
    submit: "Ask for my call",
    note: "The call is complimentary, and there is no obligation.",
    done: "to talk through your options",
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
        replies: [
          "Then we plan for the smile you see in photos.",
          "That is common. It can often be put right.",
          "Good order. Straight teeth often need less work after.",
          "Then Dr. Gabi looks at how your teeth meet first.",
          "That is fine. We can work it out together.",
        ],
      },
      {
        key: "ortho_history",
        q: "Have you had braces or aligners at any point?",
        help: "Teeth that have moved before tend to move again, and that changes the plan.",
        options: ["Never", "As a teenager", "As an adult", "I'm in treatment now"],
        replies: [
          "Thank you. Then this is a fresh start.",
          "Thank you. That helps us plan how to keep them straight.",
          "Thank you. That helps us plan how to keep them straight.",
          "Good to know. Keep the plan you have close when we call.",
        ],
      },
      {
        key: "wear_tolerance",
        q: "Realistically, how much of the day could you wear aligners?",
        help: "There's no wrong answer. It helps Dr. Gabi plan hours you can keep.",
        options: ["All day — that's fine", "Evenings and overnight only", "This is why I've put treatment off", "I'm not sure"],
        replies: [
          "Good to know. That gives Dr. Gabi more to work with.",
          "Good to know. We will tell you honestly if that is enough.",
          "You are not the only one. We will start there.",
          "That is fine. We can talk through your day.",
        ],
      },
    ],
    submit: "Ask for my call",
    note: "The call is complimentary, and there is no obligation.",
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
  /** Keeps field ids apart when the page also has the card in its own section. */
  place?: "dialog"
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
  const [more, setMore] = useState("")
  const card = useRef<HTMLDivElement>(null)
  // One reference per card for the whole visit, so a second tap on Request
  // updates the same contact instead of making another (G5).
  const assessmentId = useRef("")

  useEffect(() => { void flush(countRequest) }, [])

  const go = (n: number) => {
    setStep(n)
    // The next question starts at the top, and screen readers land on it.
    requestAnimationFrame(() => {
      const c = card.current
      c?.closest("dialog")?.scrollTo(0, 0)
      c?.querySelector<HTMLElement>(`[data-vc-step="${n}"] h3`)?.focus({ preventScroll: true })
      if (c && c.getBoundingClientRect().top < 64) c.scrollIntoView({ block: "start" })
    })
  }
  const choose = (key: string, value: string) => {
    setAnswers(a => ({ ...a, [key]: value }))
    go(step + 1)
  }
  /** What we say back to the answer just given. */
  const reply = (i: number) => {
    const s = STEPS[i - 1]
    return s?.replies?.[s.options.indexOf(answers[s.key])]
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (busy) return
    const data = new FormData(e.currentTarget)
    const firstName = String(data.get("firstName") || "").trim()
    const mobile = String(data.get("phone") || "").trim()
    const email = String(data.get("email") || "").trim()
    if (!isMobile(mobile)) { setPhoneError(true); return }
    setPhoneError(false)
    const consent = data.get("smsConsent") === "on"
    const inPain = data.get("inPain") === "on"
    const at = new Date().toISOString()
    if (!assessmentId.current) assessmentId.current = newId()

    const body = {
      mode: "appt",
      phase: "request",
      assessmentId: assessmentId.current,
      form: { firstName, mobile, ...(email ? { email } : {}), reason: T.reason },
      inPain,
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
    // Hand the answers to the full Primary iD, saved the way it saves its own.
    if (track !== "financing") {
      const ref = assessmentId.current
      try {
        localStorage.setItem(`pid:v1:${ref}`, JSON.stringify({
          at: track === "aligners" ? "smile" : "goals", name: firstName, demo: { phone: mobile, ...(email ? { email } : {}) }, newRet: "new", door: T.pathway, reason: "fix",
          visit: T.visit, inPain, pf: answers, pfTrack: T.pfTrack, pathfinder: true,
          smsConsent: body.smsConsent, leadFired: true, requestedAt: at,
        }))
        setMore(`/primary-id/?${new URLSearchParams({ resume: ref, door: T.pathway, from: T.page, cta: cta ?? T.cta })}`)
      } catch {}
    }
    // The patient sees the confirmation either way (G6).
    setWhen(callWindow())
    setWho(firstName)
    go(DONE)
  }

  /** Where they are: one mark per question, and one for the last step. */
  const progress = (n: number, words: string) => (
    <div className="vc-top">
      <p style={{ ...label, margin: 0 }}>{words}</p>
      <div className="vc-bar" aria-hidden="true">{[...STEPS, null].map((_, i) => <i key={i} data-on={i <= n} />)}</div>
    </div>
  )
  const said = (i: number) => (reply(i) ? <p className="vc-said">{reply(i)}</p> : null)

  const label: React.CSSProperties = { fontFamily: SANS, fontSize: 12, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#1273A0", margin: "0 0 10px" }
  const question: React.CSSProperties = { fontFamily: '"LP Montserrat", "Helvetica Neue", Arial, sans-serif', fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2, color: NAVY, margin: "0 0 8px" }
  const option: React.CSSProperties = { display: "block", width: "100%", textAlign: "left", fontFamily: SANS, fontSize: 15.5, fontWeight: 500, lineHeight: 1.4, color: NAVY, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 16, padding: "14px 18px", cursor: "pointer" }
  const input: React.CSSProperties = { display: "block", width: "100%", fontFamily: SERIF, fontSize: 16, color: NAVY, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 8, padding: "14px 14px" }
  const back: React.CSSProperties = { fontFamily: SANS, fontSize: 14, fontWeight: 600, color: MUTED, background: "transparent", border: "none", padding: "12px 4px", minHeight: 44, marginTop: 8, cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 3 }

  return (
    <div ref={card} className={place ? `vc vc-${place}` : "vc"} data-vc={track} style={{ background: WARM, border: `1px solid ${LINE}`, borderRadius: 24, padding: "28px 28px 26px", boxShadow: "0 24px 60px -28px rgba(14,34,64,0.28)" }}>
      {STEPS.map((s, i) => (
        <div key={s.key} data-vc-step={i} hidden={step !== i}>
          {progress(i, `Question ${i + 1} of ${STEPS.length}`)}
          {said(i)}
          <h3 tabIndex={-1} style={question}>{s.q}</h3>
          {s.help ? <p style={{ fontFamily: SANS, fontSize: 14.5, lineHeight: 1.55, color: INK_SOFT, margin: "0 0 4px" }}>{s.help}</p> : null}
          <div className="vc-opts" data-look={s.pics?.look} style={{ display: "grid", gap: 10, marginTop: 16 }}>
            {s.options.map((o, n) => (
              <button key={o} type="button" className="vc-opt" data-vc-opt aria-pressed={answers[s.key] === o} onClick={() => choose(s.key, o)} style={option}>
                {s.pics ? <img src={`/images/implant-questions/${s.pics.names[n]}.webp`} width={240} height={240} loading="lazy" alt="" /> : null}
                <span>{o}</span>
              </button>
            ))}
          </div>
          {i > 0 ? (
            <button type="button" data-vc-back onClick={() => go(i - 1)} style={back}>Back</button>
          ) : null}
        </div>
      ))}

      <form data-vc-step={LAST} hidden={step !== LAST} onSubmit={submit}>
        {progress(LAST, "Last step")}
        {said(LAST)}
        <h3 tabIndex={-1} style={question}>Where should we reach you?</h3>
        <div className="vc-fields" style={{ display: "grid", gap: 12, marginTop: 16 }}>
          <label htmlFor={id("name")} style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>
            First name
            <input id={id("name")} name="firstName" type="text" autoComplete="given-name" autoCapitalize="words" enterKeyHint="next" required style={{ ...input, marginTop: 6 }} />
          </label>
          {track === "aligners" ? (
            <label htmlFor={id("email")} style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>
              Email
              <input id={id("email")} name="email" type="email" autoComplete="email" autoCapitalize="off" spellCheck={false} enterKeyHint="next" required style={{ ...input, marginTop: 6 }} />
            </label>
          ) : null}
          <label htmlFor={id("phone")} style={{ fontFamily: SANS, fontSize: 13, fontWeight: 600, color: NAVY }}>
            Mobile number
            <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" enterKeyHint="send" required aria-invalid={phoneError} aria-describedby={phoneError ? id("phone-error") : undefined} style={{ ...input, marginTop: 6, borderColor: phoneError ? DANGER : LINE }} />
          </label>
          {phoneError ? (
            <p id={id("phone-error")} role="alert" style={{ fontFamily: SANS, fontSize: 13, lineHeight: 1.5, color: DANGER, margin: "-4px 0 0" }}>
              Please enter a ten-digit mobile number so we can call you.
            </p>
          ) : null}
          <label htmlFor={id("pain")} className="vc-pain">
            <input id={id("pain")} name="inPain" type="checkbox" />
            <span>I&rsquo;m in pain right now. Call me first.</span>
          </label>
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
        <button type="button" data-vc-back onClick={() => go(LAST - 1)} style={{ ...back, marginTop: 12 }}>Back</button>
      </form>

      <div data-vc-step={DONE} hidden={step !== DONE} role="status">
        <p style={label}>Request received</p>
        <h3 tabIndex={-1} style={question}>Thank you{who ? `, ${who}` : ""}.</h3>
        <p style={{ fontFamily: SERIF, fontSize: 17, lineHeight: 1.6, color: NAVY, margin: "8px 0 0" }}>
          {CALLER}, your {ROLE}, will call you {when || "soon"} from {CALL_FROM} {T.done}.
        </p>
        <p style={{ fontFamily: SANS, fontSize: 15.5, lineHeight: 1.6, color: INK_SOFT, margin: "8px 0 0" }}>
          If you would rather talk now, call us at {CALL_FROM}.
        </p>
        {more ? (
          <div className="vc-more">
            <h4>While you wait, finish your Primary iD.</h4>
            <p>{track === "aligners" ? "What you just told us is already in it. The rest takes about six minutes." : "What you just told us is already in it. The rest takes about six minutes, and Dr. Gabi reads it before he meets you."}</p>
            <a href={more}>Keep going</a>
          </div>
        ) : null}
      </div>

      <style>{`
        .vc-opt:hover { border-color: ${BLUE} !important; }
        .vc-opt[aria-pressed="true"] { border-color: ${NAVY} !important; box-shadow: inset 0 0 0 1px ${NAVY}; }
        .vc h3:focus { outline: none; }
        .vc-top { display: flex; align-items: center; gap: 16px; margin: 0 0 18px; padding-right: 34px; }
        .vc-top p { flex: none; }
        .vc-bar { display: flex; flex: 1; gap: 5px; max-width: 160px; }
        .vc-bar i { flex: 1; height: 5px; border-radius: 999px; background: ${LINE}; transition: background 0.4s; }
        .vc-bar i[data-on="true"] { background: ${BLUE}; }
        .vc { scroll-margin-top: 84px; }
        .vc .vc-said { font-family: ${SANS}; font-size: 15px; font-weight: 500; line-height: 1.5; color: #1378A8 !important; margin: 0 0 8px !important; }
        .vc-opt { transition: border-color 0.2s, transform 0.2s; }
        .vc-opt img { display: block; object-fit: cover; }
        [data-look="rows"] .vc-opt { display: flex !important; align-items: center; gap: 16px; padding: 8px 16px 8px 8px !important; }
        [data-look="rows"] img { flex: none; width: 60px; height: 60px; border-radius: 10px; }
        [data-look="tiles"] { grid-template-columns: 1fr 1fr; }
        [data-look="tiles"] .vc-opt { display: flex !important; flex-direction: column; justify-content: flex-start; padding: 0 !important; overflow: hidden; }
        [data-look="tiles"] img { width: 100%; height: auto; aspect-ratio: 3 / 2; }
        [data-look="tiles"] span { display: block; padding: 12px 14px 14px; font-size: 14.5px; }
        .vc-pain { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid ${LINE}; border-radius: 12px; background: #FFFFFF; font-family: ${SANS}; font-size: 14.5px; font-weight: 500; line-height: 1.4; color: ${NAVY}; cursor: pointer; }
        .vc-pain input { width: 22px; height: 22px; margin: 0; flex: none; }
        .vc-more { margin-top: 24px; padding: 22px; border-radius: 16px; background: #E8F6FC; }
        .vc-more h4 { font-family: "LP Montserrat", Arial, sans-serif; font-size: 18px; font-weight: 600; line-height: 1.25; color: ${NAVY}; margin: 0; }
        .vc-more p { font-family: ${SANS}; font-size: 15px; line-height: 1.55; color: ${INK_SOFT}; margin: 8px 0 16px; }
        .vc-more a { display: block; padding: 15px 24px; border-radius: 999px; background: ${NAVY}; color: #FFFFFF; font-family: ${SANS}; font-size: 15px; font-weight: 600; text-align: center; text-decoration: none; }
        @media (hover: hover) { .vc-opt:hover { transform: translateY(-2px); } }
        @media (prefers-reduced-motion: reduce) { .vc-opt { transition: none; } .vc-opt:hover { transform: none; } }
        .vc button:focus-visible, .vc input:focus-visible { outline: 3px solid ${BLUE}; outline-offset: 2px; }
      `}</style>
    </div>
  )
}
