import { LandingPage } from "@/components/landing/landing-page"
import { PAGES } from "@/lib/landing/pages"

// The title and address for search engines are in layout.tsx, kept from the old page.
export default function Page() {
  return <LandingPage page={PAGES["safe-mercury-removal"]} />
}
