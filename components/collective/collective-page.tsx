/**
 * /collective/ : the people who work alongside Dr. Gabi.
 *
 * Built from Farhad's Collective page draft (Asset Map BRD-104): the opening
 * whose last word changes, the people, how it works, the Primary iD band and
 * questions. The gua sha section is here because the gift box's QR code lands
 * on this page. Copy rules: say what happens in the room, never promise a result.
 */
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import MobileStickyCTA from "@/components/mobile-sticky-cta"
import type { Person } from "./people"
import { Opening } from "./opening"
import { People } from "./people-cards"
import { Steps } from "./steps"
import "./collective.css"

export type PublicPerson = Omit<Person, "photo">

const PHONE = "(310) 826-8260"
const TEL = "tel:+13108268260"

export function questions(people: PublicPerson[]) {
  const who = people.map((p) => `${p.name} (${p.role})`)
  return [
    {
      question: "Who is in the Collective?",
      answer: `${who.slice(0, -1).join(", ")} and ${who[who.length - 1]}. They work alongside Dr. Tzur Gabi, prosthodontist and founder of Primary.`,
    },
    {
      question: "What happens at a first session?",
      answer:
        "You talk through your history and what you are hoping for. The area is examined, and you hear what is suggested and why before anything begins.",
    },
    {
      question: "Is the Collective part of the membership?",
      answer: "No. Collective sessions are booked and paid for separately from the Primary membership.",
    },
    {
      question: "How do I book?",
      answer: `Call us at ${PHONE} and tell us what you’d like help with. If you’re not sure who to see, start with your Primary iD and we’ll suggest where to begin.`,
    },
  ]
}

export function CollectivePage({ people }: { people: PublicPerson[] }) {
  const [acu, chiro] = people
  return (
    <>
      <SiteNav bookOnPhone={false} />
      <div className="cp">
        <main>
          <Opening acu={acu.name} chiro={chiro.short} tel={TEL} />

          <section className="who" id="people" aria-labelledby="who">
            <div className="hd">
              <h2 id="who">
                The people behind <em>your care.</em>
              </h2>
              <p>Alongside Dr. Gabi, in the same clinic.</p>
            </div>
            <People people={people} tel={TEL} />
          </section>

          <section className="how" id="how" aria-labelledby="how-t">
            <h2 id="how-t">
              From your first visit to <em>your daily ritual.</em>
            </h2>
            <Steps>
              <article id="step-1">
                <div className="tx">
                  <i>01</i>
                  <h3>Start with your Primary iD</h3>
                  <p>
                    Take it online, or call us. It shows the team what to look at first. Bring recent blood work or a
                    body scan if you have one.
                  </p>
                </div>
                <div className="pic navy">
                  <div className="card">
                    <div className="top">
                      <b>Primary iD</b>
                      <strong>72</strong>
                    </div>
                    <dl>
                      {(
                        [
                          ["Oral health", 75, "#D4B584"],
                          ["Sleep & airway", 69, "#7B68EE"],
                          ["Nutrition", 75, "#48C28C"],
                          ["Family history", 68, "#E8985E"],
                          ["Longevity", 73, "#D97757"],
                        ] as const
                      ).map(([n, v, c]) => (
                        <div key={n}>
                          <dt>{n}</dt>
                          <dd>
                            <span style={{ width: `${v}%`, background: c }} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <small>Example. Directional, not a diagnosis.</small>
                  </div>
                </div>
              </article>
              <article id="step-2">
                <div className="tx">
                  <i>02</i>
                  <h3>Your first session</h3>
                  <p>It starts with you, not the treatment. Nothing begins until you know what is suggested and why.</p>
                </div>
                <div className="pic sand">
                  <ol className="card seq">
                    <li>
                      <b>We listen</b>Your history, and what you’re hoping for.
                    </li>
                    <li>
                      <b>We examine</b>The area, and what sits around it.
                    </li>
                    <li>
                      <b>We explain</b>What we suggest, in plain words.
                    </li>
                    <li>
                      <b>You decide</b>Then the session begins.
                    </li>
                  </ol>
                </div>
              </article>
              <article id="step-3">
                <div className="tx">
                  <i>03</i>
                  <h3>One plan, one team</h3>
                  <p>Your dentist knows what your acupuncturist found, and the other way round.</p>
                </div>
                <div className="pic blue">
                  <div className="card">
                    <div className="top">
                      <b>Your care plan</b>
                      <small>Example</small>
                    </div>
                    <ul className="plan">
                      <li>
                        <b>Night guard fitting</b>Dr. Tzur Gabi
                      </li>
                      <li>
                        <b>Acupuncture for the jaw muscles</b>
                        {acu.short}
                      </li>
                      <li>
                        <b>Neck and posture assessment</b>
                        {chiro.short}
                      </li>
                    </ul>
                  </div>
                </div>
              </article>
              <article id="step-4">
                <div className="tx">
                  <i>04</i>
                  <h3>Between sessions</h3>
                  <p>You go home with a gua sha tool and a map that shows where to glide, and where not to.</p>
                  <a href="#ritual">See the daily ritual</a>
                </div>
                <div className="pic">
                  <img
                    src="/collective/gift-box.webp"
                    alt="The Primary gift box, open: two gua sha tools, a cloth bag and the daily ritual card"
                    loading="lazy"
                  />
                </div>
              </article>
            </Steps>
          </section>

          <section className="rit" id="ritual" aria-labelledby="rit-t">
            <div className="hd">
              <h2 id="rit-t">
                Follow the arrows. <em>Skip the marks.</em>
              </h2>
              <p>Your daily gua sha ritual for the scalp, face and neck.</p>
            </div>
            <div className="rw">
              <figure>
                <img
                  src="/collective/map.webp"
                  alt="Front and side view of the face and neck. Arrows show the direction to glide. Crosses mark points on the neck to avoid."
                  loading="lazy"
                />
              </figure>
              <ol>
                <li>
                  <i>01</i>
                  <b>Cleanse</b>
                  <span>Wash your face, neck and gua sha tool.</span>
                </li>
                <li>
                  <i>02</i>
                  <b>Nourish</b>
                  <span>Apply a few drops of your favorite facial oil.</span>
                </li>
                <li>
                  <i>03</i>
                  <b>Release</b>
                  <span>Glide gently, following the map.</span>
                </li>
                <li>
                  <i>04</i>
                  <b>Breathe</b>
                  <span>Inhale into your belly. Exhale a little longer.</span>
                </li>
              </ol>
              <div className="avoid">
                <h3>Areas to avoid</h3>
                <p>
                  The points marked on the neck, the carotid artery (red) and the jugular vein (blue). Also skip acne,
                  rosacea, eczema and recent injections.
                </p>
                <p>On blood thinners, or have a bleeding disorder or other medical concern? Ask your clinician first.</p>
              </div>
            </div>
          </section>

          <section className="band" aria-labelledby="band-t">
            <h2 id="band-t">
              Not sure who to see? Start with <em>your Primary iD.</em>
            </h2>
            <p>A short set of questions online. It shows the team where to begin, in the dental chair and in the Collective.</p>
            <div className="bt">
              <a className="pill lt" href="/primary-id/">
                Build your Primary iD
              </a>
              <a href="/#inside">See what happens at your first dental visit</a>
            </div>
          </section>

          <section className="faq" id="questions" aria-labelledby="faq-t">
            <h2 id="faq-t">
              Questions, <em>answered.</em>
            </h2>
            <div>
              {questions(people).map((q) => (
                <details key={q.question} name="collective-faq">
                  <summary>{q.question}</summary>
                  <p>{q.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
      <MobileStickyCTA bookHref="/primary-id/" bookLabel="Build your Primary iD" yieldTo=".cp a.pill" />
    </>
  )
}
