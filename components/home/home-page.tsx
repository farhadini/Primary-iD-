/**
 * The homepage: hero, reviews, "Your health, read from your mouth", eight short
 * lessons, the body, the first visit, membership, Dr. Gabi, the closing film.
 *
 * Rendered on the server so search engines read all of it. The empty containers
 * (#shelf, #map, #mom and so on) are filled by behavior.js once the page loads.
 */
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { GoogleRatedBy } from "@/components/google-rating"
import { Collective } from "./collective"
import { HomeBehavior } from "./home-behavior"
import "./home.css"
import "./phone.css"

export function HomePage() {
  return (
    <>
      <SiteNav callOnPhone />
      <div className="hp">
        <main>
          <div className="hero">
            <picture>
              <source media="(max-width:500px)" srcSet="/home/hero-phone.webp" />
              <img className="still" src="/home/hero-wide.webp" alt="" fetchPriority="high" />
            </picture>
            <video autoPlay muted loop playsInline aria-hidden="true">
              <source src="/home/hero-phone.mp4" type="video/mp4" media="(max-width:500px)" />
              <source src="/home/hero-wide.mp4" type="video/mp4" />
            </video>
            <div className="cx">
              <p className="loc">Integrative dentist in Brentwood, Los Angeles</p>
              <h1>
                Dentistry reimagined to see <em>the whole you.</em>
              </h1>
              <div className="bt">
                <a className="pill" href="/book/">
                  Book a visit
                </a>
                <a href="/five-dimensions/">See how the Primary iD works</a>
              </div>
            </div>
          </div>
          <p className="pain">
            <a href="/emergency-dentist/">In pain today?</a>
            <a href="tel:+13108268260">
              Call us now<b> (310) 826-8260</b>
            </a>
          </p>
          <section className="rev" aria-labelledby="rv">
            <h2 id="rv">
              Rated <em><GoogleRatedBy /></em> patients on Google.
            </h2>
            <div className="rail">
              <div className="trk">
                <figure>
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I called for an emergency and Dr. Tzur saw me right away. He was so comforting through
                    the whole experience and completely changed how I feel about going in. I could not
                    recommend a better doctor and team to take care of your smile.”
                  </blockquote>
                  <figcaption>
                    Sivan T.<span>Came in for an emergency</span>
                  </figcaption>
                </figure>
                <figure>
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I have been treated by Dr. Gabi and his team for two years, for everything from cleanings
                    to crowns and implants, with excellent results. As a physician myself, I highly recommend
                    Dr. Gabi and his team for any work, regardless of complexity.”
                  </blockquote>
                  <figcaption>
                    Ali D., MD<span>Physician patient</span>
                  </figcaption>
                </figure>
                <figure>
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I really enjoyed how personable Dr. Gabi is. He genuinely listens and is never rushed. He
                    gave me the most thorough cleaning I have ever had, and his office and staff are lovely.”
                  </blockquote>
                  <figcaption>
                    Sarah H.<span>New patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I called for an emergency and Dr. Tzur saw me right away. He was so comforting through
                    the whole experience and completely changed how I feel about going in. I could not
                    recommend a better doctor and team to take care of your smile.”
                  </blockquote>
                  <figcaption>
                    Sivan T.<span>Came in for an emergency</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I have been treated by Dr. Gabi and his team for two years, for everything from cleanings
                    to crowns and implants, with excellent results. As a physician myself, I highly recommend
                    Dr. Gabi and his team for any work, regardless of complexity.”
                  </blockquote>
                  <figcaption>
                    Ali D., MD<span>Physician patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I really enjoyed how personable Dr. Gabi is. He genuinely listens and is never rushed. He
                    gave me the most thorough cleaning I have ever had, and his office and staff are lovely.”
                  </blockquote>
                  <figcaption>
                    Sarah H.<span>New patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I called for an emergency and Dr. Tzur saw me right away. He was so comforting through
                    the whole experience and completely changed how I feel about going in. I could not
                    recommend a better doctor and team to take care of your smile.”
                  </blockquote>
                  <figcaption>
                    Sivan T.<span>Came in for an emergency</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I have been treated by Dr. Gabi and his team for two years, for everything from cleanings
                    to crowns and implants, with excellent results. As a physician myself, I highly recommend
                    Dr. Gabi and his team for any work, regardless of complexity.”
                  </blockquote>
                  <figcaption>
                    Ali D., MD<span>Physician patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I really enjoyed how personable Dr. Gabi is. He genuinely listens and is never rushed. He
                    gave me the most thorough cleaning I have ever had, and his office and staff are lovely.”
                  </blockquote>
                  <figcaption>
                    Sarah H.<span>New patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I called for an emergency and Dr. Tzur saw me right away. He was so comforting through
                    the whole experience and completely changed how I feel about going in. I could not
                    recommend a better doctor and team to take care of your smile.”
                  </blockquote>
                  <figcaption>
                    Sivan T.<span>Came in for an emergency</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I have been treated by Dr. Gabi and his team for two years, for everything from cleanings
                    to crowns and implants, with excellent results. As a physician myself, I highly recommend
                    Dr. Gabi and his team for any work, regardless of complexity.”
                  </blockquote>
                  <figcaption>
                    Ali D., MD<span>Physician patient</span>
                  </figcaption>
                </figure>
                <figure aria-hidden="true">
                  <i role="img" aria-label="5 out of 5 stars">
                    ★★★★★
                  </i>
                  <blockquote>
                    “I really enjoyed how personable Dr. Gabi is. He genuinely listens and is never rushed. He
                    gave me the most thorough cleaning I have ever had, and his office and staff are lovely.”
                  </blockquote>
                  <figcaption>
                    Sarah H.<span>New patient</span>
                  </figcaption>
                </figure>
              </div>
            </div>
            <a
              className="all"
              href="https://www.google.com/search?q=Primary+Integrative+Dentistry+by+Dr.+Tzur+Gabi"
              target="_blank"
              rel="noopener"
            >
              Read the reviews on Google
            </a>
          </section>
          <section className="panel" id="visit" aria-labelledby="t">
            <p className="eyebrow">New patients · Your first visit</p>
            <h2 id="t">
              Your health, read <em>from your mouth.</em>
            </h2>
            <div className="hd" id="hd">
              <div className="fr">
                <video
                  data-near="1"
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster="/images/visit/person-poster.webp"
                  aria-label="A woman in profile. A light passes across her and shows her teeth, jaw, spine and brain, then she turns to us and smiles."
                >
                  <source src="/home/person-720.mp4" type="video/mp4" />
                </video>
              </div>
              <svg viewBox="0 0 960 560" aria-hidden="true">
                <path
                  className="ld"
                  pathLength="1"
                  d="M312.6 293.5 L192 293.5"
                  stroke="#24A7E0"
                  style={{ animationDelay: "0.61s" }}
                />
                <path
                  className="ld"
                  pathLength="1"
                  d="M382.8 271.9 L330 410 L192 410"
                  stroke="#D4B584"
                  style={{ animationDelay: "1.02s" }}
                />
                <path
                  className="ld"
                  pathLength="1"
                  d="M463.8 317.8 L560 250 L768 250"
                  stroke="#7B68EE"
                  style={{ animationDelay: "1.5s" }}
                />
                <path
                  className="ld"
                  pathLength="1"
                  d="M512.4 474.4 L768 474.4"
                  stroke="#D97757"
                  style={{ animationDelay: "1.79s" }}
                />
                <circle
                  className="pu"
                  cx="312.6"
                  cy="293.5"
                  r="6"
                  stroke="#24A7E0"
                  style={{ animationDelay: "0.61s" }}
                />
                <circle cx="312.6" cy="293.5" r="5.5" fill="#24A7E0" stroke="#fff" strokeWidth={2} />
                <circle
                  className="pu"
                  cx="382.8"
                  cy="271.9"
                  r="6"
                  stroke="#D4B584"
                  style={{ animationDelay: "1.02s" }}
                />
                <circle cx="382.8" cy="271.9" r="5.5" fill="#D4B584" stroke="#fff" strokeWidth={2} />
                <circle
                  className="pu"
                  cx="463.8"
                  cy="317.8"
                  r="6"
                  stroke="#7B68EE"
                  style={{ animationDelay: "1.5s" }}
                />
                <circle cx="463.8" cy="317.8" r="5.5" fill="#7B68EE" stroke="#fff" strokeWidth={2} />
                <circle
                  className="pu"
                  cx="512.4"
                  cy="474.4"
                  r="6"
                  stroke="#D97757"
                  style={{ animationDelay: "1.79s" }}
                />
                <circle cx="512.4" cy="474.4" r="5.5" fill="#D97757" stroke="#fff" strokeWidth={2} />
              </svg>
              <button
                className="call l"
                data-k="white"
                style={{ "--c": "#24A7E0", right: "80.2%", top: "52.4%" }}
              >
                <span className="dot" />
                <span>
                  <b>Beauty &amp; cosmetic</b>
                  <i>shade · alignment · smile line</i>
                </span>
              </button>
              <button
                className="call l"
                data-k="gums"
                style={{ "--c": "#D4B584", right: "80.2%", top: "73.2%" }}
              >
                <span className="dot" />
                <span>
                  <b>Oral health</b>
                  <i>gums · enamel · breath</i>
                </span>
              </button>
              <button
                className="call r"
                data-k="airway"
                style={{ "--c": "#7B68EE", left: "80%", top: "44.6%" }}
              >
                <span className="dot" />
                <span>
                  <b>Airway &amp; grinding</b>
                  <i>airway · bite · wear</i>
                </span>
              </button>
              <button
                className="call r"
                data-k="longevity"
                style={{ "--c": "#D97757", left: "80%", top: "84.7%" }}
              >
                <span className="dot" />
                <span>
                  <b>Longevity</b>
                  <i>inflammation · heart · metabolism</i>
                </span>
              </button>
            </div>
            <div className="calls">
              <button className="call l" data-k="white" style={{ "--c": "#24A7E0" }}>
                <span className="dot" />
                <span>
                  <b>Beauty &amp; cosmetic</b>
                  <i>shade · alignment · smile line</i>
                </span>
              </button>
              <button className="call l" data-k="gums" style={{ "--c": "#D4B584" }}>
                <span className="dot" />
                <span>
                  <b>Oral health</b>
                  <i>gums · enamel · breath</i>
                </span>
              </button>
              <button className="call r" data-k="airway" style={{ "--c": "#7B68EE" }}>
                <span className="dot" />
                <span>
                  <b>Airway &amp; grinding</b>
                  <i>airway · bite · wear</i>
                </span>
              </button>
              <button className="call r" data-k="longevity" style={{ "--c": "#D97757" }}>
                <span className="dot" />
                <span>
                  <b>Longevity</b>
                  <i>inflammation · heart · metabolism</i>
                </span>
              </button>
            </div>
            <div className="idp" aria-hidden="true">
              <b>PRIMARY iD</b>
              <span className="bar">
                <span>
                  <i style={{ "--c": "#D4B584", animationDelay: "1.02s" }} />
                </span>
                <span>
                  <i style={{ "--c": "#7B68EE", animationDelay: "1.5s" }} />
                </span>
                <span>
                  <i style={{ "--c": "#48C28C", animationDelay: "1.64s" }} />
                </span>
                <span>
                  <i style={{ "--c": "#E8985E", animationDelay: "1.72s" }} />
                </span>
                <span>
                  <i style={{ "--c": "#D97757", animationDelay: "1.79s" }} />
                </span>
              </span>
              <span className="st">
                <em className="a">Reading your mouth</em>
                <em className="b">Baseline ready</em>
              </span>
            </div>
            <div className="go">
              <a className="pill" href="/book/">
                Book your first visit
              </a>
              <button className="txt" id="down">
                See what your mouth can tell you
              </button>
            </div>
          </section>
          <section className="learn" id="learn" aria-labelledby="w">
            <div className="hdr">
              <h2 id="w">
                What do you want to <em>feel better about?</em>
              </h2>
              <div className="mine">
                <div className="k">
                  <span>Your Primary iD</span>
                  <button id="start" hidden>
                    See where we’d start
                  </button>
                </div>
                <div className="dims" id="dims" />
              </div>
            </div>
            <div className="pick">
              <div className="names" id="names" role="group" aria-label="Jump to a topic" />
              <div className="pn">
                <button id="prev" aria-label="Previous">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <button id="next" aria-label="Next">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="shelf" id="shelf" />
            <div className="play" id="play">
              <div className="scene" id="scene">
                <div id="pic" />
                <button className="back" id="back">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                  All eight
                </button>
                <span className="ill">Illustration</span>
                <div className="drag">
                  <div>
                    <span id="from" />
                    <span id="to" />
                  </div>
                  <input type="range" id="rg" min="0" max="1000" defaultValue="0" />
                </div>
              </div>
              <div className="tell deep" id="tell" aria-live="polite" />
            </div>
            <div id="sum" />
          </section>
          <section className="whole" id="whole" aria-labelledby="b">
            <div>
              <h2 id="b">
                Your mouth is connected to <em>the rest of you.</em>
              </h2>
              <p className="lead">Tap a place to see how, and who here can help.</p>
              <p className="cue">Swipe to see each connection.</p>
              <ul className="deck" id="places" tabIndex={0} aria-labelledby="b" />
              <div className="map" id="map">
                <div className="fig">
                  <div className="in">
                    <div id="bod" />
                    <div id="lits" />
                    <svg viewBox="0 0 300 400" preserveAspectRatio="none" id="thread" aria-hidden="true" />
                    <div id="stops" />
                  </div>
                </div>
                <div className="side">
                  <div className="tabs">
                    <button data-t="0" aria-pressed="true">
                      What it connects to
                    </button>
                    <button data-t="1" aria-pressed="false">
                      What you carry
                    </button>
                  </div>
                  <div id="info" aria-live="polite" />
                </div>
              </div>
            </div>
          </section>
          <section className="visit" id="inside" aria-labelledby="v">
            <h2 id="v">
              What happens <em>when you come in.</em>
            </h2>
            <p className="sub">Tell us one thing, and follow it through your first visit.</p>
            <p className="cue">Swipe through your first visit.</p>
            <ul className="deck" id="visit-steps" tabIndex={0} aria-labelledby="v">
              <li>
                <img src="/home/hero-wide.webp" alt="" loading="lazy" style={{ objectPosition: "74% 50%" }} />
                <div>
                  <small>Step 1 of 4</small>
                  <h3>
                    Tell us <em>why you’re coming in.</em>
                  </h3>
                  <p>
                    It can be as simple as “my gums bleed.” We read it before you arrive, so you never start from
                    zero.
                  </p>
                </div>
              </li>
              <li>
                <img src="/home/visit-scan.webp" alt="" loading="lazy" style={{ objectPosition: "50% 45%" }} />
                <div>
                  <small>Step 2 of 4</small>
                  <h3>
                    We look closely, <em>and you see it too.</em>
                  </h3>
                  <p>
                    Close-up photos, a gum check, an oral cancer check, and a 3D scan with the full visit.
                  </p>
                </div>
              </li>
              <li>
                <img
                  src="/images/stories/gabi-with-patient.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "42% 50%" }}
                />
                <div>
                  <small>Step 3 of 4</small>
                  <h3>
                    Dr. Gabi shows you <em>what’s going on.</em>
                  </h3>
                  <p>
                    For example, you might think you brush too hard. Dr. Gabi may see deeper gaps around your back
                    teeth, where the bleeding starts.
                  </p>
                </div>
              </li>
              <li>
                <img
                  src="/images/stories/story-peter.jpg"
                  alt=""
                  loading="lazy"
                  style={{ objectPosition: "56% 14%" }}
                />
                <div>
                  <small>Step 4 of 4</small>
                  <h3>
                    You leave with <em>one clear plan.</em>
                  </h3>
                  <p>What to do first, what can wait, and what we keep an eye on.</p>
                  <a className="pill" href="/book/">
                    Book your first visit
                  </a>
                </div>
              </li>
            </ul>
            <div className="mom" id="mom" />
            <div className="vis">
              <div className="film" id="film" />
              <div className="vt" id="vt" aria-live="polite" />
            </div>
          </section>
          <section className="end">
            <div className="ways">
              <h3>
                Three ways <em>to come in.</em>
                <a className="tl" href="/new-patient/">
                  See what a first visit includes
                </a>
              </h3>
              <a href="/book/?way=insurance">
                <b>With your insurance</b>
                <p>We take PPO plans. The full visit is billed to your plan.</p>
                <u>Book with insurance</u>
              </a>
              <a href="/book/?way=member">
                <b>As a member, $499 a year</b>
                <p>No insurance needed. Your first visit and 3D scan are included, with unlimited cleanings and exams.</p>
                <u>Book as a member</u>
              </a>
              <a href="/book/?way=express">
                <b>Express Visit, $99</b>
                <p>
                  Photos, a gum check and time with Dr. Gabi, with x-rays if you need them. The 3D scan isn’t
                  included.
                </p>
                <u>Book an Express Visit</u>
              </a>
            </div>
          </section>
          <section className="mem" id="member" aria-labelledby="y">
            <div>
              <div>
                <div className="mt1">
                  <h2 id="y">
                    All of this, in one membership. <em>$499 a year.</em>
                  </h2>
                  <p className="ld2">
                    Everything on the card is included. If you have insurance, we bill it first.
                  </p>
                  <a className="pill" href="/membership/">
                    See the membership
                  </a>
                </div>
                <div className="mp">
                  <h3>If you need more, you pay less for it</h3>
                  <dl>
                    <div>
                      <dt>Fillings, bonding and crowns</dt>
                      <dd>25% off</dd>
                    </div>
                    <div>
                      <dt>Gum treatment, veneers, night guards</dt>
                      <dd>20% off</dd>
                    </div>
                    <div>
                      <dt>Implants and sleep appliances</dt>
                      <dd>15% off</dd>
                    </div>
                    <div>
                      <dt>Clear aligners</dt>
                      <dd>10% off</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <div className="halo">
                <div className="card" id="card">
                  <ul>
                    <li>
                      <span>
                        <small>For whiter teeth</small>
                        <b>Whitening in the chair</b>
                      </span>
                      <span>$450</span>
                    </li>
                    <li>
                      <span>
                        <small>For your gums and breath</small>
                        <b>Unlimited cleanings and exams</b>
                      </span>
                      <span>$1,125</span>
                    </li>
                    <li>
                      <span>
                        <small>For your jaw and airway</small>
                        <b>A 3D scan of both jaws</b>
                      </span>
                      <span>$500</span>
                    </li>
                    <li>
                      <span>
                        <small>For your sleep, and peace of mind</small>
                        <b>Sleep and oral cancer screening</b>
                      </span>
                      <span>$225</span>
                    </li>
                    <li>
                      <span>
                        <small>For your heart and blood sugar</small>
                        <b>A longevity consultation</b>
                      </span>
                      <span>$195</span>
                    </li>
                    <li>
                      <span>
                        <small>When you need it</small>
                        <b>Ozone, nitrous and x-rays</b>
                      </span>
                      <span>$624</span>
                    </li>
                    <li>
                      <span>
                        <small>For the whole of you</small>
                        <b>Your Primary iD, scored again</b>
                      </span>
                      <span className="on2">Included</span>
                    </li>
                  </ul>
                  <div className="sm">
                    <span>A year of it at our regular fees</span>
                    <b id="tot">$3,119</b>
                  </div>
                  <div className="pay">
                    <span>
                      As a member<small>Not insurance.</small>
                    </span>
                    <b>
                      $499<i> / year</i>
                    </b>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="doc" aria-labelledby="dg">
            <div>
              <img
                src="/home/gabi.webp"
                alt="Dr. Tzur Gabi, prosthodontist and founder of Primary"
                loading="lazy"
              />
              <div className="dx">
                <h2 id="dg">
                  Meet the dentist pioneering <em style={{ whiteSpace: "nowrap" }}>oral-systemic care.</em>
                </h2>
                <p>
                  That means looking after your mouth as part of your whole body. Dr. Tzur Gabi is a
                  prosthodontist, in practice in Brentwood since 2012, and has taught thousands of other
                  dentists.
                </p>
                <blockquote>“You don’t restore a mouth the way you fix a car part.”</blockquote>
                <a className="pill" href="/about/">
                  Meet Dr. Gabi
                </a>
              </div>
            </div>
            <Collective />
          </section>
          <section className="fin" aria-labelledby="fn">
            <h2 id="fn">
              Most people have never had someone look at their health <em>the way we do.</em>
            </h2>
            <div className="ply" id="ply">
              <video
                preload="none"
                playsInline
                poster="/videos/your-mouth-your-story-poster.webp"
                aria-label="Your mouth, your story: a scripted film about a dental visit that asks about sleep, food and family"
              >
                <source src="/videos/your-mouth-your-story.webm" type="video/webm" />
                <source src="/videos/your-mouth-your-story.mp4" type="video/mp4" />
              </video>
              <button aria-label="Play the film, 41 seconds, with sound">
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d="M8 5.5v13l11-6.5z" fill="#0E2240" />
                  </svg>
                </span>
                <span>
                  <b>Your mouth, your story</b>
                  <small>0:41 with sound</small>
                </span>
              </button>
            </div>
            <a className="pill" href="/book/">
              Book a visit
            </a>
          </section>
        </main>
      </div>
      <SiteFooter />
      <HomeBehavior />
    </>
  )
}
