import type { Metadata } from "next"
import { SHARE_IMAGE } from "@/lib/share-image"
export const metadata: Metadata = {
  title: "Safe Mercury Filling Removal in Los Angeles",
  description:
    "IAOMT-trained safe mercury amalgam removal using the SMART Protocol: rubber dam, high-volume suction, separate air supply, and mercury vapor capture. Los Angeles.",
  alternates: { canonical: "https://myprimaryid.com/safe-mercury-removal/" },
  openGraph: {
    images: [SHARE_IMAGE],
    title: "Safe Mercury Removal | SMART Protocol | Primary iD",
    description: "IAOMT-trained safe amalgam removal in Los Angeles.",
    url: "https://myprimaryid.com/safe-mercury-removal/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Safe Mercury Removal | SMART Protocol | Primary iD",
    description: "IAOMT-trained safe amalgam removal in Los Angeles.",
  },
}
export default function Layout({ children }: { children: React.ReactNode }) { return children }
