"use client"

// The Primary iD questions, in their frame. The questions tell this page when a
// request has landed, because the Google tag lives here and not in the frame.

import { useEffect } from "react"
import { countRequest } from "@/lib/google-tag"

export function PrimaryIdFrame({ src }: { src: string }) {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.data?.type !== "pid:sent") return
      countRequest(e.data.request)
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return <iframe className="pid-frame" src={src} title="Primary iD onboarding" />
}
