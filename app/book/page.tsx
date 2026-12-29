import { Booking } from "@/components/booking/booking"
import { LandingShell } from "@/components/landing/landing-page"
import { BreadcrumbSchema } from "@/components/schema"
import { landingMetadata } from "@/lib/landing/metadata"

export const metadata = landingMetadata({
  slug: "book",
  title: "Book a Dentist in Brentwood, Los Angeles",
  description:
    "Book your first visit with Dr. Tzur Gabi in Brentwood, Los Angeles. Come in with PPO insurance, as a member for $499 a year, or for a $99 Express Visit.",
})

export default function BookPage() {
  return (
    <LandingShell>
      <BreadcrumbSchema items={[{ name: "Home", url: "https://myprimaryid.com/" }, { name: "Book a visit", url: "https://myprimaryid.com/book/" }]} />
      <Booking />
    </LandingShell>
  )
}
