import Link from "next/link"
import { SiteHeader, SiteFooter } from "@/components/site-shell"
import { getGoogleRating } from "@/lib/google-rating"
import { CALLER, ROLE } from "@/lib/call-request"
import { ServiceSchema, FAQPageSchema, BreadcrumbSchema, VideoObjectSchema } from "@/components/schema"
import { StoryReel } from "@/components/story-reel"
import { YouTubeFacade } from "@/components/youtube-facade"
import MobileStickyCTA from "@/components/mobile-sticky-cta"
import { ImplantIllustrationStyles, TeethMaterial, VideoCover } from "@/components/implant-illustrations"
import { ImplantFilms } from "@/components/implant-films"
import { ConsultStart } from "@/components/consult-start"
import { VirtualConsult } from "@/components/virtual-consult"
import { SectionNav } from "@/components/section-nav"
import { LenderPaths } from "@/components/lender-paths"
import { HelpWithCost } from "@/components/help-with-cost"
import { ThingsWeMiss } from "@/components/things-we-miss"
import {
  CHECKS, COST_FACTORS, DOCTOR_FACTS, EXPLAINER_VIDEO, FAQ_ITEMS, GOOGLE, HERO, JOURNEY, MEET_DOCTOR_VIDEO, MISS_FRAMES,
  PATIENT_STORIES, PHONE_DISPLAY, PHONE_HREF, POST_OP_VIDEO, QUESTIONS, REVIEWS, TEETH_MATERIALS, WHY_IMPLANTS,
} from "@/components/implant-page"
import { HeroStory } from "./hero-story"
import { Swipe } from "./swipe"
import "./full-arch.css"

// ─────────────────────────────────────────────────────────────────────────
// /dental-implant/ : the full-arch page, laid out to get a visitor to ask for
// the complimentary virtual consult. Built 26 Dec 2026 from Farhad's ask to
// audit the page for conversion. Spec P1-01 (L3, L4).
//
// What the layout is doing:
// - The first screen shows a patient, before and after, and asks the first of
//   the three consult questions. It used to be more than halfway down the page.
// - Then the order people decide in: proof, how it works, what it gives back,
//   who does it, what it costs, the ask, and only then the detail.
// - On a phone, lists of cards swipe instead of stacking.
//
// The words, videos and answers come from the lists in implant-page.tsx, which
// the zirconia page shares. The rules at the top of that file (no treatment
// prices, no guarantees, statistics cited once) apply here too.
// ─────────────────────────────────────────────────────────────────────────

const CONSULT = "#virtual-consult"
// His own words, "I used to cover my mouth when I was laughing", are the second line of the hero.
const jordan = PATIENT_STORIES.find(s => s.first === "Jordan")!

// Order matches the page.
const NAV_ITEMS = [
  { id: "patient-stories", label: "Stories" },
  { id: "options", label: "How it works" },
  { id: "why-implants", label: "Why implants" },
  { id: "dr-gabi", label: "Dr. Gabi" },
  { id: "paying-for-it", label: "Cost" },
  { id: "virtual-consult", label: "Get started" },
  { id: "what-happens", label: "What happens" },
  { id: "candidate", label: "Am I a candidate?" },
  { id: "compare", label: "Compare" },
  { id: "faq", label: "Questions" },
]

// The four answers people look for first. Each restates a line further down.
const PROMISES = [
  { head: "One doctor", body: "Dr. Gabi, a prosthodontist, plans it and does the surgery." },
  { head: "Your full price in writing", body: "You have it before you agree to anything." },
  { head: "IV sedation", body: "For every surgery, so most people remember very little." },
]

const FINANCING = [
  "One form, a few minutes, from your phone.",
  "Seeing your options does not affect your credit score.",
  "You see every offer side by side and pick the one that fits. Or none of them.",
  "If no lender says yes, we go through the other ways to pay with you.",
]

function Stars({ size = 16 }: { size?: number }) {
  return (
    <span className="fa-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 20 20"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z" fill="#D4B584" /></svg>
      ))}
    </span>
  )
}

function Cta({ children = "Book a complimentary virtual consult", track }: { children?: React.ReactNode; track?: "financing" }) {
  return <a href={CONSULT} data-consult-track={track ?? "consult"} className="fa-btn">{children}</a>
}

export async function FullArchPage() {
  const google = await getGoogleRating()
  const H = HERO["full-arch"]
  const review = REVIEWS.find(r => /implant/i.test(r.quote))!

  return (
    <div className="fa">
      <SiteHeader />
      <ServiceSchema
        serviceType="Dental Implants & Full Arch Restoration"
        description="Single-tooth implants, implant bridges, implant-supported dentures, and fixed full-arch (All-on-4/6) cases. Zirconia and titanium options, 3D-guided placement, biocompatible materials. Dr. Tzur Gabi, prosthodontist."
        url={H.url}
      />
      <FAQPageSchema questions={FAQ_ITEMS.map(f => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: H.crumb, url: H.url }]} />
      {PATIENT_STORIES.map(v => (
        <VideoObjectSchema
          key={v.id}
          youtubeId={v.id}
          name={`${v.name}, full-arch patient story`}
          description={`${v.name} talks about full-arch dental implant treatment with Dr. Tzur Gabi at Primary Integrative Dentistry in Los Angeles.`}
          uploadDate={v.uploaded}
          duration={v.iso}
        />
      ))}
      <VideoObjectSchema
        youtubeId={EXPLAINER_VIDEO.id}
        name="What is All-on-4 and what to expect"
        description="A short walkthrough of fixed full-arch (All-on-4) dental implants and same-day teeth at Primary Integrative Dentistry in Los Angeles."
        uploadDate={EXPLAINER_VIDEO.uploaded}
        duration={EXPLAINER_VIDEO.iso}
      />
      <VideoObjectSchema
        youtubeId={POST_OP_VIDEO.id}
        name="Full-arch (All-on-X) post-op care guide"
        description="What to do in the days after full-arch dental implant surgery, from Primary Integrative Dentistry in Los Angeles."
        uploadDate={POST_OP_VIDEO.uploaded}
        duration={POST_OP_VIDEO.iso}
      />

      {/* FIRST SCREEN: the promise, a real patient, and the first question. */}
      <section className="fa-hero imp-hero">
        <div className="fa-in fa-hero-grid">
          <div className="fa-hero-text">
            <p className="fa-eb">Full-arch dental implants</p>
            <h1>{H.h1}<em>{H.h1em}</em></h1>
            <p className="fa-hero-lead">{H.lead1}</p>
            <p className="fa-hero-by">{H.lead2}</p>
            <a href={GOOGLE.url} target="_blank" rel="noopener" className="fa-rating">
              <Stars />
              <span><b>{google.rating} on Google</b> <u>{google.count} reviews</u></span>
            </a>
          </div>
          <HeroStory id={jordan.id} first={jordan.first} length={jordan.length} poster={jordan.poster} alt={jordan.alt}>
            {jordan.name}, an actual patient. {jordan.treatment}. The tablet shows his smile before treatment. Results may not occur for all patients.
          </HeroStory>
        </div>
        <div className="fa-in fa-ask" id="start">
          <div className="fa-ask-head">
            <h2>Start your complimentary virtual consult</h2>
            <p>Three quick questions. Then {CALLER}, your {ROLE}, calls you to set up a 15-minute video call. Rather talk now? <a href={PHONE_HREF}>{PHONE_DISPLAY}</a></p>
          </div>
          <div data-consult><VirtualConsult place="band" cta="first-screen" /></div>
          <ul className="fa-promises">
            {PROMISES.map(p => <li key={p.head}><b>{p.head}</b><span>{p.body}</span></li>)}
          </ul>
        </div>
      </section>

      <SectionNav items={NAV_ITEMS} ctaHref={CONSULT} ctaLabel="Complimentary consult" />

      {/* PROOF */}
      <section id="patient-stories" className="fa-sec fa-white">
        <div className="fa-in fa-head">
          <p className="fa-eb">Patient stories</p>
          <h2>Meet Peter, Dorothy <em>and Jordan.</em></h2>
          <p className="fa-lead">Each of them had full-arch implants with Dr. Gabi. Each tells the story in about a minute.</p>
        </div>
        <StoryReel stories={PATIENT_STORIES} />
        <div className="fa-in">
          <p className="fa-fine">
            Actual patients of Primary Integrative Dentistry, photographed after fixed full-arch implant treatment. The tablet each one holds shows the same patient before treatment. Results may not occur for all patients.
          </p>
          <figure className="fa-review">
            <div>
              <Stars size={18} />
              <b>{google.rating} from {google.count} Google reviews</b>
              <a href={GOOGLE.url} target="_blank" rel="noopener">Read them all on Google</a>
            </div>
            <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
            <figcaption>{review.name}. Google review, shown as written. Results may not occur for all patients.</figcaption>
          </figure>
        </div>
      </section>

      {/* HOW IT WORKS: the films, on a dark stage so they are the brightest thing on the page. */}
      <section id="options" className="fa-sec fa-navy">
        <div className="fa-in">
          <ImplantIllustrationStyles />
          <div className="fa-head">
            <p className="fa-eb">How it works</p>
            <h2>See how each <em>implant treatment works.</em></h2>
            <p className="fa-lead">Which one fits depends on how many teeth are missing and how you want to live with them. Dr. Gabi will tell you which he recommends for you, and why.</p>
          </div>
          <ImplantFilms />
          <div className="fa-next">
            <p>Not sure which one is yours? That is what the consult is for.</p>
            <Cta />
          </div>
        </div>
      </section>

      {/* WHAT IT GIVES BACK */}
      <section id="why-implants" className="fa-sec">
        <div className="fa-in">
          <div className="fa-two">
            <div className="fa-head">
              <p className="fa-eb">Why implants</p>
              <h2>What fixed teeth <em>give you back.</em></h2>
              <p className="fa-lead">A fixed full arch is a full set of teeth attached to four to six implants. They stay in. Here is what that means day to day.</p>
            </div>
            <div>
              <YouTubeFacade
                id={EXPLAINER_VIDEO.id}
                title={EXPLAINER_VIDEO.title}
                duration={EXPLAINER_VIDEO.length}
                label="Watch the explainer"
                cover={<VideoCover kicker="All-on-4, explained" scene="fixed" image="/videos/implants/all-on-4.webp" />}
              />
              <p className="fa-cap">What All-on-4 is, and what happens on the day of surgery.</p>
            </div>
          </div>
          <Swipe className="fa-why" label="What fixed teeth give you back">
            {WHY_IMPLANTS.map(w => <div key={w.head} className="fa-fact"><h3>{w.head}</h3><p>{w.body}</p></div>)}
          </Swipe>

          <div className="fa-mat">
            <div>
              <h3>What your new teeth can be made of</h3>
              <p>For a full set of teeth there are three common choices. Dr. Gabi will recommend one for your case.</p>
            </div>
            <Swipe className="fa-mats" label="What your new teeth can be made of">
              {TEETH_MATERIALS.map(m => <div key={m.kind}><TeethMaterial kind={m.kind} /><h4>{m.name}</h4><p>{m.body}</p></div>)}
            </Swipe>
          </div>
        </div>
      </section>

      {/* WHO DOES IT */}
      <section id="dr-gabi" className="fa-sec fa-sky">
        <div className="fa-in">
          <div className="fa-two fa-doc">
            <figure>
              <YouTubeFacade id={MEET_DOCTOR_VIDEO.id} title={MEET_DOCTOR_VIDEO.title} poster={MEET_DOCTOR_VIDEO.poster} />
              <figcaption className="fa-cap">Dr. Gabi with Dorothy, whose story is above. Press play to meet him.</figcaption>
            </figure>
            <div>
              <p className="fa-eb">Your doctor</p>
              <h2>Meet Dr.&nbsp;Gabi, <em>the prosthodontist who does your surgery.</em></h2>
              <p className="fa-lead">Replacing a full arch of teeth is surgery, a new bite and a new set of teeth, and all three have to work together for years. That is what a prosthodontist is trained to do.</p>
              <p className="fa-lead">People with harder cases come to him for the same reason: very little bone, diabetes, an autoimmune condition, bone-density medication, or implants that failed somewhere else. He will also tell you if implants are not the right call for you.</p>
            </div>
          </div>
          <Swipe className="fa-four" label="About Dr. Gabi">
            {DOCTOR_FACTS.map(f => <div key={f.head} className="fa-fact"><h3>{f.head}</h3><p>{f.body}</p></div>)}
          </Swipe>
          <figure className="fa-note">
            <blockquote>It is usually simpler than it looks, and you have more say in it than you may have been told. Come in and I&apos;ll show you where you stand.</blockquote>
            <figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/image.png" alt="" loading="lazy" />
              Dr. Tzur Gabi, prosthodontist and founder
            </figcaption>
          </figure>
        </div>
      </section>

      {/* COST. No treatment prices. */}
      <section id="paying-for-it" className="fa-sec">
        <div className="fa-in">
          <div className="fa-head">
            <p className="fa-eb">Cost</p>
            <h2>What will this cost me, <em>and can I afford it?</em></h2>
            <p className="fa-lead">You will have your full price in writing before you agree to anything. It depends on what Dr. Gabi finds when he examines you, so we can&rsquo;t put it on a web page. Here is what goes into it and how people pay for it, including after a lender has said no.</p>
          </div>

          <div className="fa-cost">
            <div className="fa-sheet">
              <div className="fa-sheet-top"><span>Your treatment plan</span><small>Tap a line</small></div>
              {COST_FACTORS.map((f, i) => (
                <details key={f.name} name="cost-line" open={i === 0}>
                  <summary><small>{i + 1}</small><span>{f.name}</span><i aria-hidden="true" /></summary>
                  <p>{f.why}</p>
                </details>
              ))}
              <div className="fa-sheet-end"><b>Your total</b><span>in writing, at your consultation</span></div>
            </div>

            <div id="financing" className="fa-fin">
              <p className="fa-eb">Monthly payments</p>
              <h3>Turned down before? One application goes to several lenders.</h3>
              <p>If one lender turned you down, that was one lender. A no from one of them is not a no from all of them.</p>
              <ul>{FINANCING.map(t => <li key={t}>{t}</li>)}</ul>
              <Cta track="financing">See my payment options</Cta>
              <p className="fa-fine">Financing comes from outside lenders and depends on their approval and terms. Lenders we work with include CareCredit, Cherry, Proceed, Alphaeon and Wisetack.</p>
            </div>
          </div>

          <details className="fa-more">
            <summary><span><b>See how one application reaches several lenders</b></span></summary>
            <div className="fa-lp"><LenderPaths /></div>
          </details>
          <details className="fa-more" id="more-help">
            <summary><span><b>The Primary Scholarship and the membership</b> Two more ways we help with cost</span></summary>
            <HelpWithCost consultHref={CONSULT} />
          </details>
          <p className="fa-ins"><b>Have dental insurance?</b> Most dental plans cover only a small part of implant treatment. We check your benefits and file the claim for you. Medical insurance sometimes helps too.</p>
        </div>
      </section>

      {/* THE ASK */}
      <section id="virtual-consult" className="fa-sec fa-navy">
        <div className="fa-in fa-two">
          <div>
            <p className="fa-eb">Get started</p>
            <h2>Start with a <em>complimentary virtual consult.</em></h2>
            <p className="fa-lead">It is a 15-minute video call with {CALLER}, your {ROLE}. Ask about your options, what the process involves, or how to pay for it. If cost is the main thing on your mind, start there.</p>
            <ol className="fa-steps">
              <li><b>Answer three questions</b> and leave your number.</li>
              <li><b>{CALLER} calls you</b> to set a time.</li>
              <li><b>You talk for 15 minutes,</b> then decide if you want to come in.</li>
            </ol>
            <p className="fa-small">It is not an exam, so it does not replace a visit with Dr. Gabi. We never ask for your Social Security number or your income here.</p>
            <p className="fa-small">Prefer the phone? Call us at <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p>
          </div>
          <ConsultStart />
        </div>
      </section>

      {/* WHAT HAPPENS */}
      <section id="what-happens" className="fa-sec fa-white">
        <div className="fa-in">
          <div className="fa-head">
            <p className="fa-eb">What to expect</p>
            <h2>From your first visit <em>to your final teeth.</em></h2>
            <p className="fa-lead">Some people have it done in fewer visits, including same-day teeth. Others need a few months between steps. Dr. Gabi will tell you which applies to you at your consultation.</p>
          </div>
          <Swipe className="fa-journey" label="What happens, step by step">
            {JOURNEY.map((s, i) => <div key={s.n} className="fa-stepcard"><b aria-hidden="true">{i + 1}</b><h3>{s.name}</h3><p>{s.body}</p></div>)}
          </Swipe>
          <div className="fa-care">
            <div>
              <h3>What are the first days like?</h3>
              <p>This is the care guide we give patients after surgery. It takes a minute and a half.</p>
            </div>
            <YouTubeFacade
              id={POST_OP_VIDEO.id}
              title={POST_OP_VIDEO.title}
              duration={POST_OP_VIDEO.length}
              label="Watch the guide"
              cover={<VideoCover kicker="Care guide" title="After surgery:" accent="your care guide." scene="fixed" />}
            />
          </div>
        </div>
      </section>

      {/* CANDIDATE */}
      <section id="candidate" className="fa-sec">
        <div className="fa-in">
          <div className="fa-head">
            <p className="fa-eb">Is it right for you</p>
            <h2>Am I a candidate <em>for implants?</em></h2>
            <p className="fa-lead">Being told you don&rsquo;t have enough bone is not always the end of it. Dr. Gabi decides after a 3D scan and a look at your health. He asks four things, and your answers can change the plan.</p>
          </div>
          <Swipe className="fa-four fa-checks" label="What Dr. Gabi asks">
            {CHECKS.map(c => <div key={c.q} className="fa-fact"><h3>{c.q}</h3><p>{c.a}</p></div>)}
          </Swipe>
          <Link href="/five-dimensions/" className="fa-link">See everything we look at</Link>
        </div>
      </section>

      {/* COMPARE */}
      <section id="compare" className="fa-sec fa-sky">
        <div className="fa-in">
          <div className="fa-head">
            <p className="fa-eb">Comparing offices</p>
            <h2>Seven questions to ask <em>any office.</em></h2>
            <p className="fa-lead">If you are getting more than one opinion, these are worth asking at each office. Here are our answers.</p>
          </div>
          <Swipe className="fa-qs" label="Seven questions, with our answers">
            {QUESTIONS.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </Swipe>
          <div className="fa-second">
            <div>
              <h3>Already have a treatment plan?</h3>
              <p>Many of our full-arch patients come to us with a plan from another office. Dr. Gabi will tell you what he agrees with, what he would do differently, and why. Sometimes the first plan is the right one, and he will say so.</p>
            </div>
            <Link href="/second-opinion/" className="fa-btn fa-ghost">Get a second opinion</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="fa-sec fa-white">
        <div className="fa-in fa-faq">
          <div className="fa-head">
            <p className="fa-eb">Questions</p>
            <h2>What people <em>ask us first.</em></h2>
            <p className="fa-lead">If yours isn&apos;t here, call us at <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p>
          </div>
          <div>
            {FAQ_ITEMS.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          </div>
        </div>
      </section>

      {/* CLOSE: the campaign, then the one action. */}
      <section id="things-we-miss" className="fa-sec fa-navy">
        <div className="fa-in">
          <h2 className="fa-twm">The Things We Miss<sup>™</sup></h2>
          <ThingsWeMiss frames={MISS_FRAMES} />
          <div className="fa-close">
            <p>Find out where you stand, <em>from home.</em></p>
            <div>
              <Cta />
              <a href={PHONE_HREF} className="fa-btn fa-ghost">Call {PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
      <MobileStickyCTA bookHref={CONSULT} bookLabel="Complimentary consult" hideOver="[data-consult]" />
    </div>
  )
}
