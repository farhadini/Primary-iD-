import { createDecipheriv } from "node:crypto"
import sealed from "./collective.sealed.json"

/**
 * The Primary Collective's names, words and photos.
 *
 * This repository is public and the four people have not approved their entries
 * yet, so the content is stored encrypted. It opens only where COLLECTIVE_KEY is
 * set, which today is the preview of this branch. Without the key the section
 * is not rendered. Once everyone has approved, replace this with plain content.
 */
export type CollectivePerson = { name: string; role: string; line: string; photo: string }

export function getCollective(): CollectivePerson[] {
  const key = process.env.COLLECTIVE_KEY
  if (!key) return []
  try {
    const d = createDecipheriv("aes-256-gcm", Buffer.from(key, "hex"), Buffer.from(sealed.iv, "base64"))
    d.setAuthTag(Buffer.from(sealed.tag, "base64"))
    return JSON.parse(Buffer.concat([d.update(Buffer.from(sealed.data, "base64")), d.final()]).toString("utf8"))
  } catch {
    return []
  }
}
