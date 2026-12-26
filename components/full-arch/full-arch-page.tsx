import Link from "next/link"
import { SiteHeader, SiteFooter } from "@/components/site-shell"
import { getGoogleRating } from "@/lib/google-rating"
import { CALLER } from "@/lib/call-request"
import { ServiceSchema, FAQPageSchema, BreadcrumbSchema, VideoObjectSchema } from "@/components/schema"
import { StoryReel } from "@/components/story-reel"
import { YouTubeFacade } from "@/components/youtube-facade"
import MobileStickyCTA from "@/components/mobile-sticky-cta"
import { ImplantIllustrationStyles, VideoCover } from "@/components/implant-illustrations"
import { ImplantFilms } from "@/components/implant-films"
import { IMPLANT_FILMS } from "@/components/implant-films-data"
import { ConsultStart } from "@/components/consult-start"
import { SectionNav } from "@/components/section-nav"
import { LenderPaths } from "@/components/lender-paths"
import { HelpWithCost } from "@/components/help-with-cost"
import { ThingsWeMiss } from "@/components/things-we-miss"
import {
  CHECKS, COST_FACTORS, EXPLAINER_VIDEO, FAQ_ITEMS, GOOGLE, HERO, MEET_DOCTOR_VIDEO, MISS_FRAMES,
  PATIENT_STORIES, PHONE_DISPLAY, PHONE_HREF, POST_OP_VIDEO, QUESTIONS, REVIEWS, TEETH_MATERIALS, WHY_IMPLANTS,
} from "@/components/implant-page"
import { ConsultDialog } from "./consult-dialog"
import { HeroStory } from "./hero-story"
import { Swipe } from "./swipe"
import "./full-arch.css"

// ─────────────────────────────────────────────────────────────────────────
// /dental-implant/ : the full-arch page. Spec P1-01 (L3, L4).
//
// Laid out 26 Dec 2026 to get a visitor to ask for the complimentary virtual
// consult. Farhad called the first version messy, so the rule for this page is:
// one idea per section, one line under a headline, one button. Before adding
// something, take something away, or fold it under a line people can open.
//
// Every consult button opens the three questions in place (consult-dialog.tsx).
//
// Facts, videos and answers come from the lists in implant-page.tsx, which the
// zirconia page shares. The rules at the top of that file (no treatment prices,
// no guarantees, statistics cited once) apply here too.
// ─────────────────────────────────────────────────────────────────────────

const CONSULT = "#virtual-consult"
const jordan = PATIENT_STORIES.find(s => s.first === "Jordan")!

const NAV_ITEMS = [
  { id: "patient-stories", label: "Stories" },
  { id: "options", label: "Your options" },
  { id: "teeth-in-a-day", label: "Teeth in a day" },
  { id: "dr-gabi", label: "Dr. Gabi" },
  { id: "paying-for-it", label: "Cost" },
  { id: "faq", label: "Questions" },
]

// The steps from JOURNEY in implant-page.tsx, one or two sentences each.
// Never write "teeth in a day" without saying the first set is temporary
// (launch plan, section 4). "Within 24 hours" is not confirmed by Dr. Gabi.
const STEPS = [
  { when: "Before", name: "You see the plan", body: "A 3D scan, an exam and time with Dr. Gabi. You see your new teeth on screen and agree on the cost first." },
  { when: "Surgery day", name: "You go home with teeth", body: "Dr. Gabi places the implants while you are under IV sedation. In same-day cases, a temporary set is attached before you go home." },
  { when: "The next few months", name: "You heal", body: "Your bone grows around the implants. You eat soft foods at first, and the temporary teeth stay in." },
  { when: "Once you have healed", name: "Your final teeth go on", body: "They are made to match your bite, in the material you chose with Dr. Gabi." },
]

// What we use to plan a case, and what it does for the patient. Only what the
// site already said on 26 Dec 2026. Printing teeth in the office and camera
// measuring (photogrammetry) wait for Dr. Gabi to confirm how they are used.
const TECH = [
  { name: "A 3D scan of your jaw", body: "It shows where you have bone, and where the nerves and sinuses are." },
  { name: "A digital scan of your mouth", body: "It gives us a digital model of your teeth and gums." },
  { name: "Your teeth, designed on screen", body: "You see the design before anything is made." },
  { name: "A surgical guide", body: "It is made from your scan, and it guides each implant to its planned spot." },
]

// Farhad, 26 Dec 2026: several ways to pay, so nobody is turned away. Written
// as why we built them, not as a promise that everyone is approved.
const WAYS = [
  { name: "Monthly payments", body: "Spread the cost out. We set it up with you, here in our office." },
  { name: "Our lending partners", body: "Several lenders have partnered with our office. One application reaches them, and a no from one is not a no from all." },
  { name: "Our in-house membership", body: "$499 a year. It includes a yearly 3D scan and our member rate on implant treatment." },
  { name: "The Primary Scholarship", body: "Awarded every month toward care for people who have faced extra hardship." },
]

const FAQ = [
  { q: "Are teeth in a day my final teeth?", a: "No. The set you go home with is temporary. It is fixed in place, and you wear it for the few months your implants take to heal. Then your final teeth are made and attached. Not everyone can have teeth the same day. It depends on your bone and your health, and Dr. Gabi tells you before you decide." },
  ...FAQ_ITEMS,
  { q: "Why implants instead of a regular denture?", a: WHY_IMPLANTS.slice(0, 3).map(w => w.body).join(" ") },
  { q: "What are the new teeth made of?", a: `For a full set of teeth there are three common choices, and Dr. Gabi will recommend one for your case. ${TEETH_MATERIALS.map(m => `${m.name}: ${m.body.charAt(0).toLowerCase()}${m.body.slice(1)}`).join(" ")}` },
]

function Cta({ children = "Book a complimentary virtual consult", cta, track }: { children?: React.ReactNode; cta?: string; track?: "financing" }) {
  return <a href={CONSULT} data-consult-track={track ?? "consult"} data-consult-cta={cta} className="fa-btn">{children}</a>
}

function Fold({ q, children }: { q: string; children: React.ReactNode }) {
  return <details className="fa-fold"><summary>{q}</summary><div>{children}</div></details>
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
      <FAQPageSchema questions={FAQ.map(f => ({ question: f.q, answer: f.a }))} />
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

      <section className="fa-hero imp-hero">
        <div className="fa-in">
          <div>
            <h1>{H.h1}<em>{H.h1em}</em></h1>
            <p className="fa-lead">Fixed teeth on implants, planned and placed by Dr. Gabi, a prosthodontist.</p>
            <Cta cta="first-screen" />
            <a href={GOOGLE.url} target="_blank" rel="noopener" className="fa-rating">
              <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.8l5.9-.8z" fill="#D4B584" /></svg>
              {google.rating} from {google.count} Google reviews
            </a>
          </div>
          <HeroStory id={jordan.id} first={jordan.first} length={jordan.length} poster={jordan.poster} alt={jordan.alt}>
            {jordan.name}, All-on-4 patient, with a photo from before treatment. Results may not occur for all patients.
          </HeroStory>
        </div>
      </section>

      <SectionNav items={NAV_ITEMS} ctaHref={CONSULT} ctaLabel="Complimentary consult" />

      <section id="patient-stories" className="fa-sec">
        <div className="fa-in"><h2>Hear it from <em>our patients.</em></h2></div>
        <StoryReel stories={PATIENT_STORIES} />
        <p className="fa-in fa-fine">
          Actual patients, photographed after fixed full-arch implant treatment. Each tablet shows the same patient before treatment. Results may not occur for all patients.
        </p>
      </section>

      <section id="options" className="fa-sec fa-navy">
        <div className="fa-in">
          <ImplantIllustrationStyles />
          <h2>Which one <em>fits you?</em></h2>
          <ImplantFilms />
          <details className="fa-cmp">
            <summary>Compare all five side by side</summary>
            <table>
              <thead><tr><th scope="col">Treatment</th><th scope="col">Best for</th><th scope="col">Do they come out?</th><th scope="col">Implants</th><th scope="col">Teeth made of</th></tr></thead>
              <tbody>
                {IMPLANT_FILMS.map(f => (
                  <tr key={f.id}><th scope="row">{f.name}</th><td data-l="Best for:">{f.when}</td><td data-l="Do they come out?">{f.out}</td><td data-l="Implants:">{f.count}</td><td data-l="Teeth made of:">{f.made}</td></tr>
                ))}
              </tbody>
            </table>
          </details>
        </div>
      </section>

      <section id="teeth-in-a-day" className="fa-sec">
        <div className="fa-in">
          <h2>Teeth <em>in a day.</em></h2>
          <p className="fa-lead fa-under">In same-day cases, you go home with new teeth on the day of surgery. That first set is temporary, and your final teeth follow once you heal.</p>
          <Swipe className="fa-steps" label="What happens, in order">
            {STEPS.map(s => <div key={s.when}><b>{s.when}</b><h3>{s.name}</h3><p>{s.body}</p></div>)}
          </Swipe>
          <p className="fa-fine fa-after">Same-day teeth depend on your bone and your health. Dr. Gabi tells you which applies to you before you decide.</p>
          <div className="fa-videos">
            <figure>
              <YouTubeFacade
                id={EXPLAINER_VIDEO.id}
                title={EXPLAINER_VIDEO.title}
                duration={EXPLAINER_VIDEO.length}
                label="What to expect"
                cover={<VideoCover kicker="All-on-4" scene="fixed" image="/videos/implants/all-on-4.webp" />}
              />
            </figure>
            <figure>
              <YouTubeFacade
                id={POST_OP_VIDEO.id}
                title={POST_OP_VIDEO.title}
                duration={POST_OP_VIDEO.length}
                label="The first days after"
                cover={<VideoCover kicker="Care guide" scene="fixed" />}
              />
            </figure>
          </div>
        </div>
      </section>

      <section id="technology" className="fa-sec fa-sky">
        <div className="fa-in fa-two">
          <figure className="fa-plan">
            <img src="/videos/implants/plan.webp" width={1080} height={810} loading="lazy" alt="A see-through lower jaw with a dashed line marking the planned angle of each of its four implants." />
            <figcaption className="fa-fine">Illustration of an implant plan.</figcaption>
          </figure>
          <div>
            <h2>Planned on screen, <em>before surgery.</em></h2>
            <ul className="fa-tech">{TECH.map(t => <li key={t.name}><h3>{t.name}</h3><p>{t.body}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section id="dr-gabi" className="fa-sec fa-white">
        <div className="fa-in fa-two">
          <YouTubeFacade id={MEET_DOCTOR_VIDEO.id} title={MEET_DOCTOR_VIDEO.title} poster={MEET_DOCTOR_VIDEO.poster} />
          <div>
            <h2>One doctor, <em>start to finish.</em></h2>
            <p className="fa-lead">Dr. Gabi plans your case and does the surgery himself. As a prosthodontist, he trained for years in replacing and rebuilding teeth.</p>
            <Link href="/about/" className="fa-link">Meet Dr. Gabi</Link>
          </div>
        </div>
        <figure className="fa-in fa-quote">
          <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
          <figcaption>{review.name}, Google review. Results may not occur for all patients.</figcaption>
        </figure>
      </section>

      {/* No treatment prices. */}
      <section id="paying-for-it" className="fa-sec">
        <div className="fa-in">
          <h2>We don&rsquo;t want cost to <em>turn you away.</em></h2>
          <p className="fa-lead fa-under">So we built several ways to pay, and we go through them with you.</p>
          <ul className="fa-ways">{WAYS.map(w => <li key={w.name}><h3>{w.name}</h3><p>{w.body}</p></li>)}</ul>
          <div id="financing"><Cta track="financing">See my payment options</Cta></div>
          <p className="fa-fine fa-after">Financing comes from outside lenders and depends on their approval and terms. Membership is not insurance.</p>
          <div className="fa-more">
            <Fold q="What decides your price">
              <p>You get your full price in writing before you agree to anything. Five things decide it.</p>
              <dl>{COST_FACTORS.map(f => <div key={f.name}><dt>{f.name}</dt><dd>{f.why}</dd></div>)}</dl>
            </Fold>
            <Fold q="How one application reaches several lenders">
              <div className="fa-lend">
                <p>You fill in one application and it goes to several lenders. Seeing your options does not affect your credit score. If no lender says yes, we sit down with you and go through the other ways to pay.</p>
                <p className="fa-fine">Lenders we work with include CareCredit, Cherry, Proceed, Alphaeon and Wisetack.</p>
                <LenderPaths />
              </div>
            </Fold>
            <Fold q="The scholarship and the membership, in full"><HelpWithCost consultHref={CONSULT} /></Fold>
          </div>
        </div>
      </section>

      <section id="virtual-consult" className="fa-sec fa-white">
        <div className="fa-in fa-two">
          <div>
            <h2>Start with a <em><span className="fa-nb">15-minute</span> video call.</em></h2>
            <p className="fa-lead">It is complimentary. Answer three questions, and {CALLER} from our team calls you to set a time.</p>
            <p className="fa-fine">It is not an exam, so it does not replace a visit with Dr. Gabi. We never ask for your Social Security number or your income here.</p>
          </div>
          <ConsultStart />
        </div>
      </section>

      <section id="candidate" className="fa-sec">
        <div className="fa-in fa-split">
          <div>
            <h2>Am I a <em>candidate?</em></h2>
            <p className="fa-lead">Being told you don&rsquo;t have enough bone is not always the end of it. Dr. Gabi decides after a 3D scan and four questions about your health.</p>
          </div>
          <div>{CHECKS.map(c => <Fold key={c.q} q={c.q}><p>{c.a}</p></Fold>)}</div>
        </div>
      </section>

      <section id="faq" className="fa-sec fa-white">
        <div className="fa-in fa-split">
          <div>
            <h2>Your <em>questions.</em></h2>
            <p className="fa-lead">Or call us at <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>.</p>
          </div>
          <div>
            {FAQ.slice(0, 5).map(f => <Fold key={f.q} q={f.q}><p>{f.a}</p></Fold>)}
            <Fold q="Will you look at a plan from another office?">
              <p>Yes. Dr. Gabi will tell you what he agrees with, what he would do differently, and why. Sometimes the first plan is the right one, and he will say so. <Link href="/second-opinion/">Get a second opinion</Link></p>
            </Fold>
            <details className="fa-rest">
              <summary>More questions</summary>
              {FAQ.slice(5).map(f => <Fold key={f.q} q={f.q}><p>{f.a}</p></Fold>)}
              <div id="compare">
                <Fold q="What should I ask any office before I choose?">
                  <dl>{QUESTIONS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
                </Fold>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section id="things-we-miss" className="fa-sec fa-navy">
        <div className="fa-in">
          <h2 className="fa-sr">The Things We Miss</h2>
          <ThingsWeMiss frames={MISS_FRAMES} />
          <div className="fa-close"><Cta /></div>
        </div>
      </section>

      <SiteFooter />
      <ConsultDialog />
      <MobileStickyCTA bookHref={CONSULT} bookLabel="Complimentary consult" hideOver="[data-consult]" />
    </div>
  )
}
