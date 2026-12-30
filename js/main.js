(function () {
  const C = window.CONTENT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="slot">$1</span>');   // [prompt] -> shaded slot
  const empty = s => !s || /^\[.*\]$/.test(s);
  const plain = s => s.replace(/[\[\]]/g, "");
  const picture = (src, alt, cls = "") => src
    ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy">`
    : `<div class="frame ${cls}" role="img" aria-label="Picture to be added"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L100 100M100 0L0 100"/></svg></div>`;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Online, leave out anything still in [brackets]. Add ?live to the
     address on your own computer to see what visitors will see. ---- */
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const live = !local || new URLSearchParams(location.search).has("live");
  if (live) {
    const clean = v => typeof v === "string" ? v.replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim()
      : Array.isArray(v) ? v.map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v;
    Object.assign(C, clean(C));
    C.about.body = C.about.body.filter(Boolean);
    C.about.facts = C.about.facts.filter(f => f[1]);
    C.projects.forEach(p => p.awards = (p.awards || []).filter(Boolean));
    C.projects = C.projects.filter(p => p.title && (p.summary || p.problem || p.first || p.failure || p.change || p.result || p.photo));
    C.gallery = C.gallery.filter(g => g.image);
    for (const k of ["teams", "skills", "awards", "reading"]) C[k] = C[k].filter(r => r[0]);
    C.contact.links = C.contact.links.filter(l => l[0] && l[1]);
    const drop = id => { $("#" + id).remove(); $$(`a[href="#${id}"]`).forEach(a => (a.closest("li") || a).remove()); };
    if (!C.projects.length) drop("projects");
    if (!C.gallery.length) drop("more");
    if (!C.contact.email && !C.contact.pdf && !C.contact.links.length) drop("contact");
  }

  /* ---- Fill the page ---- */
  $(".brand").textContent = C.name;
  $(".hero h1").textContent = C.name;
  $(".hero-text").insertAdjacentHTML("afterbegin", `<p class="role">${t(C.role)}</p><p>${t(C.heroLine)}</p>`);
  $("#about .about").innerHTML = `<div>${C.about.lead ? `<p class="lead">${t(C.about.lead)}</p>` : ""}${C.about.body.map(p => `<p>${t(p)}</p>`).join("")}
    <dl>${C.about.facts.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl></div>${C.about.portrait || !live ? picture(C.about.portrait, C.about.portraitAlt, "portrait") : ""}`;

  const STEPS = [["problem", "The problem"], ["first", "First version"], ["failure", "What went wrong"], ["change", "What changed"], ["result", "Result"]];
  if ($("#projects")) $("#projects .list").innerHTML = C.projects.map(p => { const told = STEPS.filter(([k]) => p[k] || (k === "result" && p.photo)); return `
    <article class="project">
      <header><h3 data-letter="${esc(p.title)}"></h3><p>${t(p.summary)}</p>${(p.awards || []).length ? `<ul class="chips" aria-label="Awards">${p.awards.map(a => `<li>${t(a)}</li>`).join("")}</ul>` : ""}</header>
      ${told.length ? `<div class="story">
        <div class="sheet"><div class="drawing">${p.images
          ? `<img class="v1" src="${esc(p.images.v1)}" alt="First version"><img class="v2" src="${esc(p.images.v2)}" alt="Revised version">`
          : `<svg viewBox="0 0 600 600" aria-hidden="true"></svg>`}<p class="note">${t(p.redNote || "")}</p></div>
          <p class="version"><span></span>${p.images ? "" : `<span>${live ? "Illustration" : "Example drawing"}</span>`}</p></div>
        <div class="steps">${told.map(([k, label]) => `<section class="step ${k}"><h4>${label}</h4><p>${t(p[k])}</p>${k === "result"
          ? (p.photo || !live ? picture(p.photo, p.photoAlt, "photo") : "") + (p.tools ? `<p class="tools">${t(p.tools)}</p>` : "") + (p.link ? `<p><a href="${esc(p.link)}">See the full project</a></p>` : "") : ""}</section>`).join("")}</div>
      </div>` : ""}
    </article>`; }).join("");

  const N = C.gallery.length;
  if (N) $(".gallery").innerHTML = C.gallery.map((g, i) => `<figure>${picture(g.image, plain(g.caption))}<figcaption><span>${t(g.caption)}</span><span>${i + 1} / ${N}</span></figcaption></figure>`).join("");
  const rows = (sel, data) => { const e = $(sel); data.length ? e.innerHTML = data.map(r => `<li>${r.map(c => `<span>${t(c)}</span>`).join("")}</li>`).join("") : e.closest(".block").remove(); };
  rows("#teams", C.teams); rows("#skills", C.skills); rows("#awards", C.awards); rows("#reading", C.reading);

  const K = C.contact, safe = u => /^(https?:|mailto:)/i.test(u);
  if ($("#contact")) $("#contact .details").innerHTML = `<p>${t(K.line)}</p>${K.email ? `<p class="email">${empty(K.email) ? t(K.email) : `<a href="mailto:${esc(K.email)}">${esc(K.email)}</a>`}</p>` : ""}
    <ul>${K.pdf ? `<li><a href="${esc(K.pdf)}" download>Download the portfolio (PDF)</a></li>` : ""}${K.links.map(([a, u]) => `<li>${safe(u) ? `<a href="${esc(u)}" rel="me noopener">${esc(plain(a))}</a>` : t(a)}</li>`).join("")}</ul>`;
  if ($(".copyright")) $(".copyright").textContent = `© ${new Date().getFullYear()} ${C.name}`;

  $$("[data-letter]").forEach(h => { if (empty(h.dataset.letter)) h.classList.add("slot-title"); window.Lettering.heading(h, plain(h.dataset.letter)); });
  window.initArm($("#arm"), C.name);

  /* Only while editing on your own computer: how many slots are left. */
  if (!live) {
    const n = $$(".slot, .slot-title").length;
    if (n) document.body.insertAdjacentHTML("beforeend", `<p class="todo">${n} slots to fill in js/content.js. They stay hidden online. Add ?live to the address to check.</p>`);
  }

  /* ---- Reveal lettering ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  $$(".lettered, .drawing").forEach(e => io.observe(e));

  /* ---- Gallery: scrolling flies past the photos ---- */
  const fly = $(".fly");
  if (N > 1 && !still) {
    fly.classList.add("on");
    fly.style.height = `calc(100svh + ${(N - 1) * 62}vh)`;
    const cards = $$(".gallery figure"), bar = $(".fly-bar i");
    let at = -1, raf = 0, last = 0;
    const step = ts => {
      const b = fly.getBoundingClientRect(), near = b.top < innerHeight && b.bottom > 0;
      const to = Math.max(0, Math.min(1, -b.top / (b.height - innerHeight))) * (N - 1);
      const dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
      at = at < 0 || Math.abs(to - at) < .001 ? to : at + (to - at) * (1 - Math.exp(-9 * dt));
      cards.forEach((c, i) => {
        const d = i - at, side = i % 2 ? 1 : -1, spread = (innerWidth < 900 ? 3 : 11) + Math.max(0, d) * 13 + Math.max(0, -d) * 55;
        const o = d < 0 ? 1 + d * 1.9 : Math.min(1, 3.4 - d);
        c.style.transform = `translate(-50%,-50%) translate3d(${side * spread}vw,0,${-d * 760}px) rotateY(${-side * (6 + Math.min(1, Math.abs(d)) * 12)}deg)`;
        c.style.opacity = Math.max(0, o); c.style.visibility = o > .01 ? "visible" : "hidden"; c.style.zIndex = N - i;
      });
      bar.style.transform = `scaleX(${at / (N - 1)})`;
      raf = near && at !== to ? requestAnimationFrame(step) : 0;
    };
    const wakeFly = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
    addEventListener("scroll", wakeFly, { passive: true }); addEventListener("resize", wakeFly);
    wakeFly();
  }

  /* ---- Drifting dust behind the page ---- */
  const dust = $("#dust"), g2 = dust.getContext("2d");
  let W, H, dots = [], dustRaf = 0;
  const paintDust = () => {
    g2.clearRect(0, 0, W, H);
    for (const d of dots) {
      d.x = (d.x + d.vx + W) % W; d.y = (d.y + d.vy + H) % H;
      const y = ((d.y - scrollY * d.z * .12) % H + H) % H; // nearer dots move more as you scroll
      g2.fillStyle = d.c; g2.globalAlpha = .16 + d.z * .4; g2.beginPath(); g2.arc(d.x, y, .7 + d.z * 1.3, 0, 7); g2.fill();
    }
  };
  const sizeDust = () => {
    if (innerWidth === W && Math.abs(innerHeight - H) < 120) return; // ignore phone toolbars
    const q = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    dust.width = W * q; dust.height = H * q; g2.setTransform(q, 0, 0, q, 0, 0);
    dots = Array.from({ length: Math.min(170, W * H / 8000 | 0) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random(), c: ["#ff5342", "#58a6ff"][Math.random() * 28 | 0] || "#fff", vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    paintDust();
  };
  const drift = () => { paintDust(); dustRaf = requestAnimationFrame(drift); };
  sizeDust(); addEventListener("resize", sizeDust);
  if (!still) dustRaf = requestAnimationFrame(drift);

  /* ---- Project drawings: scroll is the motor, the step sets the version ---- */
  const NS = "http://www.w3.org/2000/svg";
  $$(".project").forEach((art, i) => {
    if (!$(".story", art)) return;
    const p = C.projects[i], story = $(".story", art), svg = $(".drawing svg", art), box = $(".drawing", art), note = $(".note", art), ver = $(".version span", art);
    const steps = $$(".step", art), draw = svg && (window.DRAWINGS[p.drawing] || window.DRAWINGS.gripper);
    const now = { m: 0, r: 0, f: 0 }; let paths = [], raf = 0, seen = false, last = 0;
    if (!svg) note.style.cssText = "left:58%;top:12%";

    function goal() {
      const b = story.getBoundingClientRect(), line = innerHeight * (innerWidth < 900 ? .72 : .55);
      let s = 0;
      steps.forEach((e, k) => { if (e.getBoundingClientRect().top < line) s = k; });
      steps.forEach((e, k) => e.classList.toggle("on", k === s));
      return { m: Math.max(0, Math.min(1, -b.top / Math.max(1, b.height - innerHeight))), r: /change|result/.test(steps[s].className) ? 1 : 0, f: steps[s].classList.contains("failure") ? 1 : 0 };
    }
    function paint() {
      box.style.setProperty("--r", now.r); note.style.opacity = now.f;
      ver.textContent = now.r > .5 ? "Version 2" : "Version 1";
      if (!svg) return;
      const { rows, note: at } = draw(now.m, now.r, now.f);
      rows.forEach(([d, c, o = 1], k) => {
        const e = paths[k] || (paths[k] = svg.appendChild(document.createElementNS(NS, "path")));
        if (!e.hasAttribute("class")) { e.setAttribute("class", c); if (c !== "c") e.setAttribute("pathLength", 1); }
        e.setAttribute("d", d); e.style.opacity = o; e.style.visibility = o < .01 ? "hidden" : "";
      });
      note.style.left = Math.min(at[0] / 6, innerWidth < 900 ? 70 : 76) + "%"; note.style.top = at[1] / 6 + "%";
    }
    function frame(ts) {
      const g = goal(), dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
      let moving = false;
      for (const k in now) {
        const d = g[k] - now[k];
        if (Math.abs(d) < .0004 || still) now[k] = g[k]; else { now[k] += d * (1 - Math.exp(-(k === "m" ? 9 : 5) * dt)); moving = true; }
      }
      paint();
      raf = seen && moving ? requestAnimationFrame(frame) : 0;
    }
    const wake = () => { if (seen && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(story);
    addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake);
    paint();
  });
})();
