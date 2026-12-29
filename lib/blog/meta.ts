// Search results show about 160 characters. Keeps the whole sentences that fit,
// or, when even the first is too long, stops at its last natural break.
export function metaDescription(excerpt: string, max = 160): string {
  const text = excerpt.replace(/\s+/g, " ").trim()
  if (text.length <= max) return text
  let kept = ""
  for (const sentence of text.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? []) {
    if ((kept + sentence).length > max) break
    kept += sentence
  }
  if (kept.length >= 60) return kept.trim()
  const cut = text.slice(0, max - 1)
  const breaks = [cut.lastIndexOf(" — "), cut.lastIndexOf(", "), cut.lastIndexOf("; ")].filter((i) => i >= 80)
  const at = breaks.length ? Math.max(...breaks) : cut.lastIndexOf(" ")
  return cut.slice(0, at).replace(/[\s,;—]+$/, "") + (breaks.length ? "." : "…")
}
