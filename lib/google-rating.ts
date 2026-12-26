// The practice's Google rating and review count, live.
//
// Every page that shows the rating reads it from here, so they always agree.
// Google is asked at most once every six hours; pages in between use the last
// answer. With no key, or if Google doesn't answer, SAVED is shown instead.
//
// Needs GOOGLE_PLACES_API_KEY (a Google Cloud key with "Places API (New)"
// enabled), set in Vercel for Production and Preview.

const KEY = process.env.GOOGLE_PLACES_API_KEY
const REFRESH = 21600 // six hours

// Primary Integrative Dentistry's Google place, from its Google Maps listing.
const LISTING = "Primary Integrative Dentistry, 11980 San Vicente Blvd Suite 902, Los Angeles, CA 90049"

// Read on the Google listing on 25 Dec 2026.
const SAVED = { rating: 4.9, count: 466 }

export type GoogleRating = { rating: string; count: string }

const show = (rating: number, count: number): GoogleRating => ({
  rating: rating.toFixed(1),
  count: count.toLocaleString("en-US"),
})

async function placeId(): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID) return process.env.GOOGLE_PLACE_ID
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": KEY!, "X-Goog-FieldMask": "places.id" },
    body: JSON.stringify({ textQuery: LISTING }),
    next: { revalidate: REFRESH },
  })
  if (!r.ok) return null
  return (await r.json()).places?.[0]?.id ?? null
}

export async function getGoogleRating(): Promise<GoogleRating> {
  const saved = show(SAVED.rating, SAVED.count)
  if (!KEY) return saved
  try {
    const id = await placeId()
    if (!id) return saved
    const r = await fetch(`https://places.googleapis.com/v1/places/${id}`, {
      headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": "rating,userRatingCount" },
      next: { revalidate: REFRESH },
    })
    if (!r.ok) return saved
    const p = await r.json()
    if (typeof p.rating !== "number" || typeof p.userRatingCount !== "number") return saved
    return show(p.rating, p.userRatingCount)
  } catch {
    return saved
  }
}
