// Behaviour for the homepage sections (components/home/home-page.tsx).
// The markup is rendered on the server; this fills in the interactive parts once.
export function initHome() {
  const LITE = innerWidth <= 860 ? "/home/phone" : "/home"
  // Films wait until they are close to the screen, so they never slow the first load.
  document.querySelectorAll(".hp video[data-near]").forEach((v) => {
    v.muted = true
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return
    new IntersectionObserver(
      (es, o) => {
        if (!es[0].isIntersecting) return
        o.disconnect()
        v.preload = "auto"
        v.load()
        v.play().catch(() => {})
      },
      { rootMargin: "400px" },
    ).observe(v)
  })
  {
    const h = document.querySelector(".hp .hero video")
    if (h) {
      h.muted = true
      if (!matchMedia("(prefers-reduced-motion:reduce)").matches) h.play().catch(() => {})
    }
  }

  const $ = (s) => document.querySelector(s),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches
  const BOOK = "/book/",
    ID = "/primary-id/"
  // Questions are the live Primary iD's own wording. ok = index of answers that get the first reply.
  const D = [
    {
      k: "oral",
      n: "Oral health",
      c: "#D4B584",
      q: "Do your gums bleed when you brush or floss?",
      o: ["No", "Yes"],
      ok: [0],
      a: [
        "Good sign. We still measure around every tooth, because early gum disease often doesn’t hurt.",
        "Worth a look. Bleeding is usually an early sign of inflamed gums, and that can be treated.",
      ],
      m: "Unlimited cleanings. Whitening in the chair and an oral cancer screening every year.",
      y: [
        ["Your gums don’t bleed", "We’ll still measure around every tooth."],
        ["Your gums bleed", "We’d start here, with a full gum measurement."],
      ],
    },
    {
      k: "sleep",
      n: "Sleep and airway",
      c: "#7B68EE",
      q: "Do you often feel tired or sleepy during the day?",
      o: ["No", "Yes"],
      ok: [0],
      a: [
        "Good. Many people grind at night without knowing it, so we check your teeth for wear.",
        "Worth asking why. A tight jaw, grinding, stress and poor sleep can go together. We look at all of them before we suggest a fix.",
      ],
      m: "A sleep screening and a 3D scan of your jaws, sinuses and airway, every year.",
      y: [
        ["You feel rested", "We’ll check your teeth for signs of grinding."],
        ["You’re often tired", "We’ll check your jaw and bite, and ask how you sleep."],
      ],
    },
    {
      k: "nutrition",
      n: "Nutrition",
      c: "#48C28C",
      q: "How many glasses of water do you drink per day?",
      o: ["6+", "3–5", "1–2", "Rarely"],
      ok: [0, 1],
      a: [
        "That helps. Saliva keeps the bacteria in your mouth in check, and a dry mouth can’t.",
        "An easy place to start. When your mouth is dry, the bacteria behind bad breath build up.",
      ],
      m: "A saliva test of the bacteria in your mouth, at the member price.",
      y: [
        ["You drink plenty of water", "We’ll look at the rest of what you eat and drink."],
        ["You could drink more water", "We’ll look for dry mouth and early decay."],
      ],
    },
    {
      k: "family",
      n: "Family history",
      c: "#E8985E",
      q: "Did a parent or sibling lose teeth to gum disease?",
      o: ["No", "Yes"],
      ok: [0],
      a: [
        "One less thing to watch. We’ll also ask about diabetes and heart disease, because both are linked with gum health.",
        "Good to know early. It doesn’t decide your future. It tells us to watch your gums more closely.",
      ],
      m: "Cleanings as often as your mouth needs, not as often as a plan allows.",
      y: [
        ["No tooth loss from gum disease in the family", "We’ll ask about heart disease and diabetes too."],
        ["Gum disease runs in the family", "We’d watch your gums more closely."],
      ],
    },
    {
      k: "longevity",
      n: "Longevity",
      c: "#D97757",
      q: "Do you know your current cholesterol numbers?",
      o: ["Yes", "No"],
      ok: [0],
      a: [
        "Bring them. Most people have never had their blood work and their mouth looked at together.",
        "You’re not alone. Your gums and your heart are worth looking at together, so we ask about both.",
      ],
      m: "A longevity consultation every year. Labs are billed separately.",
      y: [
        ["You know your cholesterol", "Bring the results. We’ll read them next to your gums."],
        ["You don’t know your cholesterol", "We’ll ask about your heart and your last blood work."],
      ],
    },
  ]
  const V = "At your first visit",
    G = {
      white: [
        [
          "See why <em>they changed color.</em>",
          "Coffee, thin enamel and early decay can look the same in a mirror. Close-up photos and x-rays tell them apart, and each one needs something different.",
          V,
          "You see every tooth on the screen, larger than life.",
          0.3,
          0.47,
          "Stain or decay?",
        ],
        [
          "Match the treatment <em>to the cause.</em>",
          "Whitening in the chair, or trays you wear at home. White spots can often be blended in without drilling. Early decay can often be brushed with a mineral, not drilled.",
          "In your plan",
          "Decay and gums first, then whitening, so it’s comfortable and even.",
          0.36,
          0.47,
          "Whitened evenly",
        ],
        [
          "Set it <em>to your teeth.</em>",
          "How sensitive you are, what you drink and whether you grind decide how strong we go and how often you’d top it up.",
          "What we ask",
          "What do you drink every day? Do cold drinks hurt?",
          0.44,
          0.44,
          "Your enamel",
        ],
        [
          "Wear on teeth <em>is a clue.</em>",
          "Flat edges can come from grinding at night. Thin, smooth enamel can come from stomach acid.",
          "Who can help here",
          "A night guard for grinding. If it looks like acid, we’ll tell you to ask your doctor about reflux.",
          0.4,
          0.5,
          "Worn by acid?",
          2,
        ],
      ],
      straight: [
        [
          "See the roots, <em>not just the teeth.</em>",
          "A 3D scan shows the roots, the bone that holds them and both jaw joints. You can’t see any of that in a mirror.",
          V,
          "We check your gums and bite before anyone talks about aligners.",
          0.36,
          0.41,
          "Roots and bone",
        ],
        [
          "Move them <em>in the right order.</em>",
          "Clear aligners planned by a prosthodontist, with the finish shown on screen before you start. If a tooth shouldn’t be moved, we say so.",
          "In your plan",
          "Healthy gums first, then movement, then a retainer to hold it.",
          0.34,
          0.47,
          "Planned tooth by tooth",
        ],
        [
          "Paced <em>for your bone and bite.</em>",
          "Your bone, your gums and the way your teeth meet decide how far and how fast they can safely move.",
          "What we ask",
          "Do you clench at night? Have you had braces before?",
          0.4,
          0.5,
          "Your bite",
        ],
        [
          "Your bite <em>works with your jaw and neck.</em>",
          "The muscles that close your teeth share the work with the ones that hold up your head.",
          "Who can help here",
          "Chiropractic for your neck and posture, in the same clinic.",
          0.66,
          0.55,
          "Jaw and neck",
          4,
        ],
      ],
      breath: [
        [
          "See what’s <em>living in there.</em>",
          "We look at your gums, your tongue and how dry your mouth is. A saliva test can name the bacteria.",
          V,
          "We check the places a toothbrush can’t reach.",
          0.33,
          0.45,
          "Under the gumline",
        ],
        [
          "Clear the cause, <em>not the smell.</em>",
          "A professional cleaning above and below the gumline, care for your tongue, and a plan for a dry mouth.",
          "In your plan",
          "If your gums are the source, we treat them first.",
          0.36,
          0.48,
          "Cleaned and wet again",
        ],
        [
          "Your mix of bacteria <em>is your own.</em>",
          "What you eat, how much water you drink and how you breathe at night shape it. Many everyday medicines dry the mouth too.",
          "What we ask",
          "What do you take, and do you wake up with a dry mouth?",
          0.3,
          0.52,
          "Your saliva",
        ],
        [
          "You swallow it <em>all day long.</em>",
          "Saliva carries what lives in your mouth down to your gut. Researchers are still learning what that means for your health.",
          "Who can help here",
          "The saliva test and a talk about food and water, read together.",
          0.5,
          0.62,
          "Down to your gut",
          2,
        ],
      ],
      gums: [
        [
          "See what <em>doesn’t hurt yet.</em>",
          "Early gum disease is usually painless. We measure around every tooth and use x-rays to see the bone underneath.",
          V,
          "You hear the numbers as we take them, and what they mean.",
          0.36,
          0.44,
          "Measured, tooth by tooth",
        ],
        [
          "Calm them, <em>then keep them calm.</em>",
          "Deep cleaning where it’s needed, further gum treatment if it isn’t enough, and cleanings as often as your gums ask for.",
          "In your plan",
          "We measure again afterwards, so you can see the change.",
          0.38,
          0.44,
          "Firm and pink",
        ],
        [
          "Some people <em>get it more easily.</em>",
          "Family history, blood sugar, smoking and the bacteria you carry all change your risk. Two people can brush the same and need different care.",
          "What we ask",
          "Did a parent lose teeth? Does diabetes run in the family?",
          0.42,
          0.55,
          "Your risk",
        ],
        [
          "Linked with <em>your heart and blood sugar.</em>",
          "People with gum disease have heart disease more often. With diabetes it runs both ways.",
          "Who can help here",
          "A yearly longevity consultation, included with membership. Labs are billed separately.",
          0.4,
          0.45,
          "Into the bloodstream",
          1,
        ],
      ],
      airway: [
        [
          "See the space <em>you breathe through.</em>",
          "The 3D scan shows your jaws, sinuses and airway in one picture. Most people have never seen theirs.",
          V,
          "We look at your tongue and jaw, and ask how you sleep.",
          0.565,
          0.57,
          "Your airway",
        ],
        [
          "Find out <em>before you fix.</em>",
          "A sleep test you wear for one night in your own bed, read by a physician. Then the right step for what it finds.",
          "In your plan",
          "Tongue exercises when they help, or a mouthpiece once a physician has made a diagnosis.",
          0.58,
          0.55,
          "Room to breathe",
        ],
        [
          "Your shape, <em>your nights.</em>",
          "A narrow jaw, a stuffy nose, a tired tongue: people snore for different reasons, so they need different answers.",
          "What we ask",
          "Do you snore? Do you wake up tired or with a headache?",
          0.4,
          0.5,
          "Your tongue",
        ],
        [
          "Sleep touches <em>everything else.</em>",
          "Poor sleep is linked with blood pressure, stress and grinding at night.",
          "Who can help here",
          "Sleep, jaw and tongue care in one clinic, and your own doctor when it’s medical.",
          0.62,
          0.8,
          "Down to your lungs",
          3,
        ],
      ],
      jaw: [
        [
          "See where <em>it’s holding on.</em>",
          "A 3D scan of both jaw joints, a close look at the wear on your teeth, and hands on the muscles that ache.",
          V,
          "We show you the marks clenching has left.",
          0.715,
          0.36,
          "Your jaw joint",
        ],
        [
          "Let it go <em>from every side.</em>",
          "A night guard made for your bite protects the teeth. Acupuncture for the jaw and face, and craniosacral therapy, work with the muscles around it.",
          "In your plan",
          "One plan, with everyone in the clinic working from it.",
          0.6,
          0.5,
          "Letting go",
        ],
        [
          "Why you clench <em>is personal.</em>",
          "For one person it’s stress, for another it’s sleep, posture or a filling that sits too high.",
          "What we ask",
          "When is it worst: on waking, at your desk, or at night?",
          0.62,
          0.45,
          "Your muscles",
        ],
        [
          "A tight jaw <em>rarely stops at the jaw.</em>",
          "Jaw pain often comes with headaches and a sore neck.",
          "Who can help here",
          "Chiropractic, acupuncture and craniosacral therapy, in the same clinic.",
          0.76,
          0.6,
          "Neck and shoulders",
          4,
        ],
      ],
      makeover: [
        [
          "See your new smile <em>before we start.</em>",
          "We design it on your own face, on screen, before touching a tooth. You change it until it looks like you.",
          V,
          "Photos, a full exam, and a talk about what you’d like to change.",
          0.3,
          0.57,
          "Designed on your face",
        ],
        [
          "Build it <em>to last and to fit.</em>",
          "Bonding, ceramic or zirconia, chosen for each tooth and shaped for your bite. We keep as much of your own tooth as we can.",
          "In your plan",
          "Gums and decay first. Nothing cosmetic goes on top of a problem.",
          0.34,
          0.58,
          "Rebuilt, tooth by tooth",
        ],
        [
          "Made for <em>your face and your body.</em>",
          "The way you talk, smile and bite shapes the design. If you react to certain materials, we can test before we choose.",
          "What we ask",
          "What do you want to keep exactly as it is?",
          0.42,
          0.6,
          "Your own character",
        ],
        [
          "A good time <em>to clear old problems.</em>",
          "Old fillings, hidden infections and a worn bite are easier to deal with first.",
          "Who can help here",
          "If a silver filling needs to come out, we remove it with full mercury protection.",
          0.45,
          0.62,
          "What’s underneath",
          -1,
        ],
      ],
    }
  // Pass the light over her once. A film takes over only when it is really playing.
  function sweep(e, wait = 0) {
    clearTimeout(e.t)
    e.classList.remove("go")
    void e.offsetWidth
    e.t = setTimeout(
      () => {
        e.classList.add("go")
        const v = e.querySelector("video")
        if (v && !still)
          e.t = setTimeout(() => {
            v.addEventListener("playing", () => v.classList.add("on"), { once: true })
            v.play().catch(() => {})
          }, 1900)
      },
      still ? 0 : wait,
    )
  }
  // A scene is 30 frames; pos 0..1 picks one and blends to the next, so it moves with a finger on any phone.
  // Phones get smaller files of the same frames.
  const N = 30,
    F = {}
  function load(n) {
    if (F[n]) return F[n]
    const f = (F[n] = Array.from({ length: N }, () => new Image())),
      t = document.createElement("script")
    t.src = `${LITE}/${n}.js`
    t.onload = () => f.forEach((m, i) => (m.src = SCENES[n][i]))
    document.head.append(t)
    return f
  }
  function draw(cv, n, p) {
    const f = load(n),
      x = p * (N - 1),
      i = Math.floor(x),
      g = cv.getContext("2d"),
      key = (cv.want = n + p)
    const put = (m, a) => {
      if (m.complete && m.naturalWidth) {
        g.globalAlpha = a
        g.drawImage(m, 0, 0, cv.width, cv.height)
      } else m.addEventListener("load", () => cv.want === key && draw(cv, n, p), { once: true })
    }
    put(f[i], 1)
    if (x > i) put(f[i + 1], x - i)
    g.globalAlpha = 1
  }
  function glide(cv, n, a, b, ms, each) {
    cancelAnimationFrame(cv.raf)
    if (still) {
      draw(cv, n, b)
      each?.(b)
      return
    }
    let t0
    const k = (t) => {
      t0 ??= t
      const u = Math.min(1, (t - t0) / ms),
        e = u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2,
        p = a + (b - a) * e
      draw(cv, n, p)
      each?.(p)
      if (u < 1) cv.raf = requestAnimationFrame(k)
    }
    cv.raf = requestAnimationFrame(k)
  }
  // Eight lessons. [key, name, the line on its card, slider from, slider to, booking page, which part of the Primary iD, dark picture]
  const L = [
    ["white", "Whiter teeth", "A brighter smile that still looks like you.", "Stained", "White", "cosmetic/", 2],
    ["straight", "Straighter teeth", "A straighter smile, with clear aligners.", "Crowded", "Straight", "aligners/", 0],
    ["breath", "Fresh breath", "Treat the cause, not just the smell.", "Dry", "Fresh", "preventive/", 2],
    ["gums", "Healthy gums", "Find out why they bleed, and treat it.", "Inflamed", "Healthy", "preventive/", 0],
    ["airway", "Restful sleep", "If you snore, we check your airway and jaw.", "Closed", "Open", "airway/", 1, 1],
    ["jaw", "A calmer jaw", "Help for clenching, grinding and tension.", "Clenched", "Relaxed", "airway/", 1],
    ["makeover", "Smile makeover", "A new smile, designed on your own face.", "Worn", "Rebuilt", "cosmetic/", 3],
    ["longevity", "Longevity", "Care for your gums with your heart in mind.", "", "", "longevity/", 4],
  ]
  // Step one of each lesson: what the 3D is showing you.
  const SEE = {
    white: [
      "Stain sits on the tooth, <em>or inside it.</em>",
      "Coffee, tea and wine settle on the outside. Age and old knocks darken the inside. Each needs something different.",
      "Close-up photos and x-rays tell them apart.",
    ],
    straight: [
      "The root moves too, <em>not just the tooth you see.</em>",
      "Most of a tooth is hidden. To straighten it, the root has to travel slowly through bone.",
      "We check your gums and bite before anyone talks about aligners.",
    ],
    breath: [
      "It usually starts <em>in the mouth.</em>",
      "Bacteria under the gumline and on the tongue give off the smell. A dry mouth lets them build up.",
      "We check the places a toothbrush can’t reach.",
    ],
    gums: [
      "Bleeding is <em>your body reacting.</em>",
      "Bacteria sit at the gumline, and the gum swells to fight them. Left alone, the bone underneath can shrink, often without pain.",
      "We measure around every tooth, and you hear the numbers.",
    ],
    airway: [
      "The space behind your tongue <em>gets smaller.</em>",
      "Muscles relax as you fall asleep. When the gap is narrow, the air shakes its walls. That’s the snore.",
      "We look at your tongue, jaw and airway, and ask how you sleep.",
    ],
    jaw: [
      "This muscle <em>never got its rest.</em>",
      "It closes your teeth all day. Clench at night and it works that shift too, so the muscle aches, and so does the joint.",
      "We show you the marks clenching has left.",
    ],
    makeover: [
      "A smile is only as strong <em>as what’s under it.</em>",
      "Worn edges have a cause: grinding, acid, or a bite that hits too hard. Cover them without fixing that, and they wear again.",
      "We design your smile on your own face, on screen, before touching a tooth.",
    ],
    longevity: [
      "Your gums and your heart <em>are linked.</em>",
      "People with gum disease have heart disease more often. Whether one causes the other isn’t proven, so we look at both.",
      "We ask about your heart, blood sugar and blood pressure, and read them next to your gums.",
    ],
  }
  G.longevity = [
    0,
    [
      "A plan <em>for the years ahead.</em>",
      "Healthy gums first. Then once a year, your blood work and your mouth get looked at together.",
      "With membership",
      "A longevity consultation every year. Labs are billed separately.",
    ],
    [
      "Your numbers <em>are your own.</em>",
      "Two people with the same teeth can have very different hearts, families and habits.",
    ],
    [
      "One mouth, <em>the whole of you.</em>",
      "What we find often belongs with your own doctor too. When it does, we tell you.",
      "Who can help here",
      "Gum care, a longevity consultation, acupuncture and chiropractic, in the same clinic.",
      0,
      0,
      "",
      1,
    ],
  ]
  // The one question in each lesson. Five are the live Primary iD's own; three help us get ready for you.
  const pid = (i, at) => ({
    q: D[i].q,
    o: D[i].o,
    r: D[i].o.map((_, j) => D[i].a[D[i].ok.includes(j) ? 0 : 1]),
    at: D[i].o.map((_, j) => (D[i].ok.includes(j) ? 1 : 0)),
    m: D[i].m,
    d: i,
  })
  const Q = {
    gums: pid(0),
    airway: pid(1),
    breath: pid(2),
    makeover: pid(3),
    longevity: pid(4),
    white: {
      q: "Do cold drinks hurt your teeth?",
      o: ["No", "Yes"],
      r: [
        "Good to know. We still check for decay and worn enamel before we whiten.",
        "Worth telling us. We find out why first, then choose a gentler way to whiten.",
      ],
      at: [0.6, 0.15],
      m: "Whitening in the chair, both arches, every year.",
    },
    straight: {
      q: "Have you had braces before?",
      o: ["No", "Yes"],
      r: [
        "Then we start with the scan, and see what your bone and gums allow.",
        "Teeth can drift when a retainer gets left in a drawer. It’s common, and we can plan from where they are now.",
      ],
      at: [0, 0.55],
      m: "A 3D scan of your teeth and jaws, every year.",
    },
    jaw: {
      q: "When is your jaw at its worst?",
      o: ["On waking", "At my desk", "It’s fine"],
      r: [
        "That can point to clenching at night. We look for wear, and ask how you sleep.",
        "That can point to posture and stress. We look at your neck as well as your bite.",
        "Good. Many people clench without knowing it, so we check your teeth for wear.",
      ],
      at: [0, 0.3, 1],
      m: "A sleep screening and a 3D scan of your jaws, every year.",
    },
  }
  const ST = ["See it", "Your turn", "How we treat it", "What it connects to"],
    SHORT = ["See it", "Your turn", "Treat it", "Connects"], // fits one line on a phone
    IX = Object.fromEntries(L.map((x, i) => [x[0], i]))
  let w = -1,
    step = 0,
    ans = {},
    done = new Set(),
    pic,
    cv,
    P = 0
  const TICK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    ico = (p) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`
  $("#shelf").innerHTML = L.map(
    (x, i) =>
      `<button class="ob" data-k="${x[0]}" aria-pressed="false"><span class="pic" style="view-transition-name:o${i}"><img src="/home/c-${x[0]}.webp" alt="" loading="lazy"></span><b>${x[1]}</b><span class="w">${x[2]}</span><span class="ar">See how we help</span></button>`,
  ).join("")
  // The Primary iD fills as you go: a question fills its part, a lesson without one half fills it.
  function dims() {
    $("#dims").innerHTML = D.map((d, i) => {
      const own = L.some((x) => Q[x[0]].d === i && ans[x[0]] != null),
        near = L.some((x) => x[6] === i && ans[x[0]] != null)
      return `<button data-k="${L.find((x) => Q[x[0]].d === i)[0]}" style="--c:${d.c};--f:${own ? 1 : near ? 0.5 : 0}"><i></i>${["Oral", "Sleep", "Nutrition", "Family", "Longevity"][i]}</button>`
    }).join("")
    $("#start").hidden = !Object.keys(ans).length
    $("#learn").classList.toggle("began", !!Object.keys(ans).length)
    document.querySelectorAll(".ob").forEach((b) => {
      const y = done.has(b.dataset.k)
      b.classList.toggle("done", y)
      b.querySelector(".ar").innerHTML = y ? ico(TICK) + "<span>See it again</span>" : "See how we help"
      b.setAttribute("aria-pressed", L[w]?.[0] === b.dataset.k)
    })
  }
  // Phones: one screen at a time, moved with a finger.
  const phone = () => innerWidth <= 760
  function swipe(el, go) {
    let s = null
    el.addEventListener(
      "touchstart",
      (e) => {
        const t = e.touches[0]
        s = !phone() || e.touches.length > 1 || e.target.closest("input,.opts,.tg") ? null : [t.clientX, t.clientY]
      },
      { passive: true },
    )
    el.addEventListener("touchend", (e) => {
      if (!s) return
      const t = e.changedTouches[0],
        x = t.clientX - s[0],
        y = t.clientY - s[1]
      s = null
      if (Math.abs(x) > 44 && Math.abs(x) > Math.abs(y) * 1.4) go(x < 0 ? 1 : -1)
    })
  }
  const slide = (el, d) =>
    still ||
    el.animate(
      [
        { transform: `translateX(${d * 36}px)`, opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" },
    )
  // Dots under a row that scrolls sideways.
  function dots(row, host = row) {
    const d = document.createElement("div")
    d.className = "dots"
    d.setAttribute("aria-hidden", "true")
    host.after(d)
    const draw = () => {
      const n = Math.round((row.scrollWidth - 24) / row.clientWidth + 0.2) || 1,
        kids = [...row.querySelectorAll("figure:not([aria-hidden]),li")],
        k = kids.length || n,
        end = row.scrollWidth - row.clientWidth,
        i = end > 0 ? Math.round((row.scrollLeft / end) * (k - 1)) : 0
      d.innerHTML = Array.from({ length: k }, (_, j) => `<i class="${j === i ? "on" : ""}"></i>`).join("")
    }
    row.addEventListener("scroll", draw, { passive: true })
    addEventListener("resize", draw)
    draw()
  }
  // Wherever the page names a Collective treatment, it links to the people who give it.
  const who = (t) =>
    $(".hp").dataset.collective && /chiropractic|acupuncture|craniosacral/i.test(t)
      ? `${t} <a class="tl" href="/collective/#people">Meet the people who do this</a>`
      : t
  const morph = (f) => (document.startViewTransition && !still ? document.startViewTransition(f) : f())
  const film = () => L[w]?.[0] === "longevity"
  function setP(p) {
    P = p
    const r = $("#rg")
    r.value = p * 1000
    r.style.setProperty("--p", p * 100 + "%")
  }
  function to(p, ms = 1800) {
    if (film()) return
    glide(cv, L[w][0], P, p, ms, setP)
  }
  const top = (q = "#learn") => {
    const y = $(q).getBoundingClientRect().top
    if (y < -40 || y > innerHeight * 0.25)
      $(q).scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
  }
  function open(k, st = 0) {
    const first = !$("#learn").classList.contains("open"),
      go = () => {
        w = IX[k]
        const [, n, , a, b] = L[w]
        $("#learn").classList.add("open")
        $("#learn").classList.remove("sm")
        $("#scene").classList.toggle("nod", film())
        $("#scene").classList.add("pre")
        $("#from").textContent = a
        $("#to").textContent = b
        $("#rg").setAttribute("aria-label", `${n}: from ${a.toLowerCase()} to ${b.toLowerCase()}`)
        if (cv) cancelAnimationFrame(cv.raf)
        $("#pic").innerHTML =
          `<div class="xr"><img src="/home/o-${k}.webp" alt=""><div class="ry">${film() ? '<img src="/home/body-b.webp" alt="" style="object-position:50% 30%"><video src="' + LITE + '/body.mp4" muted loop playsinline preload="auto"></video>' : '<canvas width="960" height="720"></canvas>'}</div><i class="bm"></i></div>`
        pic = $("#pic .xr")
        cv = pic.querySelector("canvas")
        const v = pic.querySelector("video")
        if (v) v.muted = true
        setP(0)
        tell(st)
        dims()
        const mine = pic
        if (cv) draw(cv, k, 0)
        const ready = film()
          ? Promise.resolve()
          : Promise.race([
              new Promise((r) => {
                const m = load(k)[0]
                m.complete && m.naturalWidth ? r() : m.addEventListener("load", r, { once: true })
              }),
              new Promise((r) => setTimeout(r, 6000)),
            ])
        Promise.all([ready, new Promise((r) => setTimeout(r, still ? 0 : 900))]).then(() => {
          if (mine !== pic) return
          sweep(mine)
          setTimeout(
            () => {
              if (mine !== pic) return
              $("#scene").classList.remove("pre")
              if (step === 0 && !mine.held && !film() && !still)
                glide(cv, k, 0, 0.22, 900, (p) => {
                  setP(p)
                  if (p >= 0.22)
                    setTimeout(() => {
                      if (mine === pic && step === 0 && !mine.held) to(0, 900)
                    }, 150)
                })
            },
            still ? 0 : 2000,
          )
        })
      }
    morph(go)
    top()
    const b = $(`.ob[data-k=${k}]`),
      s = $("#shelf")
    setTimeout(() => s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + 40, behavior: "smooth" }), 80)
  }
  function tell(j) {
    step = j
    const k = L[w][0],
      o = G[k],
      q = Q[k],
      book = BOOK + L[w][5],
      nx = L.find((x, i) => i > w && !done.has(x[0])) || L.find((x) => x[0] !== k && !done.has(x[0]))
    let h,
      x,
      mid = "",
      btn = j < 3 ? `<button class="pill" data-g="${j + 1}">Next: ${ST[j + 1].toLowerCase()}</button>` : ""
    if (j === 0) {
      ;[h, x] = SEE[k]
      mid = `<div class="at"><b>${V}</b>${SEE[k][2]}</div>`
    }
    if (j === 1) {
      ;[h, x] = o[2]
      mid = `<div class="qq"><b>${q.q}</b><div class="opts">${q.o.map((t, i) => `<button class="opt" data-a="${i}" aria-pressed="${ans[k] === i}">${t}</button>`).join("")}</div></div><div id="rep">${ans[k] != null ? rep() : ""}</div>`
    }
    if (j === 2) {
      ;[h, x] = o[1]
      mid = `<div class="at"><b>${o[1][2]}</b>${who(o[1][3])}</div>`
    }
    if (j === 3) {
      ;[h, x] = o[3]
      mid = `<div class="at"><b>${o[3][2]}</b>${who(o[3][3])}</div>`
      done.add(k)
      dims()
      btn = nx
        ? `<button class="pill next" data-k="${nx[0]}"><img src="/home/t-${nx[0]}.webp" alt="">Next: ${nx[1].toLowerCase()}</button>`
        : '<button class="pill" data-sum>See where we’d start</button>'
    }
    $("#tell").innerHTML =
      `<div class="steps">${ST.map((t, n) => `<button data-g="${n}" class="${n < j ? "done" : ""}" aria-current="${n === j}"><span class="lg">${t}</span><span class="shrt">${SHORT[n]}</span></button>`).join("")}</div><p class="dim" style="--c:${D[L[w][6]].c}"><span class="dot"></span>${L[w][1]}</p><h3>${h}</h3><p class="x">${x}</p>${mid}<div class="acts">${btn}<a class="pill o" href="${book}">Book your first visit</a>${j === 3 ? `<button class="txt" data-b="${o[3][7] ?? o[3][6]}">See it in your body</button>` : `<a class="txt" href="${ID}">Start your Primary iD</a>`}</div>`
  }
  const rep = () => {
    const k = L[w][0],
      q = Q[k]
    return `<p class="ans">${q.r[ans[k]]}</p><div class="at"><b>With membership</b>${q.m}</div>`
  }
  $("#tell").addEventListener("click", (e) => {
    const b = e.target.closest("button")
    if (!b) return
    const t = b.dataset,
      k = L[w][0]
    if (t.g != null) {
      tell(+t.g)
      if (+t.g === 2) to(1, 2600)
      if (+t.g === 0) to(0)
      if (innerWidth < 861) top(phone() ? "#learn" : "#play")
    } else if (t.a != null) {
      ans[k] = +t.a
      b.parentNode.querySelectorAll(".opt").forEach((x) => x.setAttribute("aria-pressed", x === b))
      $("#rep").innerHTML = rep()
      to(Q[k].at[+t.a], 1500)
      dims()
    } else if (t.k) open(t.k)
    else if ("sum" in t) sum()
    else if (t.b != null) {
      const n = +t.b
      n < 0 ? tab(1) : (tab(0), stop(n))
      $(phone() ? "#whole" : "#map").scrollIntoView({
        behavior: still ? "auto" : "smooth",
        block: innerWidth > 860 ? "center" : "start",
      })
    }
  })
  for (const q of ["#shelf", "#dims", "#visit"])
    $(q).addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]")
      if (b) open(b.dataset.k, q === "#dims" ? 1 : 0)
    })
  $("#down").addEventListener("click", () =>
    $("#learn").scrollIntoView({ behavior: still ? "auto" : "smooth" }),
  )
  let back = () => {}
  const shut = () => {
    morph(() => {
      const last = w
      $("#learn").classList.remove("open", "sm")
      back(last)
      w = -1
      pic = null
      $("#pic").innerHTML = ""
      dims()
    })
    top()
  }
  $("#back").addEventListener("click", shut)
  function sum() {
    morph(() => {
      $("#learn").classList.add("open", "sm")
      w = -1
      pic = null
      dims()
      $("#sum").innerHTML =
        `<div><h3>Here’s where <em>we’d start with you.</em></h3><p>A few answers aren’t a score. They tell us where to look first.</p><div class="go"><a class="pill" href="${BOOK}">Book your first visit</a><a class="txt" href="${ID}">Get your full Primary iD score</a></div><button class="txt" data-x>Back to all eight</button></div><ul class="first">${D.map(
          (d, i) => {
            let k = L.find((x) => Q[x[0]].d === i)[0],
              y = null
            if (ans[k] != null) y = d.y[d.ok.includes(ans[k]) ? 0 : 1]
            else {
              const n = L.find((x) => x[6] === i && ans[x[0]] != null)
              if (n) {
                k = n[0]
                y = [n[1], Q[k].r[ans[k]]]
              }
            }
            return { k, y: y || [d.n, "Not answered yet. Tap to answer."], z: !y }
          },
        )
          .sort((a, b) => a.z - b.z)
          .map(
            ({ k, y }) =>
              `<li><button data-k="${k}"><img src="/home/t-${k}.webp" alt=""><b>${y[0]}</b><span class="t">${y[1]}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></li>`,
          )
          .join("")}</ul>`
    })
    top()
  }
  $("#start").addEventListener("click", sum)
  $("#sum").addEventListener("click", (e) => {
    const b = e.target.closest("button")
    if (b) b.dataset.k ? open(b.dataset.k, 1) : shut()
  })
  const hold = (p) => {
    if (film() || !pic) return
    p = Math.max(0, Math.min(1, p))
    pic.held = true
    cancelAnimationFrame(cv.raf)
    setP(p)
    draw(cv, L[w][0], p)
  }
  $("#rg").addEventListener("input", (e) => hold(e.target.value / 1000))
  {
    let s0 = null
    const z = $("#scene")
    z.addEventListener("pointerdown", (e) => {
      if (film() || e.target.closest("#rg,#back")) return
      s0 = [e.clientX, P]
      z.setPointerCapture(e.pointerId)
    })
    z.addEventListener("pointermove", (e) => {
      if (s0) hold(s0[1] + ((e.clientX - s0[0]) / z.clientWidth) * 1.15)
    })
    for (const t of ["pointerup", "pointercancel"]) z.addEventListener(t, () => (s0 = null))
  }
  // The head film keeps the clock: labels and the bar follow it, even if it starts late or stalls.
  {
    const v = $("#hd video"),
      pn = $("#visit")
    v.muted = true
    if (still) {
      v.pause()
      v.currentTime = 4.2
    } else {
      let last = 0
      const sync = () => {
        for (const a of pn.getAnimations({ subtree: true }))
          if (a instanceof CSSAnimation) a.currentTime = (v.currentTime % 11) * 1000
      }
      v.addEventListener("playing", sync)
      v.addEventListener("timeupdate", () => {
        if (v.currentTime < last) sync()
        last = v.currentTime
      })
      v.play().catch(() => {})
    }
  }
  $("#bod").innerHTML =
    `<div class="xr v"><img src="/home/body-p.webp" alt=""><div class="ry"><img src="/home/body-b.webp" alt=""><video src="${LITE}/body.mp4" muted loop playsinline preload="none"></video></div><i class="bm"></i></div>`
  $("#bod video").muted = true
  // The rest of you: each stop draws a line from the mouth and warms the place it reaches.
  const M = [0.325, 0.262],
    S = [
      [
        "Stress",
        0.47,
        0.105,
        "#D97757",
        "Stress often <em>lands in the jaw.</em>",
        "Many people clench when life is heavy, and don’t know it until a tooth cracks.",
        "Wear on your teeth, tight jaw muscles, and how you’re doing.",
        "Acupuncture, craniosacral therapy and performance coaching.",
      ],
      [
        "Heart",
        0.445,
        0.59,
        "#D97757",
        "Your gums and your heart <em>are linked.</em>",
        "People with gum disease have heart disease more often. The link is well established. Whether one causes the other isn’t proven.",
        "Your gums around every tooth, your blood pressure and your family history.",
        "Gum care here, and a yearly longevity consultation with membership.",
      ],
      [
        "Gut",
        0.425,
        0.865,
        "#48C28C",
        "Your mouth is where <em>digestion starts.</em>",
        "You swallow your saliva all day, along with the bacteria in it. And stomach acid can come back up and wear your teeth.",
        "Acid wear, dry mouth, what you eat, and a saliva test if it would help.",
        "Advice on food and water, and your own doctor if it looks like reflux.",
      ],
      [
        "Sleep and airway",
        0.44,
        0.345,
        "#7B68EE",
        "How you breathe at night <em>shows in your mouth.</em>",
        "A dry mouth, worn teeth and a tired tongue can all point to a rough night.",
        "Your jaws, sinuses and airway on the 3D scan, and how you wake up.",
        "A home sleep test read by a physician, and tongue therapy when it helps.",
      ],
      [
        "Jaw and neck",
        0.53,
        0.275,
        "#24A7E0",
        "Your bite and your neck <em>work together.</em>",
        "Jaw pain often comes with headaches and a sore neck.",
        "How your teeth meet, your jaw joints, and where it hurts.",
        "A night guard, chiropractic, acupuncture and craniosacral therapy.",
      ],
      [
        "Blood sugar",
        0.47,
        0.735,
        "#E8985E",
        "Gum disease and diabetes <em>feed each other.</em>",
        "High blood sugar makes gum disease more likely, and gum disease makes blood sugar harder to control.",
        "How your gums heal, dry mouth, and whether diabetes runs in your family.",
        "Gum care here, and blood work through the longevity consultation.",
      ],
    ]
  const C = [
    [
      "Bleeding gums",
      "Bleeding is a sign of inflammation, and it’s there day and night until it’s treated.",
      "We measure around every tooth.",
    ],
    [
      "An old root canal or sore tooth",
      "An infection at the root can sit there for years without hurting.",
      "The 3D scan can show what a flat x-ray misses.",
    ],
    [
      "Silver fillings",
      "They contain mercury. Most can stay. Cracked or leaking ones need a look.",
      "If one needs to come out, we use full mercury protection: a sealed-off tooth, strong suction and separate clean air for you.",
    ],
    [
      "Grinding or clenching",
      "Hours of pressure on teeth, joints and muscles.",
      "We look for wear, cracks and sore muscles.",
    ],
    [
      "Poor sleep",
      "Short, broken sleep is linked with higher inflammation.",
      "We ask how you sleep and look at your airway.",
    ],
    [
      "A lot of sugar",
      "It feeds the bacteria behind decay and gum disease.",
      "We look for early decay, and talk about what’s easy to change.",
    ],
  ]
  let on = new Set(),
    last = -1,
    mode = 0,
    here = 1
  $("#stops").innerHTML = S.map(
    (x, i) =>
      `<button class="stop ${i === 3 ? "l" : ""}" data-o="${i}" aria-pressed="false" style="--x:${x[1] * 100}%;--y:${x[2] * 100}%;--c:${x[3]}"><span>${x[0]}</span></button>`,
  ).join("")
  const LIT = [
    [0.35, 0.262],
    [0.385, 0.245],
    [0.41, 0.265],
    [0.46, 0.235],
    [0.47, 0.1],
    [0.46, 0.76],
  ]
  const light = (a) => {
    $("#lits").innerHTML = ""
    a.forEach(([x, y, z]) =>
      $("#lits").insertAdjacentHTML(
        "beforeend",
        `<span class="lit" style="--x:${x * 100}%;--y:${y * 100}%;--w:${z || 22}%"></span>`,
      ),
    )
    requestAnimationFrame(() =>
      requestAnimationFrame(() => document.querySelectorAll(".lit").forEach((e) => e.classList.add("on"))),
    )
  }
  const carried = () => light([...on].map((i) => LIT[i]))
  function stop(i) {
    here = i
    const [n, x, y, col, h, t, a, b] = S[i]
    document.querySelectorAll(".stop").forEach((e, j) => e.setAttribute("aria-pressed", j === i))
    $("#info").innerHTML =
      `<p class="dim" style="--c:${col}"><span class="dot"></span>${n}</p><h3>${h}</h3><p class="x">${t}</p><dl class="rows"><div><dt>What we read</dt><dd>${a}</dd></div><div><dt>Who can help here</dt><dd>${who(b)}</dd></div></dl><div class="acts" style="margin-top:22px"><a class="pill" href="${BOOK}">Book your first visit</a><button class="pill o" data-o="${(i + 1) % 6}">Next: ${S[(i + 1) % 6][0].toLowerCase()}</button><span class="dots" aria-hidden="true">${S.map((_, j) => `<i class="${j === i ? "on" : ""}"></i>`).join("")}</span></div>`
    const X = x * 300,
      Y = y * 400,
      m = [M[0] * 300, M[1] * 400],
      d = `M${m} C${m[0] + 26} ${m[1] + (Y - m[1]) * 0.12 - (i ? 0 : 20)},${X + (i ? -14 : -20)} ${m[1] + (Y - m[1]) * 0.6},${X} ${Y}`,
      th = $("#thread")
    th.style.setProperty("--c", col)
    th.innerHTML = `<path d="${d}"/><path d="${d}"/>`
    if (!still && mode === 0)
      th.querySelectorAll("path").forEach((q) => {
        const L = q.getTotalLength()
        q.style.strokeDasharray = L
        q.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], {
          duration: 900,
          easing: "cubic-bezier(.4,0,.2,1)",
        })
      })
    light([[x, y, 30]])
  }
  function carry() {
    const n = on.size,
      x = C[last]
    $("#info").innerHTML =
      `<h3>What might your body <em>be carrying?</em></h3><p class="x">Inflammation and old dental work add up quietly. Tap what sounds like you.</p><div class="tg">${C.map((c, i) => `<button class="opt" data-c="${i}" aria-pressed="${on.has(i)}">${c[0]}</button>`).join("")}</div><div class="read" style="animation:none">${n ? `<b>${n === 1 ? "One thing" : n + " things"} for us to look at</b><p>${x && on.has(last) ? x[1] + " " + x[2] : "We’d check each of these at your first visit."}</p><p>This isn’t a diagnosis. Your visit is where we find out.</p>` : "<b>Nothing picked yet</b><p>Each one shows where we’d look.</p>"}</div><div class="acts" style="margin-top:20px"><a class="pill" href="${BOOK}">Book your first visit</a><a class="pill o" href="${ID}">Start your Primary iD</a></div>`
  }
  function tab(t) {
    mode = t
    $("#map").classList.toggle("load", !!t)
    document.querySelectorAll(".tabs button").forEach((b, i) => b.setAttribute("aria-pressed", i === t))
    if (t) {
      carry()
      carried()
    } else stop(here)
  }
  $("#map").addEventListener("click", (e) => {
    const b = e.target.closest("button")
    if (!b) return
    const d = b.dataset
    if (d.t != null) tab(+d.t)
    else if (d.o != null) {
      stop(+d.o)
      // On a phone the answer sits under the picture, so bring both into view.
      if (innerWidth <= 860) $(phone() ? "#whole" : "#map").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
    }
    else if (d.c != null) {
      const i = +d.c
      on.has(i) ? on.delete(i) : on.add(i)
      last = i
      carry()
      $(`[data-c="${i}"]`).focus({ preventScroll: true })
      carried()
    }
  })
  // What one visit can pick up.
  // The visit. Your words are picked once, then carried through four moments of the same visit.
  const WHY = {
    gums: [
      "My gums bleed",
      "I probably brush too hard.",
      "A few deeper gaps around your back teeth. That’s where the bleeding starts, not your brushing.",
      [
        "Treat the gums around those teeth.",
        "Whitening, once your gums are calm.",
        "The bone around those teeth, at every cleaning.",
      ],
    ],
    white: [
      "My teeth look yellow",
      "It’s all the coffee.",
      "Some of it is. But one tooth is dark from the inside, and whitening alone won’t match it.",
      [
        "Find out why that tooth went dark.",
        "Whitening in the chair.",
        "Thin enamel, so we keep the whitening gentle.",
      ],
    ],
    straight: [
      "My teeth have moved",
      "It only bothers me in photos.",
      "Two lower teeth are now taking most of your bite, and their edges are wearing.",
      [
        "A cleaning, and healthy gums first.",
        "Aligners, planned from your scan.",
        "The wear on those two teeth.",
      ],
    ],
    jaw: [
      "My jaw aches",
      "It’s just stress.",
      "Flat spots on your back teeth, the kind clenching leaves. Stress may be part of it.",
      [
        "A night guard, shaped to your bite.",
        "Bodywork for your jaw and neck, here if you want it.",
        "The wear on your teeth, once a year.",
      ],
    ],
    airway: [
      "I snore",
      "Everyone in my family does.",
      "A narrow space behind your tongue. We can’t tell from a picture how you sleep, so we’d test it.",
      [
        "A sleep test, read by a sleep doctor.",
        "Talk through what the doctor finds, and what fits you.",
        "Signs of grinding, which can go with poor sleep.",
      ],
    ],
    makeover: [
      "I hide my smile",
      "I’ll need veneers on everything.",
      "Most of your enamel is healthy. It’s the front edges that are worn.",
      [
        "Find what’s wearing them down.",
        "Try your new smile on screen before we touch a tooth.",
        "Your bite, so the new edges last.",
      ],
    ],
  }
  const LOOK = [
    ["Photos", "Your own teeth, close up, on the screen beside you.", "v-photo", "66% 15%"],
    [
      "3D scan",
      "Both jaws, the joints and your airway in one picture. You stay still for a moment.",
      "v-scan",
      "50% 45%",
    ],
    ["Tooth model", "Your teeth in 3D, when your plan needs it.", "v-model", "46% 50%"],
    [
      "Gums and soft tissue",
      "We measure around every tooth, and check for oral cancer.",
      "v-gums",
      "50% 50%",
    ],
  ]
  const MO = ["Welcome", "Look", "Read", "Plan"]
  let vm = 0,
    vk = null,
    vn = new Set(),
    vs = 0,
    own = false
  const PIC = {
    "v-hello": "/home/hero-wide.webp",
    "v-photo": "/images/stories/story-dorothy.jpg",
    "v-scan": "/home/visit-scan.webp",
    "v-model": "/home/visit-model.webp",
    "v-gums": "/images/visit/oral.webp",
    "v-read": "/images/stories/gabi-with-patient.jpg",
    "v-plan": "/images/stories/story-peter.jpg",
  }
  const clip = (n, o) => `<img src="${PIC[n]}" alt="" style="object-position:${o}">`
  function film2(h) {
    $("#film").innerHTML = `<div class="xr">${h}</div><div id="nt"></div>`
    note()
  }
  function note() {
    $("#nt").innerHTML = vk
      ? `<div class="note"><div class="h"><img src="/home/t-${vk}.webp" alt=""><div><small>${vm === 3 ? "Where it started" : "In your words"}</small><q>${WHY[vk][0]}</q></div></div>${
          vn.size
            ? `<ul>${[...vn]
                .sort()
                .map((i) => `<li>${LOOK[i][0].split(" and")[0]}</li>`)
                .join("")}</ul>`
            : ""
        }</div>`
      : ""
  }
  const nxt = (t) => `<div class="acts"><button class="pill" data-m="${vm + 1}">${t}</button></div>`
  function moment(m) {
    vm = m
    vs = 0
    if (m && !vk) vk = "gums"
    $("#mom").innerHTML = MO.map(
      (t, i) =>
        `<button data-m="${i}" class="${i < m ? "done" : ""}" aria-current="${i === m}">${t}</button>`,
    ).join("")
    if (m === 0) film2(clip("v-hello", "74% 50%"))
    if (m === 1) {
      vn.add(0)
      look(0)
    }
    if (m === 2) {
      film2(
        clip("v-read", "42% 50%") +
          '<div class="ry"><canvas width="960" height="720"></canvas></div><i class="bm"></i>',
      )
      draw($("#film canvas"), vk, 0)
    }
    if (m === 3) film2(clip("v-plan", "56% 50%"))
    panel()
  }
  function look(i) {
    film2(clip(LOOK[i][2], LOOK[i][3]))
    vs = i
  }
  function panel() {
    const y = vk && WHY[vk]
    $("#vt").innerHTML = [
      () =>
        `<h3>We know your name, <em>and why you’re here.</em></h3><p class="x">What you tell us online is read before you arrive, so you never start from zero.</p><div class="qq"><b>What would you tell us?</b><div class="opts">${Object.entries(
          WHY,
        )
          .map(([k, w]) => `<button class="opt" data-w="${k}" aria-pressed="${k === vk}">${w[0]}</button>`)
          .join("")}</div></div>${vk ? nxt("Next: the look") : ""}`,
      () =>
        `<h3>We look properly, <em>and you see it too.</em></h3><p class="x">Tap to see what we use.</p><div class="lk">${LOOK.map((l, i) => `<button data-l="${i}" class="${vn.has(i) ? "on" : ""}" aria-pressed="${i === vs}"><i>✓</i>${l[0]}<span>${l[1]}</span></button>`).join("")}</div>${nxt("Next: the read")}`,
      () =>
        `<h3>Dr. Gabi starts <em>with your words.</em></h3><p class="x">Then shows you, on the screen, what’s really there.</p><div class="flip"><button data-s="0" aria-pressed="${!vs}">What you thought</button><button data-s="1" aria-pressed="${!!vs}">What we see</button></div><p class="say ${vs ? "saw" : ""}">${vs ? y[2] : `“${y[1]}”`}</p>${vs ? nxt("Next: the plan") : '<div class="acts"><button class="pill" data-s="1">Show me</button></div>'}`,
      () =>
        `<h3>You leave with <em>one clear plan.</em></h3><p class="x">What to do first, what can wait, and what we watch.</p><dl class="pl">${[
          ["First", "#24A7E0"],
          ["When you’re ready", "#48C28C"],
          ["We keep an eye on", "#D4B584"],
        ]
          .map(
            ([t, c], i) =>
              `<div><dt><span class="dot" style="--c:${c}"></span>${t}</dt><dd>${y[3][i]}</dd></div>`,
          )
          .join(
            "",
          )}</dl><div class="acts"><a class="pill" href="${BOOK}">Book your first visit</a><button class="txt" data-m="0">Try it with another reason</button></div>`,
    ][vm]()
    if (vm > 1) $("#film").insertAdjacentHTML("beforeend", '<span class="ill" id="ex">An example</span>')
  }
  $("#inside").addEventListener("click", (e) => {
    const b = e.target.closest("button")
    if (!b) return
    const d = b.dataset
    if (d.m != null) {
      if (+d.m === 0) vn.clear()
      moment(+d.m)
      const y = $("#mom").getBoundingClientRect().top
      if (y < 0 || y > innerHeight * 0.5)
        $(phone() ? "#inside" : "#mom").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
    } else if (d.w) {
      vk = d.w
      own = true
      vn.clear()
      note()
      panel()
    } else if (d.l != null) {
      vn.add(+d.l)
      look(+d.l)
      panel()
    } else if (d.s != null) {
      vs = +d.s
      const x = $("#film .xr")
      $("#ex")?.remove()
      vs ? sweep(x) : x.classList.remove("go")
      panel()
    }
  })
  new IntersectionObserver(
    (es, o) => {
      if (!es[0].isIntersecting) return
      o.disconnect()
      if (!own) {
        const l =
          Object.keys(ans)
            .filter((k) => WHY[k])
            .pop() || [...done].filter((k) => WHY[k]).pop()
        if (l) vk = l
      }
      moment(0)
    },
    { rootMargin: "300px" },
  ).observe($("#inside"))
  $("#ply button").addEventListener("click", (e) => {
    const v = $("#ply video")
    e.currentTarget.remove()
    v.controls = true
    v.play().catch(() => {})
  })
  // The card adds itself up once, when it comes into view. Without motion it is simply there.
  {
    const c = $("#card"),
      r = [...c.querySelectorAll("li")],
      t = $("#tot"),
      fmt = (n) => "$" + n.toLocaleString("en-US")
    if (!still) {
      c.classList.add("w")
      t.textContent = "$0"
      new IntersectionObserver(
        (es, o) => {
          if (!es[0].isIntersecting) return
          o.disconnect()
          let n = 0
          r.forEach((l, i) =>
            setTimeout(
              () => {
                l.classList.add("in")
                n += +l.lastElementChild.textContent.replace(/\D/g, "") || 0
                t.textContent = fmt(n)
                if (i === r.length - 1) setTimeout(() => c.classList.add("done"), 550)
              },
              200 + i * (innerWidth > 860 ? 260 : 130),
            ),
          )
        },
        { threshold: innerWidth > 860 ? 0.35 : 0.08 },
      ).observe(c)
    }
  }
  swipe($("#tell"), (d) => {
    if (step + d < 0 || step + d > 3) return
    $(`#tell .steps [data-g="${step + d}"]`).click()
    slide($("#tell"), d)
  })
  swipe($("#map"), (d) => {
    if (mode) return
    stop((here + d + 6) % 6)
    slide($("#info"), d)
  })
  swipe($("#inside"), (d) => {
    if (vm + d < 0 || vm + d > 3) return
    $(`#mom [data-m="${vm + d}"]`).click()
    slide($(".vis"), d)
  })
  dots($(".rail"))
  // The row of names: jumps to a card, and follows the cards as they are swiped.
  {
    const s = $("#shelf"),
      row = $("#names"),
      obs = [...s.children],
      left = (b) => b.offsetLeft - parseFloat(getComputedStyle(s).paddingLeft),
      jump = (i) => s.scrollTo({ left: left(obs[i]), behavior: still ? "auto" : "smooth" })
    let at = -1,
      held = 0
    row.innerHTML = L.map((x, i) => `<button data-i="${i}">${x[1]}</button>`).join("")
    const mark = (i) => {
      if (i === at) return
      at = i
      ;[...row.children].forEach((b, j) => b.setAttribute("aria-current", j === i))
      const b = row.children[i]
      row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: still ? "auto" : "smooth" })
    }
    const read = () => {
      if ($("#learn").classList.contains("open")) return
      const end = s.scrollLeft >= s.scrollWidth - s.clientWidth - 4
      $("#prev").disabled = s.scrollLeft < 4
      $("#next").disabled = end
      if (Date.now() < held) return
      mark(phone() && end ? 7 : obs.reduce((m, b, i) => (Math.abs(left(b) - s.scrollLeft) < Math.abs(left(obs[m]) - s.scrollLeft) ? i : m), 0))
    }
    s.addEventListener("scroll", read, { passive: true })
    addEventListener("resize", read)
    row.addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]")
      if (!b) return
      held = Date.now() + 900
      mark(+b.dataset.i)
      jump(+b.dataset.i)
    })
    const page = (d) => s.scrollBy({ left: d * (obs[1].offsetLeft - obs[0].offsetLeft), behavior: still ? "auto" : "smooth" })
    $("#prev").addEventListener("click", () => page(-1))
    $("#next").addEventListener("click", () => page(1))
    back = (i) => {
      s.scrollLeft = left(obs[Math.max(i, 0)])
      read()
    }
    read()
  }
  if ($(".ppl")) dots($(".ppl"))
  dims()
  new IntersectionObserver(
    (es, o) => {
      if (es[0].isIntersecting) {
        o.disconnect()
        sweep($("#bod .xr"), 500)
      }
    },
    { threshold: 0.35 },
  ).observe($(".fig"))
  stop(1)
  $("#map").classList.add("ready")
}
