/* Example mechanisms. Each is a function of
     m  motion, driven by scroll
     r  revision, 0 = first version, 1 = revised
     f  failure, 0..1
   and returns [pathData, class, opacity] rows plus where the red note sits. */
(function () {
  const { PI, sin, cos, atan2, hypot, acos } = Math, mix = (a, b, t) => a + (b - a) * t;
  const n = v => +v.toFixed(2);
  const poly = (p, open) => "M" + p.map(q => n(q[0]) + " " + n(q[1])).join("L") + (open ? "" : "Z");
  const circ = (x, y, r) => `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
  const cap = (a, b, r1, r2 = r1) => {
    const d = hypot(b[0] - a[0], b[1] - a[1]) || 1, t = atan2(b[1] - a[1], b[0] - a[0]), g = acos((r1 - r2) / d);
    const at = (c, r, q) => n(c[0] + r * cos(q)) + " " + n(c[1] + r * sin(q));
    return `M${at(a, r1, t + g)}A${r1} ${r1} 0 1 1 ${at(a, r1, t - g)}L${at(b, r2, t - g)}A${r2} ${r2} 0 0 1 ${at(b, r2, t + g)}Z`;
  };
  const arrow = (a, b, s = 13) => {
    const t = atan2(b[1] - a[1], b[0] - a[0]), h = q => [b[0] - s * cos(t + q), b[1] - s * sin(t + q)];
    return poly([a, b], 1) + poly([h(.45), b, h(-.45)], 1);
  };

  function gripper(m, r, f) {
    const cx = 300, oy = 196 - 46 * f * (1 - r), R = 70, W = 14, LEN = 130;
    const open = (1 - f) * (.5 - .5 * cos(m * PI * 4));
    const end = p => [50 + LEN * sin(p), 400 - LEN * cos(p)];
    const dist = p => { // object centre to the jaw's inner face
      const q = (1 - r) * p, e = end(p);
      return e[0] * cos(q) + (e[1] - oy) * sin(q) - W;
    };
    let lo = 0, hi = 1; // solve for the angle where the jaw just touches
    for (let i = 0; i < 24; i++) { const c = (lo + hi) / 2; dist(c) < R ? lo = c : hi = c; }
    const p = lo + open * .42, q = (1 - r) * p, e = end(p), rows = [];
    rows.push([`M250 420H350V470A14 14 0 0 1 336 484H264A14 14 0 0 1 250 470Z`, "f"], ["M272 484H328V566H272ZM272 510H328M272 536H328", "f"],
      [circ(cx, oy, R), "f"], [circ(cx, oy, R - 16), "t"], [`M300 96V590`, "c"]);
    for (const s of [-1, 1]) {
      const at = (u, v) => [cx + s * (e[0] + u * cos(q) + v * sin(q)), e[1] + u * sin(q) - v * cos(q)];
      const A = [cx + s * 50, 400], E = [cx + s * e[0], e[1]], off = [s * 44, 12];
      rows.push([cap([A[0] + off[0], A[1] + off[1]], [E[0] + off[0], E[1] + off[1]], 8), "f new", r]);
      rows.push([poly([[cx + s * 30, 384], [cx + s * 112, 398], [cx + s * 112, 426], [cx + s * 30, 426]]), "f"]);
      rows.push([poly([at(-W, 190), at(W, 176), at(W + 34 * r, 6), at(W + 34 * r, -24), at(-W, -24)]), "f"]);
      let h = ""; for (let v = 40; v < 180; v += 14) h += poly([at(-W, v), at(-W + 10, v + 8)], 1);
      rows.push([h, "t new", r], [cap(A, E, 13, 11), "f"], [circ(...A, 5) + circ(...E, 5), "t"]);
      rows.push([circ(A[0] + off[0], A[1] + off[1], 4) + circ(E[0] + off[0], E[1] + off[1], 4), "t new", r]);
    }
    const c = [cx + cos(q) * R, oy + sin(q) * R];
    rows.push([circ(...c, 24) + arrow([cx, oy + 26], [cx, oy - 40]) + poly([[c[0] + 23, c[1] - 6], [474, 92]], 1), "red", f]);
    return { rows, note: [474, 80] };
  }

  function drivebase(m, r, f) {
    const gy = 500, wr = 46, wb = mix(190, 330, r), fx = 300 + wb / 2, rx = 300 - wb / 2;
    const top = mix(120, 262, r), tilt = f * (1 - r) * .23, spin = m * PI * 5;
    const rot = p => { const x = p[0] - fx, y = p[1] - gy; return [fx + x * cos(tilt) - y * sin(tilt), gy + x * sin(tilt) + y * cos(tilt)]; };
    const P = (a, o) => poly(a.map(rot), o), box = (x, y, w, h) => P([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
    let ground = "M40 500H560"; for (let x = 50; x < 556; x += 22) ground += `M${x} 500l-12 14`;
    const rows = [[ground, "t"]], mw = mix(58, 74, r), by = mix(176, 420, r);
    rows.push([box(300 - mw / 2, top, mw, 404 - top), "f"]);
    let br = ""; const k = 5, h = (404 - top) / k;
    for (let i = 0; i < k; i++) br += P([[300 - mw / 2, top + i * h], [300 + mw / 2, top + (i + 1) * h]], 1) + P([[300 - mw / 2, top + (i + 1) * h], [300 + mw / 2, top + (i + 1) * h]], 1);
    rows.push([br, "t"], [box(rx - 34, 404, wb + 68, 48), "f"], [box(300 - 46, by, 92, mix(44, 26, r)), "f"], [box(300 - 34, by + 8, 20, 10), "t"]);
    for (const x of [rx, fx]) {
      const c = rot([x, gy - wr]); let s = "";
      for (let i = 0; i < 6; i++) { const a = spin + i * PI / 3; s += poly([[c[0] + 13 * cos(a), c[1] + 13 * sin(a)], [c[0] + 33 * cos(a), c[1] + 33 * sin(a)]], 1); }
      rows.push([circ(...c, wr), "f"], [circ(...c, 34) + circ(...c, 12) + s, "t"]);
    }
    const g = rot([300, mix(262, 412, r)]), q = 15; // centre of mass symbol
    rows.push([circ(...g, q), "f"], [`M${n(g[0])} ${n(g[1])}V${n(g[1] - q)}A${q} ${q} 0 0 1 ${n(g[0] + q)} ${n(g[1])}ZM${n(g[0])} ${n(g[1])}V${n(g[1] + q)}A${q} ${q} 0 0 1 ${n(g[0] - q)} ${n(g[1])}Z`, "s"]);
    rows.push([circ(...g, 28) + arrow([g[0], g[1] + 28], [g[0], gy - 3]) + poly([[g[0] + 26, g[1] - 11], [452, 172]], 1), "red", f]);
    return { rows, note: [452, 160] };
  }

  const M = 6;
  const gear = (c, N, th) => {
    const R = N * M / 2, p = 2 * PI / N, v = [];
    for (let i = 0; i < N; i++) for (const [o, d] of [[-.32, -1.2], [-.13, 1], [.13, 1], [.32, -1.2]]) { const a = th + (i + o) * p; v.push([c[0] + (R + d * M) * cos(a), c[1] + (R + d * M) * sin(a)]); }
    return poly(v);
  };
  // Angle of gear b so its gap meets gear a's tooth along direction al.
  const mesh = (th, Na, Nb, al) => al + PI + PI / Nb - (th - al) * Na / Nb;

  function gears(m, r, f) {
    const lift = mix(.32, -.62, .5 - .5 * cos(m * PI * 3)), th = mix(lift, mix(-.1, .62, f), f * (1 - r));
    const D = 24 * M, a1 = -.5, a2 = -.42, N1 = 12, N2 = 36;
    const at = (c, a) => [c[0] + D * cos(a), c[1] + D * sin(a)];
    const A = [mix(118, 74, r), mix(400, 470, r)], B = at(A, a1), C = at(B, a2);
    const pinion = mesh(th, N2, N1, a2 + PI), gB = mix(th, pinion, r), gA = mesh(gB, N2, N1, a1 + PI);
    const out = [mix(B[0], C[0], r), mix(B[1], C[1], r)], len = 226, rows = [];
    const tip = a => [out[0] + len * cos(a), out[1] + len * sin(a)], e = tip(th);
    rows.push([poly([[A[0] - 46, A[1] - 46], [A[0] + 46, A[1] - 46], [A[0] + 46, A[1] + 46], [A[0] - 46, A[1] + 46]]), "f"]);
    const holes = (c, t) => { let s = circ(...c, 14); for (let i = 0; i < 5; i++) s += circ(c[0] + 62 * cos(t + i * PI * .4), c[1] + 62 * sin(t + i * PI * .4), 17); return s; };
    rows.push([gear(B, N2, gB), "f"], [holes(B, gB), "t"], [gear(A, N1, gA), "f"], [circ(...A, 8), "t"]);
    rows.push([gear(C, N2, th), "f new", r], [holes(C, th), "t new", r], [gear(B, N1, gB), "f new", r], [circ(...B, 8), "t new", r]);
    rows.push([cap(out, e, 25, 15), "f"], [circ(...out, 11) + circ(...e, 6), "t"]);
    rows.push([poly([e, [e[0], e[1] + 40]], 1), "t"], [poly([[e[0] - 20, e[1] + 40], [e[0] + 20, e[1] + 40], [e[0] + 27, e[1] + 88], [e[0] - 27, e[1] + 88]]), "f"]);
    const w = tip(-.35), s = tip(th - .1);
    rows.push([poly([out, w], 1) + `M${n(w[0])} ${n(w[1])}A${len} ${len} 0 0 1 ${n(s[0])} ${n(s[1])}` + arrow(tip(th - .16), s) + poly([[w[0], w[1] - 8], [448, 160]], 1), "red", f]);
    return { rows, note: [448, 148] };
  }
  window.DRAWINGS = { gripper, drivebase, gears };
})();
