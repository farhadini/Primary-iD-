import type { Metadata } from "next"
import localFont from "next/font/local"
import { SHARE_IMAGE } from "@/lib/share-image"

// Brand OS display face. Exposed as a CSS variable so page.tsx can use it
// for headings, labels and buttons; Georgia (a system face) carries the body.
// Self-hosted (public/fonts) so the build never fetches from Google Fonts.
const montserrat = localFont({
  src: "../../public/fonts/montserrat.woff2",
  weight: "400 700",
  variable: "--font-montserrat",
  display: "swap",
})
export const metadata: Metadata = {
  title: "Full-Arch and Dental Implants in Los Angeles",
  description:
    "Zirconia and titanium dental implants in Los Angeles. 3D-guided planning, and full-arch teeth by Dr. Tzur Gabi, a prosthodontist in Brentwood.",
  alternates: { canonical: "https://myprimaryid.com/dental-implant/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Dental Implants in Los Angeles | Primary iD",
    description: "Zirconia and titanium implants. 3D-guided. Biocompatible. Los Angeles.",
    url: "https://myprimaryid.com/dental-implant/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dental Implants in Los Angeles | Primary iD",
    description: "Zirconia and titanium implants. 3D-guided. Biocompatible. Los Angeles.",
  },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className={montserrat.variable}>{children}</div>
}
