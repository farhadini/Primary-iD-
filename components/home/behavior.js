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
  // The five parts of the Primary iD. o = answers, ok = which of them get the first reply.
  const D = [
    {
      k: "oral",
      n: "Oral health",
      c: "#D4B584",
      o: ["No", "Yes"],
      ok: [0],
      y: [
        ["Your gums don’t bleed", "We’ll still measure around every tooth."],
        ["Your gums bleed", "We’d start here, with a full gum measurement."],
      ],
    },
    {
      k: "sleep",
      n: "Sleep and airway",
      c: "#7B68EE",
      o: ["No", "Yes"],
      ok: [0],
      y: [
        ["You feel rested", "We’ll check your teeth for signs of grinding."],
        ["You’re often tired", "We’ll check your jaw and bite, and ask how you sleep."],
      ],
    },
    {
      k: "nutrition",
      n: "Nutrition",
      c: "#48C28C",
    },
    {
      k: "family",
      n: "Family history",
      c: "#E8985E",
      o: ["No", "Yes"],
      ok: [0],
      y: [
        ["No heart disease or diabetes in the family", "We’ll ask about gum disease in the family too."],
        ["Heart disease or diabetes in the family", "We’d measure your gums early, and keep watch."],
      ],
    },
    {
      k: "longevity",
      n: "Longevity",
      c: "#D97757",
    },
  ]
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
  // Eight lessons. [key, name, the line on its card, slider from, slider to, booking page, which part of the Primary iD, its page]
  const L = [
    ["white", "Whiter teeth", "A brighter smile that still looks like you.", "Stained", "White", "cosmetic/", 0, "/teeth-whitening/"],
    ["straight", "Straighter teeth", "A straighter smile, with clear aligners.", "Crowded", "Straight", "aligners/", 0, "/clear-aligners/"],
    ["gums", "Gums and breath", "Bleeding gums or bad breath, treated at the cause.", "Inflamed", "Healthy", "preventive/", 0, "/preventive-care/"],
    ["implant", "Missing teeth", "Missing or failing teeth, from one to a full set.", "Missing", "Restored", "implants/", 0, "/dental-implant/"],
    ["airway", "Restful sleep", "If you snore, we check your airway and jaw.", "Closed", "Open", "airway/", 1, "/airway-sleep/"],
    ["jaw", "A calmer jaw", "Help for clenching, grinding and tension.", "Clenched", "Relaxed", "airway/", 1, "/jaw-pain/"],
    ["makeover", "Smile makeover", "A new smile, designed on your own face.", "Worn", "Rebuilt", "cosmetic/", 0, "/cosmetic-dentistry/"],
    ["longevity", "Longevity", "Care for your gums with your heart in mind.", "", "", "longevity/", 4, "/longevity/"],
  ]
  // Each lesson is three small screens. see: the one thing most people don't know, and why it matters. q: a question that sorts
  // them, and r: what their answer means. help: what we do about it. One idea and one button on each.
  // c: the care, always on screen. d: the part of the Primary iD whose answers it uses. at: where the picture moves.
  // more: the link to its own page. first: these are bigger decisions, so the page comes before booking.
  // b: the place on the body this lesson lights up further down the page.
  const Q = {
    white: {
      c: "Professional whitening",
      more: "More about whitening",
      see: ["Whitening won’t change <em>a filling or a crown.</em>", "So we look at what’s in your smile first, then plan one shade that matches."],
      q: "Do your front teeth have <em>a filling, crown or veneer?</em>",
      o: ["No", "Yes", "Not sure"],
      r: ["Then whitening alone may be enough. We check for decay first.", "Then we whiten first, and match that tooth afterward.", "That’s common. We’ll show you at your visit."],
      at: [0.8, 0.4, 0.2],
      help: ["Whiter teeth <em>in about an hour.</em>", "Once your teeth are ready, we whiten top and bottom here in the office."],
      b: 2,
    },
    straight: {
      c: "Clear aligners",
      more: "See how aligners work",
      first: true,
      see: ["Teeth keep moving <em>your whole life.</em>", "That’s why they can crowd again, even after braces. Clear aligners guide them back."],
      q: "Have you had <em>braces before?</em>",
      o: ["No", "Yes"],
      r: ["Then we start with your gums and bone. They hold the teeth we move.", "Teeth often drift afterward. This time, your plan includes retainers."],
      at: [0, 0.55],
      help: ["See your finish <em>before you start.</em>", "A 3D preview shows the plan, with the fee and timing in writing."],
      b: 4,
    },
    gums: {
      c: "Gum treatment and cleaning",
      more: "More about gum care",
      d: 0,
      see: ["Healthy gums <em>don’t bleed.</em>", "Not even when you floss. Bleeding and bad breath often start the same way, with bacteria under the gums."],
      q: "Do your gums bleed <em>when you brush or floss?</em>",
      r: ["Good sign. We still measure, because gum disease often doesn’t hurt.", "Don’t wait on this one. Caught early, it can usually be reversed."],
      help: ["Know your numbers, <em>then treat them.</em>", "We measure around every tooth, clean where it’s inflamed, then measure again."],
      b: 1,
    },
    implant: {
      c: "Implants and full arch",
      more: "See implants and full arch",
      first: true,
      see: ["The bone shrinks <em>when a tooth is gone.</em>", "An implant gives it work to do, which helps keep it. Waiting can mean adding bone first."],
      q: "How many teeth <em>are missing or failing?</em>",
      o: ["One", "A few", "Most or all"],
      r: ["One implant and a crown can fill the gap. The teeth beside it stay untouched.", "Two implants can often hold three or four teeth, with no neighbors ground down.", "A full set can be fixed on four to six implants. It stays in day and night."],
      at: [0.5, 0.5, 1],
      help: ["See your new teeth <em>before surgery.</em>", "Your first visit is a conversation and a 3D scan. No treatment that day."],
      b: -1,
    },
    airway: {
      more: "More about sleep and airway",
      c: "Airway check and sleep test",
      d: 1,
      see: ["Snoring is air squeezing <em>through a tight space.</em>", "Your throat relaxes as you sleep. We can look at that space on a 3D scan."],
      q: "Do you often feel tired <em>or sleepy during the day?</em>",
      r: ["Good. If you snore, we still check your airway and look for grinding.", "Worth finding out why. If you snore too, that’s a good reason to test."],
      help: ["Take the test <em>in your own bed.</em>", "We check your airway first. If you need the test, a physician reads it."],
      b: 3,
    },
    jaw: {
      c: "Night guard and jaw care",
      more: "More about jaw pain",
      see: ["You can clench all night <em>and never know.</em>", "The clues are a sore jaw, morning headaches and worn teeth."],
      q: "When is your jaw <em>at its worst?</em>",
      o: ["On waking", "At my desk", "It’s fine"],
      r: ["That can point to clenching at night. We look for wear on your teeth.", "That can point to posture and stress. We check your neck too.", "Good. We still look for wear, because many people never feel it."],
      at: [0, 0.3, 1],
      help: ["Protect your teeth, <em>relax the muscle.</em>", "A night guard made for your bite, and hands-on care for tight muscles."],
      b: 4,
    },
    makeover: {
      c: "Veneers, crowns and bonding",
      more: "See smile makeovers",
      first: true,
      see: ["In the right order, <em>you often need less.</em>", "Straighten and whiten first, and fewer teeth may need a veneer or a crown."],
      q: "What would you <em>change first?</em>",
      o: ["Color", "Shape", "Worn teeth"],
      r: ["Then we start with whitening. It may be all you need.", "Then we look at bonding or veneers, only where they add something.", "Then we find out what wore them down, so the new ones are protected."],
      at: [0.5, 0.7, 0],
      help: ["See it on your own face, <em>then decide.</em>", "We design your smile on screen, and you get the fee in writing."],
      b: -1,
    },
    longevity: {
      c: "Yearly longevity consultation",
      more: "More about longevity",
      d: 3,
      see: ["Most checkups <em>skip the mouth.</em>", "Yet people with gum disease have heart disease more often. We look at both."],
      q: "Does heart disease or diabetes <em>run in your family?</em>",
      r: ["Good. We still check your gums, because they can change quietly.", "Good to know. Both are linked with gum disease, so we watch your gums closely."],
      help: ["Your gums and blood work, <em>read together.</em>", "Members get a longevity consultation every year. Lab tests are billed separately."],
      b: 1,
    },
  }
  for (const x of Object.values(Q))
    if (x.d != null) {
      const { o, ok } = D[x.d],
        low = x.r[1]
      x.o = o
      x.r = o.map((_, j) => (ok.includes(j) ? x.r[0] : low))
      x.at = o.map((_, j) => (ok.includes(j) ? 1 : 0))
    }
  const ST = ["What to know", "Your turn", "How we help"],
    GO = ["One quick question", "See what we’d do"],
    IX = Object.fromEntries(L.map((x, i) => [x[0], i]))
  let w = -1,
    step = 0,
    ans = {},
    done = new Set(),
    pic,
    cv,
    P = 0
  // Nutrition has no lesson of its own: it is asked in the full Primary iD.
  const asks = (i) => (L.find((x) => Q[x[0]].d === i) || L.find((x) => x[6] === i))?.[0]
  const TICK = '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    ico = (p) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`
  $("#shelf").innerHTML = L.map(
    (x, i) =>
      `<a class="ob" href="${x[7]}" data-k="${x[0]}"><span class="pic" style="view-transition-name:o${i}"><img src="/home/c-${x[0]}.webp" alt="" loading="lazy"></span><b>${x[1]}</b><span class="w">${x[2]}</span><span class="ar">See how we help</span></a>`,
  ).join("")
  // The Primary iD fills as you go: a question fills its part, a lesson without one half fills it.
  function dims() {
    $("#dims").innerHTML = D.map((d, i) => {
      const own = L.some((x) => Q[x[0]].d === i && ans[x[0]] != null),
        near = L.some((x) => x[6] === i && ans[x[0]] != null)
      const t = `style="--c:${d.c};--f:${own ? 1 : near ? 0.5 : 0}"><i></i>${["Oral", "Sleep", "Nutrition", "Family", "Longevity"][i]}`
      return asks(i) ? `<button data-k="${asks(i)}" ${t}</button>` : `<a href="${ID}" ${t}</a>`
    }).join("")
    $("#start").hidden = !Object.keys(ans).length
    $("#learn").classList.toggle("began", !!Object.keys(ans).length)
    document.querySelectorAll(".ob").forEach((b) => {
      const y = done.has(b.dataset.k)
      b.classList.toggle("done", y)
      b.querySelector(".ar").innerHTML = y ? ico(TICK) + "<span>See it again</span>" : "See how we help"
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
    /chiropractic|acupuncture|craniosacral/i.test(t)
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
      q = Q[k],
      said = ans[k] != null
    let h,
      x = "",
      mid = "",
      act = `<button class="pill" data-g="${j + 1}">${GO[j]}</button>`
    if (j === 0) [h, x] = q.see
    if (j === 1) {
      h = q.q
      mid = `<div class="opts">${q.o.map((t, i) => `<button class="opt" data-a="${i}" aria-pressed="${ans[k] === i}">${t}</button>`).join("")}</div><div id="rep">${said ? rep() : ""}</div>`
      if (!said) act = `<button class="txt" data-g="2">Skip</button>`
    }
    if (j === 2) {
      ;[h, x] = q.help
      done.add(k)
      dims()
      if (q.b >= 0) mode === 0 ? stop(q.b) : (here = q.b)
      const book = BOOK + L[w][5],
        page = L[w][7]
      act = q.first
        ? `<a class="pill" href="${page}">${q.more}</a><a class="txt" href="${book}">Book your first visit</a>`
        : `<a class="pill" href="${book}">Book your first visit</a><a class="txt" href="${page}">${q.more}</a>`
    }
    $("#tell").innerHTML =
      `<div class="care"><p><b>${L[w][1]}</b><span>${q.c}</span></p><div class="steps">${ST.map((t, n) => `<button data-g="${n}" class="${n < j ? "done" : ""}" aria-current="${n === j}" aria-label="${t}"></button>`).join("")}</div></div><div class="idea"><h3>${h}</h3>${x && `<p class="x">${x}</p>`}${mid}</div><div class="acts">${act}</div>`
  }
  const rep = () => `<p class="ans">${Q[L[w][0]].r[ans[L[w][0]]]}</p>`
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
      $("#tell .acts").innerHTML = '<button class="pill" data-g="2">' + GO[1] + "</button>"
      to(Q[k].at[+t.a], 1500)
      dims()
    }
  })
  for (const q of ["#shelf", "#dims", "#visit"])
    $(q).addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]")
      // The cards are real links, so a new tab still opens the page. A plain tap opens the lesson.
      if (b?.href && (e.metaKey || e.ctrlKey || e.shiftKey)) return
      if (b) e.preventDefault()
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
            let k = asks(i),
              y = null
            if (!k) return { y: [d.n, "Asked in your full Primary iD."], z: 2 }
            if (Q[k].d === i && ans[k] != null) y = d.y[d.ok.includes(ans[k]) ? 0 : 1]
            else {
              const n = L.find((x) => x[6] === i && ans[x[0]] != null)
              if (n) {
                k = n[0]
                y = [n[1], Q[k].r[ans[k]]]
              }
            }
            return { k, y: y || [d.n, "Not answered yet. Tap to answer."], z: y ? 0 : 1 }
          },
        )
          .sort((a, b) => a.z - b.z)
          .map(
            ({ k, y }) =>
              `<li>${k ? `<button data-k="${k}">` : `<a href="${ID}">`}<img src="/home/t-${k || "breath"}.webp" alt=""><b>${y[0]}</b><span class="t">${y[1]}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>${k ? "</button>" : "</a>"}</li>`,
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
      'If one comes out, we use full mercury protection. <a class="tl" href="/safe-mercury-removal/">How we do it</a>',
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
  // The line from the mouth to a place, in the picture's own 300 by 400.
  const line = (i) => {
    const X = S[i][1] * 300,
      Y = S[i][2] * 400,
      m = [M[0] * 300, M[1] * 400]
    return `M${m} C${m[0] + 26} ${m[1] + (Y - m[1]) * 0.12 - (i ? 0 : 20)},${X + (i ? -14 : -20)} ${m[1] + (Y - m[1]) * 0.6},${X} ${Y}`
  }
  // Phones: one card per place, swiped.
  // [place, how close the picture comes, the point at its center, the one thing to know, how we help]
  const PLACES = [
    [1, 0.94, 0.45, 0.44, "People with gum disease have heart disease more often. It isn’t proven that one causes the other.", "Gum care and a longevity consultation"],
    [0, 1.3, 0.43, 0.2, "Many people clench, and don’t know it until a tooth cracks.", "Acupuncture and craniosacral therapy"],
    [3, 1.3, 0.43, 0.28, "A dry mouth and worn teeth can both point to a rough night.", "A home sleep test, read by a physician"],
    [4, 1.3, 0.45, 0.26, "Jaw pain often comes with headaches and a sore neck.", "A night guard, chiropractic, acupuncture"],
    [5, 0.94, 0.45, 0.62, "Each one can make the other harder to control.", "Gum care, and blood work if you want it"],
    [2, 0.94, 0.45, 0.72, "You swallow your saliva all day, along with the bacteria in it.", "Advice on food, water and acid wear"],
  ]
  $("#places").innerHTML = PLACES.map(([i, k, fx, fy, t, b]) => {
    const [n, x, y, c, h] = S[i]
    return `<li style="--c:${c}"><div class="spot"><div style="--k:${k};--fx:${fx};--fy:${fy}"><img src="/home/body-b.webp" alt="" loading="lazy"><span class="lit on" style="--x:${x * 100}%;--y:${y * 100}%;--w:30%"></span><svg viewBox="0 0 300 400" aria-hidden="true"><path d="${line(i)}"/><path d="${line(i)}"/></svg><i style="--x:${x * 100}%;--y:${y * 100}%"></i></div></div><div><small>${n}</small><h3>${h}</h3><p>${t}</p><p class="by"><b>How we help</b>${b}</p></div></li>`
  }).join("")
  function stop(i) {
    here = i
    const [n, x, y, col, h, t, a, b] = S[i]
    document.querySelectorAll(".stop").forEach((e, j) => e.setAttribute("aria-pressed", j === i))
    $("#info").innerHTML =
      `<p class="dim" style="--c:${col}"><span class="dot"></span>${n}</p><h3>${h}</h3><p class="x">${t}</p><dl class="rows"><div><dt>What we read</dt><dd>${a}</dd></div><div><dt>Who can help here</dt><dd>${who(b)}</dd></div></dl><div class="acts" style="margin-top:22px"><a class="pill" href="${BOOK}">Book your first visit</a><button class="pill o" data-o="${(i + 1) % 6}">Next: ${S[(i + 1) % 6][0].toLowerCase()}</button></div>`
    const d = line(i),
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
      if (innerWidth <= 860) $("#map").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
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
    implant: [
      "I’m missing teeth",
      "I’ve left it too long.",
      "The bone has thinned where the tooth was. There’s still enough here to hold an implant.",
      [
        "Save the teeth worth saving.",
        "Implants, planned from your 3D scan.",
        "The bone around your implants, at every cleaning.",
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
  const MO = ["Tell us", "We look", "We explain", "Your plan"]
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
      sweep($("#film .xr"), 900)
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
        `<h3>Tell us <em>why you’re coming in.</em></h3><p class="x">We read it before you arrive, so you never start from zero.</p><div class="qq"><b>Pick one to follow a sample visit</b><div class="opts">${Object.entries(
          WHY,
        )
          .map(([k, w]) => `<button class="opt" data-w="${k}" aria-pressed="${k === vk}">${w[0]}</button>`)
          .join("")}</div></div>${vk ? nxt("Next: we look") : ""}`,
      () =>
        `<h3>We look closely, <em>and you see it too.</em></h3><p class="x">Tap to see what we use.</p><div class="lk">${LOOK.map((l, i) => `<button data-l="${i}" class="${vn.has(i) ? "on" : ""}" aria-pressed="${i === vs}"><i>✓</i>${l[0]}<span>${l[1]}</span></button>`).join("")}</div>${nxt("Next: we explain")}`,
      () =>
        `<h3>Dr. Gabi shows you <em>what’s going on.</em></h3><p class="x">On the screen beside you, in plain words.</p><dl class="pl two"><div><dt>You might think</dt><dd><q>${y[1]}</q></dd></div><div><dt>What Dr. Gabi sees</dt><dd>${y[2]}</dd></div></dl>${nxt("Next: your plan")}`,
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
        $("#mom").scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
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
    if (step + d < 0 || step + d >= ST.length) return
    $(`#tell .steps [data-g="${step + d}"]`).click()
    slide($("#tell"), d)
  })
  dots($(".rail"))
  dots($("#places"))
  dots($("#visit-steps"))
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
