"use client";

// ============================================================
// PRIMARY: Shared site footer
// Faithful copy of the homepage Footer so every page renders
// an identical footer.
// ============================================================

const B = {
  navy: "#0E2240",
  blue: "#24A7E0",
};

const footerLinks = [
  { heading: "Visit", links: [
    { label: "Book a visit", href: "/book/" },
    { label: "Your first visit", href: "/new-patient/" },
    { label: "Membership", href: "/membership/" },
    { label: "Something hurts", href: "/emergency-dentist/" },
    { label: "Second opinion", href: "/second-opinion/" },
    { label: "Already a patient", href: "/book/?way=existing" },
    { label: "Our location", href: "https://maps.app.goo.gl/oQoaV1MrCoMEQ1CS8" },
  ]},
  { heading: "Care", links: [
    { label: "Dental implants", href: "/dental-implant/" },
    { label: "Zirconia implants", href: "/dental-implant/zirconia/" },
    { label: "Clear aligners", href: "/clear-aligners/" },
    { label: "Cosmetic dentistry", href: "/cosmetic-dentistry/" },
    { label: "Teeth whitening", href: "/teeth-whitening/" },
    { label: "Cleanings and gums", href: "/preventive-care/" },
    { label: "Snoring and airway", href: "/airway-sleep/" },
    { label: "Jaw pain and grinding", href: "/jaw-pain/" },
    { label: "Longevity", href: "/longevity/" },
    { label: "Safe mercury removal", href: "/safe-mercury-removal/" },
    { label: "Holistic dentistry", href: "/wholistic-dentistry/" },
  ]},
  { heading: "Learn", links: [
    { label: "The Primary iD", href: "/five-dimensions/" },
    { label: "Dr. Gabi", href: "/about/" },
    { label: "Your mouth and body", href: "/oral-systemic/" },
    { label: "The book", href: "/your-mouth-keeps-the-score/" },
    { label: "Primary Journal", href: "/blogs/" },
    { label: "Questions", href: "/faq/" },
    { label: "Primary Innovation Lab", href: "/primaryinnovationlab/" },
  ]},
];

export function SiteFooter({ collective = false }: {
  /** Adds the Collective page to the Visit links. */
  collective?: boolean
} = {}) {
  return (
    <footer className="site-footer" style={{ background: B.navy, padding: "56px 32px 36px" }}>
      <style>{`
        /* Phones: link groups side by side, and room for the bottom bar where a page has one. */
        @media (max-width: 720px) {
          .site-footer { padding: 44px 20px 100px !important; }
          .site-footer .footer-cols { grid-template-columns: 1fr 1fr !important; gap: 32px 20px !important; }
          .site-footer .footer-cols > :first-child { grid-column: 1 / -1; }
          .site-footer .footer-cols a { padding: 5px 0; }
          .site-footer .footer-cols > :last-child { grid-column: 1 / -1; columns: 2; column-gap: 20px; }
          .site-footer .footer-cols > :last-child > div { column-span: all; }
          .site-footer .footer-cols > :last-child a { break-inside: avoid; }
        }
      `}</style>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="footer-cols" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48, paddingBottom: 44, borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 18 }}>
              <img
                src="/images/primary-brand-logo.png"
                alt="Primary"
                style={{ height: 52, width: "auto", filter: "brightness(0) invert(1)" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 13, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, maxWidth: 260 }}>
              Integrative dentistry that looks at your whole health picture, not just your teeth.
            </p>
            <p style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 16 }}>
              11980 San Vicente Blvd, Suite 902<br />
              Los Angeles, CA 90049<br />
              <a href="tel:+13108268260" style={{ color: B.blue, textDecoration: "none" }}>(310) 826-8260</a><br />
              Mon to Thu 9 AM to 6 PM, Fri 9 AM to 5 PM
            </p>
          </div>

          {footerLinks.map(col => (
            <div key={col.heading}>
              <div style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em", marginBottom: 16 }}>{col.heading.toUpperCase()}</div>
              {[...col.links, ...(collective && col.heading === "Visit" ? [{ label: "The Primary Collective", href: "/collective/" }] : [])].map(link => (
                <a key={link.label} href={link.href} style={{ display: "block", fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.75)", textDecoration: "none", marginBottom: 10, transition: "color 0.2s" }}
                  onMouseOver={e => { (e.target as HTMLElement).style.color = B.blue; }}
                  onMouseOut={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.75)"; }}
                >{link.label}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="r-stack r-gap r-center" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} Gabi Dental Corp dba Primary Integrative Dentistry
          </span>
          <span style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <a href="/privacy/" style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
              onMouseOver={e => { (e.target as HTMLElement).style.color = B.blue; }}
              onMouseOut={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)"; }}
            >Privacy Policy</a>
            <a href="/terms/" style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
              onMouseOver={e => { (e.target as HTMLElement).style.color = B.blue; }}
              onMouseOut={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.55)"; }}
            >Terms of Service</a>
          </span>
          <span style={{ fontFamily: "var(--font-montserrat), 'Montserrat', Arial, sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", fontStyle: "italic" }}>
            Dr. Tzur Gabi, Founder
          </span>
        </div>
      </div>
    </footer>
  );
}
