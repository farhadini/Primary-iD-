import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BreadcrumbSchema, FAQPageSchema, ServiceSchema } from "@/components/schema"
import { CollectivePage, questions } from "@/components/collective/collective-page"
import { getCollectivePage } from "@/components/collective/people"

// The gift box's printed QR code points at www.myprimaryid.com/collective, so this address can't change.
const url = "https://myprimaryid.com/collective/"
const title = "Acupuncture, Chiropractic and Craniosacral in Brentwood | The Primary Collective"
const description =
  "Acupuncture, facial therapy, chiropractic, craniosacral therapy and performance coaching alongside your dentist, in one clinic in Brentwood, Los Angeles."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
  twitter: { title, description },
  robots: { index: true, follow: true },
}

export default function Page() {
  const content = getCollectivePage()
  if (!content) notFound()
  const people = content.people.map(({ photo: _photo, ...p }) => p)
  return (
    <>
      <ServiceSchema
        serviceType="Acupuncture, chiropractic, craniosacral therapy and performance coaching"
        description={description}
        url={url}
      />
      <FAQPageSchema questions={questions(people).filter((q) => !q.open)} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://myprimaryid.com/" },
          { name: "The Primary Collective", url },
        ]}
      />
      <CollectivePage people={people} />
    </>
  )
}
