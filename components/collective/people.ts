/**
 * The people of the Primary Collective, for /collective/ and the homepage.
 * Farhad confirmed on 25 Dec 2026 that all four approved their entries.
 */
export type Person = {
  name: string
  short: string
  role: string
  line: string
  detail: string[]
  photo: string
  /** The shorter card on the homepage. */
  home: {
    role: string
    line: string
    photo: string
    /** Which part of the photo phones hold on to, so the whole face shows. */
    at: string
  }
}

export const PEOPLE: Person[] = [
  {
    name: "Dr. Teresa Wlasiuk, DAOM",
    short: "Dr. Wlasiuk",
    role: "Acupuncture · Facial therapy",
    line: "Acupuncture and East Asian medicine, built around the jaw, the face and the muscles that clench them.",
    detail: [
      "Acupuncture and East Asian medicine, with a practice built around the jaw, the face and the muscles that clench them.",
      "Her Deep Tissue Facial Therapy works the masseter, the temporalis and the muscles of the neck, following her own anatomy maps and keeping clear of the arteries in the neck. Patients go home with a gua sha ritual for the days between sessions.",
    ],
    photo: "/collective/teresa.webp",
    home: { role: "Acupuncture and facial therapy", line: "For the muscles that do the clenching, in your jaw and face.", photo: "/collective/teresa-card.webp", at: "15%" },
  },
  {
    name: "Dr. Jodie Gibson, DC",
    short: "Dr. Gibson",
    role: "Chiropractic",
    line: "Chiropractic, functional and regenerative medicine for the neck, posture and the jaw.",
    detail: [
      "Chiropractic, functional and regenerative medicine, focused on the neck, posture and the tension around the jaw.",
      "Your jaw, neck and shoulders move together. When Dr. Gabi’s team notes a tight jaw or worn teeth, Dr. Gibson can look at what the neck and posture are doing at the same time.",
    ],
    photo: "/collective/jodie.webp",
    home: { role: "Functional chiropractic", line: "For the neck and posture behind a tight jaw.", photo: "/collective/jodie-card.webp", at: "35%" },
  },
  {
    name: "Sarah Wakabayashi",
    short: "Sarah",
    role: "Craniosacral therapy",
    line: "Quiet, light-touch work for the head and neck, from twenty years of hands-on practice.",
    detail: [
      "Twenty years of hands-on work, starting at massage therapy school with craniosacral therapy and structural integration.",
      "Sessions are quiet and the touch is light. Sarah also teaches and coaches everyday habits, from food to rest, so you know what to do for your body at home.",
    ],
    photo: "/collective/sarah.webp",
    home: { role: "Craniosacral therapy", line: "Light, hands-on work for tension in the head and neck.", photo: "/collective/sarah-card.webp", at: "0%" },
  },
  {
    name: "JR Lemon",
    short: "JR",
    role: "Performance Systems Architect",
    line: "Former NFL running back and NBC series regular who coaches the whole system, from training to sleep.",
    detail: [
      "Stanford engineer, NFL running back, model, then four and a half years as a series regular on NBC. Each career tested a different system: speed and strength, body and skin, then stress and focus under pressure. He now coaches them together, from training and sleep to the gut and the nervous system.",
      "For people who are already well and want more from their body. He starts from the record the Collective has already built, so nothing is tested twice.",
    ],
    photo: "/collective/jr.webp",
    home: { role: "Performance coaching", line: "For strength and movement, when you feel well and want more.", photo: "/collective/jr-card.webp", at: "65%" },
  },
]
