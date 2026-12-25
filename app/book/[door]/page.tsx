import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Booking } from "@/components/booking/booking"
import { LandingShell } from "@/components/landing/landing-page"
import { BOOKING_DOORS, type BookingDoor } from "@/lib/booking"

// The booking page, remembering which page sent them, so the Primary iD opens
// on the right questions afterward. Same page to a search engine as /book/.
export const metadata: Metadata = {
  title: "Book a Visit",
  alternates: { canonical: "https://myprimaryid.com/book/" },
}

export const dynamicParams = false
export const generateStaticParams = () => BOOKING_DOORS.map((door) => ({ door }))

export default async function BookDoorPage({ params }: { params: Promise<{ door: string }> }) {
  const { door } = await params
  if (!BOOKING_DOORS.includes(door as BookingDoor)) notFound()
  return (
    <LandingShell>
      <Booking door={door} />
    </LandingShell>
  )
}
