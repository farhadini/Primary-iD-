import { getGoogleRating } from "@/lib/google-rating"

/** The live Google rating as text, e.g. "4.9 from 466 patients on Google". Server pages only. */
export async function GoogleProof() {
  const { rating, count } = await getGoogleRating()
  return <>{rating} from {count} patients on Google</>
}

/** The same numbers for the homepage headline: "4.9 by 466". */
export async function GoogleRatedBy() {
  const { rating, count } = await getGoogleRating()
  return <>{rating} by {count}</>
}
