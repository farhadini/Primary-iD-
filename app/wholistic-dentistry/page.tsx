import { Faq, LandingShell } from "@/components/landing/landing-page"
import { RequestForm } from "@/components/landing/request-form"
import { GoogleProof } from "@/components/google-rating"
import { BreadcrumbSchema, FAQPageSchema, ServiceSchema } from "@/components/schema"
import { Clip, Film } from "@/components/new-patient/visit"
import { Ways } from "@/components/new-patient/ways"
import { PAGES } from "@/lib/landing/pages"
import "@/components/new-patient/new-patient.css"

// The integrative dentistry page. People searching for a holistic dentist land here.
// It is built from the first visit page's parts: the film, the head, three ways to come in.
// The title and address for search engines are in layout.tsx, kept from the old page.

const p = PAGES["wholistic-dentistry"]
const URL = "https://myprimaryid.com/wholistic-dentistry/"

const LOOK = [
  { t: "Teeth and gums", p: "Measured, and shown to you on screen." },
  { t: "Bite and jaw", p: "How your teeth meet, and signs of grinding." },
  { t: "Breathing and sleep", p: "We ask how you sleep, and look at your airway." },
]

export default function Page() {
  return (
    <LandingShell>
      <ServiceSchema serviceType={p.name} description={p.description} url={URL} />
      <FAQPageSchema questions={p.faq.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: p.name, url: URL }]} />

      <div className="np">
        <section className="top">
          <div>
            <div>
              <p className="eb">{p.eyebrow}</p>
              <h1>A dentist who looks at <em>the whole you.</em></h1>
              <p className="lead">Your mouth is part of your body. We look at both.</p>
              <div className="acts">
                <a className="pill" href="/book/">Book your first visit</a>
                <a className="txt" href="/new-patient/">See your first visit</a>
              </div>
              <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>
            </div>
            <div className="pic"><Film /></div>
          </div>
        </section>

        <section className="sec two dif">
          <div className="hed"><Clip src="/images/visit/person.mp4" poster="/images/visit/person-poster.webp" /></div>
          <div>
            <h2>We look at <em>more than teeth</em></h2>
            <ul className="list">{LOOK.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
            <div className="acts"><a className="txt" href="/five-dimensions/">See the Primary iD</a></div>
          </div>
        </section>

        <Ways />
      </div>

      <section className="who">
        <div>
          <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          <div className="dx">
            <h2>We’d love <em>to meet you.</em></h2>
            <p>Dr. Gabi is a prosthodontist and has been in practice here since 2012. Bring your questions.</p>
            <div className="acts"><a className="txt" href="/about/">Meet Dr. Gabi</a></div>
          </div>
        </div>
      </section>

      <Faq items={p.faq} />

      <section className="sec ask" id="ask">
        <div className="hd">
          <h2>{p.ask.h[0]} <em>{p.ask.h[1]}</em></h2>
          <p>{p.ask.p}</p>
          <div className="acts"><a className="txt" href="/book/">Or pick a time yourself</a></div>
        </div>
        <RequestForm page={p.slug} pathway={p.pathway} {...p.ask.form} />
      </section>
    </LandingShell>
  )
}
