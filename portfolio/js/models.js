/* 3D line drawings in plain WebGL. Solid faces are filled with the page
   colour, so they hide the lines behind them, as in a CAD line view. */
(function () {
  const { PI, sin, cos, hypot } = Math;
  const AX = { x: (a, b, c) => [c, b, a], y: (a, b, c) => [a, c, b], z: (a, b, c) => [a, b, c] };

  /* A group of solids that move together. */
  class Part {
    constructor(spin) { this.f = []; this.e = []; this.spin = spin; }
    put(fn, tris, edges, col, at, rot = 0) {
      const s = sin(rot), c = cos(rot); // rot tilts the solid about the x axis
      const v = p => { const q = fn(...p); return [q[0], q[1] * c - q[2] * s, q[1] * s + q[2] * c]; };
      const w = p => { const q = v(p); return [q[0] + at[0], q[1] + at[1], q[2] + at[2]]; };
      for (const t of tris) this.f.push(...w(t[0]), ...w(t[1]), ...w(t[2]));
      for (const [a, b, n1, n2, hard] of edges) {
        const base = [...w(a), ...w(b), ...v(n1), ...v(n2)];
        for (const [side, end] of [[-1, 0], [1, 0], [-1, 1], [-1, 1], [1, 0], [1, 1]]) this.e.push(...base, side, end, hard ? 1 : 0, col);
      }
      return this;
    }
    /* Extrude a star-shaped outline from c0 to c1 along an axis. */
    prism(axis, poly, c0, c1, at = [0, 0, 0], col = 0, rot = 0) {
      let area = 0; const N = poly.length, T = [], E = [];
      poly.forEach((p, i) => { const q = poly[(i + 1) % N]; area += p[0] * q[1] - q[0] * p[1]; });
      if (area < 0) poly = poly.slice().reverse();
      const m = poly.reduce((s, p) => [s[0] + p[0] / N, s[1] + p[1] / N], [0, 0]);
      const nor = i => { const p = poly[i], q = poly[(i + 1) % N], l = hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, (p[0] - q[0]) / l, 0]; };
      for (let i = 0; i < N; i++) {
        const p = poly[i], q = poly[(i + 1) % N], n = nor(i), k = nor((i + N - 1) % N);
        T.push([[...m, c0], [...p, c0], [...q, c0]], [[...m, c1], [...p, c1], [...q, c1]], [[...p, c0], [...q, c0], [...q, c1]], [[...p, c0], [...q, c1], [...p, c1]]);
        E.push([[...p, c0], [...q, c0], n, [0, 0, -1], 1], [[...p, c1], [...q, c1], n, [0, 0, 1], 1], [[...p, c0], [...p, c1], n, k, n[0] * k[0] + n[1] * k[1] < .85]);
      }
      return this.put(AX[axis], T, E, col, at, rot);
    }
    /* Spin a profile of [radius, height] points round an axis. */
    lathe(axis, prof, at = [0, 0, 0], col = 0, { closed = false, n = 36, rot = 0 } = {}) {
      const T = [], E = [], M = prof.length, S = closed ? M : M - 1;
      const seg = i => { const a = prof[i], b = prof[(i + 1) % M], l = hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; };
      const P = (p, t) => [p[0] * cos(t), p[0] * sin(t), p[1]], Nn = (k, t) => [k[0] * cos(t), k[0] * sin(t), k[1]];
      for (let j = 0; j < n; j++) {
        const t0 = j / n * 2 * PI, t1 = (j + 1) / n * 2 * PI, tm = (t0 + t1) / 2, tp = tm - 2 * PI / n;
        for (let i = 0; i < S; i++) {
          const a = prof[i], b = prof[(i + 1) % M], k = seg(i);
          T.push([P(a, t0), P(a, t1), P(b, t1)], [P(a, t0), P(b, t1), P(b, t0)]);
          E.push([P(a, t0), P(b, t0), Nn(k, tm), Nn(k, tp), 0]);
          if ((i || closed) && a[0] > 0) { const h = seg((i + M - 1) % M); E.push([P(a, t0), P(a, t1), Nn(k, tm), Nn(h, tm), k[0] * h[0] + k[1] * h[1] < .85]); }
        }
      }
      return this.put(AX[axis], T, E, col, at, rot);
    }
    cyl(axis, r, h, at, col, o) { return this.lathe(axis, [[0, -h / 2], [r, -h / 2], [r, h / 2], [0, h / 2]], at, col, o); }
    ring(axis, r0, r1, h, at, col, o) { return this.lathe(axis, [[r0, -h / 2], [r1, -h / 2], [r1, h / 2], [r0, h / 2]], at, col, { closed: true, ...o }); }
    ball(r, at, col) { return this.lathe("y", Array.from({ length: 17 }, (_, i) => [Math.max(0, r * sin(i / 16 * PI)), -r * cos(i / 16 * PI)]), at, col); }
    box(w, h, d, at, col, rot) { return this.prism("z", [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], -d / 2, d / 2, at, col, rot); }
  }

  const wheel = (at, rate, r = 2.1) => {
    const p = new Part({ at, axis: "x", rate });
    p.cyl("x", r, 1.4, at).cyl("x", r * .62, 1.52, at).cyl("x", .5, 1.8, at);
    for (let i = 0; i < 6; i++) { const t = i * PI / 3; p.cyl("x", .22, 1.62, [at[0], at[1] + r * .42 * sin(t), at[2] + r * .42 * cos(t)], 0, { n: 10 }); }
    return p;
  };
  const base = (p, w, l) => {
    for (const s of [-1, 1]) for (const x of [w / 2, w / 2 - 2.4]) p.prism("x", [[-l / 2, 1.1], [l / 2, 1.1], [l / 2, 2.9], [l / 2 - 1.2, 3.9], [-l / 2 + 1.2, 3.9], [-l / 2, 2.9]], s * x - .15, s * x + .15);
    for (const s of [-1, 1]) { // bolts and lightening holes in the outer plates
    const x = s * w / 2;
    for (const z of [-l / 2 + 2.4, l / 2 - 2.4]) p.cyl("x", .55, .7, [x, 2.1, z]);
    for (let i = 0; i < 5; i++) p.ring("x", .5, .62, .36, [x, 2.5, (i - 2) * 1.55], 0, { n: 20 });
  }
  for (const z of [-l / 2 + 4.6, l / 2 - 4.6]) p.box(w - 5, 1, 1, [0, 2.4, z]);
    p.box(5, 1.1, 3, [0, 3.4, -l / 2 + 6]);
    return ["", ""].flatMap((_, i) => [-1, 1].map(s => wheel([s * (w / 2 - 1.2), 2.1, (i ? 1 : -1) * (l / 2 - 2.4)], 5)));
  };
  const roller = (z, y, w, col) => {
    const at = [0, y, z], p = new Part({ at, axis: "x", rate: -9 });
    p.cyl("x", .35, w, at);
    for (let i = 0; i < 5; i++) { const x = (i - 2) * (w - 2) / 4; p.prism("x", Array.from({ length: 16 }, (_, k) => { const r = k % 2 ? .8 : 1.45, t = k * PI / 8; return [r * cos(t), r * sin(t)]; }), x - .35, x + .35, at, col); }
    return p;
  };
  const flywheel = (at, xs, r, col, spin) => {
    const p = new Part(spin);
    p.cyl("x", .3, 8, at);
    for (const x of xs) { p.cyl("x", r, 1, [x, at[1], at[2]], col); p.cyl("x", r * .55, 1.1, [x, at[1], at[2]], col); }
    return p;
  };
  const hood = (p, c, r, from, to, w, n = 7) => { // curved guide behind the flywheel
    for (let i = 0; i < n; i++) { const t = from + (to - from) * i / (n - 1); p.box(w, .2, r * Math.abs(to - from) / (n - 1) * .96, [c[0], c[1] + r * sin(t), c[2] + r * cos(t)], 0, t * -1 + PI / 2); }
  };

  /* Simplified coastlines, as longitude, latitude pairs. */
  const LAND = [
    [-6,36,10,37,11,33,20,31,25,32,32,31,34,27,37,21,39,16,43,12,51,12,48,5,42,-2,39,-7,41,-15,35,-20,35,-24,32,-28,27,-34,18,-34,15,-27,12,-18,14,-11,9,-1,9,4,4,6,-8,4,-13,8,-17,14,-17,21,-13,28,-9,32],
    [-9,37,-9,43,-2,43.5,-1,46,-5,48,2,51,8,54,9,57,11,56,11,54,19,54.5,21,57,24,59,30,60,22,60.5,22,63,25,65.5,18,62,17,58.5,13,55.5,11,59,5,59,6,62,13,66,20,70,28,71,41,67,35,66.5,38,64,44,66,46,68,60,69,68,69,72,72.5,80,73,100,77,113,74,130,71.5,140,73,160,70,178,69,189,66,179,63,163,60,163,57,157,51,156,57,163,62,155,59,142,59,135,54.5,141,53,140,48,132,43,128,40,129,36,126,34.5,125,38,121,39.5,118,39,122,37,119,35,122,31,120,26,114,22.5,108,21.5,106,18,109,13,107,10.5,105,9,103,11,100,13.5,99,10,103,6,104,1.5,101,3,98,8,98,14,95,16,91,22.5,87,21,80,15.5,80,11,77.5,8,74,15,72.5,21,69,22,66,25,57,26,54,26.5,50,30,48,30,51,25,56,26,60,22,55,17,43,12.5,39,21,35,28,34,31.5,36,36.5,30,36.5,27,37,26,40,30,41.5,36,41.5,41,41.5,37,45,39,47,34,45,31,46.5,28,43,26,40.5,23,40,23,36.5,19,41,13,45.5,13,43,18,40,16,38,10,44,3,43,-1,37.5,-5,36],
    [-168,66,-156,71,-140,70,-128,70,-115,68,-95,68,-94,72,-85,69.5,-82,67,-93,62,-94,59,-82,55,-79,51.5,-79,55,-77,57,-78,62,-70,61,-65,59,-62,57,-56,52,-66,50,-60,46,-66,44,-70,43,-74,40.5,-76,35,-81,31,-80,26,-83,29,-89,30,-97,27,-97,22,-94,18,-90,21,-87,21,-88,16,-83,15,-83,10,-78,9,-80,7.5,-86,11,-94,16,-105,20,-112,28,-114,31,-110,23.5,-115,30,-120,34,-124,40,-124,48,-133,56,-145,60,-153,58,-163,55,-157,59,-165,62,-161,64],
    [-78,8,-72,12,-62,10.5,-51,4,-50,0,-35,-6,-39,-14,-41,-22,-48,-26,-54,-34,-58,-35,-62,-39,-65,-43,-66,-48,-69,-52,-72,-54,-75,-50,-73,-40,-71,-30,-70,-18,-76,-14,-81,-5,-80,1],
    [-45,60,-52,65,-54,70,-68,76,-60,82,-32,83.5,-18,80,-20,74,-25,70,-40,65], [114,-22,122,-18,130,-12,136,-12,136,-15.5,140,-17.5,142,-11,146,-19,153,-26,150,-37,146,-39,140,-38,136,-34.5,131,-31.5,124,-33,115,-34],
    [-5,50,1,51,0,53.5,-2,56,-3,58.5,-6,57,-3,54,-5,52], [-10,52,-6,52,-6,55,-10,54], [-24,65.5,-14,65,-19,63.5], [-62,66,-72,71,-88,74,-80,73,-73,68,-78,64.5,-65,62.5], [-117,70,-105,73,-103,69], [-84,22,-75,20,-77,21.5],
    [130,31,131,34,140,36,142,43,145,43,141,45,140,40,136,37,130,33], [109,1,117,7,119,5,116,-4,110,-3], [95,5.5,104,-2,106,-6,100,-1], [105,-6.5,114,-7.5,114,-8.5,106,-7.5], [131,-1,141,-3,147,-6,150,-10.5,143,-9,138,-8,133,-4], [120,18,122,17,126,7,122,8],
    [49,-12,50,-16,47,-25,44,-24,44,-17], [173,-35,178,-38,174,-41,168,-46,167,-45,172,-41], [80,9,82,7,80,6],
    [-160,-78,-130,-74,-100,-73,-75,-73,-62,-65,-60,-74,-35,-78,0,-70,50,-67,110,-66,150,-68,168,-74]
  ];
  const globe = (r, turn, spin) => {
    const p = new Part(spin).ball(r, [0, 0, 0], 1), E = [], h = r * 1.012;
    const at = (x, y) => { const a = (x + turn) * PI / 180, b = y * PI / 180; return [h * cos(b) * sin(a), h * sin(b), h * cos(b) * cos(a)]; };
    for (const c of LAND) for (let i = 0; i < c.length; i += 2) {
      const [x, y] = [c[i], c[i + 1]], j = (i + 2) % c.length;
      let dx = c[j] - x; const dy = c[j + 1] - y;
      if (dx > 180) dx -= 360; if (dx < -180) dx += 360;
      const n = Math.ceil(hypot(dx * cos(y * PI / 180), dy) / 4) || 1; // short steps follow the curve
      for (let k = 0; k < n; k++) { const a = at(x + dx * k / n, y + dy * k / n), b = at(x + dx * (k + 1) / n, y + dy * (k + 1) / n); E.push([a, b, a, b, 1]); }
    }
    return p.put(AX.z, [], E, 0, [0, 0, 0]);
  };

  const MODELS = {
    shooter() {
      const s = new Part(), moving = base(s, 15, 17);
      for (const k of [-1, 1]) s.prism("x", [[-7, 3.9], [6.4, 3.9], [5.4, 6], [-.6, 14.6], [-5.4, 14.6], [-7, 12]], k * 4.9 - .14, k * 4.9 + .14)
        .cyl("x", .55, .5, [k * 5, 11.2, -2.9]).ring("x", 1.1, 1.3, .36, [k * 5, 7.4, .6]).ring("x", .8, 1, .36, [k * 5, 5.7, -2.6]).cyl("x", .4, .5, [k * 5, 6, 3.4]).cyl("x", .4, .5, [k * 5, 5.4, -4.6]);
      s.box(9.4, .2, 9.5, [0, 7.1, .9], 0, .82).box(9.6, .8, .8, [0, 13.9, -5]).box(9.6, .7, .7, [0, 5, -6.3]);
      hood(s, [0, 11.2, -2.9], 3.9, 1.7, 3.5, 9.2);
      s.box(1.2, 5, .5, [-6.2, 6.2, 7.6]).box(1.2, 5, .5, [6.2, 6.2, 7.6]);
      s.ball(1.75, [-2, 9.3, 1.6]).ball(1.75, [2, 7, 4.4]);
      return { y: 7, parts: [s, ...moving, roller(8.2, 3.4, 12, 2), flywheel([0, 11.2, -2.9], [-2.2, 0, 2.2], 2.1, 1, { at: [0, 11.2, -2.9], axis: "x", rate: 26 })] };
    },
    turret() {
      const s = new Part(), moving = base(s, 16, 16), yaw = { at: [0, 0, -.6], axis: "y", rate: -2.2 };
      s.box(11, .3, 11, [0, 4.6, -.6]).ring("y", 3.9, 5.1, .7, [0, 5.1, -.6], 0, { n: 48 });
      for (const k of [-1, 1]) s.prism("x", [[4, 3.9], [8.6, 3.4], [8.6, 4.6], [4, 7.2]], k * 6.2 - .14, k * 6.2 + .14);
      s.ball(1.75, [0, 6.4, 5.6]);
      const t = new Part(yaw), c = [0, 9.6, -.4];
      t.cyl("y", 4.5, .5, [0, 5.75, -.6], 2, { n: 48 });
      for (const k of [-1, 1]) t.prism("x", [[-4, 6], [3.2, 6], [3.2, 8.2], [1.6, 12.6], [-2.6, 13.4], [-4.4, 11.4]], k * 2.7 - .14, k * 2.7 + .14).cyl("x", .6, .5, [k * 2.8, 9.6, -.4]);
      hood(t, c, 3.5, 1.3, 3.3, 5, 8);
      t.box(1.6, 1.6, 2.6, [3.8, 7.2, -.8]).cyl("z", .5, .7, [0, 13.6, 1.1]).box(2.2, 1.2, .8, [0, 13.6, .5]);
      t.cyl("x", 1.9, 1, [-1.2, ...c.slice(1)], 1).cyl("x", 1.9, 1, [1.2, ...c.slice(1)], 1).cyl("x", 1, 3.6, c, 1);
      return { y: 6.6, parts: [s, ...moving, t, roller(7.6, 3.6, 11.6, 2)] };
    },
    rings() {
      const o = [0, 0, 0], world = globe(3.7, -60, { at: o, axis: "y", rate: 3 }), a = new Part({ at: o, axis: "x", rate: 2.4 }), b = new Part({ at: o, axis: "y", rate: -3.4 }), c = new Part({ at: o, axis: "x", rate: 5 });
      a.ring("z", 8, 8.9, 1.2, o, 0, { n: 72 }).cyl("x", .5, 1.6, [9.4, 0, 0]).cyl("x", .5, 1.6, [-9.4, 0, 0]);
      b.ring("z", 6.1, 6.9, 1.1, o, 2, { n: 60 }).cyl("y", .4, 1.2, [0, 7.4, 0], 2).cyl("y", .4, 1.2, [0, -7.4, 0], 2);
      c.ring("z", 4.2, 5, 1, o, 0, { n: 48 }).cyl("x", .35, 1.1, [5.5, 0, 0]).cyl("x", .35, 1.1, [-5.5, 0, 0]);
      return { y: 0, parts: [world, a, b, c] };
    }
  };

  const VS = `attribute vec3 a,b,n,m;attribute vec4 k;uniform mat4 M;uniform vec3 V;uniform vec2 R;uniform float L;varying float c;
    vec4 pr(vec3 p){return vec4(p.xy*V.x/R,(V.z+V.y)/(V.z-V.y)*-p.z-2.*V.z*V.y/(V.z-V.y),-p.z);}
    void main(){c=k.w;vec3 A=(M*vec4(a,1.)).xyz,B=(M*vec4(b,1.)).xyz;
    if(k.z<.5&&dot((M*vec4(n,0.)).xyz,A)*dot((M*vec4(m,0.)).xyz,A)>0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec4 p=pr(A),q=pr(B);vec2 d=normalize((q.xy/q.w-p.xy/p.w)*R+1e-5);vec4 o=k.y<.5?p:q;
    vec2 s=vec2(-d.y,d.x)*k.x+d*(k.y*2.-1.)*.6;o.xy+=s*L/R*o.w;o.z-=.0035*o.w;gl_Position=o;}`;
  const FS = `precision mediump float;varying float c;uniform vec3 I,X,B;void main(){gl_FragColor=vec4(c<.5?I:c<1.5?X:B,1.);}`;
  const VF = `attribute vec3 a;uniform mat4 M;uniform vec3 V;uniform vec2 R;void main(){vec3 p=(M*vec4(a,1.)).xyz;gl_Position=vec4(p.xy*V.x/R,(V.z+V.y)/(V.z-V.y)*-p.z-2.*V.z*V.y/(V.z-V.y),-p.z);}`;
  const FF = `precision mediump float;uniform vec3 F;void main(){gl_FragColor=vec4(F,1.);}`;

  const mul = (A, B) => { const o = Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += A[k * 4 + r] * B[c * 4 + k]; return o; };
  const T = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const Rx = t => [1, 0, 0, 0, 0, cos(t), sin(t), 0, 0, -sin(t), cos(t), 0, 0, 0, 0, 1];
  const Ry = t => [cos(t), 0, -sin(t), 0, 0, 1, 0, 0, sin(t), 0, cos(t), 0, 0, 0, 0, 1];

  /* A CAD model packed by the site's converter: points, faces, then edges with
     the normals either side, so rounded parts keep their outline as they turn. */
  async function readCad(url) {
    const r = await fetch(url); if (!r.ok) throw new Error(url + " " + r.status);
    const b = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(), d = new DataView(b);
    const nv = d.getUint32(4, true), nt = d.getUint32(8, true), ne = d.getUint32(12, true), B = new Uint8Array(b);
    let o = 20;
    // whole numbers, saved as four byte planes; "sum" means each is the step from the last
    const ints = (n, sum) => { const x = new Int32Array(n); let t = 0; for (let i = 0; i < n; i++) { const v = B[o + i] | B[o + n + i] << 8 | B[o + 2 * n + i] << 16 | B[o + 3 * n + i] << 24; x[i] = sum ? t += v : v; } o += 4 * n; return x; };
    const verts = new Int16Array(nv * 3), edges = new ArrayBuffer(ne * 20), pt = new Int16Array(edges), by = new Uint8Array(edges);
    for (let k = 0; k < 3; k++) { const x = ints(nv, 1); for (let i = 0; i < nv; i++) verts[i * 3 + k] = x[i]; }
    const faces = ints(nt * 3, 1), from = ints(ne, 1), step = ints(ne);
    for (let i = 0; i < ne; i++) {
      const p = from[i] * 3, q = (from[i] + step[i]) * 3;
      for (let k = 0; k < 3; k++) { pt[i * 10 + k] = verts[p + k]; pt[i * 10 + 3 + k] = verts[q + k]; }
      for (let k = 0; k < 8; k++) by[i * 20 + 12 + k] = B[o + k * ne + i]; // the two normals, hard edge, colour
    }
    return { size: d.getFloat32(16, true), verts, faces, nf: nt * 3, edges, ne };
  }

  /* Returns draw(turn, colours, yaw, pitch), or null where WebGL is missing.
     Give a cad address to show that model instead of a built-in one. */
  window.lineModel = function (canvas, name, cad, ready) {
    const gl = canvas.getContext("webgl", { antialias: true, alpha: true });
    if (!gl) return null;
    const prog = (v, f) => {
      const p = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
      gl.linkProgram(p); return p;
    };
    const U = (p, n) => gl.getUniformLocation(p, n);
    /* Phones and older laptops run out of graphics memory with every model held
       at once. rest() lets this one go while it is far away, wake() brings it
       back, and one the browser dropped by itself is rebuilt the same way. */
    const ext = gl.getExtension("WEBGL_lose_context");
    let lost = false, resting = false;
    const manage = (draw, build, off) => {
      canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); lost = true; off(); if (!resting && ext) setTimeout(back, 300); });
      canvas.addEventListener("webglcontextrestored", () => { lost = false; build(); });
      const back = () => { if (lost && !resting && ext && gl.isContextLost()) ext.restoreContext(); };
      draw.rest = () => { if (!resting && !lost && ext) { resting = true; ext.loseContext(); } };
      draw.wake = () => { if (resting) { resting = false; back(); } };
      return draw;
    };
    const size = () => {
      const q = Math.min(2, devicePixelRatio || 1), W = Math.round(canvas.clientWidth * q), H = Math.round(canvas.clientHeight * q);
      if (!W || !H) return null;
      if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      return { q, W, H, zoom: Math.min(H / 23.5, W / 26) * 62 * 2 };
    };
    const look = (turn, yaw, pitch, y) => mul(T(0, 0, -62), mul(Rx(.36 + pitch), mul(Ry(-.62 + (turn - .5) * 2 * PI * 1.15 + yaw), T(0, -y, 0))));
    const start = () => { gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); return prog(VF, FF); };
    let face = start();

    if (cad) {
      let many; // a dropped drawing forgets these too, so they are asked for again each time
      const extras = () => (many = gl.getExtension("ANGLE_instanced_arrays")) && gl.getExtension("OES_element_index_uint");
      if (!extras() || !window.DecompressionStream) return null;
      const lines = () => prog(VS.replace("attribute vec4 k;", "attribute vec2 e,g;").replace("void main(){", "void main(){vec4 k=vec4(e,g);").replace(".0035", ".0011"), FS);
      let line = lines(), m = null;
      const put = (type, data) => { const b = gl.createBuffer(); gl.bindBuffer(type, b); gl.bufferData(type, data, gl.STATIC_DRAW); return b; };
      const fetched = (tries = 3) => readCad(cad).catch(e => { if (tries < 2) throw e; return new Promise(r => setTimeout(r, 1200)).then(() => fetched(tries - 1)); });
      const load = () => fetched().then(c => {
        if (lost) return;
        m = { ...c, vb: put(gl.ARRAY_BUFFER, c.verts), ib: put(gl.ELEMENT_ARRAY_BUFFER, c.faces), eb: put(gl.ARRAY_BUFFER, c.edges), cb: put(gl.ARRAY_BUFFER, new Float32Array([-1, 0, 1, 0, -1, 1, -1, 1, 1, 0, 1, 1])) };
        m.verts = m.faces = m.edges = null; ready(true);
      }).catch(e => { console.warn(e); ready(false); });
      load();
      const at = (p, n, size, type, norm, stride, off, each) => { const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, type, norm, stride, off); many.vertexAttribDivisorANGLE(l, each); };
      return manage(function draw(turn, col, yaw = 0, pitch = 0) {
        const s = m && size(); if (!s) return;
        const k = m.size, M = mul(look(turn, yaw, pitch, 0), [k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1]);
        const set = p => { for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i); gl.useProgram(p); gl.uniform3f(U(p, "V"), s.zoom, 30, 100); gl.uniform2f(U(p, "R"), s.W, s.H); gl.uniformMatrix4fv(U(p, "M"), false, M); };
        set(face); gl.uniform3f(U(face, "F"), ...col.fill);
        gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); at(face, "a", 3, gl.SHORT, true, 6, 0, 0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.drawElements(gl.TRIANGLES, m.nf, gl.UNSIGNED_INT, 0);
        set(line); gl.uniform1f(U(line, "L"), s.q * (s.W / s.q < 500 ? .7 : .95));
        gl.uniform3f(U(line, "I"), ...col.ink); gl.uniform3f(U(line, "X"), ...col.red); gl.uniform3f(U(line, "B"), ...col.blue);
        gl.bindBuffer(gl.ARRAY_BUFFER, m.cb); at(line, "e", 2, gl.FLOAT, false, 8, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, m.eb);
        at(line, "a", 3, gl.SHORT, true, 20, 0, 1); at(line, "b", 3, gl.SHORT, true, 20, 6, 1);
        at(line, "n", 3, gl.BYTE, true, 20, 12, 1); at(line, "m", 3, gl.BYTE, true, 20, 15, 1); at(line, "g", 2, gl.UNSIGNED_BYTE, false, 20, 18, 1);
        many.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, m.ne);
      }, () => { extras(); face = start(); line = lines(); load(); }, () => { m = null; });
    }

    let line, model;
    const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
    const build = () => { line = prog(VS, FS); model = (MODELS[name] || MODELS.shooter)();
    for (const p of model.parts) { p.fb = buf(p.f); p.eb = buf(p.e); p.fn = p.f.length / 3; p.en = p.e.length / 16; p.f = p.e = null; } };
    build();
    const attr = (p, n, size, stride, off) => { const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, off * 4); };

    return manage(function draw(turn, col, yaw = 0, pitch = 0) {
      const s = model && size(); if (!s) return;
      const { q, W, H, zoom } = s, view = look(turn, yaw, pitch, model.y);
      const at = p => { const s = p.spin; return s ? mul(view, mul(T(...s.at), mul((s.axis === "x" ? Rx : Ry)(turn * s.rate), T(...s.at.map(v => -v))))) : view; };
      const set = p => { gl.useProgram(p); gl.uniform3f(U(p, "V"), zoom, 30, 100); gl.uniform2f(U(p, "R"), W, H); };
      set(face); gl.uniform3f(U(face, "F"), ...col.fill);
      for (const p of model.parts) { gl.uniformMatrix4fv(U(face, "M"), false, at(p)); gl.bindBuffer(gl.ARRAY_BUFFER, p.fb); attr(face, "a", 3, 3, 0); gl.drawArrays(gl.TRIANGLES, 0, p.fn); }
      set(line); gl.uniform1f(U(line, "L"), 1.45 * q);
      gl.uniform3f(U(line, "I"), ...col.ink); gl.uniform3f(U(line, "X"), ...col.red); gl.uniform3f(U(line, "B"), ...col.blue);
      for (const p of model.parts) {
        gl.uniformMatrix4fv(U(line, "M"), false, at(p)); gl.bindBuffer(gl.ARRAY_BUFFER, p.eb);
        attr(line, "a", 3, 16, 0); attr(line, "b", 3, 16, 3); attr(line, "n", 3, 16, 6); attr(line, "m", 3, 16, 9); attr(line, "k", 4, 16, 12);
        gl.drawArrays(gl.TRIANGLES, 0, p.en);
      }
    }, () => { face = start(); build(); ready && ready(true); }, () => { model = null; });
  };
})();
