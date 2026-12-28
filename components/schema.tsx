/**
 * JSON-LD schema components for Primary Integrative Dentistry.
 *
 * Each component renders a <script type="application/ld+json"> tag containing
 * a typed structured-data object. Add to the relevant page (or layout) tree
 * and Google's crawler will index the data for rich results.
 *
 * Practice info: keep in sync with CLAUDE.md.
 */

import type React from "react"
import { getGoogleRating } from "@/lib/google-rating"
import { TEAM } from "@/components/team/people"
import { PEOPLE } from "@/components/collective/people"

const SITE_URL = "https://myprimaryid.com"

// ─── Practice constants ───────────────────────────────────────────────────────
const PRACTICE = {
  "@id": `${SITE_URL}/#dentist`,
  name: "Primary Integrative Dentistry",
  url: SITE_URL,
  telephone: "+1-310-826-8260",
  email: "hello@myprimaryid.com",
  description:
    "Integrative dentistry in Brentwood, Los Angeles: preventive, cosmetic, implant and airway care, with the Primary iD.",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "11980 San Vicente Blvd, Suite 902",
    addressLocality: "Los Angeles",
    addressRegion: "CA",
    postalCode: "90049",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [
    "https://www.linkedin.com/in/drgabi",
    "https://www.instagram.com/dentalogics/",
    "https://www.facebook.com/DentalogicsUSA",
  ],
  image: `${SITE_URL}/primary-hero-poster.jpg`,
  logo: `${SITE_URL}/icon.svg`,
} as const

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

// ─── Dentist ──────────────────────────────────────────────────────────────────
export async function DentistSchema() {
  const google = await getGoogleRating()
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    ...PRACTICE,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: google.rating,
      reviewCount: google.count.replace(/,/g, ""),
      bestRating: "5",
    },
  }
  return <JsonLd data={data} />
}

// ─── LocalBusiness (co-rendered on home) ──────────────────────────────────────
export function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: PRACTICE.name,
    url: PRACTICE.url,
    telephone: PRACTICE.telephone,
    address: PRACTICE.address,
    openingHoursSpecification: PRACTICE.openingHoursSpecification,
    image: PRACTICE.image,
    priceRange: PRACTICE.priceRange,
  }
  return <JsonLd data={data} />
}

// ─── Physician (Dr. Tzur Gabi, render on /about) ─────────────────────────────
export function PhysicianSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}/about#dr-gabi`,
    name: "Tzur Gabi",
    honorificPrefix: "Dr.",
    honorificSuffix: "DMD",
    jobTitle: "Prosthodontist",
    medicalSpecialty: "Dentistry",
    worksFor: { "@id": `${SITE_URL}/#dentist` },
    url: `${SITE_URL}/about/`,
    image: `${SITE_URL}/dr-gabi.jpg`, // TODO(farhad): confirm asset path
    sameAs: [
      // TODO(farhad): add LinkedIn, Google Scholar, professional society pages
    ],
    description:
      "Dr. Tzur Gabi is a prosthodontist in practice in Brentwood since 2012, looking after the mouth as part of the whole body. Founder of Primary Integrative Dentistry in Los Angeles.",
  }
  return <JsonLd data={data} />
}

// ─── The team (render on /team) ──────────────────────────────────────────────
export function TeamSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/team/`,
    name: "Our team",
    about: { "@id": `${SITE_URL}/#dentist` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        ...TEAM.map((p) => ({
          "@type": "Person",
          ...(p.name === "Dr. Tzur Gabi" && { "@id": `${SITE_URL}/about#dr-gabi`, url: `${SITE_URL}/about/` }),
          name: p.name,
          jobTitle: p.role,
          worksFor: { "@id": `${SITE_URL}/#dentist` },
          ...(p.photo && { image: `${SITE_URL}${p.photo}` }),
        })),
        ...PEOPLE.map((p) => ({
          "@type": "Person",
          name: p.name,
          jobTitle: p.role,
          image: `${SITE_URL}${p.photo}`,
          url: `${SITE_URL}/collective/`,
        })),
      ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
    },
  }
  return <JsonLd data={data} />
}

// ─── Service ──────────────────────────────────────────────────────────────────
export function ServiceSchema({
  serviceType,
  description,
  url,
}: {
  serviceType: string
  description: string
  url: string
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType,
    description,
    url,
    provider: { "@id": `${SITE_URL}/#dentist` },
    areaServed: {
      "@type": "City",
      name: "Los Angeles",
    },
  }
  return <JsonLd data={data} />
}

// ─── BlogPosting ──────────────────────────────────────────────────────────────
export function BlogPostingSchema({
  headline,
  description,
  datePublished,
  dateModified,
  author,
  image,
  url,
}: {
  headline: string
  description: string
  datePublished: string
  dateModified?: string
  author: string
  image?: string
  url: string
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: PRACTICE.name,
      logo: { "@type": "ImageObject", url: PRACTICE.logo },
    },
    image: image || PRACTICE.image,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  }
  return <JsonLd data={data} />
}

// ─── FAQPage ──────────────────────────────────────────────────────────────────
export function FAQPageSchema({
  questions,
}: {
  questions: Array<{ question: string; answer: string }>
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  }
  return <JsonLd data={data} />
}

// ─── Breadcrumb (optional helper) ─────────────────────────────────────────────
export function BreadcrumbSchema({
  items,
}: {
  items: Array<{ name: string; url: string }>
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
  return <JsonLd data={data} />
}

// ─── VideoObject (a film served from this site, e.g. /videos/...) ─────────────
// `src` and `poster` are site paths ("/videos/x.mp4"); `duration` is ISO 8601.
export function HostedVideoSchema({
  src,
  poster,
  name,
  description,
  uploadDate,
  duration,
  pageUrl,
}: {
  src: string
  poster: string
  name: string
  description: string
  uploadDate: string
  duration: string
  pageUrl: string
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [`${SITE_URL}${poster}`],
    uploadDate,
    duration,
    contentUrl: `${SITE_URL}${src}`,
    url: pageUrl,
    publisher: { "@id": PRACTICE["@id"] },
  }
  return <JsonLd data={data} />
}

// ─── VideoObject (YouTube-hosted videos embedded on a page) ───────────────────
// Lets Google show the video in search results for the page it sits on.
// `uploadDate` is the YouTube publish date (YYYY-MM-DD); `duration` is ISO 8601
// (a 1 min 18 sec video is "PT1M18S").
export function VideoObjectSchema({
  youtubeId,
  name,
  description,
  uploadDate,
  duration,
}: {
  youtubeId: string
  name: string
  description: string
  uploadDate: string
  duration: string
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`],
    uploadDate,
    duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
    publisher: { "@id": PRACTICE["@id"] },
  }
  return <JsonLd data={data} />
}
