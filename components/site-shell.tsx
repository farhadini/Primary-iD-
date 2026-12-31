/**
 * Lightweight site shell for legacy/long-form SEO pages.
 * Keeps the nav, footer, and color tokens consistent without pulling in the
 * heavy interactive homepage components.
 *
 * For routes that need richer interactivity, the existing page.tsx pattern
 * (with its own client-component nav) is the right choice. SiteShell is for
 * content pages.
 */

import Link from "next/link"
import type React from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter as SharedFooter } from "@/components/site-footer"
import { GoogleProof } from "@/components/google-rating"

export const PALETTE = {
  navy: "#0E2240",
  blue: "#24A7E0",
  /** The blue for words: the bright one is too pale to read. */
  blueText: "#147CA9",
  green: "#48C28C",
  cream: "#FEFCF9",
  warmWhite: "#FEFCF9",
  white: "#FFFFFF",
  lightBlue: "#E8F6FC",
  body: "#3A4A66",
  muted: "#5D6A7C",
  border: "rgba(14,34,64,0.12)",
  accent: "#E8985E",
} as const

export function SiteHeader({ callOnPhone = false }: { callOnPhone?: boolean } = {}) {
  return <SiteNav callOnPhone={callOnPhone} />
}

export function SiteFooter() {
  return <SharedFooter />
}

export function ArticleContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="look">
      <article className="art">{children}</article>
    </main>
  )
}

/** The opening every page shares: words on the left, one picture on the right, in the enamel panel. */
export function Hero({
  eyebrow,
  title,
  subtitle,
  action,
  image,
}: {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  /** A button and proof in the first screen, for pages people land on from Google. */
  action?: { label: string; href: string }
  /** A cut-out object, or Dr. Gabi ("cut": stands on the panel's edge). Leave it out for articles and legal pages. */
  image?: { src: string; alt: string; cut?: boolean }
}) {
  return (
    <>
      <header className={image ? "opening pictured" : "opening"}>
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1>{title}</h1>
          {subtitle && <p className="sub">{subtitle}</p>}
          {action && (
            <>
              <CTAGroup primary={action} secondary={{ label: "Call (310) 826-8260", href: "tel:+13108268260" }} />
              <p className="proof"><i aria-hidden="true">★★★★★</i> <GoogleProof /></p>
            </>
          )}
        </div>
        {image && <img className={image.cut ? "cut" : undefined} src={image.src} alt={image.alt} fetchPriority="high" />}
      </header>
      {action && (
        <blockquote>
          “As a physician myself, I highly recommend Dr. Gabi and his team for any work, regardless of complexity.”
          <cite>Ali D., MD, on Google</cite>
        </blockquote>
      )}
    </>
  )
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2>{children}</h2>
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3>{children}</h3>
}

type Cta = { label: string; href: string; external?: boolean }

export function CTAGroup({ primary, secondary }: { primary: Cta; secondary?: Cta }) {
  const out = (c: Cta) => (c.external ? { target: "_blank", rel: "noopener" } : {})
  return (
    <div className="acts">
      <a className="pill" href={primary.href} {...out(primary)}>{primary.label}</a>
      {secondary && <a className="txt" href={secondary.href} {...out(secondary)}>{secondary.label}</a>}
    </div>
  )
}

export function FAQ({
  items,
}: {
  items: Array<{ q: string; a: string; link?: { label: string; href: string } }>
}) {
  return (
    <div className="faq">
      {items.map(({ q, a, link }) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
          {link ? <a className="txt" href={link.href}>{link.label}</a> : null}
        </details>
      ))}
    </div>
  )
}
