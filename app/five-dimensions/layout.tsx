import { landingMetadata } from "@/lib/landing/metadata"

export const metadata = landingMetadata({
  slug: "five-dimensions",
  title: "The Primary iD: Your Whole Health, in One Picture",
  description:
    "See how your mouth, sleep, food, family history and habits are doing in one picture, and where to start, before you meet Dr. Gabi in Brentwood, Los Angeles.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
