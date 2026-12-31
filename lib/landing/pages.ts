import type { Landing } from "./types"

// ─────────────────────────────────────────────────────────────────────────
// The words on the service landing pages. One entry is one page.
//
// Before you change a line:
//   · Prices shown here are the regular fees and member rates on /membership/,
//     and the visit prices set on 15 Dec 2026. Any other price is left as
//     "in writing before we start" until it is set. Don't add one here first.
//   · We never say we treat sleep apnea, lower inflammation or lengthen life.
//   · We never count cleanings for people.
//   · It is always "oral cancer".
// ─────────────────────────────────────────────────────────────────────────

const book = (door: string, label = "Book a visit") => ({ href: `/book/${door}/`, label })

const FIRST_VISIT_ROWS = [
  { t: "With PPO insurance", p: "The full first visit, billed to your plan.", v: "Your plan first" },
  { t: "As a member", p: "The full first visit and 3D scan are included.", v: "$499 a year" },
  { t: "Express Visit", p: "Photos, a gum check and time with Dr. Gabi.", v: "$99" },
]

const PPO = {
  q: "Do you take my insurance?",
  a: "We take PPO plans. We check your benefits before your visit, so you know what your plan pays and what is left for you.",
}

export const PAGES: Record<string, Landing> = {
  crowns: {
    slug: "crowns",
    name: "Dental crowns",
    title: "Dental Crowns in Brentwood, Los Angeles",
    description:
      "Metal-free crowns in Brentwood, Los Angeles, made from a 3D scan in two visits. Watch what happens to the tooth, what happens if it waits, and how to get ready.",
    pathway: "cosmetic",
    kind: "plan",
    eyebrow: "Your treatment plan: a crown",
    h1: ["Keep the tooth", "you already have."],
    lead: "Dr. Gabi has recommended a crown. See what it does, what happens if it waits, and how to get ready.",
    image: { src: "/films/crown/finished.webp", alt: "A finished crown on a back tooth, shown as a 3D model", kind: "ph" },
    book: { href: "/book/?way=existing", label: "Book your crown visit" },
    second: "Ask a question first",
    film: {
      src: "/films/crown/crown.mp4",
      poster: "/films/crown/poster.jpg",
      alt: "A 3D film of a broken back tooth, what happens if it is left, and how a crown is made and fitted",
      length: 77.5,
      eyebrow: "The film, 78 seconds",
      h: ["See your crown,", "start to finish."],
      p: "Watch it before you decide. No sound needed.",
      parts: [
        { t: "Today", p: "A corner has broken off, with decay under it.", at: 0 },
        { t: "If it waits", p: "Decay can reach the nerve, and the tooth can be lost.", at: 10 },
        { t: "The treatment", p: "The tooth is rebuilt and scanned, then your crown goes on.", at: 27 },
        { t: "Getting ready", p: "What to plan for, and what to tell us before you come.", at: 66.5 },
      ],
    },
    now: {
      h: ["Before", "your crown visit"],
      p: "Four things make both visits easy.",
      items: [
        { t: "Plan two visits", p: "About 60 minutes each." },
        { t: "Tell us what you take", p: "Medicines and allergies, before we numb you." },
        { t: "Wait to eat", p: "After each visit, until the numbness has faded." },
        { t: "Go easy on the temporary", p: "It protects the tooth until your crown is ready." },
      ],
    },
    care: {
      h: ["Two visits,", "about an hour each"],
      items: [
        { t: "Visit one", p: "The area is numbed, the decay comes out and the tooth is rebuilt and shaped." },
        { t: "A 3D scan", p: "No putty. The scan goes to the lab the same day." },
        { t: "A temporary", p: "It protects the tooth while your crown is made." },
        { t: "Visit two", p: "We check the fit, the bite and the color, then cement your crown." },
        { t: "After that", p: "We look at it at every visit, with the rest of your mouth." },
      ],
    },
    cost: {
      h: ["Members pay", "25% less."],
      p: "Your fee is in your written plan. If you aren’t a member yet, ask us to show you the crown both ways.",
      rows: [
        { t: "Your fee", p: "For this tooth and this material.", v: "In your plan" },
        { t: "With PPO insurance", p: "We check what your plan pays before your visit.", v: "Your plan first" },
        { t: "As a member", p: "Membership is $499 a year.", v: "25% off" },
      ],
    },
    who: {
      h: ["Made by", "a prosthodontist."],
      p: "That is the dental specialty for rebuilding and replacing teeth. Dr. Gabi checks your bite before he designs a crown, because a bad bite is what breaks them.",
    },
    faq: [
      { q: "Do I really need a crown?", a: "Not always. A smaller crack or cavity can sometimes be fixed with a filling or an onlay, which keeps more of your tooth. Dr. Gabi shows you the tooth on screen and tells you which one he would choose, and why." },
      { q: "What happens if I wait?", a: "A cracked or decayed tooth doesn’t heal. The decay can reach the nerve, and then the tooth may need a root canal, or may not be savable. Treating it earlier is usually the smaller job." },
      { q: "Will I feel it?", a: "The area is numbed before anything else happens, and we wait until it has worked. Tell us if you are nervous. We go at your pace." },
      { q: "What is the crown made of?", a: "Porcelain or zirconia, with no metal underneath. If you know you react to a material, tell us before your visit." },
      { q: "How long does a crown last?", a: "Many last ten years or more. Grinding and a bad bite shorten that, so we check both before we make yours." },
      PPO,
    ],
    ask: {
      h: ["Ask us anything", "before you decide."],
      p: "We’ll call, answer your questions and book both visits if you’re ready.",
      form: {
        reason: "Restorative: crown",
        visit: "Crown visit",
        question: { key: "have", q: "What would help most?", options: ["I’m ready to book", "A question about the treatment", "A question about the cost", "I’d like to wait"] },
        submit: "Call me about my crown",
        purpose: "to talk through your crown",
      },
    },
  },
  "cosmetic-dentistry": {
    slug: "cosmetic-dentistry",
    name: "Cosmetic dentistry",
    title: "Cosmetic Dentist in Brentwood, Los Angeles",
    description:
      "Veneers, whitening, bonding and smile makeovers in Brentwood, Los Angeles. See your new smile on your own face first, with the fee in writing.",
    pathway: "cosmetic",
    eyebrow: "Cosmetic dentistry in Brentwood",
    h1: ["A new smile that", "still looks like you."],
    lead: "See it on your own face first, then decide. You get the plan and the fee in writing.",
    image: { src: "/home/c-makeover.webp", alt: "Six hand-shaped porcelain veneers", kind: "ob" },
    book: book("cosmetic", "Book a smile visit"),
    second: "Ask us to call you",
    sort: {
      h: ["Start with what", "bothers you most."],
      p: "Start with the smallest thing that gets you there. In the right order, you often need less.",
      options: [
        { a: "The color", r: "Then we start with whitening. It may be all you need." },
        { a: "The shape, a chip or a gap", r: "Then we look at bonding first, and veneers only where they add something." },
        { a: "White or brown spots", r: "Then we find out what the spots are. Some can be blended without drilling." },
        { a: "They’re crooked", r: "Then we straighten before we cover anything. Fewer teeth may need a veneer." },
        { a: "They’re worn down", r: "Then we find out what wore them, so the new ones are protected." },
      ],
    },
    care: {
      h: ["Five ways", "to get there"],
      items: [
        { t: "Whitening", p: "Top and bottom, here in the office, in about an hour.", href: "/teeth-whitening/", link: "About whitening" },
        { t: "Bonding", p: "A tooth-colored resin shaped by hand to fix chips, gaps and small edges." },
        { t: "Veneers", p: "Thin porcelain on the front of a tooth. We keep as much of your own enamel as we can." },
        { t: "Clear aligners", p: "Straighter teeth, with a 3D preview of the finish before you start.", href: "/clear-aligners/", link: "About aligners" },
        { t: "Crowns", p: "Metal-free porcelain for teeth that are cracked, worn or already heavily filled." },
      ],
    },
    cost: {
      h: ["You see the fee", "before you say yes."],
      p: "Cosmetic work depends on how many teeth and which material, so we price it after we’ve looked. Members pay less for all of it.",
      rows: [
        { t: "Whitening in the chair", p: "Both arches. Included with membership.", v: "$450" },
        { t: "Bonding and crowns", p: "Member rate", v: "25% off" },
        { t: "Veneers", p: "Member rate", v: "20% off" },
        { t: "Clear aligners", p: "Member rate", v: "10% off" },
        { t: "Membership", v: "$499 a year" },
      ],
    },
    who: {
      h: ["Designed by", "a prosthodontist."],
      p: "That is the dental specialty for rebuilding and replacing teeth. Dr. Gabi checks your bite before designing your smile, because a bad bite is what chips new teeth.",
      quote: { text: "He genuinely listens and is never rushed.", name: "Sarah H., on Google" },
    },
    faq: [
      { q: "Will my teeth look fake?", a: "They shouldn’t. We design the shape and shade on your own photos, and you approve it on screen before we touch a tooth." },
      { q: "Do veneers ruin your teeth?", a: "Most veneers need a little enamel removed, and that part can’t be undone. That’s why we look at whitening, straightening and bonding first." },
      { q: "How long do veneers last?", a: "Many last ten years or more. Grinding and a bad bite shorten that, so we check both before we start." },
      { q: "Does insurance cover it?", a: "Purely cosmetic work usually isn’t covered. If a tooth is broken or decayed, part of it may be. We check before you decide." },
      { q: "Are the materials metal-free?", a: "Our veneers and crowns are porcelain or zirconia, with no metal underneath. If you know you react to a material, tell us before your visit." },
    ],
    ask: {
      h: ["Tell us what", "you’d change."],
      p: "We’ll call to talk it through and find a time that works for you.",
      form: {
        reason: "Cosmetic: smile design",
        visit: "Smile visit",
        question: { key: "want", q: "What are you thinking about?", options: ["Whiter teeth", "Veneers or bonding", "A full makeover", "I’m not sure yet"] },
        submit: "Call me about my smile",
        purpose: "to talk through your smile",
      },
    },
  },

  "teeth-whitening": {
    slug: "teeth-whitening",
    name: "Teeth whitening",
    title: "Teeth Whitening in Brentwood, Los Angeles",
    description:
      "In-office teeth whitening in Brentwood, Los Angeles. Top and bottom in about an hour, $450, or included in the $499 yearly membership.",
    pathway: "cosmetic",
    eyebrow: "Teeth whitening in Brentwood",
    h1: ["Whiter teeth", "in about an hour."],
    lead: "Top and bottom, here in the office, once we know your teeth are ready for it.",
    image: { src: "/home/c-white.webp", alt: "A fan of tooth shades from dark to white", kind: "ob" },
    book: book("cosmetic", "Book whitening"),
    second: "Ask us to call you",
    sort: {
      h: ["Fillings and crowns", "don’t whiten."],
      p: "Whitening only changes natural teeth, so what is on your front teeth decides the plan.",
      options: [
        { a: "Nothing on your front teeth", r: "Then whitening alone may be enough. We check for decay first." },
        { a: "A filling, crown or veneer", r: "Then we whiten first, and match that tooth afterward." },
        { a: "You’re not sure", r: "That’s common. We’ll show you at your visit." },
      ],
    },
    care: {
      h: ["What happens", "on the day"],
      items: [
        { t: "We check first", p: "Whitening over decay or a crack can hurt. We look for both before we start." },
        { t: "We pick the shade", p: "You see where you are and where you could be, against your own skin and eyes." },
        { t: "We whiten", p: "Your gums are covered, the gel goes on, and you can listen to something for an hour." },
        { t: "You keep it", p: "We tell you what stains most in the first two days, and how to top it up." },
      ],
    },
    cost: {
      h: ["One price,", "both arches."],
      p: "If you were going to have a checkup this year anyway, the membership usually costs less than paying for the two apart.",
      rows: [
        { t: "Whitening in the chair", p: "Top and bottom", v: "$450" },
        { t: "As a member", p: "Once a year, with your cleanings, exams and 3D scan, for $499 a year.", v: "Included" },
        { t: "New here?", p: "We see you for a first visit before we whiten.", v: "From $99" },
      ],
    },
    who: {
      h: ["White that", "suits your face."],
      p: "Dr. Gabi is a prosthodontist, the specialty that matches new teeth to real ones all day. The goal is a shade people notice without knowing why.",
    },
    faq: [
      { q: "Does whitening hurt?", a: "Some people feel short zings for a day or so. Tell us if your teeth are sensitive now and we’ll adjust for it." },
      { q: "How long does it last?", a: "It depends on what you drink and whether you smoke. Coffee, tea and red wine bring color back fastest. Members have it done again each year." },
      { q: "Does it damage enamel?", a: "Used properly on healthy teeth, whitening doesn’t wear enamel away. It is different on a tooth with decay, which is why we check first." },
      { q: "Is it better than strips from the store?", a: "Strips work slowly and miss the curves between teeth. In the office the gel is stronger, your gums are protected, and it’s done in one sitting." },
      { q: "Can I whiten if I’m pregnant?", a: "We suggest waiting until after you’ve had your baby and finished breastfeeding." },
    ],
    ask: {
      h: ["Have a date", "in mind?"],
      p: "A wedding, photos, a new job. Tell us and we’ll plan back from it.",
      form: {
        reason: "Cosmetic: whitening",
        visit: "Whitening",
        question: { key: "when", q: "When would you like it done?", options: ["In the next two weeks", "In the next month or two", "I’m just looking"] },
        submit: "Call me about whitening",
        purpose: "to set up your whitening",
      },
    },
  },

  "preventive-care": {
    slug: "preventive-care",
    name: "Cleanings and gum care",
    title: "Dental Cleaning and Gum Care in Brentwood, Los Angeles",
    description:
      "Cleanings, exams and gum treatment in Brentwood, Los Angeles. We find out why gums bleed and treat it. PPO insurance accepted.",
    pathway: "preventive",
    eyebrow: "Cleanings and gum care in Brentwood",
    h1: ["A cleaning that also", "finds out why."],
    lead: "If your gums bleed or your breath bothers you, there’s a reason. We look for it, then treat it.",
    image: { src: "/home/c-gums.webp", alt: "A dental mirror and a toothbrush", kind: "ob" },
    book: book("preventive"),
    second: "Ask us to call you",
    sort: {
      h: ["Healthy gums", "don’t bleed."],
      p: "Bleeding is often the first sign of gum disease, when it’s easiest to treat.",
      options: [
        { a: "They never bleed", r: "Good sign. We still measure, because gum disease often doesn’t hurt." },
        { a: "They bleed sometimes", r: "Worth checking soon. Caught early, it can usually be reversed." },
        { a: "They bleed most days", r: "Don’t wait on this one. We measure around every tooth and start where it’s worst." },
        { a: "It’s my breath I notice", r: "That usually starts under the gums, on the tongue or with a dry mouth. We check all three." },
      ],
    },
    care: {
      h: ["What we", "actually look at"],
      items: [
        { t: "Your gums, measured", p: "We measure around every tooth and note what bleeds. Next time, we measure again and show you what changed." },
        { t: "Decay while it’s small", p: "Found early, some spots can be watched or sealed instead of drilled." },
        { t: "Your mouth and throat", p: "An oral cancer screening, with every surface looked at and felt." },
        { t: "The cleaning", p: "As long as it takes. If deep cleaning is needed, you see the numbers and the fee first." },
        { t: "The rest of you", p: "Medicines, blood sugar, sleep and dry mouth all show up in the gums. We ask about them." },
      ],
    },
    cost: {
      h: ["Three ways", "to come in."],
      p: "Most PPO plans cover cleanings and exams well. If you don’t have one, you have two simple choices.",
      rows: FIRST_VISIT_ROWS,
    },
    who: {
      h: ["Someone who has", "time to listen."],
      p: "Dr. Gabi and the team look after your mouth as part of your whole body, and explain what they find in plain words.",
      quote: {
        text: "He gave me the most thorough cleaning I have ever had, and his office and staff are lovely.",
        name: "Sarah H., on Google",
      },
    },
    faq: [
      PPO,
      { q: "I haven’t been in years. Will I be judged?", a: "No. It’s one of the most common things we hear, and the first visit starts from where you are today." },
      { q: "How often should I come in?", a: "As often as your gums need. We set it from your own measurements and change it as they improve." },
      { q: "Can gum disease be cured?", a: "Early gum disease can usually be reversed. Later on, bone that is lost doesn’t grow back by itself, but the disease can be controlled." },
      { q: "Is gum disease linked to heart disease?", a: "People with gum disease have heart disease and diabetes more often. The link is well established. Whether one causes the other isn’t proven." },
      { q: "I’m nervous about the dentist.", a: "Tell us before you come. We book extra time, and we have nitrous for cleanings as well as treatment." },
    ],
    ask: {
      h: ["Rather have", "a person call?"],
      p: "Tell us what brings you in and we’ll find a time that fits.",
      form: {
        reason: "A cleaning or checkup",
        visit: "New patient visit",
        question: { key: "why", q: "What brings you in?", options: ["My gums bleed", "It’s been a while", "My breath", "A regular cleaning"] },
        submit: "Call me to book",
        purpose: "to find you a time",
      },
    },
  },

  "airway-sleep": {
    slug: "airway-sleep",
    name: "Snoring and airway care",
    title: "Snoring and Airway Dentist in Brentwood, Los Angeles",
    description:
      "Snoring, grinding or waking up tired? We check your airway and jaw in Brentwood, Los Angeles, with a home sleep test read by a physician if you need it.",
    pathway: "airway",
    eyebrow: "Snoring and airway in Brentwood",
    h1: ["Snoring? Find out", "what’s in the way."],
    lead: "Snoring is air squeezing through a tight space. We can look at that space, and at what it does to your teeth.",
    image: { src: "/home/c-airway.webp", alt: "A soft sleep mask", kind: "ob" },
    book: book("airway", "Book an airway check"),
    second: "Ask us to call you",
    sort: {
      h: ["Where we start", "depends on the sign."],
      p: "Most people hear about it from someone else in the room.",
      options: [
        { a: "I snore", r: "We check your airway and jaw, and look for grinding, which often goes with it." },
        { a: "I wake up tired", r: "Worth finding out why. If you snore too, that’s a good reason to test." },
        { a: "Someone saw me stop breathing", r: "Don’t wait on this one. See your physician soon, and we can help arrange the sleep test." },
        { a: "I grind my teeth", r: "We look for wear on your teeth, then check your airway before we make a guard." },
        { a: "My CPAP sits in a drawer", r: "You’re not alone. Ask your physician whether an oral appliance could suit you. If so, we make it." },
      ],
    },
    care: {
      h: ["From a question", "to an answer"],
      items: [
        { t: "Your airway, in 3D", p: "One scan shows your jaws, sinuses and the space behind your tongue. We go through it with you." },
        { t: "A test in your own bed", p: "If the check points that way, you take a sleep test at home. A physician reads it and gives the diagnosis." },
        { t: "An oral appliance", p: "If your physician recommends one, we fit it. It holds your jaw forward while you sleep." },
        { t: "A night guard", p: "If you grind, a guard made for your bite protects your teeth.", href: "/jaw-pain/", link: "About jaw tension" },
      ],
    },
    cost: {
      h: ["Start with the check,", "not the machine."],
      p: "The airway check is part of the full first visit. The sleep test and any appliance are separate, and you get those fees in writing first.",
      rows: [
        ...FIRST_VISIT_ROWS.slice(0, 2),
        { t: "Sleep appliances", p: "Member rate. Medical insurance sometimes pays part.", v: "15% off" },
        { t: "Night guards", p: "Member rate", v: "20% off" },
      ],
    },
    who: {
      h: ["Your dentist sees", "your airway first."],
      p: "Dr. Gabi looks down the same space at every visit. We work alongside your physician. We don’t replace them.",
    },
    faq: [
      { q: "Can a dentist diagnose sleep apnea?", a: "No. A physician does. We check your airway, help arrange the home test, and send the results where they need to go." },
      { q: "Is snoring always a problem?", a: "Not always. Plenty of people snore and sleep well. Snoring with daytime tiredness, or with pauses in breathing, is worth testing." },
      { q: "What is the home sleep test like?", a: "A small device you wear for a night in your own bed. It records your breathing and oxygen while you sleep." },
      { q: "Will aligners fix my snoring?", a: "We don’t promise that. Straightening teeth can help your bite. Snoring needs its own check." },
      PPO,
    ],
    ask: {
      h: ["Ask for", "both of you."],
      p: "If you’re here because of someone else’s snoring, that’s fine too. Leave your number and we’ll talk it through.",
      form: {
        reason: "Sleep and airway",
        visit: "Airway check",
        question: { key: "sign", q: "What’s going on at night?", options: ["Snoring", "Waking up tired", "Grinding", "It’s my partner"] },
        submit: "Call me about sleep",
        purpose: "to set up your airway check",
      },
    },
  },

  "jaw-pain": {
    slug: "jaw-pain",
    name: "Jaw pain and grinding",
    title: "Jaw Pain, TMJ and Teeth Grinding in Brentwood, Los Angeles",
    description:
      "Sore jaw, morning headaches or worn teeth? We find out why you clench or grind in Brentwood, Los Angeles, and make a night guard that fits your bite.",
    pathway: "airway",
    eyebrow: "Jaw pain and grinding in Brentwood",
    h1: ["A jaw that lets go", "at night."],
    lead: "You can clench for years and never know. The clues are a sore jaw, morning headaches and worn teeth.",
    image: { src: "/home/c-jaw.webp", alt: "A clear night guard", kind: "ob" },
    book: book("airway", "Book a jaw check"),
    second: "Ask us to call you",
    sort: {
      h: ["The time of day", "tells us where to look."],
      p: "Jaw pain has more than one cause, and each needs different care.",
      options: [
        { a: "When I wake up", r: "That can point to clenching at night. We look for wear on your teeth, and check your airway too." },
        { a: "At my desk", r: "That can point to posture and stress. We check your neck and shoulders as well." },
        { a: "When I chew or yawn", r: "That can point to the joint itself. We feel how it moves and look at it on the scan." },
        { a: "It clicks, but it’s fine", r: "Clicking without pain often needs no treatment. We check, and tell you if it’s safe to leave." },
        { a: "It’s locked", r: "Don’t force it. Call us now at (310) 826-8260." },
      ],
    },
    care: {
      h: ["Protect the teeth,", "relax the muscle"],
      items: [
        { t: "Find the cause", p: "Muscle, joint, bite or airway. They feel alike and need different care." },
        { t: "A night guard", p: "Made from a scan of your bite. It takes the force, so your teeth don’t." },
        { t: "Hands-on care", p: "For tight muscles in the jaw and neck, and exercises you can do at home." },
        { t: "Repair the wear", p: "Once the grinding is under control, we can rebuild chipped and flattened edges." },
      ],
    },
    cost: {
      h: ["Most people start", "with a check and a guard."],
      p: "Dental plans often pay part of a night guard. We check yours, and you get the fee in writing before we make it.",
      rows: [
        ...FIRST_VISIT_ROWS.slice(0, 2),
        { t: "Night guards", p: "Member rate", v: "20% off" },
      ],
    },
    who: {
      h: ["The bite is", "Dr. Gabi’s specialty."],
      p: "A prosthodontist spends years learning how teeth, joints and muscles work together. We begin with care that can be undone, and don’t grind down healthy teeth to chase a click.",
    },
    faq: [
      { q: "What is TMJ?", a: "It’s the joint in front of each ear that opens your jaw. People also use the name for pain in that joint or the muscles around it." },
      { q: "Is a guard from the drugstore good enough?", a: "It can protect your teeth for a few nights. A soft one can make some people clench harder, and it won’t fit your bite." },
      { q: "Can stress really do this?", a: "Yes. Many people clench more when life is busy. A guard protects your teeth while you work on the rest." },
      { q: "Could it be my teeth and not my jaw?", a: "It could. A cracked tooth or an infection can feel like jaw pain, so we check for those first." },
      { q: "Will I need surgery?", a: "Very few people do. Most jaw pain settles with simple care. If we think you need a surgeon’s opinion, we’ll tell you." },
    ],
    ask: {
      h: ["Tell us", "how long it’s been."],
      p: "We’ll call and get you in with enough time to look properly.",
      form: {
        reason: "Jaw tension or grinding",
        visit: "Jaw check",
        question: { key: "long", q: "How long has it bothered you?", options: ["A few days", "A few months", "Years"] },
        submit: "Call me about my jaw",
        purpose: "to set up your jaw check",
      },
    },
  },

  longevity: {
    slug: "longevity",
    name: "Longevity dentistry",
    title: "Longevity and Oral Health in Brentwood, Los Angeles",
    description:
      "Your gums, sleep and blood work, read together. A yearly longevity consultation and 3D scan are included in Primary’s $499 membership in Brentwood, Los Angeles.",
    pathway: "longevity",
    eyebrow: "Oral health and longevity in Brentwood",
    h1: ["Most checkups", "skip the mouth."],
    lead: "Yours doesn’t have to. We read your gums, your sleep and your blood work together, once a year.",
    image: { src: "/home/c-longevity.webp", alt: "A small glass vial", kind: "ob" },
    book: book("longevity"),
    second: "Ask us to call you",
    sort: {
      h: ["Your family history", "changes what we watch."],
      p: "People with gum disease have both more often. The link is well established. Whether one causes the other isn’t proven.",
      options: [
        { a: "No heart disease or diabetes", r: "Good. We still check your gums, because they can change quietly." },
        { a: "One or both run in the family", r: "Good to know. Both are linked with gum disease, so we watch your gums closely." },
        { a: "You’re not sure", r: "Ask a relative if you can. It’s one of the most useful things to know before your visit." },
      ],
    },
    care: {
      h: ["What we read,", "every year"],
      items: [
        { t: "Your gums", p: "Measured tooth by tooth, so we can see a change before you’d feel one." },
        { t: "Your 3D scan", p: "Bone, sinuses and airway, gone through with you on screen." },
        { t: "Your blood work", p: "A functional medicine doctor reads your panel, and we set it beside what we see in your mouth." },
        { t: "How you sleep", p: "We screen how you sleep and breathe, and send you to the right person if it needs a closer look." },
        { t: "Your Primary iD", p: "Your answers in five parts of health, scored again each year so you can see what moved.", href: "/five-dimensions/", link: "See the Primary iD" },
      ],
    },
    cost: {
      h: ["All of it is", "in one membership."],
      p: "It isn’t insurance. It’s one yearly price for the parts most people never get around to.",
      rows: [
        { t: "Longevity consultation", v: "$195" },
        { t: "3D scan of both jaws", v: "$500" },
        { t: "Sleep and oral cancer screening", v: "$225" },
        { t: "As a member", p: "With your cleanings, exams and whitening too. Lab tests are billed separately.", v: "$499 a year" },
      ],
    },
    who: {
      h: ["A dentist who reads", "more than teeth."],
      p: "Dr. Gabi works on the link between the mouth and the rest of the body, and wrote about it in the forthcoming book Your Mouth Keeps the Score.",
    },
    faq: [
      { q: "Will this help me live longer?", a: "We can’t promise that, and nobody honestly can. We can find gum disease and sleep problems early, while they’re easier to treat." },
      { q: "Who orders the blood work?", a: "You take the request to any lab, and the lab bills your medical insurance. You can also bring results you already have." },
      { q: "Is this instead of my doctor?", a: "No. We share what we find, and you can take it to your own doctor." },
      { q: "Do I have to be a member?", a: "No. You can come in with insurance or for an Express Visit. The yearly longevity consultation comes with the membership." },
    ],
    ask: {
      h: ["Want to talk", "it through first?"],
      p: "Leave your number. We’ll explain what’s included and help you pick the right first visit.",
      form: {
        reason: "Longevity",
        visit: "Longevity visit",
        question: { key: "have", q: "Have you had blood work this year?", options: ["Yes", "No", "It’s been a while"] },
        submit: "Call me about longevity",
        purpose: "to help you pick a first visit",
      },
    },
  },

  "safe-mercury-removal": {
    slug: "safe-mercury-removal",
    name: "Safe mercury filling removal",
    title: "Safe Mercury Filling Removal in Los Angeles",
    description:
      "Silver fillings taken out with the SMART steps in Brentwood, Los Angeles: a rubber cover, strong suction and your own clean air. We check first whether they need to come out at all.",
    pathway: "preventive",
    eyebrow: "Mercury-safe filling removal in Brentwood",
    h1: ["Silver fillings out,", "the careful way."],
    lead: "Silver fillings are about half mercury. If yours come out, we keep the dust and vapor away from you.",
    image: { src: "/home/c-gums.webp", alt: "A dental mirror and a toothbrush", kind: "ob" },
    book: book("preventive", "Book a filling check"),
    second: "Ask us to call you",
    sort: {
      h: ["Not every silver filling", "has to come out."],
      p: "The FDA does not advise taking out silver fillings that are in good shape. So we look first, and tell you what we see.",
      options: [
        { a: "It’s cracked or worn", r: "It’s time to replace it. A broken filling lets decay in under it." },
        { a: "It looks fine", r: "You can leave it. We’ll check it at each visit and tell you if it changes." },
        { a: "You want it out anyway", r: "That’s your choice. We’ll go over the trade-offs, then do it with every safety step." },
        { a: "You’re pregnant or nursing", r: "Tell us. We’ll talk through the timing with you before anything is done." },
      ],
    },
    care: {
      h: ["Five steps", "keep it away from you."],
      p: "This is the SMART way of working. We use it every time a silver filling comes out.",
      items: [
        { t: "A rubber cover", p: "It seals off the tooth, so no bits reach the rest of your mouth." },
        { t: "Strong suction", p: "It sits right by the tooth and pulls away dust and vapor as we work." },
        { t: "Your own clean air", p: "You breathe through a small nose mask while the filling comes out." },
        { t: "Out in big pieces", p: "We cut the filling into chunks under cool water. Less drilling makes less vapor." },
        { t: "A new filling, same visit", p: "Tooth-colored and bonded to the tooth. Larger ones get a ceramic piece made to fit." },
      ],
    },
    cost: {
      h: ["The safety steps", "don’t cost extra."],
      p: "You pay for the new filling, not for the way we take the old one out. Most PPO plans pay part of it. You get the fee in writing first.",
      rows: [
        ...FIRST_VISIT_ROWS.slice(0, 2),
        { t: "Tooth-colored filling", p: "Per side of the tooth", v: "$300 to $500" },
        { t: "Ceramic inlay or onlay", p: "For a larger filling", v: "$1,200 to $1,800" },
      ],
    },
    who: {
      h: ["We’d rather look", "than push."],
      p: "Dr. Gabi is a prosthodontist. Rebuilding teeth is his field. He’ll show you each silver filling on screen and tell you which ones he would replace, and which he’d leave alone.",
    },
    faq: [
      { q: "Is it safe to take them out?", a: "Drilling a silver filling lets off mercury vapor. The steps on this page keep most of it away from you. That is why we use them every time." },
      { q: "How long does it take?", a: "About 60 to 90 minutes for one side of your mouth. That covers taking the old fillings out and putting the new ones in." },
      { q: "How many visits will I need?", a: "We do up to three or four fillings a visit. A mouth with eight to ten silver fillings takes three or four visits, a few weeks apart." },
      { q: "Will my health get better?", a: "We can’t promise that. Some people feel better. Many notice no change. We can promise it will be done with care." },
      PPO,
      { q: "Do I need to get ready?", a: "We send you a short guide before your visit. If you see a doctor about mercury, tell us, and we’ll plan around their advice." },
    ],
    ask: {
      h: ["Not sure they", "need to come out?"],
      p: "Leave your number. We’ll call, hear what worries you, and set up a time to look.",
      form: {
        reason: "Mercury filling removal",
        visit: "Filling check",
        question: { key: "count", q: "How many silver fillings do you have?", options: ["One or two", "Three to five", "More", "Not sure"] },
        submit: "Call me about my fillings",
        purpose: "to set up your filling check",
      },
    },
  },

  "wholistic-dentistry": {
    slug: "wholistic-dentistry",
    name: "Integrative dentistry",
    title: "Wholistic (Holistic) Dentist in Los Angeles",
    description:
      "An integrative dentist in Brentwood, Los Angeles. One first visit looks at your teeth, gums, bite, breathing and sleep, and you leave with a plain plan.",
    pathway: "preventive",
    eyebrow: "Integrative dentistry in Brentwood",
    h1: ["A dentist who looks at", "more than teeth."],
    lead: "Your mouth is part of your body. We check your gums, your bite, your breathing and your sleep in one visit.",
    image: { src: "/home/c-longevity.webp", alt: "A small glass vial", kind: "ob" },
    book: book("preventive", "Book a first visit"),
    second: "Ask us to call you",
    sort: {
      h: ["Start with", "what you came for."],
      p: "People find us for different reasons. Each one has a clear first step.",
      options: [
        { a: "A dentist who sees the whole picture", r: "Book the full first visit. It takes about 90 minutes, and nothing is rushed." },
        { a: "Silver fillings", r: "We check each one, and take them out with extra safety steps if they need to go." },
        { a: "Snoring or poor sleep", r: "We screen how you breathe and sleep, and send you to a sleep doctor if it needs a closer look." },
        { a: "Gums that bleed", r: "We measure them tooth by tooth, find out why, and treat it." },
      ],
    },
    care: {
      h: ["One visit,", "five things checked"],
      items: [
        { t: "Teeth and gums", p: "Every tooth, and the gum around it, measured and shown to you on screen." },
        { t: "Your bite and jaw", p: "How your teeth meet, and signs that you clench or grind." },
        { t: "Breathing and sleep", p: "A few questions and a look at your airway on the 3D scan." },
        { t: "What’s in your mouth", p: "We note old fillings and metals, and use tooth-colored materials for new work." },
        { t: "Your Primary iD", p: "Your answers in five parts of health, in one place you can come back to.", href: "/five-dimensions/", link: "See the Primary iD" },
      ],
    },
    cost: {
      h: ["Two first visits.", "Pick by how you pay."],
      p: "With insurance or as a member, you get the full visit, about 90 minutes. The $99 Express Visit is shorter, about 40 minutes, with no 3D scan.",
      rows: FIRST_VISIT_ROWS,
    },
    who: {
      h: ["Trained to rebuild teeth.", "Careful about when."],
      p: "Dr. Gabi is a prosthodontist. He’ll tell you what needs care now, what can wait, and what to leave alone.",
    },
    faq: [
      { q: "Is this holistic dentistry?", a: "Some people call it holistic, biological or wholistic. We say integrative. It means we treat your mouth as part of your body." },
      { q: "Do you place silver fillings?", a: "No. New fillings here are tooth-colored." },
      { q: "Is this instead of my doctor?", a: "No. We share what we find, and you can take it to your own doctor." },
      PPO,
      { q: "How long is the first visit?", a: "About 90 minutes with insurance or as a member. The $99 Express Visit takes about 40 minutes." },
    ],
    ask: {
      h: ["Tell us what", "you’re looking for."],
      p: "Leave your number. We’ll call and help you pick the right first visit.",
      form: {
        reason: "Integrative first visit",
        visit: "First visit",
        question: { key: "why", q: "What brings you in?", options: ["A full checkup", "Silver fillings", "Sleep or breathing", "Something else"] },
        submit: "Call me about a first visit",
        purpose: "to set up your first visit",
      },
    },
  },

  "emergency-dentist": {
    slug: "emergency-dentist",
    name: "Emergency dentist",
    title: "Emergency Dentist in Brentwood, Los Angeles",
    description:
      "Toothache, broken tooth, swelling or a knocked-out tooth? Call Primary in Brentwood, Los Angeles, at (310) 826-8260. What to do right now, and what we do next.",
    pathway: "pain",
    eyebrow: "Emergency dentist in Brentwood",
    h1: ["Does something hurt?", "Call us now."],
    lead: "Tell us what happened. We’ll give you the soonest time we have, and tell you what to do until then.",
    image: { src: "/home/gabi.webp", alt: "Dr. Tzur Gabi, smiling", kind: "cut" },
    book: { href: "/book/pain/", label: "Tell us online" },
    second: "Have us call you",
    callFirst: true,
    now: {
      h: ["While you wait,", "do this."],
      p: "If swelling makes it hard to breathe or swallow, or bleeding won’t stop, call 911 or go to the emergency room.",
      items: [
        { t: "Tooth knocked out", p: "Hold it by the white part, not the root. Put it back in its socket if you can, or keep it in milk. Then call. The first hour matters most. Leave a baby tooth out." },
        { t: "Bad toothache", p: "Rinse with warm salt water. Take the pain reliever you normally can, as the label says. Don’t put aspirin on the gum." },
        { t: "Broken tooth", p: "Rinse, and save any pieces. Cover a sharp edge with sugar-free gum or dental wax." },
        { t: "Swelling", p: "Hold something cold against your cheek. Swelling with a fever needs to be seen today, even if the pain eases." },
      ],
    },
    care: {
      h: ["What happens", "when you get here"],
      items: [
        { t: "We get you comfortable", p: "Numbing first, questions after. Nitrous is here if you’re nervous." },
        { t: "We find the cause", p: "A close look, and an x-ray of the tooth that hurts." },
        { t: "You choose", p: "We show you what’s wrong, what can wait, and what each choice costs." },
        { t: "We treat it", p: "Often the same visit. If it needs a specialist, we make the call for you." },
      ],
    },
    cost: {
      h: ["You’ll know the price", "before we start."],
      p: "Ask when you call and we’ll tell you the visit fee. Any treatment is priced after we’ve looked, and you decide.",
      rows: [
        { t: "PPO insurance", p: "We check your plan and bill it.", v: "Accepted" },
        { t: "No insurance", p: "You pay for the visit and only the treatment you choose.", v: "Welcome" },
        { t: "Hours", p: "Friday 9 to 5", v: "Mon to Thu, 9 to 6" },
        { t: "Where", p: "11980 San Vicente Blvd, Suite 902", v: "Brentwood" },
      ],
    },
    who: {
      image: "/about/dr-gabi-plan.webp",
      h: ["You won’t be rushed,", "or scolded."],
      p: "Plenty of people come in after years away because something finally hurt. We start with the pain.",
      quote: {
        text: "I called for an emergency and Dr. Tzur saw me right away. He was so comforting through the whole experience and completely changed how I feel about going in.",
        name: "Sivan T., on Google",
      },
    },
    faq: [
      { q: "Can you see me today?", a: "Call and we’ll look at the day with you. If we can’t see you in time, we’ll say so, so you can go somewhere that can." },
      { q: "What if you’re closed?", a: "Leave your number below and we’ll call when we open. For trouble breathing or swallowing, bleeding that won’t stop, or a serious injury, go to the emergency room." },
      { q: "The pain went away. Do I still need to come?", a: "Yes. When a nerve dies the pain can stop while the infection goes on. It’s easier to treat now than later." },
      { q: "Do I need to be a patient already?", a: "No. New patients are welcome." },
      { q: "Will you just pull the tooth?", a: "Not if it can be saved and you want to keep it. We show you both choices, with the cost of each." },
    ],
    ask: {
      h: ["Can’t talk", "right now?"],
      p: "Leave your number. During office hours we call these first.",
      form: {
        reason: "In pain",
        visit: "Emergency visit",
        question: { key: "what", q: "What happened?", options: ["A toothache", "A broken or lost tooth", "Swelling", "Something came loose"] },
        submit: "Call me back",
        purpose: "to get you seen",
      },
    },
  },
}

export const LANDING_SLUGS = Object.keys(PAGES)
