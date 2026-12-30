/* A single-stroke alphabet: every curve is one tool radius, so a pen or a
   cutter could follow it. Cap height 10. Each glyph is [width, path]. */
(function () {
  const O = "M3 0A3 3 0 0 0 0 3V7A3 3 0 0 0 6 7V3A3 3 0 0 0 3 0Z";
  const G = {
    A:[6,"M0 10V3A3 3 0 0 1 6 3V10M0 6.2H6"],
    B:[6,"M0 0V10H3.4A2.6 2.6 0 0 0 3.4 4.8H0M0 0H3.2A2.4 2.4 0 0 1 3.2 4.8"],
    C:[6,"M6 3A3 3 0 0 0 0 3V7A3 3 0 0 0 6 7"],
    D:[6,"M0 0V10H3A3 3 0 0 0 6 7V3A3 3 0 0 0 3 0Z"],
    E:[6,"M6 0H3A3 3 0 0 0 0 3V7A3 3 0 0 0 3 10H6M0 5H5"],
    F:[5.6,"M5.6 0H3A3 3 0 0 0 0 3V10M0 5H4.8"],
    G:[6,"M6 3A3 3 0 0 0 0 3V7A3 3 0 0 0 6 7V5.4H3.6"],
    H:[6,"M0 0V10M6 0V10M0 5H6"], I:[0,"M0 0V10"],
    J:[5,"M5 0V7.5A2.5 2.5 0 0 1 0 7.5"],
    K:[6,"M0 0V10M6 0L0 6M2.2 3.8L6 10"],
    L:[5.4,"M0 0V7A3 3 0 0 0 3 10H5.4"],
    M:[8,"M0 10V2A2 2 0 0 1 4 2V10M4 2A2 2 0 0 1 8 2V10"],
    N:[6,"M0 10V3A3 3 0 0 1 6 3V10"], O:[6,O],
    P:[6,"M0 10V0H3.2A2.8 2.8 0 0 1 3.2 5.6H0"],
    Q:[6.4,O+"M3.6 7.4L6.4 10.4"],
    R:[6,"M0 10V0H3.2A2.8 2.8 0 0 1 3.2 5.6H0M3 5.6L6 10"],
    S:[6,"M6 2.4A2.4 2.4 0 0 0 3.6 0H2.5A2.5 2.5 0 0 0 2.5 5H3.5A2.5 2.5 0 0 1 3.5 10H2.4A2.4 2.4 0 0 1 0 7.6"],
    T:[6.4,"M0 0H6.4M3.2 0V10"], U:[6,"M0 0V7A3 3 0 0 0 6 7V0"],
    V:[6.4,"M0 0L3.2 10L6.4 0"],
    W:[8,"M0 0V8A2 2 0 0 0 4 8V0M4 8A2 2 0 0 0 8 8V0"],
    X:[6,"M0 0L6 10M6 0L0 10"], Y:[6,"M0 0V2.5A3 3 0 0 0 6 2.5V0M3 5.5V10"],
    Z:[6,"M0 0H6L0 10H6"],
    0:[6,O], 1:[2.4,"M0 2L2.4 0V10"],
    2:[5.8,"M0 2.8A2.8 2.8 0 0 1 5.6 2.8C5.6 5.4 0 7 0 10H5.8"],
    3:[5.7,"M0 1.9A2.7 2.4 0 1 1 2.9 4.8A2.8 2.6 0 1 1 0 8"],
    4:[6,"M4.4 10V0L0 7H6"], 5:[5.8,"M5.4 0H.6V4.4H3A2.8 2.8 0 0 1 3 10H0"],
    6:[6,"M5 0C2 1 0 4 0 7A3 3 0 1 0 3 4C1.6 4 .5 5 0 6.4"],
    7:[6,"M0 0H6L2 10"],
    8:[6,"M3 0A2.5 2.4 0 0 0 3 4.8A2.5 2.4 0 0 0 3 0ZM3 4.8A3 2.6 0 0 0 3 10A3 2.6 0 0 0 3 4.8Z"],
    9:[6,"M1 10C4 9 6 6 6 3A3 3 0 1 0 3 6C4.4 6 5.5 5 6 3.6"],
    ".":[0,"M0 9.9V10"], ",":[1,"M1 9.4L0 11.4"], "'":[0,"M0 0V2"], "’":[0,"M0 0V2"],
    "-":[3.4,"M0 5.4H3.4"], ":":[0,"M0 3.4V3.5M0 9.9V10"], "/":[4,"M4 0L0 10"],
    "&":[6.4,"M6.4 10L1.4 3.8A2.1 2.1 0 1 1 4.6 3C3.8 4.6 0 5 0 7.5A2.6 2.6 0 0 0 5.8 6.4"],
    "?":[5,"M0 2.5A2.5 2.5 0 0 1 5 2.5C5 4.4 2.5 4.4 2.5 7M2.5 9.9V10"],
    "!":[0,"M0 0V7M0 9.9V10"], "+":[5,"M0 5.4H5M2.5 2.9V7.9"]
  };
  const GAP = 2.7;
  const can = s => [...s.toUpperCase()].every(c => c === " " || G[c]);
  const width = w => [...w.toUpperCase()].reduce((x, c) => x + G[c][0] + GAP, -GAP);

  /* One inline SVG per word, so long headings still wrap. */
  function heading(el, text) {
    if (!can(text)) { el.textContent = text; return; }
    el.classList.add("lettered");
    let n = 0;
    el.innerHTML = '<span class="sr">' + text.replace(/&/g, "&amp;") + "</span>" +
      text.trim().split(/\s+/).map(w => {
        let x = 0, p = "";
        for (const c of w.toUpperCase()) {
          p += `<path pathLength="1" style="--i:${n++}" transform="translate(${x} 0)" d="${G[c][1]}"/>`;
          x += G[c][0] + GAP;
        }
        const W = x - GAP + 1.6;
        return `<svg aria-hidden="true" viewBox="-.8 -.8 ${W} 11.6" style="width:${W / 11.6}em">${p}</svg>`;
      }).join("");
  }
  window.Lettering = { G, GAP, can, width, heading };
})();
