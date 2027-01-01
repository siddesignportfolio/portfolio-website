(function () {
  const C = window.CONTENT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="slot">$1</span>');   // [prompt] -> shaded slot
  const empty = s => !s || /^\[.*\]$/.test(s);
  const plain = s => s.replace(/[\[\]]/g, "");
  const slug = s => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const web = u => /^https?:/i.test(u || "");
  /* A card is pressable all over when it has somewhere to go. */
  const label = (name, u) => web(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t(name)}</a>` : /^#/.test(u || "") ? `<a href="${esc(u)}">${t(name)}</a>` : t(name);
  const picture = (src, alt, cls = "") => src
    ? `<img class="${cls}" src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy">`
    : `<div class="frame ${cls}" role="img" aria-label="Picture to be added"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L100 100M100 0L0 100"/></svg></div>`;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => v * v * (3 - 2 * v);

  /* ---- Online, leave out anything still in [brackets]. Add ?live to the
     address on your own computer to see what visitors will see. ---- */
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const live = !local || new URLSearchParams(location.search).has("live");
  const drop = id => { $("#" + id).remove(); $$(`a[href="#${id}"]`).forEach(a => (a.closest("li") || a).remove()); };
  if (live) {
    const clean = v => typeof v === "string" ? v.replace(/\[[^\]]*\]/g, "").replace(/\s+/g, " ").trim()
      : Array.isArray(v) ? v.map(clean) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v;
    Object.assign(C, clean(C));
    C.about.body = C.about.body.filter(Boolean);
    C.about.cards = C.about.cards.filter(c => c[0]);
    for (const k of ["projects", "minis"]) {
      C[k].forEach(p => p.awards = p.awards.filter(Boolean));
      C[k] = C[k].filter(p => p.title && (p.summary || p.text || p.result || p.cad || p.frames.length));
    }
    C.gallery = C.gallery.filter(g => g.image);
    C.skills = C.skills.filter(s => s[1]);
    C.open.items = C.open.items.filter(o => o[1]);
    C.contact.links = C.contact.links.filter(l => l[0] && l[1]);
    if (!C.projects.length) drop("journey");
    if (!C.contact.email && !C.contact.pdf && !C.contact.links.length) drop("contact");
  }
  if (!C.open.items.length) { drop("open-source"); $(".fly-foot .pill")?.remove(); }
  if (!C.gallery.length) { drop("gallery"); $(".end")?.remove(); }

  /* ---- Fill the page ---- */
  $(".brand").innerHTML = `<svg viewBox="265 309 550 462" aria-hidden="true"><path fill="currentColor" d="M413 309H750V439H413a18 18 0 0 0 0 36H668a148 148 0 0 1 0 296H330V641H668a18 18 0 0 0 0-36H413a148 148 0 0 1 0-296Z"/></svg><span>${esc(C.name)}</span>`;
  $(".brand").setAttribute("aria-label", C.name);
  $(".hero h1").textContent = C.name;
  $(".hero-text").insertAdjacentHTML("afterbegin", `<p class="role">${t(C.role)}</p><p>${t(C.heroLine)}</p>`);
  $(".about").innerHTML = (C.about.portrait || !live ? picture(C.about.portrait, C.about.portraitAlt, "portrait") : "") +
    `<div><h2 data-letter="About me"></h2>${C.about.body.map(p => `<p>${t(p)}</p>`).join("")}
    <ul class="cards">${C.about.cards.map(([a, b, u]) => `<li><strong>${label(a, u)}</strong>${b ? `<span>${t(b)}</span>` : ""}</li>`).join("")}</ul></div>`;

  const STEPS = [["problem", "The problem"], ["first", "First version"], ["failure", "What went wrong"], ["change", "What changed"], ["result", "Result"]];
  const n = C.projects.length;
  if ($("#journey")) {
    $(".intro p").textContent = `Scroll to see ${["", "my best project", "two of my projects", "three of my best projects", "four of my best projects", "five of my best projects", "six of my best projects"][n] || n + " of my best projects"}.`;
    const project = (p, i, mini) => {
      const told = STEPS.filter(([k]) => p[k]);
      return `<article class="${mini ? "mini" : "build"}" id="${slug(p.title)}">${mini ? "" : `<p class="num${p.year ? " year" : ""}">${p.year ? t(p.year) : `0${i + 1}`}</p>`}<h3 data-letter="${esc(p.title)}"></h3>${p.summary ? `<p class="sub">${t(p.summary)}</p>` : ""}
        <div class="turn">${p.frames.length ? `<img src="${esc(p.frames[0])}" alt="${esc(plain(p.title))}, shown turning">` : ""}${p.cad || !p.frames.length ? `<canvas tabindex="0" role="img" aria-label="${esc(plain(p.title))}, a 3D drawing. Use the arrow keys to turn it."></canvas>` : ""}</div>
        <p class="ill">${p.cad || p.frames.length ? t(p.caption || "") : "Illustration, not the actual build."}${p.cad || !p.frames.length ? `<span class="drag"> Drag to turn it.</span>` : ""}</p>
        ${p.text ? `<p class="words">${t(p.text)}</p>` : ""}
        ${p.awards.length ? `<ul class="chips" aria-label="Awards">${p.awards.map(a => `<li>${t(a)}</li>`).join("")}</ul>` : ""}
        ${(p.events || []).length ? `<ul class="events" aria-label="Events">${p.events.map(e => `<li>${e.map(c => `<span>${t(c)}</span>`).join("")}</li>`).join("")}</ul>` : ""}
        ${(p.collaborators || []).length ? `<div class="with"><h4>Additional collaborators</h4><ul class="chips">${p.collaborators.map(([who, u]) => web(u) ? `<li class="go"><a class="pill" href="${esc(u)}" target="_blank" rel="noopener">${t(who)}</a></li>` : `<li>${t(who)}</li>`).join("")}</ul></div>` : ""}
        ${(p.explain || []).length ? `<details><summary class="pill">Read how it works</summary><div class="steps">${p.explain.map(([h, x]) => `<section><h4>${t(h)}</h4><p>${t(x)}</p></section>`).join("")}</div></details>` : ""}
        ${told.length ? `<details><summary class="pill">Read the build story</summary><div class="steps">${told.map(([k, l]) => `<section class="${k}"><h4>${l}</h4><p>${t(p[k])}</p></section>`).join("")}${p.photo ? picture(p.photo, p.photoAlt, "photo") : ""}</div></details>` : ""}
      </article>`;
    };
    $("#journey .list").innerHTML = C.projects.map((p, i) => project(p, i)).join("");
    if (C.minis.length) $("#journey .list").insertAdjacentHTML("afterend", `<div class="minis" id="mini-projects"><h2 data-letter="Mini projects"></h2><div class="pair">${C.minis.map((p, i) => project(p, i, true)).join("")}</div></div>`);
  }
  const N = C.gallery.length;
  if (N) {
    $(".gallery").innerHTML = C.gallery.map((g, i) => `<figure>${g.image ? `<button class="zoom" data-i="${i}" aria-label="Enlarge: ${esc(plain(g.caption))}">${picture(g.image, "")}</button>` : picture("")}<figcaption><span>${t(g.caption)}</span><span>${i + 1} / ${N}</span></figcaption></figure>`).join("");
    $(".more").innerHTML = C.moreImages.map(s => picture(s, "")).join("");
  }
  if ($("#open-source")) {
    $(".lead").innerHTML = t(C.open.intro);
    $(".share").innerHTML = C.open.items.map(([a, b, c, d, u]) => `<li><em>${t(a)}</em><strong>${label(b, u)}</strong><span>${t(c)}</span>${d ? `<small>${t(d)}</small>` : ""}</li>`).join("");
  }
  $(".tools").innerHTML = C.skills.map(([a, b, c, u]) => `<li><em>${t(a)}</em><strong>${label(b, u)}</strong>${c ? `<span>${t(c)}</span>` : ""}</li>`).join("");
  const todo = a => `<button class="slot add" data-add="${esc(plain(a))}">${esc(plain(a))}</button>`;
  /* Links with one of these names show as a logo; any other name shows as text. */
  const LOGOS = {
    github: '<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
    linkedin: '<path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    instagram: '<g fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1.1" y="1.1" width="21.8" height="21.8" rx="6"/><circle cx="12" cy="12" r="5.1"/></g><circle cx="18.4" cy="5.6" r="1.45" fill="currentColor"/>'
  };
  const social = (a, u) => {
    const name = esc(plain(a)), logo = LOGOS[plain(a).toLowerCase()];
    if (Array.isArray(u)) return `<details class="menu"><summary class="pill ${logo ? "logo" : ""}" aria-label="${name} accounts" title="${name}">${logo ? `<svg viewBox="0 0 24 24" aria-hidden="true">${logo}</svg>` : name}</summary>
      <ul>${u.filter(x => safe(x[2])).map(([who, note, to]) => `<li><a href="${esc(to)}" target="_blank" rel="me noopener"><strong>${esc(who)}</strong><span>${esc(note)}</span></a></li>`).join("")}</ul></details>`;
    return logo ? `<a class="pill logo" href="${esc(u)}" target="_blank" rel="me noopener" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${logo}</svg></a>`
      : `<a class="pill" href="${esc(u)}" rel="me noopener">${name}</a>`;
  };
  const K = C.contact, safe = u => /^(https?:|mailto:)/i.test(u);
  if ($("#contact")) $("#contact .details").innerHTML = (K.email ? `<p class="email">${empty(K.email) ? todo(K.email) : `<a href="mailto:${esc(K.email)}">${esc(K.email)}</a>`}</p>` : '<p class="email"></p>') +
    `<div class="links">${K.pdf ? `<a class="pill" href="${esc(K.pdf)}" download>Download the portfolio (PDF)</a>` : ""}${K.links.map(([a, u]) => Array.isArray(u) || safe(u) ? social(a, u) : todo(a)).join("")}</div>`;
  $(".copyright").textContent = `© ${new Date().getFullYear()} ${C.name}`;
  $(".made").textContent = C.about.cards.map(c => c[0]).filter(c => /^F[TR]C \d/.test(c)).join(", ");
  $(".sponsors").innerHTML = C.sponsors.map(([a, u]) => u ? `<img src="${esc(u)}" alt="${esc(a)}">` : `<span>${esc(a)}</span>`).join("");

  $$("[data-letter]").forEach(h => { if (empty(h.dataset.letter)) h.classList.add("slot-title"); window.Lettering.heading(h, plain(h.dataset.letter)); });
  window.initArm($("#arm"), C.name);
  if (!live) {
    const k = $$(".slot, .slot-title").length;
    if (k) document.body.insertAdjacentHTML("beforeend", `<p class="todo">${k} slots to fill in js/content.js. They stay hidden online. Add ?live to the address to check.</p>`);
  }

  /* Menus close on a press elsewhere, on Escape, and once an account is chosen. */
  const shut = () => $$(".menu[open]").forEach(m => { m.open = false; });
  document.addEventListener("click", e => { if (!e.target.closest(".menu") || e.target.closest(".menu a")) shut(); });
  document.addEventListener("keydown", e => { const m = e.key === "Escape" && $(".menu[open]"); if (m) { shut(); $("summary", m).focus(); } });

  $$(".add").forEach(b => b.addEventListener("click", () => { $(".todo").textContent = `To make this button work, add your ${b.dataset.add} in the contact part of js/content.js.`; }));
  $$('.cards a[href^="#"]').forEach(a => { if (!document.getElementById(a.hash.slice(1))) a.replaceWith(...a.childNodes); });

  /* ---- Press a gallery photo to see it large ---- */
  const box = $("#photo"), shots = C.gallery.map((g, i) => i).filter(i => C.gallery[i].image);
  let open = 0;
  const show = i => { open = (i + shots.length) % shots.length; const g = C.gallery[shots[open]]; $("img", box).src = g.image; $("img", box).alt = plain(g.caption); $("p", box).textContent = plain(g.caption); };
  $$(".zoom").forEach(b => b.addEventListener("click", () => { show(shots.indexOf(+b.dataset.i)); box.showModal(); }));
  $(".prev", box).addEventListener("click", () => show(open - 1));
  $(".next", box).addEventListener("click", () => show(open + 1));
  box.addEventListener("click", e => { if (e.target === box || e.target.closest(".close")) box.close(); });
  box.addEventListener("keydown", e => { if (e.key === "ArrowLeft") show(open - 1); if (e.key === "ArrowRight") show(open + 1); });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  $$(".lettered").forEach(e => io.observe(e));

  /* ---- Journey: the page fades from black to white, one shade per project; the mini projects share the white ---- */
  const shade = $("#shade"), builds = $$(".build, .minis"), end1 = builds.length - 1, stops = [[7, 8, 10], [58, 59, 65], [236, 236, 234]], black = [7, 7, 8];
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const tone = i => { const p = i && i === end1 ? 2 : i / Math.max(1, end1 - 1), // only the last stop is on white, so text stays readable
     k = Math.min(1, Math.floor(p)); return mix(stops[k], stops[k + 1], p - k); };
  let paper = black, day = false;
  function setShade() {
    if (!builds.length) return;
    const h = innerHeight, keys = [], mid = h * .5;
    builds.forEach((b, i) => { const r = b.getBoundingClientRect(); keys.push([r.top + h * .12, tone(i)], [r.bottom - h * .1, tone(i)]); });
    const first = keys[0][0], end = keys[keys.length - 1][0];
    keys.push([end + h * .4, black]);
    let c = keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) if (mid >= keys[i][0]) c = mix(keys[i][1], keys[i + 1][1], ease(clamp((mid - keys[i][0]) / Math.max(1, keys[i + 1][0] - keys[i][0]))));
    paper = c;
    shade.style.opacity = clamp((mid - first) / (h * .4) + 1) * clamp((end + h * .9 - mid) / (h * .4));
    shade.style.background = `rgb(${c.map(Math.round)})`;
    const d = c[0] > 135;
    if (d !== day) { day = d; root.classList.toggle("day", d); }
  }

  /* ---- Builds keep still until someone turns them ---- */
  const hex = v => [1, 3, 5].map(i => parseInt(getComputedStyle(root).getPropertyValue(v).trim().slice(i, i + 2), 16) / 255);
  const themed = {}; // one line colour for the whole drawing: white on black pages, black on the white one
  const inks = () => themed[day] || (themed[day] = { ink: hex("--ink"), red: hex("--ink"), blue: hex("--ink") });
  const items = [...C.projects, ...C.minis];
  const turners = $$(".build, .mini").map((b, i) => {
    const p = items[i], box = $(".turn", b), img = $("img", box), cv = $("canvas", box);
    let draw = null, solid = false, yaw = 0, pitch = 0, spin = 0, held = null, moved = 0;
    const drop = () => { cv.remove(); $(".drag", b)?.remove(); }, near = (f, el) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); f(); } }, { rootMargin: "200% 0px" }).observe(el);
    if (cv && p.cad) near(() => { // the real CAD loads only as the build comes near
      draw = window.lineModel(cv, "", p.cad, ok => { solid = ok; if (ok) box.classList.add("solid"); else { draw = null; drop(); } wake(); });
      if (!draw) drop();
    }, box);
    else if (cv) { draw = window.lineModel(cv, p.model, "", () => wake()); solid = !!draw; if (!draw) { box.remove(); $(".ill", b)?.remove(); return null; } }
    if (cv) { // drag, or use the arrow keys, to turn it by hand
      const tilt = v => { pitch = clamp(pitch + v, -1.5, 1.15); };
      cv.addEventListener("pointerdown", e => { if (e.button) return; held = [e.clientX, e.clientY]; spin = 0; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener("pointermove", e => {
        if (!held) return;
        const dx = (e.clientX - held[0]) * .009; yaw += dx; spin = clamp(dx * 30, -2.5, 2.5); moved = e.timeStamp;
        if (e.pointerType !== "touch") tilt((e.clientY - held[1]) * .007);
        held = [e.clientX, e.clientY]; wake();
      });
      for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, e => { held = null; if (e.timeStamp - moved > 90) spin = 0; wake(); });
      cv.addEventListener("dblclick", () => { yaw = pitch = spin = 0; wake(); });
      cv.addEventListener("keydown", e => {
        const k = { ArrowLeft: [-.16, 0], ArrowRight: [.16, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key];
        if (k) { e.preventDefault(); yaw += k[0]; tilt(k[1]); wake(); }
      });
    }
    const cache = []; // load the turning views only as the build comes near
    if (img && !p.cad) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); p.frames.forEach(s => { const m = new Image(); m.src = s; cache.push(m); }); } }, { rootMargin: "200% 0px" }).observe(box);
    let shown = -1;
    return dt => {
      const r = box.getBoundingClientRect();
      const far = innerHeight * 3.5;
      if (draw) r.bottom < -far || r.top > innerHeight + far ? draw.rest() : draw.wake();
      if (r.bottom < -80 || r.top > innerHeight + 80) return false;
      if (!held && spin) { yaw += spin * dt; spin *= Math.exp(-4 * dt); if (Math.abs(spin) < .02) spin = 0; }
      if (img && !solid) { const k = Math.floor(.5 * p.frames.length); if (k !== shown) img.src = p.frames[shown = k]; }
      else if (solid) draw(.5, { ...inks(), fill: paper.map(v => v / 255 * (day ? .95 : .62)) }, yaw, pitch);
      return spin !== 0;
    };
  }).filter(Boolean);

  /* ---- Gallery: scrolling flies past the photos ---- */
  const fly = $(".fly"), cards = $$(".gallery figure"), bar = $(".fly-bar i"), title = $(".fly-title");
  let at = -1;
  const flying = N > 1 && !still;
  if (flying) { fly.classList.add("on"); fly.style.height = `calc(100svh + ${(N - .1) * 78}vh)`; }
  function stepFly(dt) {
    if (!flying) return false;
    const b = fly.getBoundingClientRect();
    if (b.top > innerHeight || b.bottom < 0) { at = -1; return false; }
    const to = clamp(-b.top / (b.height - innerHeight)) * (N - .1) - .6;
    at = at === -1 || Math.abs(to - at) < .001 ? to : at + (to - at) * (1 - Math.exp(-9 * dt));
    cards.forEach((c, i) => {
      // in from alternate sides, full size in the middle, a short hold, then past the viewer
      const d = i - at, side = i % 2 ? 1 : -1, off = ease(clamp(d)) + Math.max(0, d - 1) * .5, gone = clamp((-d - .3) / .3);
      const o = d < 0 ? 1 - gone : Math.min(1, 3.4 - d);
      c.style.transform = `translate(-50%,-50%) translate3d(${side * off * (innerWidth < 900 ? 34 : 46)}vw,0,${d > 0 ? -d * 1400 : ease(gone) * 160}px) rotateY(${-side * Math.min(1, off) * 16}deg)`;
      c.style.opacity = Math.max(0, o); c.style.visibility = o > .01 ? "visible" : "hidden"; c.style.zIndex = N - i;
      c.style.pointerEvents = d < -.3 ? "none" : "auto"; // a photo flying past must not catch presses
    });
    title.style.opacity = clamp((-at - .38) / .17); // gone before the first photo arrives
    bar.style.transform = `scaleX(${clamp((at + .6) / (N - .1))})`;
    return at !== to;
  }

  let raf = 0, last = 0;
  const frame = ts => {
    const dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
    setShade();
    let busy = stepFly(dt);
    for (const f of turners) busy = f(dt) || busy;
    raf = busy ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake);
  $$("details").forEach(d => d.addEventListener("toggle", wake));
  wake();

  /* ---- Drifting dust, which gathers into the logo after the hero ---- */
  const dust = $("#dust"), g2 = dust.getContext("2d"), form = $("#form"), GATHER = 1100;
  const marks = [], wide = 11.9; // points inside the logo, scaled to 10 units tall
  {
    const logo = new Path2D($(".brand path").getAttribute("d")), pen = document.createElement("canvas").getContext("2d");
    for (let y = 309; y <= 771; y += 9) for (let x = 265; x <= 816; x += 9) if (pen.isPointInPath(logo, x, y)) marks.push([(x - 265) * 10 / 462, (y - 309) * 10 / 462]);
  }
  let W, H, dots = [], few = 0;
  const paintDust = () => {
    g2.clearRect(0, 0, W, H);
    if (+shade.style.opacity === 1) return;
    let g = 0;
    if (!still) { const r = form.getBoundingClientRect(), p = (H - r.top) / (H + r.height); g = ease(clamp((p - .3) / .22)) * (1 - ease(clamp((p - .66) / .2))); }
    const S = Math.min(H * .04, W * .055), ox = W / 2 - wide * S / 2, oy = H / 2 - 5 * S;
    dots.forEach((d, i) => {
      if (i >= few && g < .01) return;
      d.x = (d.x + d.vx + W) % W; d.y = (d.y + d.vy + H) % H;
      let x = d.x, y = ((d.y - scrollY * d.z * .12) % H + H) % H; // nearer dots move more as you scroll
      if (g) { x += (ox + d.m[0] * S - x) * g; y += (oy + d.m[1] * S - y) * g; }
      g2.fillStyle = d.c; g2.globalAlpha = (.16 + d.z * .4) * (i < few ? 1 : g) + g * .4;
      g2.beginPath(); g2.arc(x, y, .7 + d.z * 1.3, 0, 7); g2.fill();
    });
  };
  const sizeDust = () => {
    if (innerWidth === W && Math.abs(innerHeight - H) < 120) return; // ignore phone toolbars
    const q = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    dust.width = W * q; dust.height = H * q; g2.setTransform(q, 0, 0, q, 0, 0);
    few = Math.min(170, W * H / 8000 | 0);
    dots = Array.from({ length: GATHER }, () => {
      const m = marks[Math.random() * marks.length | 0] || [0, 0], j = () => (Math.random() - .5) * .22;
      return { x: Math.random() * W, y: Math.random() * H, z: Math.random(), m: [m[0] + j(), m[1] + j()], c: ["#ff5342", "#58a6ff"][Math.random() * 28 | 0] || "#fff", vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 };
    });
    paintDust();
  };
  const drift = () => { paintDust(); requestAnimationFrame(drift); };
  sizeDust(); addEventListener("resize", sizeDust);
  if (!still) requestAnimationFrame(drift);
})();
