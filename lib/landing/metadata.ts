import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"

const SITE = "https://myprimaryid.com"

export function landingMetadata({ slug, title, description }: { slug: string; title: string; description: string }): Metadata {
  const url = `${SITE}/${slug}/`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: [SHARE_IMAGE], type: "website", url, title, description },
    twitter: { card: "summary_large_image", title, description },
  }
}
