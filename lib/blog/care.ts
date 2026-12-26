import type { BlogPost } from "./posts"

type Care = { href: string; label: string }

const PAGES = {
  implants: { href: "/dental-implant/", label: "see how dental implants work here" },
  zirconia: { href: "/dental-implant/zirconia/", label: "see zirconia and titanium implants here" },
  emergency: { href: "/emergency-dentist/", label: "what to do if something hurts now" },
  airway: { href: "/airway-sleep/", label: "how we look at snoring and airway" },
  cosmetic: { href: "/cosmetic-dentistry/", label: "see what a smile makeover involves" },
  gums: { href: "/preventive-care/", label: "how we care for gums and cleanings" },
  opinion: { href: "/second-opinion/", label: "bring us your treatment plan" },
  aligners: { href: "/clear-aligners/", label: "see how clear aligners work here" },
  gabi: { href: "/about/", label: "meet Dr. Gabi" },
  body: { href: "/oral-systemic/", label: "how your mouth and body connect" },
  visit: { href: "/new-patient/", label: "what happens at your first visit" },
} satisfies Record<string, Care>

// First match on the post's address wins, so the specific ones come first.
const BY_SLUG: [RegExp, Care][] = [
  [/emergency/, PAGES.emergency],
  [/second-opinions/, PAGES.opinion],
  [/meet-dr/, PAGES.gabi],
  [/retenedor/, PAGES.aligners],
  [/ceramic|metal-free|zirconia/, PAGES.zirconia],
  [/implant/, PAGES.implants],
  [/airway/, PAGES.airway],
  [/veneers|bonding|contouring/, PAGES.cosmetic],
  [/microbiome|teething/, PAGES.gums],
  [/heart|skin|gateway|toxicity|root-cause/, PAGES.body],
]

/** The care page a journal post leads to. */
export const careFor = (post: BlogPost): Care =>
  BY_SLUG.find(([re]) => re.test(post.slug))?.[1] ?? PAGES.visit
