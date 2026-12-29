import type { Metadata } from "next"
import { BreadcrumbSchema } from "@/components/schema"
import { SHARE_IMAGE } from "@/lib/share-image"


const TITLE = "Primary iD Founding Membership in Brentwood, Los Angeles"
const DESCRIPTION =
  "$499 a year for unlimited cleanings and exams, a yearly 3D scan, whitening and screenings, plus member pricing with no annual maximum. Not insurance."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://myprimaryid.com/membership/" },
  robots: { index: true, follow: true },
  openGraph: { images: [SHARE_IMAGE], title: TITLE, description: DESCRIPTION, url: "https://myprimaryid.com/membership/" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={`look`}>
    <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "Membership", url: "https://myprimaryid.com/membership/" }]} />
    {children}
  </div>
}
