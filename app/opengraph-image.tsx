import { ImageResponse } from "next/og"
import { getGoogleRating } from "@/lib/google-rating"

// ─────────────────────────────────────────────────────────────────────
// Default site-wide Open Graph image. Renders dynamically via next/og.
// Per-page metadata can override this; this is the fallback that ships
// for any page that doesn't specify its own OG image.
// ─────────────────────────────────────────────────────────────────────

export const runtime = "edge"
export const alt = "Primary Integrative Dentistry, Los Angeles"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const NAVY = "#0E2240"
const CREAM = "#FAF8F5"
const BLUE = "#24A7E0"
const ACCENT = "#E8985E"

export default async function OpenGraphImage() {
  const google = await getGoogleRating()
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: CREAM,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 88px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top row : practice wordmark + locale */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 36,
              color: NAVY,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                background: BLUE,
                marginRight: 14,
              }}
            />
            Primary
          </div>
          <div
            style={{
              fontSize: 18,
              color: NAVY,
              opacity: 0.65,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Integrative · Los Angeles
          </div>
        </div>

        {/* Center : display headline (matches the homepage hero language) */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
          <div
            style={{
              fontSize: 92,
              color: NAVY,
              lineHeight: 1.02,
              letterSpacing: "-0.025em",
              fontWeight: 400,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>Dentistry reimagined&nbsp;</span>
            <span>to see&nbsp;</span>
            <span style={{ color: BLUE, fontStyle: "italic" }}>the whole you.</span>
          </div>
        </div>

        {/* Bottom row : subhead + rating */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 24,
              color: NAVY,
              opacity: 0.8,
              maxWidth: 720,
              lineHeight: 1.4,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            Whole-body integrative dentistry led by Dr. Tzur Gabi,
            prosthodontist.
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 4,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 22,
                color: ACCENT,
                fontWeight: 600,
                letterSpacing: "0.02em",
                fontFamily: "system-ui, sans-serif",
              }}
            >
              {/* drawn, because the image font has no star */}
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z" fill={ACCENT} />
              </svg>
              {`${google.rating} · ${google.count} reviews`}
            </div>
            <div
              style={{
                fontSize: 16,
                color: NAVY,
                opacity: 0.55,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              myprimaryid.com
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
