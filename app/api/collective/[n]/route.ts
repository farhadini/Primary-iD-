import { getCollective } from "@/components/home/collective-data"

export async function GET(_req: Request, { params }: { params: Promise<{ n: string }> }) {
  const person = getCollective()[Number((await params).n)]
  if (!person) return new Response(null, { status: 404 })
  return new Response(Buffer.from(person.photo, "base64"), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "private, max-age=3600" },
  })
}
