/** Everyone on the team page, in the order a patient is likely to meet them. Nobody gets a bigger card. Photos live in /public/team/, 800 by 1000. */
export type TeamMember = {
  name: string
  role: string
  line: string
  /** Leave out until there is a real photo; the card shows the person's initial. */
  photo?: string
}

export const TEAM: TeamMember[] = [
  {
    name: "Cesar Ramos",
    role: "Patient coordinator",
    line: "Often the first voice you hear. Books new visits and checkups. Speaks Spanish and English.",
    photo: "/team/cesar.webp",
  },
  {
    name: "Silvia Martinez",
    role: "Practice director",
    line: "Runs the front desk, the schedule and insurance. With Dr. Gabi for more than ten years. Speaks Spanish and English.",
    photo: "/team/silvia.webp",
  },
  {
    name: "Leo",
    role: "New patient experience",
    line: "Takes your scans and photos on the first visit, and stays with you through the exam.",
    photo: "/team/leo.webp",
  },
  {
    name: "Dr. Tzur Gabi",
    role: "Prosthodontist",
    line: "Reads your Primary iD before the exam, then goes through it with you and tells you what the exam shows.",
    photo: "/team/gabi.webp",
  },
  {
    name: "Mila Miranda",
    role: "Treatment coordinator",
    line: "Goes through your plan, the costs and membership with you. Speaks Spanish and English.",
    photo: "/team/mila.webp",
  },
  {
    name: "Ruby",
    role: "Registered dental assistant, extended functions",
    line: "Beside you and Dr. Gabi during treatment, and checks lab work before it reaches you.",
    photo: "/team/ruby.webp",
  },
  {
    name: "Sonnet Danforth",
    role: "Registered dental assistant",
    line: "Assists during treatment, and follows your crown or aligners from the lab to your visit.",
    photo: "/team/sonnet.webp",
  },
  {
    name: "Almarie Burch",
    role: "Patient success manager",
    line: "Makes sure every call is answered well and every question gets followed up.",
    photo: "/team/almarie.webp",
  },
  {
    name: "Farhad Attaie",
    role: "Patient experience and systems",
    line: "Designs how a visit works, from your first question to your follow-up.",
    photo: "/team/farhad.webp",
  },
]

/** What the team commits to. From the golden rules in the Primary Culture Guide (v0.7), in words for patients. */
export const COMMITMENTS: { title: string; items: [string, string][] }[] = [
  {
    title: "To each other",
    items: [
      ["We honor our word", "We can't always keep it, but we can always honor it: we say so early and put it right."],
      ["We practice gratitude", "On the good days and on the hard ones."],
      ["We before me", "We are all teachers and all students. Together we do more than any of us can alone."],
    ],
  },
  {
    title: "To you",
    items: [
      ["A real hello", "A smile, eye contact and our names, so you know who is looking after you."],
      ["Care like family", "We treat every person as if they were our own family."],
      ["A warm goodbye", "You leave knowing exactly what happens next."],
    ],
  },
]

/** The same guide's habits with every patient. */
export const HABITS: [string, string][] = [
  ["We start from your words", "What you want comes first, so we begin with what you told us."],
  ["We are glad you came", "However long it has been since your last visit, nobody here will shame you."],
  ["We show you what we see", "You look at your own photos with us and hear what we found in plain words."],
  ["You decide", "We recommend, and we don't push. Saying no never changes how we treat you."],
]
