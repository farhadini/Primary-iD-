/**
 * /collective/ : the people who work alongside Dr. Gabi.
 *
 * A direct build of Farhad's own page design (Asset Map BRD-104,
 * https://claude.ai/artifact/KU7psSU3N3oz9Vy8wUTixS): same sections, order,
 * words and movement. That design is laptop only; the phone layout is added in
 * collective.css. Craniosacral (Sarah) was added on Farhad's word, 25 Dec 2026.
 */
import type { Person } from "./people"
import { CollectiveHeader, Reveal } from "./header"
import { Opening } from "./opening"
import { Team } from "./team"
import { Steps } from "./steps"
import "./collective.css"

export type PublicPerson = Omit<Person, "photo">

const PHONE = "(310) 826-8260"
const TEL = "tel:+13108268260"

const SCORES = [
  ["Oral health", 75, "#D4B584"],
  ["Sleep & airway", 69, "#7B68EE"],
  ["Nutrition", 75, "#48C28C"],
  ["Family history", 68, "#E8985E"],
  ["Longevity", 73, "#D97757"],
] as const

/** Answers still to be confirmed are shown as such, and are left out of the search data. */
export function questions(people: PublicPerson[]): { question: string; answer: string; open?: boolean }[] {
  const [acu, chiro, cranio, jr] = people
  return [
    { question: "Do I need to be a Primary dental patient?", answer: "To confirm.", open: true },
    {
      question: "Is the Collective part of the membership?",
      answer: "Collective sessions are booked separately from the membership.",
    },
    { question: "Do you take insurance, HSA or FSA?", answer: "To confirm, per service.", open: true },
    {
      question: "Who is in the Collective?",
      answer: `${acu.name}, practices acupuncture and East Asian medicine. ${chiro.name}, practices chiropractic. ${cranio.name} practices craniosacral therapy. ${jr.name} is a performance coach who works with members who are ready to go further.`,
    },
    {
      question: "What happens at a first session?",
      answer:
        "Your clinician starts with your history and what you are hoping for, examines the area, and explains what they suggest before anything begins.",
    },
    { question: "How do I book?", answer: `Call us at ${PHONE}, or use Book a session at the top of this page.` },
  ]
}

function Bars({ numbers }: { numbers?: boolean }) {
  return (
    <dl className="bars">
      {SCORES.map(([n, v, c]) => (
        <div key={n}>
          <dt>{n}</dt>
          <dd>
            <span>
              <i style={{ width: `${v}%`, background: c }} />
            </span>
            {numbers && v}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function CollectivePage({ people }: { people: PublicPerson[] }) {
  const [acu, chiro, , jr] = people
  const full = (p: PublicPerson) => p.name.split(",")[0]
  // Surnames come from the sealed file: this repo is public.
  const videos = [
    `${acu.short} on the jaw`,
    `${chiro.short} on posture`,
    "A first facial therapy session",
    "The gua sha ritual, step by step",
  ]
  return (
    <div className="cp">
      <CollectiveHeader tel={TEL} />
      <Reveal />
      <main>
        <Opening
          tel={TEL}
          acu={acu.name}
          chiro={chiro.short}
          scores={
            <>
              <div className="hd">
                <small>PRIMARY iD</small>
                <strong>72</strong>
              </div>
              <Bars />
              <span className="mono">Alex Rivera · directional, not a diagnosis</span>
            </>
          }
        />

        <section className="who" id="people" aria-labelledby="who-t">
          <div className="in-w rv">
            <p className="eye">THE COLLECTIVE</p>
            <h2 id="who-t">
              The people behind <em>your care.</em>
            </h2>
            <p className="lead">
              Clinicians and a performance coach who work alongside Dr. Tzur Gabi, prosthodontist, in the same rooms and on
              the same record.
            </p>
            <Team people={people} />
          </div>
        </section>

        <section className="how" id="how" aria-labelledby="how-t">
          <Steps
            title={
              <h2 id="how-t">
                From your first visit to <em>your daily ritual.</em>
              </h2>
            }
          >
            <article className="rv">
              <i className="no">01</i>
              <h3>Start with your Primary iD</h3>
              <p>
                Take the Primary iD online or at the front desk, or simply call us. It tells the team what to look at first,
                in the dental chair and in the Collective. Already have recent blood work or a body scan? Bring it, and it
                goes on the same record.
              </p>
              <div className="fig score">
                <div>
                  <small>PRIMARY iD · ALEX RIVERA</small>
                  <strong>72</strong>
                  <span className="mono">Directional, not a diagnosis</span>
                </div>
                <Bars numbers />
              </div>
            </article>
            <article className="rv">
              <i className="no">02</i>
              <h3>Your first session</h3>
              <p>
                Your clinician starts with your history and what you are hoping for, examines the area, and explains what they
                suggest before anything begins.
              </p>
              <div className="fig photo">
                <img
                  src="/api/collective-page/jaw/"
                  alt="Fine acupuncture needles along a relaxed woman's jaw"
                  loading="lazy"
                />
                <b>Masseter · temporalis</b>
                <span className="mono">Stand-in photo</span>
              </div>
            </article>
            <article className="rv">
              <i className="no">03</i>
              <h3>One plan, one team</h3>
              <p>
                Dr. Gabi’s team and the Collective work from the same record, so your dentist knows what your acupuncturist
                found, and the other way round.
              </p>
              <div className="fig plan">
                <div>
                  <small>CARE PLAN · ALEX RIVERA · EXAMPLE</small>
                  <span>Shared record</span>
                </div>
                <ul>
                  <li>
                    Night guard fitting <span>Dr. Tzur Gabi</span>
                  </li>
                  <li>
                    Acupuncture for the jaw muscles <span>{full(acu)}</span>
                  </li>
                  <li>
                    Neck and posture assessment <span>{full(chiro)}</span>
                  </li>
                  <li>
                    Performance coaching, with the full record handed over <span>{jr.name}</span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="rv">
              <i className="no">04</i>
              <h3>Between sessions</h3>
              <p>
                You go home with the Collective’s gift box: a gua sha tool, the daily ritual card and a map of where to glide
                and where not to.
              </p>
              <div className="fig box">
                <img
                  src="/collective/gift-box.webp"
                  alt="The Primary gift box, open, with the daily ritual card and a gua sha tool"
                  loading="lazy"
                />
              </div>
            </article>
          </Steps>
        </section>

        <section className="room" aria-labelledby="room-t">
          <div className="in-w rv">
            <p className="eye">IN THE ROOM</p>
            <h2 id="room-t">
              What a session <em>actually feels like.</em>
            </h2>
            <ul>
              {videos.map((v) => (
                <li key={v}>
                  <b>{v}</b>
                  <div>Video to come</div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band" aria-labelledby="band-t">
          <div className="in-w rv">
            <div>
              <h2 id="band-t">
                Start with <em>your Primary iD.</em>
              </h2>
              <p>A short assessment online. It shows the team where to begin, in the chair and in the Collective.</p>
            </div>
            <a className="btn white" href="/primary-id/">
              Build your Primary iD
            </a>
          </div>
        </section>

        <section className="faq" id="questions" aria-labelledby="faq-t">
          <div className="rv">
            <p className="eye">QUESTIONS</p>
            <h2 id="faq-t">
              Questions, <em>answered.</em>
            </h2>
            {questions(people).map((q) => (
              <details key={q.question} name="collective-faq">
                <summary>{q.question}</summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="in-w">
          <div>
            <span className="logo">
              <img src="/collective/logo-light.webp" alt="Primary" width={124} height={21} />
              <b>COLLECTIVE</b>
            </span>
            <address>
              11980 San Vicente Blvd, Suite 902
              <br />
              Los Angeles, CA 90049
            </address>
          </div>
          <div className="fl">
            <a href="/">myprimaryid.com</a>
            <a href={TEL}>{PHONE}</a>
            <span>© 2026 Primary Integrative Dentistry</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
