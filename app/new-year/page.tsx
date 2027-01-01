import type { Metadata } from "next"
import { LandingShell } from "@/components/landing/landing-page"
import { SHARE_IMAGE } from "@/lib/share-image"
import "./new-year.css"

// The page behind the New Year thank you text to patients. It is reached only from
// that text, so it stays out of search.
const url = "https://myprimaryid.com/new-year/"
const title = "Happy New Year"
const description = "A short thank you to our patients, from all of us at Primary Integrative Dentistry."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { images: [SHARE_IMAGE], title: `${title} from Primary`, description, url },
  twitter: { title: `${title} from Primary`, description },
  robots: { index: false, follow: true },
}

export default function Page() {
  return (
    <LandingShell>
      <section className="newyear">
        <h1>
          Happy New Year, and <em>thank you.</em>
        </h1>
        <p>A short film for our patients, from all of us at Primary.</p>
        <video controls playsInline preload="metadata" poster="/videos/new-year/thank-you.jpg" aria-label="New Year thank you film, 25 seconds, music only">
          <source src="/videos/new-year/thank-you.mp4" type="video/mp4" />
        </video>
      </section>
    </LandingShell>
  )
}
