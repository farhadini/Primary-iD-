import Link from "next/link"
import { SiteHeader, SiteFooter } from "@/components/site-shell"
import { getGoogleRating } from "@/lib/google-rating"
import { CALLER } from "@/lib/call-request"
import { ServiceSchema, FAQPageSchema, BreadcrumbSchema, VideoObjectSchema } from "@/components/schema"
import { StoryReel } from "@/components/story-reel"
import { YouTubeFacade } from "@/components/youtube-facade"
import MobileStickyCTA from "@/components/mobile-sticky-cta"
import { ImplantIllustrationStyles } from "@/components/implant-illustrations"
import { ImplantOptions } from "@/components/implant-films"
import { ConsultStart } from "@/components/consult-start"
import { SectionNav } from "@/components/section-nav"
import { LenderPaths } from "@/components/lender-paths"
import { HelpWithCost } from "@/components/help-with-cost"
import { ThingsWeMiss } from "@/components/things-we-miss"
import {
  CHECKS, COST_FACTORS, EXPLAINER_VIDEO, FAQ_ITEMS, GOOGLE, HERO, MEET_DOCTOR_VIDEO, MISS_FRAMES,
  PATIENT_STORIES, PHONE_DISPLAY, PHONE_HREF, POST_OP_VIDEO, REVIEWS, WHY_IMPLANTS,
} from "@/components/implant-page"
import { ConsultDialog } from "./consult-dialog"
import { HeroStory } from "./hero-story"
import { Process } from "./process"
import { Swipe } from "./swipe"
import { Watch } from "./watch"
import "./full-arch.css"

// ─────────────────────────────────────────────────────────────────────────
// /dental-implant/ : the full-arch page. Spec P1-01 (L3, L4).
//
// Laid out 26 Dec 2026 to get a visitor to ask for the complimentary call. Farhad called the first version messy, so the rule for this page is:
// one idea per section, one line under a headline, one button. Before adding
// something, take something away, or fold it under a line people can open.
//
// ONE WAY FORWARD. Every button opens the same three Primary iD questions in
// place (consult-dialog.tsx): questions, then a call from the team, then the
// full Primary iD with those answers already in it. It is a phone call, not a
// video call (Farhad, 26 Dec 2026).
//
// Facts, videos and answers come from the lists in implant-page.tsx, which the
// zirconia page shares. The rules at the top of that file (no treatment prices,
// no guarantees, statistics cited once) apply here too.
// ─────────────────────────────────────────────────────────────────────────

const CONSULT = "#virtual-consult"
const jordan = PATIENT_STORIES.find(s => s.first === "Jordan")!

const NAV_ITEMS = [
  { id: "patient-stories", label: "Stories" },
  { id: "dr-gabi", label: "Dr. Gabi" },
  { id: "options", label: "Your options" },
  { id: "teeth-in-a-day", label: "Teeth in a day" },
  { id: "materials", label: "Materials" },
  { id: "paying-for-it", label: "Cost" },
  { id: "faq", label: "Questions" },
]

// How the teeth are planned and made, one picture a step. Farhad, 26 Dec 2026:
// show "how the cake is baked". Only steps the site already described. Printing
// teeth in the office and camera measuring (photogrammetry) wait for Dr. Gabi.
// Never write "teeth in a day" without saying the first set is temporary
// (launch plan, section 4). "Within 24 hours" is not confirmed by Dr. Gabi.
const STEPS = [
  { when: "CBCT scan", name: "We see your jaw in 3D", body: "A CBCT is a 3D x-ray. It shows your bone, your nerves and your sinuses.", alt: "A CBCT scan of both jaws on a dark screen. A line of light passes over the teeth, their roots and the bone." },
  { when: "Digital scan", name: "We map your teeth and gums", body: "A second scan makes an exact model of the surface, to sit on top of the first.", alt: "A digital model of the same teeth and gums." },
  { when: "Implant plan", name: "We place each implant on screen", body: "Dr. Gabi sets the spot and the angle of every one, in your own CBCT scan.", alt: "Four planned implants in each jaw, each with a line through it showing its angle." },
  { when: "Smile design", name: "We design your teeth", body: "You see the design before anything is made.", alt: "A full set of new teeth designed over the planned implants." },
  { when: "Surgical guide", name: "The plan becomes a guide", body: "It fits over your gums and leads each implant to its planned spot.", alt: "A clear guide resting on the gums, with a metal ring where each implant will go." },
  { when: "Surgery day", name: "Implants in, teeth on", body: "You are under IV sedation. In same-day cases, you go home with a temporary set of teeth.", alt: "Implants in both jaws, with a full set of teeth being attached to them." },
  { when: "Once you have healed", name: "Your final teeth go on", body: "They are made to match your bite, in the material you chose with Dr. Gabi.", alt: "The finished teeth in place on healed implants, top and bottom." },
]

// Farhad, 26 Dec 2026: show that Dr. Gabi is a trained prosthodontist and that
// not all doctors are equal for full arch. California (B&P 651) does not let a
// dentist claim to be better than others without proof, so the page makes the
// point with facts: how few dentists hold the training, what his was, and what
// to ask any office. Training is from /about/. Never write "board-certified".
// The count: 3,540 prosthodontists among about 205,000 dentists, ADA Health
// Policy Institute (read 26 Dec 2026).
const TRAINING = [
  { head: "Years more training", body: "After dental school came a fellowship at Columbia University Presbyterian Hospital, rebuilding whole mouths. Then a specialty residency in prosthodontics at USC." },
  { head: "Difficult cases", body: "People come to him with very little bone, or with implants that failed somewhere else. His full-arch work includes zygomatic implants, which anchor in the cheekbone." },
  { head: "He teaches other dentists", body: "For more than fifteen years he has taught dentists how to handle complex cases, in the U.S. and abroad." },
]

// Primary next to another office. Farhad, 26 Dec 2026: a simple comparison that
// could also run as an ad, built on whole-body health, a specialist, and the
// technology. California (B&P 651(c)) wants comparisons based on data we can
// show, so where there is no source the row says to ask:
//   general dentists who place implants: 32.8% of 356, Compendium, Jan 2018.
//   digital scanners: 47% of 369 dentists had none, ADA ACE Panel, JADA 2021.
//   surgeon places, dentist makes the teeth and does follow-up: AAOMS, 2024.
//   what other offices check before surgery: no source, so it is a question.
// Our side comes from CHECKS, JOURNEY and QUESTIONS in implant-page.tsx. Never
// say implants improve whole-body health. Dr. Gabi to check that he fits the
// final teeth himself and uses a guide for every full arch.
const VERSUS = [
  { part: "Your doctor", us: "Dr. Gabi, a prosthodontist", them: "A specialist or a general dentist" },
  { part: "Your health", us: "Blood sugar, medications, gums and sleep, checked first", them: "Ask what they check" },
  { part: "The technology", us: "3D x-ray, digital scan and a surgical guide", them: "Not always a digital scanner" },
  { part: "From plan to teeth", us: "Dr. Gabi, the whole way", them: "Often a surgeon, then a dentist" },
  { part: "Checkups after", us: "The same team, in the same office", them: "Often your own dentist" },
]

// What the final teeth can be made of. The first line of each comes from
// TEETH_MATERIALS in implant-page.tsx. "Good to know" is new: Dr. Gabi to check.
// Behind it: Menini et al., Materials 2021, a review of 11 full-arch studies.
const MATERIALS = [
  { id: "acrylic", name: "Acrylic", made: "Acrylic teeth on a gum-colored base.", good: "The lightest, and simple to repair or adjust.", know: "It wears down sooner than ceramic.", alt: "A full upper set of teeth in acrylic, with a gum-colored base." },
  { id: "hybrid", name: "Hybrid", made: "Acrylic teeth on a titanium frame.", good: "The frame adds strength, and a chipped tooth can be repaired.", know: "The teeth are still acrylic, so they can wear or chip.", alt: "The same set of teeth, with the titanium frame that sits inside it shown above." },
  { id: "zirconia", name: "Zirconia", made: "Milled from one piece of white ceramic, then colored.", good: "The hardest-wearing of the three.", know: "It costs more, and it is harder to repair if it breaks.", alt: "The same set in zirconia. One half is plain white ceramic, the other half has its tooth and gum color added." },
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
]

function Cta({ children = "See what fits me", cta, track }: { children?: React.ReactNode; cta?: string; track?: "financing" }) {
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
            <p className="fa-lead">We replace missing and failing teeth with new ones that stay put. Dr. Gabi, a specialist in rebuilding teeth, plans it and does the surgery himself.</p>
            <Cta cta="first-screen" />
            <p className="fa-fine fa-next">Three quick questions, then a complimentary call from our team.</p>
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

      <SectionNav items={NAV_ITEMS} ctaHref={CONSULT} ctaLabel="See what fits me" />

      <section id="patient-stories" className="fa-sec">
        <div className="fa-in"><h2>Hear it from <em>our patients.</em></h2></div>
        <StoryReel stories={PATIENT_STORIES} />
        <p className="fa-in fa-fine">
          Actual patients, photographed after fixed full-arch implant treatment. Each tablet shows the same patient before treatment. Results may not occur for all patients.
        </p>
      </section>

      <section id="dr-gabi" className="fa-sec fa-white">
        <div className="fa-in fa-two">
          <div>
            <h2>Not every dentist is a <em>prosthodontist.</em></h2>
            <p className="fa-lead">A prosthodontist is a dentist with about three more years of training in one thing: replacing and rebuilding teeth. Dr. Gabi is one, and he does your surgery himself.</p>
            <Link href="/about/" className="fa-link">Meet Dr. Gabi</Link>
          </div>
          <figure className="fa-few">
            <div aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} data-on={i === 44 || i === 45} />)}</div>
            <figcaption><strong>About 2 in every 100</strong> U.S. dentists are prosthodontists. <span>American Dental Association, Health Policy Institute</span></figcaption>
          </figure>
        </div>
        <div className="fa-in fa-doc">
          <YouTubeFacade id={MEET_DOCTOR_VIDEO.id} title={MEET_DOCTOR_VIDEO.title} poster={MEET_DOCTOR_VIDEO.poster} />
          <ul>{TRAINING.map(t => <li key={t.head}><h3>{t.head}</h3><p>{t.body}</p></li>)}</ul>
        </div>
        <div className="fa-in">
          <div className="fa-ask">
            <h3>Three questions to ask any office</h3>
            <ol>
              <li>Are you a prosthodontist?</li>
              <li>Who does my surgery, and who designs my teeth?</li>
              <li>Who do I see if something goes wrong?</li>
            </ol>
          </div>
        </div>
        <figure className="fa-in fa-quote">
          <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
          <figcaption>{review.name}, Google review. Results may not occur for all patients.</figcaption>
        </figure>
      </section>

      <section id="compare" className="fa-sec">
        <div className="fa-in">
          <h2>One specialist. <em>The whole you.</em></h2>
          <p className="fa-lead fa-under">Your mouth is part of your body, so we check your health before we plan your teeth.</p>
          <table className="fa-vs" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <td role="cell"><span className="fa-sr">Part of your care</span></td>
                <th scope="col" role="columnheader">At Primary</th>
                <th scope="col" role="columnheader">At another office</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              {VERSUS.map(v => (
                <tr key={v.part} role="row">
                  <th scope="row" role="rowheader">{v.part}</th>
                  <td role="cell">{v.us}</td>
                  <td role="cell">{v.them}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fa-fine fa-after">
            Other offices vary, and many do this well, so ask. About 1 in 3 U.S. general dentists place implants (Compendium, 2018, 356 dentists). 47% of dentists surveyed had no digital scanner (American Dental Association, 2021, 369 dentists). How surgeons and dentists share the work: American Association of Oral and Maxillofacial Surgeons, 2024.
          </p>
        </div>
      </section>

      <section id="options" className="fa-sec fa-navy">
        <div className="fa-in">
          <ImplantIllustrationStyles />
          <h2>Four ways to <em>replace teeth.</em></h2>
          <p className="fa-lead fa-under">From a full set to a single tooth. Dr. Gabi helps you choose.</p>
          <ImplantOptions />
          <Watch
            id={EXPLAINER_VIDEO.id} title={EXPLAINER_VIDEO.title} length={EXPLAINER_VIDEO.length}
            image="/videos/implants/all-on-4-preview.webp"
            heading="New to All-on-4? Start here."
          >
            What it is and what to expect, explained in plain words.
          </Watch>
        </div>
      </section>

      <section id="teeth-in-a-day" className="fa-sec">
        <div className="fa-in">
          <h2>Teeth in a day, <em>and how we make them.</em></h2>
          <p className="fa-lead fa-under">It starts with a CBCT scan, a 3D x-ray of your jaw. We plan the whole thing on screen before surgery.</p>
          <Process steps={STEPS} />
          <p className="fa-fine fa-after">These pictures are illustrations. Same-day teeth depend on your bone and your health. Dr. Gabi tells you which applies to you before you decide.</p>
          <Watch
            id={POST_OP_VIDEO.id} title={POST_OP_VIDEO.title} length={POST_OP_VIDEO.length}
            image="/videos/implants/process-7.webp"
            heading="What are the first days after surgery like?"
          >
            Our care guide shows you what to do once you are home.
          </Watch>
        </div>
      </section>

      <section id="materials" className="fa-sec fa-white">
        <div className="fa-in">
          <h2>What your final teeth <em>are made of.</em></h2>
          <p className="fa-lead fa-under">There are three common choices. Dr. Gabi recommends one for your bite, and you decide together.</p>
          <Swipe className="fa-mats" label="Materials for a full set of teeth">
            {MATERIALS.map(m => (
              <div key={m.id}>
                <img src={`/images/implant-materials/${m.id}.webp`} width={900} height={500} loading="lazy" alt={m.alt} />
                <h3>{m.name}</h3>
                <p>{m.made}</p>
                <dl>
                  <div><dt>Why people choose it</dt><dd>{m.good}</dd></div>
                  <div><dt>Good to know</dt><dd>{m.know}</dd></div>
                </dl>
              </div>
            ))}
          </Swipe>
          <div className="fa-zr">
            <div>
              <h3>Asking about zirconia?</h3>
              <p>It can mean the teeth you see, or the implants in the jaw. They are two separate choices. If you want to avoid metal, start with the implants.</p>
            </div>
            <Link href="/dental-implant/zirconia/" className="fa-link">See zirconia implants</Link>
          </div>
        </div>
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
            <h2>Three questions. <em>Then we call you.</em></h2>
            <p className="fa-lead">Tap the answers that sound like you. {CALLER} from our team calls to talk through your options. It is complimentary.</p>
            <p className="fa-fine">The call is not an exam, so it does not replace a visit with Dr. Gabi. We never ask for your Social Security number or your income here.</p>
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
      <MobileStickyCTA bookHref={CONSULT} bookLabel="See what fits me" hideOver="[data-consult]" />
    </div>
  )
}
