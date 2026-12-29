import { Faq, LandingShell } from "@/components/landing/landing-page"
import { GoogleProof } from "@/components/google-rating"
import { BreadcrumbSchema, FAQPageSchema } from "@/components/schema"
import { landingMetadata } from "@/lib/landing/metadata"

// Your first visit: what happens, three ways to come in and what each costs.
// The three visits, their length and price were set on 15 Dec 2026.

export const metadata = landingMetadata({
  slug: "new-patient",
  title: "New Patients: Your First Visit in Brentwood",
  description:
    "Your first visit with Dr. Tzur Gabi in Brentwood, Los Angeles: what happens, how long it takes and what it costs with PPO insurance, as a member or for $99.",
})

const WAYS = [
  { way: "insurance", t: "With your insurance", v: "Billed to your PPO plan", p: "About an hour: a complete exam, gum measurements, x-rays and a 3D scan." },
  { way: "member", t: "As a member", v: "$499 a year", p: "No insurance needed. Your first visit is included: a complete exam, x-rays and a 3D scan. So are your cleanings, exams and whitening for the year." },
  { way: "express", t: "Express Visit", v: "$99", p: "About 40 minutes: photos, a gum check and a focused exam, with x-rays if you need them. No 3D scan or full treatment plan." },
]

const STEPS = [
  { t: "Before you come", p: "Book a time, then answer a few questions at home. That’s your Primary iD, and we read it first." },
  { t: "We look", p: "Teeth, gums, bite, airway and an oral cancer check. You see everything on screen as we go." },
  { t: "We explain", p: "What’s healthy, what to watch, and what to fix first. In plain words, with time for questions." },
  { t: "You leave with a plan", p: "The steps in order and the fee for each, in writing. Nothing starts until you say so." },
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

      <section className="top">
        <div>
          <div>
            <p className="eb">New patients in Brentwood</p>
            <h1>Your first visit <em>starts with you.</em></h1>
            <p className="lead">We’ll have read your answers before you walk in, so there’s no clipboard and no starting from zero.</p>
            <div className="acts">
              <a className="pill" href="/book/">Book your first visit</a>
              <a className="txt" href="#cost">What it costs</a>
            </div>
            <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>
          </div>
          <div className="pic">
            <img className="ph" src="/images/stories/first-visit.jpg" alt="Edited photo: Dr. Gabi and a patient smiling over a tablet" style={{ objectPosition: "50% 28%" }} fetchPriority="high" />
            {/* California (B&P 651): an altered image, or one of a model, has to say so in readable type. */}
            <span className="mdl">Edited photo</span>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="hd"><h2>What happens <em>when you come in</em></h2></div>
        <ul className="steps">{STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.p}</p></li>)}</ul>
      </section>

      <section className="sec" id="cost">
        <div className="hd"><h2>Three ways <em>to come in</em></h2><p>Pick the one that fits. You can become a member later.</p></div>
        <div className="ways">
          {WAYS.map((w) => (
            <a key={w.way} className="way" href={`/book/?way=${w.way}`}>
              <b>{w.t}</b>
              <strong className="pr">{w.v}</strong>
              <span>{w.p}</span>
              <u>{w.way === "express" ? "Book an Express Visit" : w.way === "member" ? "Join and book" : "Book with insurance"}</u>
            </a>
          ))}
        </div>
        <p className="note"><a href="/membership/">See everything in the membership</a></p>
      </section>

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
