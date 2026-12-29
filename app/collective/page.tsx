import type { Metadata } from "next"
import { BreadcrumbSchema, FAQPageSchema, ServiceSchema } from "@/components/schema"
import { CollectivePage, questions } from "@/components/collective/collective-page"
import { SHARE_IMAGE } from "@/lib/share-image"

// The gift box's printed QR code points at www.myprimaryid.com/collective, so this address can't change.
const url = "https://myprimaryid.com/collective/"
const title = "Acupuncture, Chiropractic and Craniosacral in Brentwood | The Primary Collective"
const description =
  "Acupuncture, facial therapy, chiropractic, craniosacral therapy and performance coaching alongside your dentist, in one clinic in Brentwood, Los Angeles."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { images: [SHARE_IMAGE], title, description, url },
  twitter: { title, description },
  robots: { index: true, follow: true },
}

export default function Page() {
  return (
    <>
      <ServiceSchema
        serviceType="Acupuncture, chiropractic, craniosacral therapy and performance coaching"
        description={description}
        url={url}
      />
      <FAQPageSchema questions={questions()} />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://myprimaryid.com/" },
          { name: "The Primary Collective", url },
        ]}
      />
      <CollectivePage />
    </>
  )
}
