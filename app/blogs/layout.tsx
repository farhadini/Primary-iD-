import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"
export const metadata: Metadata = {
  title: "Primary Journal: Oral Health, Explained",
  description:
    "Writing on the oral-systemic connection, airway, cosmetic and biological dentistry from Dr. Tzur Gabi and the Primary iD team.",
  alternates: { canonical: "https://myprimaryid.com/blogs/" },
  openGraph: {
    images: [SHARE_IMAGE],
    type: "website",
    title: "Primary Journal: Oral Health, Explained",
    description:
      "Writing on the oral-systemic connection, airway, cosmetic and biological dentistry from Dr. Tzur Gabi and the Primary iD team.",
    url: "https://myprimaryid.com/blogs/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Primary Journal: Oral Health, Explained",
    description:
      "Writing on the oral-systemic connection, airway, cosmetic and biological dentistry from Dr. Tzur Gabi and the Primary iD team.",
  },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
