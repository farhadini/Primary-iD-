import { CHAPTERS } from "@/components/five-dimensions/chapters"
import { FirstLook } from "@/components/five-dimensions/first-look"
import { Record } from "@/components/five-dimensions/record"
import { SampleId } from "@/components/five-dimensions/sample-id"
import { LandingShell } from "@/components/landing/landing-page"
import { BreadcrumbSchema, FAQPageSchema } from "@/components/schema"
import "@/components/five-dimensions/primary-id.css"

// ─────────────────────────────────────────────────────────────────────────
// /five-dimensions/ : the Primary iD. The five-color picture from the earlier
// page is back as the opening (SampleId, with the one glow on the page), then
// the vision: x-ray, 3D scan and plan inside the same record (Record), then
// what patients get today and what comes next, five questions to try, Dr. Gabi.
//
// Rails: the record is a sample of what we are building, and says so. Move a
// line from NEXT to TODAY only when patients can really open it. "Family
// history", never "Genetics"; the score is directional, not a diagnosis and
// not biological age; no claim that care treats sleep apnea, lowers
// inflammation or lengthens life; the forty questions and their sources stay
// readable here, folded.
// ─────────────────────────────────────────────────────────────────────────

const TODAY = [
  "Your score in five parts, online, with the one to start on.",
  "Your photos, x‑rays and any 3D scan on the screen in your room, explained by Dr. Gabi.",
  "Your plan and the fee for each step, in writing, to take home.",
]
const NEXT = [
  "All of it inside your Primary iD, to open on your phone whenever you like.",
  "Every finding in plain words, beside the picture it came from.",
  "Ask a question or book a step, right from your plan.",
]

const FAQ = [
  { q: "Can I see my x‑rays and scans in it now?", a: "Not yet. Today your Primary iD holds your answers and your score. You see your x‑rays and scans on screen at your visit, and we’re building the part that keeps them with you." },
  { q: "Is it a diagnosis?", a: "No. It’s a starting point built from your own answers. Dr. Gabi checks it with you at your visit." },
  { q: "Is it my biological age?", a: "No. It doesn’t give you an age. It shows which part of your health has the most room to improve." },
  { q: "How long does it take?", a: "There are forty questions with quick taps, about eight minutes for most people. You can stop and come back." },
  { q: "Who sees my answers?", a: "You and your care team at Primary. We use them to prepare for your visit. Our privacy policy has the details." },
  { q: "Do I have to do it before I book?", a: "No. You can book first and do it at home before you come in." },
  { q: "Does it cost anything?", a: "No. Members have it scored again every year, so they can see what changed." },
]

export default function PrimaryIdExplainedPage() {
  return (
    <LandingShell>
      <FAQPageSchema questions={FAQ.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "The Primary iD", url: "https://myprimaryid.com/five-dimensions/" }]} />

      <section className="top idt">
        <div>
          <div className="wd">
            <p className="eb">The Primary iD</p>
            <h1>See your whole health <em>in one picture.</em></h1>
            <p className="lead">Answer a few questions about your mouth, sleep, food, family and habits. You see where to start, and your visit begins there.</p>
            <div className="acts">
              <a className="pill" href="/primary-id/">Build my Primary iD</a>
              <a className="txt" href="#try">Try five questions first</a>
            </div>
            <p className="note">Forty quick questions, about eight minutes. We ask for your name and number before you see your score.</p>
          </div>
          <div className="glw"><SampleId /></div>
        </div>
      </section>

      <section className="sec vis" id="record">
        <div className="hd">
          <p className="eb">What we’re building</p>
          <h2>Your whole record, <em>in your hands.</em></h2>
          <p>Most people never see their own x‑rays again after the visit. We want yours to live in your Primary iD, in words you understand, with what to do about each one. Here’s a sample.</p>
        </div>
        <Record />
        <div className="half">
          <div><h3>What you get today</h3><ul className="list">{TODAY.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div><h3>What comes next</h3><ul className="list">{NEXT.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <section className="sec sort" id="try">
        <div className="hd"><h2>Start yours, <em>in five taps.</em></h2><p>One question from each part. No name, no number, and nothing is saved.</p></div>
        <FirstLook />
      </section>

      <section className="who">
        <div>
          <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          <div className="dx">
            <h2>Your visit starts <em>with your answers.</em></h2>
            <p>If your gums bleed, that’s measured first. If you’re tired all day, your airway gets a closer look. Then Dr. Gabi goes through it with you.</p>
            <blockquote>“He genuinely listens and is never rushed.”<cite>Sarah H., on Google</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="sec qs">
        <div className="hd"><h2>What it is, <em>and what it isn’t</em></h2></div>
        <div className="faq">
          {FAQ.map((f) => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
          <details className="forty" name="faq">
            <summary>What are the forty questions?</summary>
            <div className="eight">
              {CHAPTERS.map((c) => (
                <details key={c.slug} id={c.slug} name="questions">
                  <summary><span><i style={{ background: c.color }} />{c.name}</span></summary>
                  <ol>{c.qs.map((q) => <li key={q.q}><b>{q.q}</b><span>{q.why}</span></li>)}</ol>
                  <p className="srcs">Adapted from: {c.sources}</p>
                </details>
              ))}
            </div>
          </details>
        </div>
      </section>

      <section className="sec">
        <div className="hd"><h2>Then <em>come and see us</em></h2></div>
        <div className="ways">
          <a className="way" href="/primary-id/"><b>Start with the questions</b><span>About eight minutes, at home.</span><u>Build my Primary iD</u></a>
          <a className="way" href="/new-patient/"><b>Book your first visit</b><span>With PPO insurance, as a member, or for $99.</span><u>See your first visit</u></a>
          <a className="way" href="/membership/"><b>Keep it up to date</b><span>Members are scored again every year, for $499 a year.</span><u>See the membership</u></a>
        </div>
      </section>
    </LandingShell>
  )
}
