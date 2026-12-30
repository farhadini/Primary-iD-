import { Faq, LandingShell } from "@/components/landing/landing-page"
import { GoogleProof } from "@/components/google-rating"
import { BreadcrumbSchema, FAQPageSchema } from "@/components/schema"
import { landingMetadata } from "@/lib/landing/metadata"
import { Clip, Film, Visit } from "@/components/new-patient/visit"
import "@/components/new-patient/new-patient.css"

// The new patient visit: the film, what makes it different, the six steps (components/new-patient/story.ts), three ways to come in and what each costs.
// The three visits, their length and price were set on 15 Dec 2026.

export const metadata = landingMetadata({
  slug: "new-patient",
  title: "The New Patient Visit in Brentwood: What Happens",
  description:
    "Your first visit with Dr. Tzur Gabi in Brentwood, Los Angeles: what happens, how long it takes and what it costs with PPO insurance, as a member or for $99.",
})

const WAYS = [
  { way: "insurance", t: "With your insurance", v: "Billed to your PPO plan", cta: "Book with insurance", has: ["About an hour", "Complete exam, with gum measurements and an oral cancer check", "Close-up photos and x-rays", "3D scan", "Full plan with fees in writing"] },
  { way: "member", t: "As a member", v: "$499 a year", cta: "Join and book", has: ["The same full visit, included", "3D scan, included", "No insurance needed", "Unlimited cleanings and exams", "Whitening"] },
  { way: "express", t: "Express Visit", v: "$99", cta: "Book an Express Visit", has: ["About 40 minutes", "Close-up photos and a gum check", "Focused exam with Dr. Gabi", "X-rays if you need them"], not: ["No 3D scan or full treatment plan"] },
]

const DIFFERENT = [
  { t: "It starts with what you want", p: "A whiter smile, a sore jaw, a tooth that hurts." },
  { t: "We look at more than teeth", p: "Gums, bite, jaw and airway. We ask how you sleep and eat too." },
  { t: "You see what we see", p: "Your photos and scans are on a screen in front of you." },
  { t: "You decide what happens next", p: "Saying no never changes how we treat you." },
]

const FAQ = [
  { q: "Can I have a cleaning the same day?", a: "Yes, if your gums are ready for one. It adds about 30 minutes. It’s billed to your plan or included for members. With an Express Visit it’s $225, so $324 in all, against $499 for a year as a member." },
  { q: "What should I bring?", a: "Your insurance card if you have one, a list of your medicines, and any x-rays from the last year. We can ask your last dentist for them." },
  { q: "Do you take my insurance?", a: "We take PPO plans. We check your benefits before your visit, so you know what your plan pays and what is left for you." },
  { q: "I’m nervous. What can you do?", a: "Tell us when you book or in your Primary iD. We go slowly, we stop when you say stop, and nitrous is available." },
  { q: "Where do I park?", a: "We’re at 11980 San Vicente Blvd, Suite 902, in Brentwood. Call (310) 826-8260 and we’ll tell you the easiest place to park that day." },
  { q: "What if I need to change my visit?", a: "Call or text us as soon as you know and we’ll find another time." },
]

export default function NewPatientPage() {
  return (
    <LandingShell>
      <FAQPageSchema questions={FAQ.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "Your first visit", url: "https://myprimaryid.com/new-patient/" }]} />

      <div className="np">
        <section className="top">
          <div>
            <div>
              <p className="eb">The new patient visit</p>
              <h1>A first dental visit that looks at <em>the whole you.</em></h1>
              <p className="lead">Tell us what you want. See your own mouth on screen. Go home with one clear plan.</p>
              <div className="acts">
                <a className="pill" href="/book/">Book your first visit</a>
                <a className="txt" href="#cost">What it costs</a>
              </div>
              <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>
            </div>
            <div className="pic"><Film /></div>
          </div>
        </section>

        <section className="sec two dif">
          <div className="hed"><Clip src="/images/visit/person.mp4" poster="/images/visit/person-poster.webp" /></div>
          <div>
            <h2>What makes this visit <em>different</em></h2>
            <ul className="list">{DIFFERENT.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
          </div>
        </section>

        <Visit />

      <section className="sec" id="cost">
        <div className="hd"><h2>Three ways <em>to come in</em></h2><p>Pick the one that fits. You can become a member later.</p></div>
        <div className="glow"><div className="ways">
          {WAYS.map((w) => (
            <a key={w.way} className="way" href={`/book/?way=${w.way}`}>
              <b>{w.t}</b>
              <strong className="pr">{w.v}</strong>
              <ul>
                {w.has.map((x) => <li key={x}>{x}</li>)}
                {w.not?.map((x) => <li key={x} className="no">{x}</li>)}
              </ul>
              <u>{w.cta}</u>
            </a>
          ))}
        </div></div>
        <p className="note"><a className="txt" href="/membership/">See everything in the membership</a></p>
      </section>

      </div>

      <Faq items={FAQ} heading={["Before", "you come"]} />

      <section className="who">
        <div>
          <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          <div className="dx">
            <h2>We’d love <em>to meet you.</em></h2>
            <p>Dr. Gabi is a prosthodontist and has been in practice here since 2012. Bring your questions.</p>
            <div className="acts">
              <a className="pill" href="/book/">Book your first visit</a>
              <a className="txt" href="tel:+13108268260">Call (310) 826-8260</a>
            </div>
          </div>
        </div>
      </section>
    </LandingShell>
  )
}
