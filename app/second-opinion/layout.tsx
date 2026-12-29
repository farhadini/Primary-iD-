import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"
export const metadata: Metadata = {
  title: "Dental Second Opinion in Los Angeles",
  description:
    "Get a second opinion from a prosthodontist on an implant, full-arch or other treatment plan. We tell you what we'd confirm, check or change. Brentwood, LA.",
  alternates: { canonical: "https://myprimaryid.com/second-opinion/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Second Opinion · Primary Integrative Dentistry",
    description: "Honest review of your dental treatment plan by Dr. Tzur Gabi.",
    url: "https://myprimaryid.com/second-opinion/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Second Opinion · Primary Integrative Dentistry",
    description: "Honest review of your dental treatment plan by Dr. Tzur Gabi.",
  },
}
export default function Layout({ children }: { children: React.ReactNode }) { return <div className="look">{children}</div> }
