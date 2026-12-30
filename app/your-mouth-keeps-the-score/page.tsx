import { LandingShell } from "@/components/landing/landing-page"

// ─────────────────────────────────────────────────────────────────────────
// /your-mouth-keeps-the-score/ : Book landing page for Dr. Tzur Gabi's
// forthcoming book "Your Mouth Keeps the Score."
//
// Authority asset, not a product page. The book launches ~12 months out;
// today's job is to build credibility and sell the oral-systemic worldview.
//
// Book = the why. Primary iD = the how.
// No email sign-up until there is somewhere for the emails to go.
// ─────────────────────────────────────────────────────────────────────────

// ─── Book JSON-LD ─────────────────────────────────────────────────────────
const BOOK_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: "Your Mouth Keeps the Score",
  alternativeName: "A New Science of the Mouth",
  url: "https://myprimaryid.com/your-mouth-keeps-the-score/",
  inLanguage: "en",
  about: "How oral health shapes energy, longevity, and whole-body wellbeing; the oral-systemic connection and the reunion of dentistry and medicine.",
  abstract:
    "The mouth is the most-visited and least-integrated part of the body. Your Mouth Keeps the Score argues that reuniting it with the rest of healthcare is one of the highest-leverage moves available in preventive medicine.",
  author: {
    "@type": "Person",
    name: "Dr. Tzur Gabi",
    jobTitle: "Prosthodontist",
    url: "https://myprimaryid.com/about/",
  },
}

export default function BookPage() {
  return (
    <LandingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BOOK_SCHEMA) }}
      />
      <style>{`
        .bookpage .book-stage { display: flex; justify-content: center; align-items: center; perspective: 2000px; }
        .bookpage .book {
          position: relative; width: 340px; height: 510px; transform-style: preserve-3d;
          transform: rotateY(-22deg) rotateX(2deg);
          transition: transform 0.8s cubic-bezier(0.4,0,0.2,1);
          filter: drop-shadow(40px 50px 70px rgba(14,34,64,0.3));
        }
        .bookpage .book:hover { transform: rotateY(-12deg) rotateX(0deg); }
        .bookpage .book .face {
          position: absolute; inset: 0; border-radius: 3px 7px 7px 3px; overflow: hidden;
          background: linear-gradient(150deg, #FFFFFF 0%, #F4EFE6 100%);
          border-right: 1px solid rgba(0,0,0,0.05);
        }
        .bookpage .book .spine {
          position: absolute; left: -16px; top: 0; width: 16px; height: 100%;
          background: linear-gradient(90deg, #08142a, var(--navy));
          transform: rotateY(-90deg); transform-origin: right center;
          display: flex; flex-direction: column; justify-content: space-between; align-items: center;
          padding: 22px 3px;
        }
        .bookpage .book .spine .s-top, .bookpage .book .spine .s-mid, .bookpage .book .spine .s-bot {
          writing-mode: vertical-rl; transform: rotate(180deg); color: #fff; text-align: center;
        }
        .bookpage .book .spine .s-top { font-family: var(--sans); font-size: 8px; letter-spacing: 0.2em; text-transform: uppercase; color: #5BC0EC; }
        .bookpage .book .spine .s-mid { font-family: var(--serif); font-size: 12px; font-weight: 700; letter-spacing: 0.02em; }
        .bookpage .book .spine .s-bot { font-family: var(--sans); font-size: 8px; letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.85; }
        .bookpage .book .pages {
          position: absolute; right: -7px; top: 4px; bottom: 4px; width: 7px; border-radius: 0 2px 2px 0;
          background: repeating-linear-gradient(180deg, #E8DFCA 0, #E8DFCA 1px, #F4EFE6 1px, #F4EFE6 2px);
        }
        .bookpage .cover-pad { padding: 34px 30px 28px; height: 100%; display: flex; flex-direction: column; }
        .bookpage .cover-eyebrow {
          font-family: var(--sans); font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase;
          font-weight: 700; color: var(--link); margin-bottom: 26px;
        }
        .bookpage .cover-title {
          font-family: var(--serif); font-weight: 700; color: var(--navy);
          font-size: 46px; line-height: 0.96; letter-spacing: -0.02em;
        }
        .bookpage .cover-band {
          margin: 14px -30px; padding: 16px 30px 18px; background: var(--navy); color: #fff;
        }
        .bookpage .cover-band .t2 {
          font-family: var(--serif); font-weight: 700; font-size: 46px; line-height: 0.96;
          letter-spacing: -0.02em; color: #fff;
        }
        .bookpage .cover-band .t2 em { color: #5BC0EC; font-style: italic; }
        .bookpage .cover-sub {
          font-family: var(--sans); font-size: 11px; line-height: 1.5; color: var(--soft);
          margin-top: 18px; font-weight: 500;
        }
        .bookpage .cover-rule { width: 76px; height: 1.5px; background: #5BC0EC; margin: auto 0 14px; }
        .bookpage .cover-author .name {
          font-family: var(--serif); font-size: 15px; font-weight: 700; color: var(--navy); letter-spacing: 0.01em;
        }
        .bookpage .cover-author .cred {
          font-family: var(--sans); font-size: 8px; letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--mute); font-weight: 700; margin-top: 5px;
        }

        .bookpage .by { margin-top: 22px; font-size: 15.5px; }
        .bookpage small { display: block; margin-bottom: 8px; font: 600 14px/1.4 var(--sans); color: var(--link); }
        .bookpage .cards span { margin-top: auto; padding-top: 16px; font: 500 13.5px/1.4 var(--sans); color: var(--mute); }
        .bookpage .parts > li { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.6fr); gap: 8px 48px; padding: 24px 0; }
        .bookpage .parts > li:last-child { border-bottom: 1px solid var(--line); }
        .bookpage .parts ul { display: grid; gap: 16px; list-style: none; }
        .bookpage .parts b { font: 600 17px/1.35 var(--sans); }
        @media (max-width: 760px) {
          .bookpage .top > div { height: auto; max-height: none; }
          .bookpage .top .pic { height: 340px; padding-top: 4px; }
          .bookpage .book { width: 210px; height: 315px; filter: drop-shadow(18px 22px 28px rgba(14,34,64,0.28)); }
          .bookpage .cover-pad { padding: 20px 18px 16px; }
          .bookpage .cover-eyebrow { margin-bottom: 14px; font-size: 7px; }
          .bookpage .cover-title, .bookpage .cover-band .t2 { font-size: 29px; }
          .bookpage .cover-band { margin: 10px -18px; padding: 10px 18px 12px; }
          .bookpage .cover-sub { margin-top: 8px; font-size: 8.5px; }
          .bookpage .cover-author .name { font-size: 11px; }
          .bookpage :is(.cred, .cover-rule) { display: none; }
          .bookpage .cover-author { margin-top: auto; }
          .bookpage .parts > li { grid-template-columns: minmax(0, 1fr); padding: 18px 0; }
        }
      `}</style>

      <div className="bookpage">
        <section className="top">
          <div>
            <div>
              <p className="eb">The book, coming soon</p>
              <h1>Your mouth keeps <em>the score.</em></h1>
              <p className="lead">The most-visited part of your body is the one the rest of medicine refuses to read. A practicing clinician’s case for why your mouth is the earliest, clearest window into your whole-body health.</p>
              <div className="acts"><a href="#inside" className="pill">See what’s inside</a></div>
              <p className="by">By <a href="/about/">Dr. Tzur Gabi</a>, prosthodontist and founder of Primary Integrative Dentistry. The book behind the <a href="/five-dimensions/">five-dimension</a> framework.</p>
            </div>
            <div className="pic glow thing">
            <div className="book-stage">
              <div className="book">
                <div className="spine">
                  <div className="s-top">A New Science of the Mouth</div>
                  <div className="s-mid">YOUR MOUTH KEEPS THE SCORE</div>
                  <div className="s-bot">Dr. Tzur Gabi</div>
                </div>
                <div className="pages"></div>
                <div className="face">
                  <div className="cover-pad">
                    <div className="cover-eyebrow">A New Science of the Mouth</div>
                    <div className="cover-title">YOUR<br />MOUTH</div>
                    <div className="cover-band">
                      <div className="t2">KEEPS<br /><em>THE</em> SCORE</div>
                    </div>
                    <div className="cover-sub">How oral health shapes your energy, your sleep, your longevity, and your whole-body wellbeing.</div>
                    <div className="cover-rule"></div>
                    <div className="cover-author">
                      <div className="name">Dr. Tzur Gabi</div>
                      <div className="cred">Founder of Primary Integrative Dentistry</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="hd">
            <h2>You see your dental team more than any other doctor. Almost no one connects that visit to <em>the rest of you.</em></h2>
            <p>Your gums talk to your heart. Your airway shapes your sleep. The bacteria in your mouth reach your gut, your brain, your bloodstream. None of it is fringe science. It is just rarely told as one story. This book tells it as one story.</p>
            <blockquote>The mouth is the most-visited and least-integrated part of the body. Reuniting it with the rest of your health may be the highest-leverage move in preventive medicine.</blockquote>
          </div>
        </section>

        <section className="sec">
          <div className="hd">
            <h2>Five dimensions. <em>One body.</em></h2>
            <p>The book is organized around the same five lenses Primary uses in the chair, each one a different layer of how your mouth shapes your whole-body health.</p>
          </div>
          <ul className="cards">
            <li>
              <small>Oral health</small>
              <h3>What bleeding gums are really telling you.</h3>
              <p>Gum disease is one of the largest sources of chronic inflammation in the whole body, and most checkups never look past the tooth.</p>
              <span>Part Two · Ch. 3</span>
            </li>
            <li>
              <small>Sleep and airway</small>
              <h3>How you breathe shapes how you heal.</h3>
              <p>The chapter most readers don't see coming: the airway is dental-diagnosable, and the first signs of trouble show up in the mouth, not the lungs.</p>
              <span>Part Two · Ch. 4</span>
            </li>
            <li>
              <small>Nutrition</small>
              <h3>The ecosystem you never see.</h3>
              <p>Seven hundred species live in your mouth, the gateway to your gut. What you eat reshapes them, and they shape everything downstream.</p>
              <span>Part Two · Ch. 5</span>
            </li>
            <li>
              <small>Family history</small>
              <h3>Your biology, not a template.</h3>
              <p>Salivary diagnostics and genetic risk are turning dentistry personal. Your DNA shapes how you inflame, heal, and respond to care.</p>
              <span>Part Two · Ch. 6</span>
            </li>
            <li>
              <small>Longevity</small>
              <h3>Why your mouth can age you faster.</h3>
              <p>Tooth loss tracks with all-cause mortality. Chronic oral inflammation accelerates aging. This is the chapter that earns the subtitle.</p>
              <span>Part Two · Ch. 7</span>
            </li>
          </ul>
          <a className="txt" href="/five-dimensions/">See the five dimensions</a>
        </section>

        <section className="sec" id="inside">
          <div className="hd">
            <h2>Four parts. Eleven chapters. <em>One argument.</em></h2>
            <p>From the 180-year-old decision that split the mouth from medicine, through the biology of the five dimensions, to a vision of care that finally puts them back together.</p>
          </div>
          <ol className="list parts">
            <li>
              <div><small>Part One</small><h3>The Mouth You Don't Know You Have</h3></div>
              <ul>
                <li><b>The 1840 Mistake</b><p>Why dentistry was separated from medicine by a faculty vote, and why your cardiologist has never asked about your gums.</p></li>
                <li><b>What Lives in Your Mouth</b><p>The oral microbiome, made readable: the gateway to the gut and the body's quietest immune conversation.</p></li>
              </ul>
            </li>
            <li>
              <div><small>Part Two</small><h3>The Five Dimensions</h3></div>
              <ul>
                <li><b>Oral Health · Sleep &amp; Airway · Nutrition</b><p>One chapter each: what the evidence actually shows, where it's settled, and where it's still emerging.</p></li>
                <li><b>Family history · Longevity &amp; Healthspan</b><p>Personalized dentistry and the oral-aging connection: the science behind your Primary iD score.</p></li>
              </ul>
            </li>
            <li>
              <div><small>Part Three</small><h3>What the Mouth Knows</h3></div>
              <ul>
                <li><b>The Smile and the Self</b><p>The most universal human signal, and where confidence, belonging, and class are quietly built or broken.</p></li>
                <li><b>A Visit That Could Save Your Life · The Honest Limits</b><p>What an integrated visit really looks like, and an unflinching tour of the controversies, told straight.</p></li>
              </ul>
            </li>
            <li>
              <div><small>Part Four</small><h3>Reuniting Mouth and Body</h3></div>
              <ul>
                <li><b>A New Architecture of Care</b><p>Why the dental chair is the best front door preventive medicine has, and what it takes to walk through it.</p></li>
                <li><b>Epilogue · The Person in the Chair</b><p>Humans deserve to be deeply cared for, and to care deeply for themselves. Where the whole argument lands.</p></li>
              </ul>
            </li>
          </ol>
        </section>

        <section className="sec">
          <div className="hd">
            <h2>For readers of <em>Outlive, Breath, and The Body Keeps the Score</em></h2>
            <p>It belongs in that conversation, and adds the part those books left out.</p>
          </div>
          <ul className="cards">
            <li><h3>The Body Keeps the Score</h3><small>van der Kolk</small><p>Argued that the body carries a story medicine refuses to read. This book makes the same case for the one part of the body you visit most.</p></li>
            <li><h3>Outlive</h3><small>Attia</small><p>Made longevity a set of decisions, not a wish. Here, the mouth becomes one of the earliest and cheapest levers you can pull.</p></li>
            <li><h3>Breath</h3><small>Nestor</small><p>Turned an overlooked function into a worldview. The airway chapter picks up exactly where that book leaves off.</p></li>
          </ul>
        </section>

        <section className="who">
          <div>
            <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
            <div className="dx">
              <h2>Written from the chair where <em>prevention fails</em></h2>
              <p>Dr. Gabi is a prosthodontist, the specialty that rebuilds mouths after everything upstream has gone wrong. His daily work is what happens when the early signals go unread for decades.</p>
              <p>He has mentored thousands of clinicians worldwide and founded Primary Integrative Dentistry to practice a different kind of care: one that starts with your whole health and works backward to your mouth. The book is the argument behind that practice.</p>
              <p><a className="txt" href="/about/">Meet Dr. Gabi</a></p>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="hd">
            <h2>The book starts it. <em>The podcast keeps it going.</em></h2>
            <p>Same name, same thesis: an ongoing conversation with the clinicians, researchers, and thinkers reconnecting the mouth to the rest of medicine. Launching alongside the book.</p>
          </div>
        </section>

        <section className="sec" id="notify">
          <div className="hd">
            <h2>The book is <em>on its way</em></h2>
            <p>Until then, start with your own mouth. A first visit reads it the way the book does.</p>
            <div className="acts">
              <a href="/book/" className="pill">Book a visit</a>
              <a href="/primary-id/" className="txt">Get your Primary iD score</a>
            </div>
          </div>
        </section>
      </div>
    </LandingShell>
  )
}
