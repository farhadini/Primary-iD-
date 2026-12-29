import type { Metadata } from "next"
import { BreadcrumbSchema } from "@/components/schema"
import { SHARE_IMAGE } from "@/lib/share-image"

export const metadata: Metadata = {
  title: "How Oral Health Affects the Whole Body",
  description: "How your mouth shapes your heart, brain, sleep, and metabolic health, and what we screen for that most dentists miss.",
  alternates: { canonical: "https://myprimaryid.com/oral-systemic/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "How Oral Health Affects the Whole Body",
    description: "How your mouth shapes your heart, brain, sleep, and metabolic health, and what we screen for that most dentists miss.",
    url: "https://myprimaryid.com/oral-systemic/",
  },
  twitter: {
    title: "How Oral Health Affects the Whole Body",
    description: "How your mouth shapes your heart, brain, sleep, and metabolic health, and what we screen for that most dentists miss.",
  },

}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <div className="look">
    <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "The mouth and the body", url: "https://myprimaryid.com/oral-systemic/" }]} />
    {children}
  </div>
}
