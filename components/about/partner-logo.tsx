"use client"

import { useEffect, useRef, useState } from "react"

/**
 * A company's own logo. If the file can't load, the company's name takes its
 * place in plain type, so a card is never left with a broken picture.
 */
export function PartnerLogo({ src, name, className }: { src: string; name: string; className?: string }) {
  const ref = useRef<HTMLImageElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    // The picture may have failed before React attached onError.
    const img = ref.current
    if (img?.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  if (failed) return <span className="nm">{name}</span>
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={name}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  )
}
