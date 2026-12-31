import type { RequestFormProps } from "@/components/landing/request-form"

/** A heading in two voices: the plain part, then the part in italics. */
export type Heading = [string, string?]

export type Landing = {
  /** Address, without slashes. */
  slug: string
  /** The service's plain name, for search engines and the trail. */
  name: string
  title: string
  description: string
  /** Primary iD door the lead belongs to. */
  pathway: string
  /** plan: for a patient who has just been told they need this. No ads point here; it is not in the menu. */
  kind?: "plan"
  eyebrow: string
  h1: Heading
  lead: string
  /** ob: a cut-out object. cut: a cut-out person. ph: a full photo. */
  image: { src: string; alt: string; kind: "ob" | "cut" | "ph" }
  book: { href: string; label: string }
  second: string
  /** The main button calls the office instead of opening the calendar. */
  callFirst?: boolean
  /** The treatment film, in parts. `at` is the second each part starts. */
  film?: {
    src: string
    poster: string
    alt: string
    length: number
    eyebrow: string
    h: Heading
    p: string
    parts: { t: string; p: string; at: number }[]
    note?: string
  }
  /** The main button starts the Primary iD for this page's door; booking becomes the second link. */
  idFirst?: boolean
  /** The membership shown as the way in, in place of the price rows. `mine` is the card line this page is about. */
  member?: { h: Heading; p: string; mine: string; alone: string }
  now?: { h: Heading; p: string; items: { t: string; p: string }[] }
  sort?: { h: Heading; p: string; options: { a: string; r: string }[] }
  care?: { h: Heading; p?: string; items: { t: string; p: string; href?: string; link?: string }[] }
  cost: { h: Heading; p: string; link?: { href: string; label: string }; rows: { t: string; p?: string; v: string }[] }
  who: { h: Heading; p: string; image?: string; quote?: { text: string; name: string } }
  faq: { q: string; a: string }[]
  ask: { h: Heading; p: string; form: Omit<RequestFormProps, "page" | "pathway"> }
}
