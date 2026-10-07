# Handoff brief — build /membership on myprimaryid.com

Paste this whole file into Claude Code as the first message, with the repo
`farhadini/Primary-iD-` connected. The finished page already exists as a file
at `~/Downloads/membership-page.tsx` (and as a git patch at
`~/Downloads/membership-page.patch`) — use it if you have it, otherwise build
from the spec below. Both produce the same page.

---

## The task

Add a membership page at `/membership/` on the Primary Integrative Dentistry
site (Next.js App Router, deployed on Vercel as `v0-invitation-landing-page`,
serving www.myprimaryid.com).

Two changes:

1. **Create `app/membership/page.tsx`** — a client component that wraps its
   content in the site's own `SiteHeader` and `SiteFooter` from
   `@/components/site-shell`, so the nav and footer match every other page.
   Style with inline styles in the site's palette, the same way
   `app/preventive-care/page.tsx` does. No new dependencies.

2. **Remove the redirect that shadows it.** `next.config.mjs` contains a 301
   from `/membership/` to `https://primaryid.subscribili.com`. It fires before
   the route, so delete or comment out that block. Note it is a *permanent*
   redirect, so browsers that have hit `/membership/` before may keep going to
   Subscribili until their cache clears — that is expected, not a bug.

Then open a pull request. Do not move the production domain; a Vercel preview
build is what gets reviewed first.

---

## Page spec

Palette (already used across the site): navy `#0E2240`, blue `#24A7E0`,
cream `#FAF8F5`, warm white `#FEFCF9`, body `#4A4A5A`, muted `#8A8A9A`,
hairline `rgba(14,34,64,0.08)`. Headings Georgia; body the system sans stack.
One italic blue phrase per section heading, no more.

### Hero

Eyebrow: MEMBERSHIP

H1: **$1,220 of care before you use it once.** *Then everything else gets cheaper.*

Lede: Primary iD is one fee a year. It covers the imaging, the screening, the
extra preventive visit and the longevity consultation that decide how well the
next twenty years go — and it sets the price of everything else we do, with no
annual maximum.

### Included every year, at the fees we regularly charge

A bordered table, label left, price right, last row highlighted:

| | |
|---|---|
| 3D scan — jaws, airway, sinuses, head and neck | $500 |
| Oral cancer screening | $150 |
| One more preventive visit than you have now | $225 |
| The periodic exam that goes with it | $150 |
| Longevity and peptide consultation | $195 |
| Your Primary iD, re-scored and read at every visit | — |
| Unlimited second opinions, on any plan from any dentist | — |
| **Included, every year** | **$1,220** |

Pull quote after it, Georgia, navy: *The scan alone costs more than the membership.*
Then: Most dental plans pay about seventeen cents on the dollar toward a 3D
scan, which is why almost nobody has had one.

### What a year can look like

Intro: That $1,220 arrives before any treatment. The larger number is usually
what the member rate saves on the work itself — here is one member's year.

| | |
|---|---|
| Included every year — scan, screening, visit, exam, consultation | $1,220 |
| One porcelain crown — $2,150, at 25% off | $537 |
| In-office whitening — $395, at 20% off | $79 |
| A night guard — $675, at 20% off | $135 |
| **What that year is worth** | **$1,971** |
| **Your fee for the year** | **$499** |

Footnote, muted: An illustration, not a promise — what you use is up to you and
your treatment. Fees shown are the ones Primary regularly charges.

### Plan card (right column on desktop, full width on mobile)

$499 / year. Under it: Or $129 a quarter, or $45 a month, on a twelve-month term.

Bulleted list:
- A 3D scan of the head and neck and an oral cancer screening, every year
- One more preventive visit than you have now — a third if you are insured, your first if you are not
- Your Primary iD, re-scored every year and read at every visit
- A longevity and peptide consultation, once a year — labs billed separately
- Member pricing on everything we do, published in advance, with no annual maximum
- Unlimited second opinions — send us any treatment plan, from any dentist

Button: **Build your Primary iD** → `/primary-id/`
Small print: Start with your iD — free, about six minutes. Your membership
begins with the ninety-minute first visit.

### Every price, *published in advance.*

Intro: Member pricing runs across everything we do — including the work people
come in wanting. Your dental plan contributes nothing toward most of it.

Two columns of label/rate rows:

Restorative — fillings, crowns · 25% off
Endodontics — root canals · 25% off
Periodontics — deep cleaning, grafting · 20% off
Prosthodontics — bridges, dentures · 20% off
Oral surgery — extractions · 20% off
Implants — placement and crown · 15% off
Clear aligners · 10% off
Whitening, in-office and take-home · 20% off
Cosmetic bonding and veneers · 20% off
Night guards · 20% off
Sleep appliances · 15% off
Longevity and functional medicine visits · 20% off
Salivary and oral microbiome panels · lab cost + $50
Products we stock, all year · 15% off

Footnote: Member rates are fixed, published in advance and confirmed in writing
before anything is scheduled. Treatment, laboratory fees and diagnostic panels
are charged separately at the member rate.

### Your first ninety minutes. *Everything, looked at at once.*

Lede: Most first appointments are fifteen minutes and a set of X-rays. Yours is
ninety minutes with Dr. Tzur Gabi, prosthodontist, and it ends with a written
plan you can hold, with prices on it.

Four steps in one bordered strip (four columns on desktop, stacked on mobile):

1. **Before · online — Build your iD.** Forty questions, about six minutes. Your
   score exists before you arrive, so the visit starts further along.
2. **The imaging — A 3D scan, head and neck.** Jaws, roots, sinuses, airway and
   the structures of the neck — everything an X-ray of your teeth never shows.
3. **With Dr. Gabi — The full examination.** Teeth, gums, bite, wear and an oral
   cancer screening — read against your iD rather than in isolation.
4. **Before you leave — Your written plan.** What he saw, what it means, what to
   do now and what to leave alone — with every price written down in advance.

Closing line: **Nothing is decided in the chair.** You leave with the plan, the
prices and the reasons, and you decide at home. **Have dental insurance?** Bring
your card — we bill your plan first and tell you what your benefit is worth
before it resets.

### Questions people ask

Five `<details>` items: Is this insurance? / I already have dental insurance.
Does this replace it? / What does $499 actually include? / Can I pay monthly? /
What is the Primary iD? (Answers are in `membership-page.tsx`; keep them to the
compliance rails below.)

### Close (navy band)

H2: Six minutes for your iD. *Ninety for the visit that reads it.*
Buttons: Build your Primary iD → `/primary-id/` · Call (310) 564-8990 → `tel:+13105648990`
Under it: Brentwood, Los Angeles · Founded by Dr. Tzur Gabi, prosthodontist

### Disclosures (small, muted, end of page)

Primary iD is a membership with Primary Integrative Dentistry. It is not dental
insurance, it is not a qualified health plan, and it does not pay for treatment.
Member rates are discounts off the fees we regularly charge and are confirmed in
writing before treatment is scheduled. The Primary iD score is directional — it
is not a diagnosis and it is not a measure of biological age. Coverage, maximums
and reimbursement vary by dental plan; we confirm yours in writing before
anything is scheduled.

---

## Compliance rails — do not break these

- Membership is **not insurance** and does not pay for treatment. Say so.
- **No "up to" or "as low as."** Every rate is one published number.
- Dr. Gabi is a **prosthodontist** (B&P 651). Never "oral physician", never
  "orthodontist", never "specialises in orthodontics".
- The Primary iD is **directional** — not a diagnosis, not a measure of
  biological age. Both disclaimers wherever a score appears.
- **No claim that the membership fee credits toward treatment.** It is pending
  counsel and must stay off the page.
- **No mention of the $99 first visit.** That is the new-patient offer, decided
  separately, and it does not belong on the membership page.
- Process claims only. Never "reduces inflammation", "treats sleep apnea",
  "extends longevity".

## Fees — confirmed, do not change

Every price on this page was verified against the practice's own Open Dental
schedule ("Dr. Gabi") on 29 September 2026, checked against what was actually
charged over twelve months:

| Code | | Fee | Completions |
|---|---|---|---|
| D0367 | 3D scan, head and neck | $500 | 610 |
| D0431 | Oral cancer screening | $150 | 344 |
| D1110 | Cleaning, adult | $225 | 898 |
| D0150 | Comprehensive exam | $150 | 349 |
| — | Longevity and peptide consultation | $195 | — |
| | **Included value** | **$1,220** | |

And for the worked example: crown D2740 $2,150 (25% off = $537 saved),
in-office whitening D9972 $395 (20% = $79), night guard D9944 $675 (20% = $135),
total value $1,971 against the $499 fee. These numbers are settled — use them
exactly.

## Known gap — flag, do not invent

**No enrolment link yet.** Membership is sold through Subscribili
(`myprimaryid.subscribili.com`) but the exact URL was marked unconfirmed in
`next.config.mjs`. Build the page with one call to action — "Build your Primary
iD" → `/primary-id/` — and leave a clearly marked TODO where the second button
goes. Do not guess a URL.

## Before it merges

- The page renders with the real site nav and footer
- No horizontal scrolling at 390px
- Every "Build your Primary iD" goes to `/primary-id/`
- `next build` passes
- Check the Vercel **preview** URL before the production domain moves
