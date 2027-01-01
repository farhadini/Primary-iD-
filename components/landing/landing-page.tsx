import type { ReactNode } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { GoogleProof } from "@/components/google-rating"
import { BreadcrumbSchema, FAQPageSchema, ServiceSchema } from "@/components/schema"
import { RequestForm } from "./request-form"
import { Film } from "./film"
import type { Heading, Landing } from "@/lib/landing/types"
import "./landing.css"

const SITE = "https://myprimaryid.com"
const TEL = "tel:+13108268260"
const MEMBER = { href: "/membership/", label: "See what membership includes" }

export const Head = ({ h }: { h: Heading }) => <>{h[0]} {h[1] ? <em>{h[1]}</em> : null}</>

/** Menu, footer and the .lp look, for pages that aren't built from the data. */
// The lines on the membership card, as on /membership/. Numbers that must not drift: $499, $3,119.
const MEMBER_CARD: [string, string][] = [
  ["Unlimited cleanings and exams", "$1,125"],
  ["A 3D scan of both jaws", "$500"],
  ["Whitening in the chair, both arches", "$450"],
  ["Oral cancer and sleep screening", "$225"],
  ["Ozone, nitrous and x-rays", "$624"],
  ["The longevity consultation", "$195"],
]

/** The membership as the special way in: the card from /membership/, with this page's line marked. */
export function Member({ m, id }: { m: { h: Heading; p: string; mine: string; alone: string; extra?: [string, string] }; id?: string }) {
  return (
    <section className="sec mem" id={id}>
      <div className="hd">
        <h2><Head h={m.h} /></h2>
        <p>{m.p}</p>
        <div className="acts">
          <a className="pill" href="/membership/">See the membership</a>
        </div>
        <p className="alone">{m.alone}</p>
      </div>
      <div className="mcard">
        <p className="eb">The Primary iD founding membership</p>
        <dl>
          {MEMBER_CARD.map(([t, v]) => (
            <div key={t} className={t === m.mine ? "mine" : undefined}><dt>{t}</dt><dd>{v}</dd></div>
          ))}
          <div className="tot"><dt>At our regular fees</dt><dd><s>$3,119</s></dd></div>
          {m.extra ? <div className="mine"><dt>{m.extra[0]}</dt><dd>{m.extra[1]}</dd></div> : null}
        </dl>
        <p className="price"><b>$499</b> a year</p>
      </div>
    </section>
  )
}

export function LandingShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav callOnPhone />
      <main className="lp">{children}</main>
      <SiteFooter />
    </>
  )
}

export function Faq({ items, heading = ["Questions people ask"] }: { items: Landing["faq"]; heading?: Heading }) {
  return (
    <section className="sec qs">
      <div className="hd"><h2><Head h={heading} /></h2></div>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q} name="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/**
 * Every service page has one shape: what you want, the film where there is one,
 * where we start, what we do, what it costs, who does it, what people ask, and a short form.
 * The words live in lib/landing/pages.ts.
 */
export function LandingPage({ page: p }: { page: Landing }) {
  const url = `${SITE}/${p.slug}/`
  const call = (
    <a className="pill" href={TEL}>Call (310) 826-8260</a>
  )
  const plan = p.kind === "plan"
  const idHref = `/primary-id/?door=${p.pathway}`
  const now = p.now ? (
        <div className="now">
          <section className="sec">
            <div className="hd"><h2><Head h={p.now.h} /></h2><p>{p.now.p}</p></div>
            <ul className="steps">{p.now.items.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.p}</p></li>)}</ul>
          </section>
        </div>
  ) : null
  return (
    <LandingShell>
      <ServiceSchema serviceType={p.name} description={p.description} url={url} />
      <FAQPageSchema questions={p.faq.map((f) => ({ question: f.q, answer: f.a }))} />
      <BreadcrumbSchema items={[{ name: "Home", url: `${SITE}/` }, { name: p.name, url }]} />

      <section className="top">
        <div>
          <div>
            <p className="eb">{p.eyebrow}</p>
            <h1><Head h={p.h1} /></h1>
            <p className="lead">{p.lead}</p>
            <div className="acts">
              {p.callFirst ? call : p.idFirst ? <a className="pill" href={idHref}>Start my Primary iD</a> : <a className="pill" href={p.book.href}>{p.book.label}</a>}
              {p.idFirst ? <a className="txt" href={p.book.href}>{p.book.label}</a> : <a className="txt" href="#ask">{p.second}</a>}
            </div>
            {p.idFirst ? <p className="idnote">A few questions about you, then your email. About two minutes to start.</p> : null}
            {plan ? null : <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>}
          </div>
          <div className="pic"><img className={p.image.kind} src={p.image.src} alt={p.image.alt} fetchPriority="high" /></div>
        </div>
      </section>

      {p.film ? <Film film={p.film} /> : null}

      {plan ? null : now}

      {p.sort ? (
        <section className="sec sort">
          <div className="hd"><h2><Head h={p.sort.h} /></h2><p>{p.sort.p}</p></div>
          <dl className="ifs">
            {p.sort.options.map((o) => <div key={o.a}><dt>{o.a}</dt><dd>{o.r}</dd></div>)}
          </dl>
        </section>
      ) : null}

{p.care ? (
            <section className="sec">
        <div className="hd"><h2><Head h={p.care.h} /></h2>{p.care.p ? <p>{p.care.p}</p> : null}</div>
        <ul className="cards">
          {p.care.items.map((x) => (
            <li key={x.t}>
              <h3>{x.t}</h3>
              <p>{x.p}</p>
              {x.href ? <a className="txt" href={x.href}>{x.link}</a> : null}
            </li>
          ))}
        </ul>
      </section>
      ) : null}

      {plan ? now : null}

      {p.member ? (
        <Member m={p.member} />
      ) : (
      <section className="sec cost">
        <div className="hd">
          <h2><Head h={p.cost.h} /></h2>
          <p>{p.cost.p}</p>
          <div className="acts"><a className="txt" href={(p.cost.link ?? MEMBER).href}>{(p.cost.link ?? MEMBER).label}</a></div>
        </div>
        <dl className="rows">
          {p.cost.rows.map((r) => (
            <div key={r.t}><dt>{r.t}{r.p ? <small>{r.p}</small> : null}</dt><dd>{r.v}</dd></div>
          ))}
        </dl>
      </section>
      )}

      <section className="who">
        <div>
          {p.who.image ? (
            <div className="photo-wrap">
              <img className="photo" src={p.who.image} alt="Dr. Tzur Gabi" loading="lazy" />
            </div>
          ) : (
            <img src="/home/gabi.webp" alt="Dr. Tzur Gabi" loading="lazy" />
          )}
          <div className="dx">
            <h2><Head h={p.who.h} /></h2>
            <p>{p.who.p}</p>
            {p.who.quote ? <blockquote>“{p.who.quote.text}”<cite>{p.who.quote.name}</cite></blockquote> : null}
            <p><a className="txt" href="/about/">Meet Dr. Gabi</a></p>
          </div>
        </div>
      </section>

      <Faq items={p.faq} />

      {p.idFirst ? (
        <section className="sec idend" id="ask">
          <h2>Start with <em>your Primary iD.</em></h2>
          <p>A few questions about you, then your email. Dr. Gabi reads your answers before he meets you.</p>
          <div className="acts">
            <a className="pill" href={idHref}>Start my Primary iD</a>
            <a className="txt" href={p.book.href}>{p.book.label}</a>
            <a className="txt" href={TEL}>Call (310) 826-8260</a>
          </div>
        </section>
      ) : (
      <section className="sec ask" id="ask">
        <div className="hd">
          <h2><Head h={p.ask.h} /></h2>
          <p>{p.ask.p}</p>
          <div className="acts">
            {p.callFirst ? <a className="txt" href={TEL}>Or call (310) 826-8260 now</a> : <a className="txt" href={p.book.href}>Or pick a time yourself</a>}
          </div>
        </div>
        <RequestForm page={p.slug} pathway={p.pathway} {...p.ask.form} />
      </section>
      )}
    </LandingShell>
  )
}
