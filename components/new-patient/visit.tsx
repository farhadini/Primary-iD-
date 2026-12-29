"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { REASONS, STEPS, type Reason, type Step } from "./story"

/** A muted clip that loads and plays only while it is on screen. The poster stays for anyone who asks for less motion. */
export function Clip({ src, poster, label, at, onTime }: { src: string; poster: string; label?: string; at?: string; onTime?: (t: number) => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.2 },
    )
    o.observe(v)
    return () => o.disconnect()
  }, [])
  return (
    <video ref={ref} style={at ? { objectPosition: at } : undefined} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} aria-hidden={label ? undefined : true}
      onTimeUpdate={onTime ? (e) => onTime(e.currentTarget.currentTime) : undefined} />
  )
}

const CHAPTERS: [number, string][] = [[0, "The front desk"], [2.8, "Your room"], [4.6, "Your teeth in 3D"], [8.5, "Your 3D scan"], [10.8, "The front desk"]]

/** The film of the visit, with the name of what is on screen. */
export function Film() {
  const [c, setC] = useState(0)
  const [phone, setPhone] = useState<boolean | null>(null)
  useEffect(() => setPhone(matchMedia("(max-width: 760px)").matches), [])
  const f = phone ? "film-phone" : "film"
  return (
    <div className="flm ph">
      {phone === null ? (
        <picture>
          <source media="(max-width: 760px)" srcSet="/videos/new-patient/film-phone.webp" />
          <img src="/videos/new-patient/film.webp" alt="" fetchPriority="high" />
        </picture>
      ) : (
        <Clip key={f} src={`/videos/new-patient/${f}.mp4`} poster={`/videos/new-patient/${f}.webp`}
          label="Inside a first visit: the front desk, your room, a 3D model of teeth and a 3D scan"
          onTime={(t) => setC(CHAPTERS.findLastIndex(([s]) => t >= s))} />
      )}
      <span className="cap" aria-hidden="true">{CHAPTERS[Math.max(c, 0)][1]}</span>
    </div>
  )
}

function Media({ step, r }: { step: Step; r: Reason }) {
  const v = "/videos/new-patient/"
  switch (step.key) {
    case "tell":
      return (
        <div className="scr">
          <div className="phn">
            <small>Primary iD</small>
            <b>What brings you in?</b>
            {REASONS.map((x) => <span key={x.key} className={x.key === r.key ? "on" : ""}>{x.say}</span>)}
          </div>
        </div>
      )
    case "arrive":
      return <Clip src={`${v}arrive.mp4`} poster={`${v}arrive.webp`} label="Primary’s front desk, then a treatment room with a large wall screen" />
    case "see":
      return <Clip src={`${v}model.mp4`} poster={`${v}model.webp`} at="86% 50%" label="A 3D model of someone’s teeth on a screen" />
    case "scan":
      return <Clip src={`${v}scan.mp4`} poster={`${v}scan.webp`} label="A 3D scan showing teeth, roots and jaw" />
    case "read":
      return <img src="/images/stories/gabi-with-patient.jpg" alt="Dr. Gabi and a patient smiling over a tablet" loading="lazy" style={{ objectPosition: "32% 50%" }} />
    case "plan":
      return (
        <div className="scr">
          <div className="pln">
            <small>An example</small>
            <dl>
              <div><dt>First</dt><dd>{r.plan[0]}</dd></div>
              <div><dt>When you’re ready</dt><dd>{r.plan[1]}</dd></div>
              <div><dt>We keep an eye on</dt><dd>{r.plan[2]}</dd></div>
            </dl>
          </div>
        </div>
      )
  }
}

/** What the example sounds like at this step. */
function Thread({ step, r }: { step: Step; r: Reason }) {
  if (step.key === "arrive") return <p className="thr"><b>We’ve read</b> “{r.say}.”</p>
  if (step.key === "read") return <p className="thr"><b>You might think</b> “{r.think}”<br /><b>He may see</b> {r.sees}</p>
  return null
}

export type RunStep = { key: string; short: string; title: string; line: string; media: ReactNode; more?: ReactNode }

/**
 * Laptop: the picture stays put while the steps scroll past it, with a spine.
 * Phone: one swipe card per step, the next one peeking, one set of dots.
 */
export function Run({ steps, label }: { steps: RunStep[]; label: string }) {
  const [at, setAt] = useState(0)
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const ol = list.current
    if (!ol) return
    const items = [...ol.children]
    const wide = matchMedia("(min-width: 901px)")
    let o: IntersectionObserver | undefined
    const watch = () => {
      o?.disconnect()
      o = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && setAt(items.indexOf(e.target))),
        wide.matches ? { rootMargin: "-48% 0px -48% 0px" } : { root: ol, rootMargin: "0px -48% 0px -48%" },
      )
      items.forEach((i) => o!.observe(i))
    }
    watch()
    wide.addEventListener("change", watch)
    return () => {
      o?.disconnect()
      wide.removeEventListener("change", watch)
    }
  }, [])

  const go = (i: number) => {
    const el = list.current?.children[i] as HTMLElement | undefined
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
    if (matchMedia("(min-width: 901px)").matches) el?.scrollIntoView({ behavior, block: "center" })
    else if (el) list.current!.scrollTo({ left: el.offsetLeft - 18, behavior })
  }

  return (
    <div className="run">
      <div className="stg" aria-hidden="true">
        <div>
          {steps.map((s, i) => <div key={s.key} className={i === at ? "on" : ""}>{s.media}</div>)}
        </div>
      </div>
      <ol ref={list} tabIndex={0} aria-label={label}>
        {steps.map((s, i) => (
          <li key={s.key} className={i === at ? "on" : ""}>
            <div className="med">{s.media}</div>
            <div className="wds">
              <small>{i + 1}. {s.short}</small>
              <h3>{s.title}</h3>
              <p>{s.line}</p>
              {s.more}
            </div>
          </li>
        ))}
      </ol>
      <nav className="spn" aria-label="Steps">
        {steps.map((s, i) => (
          <button key={s.key} type="button" aria-current={i === at ? "step" : undefined} aria-label={`${i + 1}. ${s.short}`} onClick={() => go(i)}><i /><span>{s.short}</span></button>
        ))}
      </nav>
    </div>
  )
}

/** Who looks after you at this step. */
export function Who({ name, photo, does, of }: { name: string; photo: string; does: string; of?: string }) {
  return <p className={of ? `wh ${of}` : "wh"}><img src={photo} alt="" loading="lazy" /><span><b>{name}</b> {does}</span></p>
}

/** Picking another reason changes the example all the way through; nothing has to be tapped. */
export function Visit() {
  const [k, setK] = useState(REASONS[0].key)
  const r = REASONS.find((x) => x.key === k)!
  return (
    <section className="sec vst" id="visit" aria-labelledby="visit-h">
      <div className="hd">
        <h2 id="visit-h">Your visit, <em>step by step</em></h2>
        <div className="why" role="group" aria-label="Follow an example">
          <span>Follow an example</span>
          {REASONS.map((x) => (
            <button key={x.key} type="button" aria-pressed={x.key === k} onClick={() => setK(x.key)}>{x.say}</button>
          ))}
        </div>
      </div>
      <Run label="The six steps of your visit" steps={STEPS.map((s) => ({
        ...s,
        media: <Media step={s} r={r} />,
        more: (
          <>
            <Thread step={s} r={r} />
            {s.tag ? <p className="tag">{s.tag}</p> : null}
            {s.who ? <Who {...s.who} of={s.key} /> : null}
          </>
        ),
      }))} />
    </section>
  )
}
