"use client";

// ============================================================
// PRIMARY: Shared site navigation
// Sticky nav. Desktop: "What brings you in" list, then inline links. Phone and tablet (<1000px): hamburger
// that opens a full-width slide-down menu. Takes its own 64px of
// layout space on every page (no fixed-position overlap).
// ============================================================

import { useState, useEffect, useRef } from "react";

const B = {
  navy: "#0E2240",
  blue: "#24A7E0",
  white: "#FFFFFF",
  cream: "#FAF8F5",
  body: "#4A4A5A",
  border: "rgba(14,34,64,0.07)",
};

const SANS = "'LP Montserrat','HP Montserrat','Helvetica Neue',Arial,sans-serif";

// What people come in for, in their words. Same order on every screen.
const CARE = [
  { label: "Something hurts", href: "/emergency-dentist/" },
  { label: "Missing or failing teeth", href: "/dental-implant/" },
  { label: "Straighter teeth", href: "/clear-aligners/" },
  { label: "A smile makeover", href: "/cosmetic-dentistry/" },
  { label: "Whiter teeth", href: "/teeth-whitening/" },
  { label: "Cleanings and gums", href: "/preventive-care/" },
  { label: "Snoring and sleep", href: "/airway-sleep/" },
  { label: "Jaw pain and grinding", href: "/jaw-pain/" },
  { label: "Longevity", href: "/longevity/" },
  { label: "A second opinion", href: "/second-opinion/" },
];

const NAV_LINKS = [
  { label: "The Primary iD", href: "/five-dimensions/" },
  { label: "First visit", href: "/new-patient/" },
  { label: "Membership", href: "/membership/" },
  { label: "Our team", href: "/team/" },
  { label: "Meet Dr. Gabi", href: "/about/" },
];

export function SiteNav({ callOnPhone = false }: {
  /** Adds a tap-to-call icon beside Book a visit on phones, for pages with no bottom bar. */
  callOnPhone?: boolean
} = {}) {
  const [open, setOpen] = useState(false);
  const [care, setCare] = useState(false);
  // People who come from an ad see the logo, call and one button, so they stay on the page they came for.
  const [fromAd, setFromAd] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setFromAd(["gclid", "gbraid", "wbraid"].some(k => q.has(k)) || /^(cpc|ppc|paid)/i.test(q.get("utm_medium") ?? ""));
  }, []);
  const careBox = useRef<HTMLDivElement>(null);

  // The laptop list closes on Escape or a click anywhere else.
  useEffect(() => {
    if (!care) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setCare(false); };
    const away = (e: PointerEvent) => { if (!careBox.current?.contains(e.target as Node)) setCare(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, [care]);

  // Lock body scroll when the mobile menu is open; always release on unmount.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <style>{`
        @font-face { font-family: "LP Montserrat"; src: url(/fonts/montserrat.woff2); font-weight: 100 900; font-display: swap; }
        .nav-link { font: 500 13.5px ${SANS}; color: ${B.navy}; text-decoration: none; background: none; border: 0; padding: 12px 0; cursor: pointer; white-space: nowrap; }
        .nav-link:hover, .nav-link[aria-expanded="true"] { color: #147ca9; }
        .nav-care { position: absolute; top: calc(100% + 2px); left: -20px; display: grid; grid-template-columns: 1fr 1fr; gap: 0 12px; width: 460px; padding: 14px; background: #fff; border: 1px solid ${B.border}; border-radius: 20px; box-shadow: 0 26px 60px -24px rgba(14,34,64,0.4); }
        .nav-care a { padding: 11px 12px; border-radius: 12px; font: 500 14.5px ${SANS}; color: ${B.navy}; text-decoration: none; }
        .nav-care a:hover { background: #e4f3fb; }
        .nav-mobile-panel { max-height: calc(100vh - 64px); max-height: calc(100dvh - 64px); overflow-y: auto; overscroll-behavior: contain; }
        .nav-mobile-panel .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0 12px; }
        .nav-mobile-panel .two a { display: flex; align-items: center; min-height: 50px; padding: 8px 14px; border: 1px solid rgba(14,34,64,0.12); border-radius: 14px; background: #fff; font: 500 14px/1.25 ${SANS}; color: ${B.navy}; text-decoration: none; }
        .nav-mobile-panel .big { display: block; padding: 11px 4px; border-top: 1px solid ${B.border}; font: 600 16px ${SANS}; color: ${B.navy}; text-decoration: none; }
        /* Desktop links + phone show at >=1140px; hamburger hides. */
        .nav-desktop { display: none; }
        .nav-burger  { display: inline-flex; }
        @media (min-width: 1140px) {
          .nav-desktop { display: flex; }
          .nav-phone   { display: inline-flex !important; }
          .nav-burger  { display: none; }
          .nav-mobile-panel { display: none !important; }
        }
        .nav-call { display: none; }
        @media (min-width: 360px) and (max-width: 1139px) { .nav-call { display: inline-flex; } }
      `}</style>

      <nav style={{
        position: "sticky", top: 0, zIndex: 200,
        background: "rgba(250,248,245,0.96)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: `1px solid ${B.border}`,
        padding: "0 20px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          {/* Logo wordmark */}
          <a href="/" style={{ display: "inline-flex", alignItems: "center" }} aria-label="Primary home">
            <img src="/images/primary-brand-logo.png" alt="Primary" style={{ height: 56, width: "auto" }} />
          </a>

          {/* Desktop nav links */}
          {!fromAd && <div className="nav-desktop" style={{ alignItems: "center", gap: 22 }}>
            <div ref={careBox} style={{ position: "relative" }}>
              <button type="button" className="nav-link" aria-expanded={care} onClick={() => setCare(v => !v)}>
                What brings you in <span aria-hidden="true" style={{ fontSize: 10, marginLeft: 3 }}>▾</span>
              </button>
              {care && (
                <div className="nav-care">
                  {CARE.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
                </div>
              )}
            </div>
            {NAV_LINKS.map(item => <a key={item.href} className="nav-link" href={item.href}>{item.label}</a>)}
          </div>}

          {/* Right cluster: phone (desktop) + Book CTA + hamburger (mobile) */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href="tel:+13108268260"
              className="nav-phone"
              style={{
                display: "none",
                color: B.navy, textDecoration: "none",
                fontFamily: SANS, fontSize: 13, fontWeight: 500,
                alignItems: "center", gap: 6, opacity: 0.85,
              }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              (310) 826-8260
            </a>

            {(callOnPhone || fromAd) && (
              <a href="tel:+13108268260" className="nav-call" aria-label="Call Primary, (310) 826-8260" style={{
                width: 44, height: 44, alignItems: "center", justifyContent: "center", color: B.navy,
              }}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </a>
            )}
            <a href="/book/" style={{
              background: B.navy, color: B.white, textDecoration: "none",
              borderRadius: 999, padding: "11px 18px",
              fontFamily: SANS, fontSize: 13, fontWeight: 600,
              boxShadow: "0 2px 12px rgba(14,34,64,0.18)",
              transition: "all 0.2s ease", whiteSpace: "nowrap",
              display: "inline-block",
            }}
              onMouseOver={e => { e.currentTarget.style.background = "#1a3a5c"; }}
              onMouseOut={e => { e.currentTarget.style.background = B.navy; }}
            >
              Book a visit
            </a>

            {/* Hamburger (mobile only) */}
            {!fromAd && <button
              className="nav-burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(v => !v)}
              style={{
                alignItems: "center", justifyContent: "center",
                width: 40, height: 40, padding: 0,
                background: "transparent", border: "none", cursor: "pointer",
                color: B.navy,
              }}
            >
              {open ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              )}
            </button>}
          </div>
        </div>

        {/* Mobile slide-down panel */}
        {open && (
          <div
            className="nav-mobile-panel"
            style={{
              position: "absolute", left: 0, right: 0, top: 64,
              background: B.cream,
              borderBottom: `1px solid ${B.border}`,
              boxShadow: "0 18px 40px -18px rgba(14,34,64,0.35)",
              padding: "8px 20px 20px",
            }}
          >
            <p style={{ margin: "10px 0 0", font: `600 12px ${SANS}`, color: "#147ca9" }}>What brings you in?</p>
            <div className="two">
              {CARE.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
            </div>
            {NAV_LINKS.map(item => <a key={item.href} className="big" href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}
            <a href="tel:+13108268260"
              onClick={() => setOpen(false)}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                fontFamily: SANS, fontSize: 16, fontWeight: 600,
                color: "#147ca9", textDecoration: "none", padding: "12px 4px 0", borderTop: `1px solid ${B.border}`,
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              (310) 826-8260
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
