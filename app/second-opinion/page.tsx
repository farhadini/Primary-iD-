import { Faq, LandingShell } from "@/components/landing/landing-page"
import { ServiceSchema, FAQPageSchema, BreadcrumbSchema } from "@/components/schema"

const PLAN = "/book/second-opinion/"
const TEL = "tel:+13108268260"

const FAQ_ITEMS = [
  { q: "What does a second opinion cost?", a: "If you bring your existing CBCT scan, X-rays, and treatment plan from another practice, the case-review consultation is offered at a reduced rate compared to a full comprehensive intake. If we need to run our own diagnostics, that's billed separately and discussed up front. Most patients spend $250–$500 on the consult itself, meaningful relative to a $25K–$50K case decision." },
  { q: "What if you tell me the other quote was right?", a: "We will. That's the point of the opinion being honest. Some second opinions confirm, and that's a valid and useful outcome. You leave with confidence in the plan instead of paying for work you weren't sure about." },
  { q: "Do I need to switch practices to you?", a: "No. Some second-opinion patients take our findings back to their original practice and continue care there. Others switch. Both are fine. We don't make the consultation contingent on you becoming a patient." },
  { q: "What records should I bring?", a: "Most useful: your CBCT scan (DICOM files), recent X-rays, the proposed treatment plan in writing, and any quote you've received. If you don't have the CBCT, we can request it from the practice that took it, or take one ourselves if needed." },
  { q: "Will you contact my current dentist?", a: "Only if you ask us to. Most second-opinion patients prefer privacy at this stage, and we honor that. If you want us to coordinate or share findings with your current practice, we will." },
  { q: "How long is the consultation?", a: "60–90 minutes. We review your records, discuss your medical context, examine if needed, then walk through what we'd do differently and why. Same-day write-up of our findings if you want to take it back to compare." },
]

const CHECKS = [
  { t: "Does the surgical plan match the imaging?", p: "We re-read the CBCT against the proposed implant placement. Bone density at each site, sinus position, nerve location, angulation. Sometimes a plan looks right on paper but the imaging tells a different story." },
  { t: "Is the material choice defensible for your biology?", p: "Titanium vs. zirconia. Acrylic vs. hybrid vs. monolithic zirconia for the prosthesis. We check whether the choice was discussed or defaulted, and whether it accounts for any sensitivity, autoimmune, or bruxism (teeth grinding) context." },
  { t: "Does the number of implants make sense?", p: "All-on-4 vs. All-on-6 vs. All-on-8 isn't a marketing decision. It's a biomechanics decision. Bone volume, bite force, opposing arch all matter. We re-check the math." },
  { t: "What does your medical context say?", p: "Diabetes, smoking, bisphosphonates, sleep-disordered breathing, family periodontal history. Each one shifts the prognosis. A plan built without these isn't a plan. It's a quote with a 3D scanner." },
  { t: "Are the warranty terms clear and reasonable?", p: "Industry-standard is 25-year implant warranty (manufacturer-backed) and 5-year prosthesis warranty. If the proposed terms differ meaningfully, that's worth flagging." },
  { t: "Is the timeline realistic?", p: "Same-day full-arch is possible in some cases, not all. Staged approaches over months are appropriate for others. We check whether the proposed timeline matches the case." },
  { t: "Are the costs structured cleanly?", p: "Inclusions, exclusions, what counts as a re-do, what the cost looks like if grafting is needed mid-procedure. We surface anything ambiguous." },
  { t: "Who is actually doing the surgery?", p: "In some high-volume practices, the doctor who consults you isn't the doctor who operates on you. Worth knowing in advance, not a problem necessarily, just a question you have the right to ask." },
]

const STEPS = [
  { t: "Send your records", p: "Email or upload your CBCT scan (DICOM files), recent X-rays, the proposed treatment plan in writing, and any quote you've received. If you don't have the CBCT, we can request it from the practice that took it, or take one ourselves. Brief intake form takes ~5 min." },
  { t: "Consultation", p: "60–90 minutes with Dr. Gabi. We review your records together, discuss your medical context, examine you in person if needed, then walk through what we'd do differently and why. Same-day write-up if you want to take it back to compare." },
  { t: "Honest read", p: "Sometimes our answer is 'they got it right.' Sometimes we'd verify or change specific items. Sometimes we'd recommend a fundamentally different approach. Whatever the answer, it's structured, written, and free of pressure." },
]

const WHO = [
  "You've been quoted $20K+ for implant or full-arch work and want a structured read before committing",
  "You got multiple quotes and they varied widely",
  "You had work started somewhere else and aren't sure you should continue there",
  "You've been told you need extractions and implants but want to confirm the timing",
  "Your medical history is complex (diabetes, autoimmune, bisphosphonates) and the original consult didn't address it",
  "The quote pressured you to decide on the spot",
]

export default function SecondOpinionPage() {
  return (
    <LandingShell>
      <ServiceSchema
        serviceType="Dental Treatment Plan Second Opinion"
        description="Second opinion review of dental implant, full-arch, and complex restorative treatment plans by Dr. Tzur Gabi, prosthodontist. Honest review against Primary iD risk picture."
        url="https://myprimaryid.com/second-opinion/"
      />
      <FAQPageSchema questions={FAQ_ITEMS.map(f => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://myprimaryid.com/" },
        { name: "Second Opinion", url: "https://myprimaryid.com/second-opinion/" },
      ]} />

      <section className="top">
        <div>
          <div>
            <p className="eb">Second opinion</p>
            <h1>Bring us your <em>treatment plan.</em></h1>
            <p className="lead">Honest review. No pressure. Sometimes our answer is “they got it right.”</p>
            <div className="acts">
              <a className="pill" href={PLAN}>Send us your treatment plan</a>
              <a className="txt" href={TEL}>Or call (310) 826-8260</a>
            </div>
          </div>
          <div className="pic glow thing"><img className="ob" src="/home/c-implant.webp" alt="A dental implant with its crown" fetchPriority="high" /></div>
        </div>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>A $30,000 quote should feel like <em>a real decision.</em></h2>
          <p>Most of the people who come to us for full arch or complex implant work already have a quote from somewhere else. We’ll review what was proposed against your Primary iD risk picture, and tell you what we’d verify, what we’d do differently, and why.</p>
          <blockquote>“If something about your quote felt off, like pace, pressure, vagueness about materials, or no mention of your medical history, that’s a signal worth honoring.”<cite>Dr. Tzur Gabi, prosthodontist</cite></blockquote>
        </div>
      </section>

      <section className="sec">
        <div className="hd">
          <h2>The questions we’d ask <em>about your plan</em></h2>
          <p>Not a critique of the other practice, but a structured second pass at whether the proposed plan fits you.</p>
        </div>
        <ul className="cards">{CHECKS.map((c) => <li key={c.t}><h3>{c.t}</h3><p>{c.p}</p></li>)}</ul>
      </section>

      <section className="sec">
        <div className="hd"><h2>Three steps, <em>one honest read</em></h2></div>
        <ol className="steps">{STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.p}</p></li>)}</ol>
      </section>

      <section className="who">
        <div>
          <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          <div className="dx">
            <h2>We don’t need <em>your case</em> to come to us</h2>
            <p>That’s the structural reason the opinion can be honest. We’re a referral-driven practice serving a wellness-literate Los Angeles patient base. Whether you proceed with us, return to your original practice, or take our read to a third provider, the consultation is the same.</p>
            <p>About half of second-opinion patients eventually choose to do the work with us. About a quarter take our read back to confirm or renegotiate with their original practice. The rest go elsewhere with a clearer picture. All three are good outcomes.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="hd"><h2>You’ll get the most from this if</h2></div>
        <ul className="list pair">{WHO.map((w) => <li key={w}><p>{w}</p></li>)}</ul>
      </section>

      <Faq items={FAQ_ITEMS} />

      <section className="sec">
        <div className="hd">
          <h2>Send the plan, or <em>just call us</em></h2>
          <p>If you have the records ready, email is the fastest path. If you want to talk through your situation before deciding what to send, call.</p>
          <div className="acts">
            <a className="pill" href={PLAN}>Send your treatment plan</a>
            <a className="txt" href={TEL}>Call (310) 826-8260</a>
            <a className="txt" href="/dental-implant/">Our implant and full arch approach</a>
          </div>
        </div>
      </section>
    </LandingShell>
  )
}
