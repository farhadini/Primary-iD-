import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"

export const metadata: Metadata = {
  title: "Dr. Tzur Gabi, Prosthodontist in Brentwood",
  description: "Meet Dr. Tzur Gabi, a prosthodontist in Brentwood, Los Angeles, and founder of Primary. In practice here since 2012, he looks after the mouth and the whole body.",
  alternates: { canonical: "https://myprimaryid.com/about/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Meet Dr. Tzur Gabi | Primary Integrative Dentistry",
    description: "Meet Dr. Tzur Gabi, a prosthodontist in Brentwood, Los Angeles, and founder of Primary. In practice here since 2012, he looks after the mouth and the whole body.",
    url: "https://myprimaryid.com/about/",
  },
  twitter: {
    title: "Meet Dr. Tzur Gabi | Primary Integrative Dentistry",
    description: "Meet Dr. Tzur Gabi, a prosthodontist in Brentwood, Los Angeles, and founder of Primary. In practice here since 2012, he looks after the mouth and the whole body.",
  },

}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
