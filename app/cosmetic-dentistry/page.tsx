import { LandingPage } from "@/components/landing/landing-page"
import { landingMetadata } from "@/lib/landing/metadata"
import { PAGES } from "@/lib/landing/pages"

const page = PAGES["cosmetic-dentistry"]

export const metadata = landingMetadata(page)

export default function Page() {
  return <LandingPage page={page} />
}
