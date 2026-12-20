/* Cltch Textbook: Year 9 Maths
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Mathematics Level 9
   (content description codes shown on each chapter). Lessons and questions are original. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[Math.floor(Math.random() * a.length)];
  const SH = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
  const lcm = (a, b) => a / gcd(a, b) * b;
  const N = x => { let v = Math.round(x * 1e6) / 1e6; if (Object.is(v, -0)) v = 0; return v < 0 ? "−" + String(-v) : String(v); };
  const money = x => "$" + (Math.round(x * 100) / 100).toFixed(2);
  const SUPS = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  const sup = n => String(n).split("").map(c => SUPS[c]).join("");
  const sgn = n => n < 0 ? "(" + N(n) + ")" : N(n);
  const pt = (x, y) => `(${N(x)}, ${N(y)})`;
  // simplified fraction; improper ones become mixed numbers
  function fr(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d) || 1; n /= g; d /= g;
    if (d === 1) return N(n);
    const neg = n < 0, a = Math.abs(n);
    if (a > d) return (neg ? "−" : "") + Math.floor(a / d) + " " + (a % d) + "/" + d;
    return (neg ? "−" : "") + a + "/" + d;
  }
  // simplified fraction, improper allowed
  function frI(n, d) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; if (d === 1) return N(n); return (n < 0 ? "−" : "") + Math.abs(n) + "/" + d; }
  function opts(correct, wrongs, fill) {
    const c = String(correct), set = [c];
    for (const w of wrongs) { const s = w == null ? "" : String(w); if (s && !set.includes(s)) set.push(s); if (set.length === 4) break; }
    let g = 0; while (set.length < 4 && fill && g < 120) { g++; const s = fill(); if (s && !set.includes(String(s))) set.push(String(s)); }
    const o = SH(set); return { o, a: o.indexOf(c) };
  }
  // numeric question. step = gap for made-up wrong answers
  function numQ(q, ans, w, wrongs, o) {
    o = o || {}; const f = o.fmt || N, step = o.step || Math.max(1, Math.round(Math.abs(ans) / 10));
    let ws = (wrongs || []).filter(x => x != null && isFinite(x) && Math.abs(x - ans) > 1e-9);
    if (Number.isInteger(ans) && !o.allowDec) ws = ws.filter(x => Number.isInteger(Math.round(x * 1e6) / 1e6));
    if (ans >= 0 && !o.allowNeg) ws = ws.filter(x => x >= 0);
    const res = opts(f(ans), ws.map(f), () => { const v = ans + R(1, 4) * step * (Math.random() < .5 ? -1 : 1); return (v < 0 && ans >= 0 && !o.allowNeg) ? "" : f(v); });
    return { q, o: res.o, a: res.a, w, fig: o.fig };
  }
  function txtQ(q, correct, wrongs, w, fig) { const res = opts(correct, SH(wrongs)); return { q, o: res.o, a: res.a, w, fig }; }
  const unit = u => x => N(x) + " " + u;
  const cop = b => { let a; do { a = R(1, b - 1); } while (gcd(a, b) !== 1); return a; };
  const eqS = (n, d) => { const f = fr(n, d); return f === `${n}/${d}` ? f : `${n}/${d} = ${f}`; };
  const end = t => /[.?!]$/.test(t) ? t : t + ".";

  /* ---------- small SVG figures ---------- */
  const T = (x, y, s, a) => `<text x="${x}" y="${y}" ${a || ""}>${s}</text>`;
  const svg = (w, h, body, label) => `<svg class="tbfig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
  const SHAPE = 'fill="#DCFCE7" stroke="#14532D" stroke-width="2"';
  function figRect(l, w, u) { return svg(240, 150, `<rect x="40" y="20" width="160" height="96" ${SHAPE}/>` + T(120, 138, `${l} ${u}`, 'text-anchor="middle"') + T(206, 72, `${w} ${u}`), `Rectangle ${l} by ${w}`); }
  function figTri(b, h, u) { return svg(240, 160, `<polygon points="30,130 210,130 150,20" ${SHAPE}/><line x1="150" y1="20" x2="150" y2="130" stroke="#14532D" stroke-dasharray="5 4"/><rect x="150" y="120" width="10" height="10" fill="none" stroke="#14532D"/>` + T(120, 150, `${b} ${u}`, 'text-anchor="middle"') + T(144, 82, `${h} ${u}`, 'text-anchor="end"'), `Triangle with base ${b} and height ${h}`); }
  function figPara(b, h, s, u) { return svg(260, 160, `<polygon points="30,130 190,130 230,30 70,30" ${SHAPE}/><line x1="190" y1="30" x2="190" y2="130" stroke="#14532D" stroke-dasharray="5 4"/><rect x="180" y="120" width="10" height="10" fill="none" stroke="#14532D"/>` + T(110, 150, `${b} ${u}`, 'text-anchor="middle"') + T(184, 88, `${h} ${u}`, 'text-anchor="end"') + T(42, 80, `${s} ${u}`, 'text-anchor="end"'), `Parallelogram`); }
  function figL(L, W, a, b) { return svg(260, 170, `<polygon points="40,20 150,20 150,80 210,80 210,140 40,140" ${SHAPE}/>` + T(125, 160, `${L} cm`, 'text-anchor="middle"') + T(8, 84, `${W} cm`) + T(95, 14, `${L - a} cm`, 'text-anchor="middle"') + T(156, 54, `${b} cm`), `L-shape`); }
  function figPlane(points) {
    const s = 14, c = 110, size = 220; let g = "";
    for (let i = -6; i <= 6; i++) { g += `<line x1="${c + i * s}" y1="${c - 6 * s}" x2="${c + i * s}" y2="${c + 6 * s}" stroke="#E2E8E0"/><line x1="${c - 6 * s}" y1="${c + i * s}" x2="${c + 6 * s}" y2="${c + i * s}" stroke="#E2E8E0"/>`; }
    g += `<line x1="${c - 6.5 * s}" y1="${c}" x2="${c + 6.5 * s}" y2="${c}" stroke="#10301C" stroke-width="1.5"/><line x1="${c}" y1="${c - 6.5 * s}" x2="${c}" y2="${c + 6.5 * s}" stroke="#10301C" stroke-width="1.5"/>`;
    g += T(c + 6.3 * s, c - 4, "x", 'font-style="italic"') + T(c + 4, c - 6.2 * s, "y", 'font-style="italic"');
    points.forEach(p => { g += `<circle cx="${c + p[0] * s}" cy="${c - p[1] * s}" r="4.5" fill="#16A34A"/>` + T(c + p[0] * s + (p[0] > 3 ? -8 : 7), c - p[1] * s - 7, p[2], `font-weight="700"${p[0] > 3 ? ' text-anchor="end"' : ""}`); });
    return svg(size, size, g, "Cartesian plane");
  }
  // parallel lines cut by a transversal, angles a–h
  const ANG_POS = { a: [119, 43], b: [148, 40], c: [124, 68], d: [166, 69], e: [180, 123], f: [208, 120], g: [186, 149], h: [226, 149] };
  function figParallel() {
    let g = `<line x1="20" y1="50" x2="300" y2="50" stroke="#10301C" stroke-width="2"/><line x1="20" y1="130" x2="300" y2="130" stroke="#10301C" stroke-width="2"/>`;
    g += `<line x1="110" y1="10" x2="230" y2="170" stroke="#16A34A" stroke-width="2"/>`;
    g += `<path d="M60 46 l6 4 l-6 4" fill="none" stroke="#10301C"/><path d="M60 126 l6 4 l-6 4" fill="none" stroke="#10301C"/>`;
    Object.entries(ANG_POS).forEach(([k, p]) => { g += T(p[0], p[1], k, 'font-weight="700" font-style="italic"'); });
    return svg(320, 180, g, "Two parallel lines cut by a transversal, with angles a to h");
  }
  function figStem(vals) {
    const by = {}; vals.slice().sort((a, b) => a - b).forEach(v => { const s = Math.floor(v / 10); (by[s] = by[s] || []).push(v % 10); });
    const stems = Object.keys(by).map(Number); const lo = Math.min(...stems), hi = Math.max(...stems);
    let rows = ""; for (let s = lo; s <= hi; s++) rows += `<tr><td class="st">${s}</td><td>${(by[s] || []).join("&nbsp;&nbsp;")}</td></tr>`;
    const ex = vals[0]; return `<table class="stemleaf"><tr><th>Stem</th><th>Leaf</th></tr>${rows}</table><p class="muted" style="margin:4px 0 0;font-size:12px">Key: ${Math.floor(ex / 10)} | ${ex % 10} = ${ex}</p>`;
  }
  function figDots(counts, lo, label) {
    const n = counts.length, w = 34 * n + 40, maxc = Math.max(...counts), h = 40 + maxc * 16 + 20;
    let g = `<line x1="20" y1="${h - 30}" x2="${w - 20}" y2="${h - 30}" stroke="#10301C" stroke-width="1.5"/>`;
    counts.forEach((c, i) => { const x = 37 + i * 34; g += `<line x1="${x}" y1="${h - 34}" x2="${x}" y2="${h - 26}" stroke="#10301C"/>` + T(x, h - 12, String(lo + i), 'text-anchor="middle"'); for (let k = 0; k < c; k++) g += `<circle cx="${x}" cy="${h - 42 - k * 16}" r="6" fill="#16A34A"/>`; });
    return svg(w, h, g, label) + `<p class="muted" style="margin:2px 0 0;font-size:12px;text-align:center">${label}</p>`;
  }
  function figTable(xs, ys) { return `<table class="tbtable"><tr><th>x</th>${xs.map(x => `<td>${N(x)}</td>`).join("")}</tr><tr><th>y</th>${ys.map(y => `<td>${N(y)}</td>`).join("")}</tr></table>`; }

  /* ---------- extra Year 8 helpers ---------- */
  const box = (t, c) => `<div style="border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:${c || "var(--surface-2)"}">${t}</div>`;
  const grid = (items, cols) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(${cols || 150}px,1fr));gap:8px;margin:6px 0 12px">${items.join("")}</div>`;
  const eg = t => `<div class="ex">${t}</div>`;
  const term = (c, v) => (c === 1 ? "" : c === -1 ? "−" : N(c)) + v;
  const lin = (a, b, v) => { v = v || "x"; let s = a === 0 ? "" : a === 1 ? v : a === -1 ? "−" + v : N(a) + v; if (b) s += s ? (b > 0 ? " + " + N(b) : " − " + N(-b)) : N(b); return s || "0"; };
  const pw = (b, e) => e === 1 ? String(b) : b + sup(e);
  const r1 = x => Math.round(x * 10) / 10;
  const f1 = x => r1(x).toFixed(1);
  function figTrap(a, b, h) { return svg(260, 150, `<polygon points="40,125 220,125 175,30 85,30" ${SHAPE}/><line x1="85" y1="30" x2="85" y2="125" stroke="#14532D" stroke-dasharray="5 4"/>` + T(130, 22, `${a} cm`, 'text-anchor="middle"') + T(130, 143, `${b} cm`, 'text-anchor="middle"') + T(80, 82, `${h} cm`, 'text-anchor="end"'), "Trapezium"); }
  function figKite(x, y) { return svg(220, 180, `<polygon points="110,15 175,70 110,165 45,70" ${SHAPE}/><line x1="110" y1="15" x2="110" y2="165" stroke="#14532D" stroke-dasharray="5 4"/><line x1="45" y1="70" x2="175" y2="70" stroke="#14532D" stroke-dasharray="5 4"/>` + T(116, 120, `${x} cm`) + T(140, 64, `${y} cm`), "Kite with diagonals"); }
  function figRight(a, b, c) { return svg(240, 160, `<polygon points="40,130 200,130 40,30" ${SHAPE}/><rect x="40" y="120" width="10" height="10" fill="none" stroke="#14532D"/>` + T(120, 150, a, 'text-anchor="middle"') + T(34, 84, b, 'text-anchor="end"') + T(128, 72, c), "Right-angled triangle"); }
  function figLine(m, c) {
    const s = 14, o = 110; let g = "";
    for (let i = -6; i <= 6; i++) g += `<line x1="${o + i * s}" y1="${o - 6 * s}" x2="${o + i * s}" y2="${o + 6 * s}" stroke="#E2E8E0"/><line x1="${o - 6 * s}" y1="${o + i * s}" x2="${o + 6 * s}" y2="${o + i * s}" stroke="#E2E8E0"/>`;
    g += `<line x1="${o - 6.5 * s}" y1="${o}" x2="${o + 6.5 * s}" y2="${o}" stroke="#10301C" stroke-width="1.5"/><line x1="${o}" y1="${o - 6.5 * s}" x2="${o}" y2="${o + 6.5 * s}" stroke="#10301C" stroke-width="1.5"/>`;
    const pts = []; for (let x = -6; x <= 6; x += 0.05) { const y = m * x + c; if (y >= -6 && y <= 6) pts.push([x, y]); }
    if (pts.length > 1) { const a = pts[0], b = pts[pts.length - 1]; g += `<line x1="${o + a[0] * s}" y1="${o - a[1] * s}" x2="${o + b[0] * s}" y2="${o - b[1] * s}" stroke="#16A34A" stroke-width="3"/>`; }
    for (let i = -6; i <= 6; i += 2) if (i) g += T(o + i * s, o + 12, String(i).replace("-", "−"), 'text-anchor="middle" font-size="10"') + T(o - 4, o - i * s + 3, String(i).replace("-", "−"), 'text-anchor="end" font-size="10"');
    return svg(220, 220, g, "Graph of a straight line");
  }
  const twoWay = (rows, cols, data) => `<table class="tbtable"><tr><th></th>${cols.map(c => `<th>${c}</th>`).join("")}<th>Total</th></tr>${rows.map((r, i) => `<tr><th>${r}</th>${data[i].map(v => `<td>${v}</td>`).join("")}<td>${data[i].reduce((p, q) => p + q, 0)}</td></tr>`).join("")}<tr><th>Total</th>${cols.map((_, j) => `<td>${data.reduce((p, r) => p + r[j], 0)}</td>`).join("")}<td>${data.flat().reduce((p, q) => p + q, 0)}</td></tr></table>`;
  const steps = arr => `<ol style="text-align:left;margin:4px 0 0;padding-left:22px">${arr.map(s => `<li style="margin:2px 0">${s}</li>`).join("")}</ol>`;
  const dur = m => `${Math.floor(m / 60)} h ${m % 60} min`;
  const t24 = m => String(Math.floor(m / 60) % 24).padStart(2, "0") + String(m % 60).padStart(2, "0");
  const t12 = m => { const h = Math.floor(m / 60) % 24, mm = String(m % 60).padStart(2, "0"); return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${h < 12 ? "am" : "pm"}`; };
  const flow = st => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:8px 0 12px">${st.map((s, i) => `<span style="background:var(--accent-soft);border:1.5px solid var(--accent);border-radius:99px;padding:5px 12px;font-weight:600;font-size:13px">${s}</span>${i < st.length - 1 ? '<span aria-hidden="true">→</span>' : ""}`).join("")}</div>`;
  /* ---------- extra Year 9 helpers ---------- */
  const supN = n => n < 0 ? "⁻" + sup(-n) : sup(n);
  const pwN = (b, e) => e === 1 ? String(b) : b + supN(e);
  const mono = (k, v, e) => e === 0 ? N(k) : (k === 1 ? "" : k === -1 ? "−" : N(k)) + pwN(v, e);
  const quad = (a, b, c, v) => { v = v || "x"; let s = (a === 1 ? "" : a === -1 ? "−" : N(a)) + v + "²"; if (b) s += (b > 0 ? " + " : " − ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + v; if (c) s += (c > 0 ? " + " : " − ") + Math.abs(c); return s; };
  const fac = (p, v) => { v = v || "x"; return p > 0 ? `(${v} + ${p})` : `(${v} − ${-p})`; };
  const nz = (a, b) => { let x; do { x = R(a, b); } while (x === 0); return x; };
  const D2R = Math.PI / 180;
  const sinD = d => Math.sin(d * D2R), cosD = d => Math.cos(d * D2R), tanD = d => Math.tan(d * D2R);
  const cm1 = x => f1(x) + " cm";
  const comma = n => Math.round(n).toLocaleString("en-AU");
  const uniq = (correct, arr) => arr.filter((x, i, a) => x !== correct && a.indexOf(x) === i);
  function bank(items) { return () => { const [q, a, ws, w] = P(items); return txtQ(q, a, ws, w); }; }
  function figTrig(adj, opp, hyp) {
    return svg(300, 160, `<g transform="translate(50,0)"><polygon points="40,130 210,130 40,30" ${SHAPE}/><rect x="40" y="120" width="10" height="10" fill="none" stroke="#14532D"/><path d="M188 130 A22 22 0 0 1 191 119" fill="none" stroke="#14532D" stroke-width="1.5"/>` +
      T(181, 125, "θ", 'font-style="italic" text-anchor="end"') + T(125, 150, adj, 'text-anchor="middle"') + T(34, 84, opp, 'text-anchor="end"') + T(132, 70, hyp) + `</g>`, "Right-angled triangle with angle θ");
  }
  function figCyl(r, h, u) {
    return svg(210, 190, `<path d="M45 40 V150 A55 15 0 0 0 155 150 V40" ${SHAPE}/><ellipse cx="100" cy="40" rx="55" ry="15" ${SHAPE}/><line x1="100" y1="40" x2="155" y2="40" stroke="#14532D" stroke-dasharray="4 3"/>` +
      T(128, 34, `${r} ${u}`, 'text-anchor="middle" font-size="12"') + T(162, 100, `${h} ${u}`), "Cylinder");
  }
  function figBox(l, w, h, u) {
    return svg(260, 175, `<polygon points="30,60 170,60 170,150 30,150" ${SHAPE}/><polygon points="30,60 80,25 220,25 170,60" fill="#BBF7D0" stroke="#14532D" stroke-width="2"/><polygon points="170,60 220,25 220,115 170,150" fill="#86EFAC" stroke="#14532D" stroke-width="2"/>` +
      T(100, 168, `${l} ${u}`, 'text-anchor="middle"') + T(24, 110, `${h} ${u}`, 'text-anchor="end"') + T(203, 148, `${w} ${u}`), "Rectangular prism");
  }

  const chapters = [];
  const add = c => chapters.push(c);
  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [20, 21, 29]];

  /* ===================== NUMBER ===================== */
  const SURDS = [[12, 2, 3], [18, 3, 2], [20, 2, 5], [27, 3, 3], [32, 4, 2], [45, 3, 5], [48, 4, 3], [50, 5, 2], [72, 6, 2], [75, 5, 3], [8, 2, 2], [28, 2, 7], [98, 7, 2], [63, 3, 7], [80, 4, 5]];
  add({ id: "m9n1", unit: "Number", code: "VC2M9N01", icon: "♾️", title: "Real numbers and surds",
    learn: ["Rational and irrational numbers", "The real number line", "Estimating square roots", "Simplifying surds like √12 = 2√3"],
    html: `<h3>The real number system</h3>${grid([box("<b>Rational</b><br>Can be written as a fraction a/b of integers: 3, −2, 0.75, ⅓, 0.666…"), box("<b>Irrational</b><br>Can't be written as a fraction. The decimal never ends and never repeats: π, √2, √5")], 200)}
      <p>Rational and irrational numbers together make the <b>real numbers</b>. Every real number has a spot on the number line.</p>
      <h3>Estimating square roots</h3><p>√40 is between √36 = 6 and √49 = 7, and closer to 6. So √40 ≈ 6.3.</p>
      <h3>Surds</h3><p>A <b>surd</b> is a square root that's irrational, like √3. To simplify, find the biggest <b>perfect square</b> factor.</p>
      ${eg("√12 = √(4 × 3) = √4 × √3 = 2√3 &nbsp;·&nbsp; √50 = √(25 × 2) = 5√2")}
      <div class="tip">💡 Perfect squares to know: 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</div>`,
    gens: [
      () => { let n; do { n = R(2, 99); } while (Number.isInteger(Math.sqrt(n))); const s = R(2, 12) ** 2; return txtQ("Which of these numbers is irrational?", `√${n}`, [`√${s}`, `${R(1, 9)}/${R(2, 9)}`, `0.${R(1, 9)}${R(1, 9)}`, `−${R(2, 20)}`], `√${n} isn't a perfect square, so its decimal never ends or repeats. √${s} = ${Math.sqrt(s)}, which is rational.`); },
      () => { let n; do { n = R(5, 150); } while (Number.isInteger(Math.sqrt(n))); const k = Math.floor(Math.sqrt(n)); return txtQ(`Between which two whole numbers does √${n} lie?`, `${k} and ${k + 1}`, uniq(`${k} and ${k + 1}`, [`${k - 1} and ${k}`, `${k + 1} and ${k + 2}`, `${Math.floor(n / 2)} and ${Math.floor(n / 2) + 1}`, `${k + 2} and ${k + 3}`, `${k * k} and ${(k + 1) ** 2}`]), `${k}² = ${k * k} and ${k + 1}² = ${(k + 1) ** 2}. ${n} is between them, so √${n} is between ${k} and ${k + 1}.`); },
      () => { const [n, k, m] = P(SURDS); return txtQ(`Simplify √${n}.`, `${k}√${m}`, uniq(`${k}√${m}`, [`${m}√${k}`, `${k * k}√${m}`, `${k + 1}√${m}`, `${k}√${m * 2}`]), `√${n} = √(${k * k} × ${m}) = √${k * k} × √${m} = ${k}√${m}.`); },
      () => { let n; do { n = R(10, 99); } while (Number.isInteger(Math.sqrt(n))); const r = Math.sqrt(n); return txtQ(`Which is the best estimate of √${n}?`, f1(r), uniq(f1(r), [f1(n / 2), f1(r + 1), f1(r - 1), f1(r + 2)]), `${Math.floor(r)}² = ${Math.floor(r) ** 2} and ${Math.ceil(r)}² = ${Math.ceil(r) ** 2}, so √${n} ≈ ${f1(r)}.`); },
      () => { const d = P([3, 6, 7, 9, 11]), nn = R(1, d - 1), rec = (nn / d).toFixed(4).slice(0, 6) + "…"; return txtQ("Which of these numbers is rational?", rec + " (repeating)", ["π", "√2", "√7"], `A repeating decimal can be written as a fraction (here ${frI(nn, d)}), so it's rational. π, √2 and √7 are irrational.`); },
      () => { const a = R(2, 9) ** 2, b = R(2, 9); return numQ(`Work out √${a} × √${b * b}.`, Math.sqrt(a) * b, `√${a} = ${Math.sqrt(a)} and √${b * b} = ${b}, so ${Math.sqrt(a)} × ${b} = ${Math.sqrt(a) * b}.`, [a * b, Math.sqrt(a) + b, a + b * b]); }
    ] });

  /* ===================== ALGEBRA ===================== */
  add({ id: "m9a1", unit: "Algebra", code: "VC2M9A01", icon: "🔢", title: "Index laws with numbers and letters",
    learn: ["Multiplying and dividing terms with coefficients", "Power of a product", "Zero and negative indices", "Writing answers with positive indices"],
    html: `<h3>Recap of the laws</h3><table class="tbtable"><tr><th>Multiply</th><td>add indices</td><td>x³ × x⁴ = x⁷</td></tr><tr><th>Divide</th><td>subtract indices</td><td>x⁸ ÷ x³ = x⁵</td></tr><tr><th>Power of a power</th><td>multiply indices</td><td>(x²)⁵ = x¹⁰</td></tr><tr><th>Zero index</th><td>= 1</td><td>x⁰ = 1</td></tr><tr><th>Negative index</th><td>flip it</td><td>x⁻³ = 1/x³</td></tr></table>
      <h3>With coefficients</h3><p>Deal with the numbers first, then the letters.</p>${eg("3x² × 4x⁵ = 12x⁷ &nbsp;·&nbsp; 20a⁶ ÷ 5a² = 4a⁴")}
      <h3>Power of a product</h3><p>Everything inside the brackets gets the power.</p>${eg("(2x³)⁴ = 2⁴ × x¹² = 16x¹²")}
      <h3>Negative indices</h3><p>A negative index means 'one over'.</p>${eg("2⁻³ = 1/2³ = 1/8 &nbsp;·&nbsp; x⁻⁴ = 1/x⁴")}
      <div class="tip">💡 Watch the brackets: 5x⁰ = 5 × 1 = 5, but (5x)⁰ = 1.</div>`,
    gens: [
      () => { const a = R(2, 9), b = R(2, 9), m = R(2, 7), n = R(2, 7), v = P(["x", "a", "m", "y"]); const c = mono(a * b, v, m + n); return txtQ(`Simplify ${mono(a, v, m)} × ${mono(b, v, n)}.`, c, uniq(c, [mono(a + b, v, m + n), mono(a * b, v, m * n), mono(a * b, v, m + n + 1), mono(a * b + 1, v, m + n)]), `Multiply the numbers: ${a} × ${b} = ${a * b}. Add the indices: ${m} + ${n} = ${m + n}.`); },
      () => { const b = R(2, 6), k = R(2, 6), a = b * k, n = R(2, 5), m = n + R(1, 6), v = P(["x", "a", "p"]); const c = mono(k, v, m - n); return txtQ(`Simplify ${mono(a, v, m)} ÷ ${mono(b, v, n)}.`, c, uniq(c, [mono(a - b, v, m - n), mono(k, v, m + n), mono(a * b, v, m - n), mono(k, v, m - n + 1)]), `Divide the numbers: ${a} ÷ ${b} = ${k}. Subtract the indices: ${m} − ${n} = ${m - n}.`); },
      () => { const k = R(2, 3), m = R(2, 4), n = R(2, 3), v = P(["x", "y", "a"]); const c = mono(k ** n, v, m * n); return txtQ(`Simplify (${mono(k, v, m)})${sup(n)}.`, c, uniq(c, [mono(k, v, m * n), mono(k * n, v, m * n), mono(k ** n, v, m + n), mono(k ** n, v, m * n + 1)]), `Raise everything to the power ${n}: ${k}${sup(n)} = ${k ** n} and (${v}${sup(m)})${sup(n)} = ${v}${sup(m * n)}.`); },
      () => { const b = P([2, 3, 4, 5, 10]), n = b === 10 ? R(1, 3) : R(1, 3); const val = b ** n; return txtQ(`Write ${b}${supN(-n)} as a fraction.`, `1/${val}`, uniq(`1/${val}`, [`−${val}`, `1/${b * n}`, `−1/${val}`, `${val}`]), `A negative index means one over: ${b}${supN(-n)} = 1/${b}${sup(n)} = 1/${val}.`); },
      () => { const v = P(["x", "a", "m"]), n = R(2, 9); return txtQ(`Write ${v}${supN(-n)} with a positive index.`, `1/${pwN(v, n)}`, [`−${pwN(v, n)}`, pwN(v, n), `−1/${pwN(v, n)}`], `${v}${supN(-n)} = 1/${pwN(v, n)}. A negative index doesn't make the answer negative.`); },
      () => { const k = R(2, 9), v = P(["x", "y"]); return R(0, 1) ? numQ(`Simplify ${k}${v}${sup(0)} (where ${v} ≠ 0).`, k, `Only the ${v} has the power 0: ${k} × ${v}${sup(0)} = ${k} × 1 = ${k}.`, [1, 0, k + 1]) : numQ(`Simplify (${k}${v})${sup(0)} (where ${v} ≠ 0).`, 1, `The whole bracket is to the power 0, so it equals 1.`, [k, 0, k + 1]); },
      () => { const m = R(2, 6), v = P(["x", "a"]); let n; do { n = R(2, 6); } while (n === m); const c = pwN(v, m - n === 0 ? 0 : m - n); const ans = m === n ? "1" : (m - n > 0 ? pwN(v, m - n) : `1/${pwN(v, n - m)}`); return txtQ(`Simplify ${pwN(v, m)} × ${pwN(v, -n)}.`, ans, uniq(ans, [pwN(v, m + n), pwN(v, -m * n), m - n > 0 ? `1/${pwN(v, m - n)}` : pwN(v, n - m), pwN(v, m * n)]), `Add the indices: ${m} + (−${n}) = ${N(m - n)}${m - n < 0 ? `, and ${pwN(v, m - n)} = ${ans}` : ""}.`); }
    ] });

  add({ id: "m9a2", unit: "Algebra", code: "VC2M9A02", icon: "✖️", title: "Expanding binomial products",
    learn: ["Expanding (x + a)(x + b)", "Perfect squares (x + a)²", "Difference of two squares", "Expanding with a coefficient on x"],
    html: `<h3>Every term times every term</h3><p>A <b>binomial</b> has two terms, like x + 3. To expand (x + 2)(x + 5), multiply each term in the first bracket by each term in the second.</p>
      ${eg("(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10")}
      <p>Shortcut for (x + a)(x + b): <b>x² + (a + b)x + ab</b>.</p>
      <h3>Perfect squares</h3>${eg("(x + 4)² = (x + 4)(x + 4) = x² + 8x + 16")}<p>(x + a)² = x² + 2ax + a². It is <b>not</b> x² + a².</p>
      <h3>Difference of two squares</h3>${eg("(x + 6)(x − 6) = x² − 6x + 6x − 36 = x² − 36")}<p>The middle terms cancel out.</p>
      <h3>With a coefficient</h3>${eg("(2x + 1)(x + 3) = 2x² + 6x + x + 3 = 2x² + 7x + 3")}
      <div class="tip">💡 Use FOIL: First, Outer, Inner, Last.</div>`,
    gens: [
      () => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a + b === 0); const c = quad(1, a + b, a * b); return txtQ(`Expand ${fac(a)}${fac(b)}.`, c, uniq(c, [quad(1, 0, a * b), quad(1, a * b, a + b), quad(1, a + b, -a * b), quad(1, a - b, a * b), quad(1, -(a + b), a * b)]), `x² + (${N(a)} + ${sgn(b)})x + (${N(a)} × ${sgn(b)}) = ${c}.`); },
      () => { const a = nz(-9, 9); const c = quad(1, 2 * a, a * a); return txtQ(`Expand ${fac(a)}².`, c, uniq(c, [quad(1, 0, a * a), quad(1, a, a * a), quad(1, 2 * a, 2 * a), quad(1, -2 * a, a * a)]), `(x + a)² = x² + 2ax + a². Here a = ${N(a)}, so it's ${c}. It is not x² + ${a * a}.`); },
      () => { const a = R(1, 12); const c = quad(1, 0, -a * a); return txtQ(`Expand (x + ${a})(x − ${a}).`, c, uniq(c, [quad(1, 0, a * a), quad(1, -2 * a, -a * a), quad(1, 2 * a, -a * a), `x² − ${2 * a}`]), `The middle terms cancel: +${a}x − ${a}x = 0. You're left with x² − ${a * a}.`); },
      () => { const k = R(2, 5), a = nz(-7, 7), b = nz(-7, 7); const c = quad(k, k * b + a, a * b); return txtQ(`Expand (${k}x ${a > 0 ? "+" : "−"} ${Math.abs(a)})${fac(b)}.`, c, uniq(c, [quad(k, a + b, a * b), quad(k, k * b + a, k * a * b), quad(k, 0, a * b), quad(k, k * a + b, a * b)]), `${k}x × x = ${k}x², ${k}x × ${sgn(b)} = ${N(k * b)}x, ${N(a)} × x = ${N(a)}x, ${N(a)} × ${sgn(b)} = ${N(a * b)}. Total: ${c}.`); },
      () => { const a = nz(-9, 9); const c = a > 0 ? `x² + ${a}x` : `x² − ${-a}x`; return txtQ(`Expand x(x ${a > 0 ? "+" : "−"} ${Math.abs(a)}).`, c, uniq(c, [`x² ${a > 0 ? "+" : "−"} ${Math.abs(a)}`, `2x ${a > 0 ? "+" : "−"} ${Math.abs(a)}`, `x ${a > 0 ? "+" : "−"} ${Math.abs(a)}x`]), `x × x = x² and x × ${sgn(a)} = ${N(a)}x.`); },
      () => { let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (a + b === 0); const x = R(2, 5), val = (x + a) * (x + b); return numQ(`If x = ${x}, what is the value of ${quad(1, a + b, a * b)}?`, val, `It equals ${fac(a)}${fac(b)}, so (${N(x + a)}) × (${N(x + b)}) = ${N(val)}.`, [x * x + a * b, (x + a) + (x + b), val + 2 * x]); }
    ] });

  add({ id: "m9a3", unit: "Algebra", code: "VC2M9A02", icon: "🧩", title: "Factorising quadratics",
    learn: ["Taking out the highest common factor", "Factorising x² + bx + c", "Difference of two squares", "Checking by expanding"],
    html: `<h3>Factorising undoes expanding</h3>${flow(["(x + 2)(x + 5)", "expand →", "x² + 7x + 10", "← factorise"])}
      <h3>1. Common factor first</h3>${eg("6x² + 9x = 3x(2x + 3)")}
      <h3>2. Monic quadratics x² + bx + c</h3><p>Find two numbers that <b>multiply to c</b> and <b>add to b</b>.</p>
      ${eg("x² + 7x + 12: 3 × 4 = 12 and 3 + 4 = 7, so (x + 3)(x + 4)")}${eg("x² − 2x − 15: −5 × 3 = −15 and −5 + 3 = −2, so (x − 5)(x + 3)")}
      <h3>3. Difference of two squares</h3>${eg("x² − 49 = (x + 7)(x − 7)")}
      <div class="tip">💡 Signs: if c is positive, both numbers have the same sign as b. If c is negative, the signs are different.</div>`,
    gens: [
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p + q === 0 || p === q); if (p > q) [p, q] = [q, p]; const c = fac(q) + fac(p); const wrongs = [fac(-q) + fac(-p), fac(p * q) + "(x + 1)", fac(q) + fac(-p), fac(-q) + fac(p)]; return txtQ(`Factorise ${quad(1, p + q, p * q)}.`, c, uniq(c, wrongs), `${N(p)} × ${sgn(q)} = ${N(p * q)} and ${N(p)} + ${sgn(q)} = ${N(p + q)}, so ${c}.`); },
      () => { const a = R(2, 12); const c = `(x + ${a})(x − ${a})`; return txtQ(`Factorise x² − ${a * a}.`, c, [`(x − ${a})²`, `(x + ${a})²`, `(x − ${a * a})(x + 1)`], `x² − ${a * a} is a difference of two squares: x² − ${a}² = (x + ${a})(x − ${a}).`); },
      () => { const h = R(2, 6), p = R(1, 5), q = R(1, 9); if (gcd(p, q) !== 1) return txtQ("Factorise 4x² + 6x.", "2x(2x + 3)", ["2(2x² + 3x)", "x(4x + 6)", "2x(2x + 6)"], "The HCF of 4x² and 6x is 2x."); const c = `${h}x(${p === 1 ? "" : p}x + ${q})`; return txtQ(`Factorise ${h * p}x² + ${h * q}x fully.`, c, uniq(c, [`${h}(${p * 1 === 1 ? "" : p}x² + ${q}x)`, `x(${h * p}x + ${h * q})`, `${h}x(${p === 1 ? "" : p}x + ${h * q})`]), `The highest common factor is ${h}x. Divide each term by it: ${h * p}x² ÷ ${h}x = ${p === 1 ? "" : p}x and ${h * q}x ÷ ${h}x = ${q}.`); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p + q === 0 || p === q); const pairs = []; const c = p * q; for (let d = 1; d <= Math.abs(c); d++) if (c % d === 0) { pairs.push([d, c / d], [-d, -c / d]); } const right = [p, q].sort((a, b) => a - b); const ans = `${N(right[0])} and ${N(right[1])}`; const ws = pairs.map(x => x.sort((a, b) => a - b)).map(x => `${N(x[0])} and ${N(x[1])}`).filter((x, i, a) => x !== ans && a.indexOf(x) === i); ws.push(`${N(-right[1])} and ${N(-right[0])}`, `${N(p + q)} and ${N(p * q)}`, `${N(right[0] - 1)} and ${N(right[1] + 1)}`); return txtQ(`Which two numbers multiply to ${N(c)} and add to ${N(p + q)}?`, ans, uniq(ans, SH(ws)).slice(0, 5), `${N(right[0])} × ${sgn(right[1])} = ${N(c)} and ${N(right[0])} + ${sgn(right[1])} = ${N(p + q)}.`); },
      () => { const h = R(2, 5); let p, q; do { p = nz(-6, 6); q = nz(-6, 6); } while (p + q === 0 || p === q); const c = `${h}${fac(p)}${fac(q)}`; return txtQ(`Factorise ${quad(h, h * (p + q), h * p * q)} fully.`, c, uniq(c, [fac(h * p) + fac(q), `${h}${fac(-p)}${fac(-q)}`, `${h}(x² ${p + q > 0 ? "+" : "−"} ${Math.abs(p + q)}x ${p * q > 0 ? "+" : "−"} ${Math.abs(p * q)})`]), `Take out the common factor ${h} first, then factorise ${quad(1, p + q, p * q)} = ${fac(p)}${fac(q)}.`); }
    ] });

  add({ id: "m9a4", unit: "Algebra", code: "VC2M9A03", icon: "⚖️", title: "Linear equations and straight lines",
    learn: ["Solving equations with variables on both sides", "Equations with brackets", "Finding x- and y-intercepts", "Sketching lines from two points"],
    html: `<h3>Variables on both sides</h3><p>Move all the x terms to one side first.</p>${eg("5x + 3 = 2x + 15 → 3x + 3 = 15 → 3x = 12 → x = 4")}
      <h3>Brackets</h3>${eg("3(x − 2) = 18 → x − 2 = 6 → x = 8")}
      <h3>Sketching a line using intercepts</h3><ul><li><b>y-intercept</b>: set x = 0</li><li><b>x-intercept</b>: set y = 0</li></ul>${eg("2x + 3y = 12: x = 0 gives y = 4; y = 0 gives x = 6. Plot (0, 4) and (6, 0) and join them.")}
      <h3>Gradient–intercept form</h3><p>In <b>y = mx + c</b>, m is the gradient and c is the y-intercept. Rearrange first if needed: 2y = 6x + 4 → y = 3x + 2.</p>
      <div class="tip">💡 Check a solution by substituting it back into the original equation.</div>`,
    gens: [
      () => { const x0 = nz(-8, 9); let a, c; do { a = R(2, 9); c = R(1, 8); } while (a === c); const b = R(-10, 15), d = (a - c) * x0 + b; return numQ(`Solve ${lin(a, b)} = ${lin(c, d)}.`, x0, `${a}x − ${c}x = ${N(d)} − ${sgn(b)} → ${N(a - c)}x = ${N(d - b)} → x = ${N(x0)}.`, [-x0, x0 + 1, (d + b) / (a - c), (d - b) / (a + c)], { allowNeg: true }); },
      () => { const a = R(2, 7), b = nz(-6, 6), x0 = nz(-6, 9), c = a * (x0 + b); return numQ(`Solve ${a}(x ${b > 0 ? "+" : "−"} ${Math.abs(b)}) = ${N(c)}.`, x0, `Divide by ${a}: x ${b > 0 ? "+" : "−"} ${Math.abs(b)} = ${N(c / a)}, so x = ${N(x0)}.`, [c / a + b, c - b, x0 + 1, -x0], { allowNeg: true }); },
      () => { const m = nz(-5, 5), x0 = nz(-6, 6), c = -m * x0; if (c === 0) return numQ("What is the x-intercept of y = 2x − 8?", 4, "Set y = 0: 2x − 8 = 0, so x = 4.", [-8, -4, 2], { allowNeg: true }); return numQ(`What is the x-intercept of y = ${lin(m, c)}?`, x0, `Set y = 0: ${lin(m, c)} = 0, so x = ${N(-c)} ÷ ${sgn(m)} = ${N(x0)}.`, [c, -x0, m], { allowNeg: true }); },
      () => { let a, b, k; do { a = R(1, 6); b = R(2, 6); k = R(1, 6); } while (a === b); const c = a * b * k; return numQ(`What is the y-intercept of ${a === 1 ? "" : a}x + ${b}y = ${c}?`, c / b, `Set x = 0: ${b}y = ${c}, so y = ${c / b}.`, [c / a, c, a, -c / b], { allowNeg: true }); },
      () => { const m = nz(-5, 5), cc = nz(-6, 6), k = R(2, 4); return numQ(`What is the gradient of the line ${k}y = ${lin(m * k, cc * k)}?`, m, `Divide everything by ${k}: y = ${lin(m, cc)}, so the gradient is ${N(m)}.`, [m * k, cc, k, -m], { allowNeg: true }); },
      () => { const m = nz(-4, 4), c = R(-5, 5), x = R(-3, 4), y = m * x + c; const ans = pt(x, y); return txtQ(`Which point lies on the line y = ${lin(m, c)}?`, ans, uniq(ans, [pt(x, y + 1), pt(y, x), pt(x, y - 2), pt(x + 1, y + m + 1)]), `Substitute x = ${N(x)}: y = ${N(m)} × ${sgn(x)} ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = ${N(y)}.`); }
    ] });

  add({ id: "m9a5", unit: "Algebra", code: "VC2M9A04", icon: "📍", title: "Gradient, midpoint and distance",
    learn: ["Gradient between two points", "Midpoint of a line segment", "Distance between two points", "Parallel lines"],
    html: `<h3>Gradient</h3>${eg("m = (y₂ − y₁) ÷ (x₂ − x₁) = rise ÷ run")}${eg("(1, 3) and (4, 9): m = (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2")}
      <h3>Midpoint</h3><p>Average the x-values and average the y-values.</p>${eg("(2, 5) and (8, 11): ((2 + 8) ÷ 2, (5 + 11) ÷ 2) = (5, 8)")}
      <h3>Distance</h3><p>It's Pythagoras on the grid.</p>${eg("d = √((x₂ − x₁)² + (y₂ − y₁)²)")}${eg("(1, 2) and (4, 6): √(3² + 4²) = √25 = 5")}
      <h3>Parallel lines</h3><p>Parallel lines have the <b>same gradient</b>. y = 3x + 1 and y = 3x − 7 are parallel.</p>
      <div class="tip">💡 Horizontal lines have gradient 0. Vertical lines have an undefined gradient.</div>`,
    gens: [
      () => { const x1 = R(-5, 5); let x2; do { x2 = R(-5, 6); } while (x2 === x1); const m = nz(-4, 4), y1 = R(-5, 5), y2 = y1 + m * (x2 - x1); return numQ(`Find the gradient of the line through ${pt(x1, y1)} and ${pt(x2, y2)}.`, m, `m = (${N(y2)} − ${sgn(y1)}) ÷ (${N(x2)} − ${sgn(x1)}) = ${N(y2 - y1)} ÷ ${sgn(x2 - x1)} = ${N(m)}.`, [-m, m + 1, (x2 - x1) / (y2 - y1), y2 - y1], { allowNeg: true }); },
      () => { const x1 = R(-6, 6), y1 = R(-6, 6), x2 = x1 + 2 * R(-5, 5), y2 = y1 + 2 * nz(-5, 5); const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ans = pt(mx, my); return txtQ(`Find the midpoint of ${pt(x1, y1)} and ${pt(x2, y2)}.`, ans, uniq(ans, [pt(x1 + x2, y1 + y2), pt(my, mx), pt((x2 - x1) / 2, (y2 - y1) / 2), pt(mx + 1, my)]), `Average each coordinate: (${N(x1)} + ${sgn(x2)}) ÷ 2 = ${N(mx)} and (${N(y1)} + ${sgn(y2)}) ÷ 2 = ${N(my)}.`); },
      () => { const [a, b, c] = P(TRIPLES.filter(t => t[2] <= 20)); const x1 = R(-4, 4), y1 = R(-4, 4), sx = P([1, -1]), sy = P([1, -1]); return numQ(`Find the distance between ${pt(x1, y1)} and ${pt(x1 + sx * a, y1 + sy * b)}.`, c, `d = √(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`, [a + b, c + 1, Math.abs(a - b), c * c]); },
      () => { const dx = R(1, 7), dy = R(1, 7); const d = Math.sqrt(dx * dx + dy * dy); if (Number.isInteger(d)) return numQ("Find the distance between (0, 0) and (3, 4).", 5, "√(3² + 4²) = √25 = 5.", [7, 6, 1]); const x1 = R(-3, 3), y1 = R(-3, 3); return txtQ(`Find the distance between ${pt(x1, y1)} and ${pt(x1 + dx, y1 + dy)}, to 1 decimal place.`, f1(d), uniq(f1(d), [(dx + dy).toFixed(1), f1(d + 0.6), f1(dx * dx + dy * dy), f1(Math.abs(d - 1.3))]), `d = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy} ≈ ${f1(d)}.`); },
      () => { const m = nz(-5, 5), c = R(-6, 6); let c2; do { c2 = R(-8, 8); } while (c2 === c); const ans = `y = ${lin(m, c2)}`; return txtQ(`Which line is parallel to y = ${lin(m, c)}?`, ans, uniq(ans, [`y = ${lin(-m, c)}`, `y = ${lin(m + 1, c)}`, `y = ${lin(c || 2, m)}`, `y = ${lin(-m, c2)}`]), `Parallel lines have the same gradient: ${N(m)}.`); },
      () => { const kind = R(0, 2), x1 = R(-4, 4), y1 = R(-4, 4), d = R(2, 6); const [p2, ans, why] = kind === 0 ? [pt(x1 + d, y1), "Zero (horizontal)", "The y-values are the same, so there's no rise."] : kind === 1 ? [pt(x1, y1 + d), "Undefined (vertical)", "The x-values are the same, so the run is 0 and you can't divide by 0."] : [pt(x1 + d, y1 + d), "Positive", "As x increases, y increases."]; return txtQ(`What kind of gradient does the line through ${pt(x1, y1)} and ${p2} have?`, ans, uniq(ans, ["Zero (horizontal)", "Undefined (vertical)", "Positive", "Negative"]), why); }
    ] });

  add({ id: "m9a6", unit: "Algebra", code: "VC2M9A05", icon: "🌈", title: "Quadratic graphs and equations",
    learn: ["What a parabola looks like", "Intercepts and the axis of symmetry", "The null factor law", "Solving monic quadratics"],
    html: `<h3>Parabolas</h3><p>The graph of a quadratic like y = x² is a <b>parabola</b>: a U-shaped curve.</p>${grid([box("<b>y = x² + …</b><br>Positive x² term: opens <b>upwards</b> ∪, with a minimum turning point"), box("<b>y = −x² + …</b><br>Negative x² term: opens <b>downwards</b> ∩, with a maximum turning point")], 200)}
      <h3>Key features of y = (x − 2)(x − 6)</h3><ul><li><b>x-intercepts</b> (roots): x = 2 and x = 6</li><li><b>Axis of symmetry</b>: halfway between them, x = 4</li><li><b>y-intercept</b>: set x = 0: (−2)(−6) = 12</li></ul>
      <h3>Null factor law</h3><p>If two things multiply to 0, at least one of them is 0.</p>${eg("(x − 3)(x + 5) = 0 → x − 3 = 0 or x + 5 = 0 → x = 3 or x = −5")}
      <h3>Solving by factorising</h3>${eg("x² − x − 12 = 0 → (x − 4)(x + 3) = 0 → x = 4 or x = −3")}
      <div class="tip">💡 The signs flip: (x + 5) = 0 gives x = −5.</div>`,
    gens: [
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q); const [lo, hi] = [p, q].sort((a, b) => a - b); const ans = `x = ${N(lo)} or x = ${N(hi)}`; return txtQ(`Solve ${fac(-p)}${fac(-q)} = 0.`, ans, uniq(ans, [`x = ${N(-hi)} or x = ${N(-lo)}`, `x = ${N(lo)} only`, `x = ${N(p * q)}`, `x = ${N(hi)} only`]), `Null factor law: ${fac(-p)} = 0 gives x = ${N(p)}, and ${fac(-q)} = 0 gives x = ${N(q)}.`); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p + q === 0); const [lo, hi] = [p, q].sort((a, b) => a - b); const ans = `x = ${N(lo)} or x = ${N(hi)}`; return txtQ(`Solve ${quad(1, -(p + q), p * q)} = 0.`, ans, uniq(ans, [`x = ${N(-hi)} or x = ${N(-lo)}`, `x = ${N(p * q)} or x = ${N(-(p + q))}`, `x = ${N(lo)} only`]), `Factorise: ${fac(-p)}${fac(-q)} = 0, so x = ${N(p)} or x = ${N(q)}.`); },
      () => { let p, q; do { p = R(-8, 8); q = R(-8, 8); } while (p === q || (p + q) % 2 !== 0); const ax = (p + q) / 2, ans = `x = ${N(ax)}`; return txtQ(`What is the axis of symmetry of y = ${fac(-p)}${fac(-q)}?`, ans, uniq(ans, [`x = ${N(-ax)}`, `x = ${N(p + q)}`, `x = ${N(p * q)}`, `x = ${N(ax + 1)}`, `x = ${N(ax - 1)}`, `x = ${N(p)}`]), `The roots are x = ${N(p)} and x = ${N(q)}. Halfway: (${N(p)} + ${sgn(q)}) ÷ 2 = ${N(ax)}.`); },
      () => { const b = nz(-9, 9), c = nz(-12, 12); return numQ(`What is the y-intercept of y = ${quad(1, b, c)}?`, c, `Set x = 0: y = 0 + 0 ${c > 0 ? "+" : "−"} ${Math.abs(c)} = ${N(c)}.`, [b, -c, 1], { allowNeg: true }); },
      () => { const r = R(2, 12), k = r * r; const ans = `x = ${r} or x = −${r}`; return txtQ(`Solve x² = ${k}.`, ans, [`x = ${r} only`, `x = ${k} or x = −${k}`, `x = ${k / 2}`], `x = ±√${k} = ±${r}. Both ${r}² and (−${r})² equal ${k}.`); },
      () => { const a = P([1, -1, 2, -2, 3, -3]), b = R(-5, 5), c = R(-5, 5); const up = a > 0; return txtQ(`Which way does the parabola y = ${quad(a, b, c)} open?`, up ? "Upwards (∪), with a minimum turning point" : "Downwards (∩), with a maximum turning point", [up ? "Downwards (∩), with a maximum turning point" : "Upwards (∪), with a minimum turning point", "It's a straight line, so it doesn't open", "Sideways, to the right"], `The x² coefficient is ${N(a)}, which is ${up ? "positive" : "negative"}.`); }
    ] });

  add({ id: "m9a7", unit: "Algebra", code: "VC2M9A06", icon: "🏦", title: "Simple interest and modelling change",
    learn: ["The simple interest formula I = Prt", "Finding the total amount", "Finding the rate or time", "Choosing linear or quadratic models"],
    html: `<h3>Simple interest</h3><p>With <b>simple interest</b>, you earn the same amount of interest every year.</p>${eg("I = P × r × t")}
      <ul><li><b>P</b> = principal (the amount invested or borrowed)</li><li><b>r</b> = interest rate per year, as a decimal (5% = 0.05)</li><li><b>t</b> = time in years</li></ul>
      ${eg("$4000 at 5% p.a. for 3 years: I = 4000 × 0.05 × 3 = $600. Total = $4600.")}
      <h3>Working backwards</h3><p>Rearrange: r = I ÷ (P × t) and t = I ÷ (P × r).</p>
      <h3>Modelling change</h3>${grid([box("<b>Linear</b><br>Changes by the same amount each step: simple interest, a phone plan, a taxi fare"), box("<b>Quadratic</b><br>Curved, with a highest or lowest point: a thrown ball, the area of a square as its side grows")], 200)}
      <div class="tip">💡 Simple interest makes a straight-line graph, because the same interest is added every year.</div>`,
    gens: [
      () => { const P0 = R(2, 40) * 500, r = R(2, 8), t = R(1, 6), I = P0 * r / 100 * t; return txtQ(`Find the simple interest on $${comma(P0)} at ${r}% p.a. for ${t} year${t > 1 ? "s" : ""}.`, money(I), uniq(money(I), [money(I + P0), money(P0 * r / 100), money(P0 * r * t), money(I * 2)]), `I = ${comma(P0)} × ${r / 100} × ${t} = ${money(I)}.`); },
      () => { const P0 = R(2, 40) * 500, r = R(2, 8), t = R(2, 6), I = P0 * r / 100 * t; return txtQ(`$${comma(P0)} is invested at ${r}% p.a. simple interest for ${t} years. What is the total amount at the end?`, money(P0 + I), uniq(money(P0 + I), [money(I), money(P0 + I / t), money(P0 * Math.pow(1 + r / 100, t)), money(P0 + 2 * I)]), `I = ${comma(P0)} × ${r / 100} × ${t} = ${money(I)}. Total = ${money(P0)} + ${money(I)} = ${money(P0 + I)}.`); },
      () => { const P0 = R(2, 20) * 1000, r = R(2, 9), t = R(2, 5), I = P0 * r / 100 * t; return numQ(`An investment of $${comma(P0)} earns $${comma(I)} simple interest over ${t} years. What is the interest rate per year?`, r, `r = I ÷ (P × t) = ${comma(I)} ÷ (${comma(P0)} × ${t}) = ${r / 100} = ${r}%.`, [r * t, r + 1, I / P0 * 100], { fmt: x => N(x) + "%" }); },
      () => { const P0 = R(2, 20) * 1000, r = R(2, 9), t = R(2, 8), I = P0 * r / 100 * t; return numQ(`How many years does it take $${comma(P0)} at ${r}% p.a. simple interest to earn $${comma(I)}?`, t, `t = I ÷ (P × r) = ${comma(I)} ÷ (${comma(P0)} × ${r / 100}) = ${t}.`, [t + 1, t * 2, r], { fmt: x => N(x) + " years" }); },
      () => { const c = R(4, 12) * 10, m = R(6, 15) * 5, h = R(2, 6); return txtQ(`A plumber charges a $${c} call-out fee plus $${m} per hour. What is the cost of a ${h}-hour job?`, money(c + m * h), uniq(money(c + m * h), [money((c + m) * h), money(c * h + m), money(m * h), money(c + m)]), `Cost = ${c} + ${m} × ${h} = ${money(c + m * h)}. This is a linear model.`); },
      bank([
        ["Which model best fits the height of a ball thrown into the air over time?", "Quadratic", ["Linear", "Constant", "It can't be modelled"], "The ball goes up, reaches a highest point, then comes down: a parabola."],
        ["Which model best fits the total simple interest earned over time?", "Linear", ["Quadratic", "Constant", "It can't be modelled"], "The same interest is added each year, so it's a straight line."],
        ["Which model best fits the area of a square as its side length increases?", "Quadratic", ["Linear", "Constant", "It can't be modelled"], "A = s², so the area grows as a quadratic."],
        ["A taxi charges $4 to start plus $2.50 per km. Which model fits the total fare?", "Linear", ["Quadratic", "Constant", "It can't be modelled"], "The fare goes up by the same amount for every km."]
      ])
    ] });

  /* ===================== MEASUREMENT ===================== */
  add({ id: "m9m1", unit: "Measurement", code: "VC2M9M01", icon: "📦", title: "Surface area of prisms and cylinders",
    learn: ["What surface area is", "Rectangular prisms and cubes", "Triangular prisms", "Cylinders"],
    html: `<h3>Surface area</h3><p><b>Surface area</b> (SA) is the total area of all the faces of a 3D object. Imagine unfolding it into a flat <b>net</b>.</p>
      <h3>Rectangular prism</h3>${figBox("l", "w", "h", "")}${eg("SA = 2(lw + lh + wh)")}<p>A cube with side s: SA = 6s².</p>
      <h3>Triangular prism</h3><p>Add the two triangle ends and the three rectangles.</p>
      <h3>Cylinder</h3>${figCyl("r", "h", "")}<p>Two circles plus a curved rectangle that wraps around.</p>${eg("SA = 2πr² + 2πrh")}${eg("r = 3, h = 10, π ≈ 3.14: 2(3.14)(9) + 2(3.14)(3)(10) = 56.52 + 188.4 = 244.92 cm²")}
      <div class="tip">💡 A can label only covers the curved surface: 2πrh.</div>`,
    gens: [
      () => { const l = R(2, 12), w = R(2, 10), h = R(2, 10); return numQ("Find the surface area of this rectangular prism.", 2 * (l * w + l * h + w * h), `SA = 2(${l}×${w} + ${l}×${h} + ${w}×${h}) = 2(${l * w} + ${l * h} + ${w * h}) = ${2 * (l * w + l * h + w * h)} cm².`, [l * w * h, l * w + l * h + w * h, 2 * (l * w + l * h)], { fmt: unit("cm²"), fig: figBox(l, w, h, "cm") }); },
      () => { const s = R(2, 12); return numQ(`Find the surface area of a cube with side length ${s} cm.`, 6 * s * s, `A cube has 6 square faces: 6 × ${s}² = ${6 * s * s} cm².`, [s ** 3, 4 * s * s, 6 * s], { fmt: unit("cm²") }); },
      () => { const r = R(1, 8), h = R(2, 15), sa = 2 * 3.14 * r * r + 2 * 3.14 * r * h; return txtQ("Find the surface area of this cylinder, using π ≈ 3.14. Round to 1 decimal place.", f1(sa) + " cm²", uniq(f1(sa) + " cm²", [f1(2 * 3.14 * r * h) + " cm²", f1(3.14 * r * r * h) + " cm²", f1(3.14 * r * r + 2 * 3.14 * r * h) + " cm²", f1(3.14 * r * r + 3.14 * r * h) + " cm²", f1(2 * 3.14 * r * r) + " cm²"]), `SA = 2πr² + 2πrh = 2(3.14)(${r * r}) + 2(3.14)(${r})(${h}) = ${f1(sa)} cm².`, figCyl(r, h, "cm")); },
      () => { const r = R(2, 6), h = R(5, 15), a = 2 * 3.14 * r * h; return txtQ(`A label wraps all the way around a can with radius ${r} cm and height ${h} cm. What is the area of the label? Use π ≈ 3.14.`, f1(a) + " cm²", uniq(f1(a) + " cm²", [f1(3.14 * r * r * h) + " cm²", f1(2 * 3.14 * r * r) + " cm²", f1(3.14 * r * h) + " cm²", f1(2 * 3.14 * r * r + 2 * 3.14 * r * h) + " cm²", f1(3.14 * r * r) + " cm²"]), `The label is the curved surface: 2πrh = 2 × 3.14 × ${r} × ${h} = ${f1(a)} cm².`); },
      () => { const [a, b, c] = P(TRIPLES.filter(t => t[2] <= 17)), L = R(5, 20), sa = a * b + (a + b + c) * L; return numQ(`A triangular prism has a right-angled triangle cross-section with sides ${a} cm, ${b} cm and ${c} cm, and a length of ${L} cm. Find its surface area.`, sa, `Two triangles: 2 × ½ × ${a} × ${b} = ${a * b}. Three rectangles: (${a} + ${b} + ${c}) × ${L} = ${(a + b + c) * L}. Total = ${sa} cm².`, [a * b / 2 * L, a * b / 2 + (a + b + c) * L, (a + b + c) * L], { fmt: unit("cm²") }); }
    ] });

  add({ id: "m9m2", unit: "Measurement", code: "VC2M9M01", icon: "🧊", title: "Volume of prisms, cylinders and composite solids",
    learn: ["Volume = area of cross-section × length", "Volume of a cylinder", "Composite solids", "Converting volume to capacity"],
    html: `<h3>The big idea</h3><p>For any <b>prism</b> (same cross-section all the way through):</p>${eg("V = A × h &nbsp; (area of cross-section × length or height)")}
      <table class="tbtable"><tr><th>Solid</th><th>Volume</th></tr><tr><td>Rectangular prism</td><td>V = lwh</td></tr><tr><td>Triangular prism</td><td>V = ½bh × length</td></tr><tr><td>Cylinder</td><td>V = πr²h</td></tr></table>
      <h3>Composite solids</h3><p>Split the shape into simple parts, or find the area of an L-shaped cross-section first and multiply by the depth.</p>
      <h3>Capacity</h3>${eg("1 cm³ = 1 mL &nbsp;·&nbsp; 1000 cm³ = 1 L &nbsp;·&nbsp; 1 m³ = 1000 L")}
      <div class="tip">💡 Volume units are cubed: cm³, m³.</div>`,
    gens: [
      () => { const L = R(8, 14), W = R(6, 10), a = R(2, L - 4), b = R(2, W - 3), d = R(3, 10), A = L * W - a * b; return numQ(`This L-shaped cross-section belongs to a prism that is ${d} cm deep. Find the volume.`, A * d, `Area = ${L} × ${W} − ${a} × ${b} = ${A} cm². Volume = ${A} × ${d} = ${A * d} cm³.`, [L * W * d, A, (L * W + a * b) * d], { fmt: unit("cm³"), fig: figL(L, W, a, b) }); },
      () => { const r = R(1, 8), h = R(2, 15), v = 3.14 * r * r * h; return txtQ("Find the volume of this cylinder, using π ≈ 3.14. Round to 1 decimal place.", f1(v) + " cm³", uniq(f1(v) + " cm³", [f1(2 * 3.14 * r * h) + " cm³", f1(3.14 * r * h) + " cm³", f1(3.14 * 4 * r * r * h) + " cm³"]), `V = πr²h = 3.14 × ${r}² × ${h} = ${f1(v)} cm³.`, figCyl(r, h, "cm")); },
      () => { const b = 2 * R(2, 8), h = R(3, 10), L = R(4, 15); return numQ(`A triangular prism has a triangle cross-section with base ${b} cm and height ${h} cm. It is ${L} cm long. Find its volume.`, b * h / 2 * L, `A = ½ × ${b} × ${h} = ${b * h / 2} cm². V = ${b * h / 2} × ${L} = ${b * h / 2 * L} cm³.`, [b * h * L, b * h / 2 + L, b * h / 2], { fmt: unit("cm³") }); },
      () => { const v = R(2, 30) * 500; return numQ(`A container holds ${comma(v)} cm³ of water. How many litres is that?`, v / 1000, `1000 cm³ = 1 L, so ${comma(v)} ÷ 1000 = ${N(v / 1000)} L.`, [v / 100, v / 10, v * 1000], { fmt: unit("L"), allowDec: true }); },
      () => { const A = R(5, 40), L = R(3, 20); return numQ(`A prism has a cross-section area of ${A} cm² and a length of ${L} cm. What is its volume?`, A * L, `V = A × length = ${A} × ${L} = ${A * L} cm³.`, [A + L, A * L / 2, 2 * A * L], { fmt: unit("cm³") }); },
      () => { const d = 2 * R(2, 6), h = R(4, 12), r = d / 2, v = 3.14 * r * r * h; return txtQ(`A cylinder has a diameter of ${d} cm and a height of ${h} cm. Find its volume using π ≈ 3.14, to 1 decimal place.`, f1(v) + " cm³", uniq(f1(v) + " cm³", [f1(3.14 * d * d * h) + " cm³", f1(2 * 3.14 * r * h) + " cm³", f1(3.14 * r * h) + " cm³"]), `Radius = ${d} ÷ 2 = ${r}. V = 3.14 × ${r}² × ${h} = ${f1(v)} cm³.`); }
    ] });

  const BIG = [["The distance from Earth to the Sun is about 150 000 000 km.", "1.5 × 10⁸ km", ["1.5 × 10⁷ km", "15 × 10⁷ km", "1.5 × 10⁹ km"]], ["A human hair is about 0.00008 m wide.", "8 × 10⁻⁵ m", ["8 × 10⁵ m", "8 × 10⁻⁴ m", "0.8 × 10⁻⁴ m"]], ["Australia's population is about 27 000 000.", "2.7 × 10⁷", ["2.7 × 10⁶", "27 × 10⁶", "2.7 × 10⁸"]], ["A bacterium is about 0.000002 m long.", "2 × 10⁻⁶ m", ["2 × 10⁶ m", "2 × 10⁻⁵ m", "0.2 × 10⁻⁵ m"]], ["Light travels about 300 000 km every second.", "3 × 10⁵ km", ["3 × 10⁴ km", "30 × 10⁴ km", "3 × 10⁶ km"]]];
  add({ id: "m9m3", unit: "Measurement", code: "VC2M9M02", icon: "🔭", title: "Scientific notation",
    learn: ["Writing very large numbers in scientific notation", "Writing very small numbers", "Converting back to ordinary form", "Multiplying numbers in scientific notation"],
    html: `<h3>What it looks like</h3>${eg("a × 10ⁿ, where 1 ≤ a &lt; 10")}<p>Scientists use it for huge distances and tiny sizes.</p>
      <h3>Large numbers</h3><p>Move the decimal point left until there's one digit in front. Count the moves.</p>${eg("4 500 000 = 4.5 × 10⁶ (6 moves)")}
      <h3>Small numbers</h3><p>Move the decimal point right. The power is negative.</p>${eg("0.00032 = 3.2 × 10⁻⁴ (4 moves)")}
      <h3>Multiplying</h3><p>Multiply the numbers, add the powers.</p>${eg("(2 × 10³) × (4 × 10⁵) = 8 × 10⁸")}
      <div class="tip">💡 Positive power = big number. Negative power = small number (less than 1).</div>`,
    gens: [
      () => { const a = R(11, 99) / 10, e = R(3, 9), val = a * 10 ** e; const s = e2 => `${N(a)} × 10${supN(e2)}`; return txtQ(`Write ${comma(val)} in scientific notation.`, s(e), uniq(s(e), [s(e - 1), s(e + 1), s(-e), `${N(a * 10)} × 10${supN(e - 1)}`]), `Move the decimal point ${e} places to the left: ${N(a)} × 10${sup(e)}.`); },
      () => { const a = R(11, 99) / 10, e = R(2, 6); const dec = (a / 10 ** e).toFixed(e + 1).replace(/0+$/, ""); const s = e2 => `${N(a)} × 10${supN(e2)}`; return txtQ(`Write ${dec} in scientific notation.`, s(-e), uniq(s(-e), [s(e), s(-e + 1), s(-e - 1)]), `Move the decimal point ${e} places to the right, so the power is −${e}: ${s(-e)}.`); },
      () => { const a = R(11, 99) / 10, e = R(3, 7), val = Math.round(a * 10 ** e); return txtQ(`Write ${N(a)} × 10${sup(e)} as an ordinary number.`, comma(val), uniq(comma(val), [comma(val / 10), comma(val * 10), comma(a * 10 * e)]), `Move the decimal point ${e} places to the right: ${comma(val)}.`); },
      () => { let a, b; do { a = R(1, 4); b = R(1, 4); } while (a * b >= 10); const m = R(2, 6), n = R(2, 6); const s = (c, e) => `${N(c)} × 10${supN(e)}`; const c = s(a * b, m + n); return txtQ(`Work out (${a} × 10${sup(m)}) × (${b} × 10${sup(n)}).`, c, uniq(c, [s(a * b, m * n), s(a + b, m + n), s(a * b, m + n + 1), s(a + b, m * n), s(a * b, m + n - 1), s(a + b, m + n + 1)]), `Multiply the numbers: ${a} × ${b} = ${a * b}. Add the powers: ${m} + ${n} = ${m + n}.`); },
      () => { const [q, a, ws] = P(BIG); return txtQ(`${q} Write this in scientific notation.`, a, ws, `There should be exactly one non-zero digit before the decimal point, and the power counts how far the point moved.`); },
      () => { const pairs = [[3.2, 5, 4.1, 4], [6.5, -3, 6.5, -4], [2, 8, 9.9, 7], [1.5, -2, 9, -3]]; const [a, e, b, f] = P(pairs); const s = (c, x) => `${N(c)} × 10${supN(x)}`; return txtQ(`Which is larger: ${s(a, e)} or ${s(b, f)}?`, s(a, e), [s(b, f), "They're equal", "You can't compare them"], `Compare the powers of 10 first: 10${supN(e)} is bigger than 10${supN(f)}.`); }
    ] });

  add({ id: "m9m4", unit: "Measurement", code: "VC2M9M04", icon: "🎯", title: "Accuracy and measurement error",
    learn: ["Absolute error", "Relative and percentage error", "Limits of accuracy", "Comparing the accuracy of measurements"],
    html: `<h3>Measurements are never perfect</h3><table class="tbtable"><tr><th>Type</th><th>Formula</th></tr><tr><td><b>Absolute error</b></td><td>|measured − actual|</td></tr><tr><td><b>Relative error</b></td><td>absolute error ÷ actual</td></tr><tr><td><b>Percentage error</b></td><td>relative error × 100%</td></tr></table>
      ${eg("A 200 g weight measures 205 g. Absolute error = 5 g. Relative error = 5 ÷ 200 = 0.025. Percentage error = 2.5%.")}
      <h3>Limits of accuracy</h3><p>A length of 24 cm 'to the nearest cm' could really be anywhere from <b>23.5 cm</b> up to (but not including) <b>24.5 cm</b>. The error is at most half the unit.</p>
      <h3>Comparing</h3><p>A 1 cm error matters a lot when measuring a 5 cm pencil (20%), but hardly at all for a 500 cm room (0.2%). Percentage error lets you compare fairly.</p>
      <div class="tip">💡 Always divide by the <b>actual</b> value, not the measured one.</div>`,
    gens: [
      () => { const a = R(50, 500), e = nz(-12, 12); return numQ(`An object's actual mass is ${a} g. A scale shows ${a + e} g. What is the absolute error?`, Math.abs(e), `|${a + e} − ${a}| = ${Math.abs(e)} g.`, [e < 0 ? e : -e, a + e, Math.abs(e) * 2], { fmt: unit("g") }); },
      () => { const a = P([50, 80, 100, 120, 200, 250, 400, 500]), p = P([1, 2, 4, 5, 10]), e = a * p / 100; return numQ(`The actual length is ${a} cm, but it was measured as ${a + e} cm. What is the percentage error?`, p, `Absolute error = ${N(e)}. Percentage error = ${N(e)} ÷ ${a} × 100 = ${p}%.`, [e, e / (a + e) * 100, p * 10, p / 10], { fmt: x => N(Math.round(x * 100) / 100) + "%", allowDec: true }); },
      () => { const a = P([20, 40, 50, 80, 100, 200]), e = P([1, 2, 4, 5]); const rel = e / a; return numQ(`A ${a} m track is measured as ${a + e} m. What is the relative error, as a decimal?`, rel, `Relative error = ${e} ÷ ${a} = ${N(rel)}.`, [rel * 100, e / (a + e), a / e, rel * 10], { allowDec: true, fmt: x => N(Math.round(x * 10000) / 10000) }); },
      () => { const v = R(10, 90), u = P([["cm", 1], ["m", 1], ["kg", 1]]); return txtQ(`A length is ${v} ${u[0]}, measured to the nearest ${u[0].replace(/s$/, "")}. What is the smallest possible actual value?`, `${v - 0.5} ${u[0]}`, [`${v - 1} ${u[0]}`, `${v + 0.5} ${u[0]}`, `${v - 0.1} ${u[0]}`], `To the nearest whole unit, the value could be up to half a unit less: ${v} − 0.5 = ${v - 0.5}.`); },
      () => { const e = R(1, 3), s = R(4, 9), b = R(100, 400); return txtQ(`Two objects are both measured with an absolute error of ${e} cm. One is ${s} cm long and the other is ${b} cm long. Which measurement is more accurate?`, `The ${b} cm measurement`, [`The ${s} cm measurement`, "They're equally accurate", "You can't tell without the units"], `Percentage errors: ${N(Math.round(e / s * 1000) / 10)}% vs ${N(Math.round(e / b * 1000) / 10)}%. The larger object has the smaller percentage error.`); }
    ] });

  add({ id: "m9m5", unit: "Measurement", code: "VC2M9M05", icon: "🗺️", title: "Direct proportion, rates and scale",
    learn: ["Direct proportion y = kx", "Unit rates and best buys", "Converting rates like km/h to m/s", "Map scales"],
    html: `<h3>Direct proportion</h3><p>Two quantities are in <b>direct proportion</b> if doubling one doubles the other. y = kx, where k is the constant of proportionality. The graph is a straight line through (0, 0).</p>
      ${eg("5 pens cost $7.50 → 1 pen costs $1.50 → 8 pens cost $12.00")}
      <h3>Converting rates</h3>${eg("72 km/h = 72 000 m ÷ 3600 s = 20 m/s &nbsp;(divide by 3.6)")}
      <h3>Scale</h3><p>A map scale of 1 : 50 000 means 1 cm on the map is 50 000 cm (0.5 km) in real life.</p>${eg("6 cm on a 1 : 50 000 map = 300 000 cm = 3 km")}
      <h3>Sharing in a ratio</h3>${eg("$60 in the ratio 2 : 3 → 5 parts → $12 per part → $24 and $36")}
      <div class="tip">💡 km/h → m/s: divide by 3.6. m/s → km/h: multiply by 3.6.</div>`,
    gens: [
      () => { const k = R(2, 8), u = R(2, 9) * 0.5, n = R(3, 15); return txtQ(`${k} notebooks cost ${money(k * u)}. How much do ${n} notebooks cost?`, money(n * u), uniq(money(n * u), [money(k * u * n), money(k * u + n), money(n * u + u), money(k * u / n)]), `One notebook costs ${money(k * u)} ÷ ${k} = ${money(u)}. ${n} × ${money(u)} = ${money(n * u)}.`); },
      () => { const k = R(2, 9), x1 = R(2, 8), x2 = R(3, 12); return numQ(`y is directly proportional to x. When x = ${x1}, y = ${k * x1}. Find y when x = ${x2}.`, k * x2, `k = ${k * x1} ÷ ${x1} = ${k}, so y = ${k} × ${x2} = ${k * x2}.`, [k * x1 + x2, k * x1 * x2, x2 + k]); },
      () => { const s = P([25000, 50000, 100000, 200000]), d = R(2, 12); const km = d * s / 100000; return numQ(`On a map with scale 1 : ${comma(s)}, two towns are ${d} cm apart. What is the real distance?`, km, `${d} × ${comma(s)} = ${comma(d * s)} cm = ${N(km)} km.`, [km * 10, km / 10, d * s / 1000], { fmt: unit("km"), allowDec: true }); },
      () => { const v = P([18, 36, 54, 72, 90, 108]); return numQ(`Convert ${v} km/h to m/s.`, v / 3.6, `${v} km/h = ${v * 1000} m ÷ 3600 s = ${N(v / 3.6)} m/s.`, [v * 3.6, v / 60, v / 10], { fmt: unit("m/s"), allowDec: true }); },
      () => { let a, b; do { a = R(1, 6); b = R(2, 7); } while (a === b || gcd(a, b) !== 1); const part = R(2, 15) * 5, T0 = (a + b) * part; return txtQ(`$${T0} is shared in the ratio ${a} : ${b}. What is the larger share?`, money(Math.max(a, b) * part), uniq(money(Math.max(a, b) * part), [money(Math.min(a, b) * part), money(T0 / 2), money(T0 / Math.max(a, b)), money(T0 - part)]), `${a} + ${b} = ${a + b} parts. One part = ${T0} ÷ ${a + b} = ${money(part)}. Larger share = ${Math.max(a, b)} × ${money(part)}.`); },
      () => { const prop = R(0, 1) === 1, k = R(2, 5), xs = [1, 2, 3, 4]; const ys = prop ? xs.map(x => k * x) : xs.map(x => k * x + R(1, 3)); return txtQ("Is y directly proportional to x in this table?", prop ? `Yes, y = ${k}x` : "No, y ÷ x isn't constant", prop ? ["No, y ÷ x isn't constant", "Only for x = 1", "You can't tell from a table"] : [`Yes, y = ${k}x`, "Only for x = 1", "You can't tell from a table"], prop ? `y ÷ x = ${k} every time, so y = ${k}x.` : `y ÷ x changes (${ys.map((y, i) => N(Math.round(y / xs[i] * 100) / 100)).join(", ")}), so it's not direct proportion.`, figTable(xs, ys)); }
    ] });

  /* ===================== SPACE ===================== */
  add({ id: "m9s1", unit: "Space", code: "VC2M9SP02", icon: "🔍", title: "Enlargement and similarity",
    learn: ["Enlargements and scale factors", "Finding missing sides in similar figures", "What stays the same in an enlargement", "How area changes"],
    html: `<h3>Enlargement</h3><p>An <b>enlargement</b> makes a shape bigger or smaller without changing its shape. The <b>scale factor</b> k tells you how much.</p>${eg("k = image length ÷ original length")}
      <ul><li>k &gt; 1: bigger</li><li>0 &lt; k &lt; 1: smaller (a reduction)</li></ul>
      <h3>What stays the same?</h3><p><b>Angles</b> and <b>shape</b> stay the same. Side lengths are all multiplied by k. The original and image are <b>similar</b>.</p>
      <h3>Missing sides</h3>${eg("Triangle sides 4, 6, 8. Image has 4 → 10 (k = 2.5). So 6 → 15 and 8 → 20.")}
      <h3>Area</h3><p>If lengths are multiplied by k, area is multiplied by <b>k²</b>.</p>${eg("k = 3: a 5 cm² shape becomes 5 × 9 = 45 cm²")}
      <div class="tip">💡 Match the corresponding sides carefully before dividing.</div>`,
    gens: [
      () => { const k = P([2, 3, 4, 1.5, 2.5, 0.5]), o = 2 * R(2, 10); return numQ(`A side of ${o} cm becomes ${N(o * k)} cm after an enlargement. What is the scale factor?`, k, `k = ${N(o * k)} ÷ ${o} = ${N(k)}.`, [1 / k, k + 1, o * k - o], { allowDec: true }); },
      () => { const k = P([2, 3, 1.5, 2.5]), a = 2 * R(2, 6); let b; do { b = 2 * R(2, 8); } while (b === a); return numQ(`Two triangles are similar. The small one has sides ${a} cm and ${b} cm. In the large one, the side matching ${a} cm is ${N(a * k)} cm. Find the side matching ${b} cm.`, b * k, `k = ${N(a * k)} ÷ ${a} = ${N(k)}. ${b} × ${N(k)} = ${N(b * k)} cm.`, [b + a * k - a, b * k * k, a * k], { fmt: unit("cm"), allowDec: true }); },
      () => { const k = R(2, 4), A = R(3, 20); return numQ(`A shape with area ${A} cm² is enlarged by a scale factor of ${k}. What is its new area?`, A * k * k, `Area is multiplied by k² = ${k * k}: ${A} × ${k * k} = ${A * k * k} cm².`, [A * k, A * k ** 3, A + k], { fmt: unit("cm²") }); },
      bank([
        ["What stays the same when a shape is enlarged?", "The angles", ["The side lengths", "The area", "The perimeter"], "Enlargements change size but not shape, so angles are preserved."],
        ["A shape is enlarged with scale factor 0.5. What happens?", "Every length is halved", ["Every length doubles", "The angles are halved", "The area is halved"], "A scale factor between 0 and 1 makes a reduction. Each length is × 0.5 (and the area is × 0.25)."],
        ["Two shapes are similar. What does that mean?", "Same shape, with sides in the same ratio", ["Same size and same shape", "Same area but different shapes", "Same perimeter only"], "Similar figures have equal angles and proportional sides."],
        ["Lengths are multiplied by 2. What happens to the area?", "It is multiplied by 4", ["It is multiplied by 2", "It is multiplied by 8", "It stays the same"], "Area scale factor = k² = 2² = 4."]
      ]),
      () => { const k = R(2, 3), V = R(2, 10); return numQ(`A solid with volume ${V} cm³ is enlarged by scale factor ${k}. What is its new volume?`, V * k ** 3, `Volume is multiplied by k³ = ${k ** 3}: ${V} × ${k ** 3} = ${V * k ** 3} cm³.`, [V * k, V * k * k, V + k], { fmt: unit("cm³") }); }
    ] });

  add({ id: "m9s2", unit: "Space", code: "VC2M9SP01 · VC2M9M03", icon: "📐", title: "Trigonometry: SOH CAH TOA",
    learn: ["Naming the sides: opposite, adjacent, hypotenuse", "Sine, cosine and tangent ratios", "Finding a missing side", "Finding a missing angle"],
    html: `<h3>Naming the sides</h3>${figTrig("adjacent", "opposite", "hypotenuse")}<ul><li><b>Hypotenuse</b>: longest side, opposite the right angle</li><li><b>Opposite</b>: across from the angle θ</li><li><b>Adjacent</b>: next to θ (not the hypotenuse)</li></ul>
      <h3>The three ratios</h3><table class="tbtable"><tr><th>SOH</th><td>sin θ = opposite ÷ hypotenuse</td></tr><tr><th>CAH</th><td>cos θ = adjacent ÷ hypotenuse</td></tr><tr><th>TOA</th><td>tan θ = opposite ÷ adjacent</td></tr></table>
      <p>For a given angle, these ratios are always the same, however big the triangle is, because all right-angled triangles with that angle are <b>similar</b>.</p>
      <h3>Finding a side</h3>${eg("θ = 35°, hypotenuse = 10 cm, find the opposite: opp = 10 × sin 35° ≈ 5.7 cm")}
      <h3>Finding an angle</h3><p>Use the inverse button (sin⁻¹, cos⁻¹, tan⁻¹).</p>${eg("opp = 5, adj = 8: tan θ = 5 ÷ 8, θ = tan⁻¹(0.625) ≈ 32°")}
      <div class="tip">💡 Make sure your calculator is in <b>degrees</b> mode (D or DEG).</div>`,
    gens: [
      () => { const which = R(0, 2), names = ["adjacent", "opposite", "hypotenuse"], labels = ["p", "q", "r"]; return txtQ(`In the triangle, which side is the ${names[which]} to angle θ?`, `Side ${labels[which]}`, labels.filter((_, i) => i !== which).map(l => `Side ${l}`).concat(["You can't tell without measuring"]), `The hypotenuse is opposite the right angle, the opposite side is across from θ, and the adjacent side is next to θ.`, figTrig("p", "q", "r")); },
      () => { const cases = [["the hypotenuse", "the opposite side", "sin θ"], ["the hypotenuse", "the adjacent side", "cos θ"], ["the adjacent side", "the opposite side", "tan θ"], ["the opposite side", "the hypotenuse", "sin θ"], ["the adjacent side", "the hypotenuse", "cos θ"], ["the opposite side", "the adjacent side", "tan θ"]]; const [k, f, ans] = P(cases); return txtQ(`You know angle θ and ${k}. You want to find ${f}. Which ratio should you use?`, ans, uniq(ans, ["sin θ", "cos θ", "tan θ", "Pythagoras' theorem only"]), `SOH CAH TOA: the ratio that links ${k.replace("the ", "")} and ${f.replace("the ", "")} is ${ans}.`); },
      () => { const t = tAng(), h = R(5, 20), o = h * sinD(t); return txtQ(`θ = ${t}° and the hypotenuse is ${h} cm. Find the opposite side, to 1 decimal place.`, cm1(o), uniq(cm1(o), [cm1(h * cosD(t)), cm1(h * tanD(t)), cm1(h / sinD(t))]), `sin ${t}° = opp ÷ ${h}, so opp = ${h} × sin ${t}° ≈ ${f1(o)} cm.`, figTrig("", "?", `${h} cm`)); },
      () => { const t = tAng(), a = R(4, 15), o = a * tanD(t); return txtQ(`θ = ${t}° and the adjacent side is ${a} cm. Find the opposite side, to 1 decimal place.`, cm1(o), uniq(cm1(o), [cm1(a * sinD(t)), cm1(a * cosD(t)), cm1(a / tanD(t))]), `tan ${t}° = opp ÷ ${a}, so opp = ${a} × tan ${t}° ≈ ${f1(o)} cm.`, figTrig(`${a} cm`, "?", "")); },
      () => { const t = tAng(), a = R(4, 15), h = a / cosD(t); return txtQ(`θ = ${t}° and the adjacent side is ${a} cm. Find the hypotenuse, to 1 decimal place.`, cm1(h), uniq(cm1(h), [cm1(a * cosD(t)), cm1(a / sinD(t)), cm1(a * tanD(t))]), `cos ${t}° = ${a} ÷ hyp, so hyp = ${a} ÷ cos ${t}° ≈ ${f1(h)} cm.`, figTrig(`${a} cm`, "", "?")); },
      () => { let o, a, t; do { o = R(2, 12); a = R(2, 12); t = Math.round(Math.atan(o / a) / D2R); } while (Math.abs(t - 45) < 3); const ans = t + "°"; return txtQ(`The opposite side is ${o} cm and the adjacent side is ${a} cm. Find θ, to the nearest degree.`, ans, uniq(ans, [(90 - t) + "°", (t + 6) + "°", (t - 7) + "°"]), `tan θ = ${o} ÷ ${a}, so θ = tan⁻¹(${N(Math.round(o / a * 1000) / 1000)}) ≈ ${t}°.`, figTrig(`${a} cm`, `${o} cm`, "")); },
      () => { const [a, b, c] = P(TRIPLES.filter(t => gcd(t[0], t[1]) === 1)); const r = P([["sin", b, c], ["cos", a, c], ["tan", b, a]]); const ans = `${r[1]}/${r[2]}`; return txtQ(`In a right-angled triangle, the side adjacent to θ is ${a}, the opposite side is ${b} and the hypotenuse is ${c}. What is ${r[0]} θ as a fraction?`, ans, uniq(ans, [`${b}/${c}`, `${a}/${c}`, `${b}/${a}`, `${r[2]}/${r[1]}`]), `${r[0]} θ = ${r[0] === "sin" ? "opposite ÷ hypotenuse" : r[0] === "cos" ? "adjacent ÷ hypotenuse" : "opposite ÷ adjacent"} = ${ans}.`); }
    ] });

  /* ===================== STATISTICS ===================== */
  const tAng = () => P([R(20, 38), R(52, 70)]);
  const SHAPES = [["Symmetric", [1, 3, 5, 3, 1]], ["Symmetric", [2, 4, 6, 4, 2]], ["Positively skewed (tail to the right)", [6, 5, 3, 2, 1, 1]], ["Positively skewed (tail to the right)", [5, 6, 4, 2, 1]], ["Negatively skewed (tail to the left)", [1, 1, 2, 3, 5, 6]], ["Negatively skewed (tail to the left)", [1, 2, 4, 6, 5]], ["Bimodal (two peaks)", [1, 5, 2, 1, 5, 1]], ["Bimodal (two peaks)", [4, 1, 1, 4, 2]]];
  add({ id: "m9st1", unit: "Statistics", code: "VC2M9ST03 · VC2M9ST04", icon: "📊", title: "Comparing data: displays and summary statistics",
    learn: ["Mean, median and range", "Back-to-back stem-and-leaf plots and histograms", "Describing shape: symmetric, skewed, bimodal", "Choosing the right display"],
    html: `<h3>Summary statistics</h3><table class="tbtable"><tr><th>Mean</th><td>Add them up, divide by how many</td></tr><tr><th>Median</th><td>The middle value when in order</td></tr><tr><th>Range</th><td>Highest − lowest</td></tr></table>
      <p>An <b>outlier</b> (an extreme value) pulls the mean a lot but barely moves the median.</p>
      <h3>Describing shape</h3>${grid([box("<b>Symmetric</b><br>Peak in the middle, even on both sides"), box("<b>Positively skewed</b><br>Bunched on the left, long tail to the right"), box("<b>Negatively skewed</b><br>Bunched on the right, tail to the left"), box("<b>Bimodal</b><br>Two peaks")], 150)}
      <h3>Choosing a display</h3><ul><li><b>Back-to-back stem-and-leaf plot</b>: compare two groups of numerical data</li><li><b>Histogram</b>: numerical data grouped into intervals</li><li><b>Column graph</b>: categorical data</li></ul>
      <div class="tip">💡 When comparing groups, comment on centre (mean/median), spread (range) and shape.</div>`,
    gens: [
      () => { const n = R(5, 8), m = R(10, 40); let vals; do { vals = Array.from({ length: n }, () => m + R(-9, 9)); } while (vals.reduce((a, b) => a + b, 0) % n !== 0); const mean = vals.reduce((a, b) => a + b, 0) / n, s = vals.slice().sort((a, b) => a - b); return numQ(`Find the mean of: ${vals.join(", ")}.`, mean, `Sum = ${vals.reduce((a, b) => a + b, 0)}, and ${vals.reduce((a, b) => a + b, 0)} ÷ ${n} = ${mean}.`, [s[Math.floor(n / 2)], s[n - 1] - s[0], mean + 1]); },
      () => { const n = P([6, 7, 8, 9]); const vals = Array.from({ length: n }, () => R(5, 60)); const s = vals.slice().sort((a, b) => a - b); const med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return numQ(`Find the median of: ${vals.join(", ")}.`, med, `In order: ${s.join(", ")}. ${n % 2 ? "The middle value" : "The average of the two middle values"} is ${N(med)}.`, [vals[Math.floor(n / 2)], s[n - 1] - s[0], Math.round(vals.reduce((a, b) => a + b, 0) / n)], { allowDec: true }); },
      () => { const [shape, counts] = P(SHAPES); return txtQ("How would you describe the shape of this distribution?", shape, uniq(shape, SHAPES.map(s => s[0])), shape.startsWith("Sym") ? "The peak is in the middle and both sides are balanced." : shape.startsWith("Pos") ? "Most values are on the left, with a long tail stretching right." : shape.startsWith("Neg") ? "Most values are on the right, with a tail stretching left." : "There are two separate peaks.", figDots(counts, R(1, 5), "Dot plot")); },
      bank([
        ["Which display is best for comparing the test scores of two classes?", "A back-to-back stem-and-leaf plot", ["A single pie chart", "A picture graph of favourite colours", "A table of names only"], "It shows both groups' numerical data side by side."],
        ["Which display best shows the heights of 200 students grouped into intervals?", "A histogram", ["A pie chart", "A list of every student's name", "A line graph of time"], "Histograms show the frequency of numerical data in class intervals."],
        ["Which measure of centre is most affected by an outlier?", "The mean", ["The median", "The mode", "None of them change"], "An extreme value changes the total a lot, pulling the mean towards it."],
        ["Which display suits categorical data, like favourite sports?", "A column graph", ["A histogram", "A stem-and-leaf plot", "A scatter plot"], "Column graphs show counts for each category."],
        ["Class A's median is 72 and Class B's median is 65, with similar ranges. What can you say?", "Class A generally scored higher", ["Class B generally scored higher", "The classes are the same", "Class A has more students"], "The higher median shows a higher centre."]
      ]),
      () => { const vals = Array.from({ length: R(6, 9) }, () => R(10, 99)); const s = vals.slice().sort((a, b) => a - b); return numQ(`Find the range of: ${vals.join(", ")}.`, s[s.length - 1] - s[0], `Highest − lowest = ${s[s.length - 1]} − ${s[0]} = ${s[s.length - 1] - s[0]}.`, [s[s.length - 1], s[s.length - 1] + s[0], s[Math.floor(s.length / 2)]]); }
    ] });

  add({ id: "m9st2", unit: "Statistics", code: "VC2M9ST01 · VC2M9ST02 · VC2M9ST05", icon: "📰", title: "Sampling, surveys and statistics in the media",
    learn: ["Populations, samples and censuses", "Random and biased samples", "Numerical vs categorical variables", "Spotting misleading statistics"],
    html: `<h3>Population vs sample</h3><p>The <b>population</b> is everyone you want to know about. A <b>census</b> surveys all of them. A <b>sample</b> surveys some of them.</p>
      <h3>Good samples</h3><ul><li><b>Random</b>: everyone has an equal chance of being picked</li><li><b>Large enough</b>: bigger samples give more reliable results</li><li><b>Representative</b>: reflects the whole population</li></ul>
      <h3>Bias</h3>${eg("Asking people at a gym how often they exercise will overestimate how much the whole town exercises.")}
      <h3>Types of variables</h3>${grid([box("<b>Numerical</b><br>Numbers you can measure or count: height, number of siblings"), box("<b>Categorical</b><br>Groups or labels: favourite food, eye colour")], 200)}
      <h3>Misleading statistics</h3><ul><li>Graph axes that don't start at 0, making small differences look huge</li><li>Tiny samples ("4 out of 5 people...")</li><li>Leading survey questions</li><li>Surveys paid for by someone who benefits</li></ul>
      <div class="tip">💡 Always ask: who was asked, how many, how were they chosen, and who paid for it?</div>`,
    gens: [
      bank([
        ["What is a census?", "A survey of every member of the population", ["A survey of a few random people", "A graph of survey results", "A type of average"], "A census collects data from everyone."],
        ["Which sample is most likely to be biased when asking how often people exercise?", "People at a gym", ["Randomly chosen residents of the suburb", "Every 10th person on the electoral roll", "Randomly selected phone numbers"], "Gym-goers exercise more than average, so the results would be too high."],
        ["Why is a random sample better than a convenient one?", "Everyone has an equal chance, so it's more likely to represent the population", ["It's always the biggest possible sample", "It guarantees the exact answer", "It only includes people who agree"], "Randomness reduces bias."],
        ["A column graph's vertical axis starts at 95 instead of 0. What is the effect?", "Small differences look much bigger than they are", ["It makes the data more accurate", "It has no effect", "It shrinks the differences"], "Starting the axis above zero exaggerates differences."],
        ["An ad says '4 out of 5 dentists recommend it', but only 5 dentists were asked. What's the problem?", "The sample is far too small to be reliable", ["Dentists don't know about teeth", "The fraction is wrong", "There's no problem"], "Small samples can give very misleading results."],
        ["Which survey question is leading?", "Don't you agree that homework is a waste of time?", ["How many hours of homework do you do each week?", "What is your favourite subject?", "How do you get to school?"], "A leading question pushes people towards a particular answer."],
        ["Increasing the sample size usually...", "makes the results more reliable", ["makes the results less reliable", "always creates bias", "has no effect on the results"], "Larger random samples are less affected by unusual individuals."],
        ["A drink company pays for a study that finds its drink is healthy. What should you consider?", "The company may benefit from the result, so check for bias", ["It must be true because it's a study", "Companies never fund research", "Only the sample size matters"], "Always consider who funded a study."]
      ]),
      () => { const num = ["height (cm)", "number of siblings", "time to run 100 m", "shoe size", "hours of sleep", "mass (kg)"], cat = ["favourite sport", "eye colour", "postcode area name", "type of pet", "favourite subject", "mode of transport to school"]; const isNum = R(0, 1) === 1, v = isNum ? P(num) : P(cat); return txtQ(`What type of variable is '${v}'?`, isNum ? "Numerical" : "Categorical", isNum ? ["Categorical", "Both numerical and categorical", "Neither"] : ["Numerical", "Both numerical and categorical", "Neither"], isNum ? "It's a measurement or count, so it's numerical." : "It puts people into groups or labels, so it's categorical."); }
    ] });

  /* ===================== PROBABILITY ===================== */
  add({ id: "m9p1", unit: "Probability", code: "VC2M9P01", icon: "🎲", title: "Two-step experiments: with and without replacement",
    learn: ["Listing outcomes in tables and tree diagrams", "Probability of two events with replacement", "Probability without replacement", "'At least one' problems"],
    html: `<h3>Listing all outcomes</h3><p>Two dice have 6 × 6 = 36 outcomes. A coin and a die have 2 × 6 = 12. Use a <b>table</b> (array) or a <b>tree diagram</b>.</p>
      <h3>With replacement</h3><p>The first item goes back, so the probabilities stay the same.</p>${eg("Bag: 3 red, 2 blue. P(red, red) = 3/5 × 3/5 = 9/25")}
      <h3>Without replacement</h3><p>The first item stays out, so the second probability changes.</p>${eg("P(red, red) = 3/5 × 2/4 = 6/20 = 3/10")}
      <h3>Multiply along the branches</h3><p>On a tree diagram, multiply along each path. Add paths if more than one path works.</p>
      <h3>At least one</h3>${eg("P(at least one head in 2 coin flips) = 1 − P(no heads) = 1 − 1/4 = 3/4")}
      <div class="tip">💡 Without replacement, the total goes down by 1 for the second pick.</div>`,
    gens: [
      () => { const [d, ans] = P([["two six-sided dice are rolled", 36], ["a coin is tossed and a six-sided die is rolled", 12], ["two coins are tossed", 4], ["three coins are tossed", 8], ["a spinner with 4 equal sections is spun twice", 16]]); return numQ(`How many outcomes are possible when ${d}?`, ans, `Multiply the number of outcomes for each step.`, [ans / 2, ans + 2, ans * 2]); },
      () => { const r = R(2, 6), b = R(2, 6), n = r + b; const ans = frI(r * r, n * n); return txtQ(`A bag has ${r} red and ${b} blue counters. One is picked, replaced, then another is picked. What is P(both red)?`, ans, uniq(ans, [frI(r * (r - 1), n * (n - 1)), frI(r, n), frI(r * b, n * n), frI(2 * r * b, n * n)]), `With replacement: ${r}/${n} × ${r}/${n} = ${frI(r * r, n * n)}.`); },
      () => { const r = R(2, 6), b = R(2, 6), n = r + b; const ans = frI(r * (r - 1), n * (n - 1)); return txtQ(`A bag has ${r} red and ${b} blue counters. Two are picked without replacement. What is P(both red)?`, ans, uniq(ans, [frI(r * r, n * n), frI(r, n), frI(r - 1, n - 1), frI(r * (r - 1), n * n)]), `Without replacement: ${r}/${n} × ${r - 1}/${n - 1} = ${frI(r * (r - 1), n * (n - 1))}.`); },
      () => { const s = R(2, 12), cnt = 6 - Math.abs(7 - s); return txtQ(`Two dice are rolled and the numbers are added. What is P(total = ${s})?`, frI(cnt, 36), uniq(frI(cnt, 36), [frI(1, 11), frI(1, 36), frI(cnt, 12), frI(cnt + 1, 36)]), `There are ${cnt} ways to make ${s} out of 36 outcomes: ${frI(cnt, 36)}.`); },
      bank([
        ["Two coins are tossed. What is P(at least one head)?", "3/4", ["1/2", "1/4", "2/3"], "P(no heads) = 1/4, so P(at least one head) = 1 − 1/4 = 3/4."],
        ["Two dice are rolled. What is P(at least one six)?", "11/36", ["1/6", "1/3", "2/36"], "P(no six) = 5/6 × 5/6 = 25/36, so P(at least one six) = 11/36."],
        ["Three coins are tossed. What is P(all heads)?", "1/8", ["1/3", "1/6", "3/8"], "1/2 × 1/2 × 1/2 = 1/8."],
        ["A coin is tossed and a die is rolled. What is P(head and a 6)?", "1/12", ["1/8", "1/6", "2/12"], "1/2 × 1/6 = 1/12."]
      ]),
      () => { const a = R(1, 4), b = a + R(1, 4), c = R(1, 4), d = c + R(1, 4); const ans = frI(a * c, b * d); return txtQ(`On a tree diagram, P(A) = ${frI(a, b)} and then P(B) = ${frI(c, d)}. What is P(A and then B)?`, ans, uniq(ans, [frI(a * d + b * c, b * d), frI(a + c, b + d), frI(a * c, b + d), frI(a, b)]), `Multiply along the branches: ${frI(a, b)} × ${frI(c, d)} = ${ans}.`); }
    ] });

  add({ id: "m9p2", unit: "Probability", code: "VC2M9P02 · VC2M9P03", icon: "🔁", title: "Relative frequency, 'and' and 'or'",
    learn: ["Relative frequency from experiments", "Expected number of outcomes", "'And', inclusive 'or' and exclusive 'or'", "Simulations and repeated trials"],
    html: `<h3>Relative frequency</h3>${eg("Relative frequency = number of times it happened ÷ number of trials")}<p>A coin landed heads 27 times in 50 flips: 27 ÷ 50 = 0.54. With more trials, relative frequency gets closer to the true probability (0.5).</p>
      <h3>Expected number</h3>${eg("Roll a die 300 times: expect about 1/6 × 300 = 50 sixes")}
      <h3>And / or with a Venn diagram</h3><p>In a class of 30, 18 play sport (S), 12 play music (M) and 5 do both.</p>
      <table class="tbtable"><tr><th>Event</th><th>Meaning</th><th>Count</th></tr><tr><td>S and M</td><td>both</td><td>5</td></tr><tr><td>S or M (inclusive)</td><td>at least one</td><td>18 + 12 − 5 = 25</td></tr><tr><td>S or M but not both (exclusive)</td><td>exactly one</td><td>25 − 5 = 20</td></tr></table>
      <div class="tip">💡 For inclusive 'or', subtract the overlap so you don't count it twice.</div>`,
    gens: [
      () => { const n = P([20, 40, 50, 80, 100, 200]), k = R(Math.round(n * 0.2), Math.round(n * 0.8)); return numQ(`A spinner landed on red ${k} times in ${n} spins. What is the relative frequency of red?`, k / n, `${k} ÷ ${n} = ${N(k / n)}.`, [(n - k) / n, k / (n + k), k / 100, (k + 1) / n], { allowDec: true, fmt: x => N(Math.round(x * 1000) / 1000) }); },
      () => { const [p, d, n] = P([[1, 6, 300], [1, 6, 600], [1, 2, 150], [1, 4, 200], [1, 10, 500], [3, 4, 80]]); return numQ(`An event has probability ${frI(p, d)}. In ${n} trials, about how many times would you expect it?`, n * p / d, `${frI(p, d)} × ${n} = ${N(n * p / d)}.`, [n / p * d / 100, n - n * p / d, n * p / d / 2]); },
      () => { const T = R(25, 40), b = R(2, 8), a = R(b + 3, 18), c = R(b + 3, 15); if (a + c - b > T) return txtQ("In a class of 30, 18 play sport, 12 play music and 5 do both. What is P(sport or music)?", "5/6", ["1", "1/6", "2/3"], "18 + 12 − 5 = 25, and 25/30 = 5/6."); const ans = frI(a + c - b, T); return txtQ(`In a group of ${T}, ${a} like cats, ${c} like dogs and ${b} like both. A person is picked at random. What is P(cats or dogs)?`, ans, uniq(ans, [frI(a + c, T), frI(b, T), frI(a + c - 2 * b, T), frI(T - (a + c - b), T)]), `Cats or dogs (inclusive) = ${a} + ${c} − ${b} = ${a + c - b}. P = ${ans}.`); },
      () => { const T = R(25, 40), b = R(2, 8), a = R(b + 3, 15), c = R(b + 3, 12); if (a + c - b > T) return txtQ("In a class of 30, 18 play sport, 12 play music and 5 do both. What is P(sport or music, but not both)?", "2/3", ["5/6", "1/6", "1"], "18 + 12 − 2 × 5 = 20, and 20/30 = 2/3."); const ans = frI(a + c - 2 * b, T); return txtQ(`In a group of ${T}, ${a} play netball, ${c} play soccer and ${b} play both. What is P(netball or soccer, but not both)?`, ans, uniq(ans, [frI(a + c - b, T), frI(b, T), frI(a + c, T), frI(a - b, T)]), `Exactly one sport = ${a} + ${c} − 2 × ${b} = ${a + c - 2 * b}. P = ${ans}.`); },
      () => { const T = R(20, 40), b = R(2, 9), a = R(b + 2, 15), c = R(b + 2, 14); const ans = frI(b, T); return txtQ(`In a group of ${T}, ${a} have a phone, ${c} have a tablet and ${b} have both. What is P(phone and tablet)?`, ans, uniq(ans, [frI(a + c - b, T), frI(a + c, T), frI(a, T), frI(b, a + c)]), `'And' means both: ${b} people. P = ${ans}.`); },
      bank([
        ["Why do scientists run a simulation thousands of times?", "With more trials, the relative frequency gets closer to the true probability", ["Fewer trials are always more accurate", "To make the probability exactly 0.5", "Because each trial changes the true probability"], "Large numbers of trials give more reliable estimates."],
        ["A drawing pin landed point-up 62 times in 100 throws. What is the best estimate of P(point up)?", "0.62", ["0.5", "0.38", "62"], "Use relative frequency: 62 ÷ 100 = 0.62."],
        ["When is relative frequency useful?", "When the probability can't be worked out from equally likely outcomes", ["Only for fair coins", "Only when there are two outcomes", "Never; it's always wrong"], "e.g. the chance a tossed drawing pin lands point up."]
      ])
    ] });
  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS9 = { key: "maths9", year: 9, title: "Year 9 Maths", short: "Maths", icon: "🧮", curriculum: "Victorian Curriculum F–10 Version 2.0 · Mathematics Level 9", chapters, units };
  // Year 9 questions for games and the daily challenge
  const GAME = { m9n1: "Real numbers", m9a1: "Index laws", m9a2: "Expanding", m9a3: "Factorising", m9a4: "Equations", m9a5: "Coordinate geometry", m9a6: "Quadratics", m9a7: "Simple interest", m9m3: "Scientific notation", m9m4: "Measurement error", m9m5: "Proportion", m9p1: "Probability" };
  const pool = chapters.filter(c => GAME[c.id]);
  window.CLTCH_GEN9 = () => { let q, c; do { c = P(pool); q = P(c.gens)(); } while (q.fig); q.c = "Y9 " + GAME[c.id]; return q; };
})();
