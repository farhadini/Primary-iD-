import { getCollectivePage } from "@/components/collective/people"

/** Photos for /collective/: "jaw" and "spine" for the opening, "0" to "3" for the portraits. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const c = getCollectivePage()
  const photo = id === "jaw" || id === "spine" ? c?.hero[id] : c?.people[Number(id)]?.photo
  if (!photo) return new Response(null, { status: 404 })
  return new Response(Buffer.from(photo, "base64"), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "private, max-age=3600" },
  })
}
