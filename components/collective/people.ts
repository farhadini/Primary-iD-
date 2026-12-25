import { createDecipheriv } from "node:crypto"
import sealed from "./people.sealed.json"

/**
 * The Collective page's names, words and photos.
 *
 * This repository is public and the people on the page have not approved their
 * entries yet, so the content is stored encrypted. It opens only where
 * COLLECTIVE_PAGE_KEY is set (previews, never production). Without the key the
 * page is a 404. Once everyone has approved, replace this with plain content.
 */
export type Person = {
  name: string
  short: string
  role: string
  line: string
  detail: string[]
  photo: string
}
/** The opening's five pictures. They are AI stand-ins until the shoot, so they stay sealed too. */
export type Beat = "biology" | "jaw" | "face" | "spine" | "you"
type Content = { people: Person[]; hero: Record<Beat, string> }

export function getCollectivePage(): Content | null {
  const key = process.env.COLLECTIVE_PAGE_KEY
  if (!key) return null
  try {
    const d = createDecipheriv("aes-256-gcm", Buffer.from(key, "hex"), Buffer.from(sealed.iv, "base64"))
    d.setAuthTag(Buffer.from(sealed.tag, "base64"))
    return JSON.parse(Buffer.concat([d.update(Buffer.from(sealed.data, "base64")), d.final()]).toString("utf8"))
  } catch {
    return null
  }
}
