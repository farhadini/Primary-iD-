import { CHAPTERS } from "@/components/five-dimensions/chapters"
import { FirstLook } from "@/components/five-dimensions/first-look"
import { LandingShell } from "@/components/landing/landing-page"
import { BreadcrumbSchema, FAQPageSchema } from "@/components/schema"
import "@/components/five-dimensions/primary-id.css"

// ─────────────────────────────────────────────────────────────────────────
// /five-dimensions/ : what the Primary iD is, for someone who has never heard
// of it. One idea a screen: what it is, try five questions, what you get back,
// the five parts, how Dr. Gabi uses it, what it isn't, ways to come in.
//
// Rails: "Family history", never "Genetics"; the score is directional, not a
// diagnosis and not biological age; no claim that care treats sleep apnea,
// lowers inflammation or lengthens life; every one of the forty questions and
// its source stays readable on this page, folded.
// ─────────────────────────────────────────────────────────────────────────

const PLAIN: Record<string, string> = {
  oral: "Teeth, gums and saliva. Bleeding and dryness often show before anything hurts.",
  sleep: "How well you breathe at night. Some of the signs show up in your mouth first.",
  nutrition: "What you eat and drink reaches your teeth and gums before anything else.",
  family: "What runs in your family, so we know what to watch for early.",
  longevity: "The everyday habits that shape your next twenty years.",
}

const total = Math.round(CHAPTERS.reduce((a, c) => a + c.score, 0) / CHAPTERS.length)
const lowest = CHAPTERS.reduce((a, c) => (c.score < a.score ? c : a))

const FAQ = [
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

      <section className="top">
        <div>
          <div>
            <p className="eb">The Primary iD</p>
            <h1>Five parts of your health, <em>in one picture.</em></h1>
            <p className="lead">Answer a few questions at home. You see where to start, and Dr. Gabi knows you before you walk in.</p>
            <div className="acts">
              <a className="pill" href="/primary-id/">Build my Primary iD</a>
              <a className="txt" href="#try">Try five questions first</a>
            </div>
            <p className="note">Request your visit, then answer 40 questions. About eight minutes. We ask for your name and number before you see your score.</p>
          </div>
          <div className="pic"><img className="ph" src="/home/body-b.webp" alt="A woman in profile with her mouth, heart, lungs and gut lightly drawn over her" style={{ objectPosition: "50% 12%", mixBlendMode: "multiply" }} fetchPriority="high" /></div>
        </div>
      </section>

      <section className="sec sort" id="try">
        <div className="hd"><h2>A first look, <em>in five taps.</em></h2><p>One question from each part. No name, no number, and nothing is saved.</p></div>
        <FirstLook />
      </section>

      <section className="sec cost">
        <div className="hd">
          <h2>What you <em>get back</em></h2>
          <p>A score out of 100 for each part, and the one to work on first. This is a made-up example. Here the lowest is {lowest.name.toLowerCase()}, so that’s where the visit would begin.</p>
        </div>
        <figure className="idc" aria-label={`A sample Primary iD: ${total} out of 100`}>
          <figcaption><b>Sample Primary iD</b><span>{total}<small> / 100</small></span></figcaption>
          <ul>
            {CHAPTERS.map((c) => (
              <li key={c.slug} className={c === lowest ? "low" : undefined}>
                <b>{c.name}</b><span>{c.score}</span>
                <i><i style={{ width: `${c.score}%`, background: c.color }} /></i>
                {c === lowest ? <em>Start here</em> : null}
              </li>
            ))}
          </ul>
        </figure>
        <div className="acts"><a className="pill" href="/primary-id/">Build mine</a></div>
      </section>

      <section className="sec">
        <div className="hd"><h2>The <em>five parts</em></h2><p>Eight questions in each. Open one to read them all, and why we ask.</p></div>
        <ul className="cards five">
          {CHAPTERS.map((c) => (
            <li key={c.slug} id={c.slug}>
              <h3><i style={{ background: c.color }} />{c.name}</h3>
              <p>{PLAIN[c.slug]}</p>
              <a className="txt" href={c.href}>Start here</a>
            </li>
          ))}
        </ul>
        <div className="qs">
          {CHAPTERS.map((c) => (
            <details key={c.slug} name="questions">
              <summary>{c.name}: the eight questions</summary>
              <ol>{c.qs.map((q) => <li key={q.q}><b>{q.q}</b><span>{q.why}</span></li>)}</ol>
              <p className="srcs">Adapted from: {c.sources}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="who">
        <div>
          <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          <div className="dx">
            <h2>Dr. Gabi reads it <em>before you arrive.</em></h2>
            <p>So the visit begins with your answers. If your gums bleed, that’s measured first. If you’re tired all day, your airway gets a closer look. Then you go through it together.</p>
            <blockquote>“He genuinely listens and is never rushed.”<cite>Sarah H., on Google</cite></blockquote>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="hd"><h2>What it is, <em>and what it isn’t</em></h2></div>
        <div className="faq" style={{ marginTop: 22 }}>
          {FAQ.map((f) => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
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
