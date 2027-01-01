import { Faq, LandingShell, Member } from "@/components/landing/landing-page"
import { GoogleProof } from "@/components/google-rating"
import { BreadcrumbSchema, FAQPageSchema, ServiceSchema } from "@/components/schema"
import MobileStickyCTA from "@/components/mobile-sticky-cta"
import { Clip, Run, Who, type RunStep } from "@/components/new-patient/visit"
import { VirtualConsult } from "@/components/virtual-consult"
import { AlignerFilm } from "@/components/aligner-page/aligner-film"
import { FILMS, PHONE } from "@/lib/aligner-page"
import "@/components/new-patient/new-patient.css"
import "@/components/aligner-page/aligner.css"

// The clear aligner page. Ads land here: SiteNav hides the menu for an ad click by itself.
// Search ad groups point at #smile, #life, #finish and #years. Keep those anchors.
// One ask on the whole page: the start of the Primary iD at #ask (three questions, then name, email and mobile; P1-04, P1-06), then a call.
//
// Not shown until signed off (lib/aligner-page.ts): the fee, OrthoFX's wear-time wording, Dr. Gabi's credentials line, the 3D preview.
// The films (cleared by Farhad, 21 Oct 2026) each sit with the question they answer: journey under the opening,
// Behind the camera at #smile, Twice at #life, Fourteen at #years. The journey film here is a cut without
// OrthoFX's 12-hour line, whose written wording is still open.
// Dr. Gabi is a prosthodontist, never an orthodontist.

const URL = "https://myprimaryid.com/clear-aligners/"
const ASK = "See if aligners fit you"

const NOTICE = [
  { t: "Teeth that overlap", p: "Lined up, they catch the light evenly." },
  { t: "Spaces between teeth", p: "They can close without changing the teeth themselves." },
  { t: "Teeth that moved after braces", p: "It’s common. This time we keep checking." },
]

const LIFE = [
  { t: "Out when you eat", p: "And for any drink but water. Brush, then back in." },
  { t: "In for the rest", p: "Work, calls, the gym, sleep. They’re clear." },
  { t: "Hours you can keep", p: "Set with you, around your real day." },
]

const ORDER = [
  { img: "/home/c-straight.webp", t: "1. Straighten", p: "Aligners move your teeth to where your plan puts them." },
  { img: "/home/c-white.webp", t: "2. Brighten", p: "Whitening once they’re straight, so the color comes out even." },
  { img: "/home/c-makeover.webp", t: "3. Then decide", p: "Bonding or veneers only where they still add something. You may not want any." },
]

const GABI = [
  { t: "He plans the finished smile", p: "Where each tooth sits, its color, and how it meets the work you already have." },
  { t: "He sees it through", p: "The same doctor from your first scan to your last aligner." },
  { t: "He says no when it’s wrong for you", p: "If braces would serve you better, he tells you and refers you." },
]

const V = "/videos/new-patient/"
const STEPS: RunStep[] = [
  {
    key: "tell", short: "Today", title: "Tell us what bothers you",
    line: "Three quick questions start your Primary iD. Then a call to talk it through.",
    media: (
      <div className="scr"><div className="phn" aria-hidden="true">
        <small>Question 1 of 3</small>
        <b>What would you change?</b>
        <span className="on">A straighter smile</span><span>Teeth that moved back</span><span>A bite concern</span><span>Not sure yet</span>
      </div></div>
    ),
    more: <Who name="Cesar" photo="/team/cesar.webp" does="calls you" />,
  },
  {
    key: "scan", short: "First visit", title: "See your own teeth in 3D",
    line: "A 3D scan, x‑rays, and a check of your gums and bite. Healthy gums come first, because teeth move through bone.",
    media: <Clip src={`${V}scan.mp4`} poster={`${V}scan.webp`} label="A 3D scan showing teeth, roots and jaw" />,
    more: <Who name="Dr. Gabi" photo="/team/gabi.webp" does="examines you and explains" />,
  },
  {
    key: "plan", short: "Your plan", title: "Know it all before you start",
    line: "Which aligner, how many hours a day, about how long, and your full fee in writing. Nothing starts until you say so.",
    media: (
      <div className="scr"><div className="pln">
        <small>What your plan tells you</small>
        <dl>
          <div><dt>Your aligner</dt><dd>Matched to your teeth</dd></div>
          <div><dt>Your hours</dt><dd>Ones you can keep</dd></div>
          <div><dt>Your time and fee</dt><dd>In writing</dd></div>
        </dl>
      </div></div>
    ),
    more: <Who name="Mila" photo="/team/mila.webp" does="goes through the plan and costs" />,
  },
  {
    key: "wear", short: "Your aligners", title: "Watch your smile line up",
    line: "We check on you every six to eight weeks, and in between. If a tooth needs more, we refine it.",
    media: <Clip src="/videos/aligners/line-up.mp4" poster="/videos/aligners/line-up.webp" label="An illustration of crooked teeth moving into line" />,
  },
  {
    key: "keep", short: "Your finish", title: "Keep the smile you worked for",
    line: "A final scan and your first retainers. Whitening too, if you’d like it.",
    media: <div className="scr obj"><img src="/home/c-makeover.webp" alt="A row of straight, even teeth" loading="lazy" /></div>,
  },
]

const YEARS = [
  { t: "Retainers, planned in", p: "Your first ones come with your finish. Most people wear them at night." },
  { t: "Your scan, compared", p: "At your visits we compare a new scan with the day you finished." },
  { t: "Caught while it’s small", p: "The first year of checks is part of your treatment." },
]

const VERSUS = [
  { part: "Your doctor", us: "A prosthodontist plans it", them: "A dentist or an orthodontist" },
  { part: "Before teeth move", us: "Gums, bite and decay, checked first", them: "Ask what they check" },
  { part: "Your aligner", us: "Matched to your case: AirFlex™ by OrthoFX, or another", them: "Often the one brand they carry" },
  { part: "Your fee", us: "One fee, first retainers included", them: "Ask if retainers cost extra" },
  { part: "After you finish", us: "A scan compared at your visits", them: "Ask who keeps checking" },
]

const COST = [
  { t: "Included", p: "Your plan, every aligner, your check-ins, your first retainers and a year of checks", v: "One fee" },
  { t: "With insurance", p: "Some plans cover part of it", v: "We check for you" },
  { t: "FSA or HSA", p: "You get an itemized receipt. Your plan decides", v: "Often, yes" },
]

const FAQ = [
  { q: "Will people see them?", a: "They’re clear and hard to spot in conversation. Small attachments on some teeth can show up close." },
  { q: "Am I a candidate?", a: "Most adults are, at any age, when the gums and bone around their teeth are healthy. Dr. Gabi decides after a scan and an exam. Some bites do better with braces, and he’ll tell you if yours is one." },
  { q: "How many hours a day will I wear them?", a: "Dr. Gabi sets your hours, case by case, around a day you can keep. In one study, adults told to wear aligners 22 hours a day wore them about 14 to 17, so we’d rather plan for real life. With AirFlex, the last few aligners are worn through the day as well." },
  { q: "How long does it take?", a: "It depends on how far your teeth need to move. Your plan gives you an estimate before you start. Refinements can add months." },
  { q: "Will I talk differently?", a: "Some people notice a slight lisp for the first few days. It usually settles as you get used to them." },
  { q: "My teeth moved after braces. Can you fix that?", a: "Often, yes. It’s common, and it’s why we plan your retainers from the start." },
  { q: "Do I have to wear a retainer forever?", a: "Teeth move for life, so the long-term plan includes retainers, usually at night. We check them at your visits." },
  { q: "Is Dr. Gabi an orthodontist?", a: "No. He’s a prosthodontist, a dentist with extra years of training in restoring and replacing teeth. He plans aligners as part of the whole smile. Complex bites go to an orthodontist." },
  { q: "Do aligners help snoring or sleep apnea?", a: "No. If you snore or have signs of sleep apnea, we screen you and refer you to a sleep physician." },
]

export default function ClearAlignersPage() {
  return (
    <LandingShell>
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "Clear aligners", url: URL }]} />
      <ServiceSchema serviceType="Clear aligners" description="Clear aligner treatment planned by Dr. Tzur Gabi, a prosthodontist, with retention checked at your visits." url={URL} />
      <FAQPageSchema questions={FAQ.map((f) => ({ question: f.q, answer: f.a }))} />

      <div className="np aln">
        <section className="top" id="top">
          <div>
            <div>
              <p className="eb">Clear aligners in Brentwood</p>
              <h1>A smile you’ll <em>want to show.</em></h1>
              <p className="lead">Straighter teeth, planned by a prosthodontist who designs the whole smile.</p>
              <div className="acts">
                <a className="pill" href="#ask">{ASK}</a>
                <a className="txt" href={PHONE.href}>Call {PHONE.display}</a>
              </div>
              <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>
            </div>
            <div className="pic"><img className="ph" src="/images/aligners/aligner-light.webp" alt="A clear aligner in soft light" fetchPriority="high" /></div>
          </div>
        </section>

        <section className="sec one" id="film">
          <div className="hd"><h2>The whole journey, <em>in a minute</em></h2></div>
          <AlignerFilm film={FILMS.journey} />
        </section>

        <section className="sec two" id="smile">
          <AlignerFilm film={FILMS.behindTheCamera} />
          <div>
            <h2>For everyone who <em>hides their smile</em></h2>
            <ul className="list">{NOTICE.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
          </div>
        </section>

        <section className="sec two" id="life">
          <AlignerFilm film={FILMS.twice} />
          <div>
            <h2>They fit <em>around your day</em></h2>
            <ul className="list">{LIFE.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
          </div>
        </section>

        <section className="sec" id="finish">
          <div className="hd"><h2>Straighten. Brighten. <em>Then decide.</em></h2><p>In this order, you often need less done.</p></div>
          <ul className="cards">{ORDER.map((o) => <li key={o.t}><img src={o.img} alt="" loading="lazy" /><h3>{o.t}</h3><p>{o.p}</p></li>)}</ul>
        </section>

        <section className="who" id="dr-gabi">
          <div>
            <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
            <div className="dx">
              <h2>Planned by <em>a prosthodontist</em></h2>
              <p>Dr. Gabi trained for years beyond dental school to rebuild whole smiles. That’s who plans yours.</p>
              <ul className="list">{GABI.map((d) => <li key={d.t}><h3>{d.t}</h3><p>{d.p}</p></li>)}</ul>
              <blockquote>“I really enjoyed how personable Dr. Gabi is. He genuinely listens and is never rushed.”<cite>Sarah H., Google review</cite></blockquote>
              <p><a className="txt" href="/about/">Meet Dr. Gabi</a></p>
            </div>
          </div>
        </section>

        <section className="sec vst" id="how">
          <div className="hd"><h2>From today <em>to your new smile</em></h2></div>
          <Run steps={STEPS} label="The five steps" />
        </section>

        <section className="sec two" id="years">
          <AlignerFilm film={FILMS.fourteen} />
          <div>
            <h2>Teeth move for life. <em>So we keep looking.</em></h2>
            <ul className="list">{YEARS.map((y) => <li key={y.t}><h3>{y.t}</h3><p>{y.p}</p></li>)}</ul>
          </div>
        </section>

        <section className="sec" id="compare">
          <div className="hd"><h2>One plan. <em>The whole smile.</em></h2></div>
          <table className="vs" role="table">
            <thead role="rowgroup">
              <tr role="row"><td role="cell"><span className="sr-only">Part of your care</span></td><th scope="col" role="columnheader">At Primary</th><th scope="col" role="columnheader">At another office</th></tr>
            </thead>
            <tbody role="rowgroup">
              {VERSUS.map((v) => <tr key={v.part} role="row"><th scope="row" role="rowheader">{v.part}</th><td role="cell">{v.us}</td><td role="cell">{v.them}</td></tr>)}
            </tbody>
          </table>
          <p className="note">Other offices vary, and many do this well, so ask.</p>
        </section>

        <section className="sec cost" id="cost">
          <div className="hd"><h2>Your full fee, <em>before you start</em></h2><p>It depends on how far your teeth need to move. You get it in writing after your scan, and nothing starts until you say yes.</p></div>
          <dl className="rows">{COST.map((r) => <div key={r.t}><dt>{r.t}<small>{r.p}</small></dt><dd>{r.v}</dd></div>)}</dl>
        </section>
      </div>

      <Member id="membership" m={{
        h: ["Members pay", "10% less for aligners."],
        p: "One yearly price covers your cleanings, exams and whitening. It isn’t insurance.",
        mine: "",
        alone: "You can become a member later.",
        extra: ["Your aligners", "10% off"],
      }} />

      <Faq items={FAQ} heading={["What people", "ask first"]} />

      <section className="sec ask" id="ask">
        <div className="hd">
          <h2>Start your <em>Primary iD.</em></h2>
          <p>Three questions, then your email. Cesar from our team calls to talk it through. It’s complimentary.</p>
          <div className="acts">
            <a className="txt" href={PHONE.href}>Or call {PHONE.display}</a>
            <a className="txt" href="/book/">Or book a first visit</a>
          </div>
        </div>
        <VirtualConsult track="aligners" />
      </section>

      <p className="sec note fin">Aligners aren’t right for every case. Dr. Gabi decides with you after an exam. Membership is not insurance. AirFlex is a trademark of OrthoFX.</p>
      <MobileStickyCTA bookHref="#ask" bookLabel={ASK} hideOver="#ask" />
    </LandingShell>
  )
}
