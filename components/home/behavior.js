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
  const BOOK = "/book/"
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
  const Q = {
    white: {
      say: ["Whiter teeth <em>in about an hour.</em>", "Once your teeth are ready, we whiten top and bottom here in the office."],
      more: "More about whitening",
    },
    straight: {
      say: ["A straighter smile, <em>with clear aligners.</em>", "You see a 3D preview of your finish before you start, with the fee in writing."],
      more: "See how aligners work",
      first: true,
    },
    gums: {
      say: ["Healthy gums <em>don’t bleed.</em>", "We measure around every tooth, clean where it’s inflamed, then measure again."],
      more: "More about gum care",
    },
    implant: {
      say: ["New teeth <em>that stay in.</em>", "From one tooth to a full set. Your first visit is a conversation and a 3D scan."],
      more: "See implants and full arch",
      first: true,
    },
    airway: {
      say: ["We look into <em>why you snore.</em>", "We check your airway first. If you need a sleep test, you take it in your own bed."],
      more: "More about sleep and airway",
    },
    jaw: {
      say: ["Protect your teeth, <em>relax your jaw.</em>", "A night guard made for your bite, and hands-on care for tight muscles."],
      more: "More about jaw pain",
    },
    makeover: {
      say: ["See your new smile <em>before you decide.</em>", "We design it on your own face, on screen, and you get the fee in writing."],
      more: "See smile makeovers",
      first: true,
    },
    longevity: {
      say: ["Your gums and blood work, <em>read together.</em>", "Members get a longevity consultation every year. Lab tests are billed separately."],
      more: "More about longevity",
    },
  }
  const IX = Object.fromEntries(L.map((x, i) => [x[0], i]))
  let w = -1,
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
  // Your mouth and the rest of you: a line runs from the mouth to each place and warms it. Nothing to tap.
  {
    const M = [0.325, 0.262],
      S = [
        ["Jaw and neck", 0.53, 0.275, "#24A7E0"],
        ["Heart", 0.445, 0.59, "#D97757"],
        ["Blood sugar", 0.47, 0.735, "#E8985E"],
      ]
    const pc = (n) => n * 100 + "%"
    $("#stops").innerHTML = S.map(
      ([n, x, y, c]) => `<span class="stop" style="--x:${pc(x)};--y:${pc(y)};--c:${c}"><b>${n}</b></span>`,
    ).join("")
    $("#lits").innerHTML = S.slice(1)
      .map(([, x, y]) => `<span class="lit" style="--x:${pc(x)};--y:${pc(y)};--w:26%"></span>`)
      .join("")
    // The line from the mouth to a place, in the picture's own 300 by 400.
    $("#thread").innerHTML = S.map(([, x, y, c]) => {
      const X = x * 300,
        Y = y * 400,
        m = [M[0] * 300, M[1] * 400],
        d = `M${m} C${m[0] + 26} ${m[1] + (Y - m[1]) * 0.12},${X - 14} ${m[1] + (Y - m[1]) * 0.6},${X} ${Y}`
      return `<path d="${d}" pathLength="1"/><path d="${d}" pathLength="1" style="--c:${c}"/>`
    }).join("")
  }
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
        sweep($("#bod .xr"), 300)
        $(".fig").classList.add("on")
        document.querySelectorAll(".lit").forEach((e) => e.classList.add("on"))
      }
    },
    { threshold: 0.35 },
  ).observe($(".fig"))
}
