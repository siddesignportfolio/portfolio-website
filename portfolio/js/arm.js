/* A two-link arm writes the name. The joint angles come from real inverse
   kinematics, so the arm only goes where its links can reach. */
window.initArm = function (svg, name) {
  const NS = "http://www.w3.org/2000/svg", { G, GAP, can, width } = window.Lettering;
  const VW = 1240, BASE = [770, 684], L = 492, REST = [706, 420];
  const el = (tag, cls, parent) => {
    const e = document.createElementNS(NS, tag);
    if (cls) e.setAttribute("class", cls);
    return (parent || svg).appendChild(e);
  };
  const nameG = el("g", "name"), scribble = el("g", "scribble"), armG = el("g", "arm");

  // Lay the name out: one word per line, all at the same scale.
  const words = name.toUpperCase().split(/\s+/).filter(can);
  const S = Math.min(16.6, 1144 / Math.max(...words.map(width)));
  const strokes = [];
  words.forEach((w, row) => {
    let x = 46;
    const y = 44 + row * S * 13.4;
    for (const c of w) {
      for (const d of G[c][1].match(/M[^M]+/g)) {
        const p = el("path", "", nameG);
        p.setAttribute("d", d);
        p.setAttribute("transform", `translate(${x} ${y}) scale(${S})`);
        const len = p.getTotalLength();
        p.style.strokeDasharray = len + " " + (len + 1);
        const x0 = x;
        strokes.push({ p, len, at: s => { const q = p.getPointAtLength(s); return [x0 + q.x * S, y + q.y * S]; } });
      }
      x += (G[c][0] + GAP) * S;
    }
  });
  const reveal = (s, l) => {
    s.p.style.strokeDashoffset = s.len - l;
    s.p.style.visibility = l > 0 ? "visible" : "hidden";
  };

  // Arm parts
  const plate = el("path", "solid", armG);
  plate.setAttribute("d", `M${BASE[0] - 74} 718V704A12 12 0 0 1 ${BASE[0] - 62} 692H${BASE[0] + 62}A12 12 0 0 1 ${BASE[0] + 74} 704V718`);
  const link = r1 => {
    const g = el("g", "", armG), o = el("path", "solid", g), i = el("path", "thin", g);
    const r2 = r1 * .62, k = (r1 - r2) / L, c = Math.sqrt(1 - k * k);
    o.setAttribute("d", `M${r1 * k} ${-r1 * c}L${L + r2 * k} ${-r2 * c}A${r2} ${r2} 0 0 1 ${L + r2 * k} ${r2 * c}L${r1 * k} ${r1 * c}A${r1} ${r1} 0 1 1 ${r1 * k} ${-r1 * c}Z`);
    let d = ""; // lightening pockets, tapering with the link
    for (let n = 0; n < 4; n++) {
      const a = 62 + n * 98, b = a + 74, h = q => (r1 - k * q) * .5;
      d += `M${a} ${-h(a)}L${b} ${-h(b)}V${h(b)}L${a} ${h(a)}Z`;
    }
    i.setAttribute("d", d);
    return g;
  };
  const l1 = link(34), l2 = link(25);
  const joint = (r, c) => { const g = el("g", "", armG); el("circle", "solid", g).setAttribute("r", r); el("circle", c, g).setAttribute("r", r * .42); return g; };
  const jB = joint(27, "j1"), jE = joint(19, "j2"), pen = el("g", "", armG);
  el("circle", "solid", pen).setAttribute("r", 12);
  const nib = el("circle", "nib", pen);
  const t1 = el("text", "angle", armG), t2 = el("text", "angle", armG);

  let tip = REST.slice(), down = false;
  function pose() {
    let dx = tip[0] - BASE[0], dy = tip[1] - BASE[1], d = Math.hypot(dx, dy);
    const c = Math.max(120, Math.min(2 * L - 1, d || 1));
    if (c !== d) { dx *= c / (d || 1); dy *= c / (d || 1); d = c; tip = [BASE[0] + dx, BASE[1] + dy]; }
    const a = Math.atan2(dy, dx) + Math.acos(d / (2 * L)); // elbow always to the right
    const e = [BASE[0] + L * Math.cos(a), BASE[1] + L * Math.sin(a)];
    const b = Math.atan2(tip[1] - e[1], tip[0] - e[0]), deg = r => r * 180 / Math.PI;
    l1.setAttribute("transform", `translate(${BASE}) rotate(${deg(a)})`);
    l2.setAttribute("transform", `translate(${e}) rotate(${deg(b)})`);
    jB.setAttribute("transform", `translate(${BASE})`);
    jE.setAttribute("transform", `translate(${e})`);
    pen.setAttribute("transform", `translate(${tip})`);
    nib.setAttribute("r", down ? 6 : 3);
    t1.setAttribute("x", BASE[0] + 92); t1.setAttribute("y", 712);
    t1.textContent = Math.round(((-deg(a)) % 360 + 360) % 360) + "°";
    t2.setAttribute("x", Math.min(e[0] + 30, VW - 40)); t2.setAttribute("y", e[1] - 28);
    t2.textContent = Math.round(Math.abs(((deg(b - a) + 540) % 360) - 180)) + "°";
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let i = 0, l = 0, done = false, seen = true, last = 0, raf = 0, aim = null, line = null, pts = [], parked = false;
  const finish = () => { strokes.forEach(s => reveal(s, s.len)); done = true; down = false; };
  strokes.forEach(s => reveal(s, 0));

  const toward = (to, step) => {
    const x = to[0] - tip[0], y = to[1] - tip[1], d = Math.hypot(x, y);
    if (d <= step) { tip = to.slice(); return true; }
    tip = [tip[0] + x / d * step, tip[1] + y / d * step];
    return false;
  };
  function frame(now) {
    const dt = Math.min(.04, (now - last) / 1000 || 0);
    last = now;
    if (!done) {
      const s = strokes[i];
      if (!s) finish();
      else if (!down) down = toward(s.at(0), 3400 * dt);
      else {
        l += 1750 / S * dt;
        tip = s.at(Math.min(l, s.len));
        reveal(s, Math.min(l, s.len));
        if (l >= s.len) { i++; l = 0; down = false; }
      }
    } else {
      const to = line ? aim : REST;
      const f = 1 - Math.exp(-(line ? 26 : 7) * dt);
      tip = [tip[0] + (to[0] - tip[0]) * f, tip[1] + (to[1] - tip[1]) * f];
      down = !!line;
      if (!line && Math.hypot(tip[0] - REST[0], tip[1] - REST[1]) < .3) { tip = REST.slice(); parked = true; }
    }
    pose();
    if (line) { pts.push(tip.map(v => v.toFixed(1)).join(" ")); line.setAttribute("d", "M" + pts.join("L")); }
    raf = seen && !parked ? requestAnimationFrame(frame) : 0;
  }
  const go = () => { if (!raf && !parked) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  if (still) { finish(); pose(); return; }
  pose();
  new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (!seen && !done) finish();
    if (!seen && done) { tip = REST.slice(); line = null; down = false; parked = true; pose(); }
    if (seen) go();
  }).observe(svg);

  // The arm sits still once the name is written. With a mouse, hold the button to draw.
  const hero = svg.closest(".hero");
  const local = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
  hero.addEventListener("pointermove", e => { if (line) aim = local(e); });
  hero.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button || !done || e.target.closest("a")) return;
    e.preventDefault();
    aim = local(e); pts = []; line = el("path", "", scribble); parked = false; go();
  });
  addEventListener("pointerup", () => {
    if (!line) return;
    const old = line; line = null;
    setTimeout(() => old.classList.add("fade"), 1800);
    setTimeout(() => old.remove(), 3200);
  });
};
