import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"
export const metadata: Metadata = {
  title: "Wholistic (Holistic) Dentist in Los Angeles",
  description:
    "A holistic dentist in Brentwood, Los Angeles, who treats your mouth as part of your whole body: airway, microbiome, sleep and nutrition, not just teeth.",
  alternates: { canonical: "https://myprimaryid.com/wholistic-dentistry/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Wholistic Dentistry in Los Angeles | Primary iD",
    description: "Dentistry that sees the whole you: airway, microbiome, sleep, metabolism, and teeth.",
    url: "https://myprimaryid.com/wholistic-dentistry/",
  },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
