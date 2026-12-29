import type { Metadata } from "next"
import { BreadcrumbSchema, TeamSchema } from "@/components/schema"
import { TeamPage } from "@/components/team/team-page"
import { SHARE_IMAGE } from "@/lib/share-image"

const url = "https://myprimaryid.com/team/"
const title = "Our Team in Brentwood"
const description =
  "Meet the people at Primary Integrative Dentistry in Brentwood, Los Angeles: Dr. Tzur Gabi and the team who greet you, treat you and look after your visit."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { images: [SHARE_IMAGE], title: `${title} | Primary Integrative Dentistry`, description, url },
  twitter: { title: `${title} | Primary Integrative Dentistry`, description },
  robots: { index: true, follow: true },
}

export default function Page() {
  return (
    <>
      <TeamSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://myprimaryid.com/" },
          { name: "Our team", url },
        ]}
      />
      <TeamPage />
    </>
  )
}
