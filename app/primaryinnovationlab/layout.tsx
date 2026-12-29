import { BreadcrumbSchema } from "@/components/schema"
import type { Metadata } from "next"
import { LAB_FILM, LAB_URL } from "@/lib/innovation-lab"

const TITLE = "Primary Innovation Lab"
const DESCRIPTION =
  "One dental visit, and every layer underneath it. The Primary Innovation Lab is building the future of dentistry in Brentwood, Los Angeles."
const SHARE = "Below the line: one dental visit, and every layer underneath it. The Primary Innovation Lab, Brentwood, Los Angeles."
const IMAGE = { url: `https://myprimaryid.com${LAB_FILM.poster}`, width: 1920, height: 1080, alt: "One dental visit, and the layers underneath it" }

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: LAB_URL },
  openGraph: {
    title: `${TITLE} | Primary Integrative Dentistry`,
    description: SHARE,
    url: LAB_URL,
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | Primary Integrative Dentistry`,
    description: SHARE,
    images: [IMAGE.url],
  },
  robots: { index: true, follow: true },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`look`}>
    <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "Primary Innovation Lab", url: "https://myprimaryid.com/primaryinnovationlab/" }]} />
    {children}
  </div>
}
