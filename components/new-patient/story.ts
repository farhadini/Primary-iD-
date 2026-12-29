/**
 * The new patient visit, told once. The page draws it and the team's version is
 * written from it. The order and who does what follow the Journey Board, steps 1 to 14.
 * Leave out what isn't practice yet (the morning huddle is still a proposal) and
 * any minute-by-minute timing (Dr. Gabi hasn't agreed to one).
 */
export type Reason = {
  key: string
  /** The patient's own words. */
  say: string
  think: string
  sees: string
  plan: [string, string, string]
}

/** The same examples as the homepage's sample visit (components/home/behavior.js). */
export const REASONS: Reason[] = [
  {
    key: "gums",
    say: "My gums bleed",
    think: "I probably brush too hard.",
    sees: "A few deeper gaps around your back teeth. That’s where the bleeding starts.",
    plan: ["Treat the gums around those teeth", "Whitening, once your gums are calm", "The bone around those teeth"],
  },
  {
    key: "white",
    say: "I want whiter teeth",
    think: "It’s all the coffee.",
    sees: "Some of it is. One tooth is dark from the inside, and whitening alone won’t match it.",
    plan: ["Find out why that tooth went dark", "Whitening in the chair", "Thin enamel, so we whiten gently"],
  },
  {
    key: "jaw",
    say: "My jaw aches",
    think: "It’s just stress.",
    sees: "Flat spots on your back teeth, the kind clenching leaves. Stress may be part of it.",
    plan: ["A night guard, shaped to your bite", "Bodywork for your jaw and neck", "The wear on your teeth"],
  },
  {
    key: "airway",
    say: "I snore",
    think: "Everyone in my family does.",
    sees: "A narrow space behind your tongue. A picture can’t show how you sleep, so we’d test it.",
    plan: ["A sleep test, read by a sleep doctor", "Talk through what the doctor finds", "Signs of grinding"],
  },
]

export type Step = {
  key: "tell" | "arrive" | "see" | "scan" | "read" | "plan"
  /** The word on the spine. */
  short: string
  title: string
  line: string
  who?: { name: string; photo: string; does: string }
  tag?: string
}

export const STEPS: Step[] = [
  {
    key: "tell",
    short: "At home",
    title: "Tell us what you want",
    line: "Answer a few questions about your mouth, sleep, food and family. That’s your Primary iD, and we read it before you arrive.",
    who: { name: "Cesar", photo: "/team/cesar.webp", does: "helps you book" },
  },
  {
    key: "arrive",
    short: "Welcome",
    title: "Walk in and be known",
    line: "We greet you by name. We already know why you came, so you don’t start from zero.",
    who: { name: "Silvia", photo: "/team/silvia.webp", does: "welcomes you" },
  },
  {
    key: "see",
    short: "Your teeth",
    title: "See your own teeth on screen",
    line: "Close-up photos, a gum check and the x‑rays you need. If your plan calls for it, a 3D model of your teeth.",
    who: { name: "Leo", photo: "/team/leo.webp", does: "stays with you through the exam" },
  },
  {
    key: "scan",
    short: "3D scan",
    title: "See what a mirror can’t show",
    line: "Roots, bone, jaw joints and airway in one 3D picture. You stay still for a moment.",
    tag: "With insurance or as a member",
  },
  {
    key: "read",
    short: "Dr. Gabi",
    title: "Hear what it all means",
    line: "Dr. Gabi starts with your own words, then shows you what’s healthy and what to fix.",
    who: { name: "Dr. Gabi", photo: "/team/gabi.webp", does: "examines you and explains" },
  },
  {
    key: "plan",
    short: "Your plan",
    title: "Go home with one clear plan",
    line: "What to do first, what can wait, and the fee for each step in writing. Nothing starts until you say so.",
    who: { name: "Mila", photo: "/team/mila.webp", does: "goes through the plan and costs" },
  },
]
