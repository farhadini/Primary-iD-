// The password on private pages, checked in one place: proxy.ts asks for it in
// the browser, and any private route that reads patient systems checks it again.
// Any username works; the password is PRIVATE_PAGE_PASSWORD (set in Vercel).
export function privatePageOk(authorization: string | null): boolean {
  const want = process.env.PRIVATE_PAGE_PASSWORD
  if (!want || !authorization?.startsWith("Basic ")) return false
  let pass = ""
  try {
    const decoded = atob(authorization.slice(6))
    pass = decoded.slice(decoded.indexOf(":") + 1)
  } catch {
    return false
  }
  if (pass.length !== want.length) return false
  let diff = 0
  for (let i = 0; i < want.length; i++) diff |= pass.charCodeAt(i) ^ want.charCodeAt(i)
  return diff === 0
}
