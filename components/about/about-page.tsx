/**
 * /about/: Dr. Tzur Gabi. The idea, the book, the companies, the podcasts,
 * the talks, the training, and how to book.
 *
 * Shares the homepage's type, colour and buttons. Everything is rendered on
 * the server and works without scripts, except the film and the logo fallback.
 */
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { YouTubeFacade } from "@/components/youtube-facade"
import { PartnerLogo } from "./partner-logo"
import "./about.css"

const SPEAKING_MAIL =
  "mailto:care@myprimaryid.com?subject=" +
  encodeURIComponent("Inviting Dr. Gabi to speak") +
  "&body=" +
  encodeURIComponent("Event:\nDate and city:\nAudience and size:\nWhat you'd like Dr. Gabi to talk about:\n")

/**
 * Caligenix and Dandy load from each company's own website for now.
 * Before this page goes live, save both files in /public/images/partners/.
 */
const COMPANIES = [
  {
    name: "Caligenix",
    role: "Co-founder",
    what: "Genetic testing for nutrition and skin.",
    href: "https://www.caligenix.com/",
    logo: "https://cdn.prod.website-files.com/60e61588acb3e156ea782eb0/60e61bbcd79827861deae80e_logo.png",
  },
  {
    name: "Avora",
    role: "Advisor",
    what: "AI that helps run a dental office.",
    href: "https://www.getavora.ai/",
    logo: "/images/partners/avora.png",
  },
  {
    name: "Dandy",
    role: "Advisor",
    what: "A digital dental lab for crowns and implants.",
    href: "https://www.meetdandy.com/",
    logo: "https://www.meetdandy.com/logos/dandy-wordmark-teal.svg",
  },
  {
    name: "Superpower",
    role: "Advisor and investor",
    what: "Blood testing across the whole body.",
    href: "https://superpower.com/",
    logo: "/images/partners/superpower.png",
  },
]

const TRAINING = [
  { where: "Tufts University", what: "Dental degree" },
  { where: "Columbia University Presbyterian Hospital", what: "Fellowship, rebuilding whole mouths" },
  { where: "USC", what: "Specialty residency in prosthodontics" },
  { where: "Brentwood, Los Angeles", what: "In practice here since 2012" },
]

function Book() {
  return (
    <div className="stage" role="img" aria-label="The cover of Your Mouth Keeps the Score by Dr. Tzur Gabi">
      <div className="bk" aria-hidden="true">
        <div className="spine" />
        <div className="pages" />
        <div className="face">
          <small>A New Science of the Mouth</small>
          <b>
            YOUR
            <br />
            MOUTH
          </b>
          <b className="band">
            KEEPS
            <br />
            <i>THE</i> SCORE
          </b>
          <p>How oral health shapes your energy, your sleep, your longevity, and your whole-body wellbeing.</p>
          <span>Dr. Tzur Gabi</span>
        </div>
      </div>
    </div>
  )
}

export function AboutPage() {
  return (
    <>
      <SiteNav callOnPhone />
      <div className="dg">
        <main>
          <section className="hero">
            <div className="hx">
              <h1>
                <span>Dr. Tzur Gabi</span>
                The dentist reconnecting your mouth <em>to the rest of you.</em>
              </h1>
              <p>Prosthodontist, author, speaker, and founder of Primary in Brentwood, Los Angeles.</p>
              <div className="bt">
                <a className="pill" href="/book/">
                  Book a visit
                </a>
                <a className="pill line" href="#speaking">
                  Invite to speak
                </a>
              </div>
            </div>
            <img src="/home/gabi.webp" width={991} height={768} alt="Dr. Tzur Gabi, smiling, in black scrubs" fetchPriority="high" />
          </section>

          <section className="idea" aria-labelledby="idea">
            <div className="vid">
              <YouTubeFacade id="6-PaAY5zcsI" title="Meet Dr. Gabi" poster="/images/stories/first-visit-wide.jpg" note="Edited photo" />
            </div>
            <div>
              <h2 id="idea">
                We built one healthcare system for the body and another for the mouth.{" "}
                <em>Biology never agreed to that.</em>
              </h2>
              <p>
                Dr.&nbsp;Gabi&rsquo;s work is putting the two back together: in a book, in new companies, on stage, and
                every day with patients.
              </p>
              <blockquote>
                &ldquo;We&rsquo;re not just treating teeth&mdash;we&rsquo;re caring for the whole person.&rdquo;
                <cite>
                  Dr. Gabi in{" "}
                  <a
                    href="https://www.thequalityedit.com/articles/primary-integrative-holistic-dentistry-dr-tzur-gabi-review"
                    target="_blank"
                    rel="noopener"
                  >
                    The Quality Edit
                  </a>
                </cite>
              </blockquote>
            </div>
          </section>

          <section className="book" id="book" aria-labelledby="bk">
            <div>
              <Book />
              <div className="tx">
                <p className="tag">The book, coming soon</p>
                <h2 id="bk">
                  Your Mouth <em>Keeps the Score</em>
                </h2>
                <p>
                  How dentistry was separated from medicine, and what your mouth can tell you about the rest of
                  your body.
                </p>
                <a className="pill" href="/your-mouth-keeps-the-score/">
                  Look inside the book
                </a>
              </div>
            </div>
          </section>

          <section className="cos" id="companies" aria-labelledby="co">
            <h2 id="co">
              Companies Dr.&nbsp;Gabi <em>founded and advises.</em>
            </h2>
            <ul>
              {COMPANIES.map((c) => (
                <li key={c.name}>
                  <a href={c.href} target="_blank" rel="noopener">
                    <span className={`lg ${c.name.toLowerCase()}`}>
                      <PartnerLogo src={c.logo} name={c.name} />
                    </span>
                    <strong>{c.role}</strong>
                    <span className="wh">{c.what}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="note">
              Dr.&nbsp;Gabi has business relationships with these companies, and Primary uses or recommends some of their
              products.
            </p>
          </section>

          <section className="pod" id="podcasts" aria-labelledby="pd">
            <h2 id="pd">
              Hear Dr.&nbsp;Gabi <em>on these podcasts.</em>
            </h2>
            <ul className="rail" tabIndex={0} aria-label="Podcasts, swipe for more">
              <li className="p1">
                <a
                  href="https://creators.spotify.com/pod/profile/team-joon/episodes/JOON-Founder-Series-Dr--Tzur-Gabi--Co-Founder-of-Caligenix-evk7c0"
                  target="_blank"
                  rel="noopener"
                >
                  <small>Out now</small>
                  <b>JOON Founder Series</b>
                  <span>On co-founding Caligenix</span>
                  <i>
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                      <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                    </svg>
                    Listen
                  </i>
                </a>
              </li>
              <li className="p2">
                <div>
                  <small>Recorded, coming in 2027</small>
                  <b>The Ultimate Dental Podcast</b>
                  <span>With Dr. David Moffet</span>
                </div>
              </li>
              <li className="p3">
                <div>
                  <small>Recorded, coming soon</small>
                  <b>Unstress Health</b>
                  <span>With Dr. Ron Ehrlich</span>
                </div>
              </li>
            </ul>
          </section>

          <section className="spk" id="speaking" aria-labelledby="sp">
            <div>
              <div>
                <h2 id="sp">
                  Invite Dr.&nbsp;Gabi <em>to speak.</em>
                </h2>
                <p>
                  Dr.&nbsp;Gabi has spent more than fifteen years teaching other dentists, thousands of them, in the U.S.
                  and abroad. The newest talk is for everyone.
                </p>
                <a className="pill" href={SPEAKING_MAIL}>
                  Ask about your event
                </a>
              </div>
              <ol>
                <li>
                  <b>Your Mouth Keeps the Score</b>
                  <span>What your mouth says about the rest of you. For any audience.</span>
                </li>
                <li>
                  <b>Whole-body dentistry</b>
                  <span>How a dental office can look after more than teeth. For dental and medical teams.</span>
                </li>
                <li>
                  <b>Rebuilding a mouth</b>
                  <span>Planning implants and full reconstructions. For dentists.</span>
                </li>
              </ol>
            </div>
          </section>

          <section className="trn" id="training" aria-labelledby="tr">
            <div className="film">
              <h2 id="tr">
                A specialist trained to <em>rebuild whole mouths.</em>
              </h2>
              <div className="photo-wrap">
                <img src="/about/dr-gabi-plan.webp" width={630} height={700} alt="Dr. Gabi talking through a plan at Primary" loading="lazy" />
                <span className="photo-note">Edited photo</span>
              </div>
            </div>
            <ol className="yrs">
              {TRAINING.map((t) => (
                <li key={t.where}>
                  <b>{t.where}</b>
                  <span>{t.what}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="qa" aria-labelledby="qa">
            <h2 id="qa">
              More about <em>Dr.&nbsp;Gabi.</em>
            </h2>
            <div>
              <details>
                <summary>What is a prosthodontist?</summary>
                <p>
                  A prosthodontist is a dentist with three or more years of extra training in restoring and replacing
                  teeth: implants, crowns, veneers, full-mouth rebuilding, and how the bite and jaw work. It is one of
                  the dental specialties recognized in the United States. The complex work a general practice often
                  refers out is planned and done here.
                </p>
              </details>
              <details>
                <summary>What does Dr.&nbsp;Gabi do most?</summary>
                <ul>
                  <li>
                    <a href="/dental-implant/">Implants and full-arch reconstruction</a>, including patients whose
                    earlier implants failed
                  </li>
                  <li>
                    <a href="/cosmetic-dentistry/">Veneers and smile design</a>, planned around how you bite
                  </li>
                  <li>
                    <a href="/second-opinion/">Second opinions</a> on a treatment plan from another office
                  </li>
                  <li>
                    <a href="/airway-sleep/">Airway and sleep screening</a>, 3D imaging and saliva testing
                  </li>
                </ul>
              </details>
              <details>
                <summary>Why do patients say &ldquo;The Dental Architect&rdquo;?</summary>
                <p>
                  &ldquo;Patients gave me the nickname. The idea is that you don&rsquo;t restore a mouth the way you fix
                  a car part. You design it the way you&rsquo;d design a structure. Each tooth is a load-bearing member
                  of a system that has to last.&rdquo;
                </p>
              </details>
              <details>
                <summary>What came before dentistry?</summary>
                <p>
                  Genetics and artificial intelligence. &ldquo;I spent years thinking about how biology encodes
                  outcomes. When I came to dentistry, I didn&rsquo;t leave that framework behind. It became the
                  lens.&rdquo;
                </p>
              </details>
              <details>
                <summary>Where can I read more?</summary>
                <ul>
                  <li>
                    <a href="/blogs/meet-dr-tzur-gabi/">A conversation with Dr.&nbsp;Gabi</a>
                  </li>
                  <li>
                    <a href="/blogs/">The Primary Journal</a>
                  </li>
                  <li>
                    <a href="/five-dimensions/">The Primary iD</a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/drgabi" target="_blank" rel="noopener">
                      Dr.&nbsp;Gabi on LinkedIn
                    </a>
                  </li>
                </ul>
              </details>
            </div>
          </section>

          <section className="end" aria-labelledby="en">
            <h2 id="en">
              Come and meet <em>Dr.&nbsp;Gabi.</em>
            </h2>
            <p>Bring a tooth that hurts, a smile you want to change, or a plan you are unsure about.</p>
            <div className="bt">
              <a className="pill" href="/book/">
                Book a visit
              </a>
              <a className="pill line" href="/primary-id/">
                Build your Primary iD
              </a>
            </div>
            <p className="note">
              Or call <a href="tel:+13108268260">(310) 826-8260</a>.<br />
              Monday to Thursday 9 to 6, Friday 9 to 5.
            </p>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  )
}
