import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Dr. Tzur Gabi | Primary Integrative Dentistry",
  description: "Dr. Tzur Gabi is a prosthodontist in Brentwood, Los Angeles, founder of Primary, co-founder of Caligenix, a speaker, and author of the forthcoming Your Mouth Keeps the Score.",
  alternates: { canonical: "https://myprimaryid.com/about/" },
  openGraph: {
    title: "About Dr. Tzur Gabi | Primary Integrative Dentistry",
    description: "Dr. Tzur Gabi is a prosthodontist in Brentwood, Los Angeles, founder of Primary, co-founder of Caligenix, a speaker, and author of the forthcoming Your Mouth Keeps the Score.",
    url: "https://myprimaryid.com/about/",
  },
  twitter: {
    title: "About Dr. Tzur Gabi | Primary Integrative Dentistry",
    description: "Dr. Tzur Gabi is a prosthodontist in Brentwood, Los Angeles, founder of Primary, co-founder of Caligenix, a speaker, and author of the forthcoming Your Mouth Keeps the Score.",
  },

}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
