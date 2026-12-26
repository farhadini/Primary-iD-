/** /team/: the team, the specialty providers and what we commit to. Every card is the same size. Dr. Gabi's own page is /about/. */
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { PEOPLE } from "@/components/collective/people"
import { COMMITMENTS, HABITS, TEAM } from "./people"
import "@/components/about/about.css"
import "./team.css"

function Card({ name, role, line, photo }: { name: string; role: string; line: string; photo?: string }) {
  return (
    <li>
      {photo ? (
        <img src={photo} width={800} height={1000} alt={name} loading="lazy" />
      ) : (
        <span className="ini" aria-hidden="true">
          {name[0]}
        </span>
      )}
      <h3>{name}</h3>
      <small>{role}</small>
      <p>{line}</p>
    </li>
  )
}

export function TeamPage() {
  return (
    <>
      <SiteNav callOnPhone />
      <div className="dg tm">
        <main>
          <header className="top">
            <h1>
              We take care of each other, so we can <em>take care of you.</em>
            </h1>
            <p>
              We look after our own health first, because we can’t help you with yours if we ignore ours. This is who we
              are and what we commit to as a team.
            </p>
          </header>

          <section className="all" aria-labelledby="team">
            <h2 id="team">Our team</h2>
            <p className="sub">In the order you are likely to meet us.</p>
            <ul>
              {TEAM.map((p) => (
                <Card key={p.name} {...p} />
              ))}
              <li className="say">
                <p>Some of us are part of your visit before you ever walk in.</p>
              </li>
            </ul>
          </section>

          <section className="all" aria-labelledby="spec">
            <h2 id="spec">Our specialty providers</h2>
            <p className="sub">
              Your jaw, neck and muscles work with your teeth. These are the providers we work with when you need more
              than dentistry. Together we are the Primary Collective.
            </p>
            <ul>
              {PEOPLE.map((p) => (
                <Card key={p.name} {...p} />
              ))}
            </ul>
            <a className="pill line" href="/collective/">
              How the Collective works
            </a>
          </section>

          <section className="vow" aria-labelledby="vow">
            <div>
              <h2 id="vow">
                What we are <em>committed to.</em>
              </h2>
              <p className="sub">
                Every Friday we sit down together and look at what went well, what didn’t and what we can do better. These
                six rules are what we hold each other to.
              </p>
              <div className="two">
                {COMMITMENTS.map((c) => (
                  <div key={c.title}>
                    <h3>{c.title}</h3>
                    <dl>
                      {c.items.map(([t, d]) => (
                        <div key={t}>
                          <dt>{t}</dt>
                          <dd>{d}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="why" aria-labelledby="why">
            <div>
              <h2 id="why">What that means for you</h2>
              <p>
                Too many people go from one office to the next, telling their story again each time, and nobody hears all
                of it. We built Primary so your whole story is heard, written down and part of your care from then on.
              </p>
            </div>
            <dl>
              {HABITS.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="end" aria-labelledby="en">
            <h2 id="en">
              Come and <em>meet us.</em>
            </h2>
            <p>Bring a tooth that hurts, a smile you want to change, or a plan you are unsure about.</p>
            <div className="bt">
              <a className="pill" href="/book/">
                Book a visit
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
