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
  // Eight topics. [key, name, the line on its card, slider from, slider to, booking page, which part of the Primary iD, its page]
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
  // What an open topic says: one headline, one line, one button. Nothing to answer and no steps.
  // more: the link to its own page. first: these are bigger decisions, so the page comes before booking.
  // b: the place on the body this topic lights up further down the page.
  const Q = {
    white: {
      say: ["Whiter teeth <em>in about an hour.</em>", "Once your teeth are ready, we whiten top and bottom here in the office."],
      more: "More about whitening",
      b: 2,
    },
    straight: {
      say: ["A straighter smile, <em>with clear aligners.</em>", "You see a 3D preview of your finish before you start, with the fee in writing."],
      more: "See how aligners work",
      first: true,
      b: 4,
    },
    gums: {
      say: ["Healthy gums <em>don’t bleed.</em>", "We measure around every tooth, clean where it’s inflamed, then measure again."],
      more: "More about gum care",
      b: 1,
    },
    implant: {
      say: ["New teeth <em>that stay in.</em>", "From one tooth to a full set. Your first visit is a conversation and a 3D scan."],
      more: "See implants and full arch",
      first: true,
      b: -1,
    },
    airway: {
      say: ["We look into <em>why you snore.</em>", "We check your airway first. If you need a sleep test, you take it in your own bed."],
      more: "More about sleep and airway",
      b: 3,
    },
    jaw: {
      say: ["Protect your teeth, <em>relax your jaw.</em>", "A night guard made for your bite, and hands-on care for tight muscles."],
      more: "More about jaw pain",
      b: 4,
    },
    makeover: {
      say: ["See your new smile <em>before you decide.</em>", "We design it on your own face, on screen, and you get the fee in writing."],
      more: "See smile makeovers",
      first: true,
      b: -1,
    },
    longevity: {
      say: ["Your gums and blood work, <em>read together.</em>", "Members get a longevity consultation every year. Lab tests are billed separately."],
      more: "More about longevity",
      b: 1,
    },
  }
  const IX = Object.fromEntries(L.map((x, i) => [x[0], i]))
  let w = -1,
    done = new Set(),
    pic,
    cv,
    P = 0
  $("#shelf").innerHTML = L.map(
    (x, i) =>
      `<a class="ob" href="${x[7]}" data-k="${x[0]}"><span class="pic" style="view-transition-name:o${i}"><img src="/home/c-${x[0]}.webp" alt="" loading="lazy"></span><b>${x[1]}</b><span class="w">${x[2]}</span><span class="ar">See how we help</span></a>`,
  ).join("")
  // Phones: one screen at a time, moved with a finger.
  const phone = () => innerWidth <= 760
  function swipe(el, go) {
    let s = null
    el.addEventListener(
      "touchstart",
      (e) => {
        const t = e.touches[0]
        s = !phone() || e.touches.length > 1 || e.target.closest("input,.tg") ? null : [t.clientX, t.clientY]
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
  function open(k) {
    const go = () => {
        w = IX[k]
        const [, n, , a, b] = L[w]
        $("#learn").classList.add("open")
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
        tell()
        names(w)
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
              // The picture plays the change once and rests on the result. After that it is theirs to move.
              if (!mine.held && !film()) still ? hold(1) : to(1, 2600)
            },
            still ? 0 : 2000,
          )
        })
      }
    morph(go)
    top()
  }
  function tell() {
    const k = L[w][0],
      q = Q[k],
      [h, x] = q.say,
      book = BOOK + L[w][5],
      page = L[w][7]
    done.add(k)
    if (q.b >= 0) mode === 0 ? stop(q.b) : (here = q.b)
    $("#tell").innerHTML = `<h3>${h}</h3><p class="x">${x}</p><div class="acts">${
      q.first
        ? `<a class="pill" href="${page}">${q.more}</a><a class="txt" href="${book}">Book your first visit</a>`
        : `<a class="pill" href="${book}">Book your first visit</a><a class="txt" href="${page}">${q.more}</a>`
    }</div>`
  }
  for (const q of ["#shelf", "#visit"])
    $(q).addEventListener("click", (e) => {
      const b = e.target.closest("[data-k]")
      // The cards are real links, so a new tab still opens the page. A plain tap opens the lesson.
      if (b?.href && (e.metaKey || e.ctrlKey || e.shiftKey)) return
      if (b) e.preventDefault()
      if (b) {
        open(b.dataset.k)
        $(`#names [data-i="${IX[b.dataset.k]}"]`).focus({ preventScroll: true })
      }
    })
  $("#down").addEventListener("click", () =>
    $("#learn").scrollIntoView({ behavior: still ? "auto" : "smooth" }),
  )
  // The row of names stays above an open topic: one tap moves to another.
  let back = () => {},
    names = () => {}
  const shut = () => {
    morph(() => {
      const last = w
      $("#learn").classList.remove("open")
      back(last)
      w = -1
      pic = null
      $("#pic").innerHTML = ""
      $("#shelf").children[last].focus({ preventScroll: true })
    })
    top()
  }
  $("#shut").addEventListener("click", shut)
  $("#learn").addEventListener("keydown", (e) => {
    if (e.key === "Escape" && w >= 0) shut()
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
      if (film() || e.target.closest("#rg")) return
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
          [...done].filter((k) => WHY[k]).pop()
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
    if (!L[w + d]) return
    open(L[w + d][0])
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
      if (w >= 0) return +b.dataset.i !== w && open(L[+b.dataset.i][0])
      mark(+b.dataset.i)
      jump(+b.dataset.i)
    })
    const page = (d) => s.scrollBy({ left: d * (obs[1].offsetLeft - obs[0].offsetLeft), behavior: still ? "auto" : "smooth" })
    $("#prev").addEventListener("click", () => page(-1))
    $("#next").addEventListener("click", () => page(1))
    names = mark
    back = (i) => {
      // The name stays on the topic just closed, even at the end of the row.
      held = Date.now() + 900
      s.scrollLeft = left(obs[Math.max(i, 0)])
      read()
    }
    read()
  }
  if ($(".ppl")) dots($(".ppl"))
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
