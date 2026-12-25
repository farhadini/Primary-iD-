import { landingMetadata } from "@/lib/landing/metadata"

export const metadata = landingMetadata({
  slug: "five-dimensions",
  title: "The Primary iD: Five Parts of Your Health",
  description:
    "The Primary iD is a short set of questions about your mouth, sleep, food, family history and habits. See where to start before you meet Dr. Gabi in Brentwood.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
