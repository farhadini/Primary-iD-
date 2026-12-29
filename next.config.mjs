/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preserve legacy WordPress trailing-slash URL pattern for SEO continuity.
  trailingSlash: true,

  // v0 defaults — keep until production-tested
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },

  // ─── 301 Redirects (preserve WordPress URL equity) ────────────────────────
  async redirects() {
    return [
      // One address for the site: www showed a second copy of every page.
      { source: "/:path*", has: [{ type: "host", value: "www.myprimaryid.com" }], destination: "https://myprimaryid.com/:path*", permanent: true },
      // Existing patients get their Primary iD (Primary iD Project: "1 Primary iD/Existing patient pathway.md").
      // Any query string passes through, so /welcome-back/?ctx=clinic opens the office iPad version.
      // Temporary on purpose: when the patient portal launches, this points at its sign-in.
      { source: "/welcome-back/", destination: "/primary-id/?for=existing", permanent: false },
      // Legacy root blog URLs (WordPress served posts at root) -> /blogs/[slug]/ to preserve SEO equity
      { source: "/dental-implants-a-friendly-guide-to-comfort-care-and-long-lasting-smiles/", destination: "/blogs/dental-implants-a-friendly-guide-to-comfort-care-and-long-lasting-smiles/", permanent: true },
      { source: "/emergency-dentist-los-angeles-ca-quick-compassionate-care-for-tooth-pain-and-injuries/", destination: "/blogs/emergency-dentist-los-angeles-ca-quick-compassionate-care-for-tooth-pain-and-injuries/", permanent: true },
      { source: "/how-ai-is-transforming-dental-diagnostics/", destination: "/blogs/how-ai-is-transforming-dental-diagnostics/", permanent: true },
      { source: "/integrated-360-approach-complete-wellness-through-oral-health/", destination: "/blogs/integrated-360-approach-complete-wellness-through-oral-health/", permanent: true },
      { source: "/beyond-prevention-the-era-of-proactive-health-partnership/", destination: "/blogs/beyond-prevention-the-era-of-proactive-health-partnership/", permanent: true },
      { source: "/your-smile-your-heart-understanding-the-connection/", destination: "/blogs/your-smile-your-heart-understanding-the-connection/", permanent: true },
      { source: "/understanding-root-cause-dentistry-a-functional-approach-to-oral-health/", destination: "/blogs/understanding-root-cause-dentistry-a-functional-approach-to-oral-health/", permanent: true },
      { source: "/oral-microbiome-testing-guide/", destination: "/blogs/oral-microbiome-testing-guide/", permanent: true },
      { source: "/reducing-toxicity-and-inflammation-a-functional-approach-to-dental-wellness/", destination: "/blogs/reducing-toxicity-and-inflammation-a-functional-approach-to-dental-wellness/", permanent: true },
      { source: "/emergency-dentist-los-angeles-ca-guide-to-quick-care-and-comfort/", destination: "/blogs/emergency-dentist-los-angeles-ca-guide-to-quick-care-and-comfort/", permanent: true },
      { source: "/cosmetic-dentistry-phoenix-arizona-creating-beautiful-comfortable-smiles-near-you/", destination: "/cosmetic-dentistry/", permanent: true }, // junk post removed; repointed to relevant page
      { source: "/full-mouth-dental-implants-cost/", destination: "/blogs/full-mouth-dental-implants-cost/", permanent: true },
      { source: "/root-canal-alternatives-what-science-actually-says/", destination: "/blogs/root-canal-alternatives-what-science-actually-says/", permanent: true },
      { source: "/3d-dental-scan-cbct/", destination: "/blogs/3d-dental-scan-cbct/", permanent: true },
      { source: "/beyond-brushing-understanding-sleep-and-your-airway/", destination: "/blogs/beyond-brushing-understanding-sleep-and-your-airway/", permanent: true },
      { source: "/proactive-dentistry-redefining-oral-healthcare/", destination: "/blogs/proactive-dentistry-redefining-oral-healthcare/", permanent: true },
      { source: "/ozone-therapy-for-teeth/", destination: "/blogs/ozone-therapy-for-teeth/", permanent: true },
      { source: "/beyond-labels-understanding-modern-dentistrys-evolution/", destination: "/blogs/beyond-labels-understanding-modern-dentistrys-evolution/", permanent: true },
      { source: "/second-opinions-precision-and-clarity-in-dental-care/", destination: "/blogs/second-opinions-precision-and-clarity-in-dental-care/", permanent: true },
      { source: "/meet-dr-tzur-gabi/", destination: "/blogs/meet-dr-tzur-gabi/", permanent: true },
      { source: "/beyond-brushing-your-oral-microbiome-and-total-wellness/", destination: "/blogs/beyond-brushing-your-oral-microbiome-and-total-wellness/", permanent: true },
      { source: "/your-skins-reflection-the-oral-dermal-connection/", destination: "/blogs/your-skins-reflection-the-oral-dermal-connection/", permanent: true },
      { source: "/gum-contouring-before-and-after/", destination: "/blogs/gum-contouring-before-and-after/", permanent: true },
      { source: "/como-limpiar-un-retenedor-dental/", destination: "/blogs/como-limpiar-un-retenedor-dental/", permanent: true },
      { source: "/before-after-full-arch-dental-implants/", destination: "/blogs/before-after-full-arch-dental-implants/", permanent: true },
      { source: "/are-veneers-permanent-cost/", destination: "/blogs/are-veneers-permanent-cost/", permanent: true },
      { source: "/ceramic-dental-implants-side-effects/", destination: "/blogs/ceramic-dental-implants-side-effects/", permanent: true },
      { source: "/best-oral-microbiome-test/", destination: "/blogs/best-oral-microbiome-test/", permanent: true },
      { source: "/are-veneers-bad-for-your-teeth/", destination: "/blogs/are-veneers-bad-for-your-teeth/", permanent: true },
      { source: "/are-veneers-permanent-before-after/", destination: "/blogs/are-veneers-permanent-before-after/", permanent: true },
      { source: "/all-on-4-dental-implants-zirconia/", destination: "/blogs/all-on-4-dental-implants-zirconia/", permanent: true },
      { source: "/metal-free-dental-implants-guide/", destination: "/blogs/metal-free-dental-implants-guide/", permanent: true },
      { source: "/are-ceramic-dental-implants-safe/", destination: "/blogs/are-ceramic-dental-implants-safe/", permanent: true },
      { source: "/cosmetic-dental-bonding-guide/", destination: "/blogs/cosmetic-dental-bonding-guide/", permanent: true },
      { source: "/teething-and-future-health-how-your-babys-first-teeth-set-the-foundation-for-a-lifetime-of-healthy-smiles-3/", destination: "/blogs/teething-and-future-health-how-your-babys-first-teeth-set-the-foundation-for-a-lifetime-of-healthy-smiles-3/", permanent: true },
      { source: "/the-mouth-your-gateway-to-complete-wellness-a-functional-perspective/", destination: "/blogs/the-mouth-your-gateway-to-complete-wellness-a-functional-perspective/", permanent: true },

      // Common variant / misspelling guards for high-traffic legacy URLs
      { source: "/dental-implants/", destination: "/dental-implant/", permanent: true },
      { source: "/cosmetic/", destination: "/cosmetic-dentistry/", permanent: true },
      { source: "/mercury-removal/", destination: "/safe-mercury-removal/", permanent: true },
      { source: "/amalgam-removal/", destination: "/safe-mercury-removal/", permanent: true },
      { source: "/holistic-dentistry/", destination: "/wholistic-dentistry/", permanent: true },

      // Legacy WordPress slugs that consolidate into new App Router pages
      { source: "/3-d-scanning/", destination: "/blogs/3d-dental-scan-cbct/", permanent: true },
      { source: "/3d-scanning/", destination: "/blogs/3d-dental-scan-cbct/", permanent: true },
      { source: "/dr-gabi/", destination: "/about/", permanent: true },
      { source: "/our-team/", destination: "/team/", permanent: true },
      { source: "/insurance/", destination: "/new-patient/", permanent: true },
      { source: "/new-patients/", destination: "/new-patient/", permanent: true },
      { source: "/new-patient-experience/", destination: "/new-patient/", permanent: true },
      { source: "/first-visit/", destination: "/new-patient/", permanent: true },
      { source: "/services/", destination: "/", permanent: true },
      { source: "/contact/", destination: "/new-patient/", permanent: true },

      // ─── Legacy ranked/backlinked service pages (SEO cutover) ──────────────
      // These WordPress service URLs currently rank for Brentwood keywords and/or
      // carry backlinks. The new IA folds them into pathway/dimension pages, so
      // 301 each to its closest-fit page to preserve rankings + link equity.
      { source: "/oral-rehabilitation/", destination: "/dental-implant/", permanent: true },       // rank 1
      { source: "/white-spot-removal/", destination: "/cosmetic-dentistry/", permanent: true },    // rank 1
      { source: "/exams-cleaning-and-whitening/", destination: "/preventive-care/", permanent: true }, // rank 3
      { source: "/prf/", destination: "/dental-implant/", permanent: true },                       // rank 3
      { source: "/ai-technology/", destination: "/blogs/how-ai-is-transforming-dental-diagnostics/", permanent: true },                // rank 3 (DA92 backlink)
      { source: "/cosmetic-bonding/", destination: "/cosmetic-dentistry/", permanent: true },      // rank 4
      { source: "/periodontics/", destination: "/preventive-care/", permanent: true },             // rank 5
      { source: "/dna-testing/", destination: "/five-dimensions/", permanent: true },              // rank 11
      { source: "/emergency-dentist-brentwood/", destination: "/emergency-dentist/", permanent: true },  // rank 15
      { source: "/smile-makeover/", destination: "/cosmetic-dentistry/", permanent: true },        // rank 19
      { source: "/root-canals/", destination: "/wholistic-dentistry/", permanent: true },          // rank 20
      { source: "/emergency-dentistry/", destination: "/emergency-dentist/", permanent: true },          // rank 20
      { source: "/crowns/", destination: "/cosmetic-dentistry/", permanent: true },                // rank 21
      { source: "/invisalign/", destination: "/clear-aligners/", permanent: true },                  // rank 21
      { source: "/veneers/", destination: "/cosmetic-dentistry/", permanent: true },               // rank 29
      { source: "/oral-surgery/", destination: "/dental-implant/", permanent: true },              // DA91 backlink

      // /book?pathway=X (query-string) → /book/X/ (clean URL)
      // Note: Next.js redirects evaluate before query parsing, so we use `has` for query matches.
      {
        source: "/book",
        has: [{ type: "query", key: "pathway", value: "preventive" }],
        destination: "/book/preventive/",
        permanent: true,
      },
      {
        source: "/book",
        has: [{ type: "query", key: "pathway", value: "airway" }],
        destination: "/book/airway/",
        permanent: true,
      },
      {
        source: "/book",
        has: [{ type: "query", key: "pathway", value: "cosmetic" }],
        destination: "/book/cosmetic/",
        permanent: true,
      },
      {
        source: "/book",
        has: [{ type: "query", key: "pathway", value: "implants" }],
        destination: "/book/implants/",
        permanent: true,
      },
      {
        source: "/book",
        has: [{ type: "query", key: "pathway", value: "longevity" }],
        destination: "/book/longevity/",
        permanent: true,
      },

      // /membership/ is now a page on this site (app/membership/). The old 301 to
      // Subscribili is gone; enrolment links out from the page once the
      // Subscribili URL is confirmed.

      // ── Booking ───────────────────────────────────────────────────────────
      // /book/ and its preventive, airway, cosmetic, implants and longevity doors
      // are the booking page (app/book/, lib/booking.ts). These doors still open
      // the question flow, which ends in a call: aligners, second opinion, pain.
      // Not permanent (307): a 308 caches hard and is painful to reverse.
      { source: "/book/aligners/",   destination: "/primary-id/?door=aligners",   permanent: false },
      // The aligner door was "orthofx" until 21 Oct 2026; old links and ads still land.
      { source: "/book/orthofx/",    destination: "/primary-id/?door=aligners",   permanent: false },
      { source: "/book/second-opinion/", destination: "/primary-id/?door=second_opinion", permanent: false },
      { source: "/book/pain/",       destination: "/primary-id/?door=pain",       permanent: false },

      // Spec P1-01 L4: one Pathfinder. /diagnostics/ ran its own 40-question quiz
      // that captured no door, campaign or texting consent; it now opens the flow.
      { source: "/diagnostics/", destination: "/primary-id/", permanent: false },

      // Spec P1-01 L2: legacy booking links still inside blog posts that 404'd.
      { source: "/your-first-visit/",   destination: "/new-patient/", permanent: true },
      { source: "/new-patient-special/", destination: "/new-patient/", permanent: true },
      { source: "/survey.php",          destination: "/book/",        permanent: false },

      // Site audit, 25 Dec 2026: pages folded into the one that answers the same question.
      { source: "/why-primary/",     destination: "/",               permanent: false },
      { source: "/research/",        destination: "/oral-systemic/", permanent: false },
      { source: "/primary-id-plus/", destination: "/longevity/",     permanent: false },
      { source: "/whitening/",       destination: "/teeth-whitening/", permanent: true },
      { source: "/tmj/",             destination: "/jaw-pain/",      permanent: true },
      // Old addresses still linked from journal posts.
      { source: "/zirconia-implants-what-are-they/", destination: "/dental-implant/zirconia/", permanent: true },
      { source: "/subperiosteal-implants/", destination: "/dental-implant/", permanent: true },
      { source: "/ozone-therapy/",   destination: "/blogs/ozone-therapy-for-teeth/", permanent: true },
      { source: "/regenerative-endodontics/", destination: "/blogs/root-canal-alternatives-what-science-actually-says/", permanent: true },
      { source: "/what-is-dna-dentistry/", destination: "/five-dimensions/", permanent: true },
      { source: "/integrative-dentistry-vs-holistic-dentistry/", destination: "/wholistic-dentistry/", permanent: true },
      { source: "/naturopathic-medicine/", destination: "/wholistic-dentistry/", permanent: true },

      // Site audit, 29 Dec 2026: old addresses that search engines still hold and that showed "not found".
      { source: "/dr-tzur-gabi/", destination: "/about/", permanent: true },
      { source: "/our-practice/", destination: "/team/", permanent: true },
      { source: "/testimonials/", destination: "/", permanent: true },
      { source: "/reviews/", destination: "/", permanent: true },
      { source: "/contact-us/", destination: "/book/", permanent: true },
      { source: "/blog/", destination: "/blogs/", permanent: true },
      { source: "/monthly-gab/", destination: "/blogs/", permanent: true },
      { source: "/the-monthly-gab-october-issue/", destination: "/blogs/", permanent: true },
      { source: "/esthetic/", destination: "/cosmetic-dentistry/", permanent: true },
      { source: "/dental-crowns/", destination: "/cosmetic-dentistry/", permanent: true },
      { source: "/dentures/", destination: "/dental-implant/", permanent: true },
      { source: "/full-mouth-reconstruction/", destination: "/dental-implant/", permanent: true },
      { source: "/sleep-apnea/", destination: "/airway-sleep/", permanent: true },
      { source: "/holistic-dentist/", destination: "/wholistic-dentistry/", permanent: true },
      { source: "/gum-disease/", destination: "/preventive-care/", permanent: true },
      { source: "/teeth-whitening-brentwood/", destination: "/teeth-whitening/", permanent: true },
      { source: "/patient-forms/", destination: "/new-patient/", permanent: true },
      { source: "/financing/", destination: "/faq/", permanent: true },
      { source: "/doctor-referral.php", destination: "/book/", permanent: true },
      { source: "/patient-referral.php", destination: "/book/", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", permanent: true },

      // TODO(farhad): add 1:1 redirects for all 31 legacy /blogs/[slug] URLs
      // once we have the WordPress export. Until then, /blogs/[slug] routes
      // are served by app/blogs/[slug]/page.tsx and the data layer.
    ]
  },
}

export default nextConfig
