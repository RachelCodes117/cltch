/* Cltch Textbook: Year 11 Maths Methods
   Written for Cltch. Chapters follow the VCE Mathematical Methods Units 1 and 2 (Study Design 2023–2027)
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

  /* ---------- extra Year 10 helpers ---------- */
  const fx = (c, d, v) => { v = v || "x"; if (d < 0) { c = -c; d = -d; } const g = gcd(c, d) || 1; c /= g; d /= g; const num = term(c, v); return d === 1 ? num : `${num}/${d}`; };
  const fq = (p, q) => { const [a, b] = [p, q].sort((x, y) => y - x); return fac(a) + fac(b); };
  const xy = (k, m, n) => { const s = (m ? pw("x", m) : "") + (n ? pw("y", n) : ""); if (!s) return N(k); return (k === 1 ? "" : k === -1 ? "−" : N(k)) + s; };
  const f2 = x => r2(x).toFixed(2);
  const deg = x => Math.round(x) + "°";
  const roots = (a, b) => { if (a === b) return `x = ${N(a)}`; const [p, q] = [a, b].sort((x, y) => x - y); return `x = ${N(p)} or x = ${N(q)}`; };
  const escH = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const code = lines => `<pre style="text-align:left;background:var(--surface-2);border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;font-family:ui-monospace,Menlo,monospace;font-size:13px;line-height:1.55;overflow-x:auto;margin:6px 0 10px;white-space:pre">${lines.map(escH).join("\n")}</pre>`;
  const NAMES = ["Ava", "Ben", "Chloe", "Dev", "Eli", "Freya", "Gus", "Hana", "Isla", "Jai", "Kira", "Leo", "Mia", "Noah"];
  function figNumLine(k, closed, right) {
    const lo = k - 5, s = 26, x0 = 20; let g = `<line x1="10" y1="40" x2="${x0 + 10 * s + 10}" y2="40" stroke="#10301C" stroke-width="1.5"/>`;
    for (let i = 0; i <= 10; i++) { const x = x0 + i * s; g += `<line x1="${x}" y1="35" x2="${x}" y2="45" stroke="#10301C"/>` + T(x, 62, N(lo + i), 'text-anchor="middle" font-size="11"'); }
    const xk = x0 + 5 * s, xe = right ? x0 + 10 * s + 6 : x0 - 6;
    g += `<line x1="${xk}" y1="22" x2="${xe}" y2="22" stroke="#16A34A" stroke-width="4"/><path d="${right ? `M${xe} 16 l8 6 l-8 6` : `M${xe} 16 l-8 6 l8 6`}" fill="#16A34A"/>`;
    g += `<circle cx="${xk}" cy="22" r="6" fill="${closed ? "#16A34A" : "#fff"}" stroke="#16A34A" stroke-width="2.5"/>`;
    return svg(x0 * 2 + 10 * s, 72, g, "Number line showing an inequality");
  }
  function figLines(m1, c1, m2, c2) {
    const s = 14, o = 110; let g = "";
    for (let i = -6; i <= 6; i++) g += `<line x1="${o + i * s}" y1="${o - 6 * s}" x2="${o + i * s}" y2="${o + 6 * s}" stroke="#E2E8E0"/><line x1="${o - 6 * s}" y1="${o + i * s}" x2="${o + 6 * s}" y2="${o + i * s}" stroke="#E2E8E0"/>`;
    g += `<line x1="${o - 6.5 * s}" y1="${o}" x2="${o + 6.5 * s}" y2="${o}" stroke="#10301C" stroke-width="1.5"/><line x1="${o}" y1="${o - 6.5 * s}" x2="${o}" y2="${o + 6.5 * s}" stroke="#10301C" stroke-width="1.5"/>`;
    [[m1, c1, "#16A34A"], [m2, c2, "#CA8A04"]].forEach(([m, c, col]) => { const pts = []; for (let x = -6; x <= 6.001; x += 0.05) { const y = m * x + c; if (y >= -6 && y <= 6) pts.push([x, y]); } if (pts.length > 1) { const a = pts[0], b = pts[pts.length - 1]; g += `<line x1="${o + a[0] * s}" y1="${o - a[1] * s}" x2="${o + b[0] * s}" y2="${o - b[1] * s}" stroke="${col}" stroke-width="3"/>`; } });
    for (let i = -6; i <= 6; i += 2) if (i) g += T(o + i * s, o + 12, N(i), 'text-anchor="middle" font-size="10"') + T(o - 4, o - i * s + 3, N(i), 'text-anchor="end" font-size="10"');
    return svg(220, 220, g, "Two straight lines on a grid");
  }

  /* ---------- extra Year 11 (Methods) helpers ---------- */
  const polyS = (cs, v) => { v = v || "x"; const n = cs.length - 1; let s = ""; cs.forEach((c, i) => { if (!c) return; const d = n - i, a = Math.abs(c); const body = d === 0 ? String(a) : (a === 1 ? "" : a) + (d === 1 ? v : v + sup(d)); s += s ? (c < 0 ? " − " : " + ") + body : (c < 0 ? "−" : "") + body; }); return s || "0"; };
  const polyV = (cs, x) => cs.reduce((acc, c) => acc * x + c, 0);
  const mulP = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  const fromRoots = rs => rs.reduce((p, r) => mulP(p, [1, -r]), [1]);
  const derivP = cs => { const n = cs.length - 1; return cs.slice(0, -1).map((c, i) => c * (n - i)); };
  const piS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; if (n === 0) return "0"; const s = n < 0 ? "−" : "", a = Math.abs(n); return s + (a === 1 ? "" : a) + "π" + (d === 1 ? "" : "/" + d); };
  const EX = [[0, "0"], [0.5, "1/2"], [Math.SQRT2 / 2, "√2/2"], [Math.sqrt(3) / 2, "√3/2"], [1, "1"], [1 / Math.sqrt(3), "√3/3"], [Math.sqrt(3), "√3"]];
  const exS = v => { const a = Math.abs(v); const m = EX.find(([x]) => Math.abs(x - a) < 1e-9); if (!m) return null; return (v < -1e-9 ? "−" : "") + m[1]; };
  const fact = n => n <= 1 ? 1 : n * fact(n - 1);
  const nPr = (n, r) => fact(n) / fact(n - r);
  const nCr = (n, r) => Math.round(nPr(n, r) / fact(r));
  const yEq = (mS, c) => `y = ${mS}${c ? (c > 0 ? " + " + c : " − " + -c) : ""}`;
  const r2 = x => Math.round(x * 100) / 100;
  const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360];

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== FUNCTIONS, RELATIONS AND GRAPHS ===================== */
  add({ id: "m11f1", unit: "Functions and graphs", code: "Methods Unit 1 · Functions, relations and graphs", icon: "📍", title: "Coordinate geometry and linear functions",
    learn: ["Midpoint and distance between points", "Gradient and the equation of a line", "Parallel and perpendicular lines", "Linear models"],
    html: `<h3>Key formulas</h3><table class="tbtable"><tr><th>Midpoint</th><td>((x₁ + x₂)/2, (y₁ + y₂)/2)</td></tr><tr><th>Distance</th><td>√((x₂ − x₁)² + (y₂ − y₁)²)</td></tr><tr><th>Gradient</th><td>m = (y₂ − y₁)/(x₂ − x₁)</td></tr><tr><th>Line</th><td>y − y₁ = m(x − x₁) or y = mx + c</td></tr></table>
      ${eg("A(1, 2) and B(7, 10): midpoint (4, 6), distance √(36 + 64) = 10, gradient 8/6 = 4/3")}
      <h3>Parallel and perpendicular</h3><p>Parallel lines: m₁ = m₂. Perpendicular lines: m₁ × m₂ = −1.</p>${eg("Perpendicular to y = 2x + 5 through (4, 1): m = −1/2 → y − 1 = −½(x − 4) → y = −x/2 + 3")}
      <div class="tip">💡 Methods loves exact answers: leave distances as surds like 2√5 unless told to round.</div>`,
    gens: [
      () => { let x1, y1, x2, y2; do { x1 = R(-8, 8); y1 = R(-8, 8); x2 = x1 + 2 * nz(-5, 5); y2 = y1 + 2 * nz(-5, 5); } while (x1 + x2 === y1 + y2); const C = pt((x1 + x2) / 2, (y1 + y2) / 2); return txtQ(`Find the midpoint of ${pt(x1, y1)} and ${pt(x2, y2)}.`, C, uniq(C, [pt(x1 + x2, y1 + y2), pt((x2 - x1) / 2, (y2 - y1) / 2), pt((y1 + y2) / 2, (x1 + x2) / 2), pt((x1 - x2) / 2, (y1 - y2) / 2), pt((x1 + x2) / 2 + 1, (y1 + y2) / 2), pt(x2, y2)]), `Average the x's and the y's: ${C}.`); },
      () => { const [a, b, c] = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25]]), x1 = R(-5, 5), y1 = R(-5, 5), sx = P([1, -1]), sy = P([1, -1]); return numQ(`Find the distance between ${pt(x1, y1)} and ${pt(x1 + sx * a, y1 + sy * b)}.`, c, `√(${a}² + ${b}²) = √${a * a + b * b} = ${c}.`, [a + b, a * a + b * b, Math.abs(a - b), c + 1]); },
      () => { let x1, y1, x2, y2; do { x1 = R(-6, 6); y1 = R(-6, 6); x2 = R(-6, 6); y2 = R(-6, 6); } while (x1 === x2 || y1 === y2 || Math.abs(y2 - y1) === Math.abs(x2 - x1)); const C = frI(y2 - y1, x2 - x1); return txtQ(`Find the gradient of the line through ${pt(x1, y1)} and ${pt(x2, y2)}.`, C, uniq(C, [frI(x2 - x1, y2 - y1), frI(y1 - y2, x2 - x1), frI(y2 + y1, x2 + x1 || 1), frI(-(x2 - x1), y2 - y1)]), `m = (${N(y2)} − ${sgn(y1)})/(${N(x2)} − ${sgn(x1)}) = ${C}.`); },
      () => { const m = P([2, 3, 4, -2, -3, -4]), k = R(-3, 3), x1 = m * k, c = R(-5, 6), y1 = -x1 / m + c, mS = m > 0 ? `−x/${m}` : `x/${-m}`, C = yEq(mS, c); return txtQ(`Find the equation of the line perpendicular to y = ${lin(m, R(-5, 5))} that passes through ${pt(x1, y1)}.`, C, uniq(C, [yEq(m > 0 ? `x/${m}` : `−x/${-m}`, c), yEq(term(m, "x"), y1 - m * x1), yEq(mS, -c), yEq(mS, y1), yEq(term(-m, "x"), c), yEq(mS, c + 1)]), `Perpendicular gradient = ${frI(-1, m)}. Substitute ${pt(x1, y1)}: c = ${N(c)}. So ${C}.`); },
      () => { const f = R(20, 80), r = R(2, 9), t = R(3, 15); return numQ(`A plumber charges a call-out fee of $${f} plus $${r * 5} per 15 minutes. What does a job lasting ${t * 15} minutes cost?`, f + r * 5 * t, `C = ${f} + ${r * 5}n where n = ${t} lots of 15 minutes: ${f} + ${r * 5 * t} = $${f + r * 5 * t}.`, [f * t + r * 5, r * 5 * t, f + r * 5 * t * 15], { fmt: x => "$" + N(x) }); },
      bank([
        ["Two lines have gradients 3/4 and −4/3. They are…", "Perpendicular", ["Parallel", "The same line", "Neither"], "(3/4) × (−4/3) = −1."],
        ["What is the gradient of a vertical line?", "Undefined", ["0", "1", "−1"], "The run is 0, and you can't divide by 0."],
        ["What is the y-intercept of 3x + 2y = 12?", "6", ["4", "12", "3"], "Set x = 0: 2y = 12, y = 6."],
        ["What is the x-intercept of 3x + 2y = 12?", "4", ["6", "12", "2"], "Set y = 0: 3x = 12, x = 4."]
      ])
    ] });

  add({ id: "m11f2", unit: "Functions and graphs", code: "Methods Unit 1 · Functions, relations and graphs", icon: "🏹", title: "Quadratic functions",
    learn: ["Turning point form and completing the square", "The quadratic formula", "The discriminant", "Axis of symmetry"],
    html: `<h3>Three forms</h3><table class="tbtable"><tr><th>General</th><td>y = ax² + bx + c</td></tr><tr><th>Turning point</th><td>y = a(x − h)² + k, turning point (h, k)</td></tr><tr><th>Factorised</th><td>y = a(x − p)(x − q), x-intercepts p and q</td></tr></table>
      <h3>Completing the square</h3>${eg("x² − 6x + 2 = (x − 3)² − 9 + 2 = (x − 3)² − 7 → turning point (3, −7)")}
      <h3>Quadratic formula</h3>${eg("x = (−b ± √(b² − 4ac)) / 2a")}${eg("x² − 4x + 1 = 0 → x = (4 ± √12)/2 = 2 ± √3")}
      <h3>The discriminant Δ = b² − 4ac</h3><table class="tbtable"><tr><th>Δ > 0</th><td>two solutions (two x-intercepts)</td></tr><tr><th>Δ = 0</th><td>one solution (touches the x-axis)</td></tr><tr><th>Δ < 0</th><td>no real solutions</td></tr></table>
      <p>The axis of symmetry is x = −b/(2a).</p>
      <div class="tip">💡 In (x − 3)², the turning point's x-coordinate is +3. Watch the sign.</div>`,
    gens: [
      () => { const a = P([1, 2, 3, -1, -2]), h = nz(-6, 6), k = nz(-9, 9), C = pt(h, k); return txtQ(`What is the turning point of y = ${a === 1 ? "" : a === -1 ? "−" : N(a)}${fac(-h)}² ${k > 0 ? "+" : "−"} ${Math.abs(k)}?`, C, uniq(C, [pt(-h, k), pt(h, -k), pt(k, h), pt(-h, -k)]), `y = a(x − h)² + k has turning point (h, k) = ${C}.`); },
      () => { const h = nz(-6, 6), c = R(-9, 12), k = c - h * h, C = `y = ${fac(h)}² ${k > 0 ? "+ " + k : k < 0 ? "− " + -k : ""}`.trim(); return txtQ(`Write y = ${quad(1, 2 * h, c)} in turning point form.`, C, uniq(C, [`y = ${fac(-h)}² ${k > 0 ? "+ " + k : k < 0 ? "− " + -k : ""}`.trim(), `y = ${fac(h)}² ${c > 0 ? "+ " + c : c < 0 ? "− " + -c : ""}`.trim(), `y = ${fac(2 * h)}² ${k > 0 ? "+ " + k : k < 0 ? "− " + -k : ""}`.trim(), `y = ${fac(h)}² ${c + h * h > 0 ? "+ " + (c + h * h) : "− " + -(c + h * h)}`]), `Half of ${N(2 * h)} is ${N(h)}: ${fac(h)}² = ${quad(1, 2 * h, h * h)}, so subtract ${h * h} and add ${N(c)}: ${C}.`); },
      () => { const t = R(0, 2); let b, c; if (t === 0) { do { b = nz(-8, 8); c = R(-10, 10); } while (b * b - 4 * c <= 0); } else if (t === 1) { const r = nz(-5, 5); b = -2 * r; c = r * r; } else { do { b = R(-5, 5); c = R(1, 15); } while (b * b - 4 * c >= 0); } const d = b * b - 4 * c, C = ["Two real solutions", "Exactly one real solution", "No real solutions"][t]; return txtQ(`How many real solutions does ${quad(1, b, c)} = 0 have?`, C, ["Two real solutions", "Exactly one real solution", "No real solutions", "Infinitely many solutions"].filter(x => x !== C), `Δ = b² − 4ac = ${N(b * b)} − ${N(4 * c)} = ${N(d)}, which is ${d > 0 ? "positive" : d === 0 ? "zero" : "negative"}.`); },
      () => { let h, k; do { h = nz(-5, 5); k = R(2, 12); } while (Number.isInteger(Math.sqrt(k))); const c = h * h - k, C = `x = ${N(h)} ± √${k}`; return txtQ(`Solve ${quad(1, -2 * h, c)} = 0.`, C, uniq(C, [`x = ${N(-h)} ± √${k}`, `x = ${N(h)} ± ${k}`, `x = ${N(h)} ± √${4 * k}`, `x = ${N(2 * h)} ± √${k}`]), `x = (${N(2 * h)} ± √${4 * k})/2 = ${N(h)} ± √${k}.`); },
      () => { const s = R(1, 9), cc = s * s, C = `k = ±${2 * s}`; return txtQ(`For what values of k does x² + kx + ${cc} = 0 have exactly one solution?`, C, uniq(C, [`k = ${2 * s}`, `k = ±${s}`, `k = ±${cc}`, `k = ±${4 * cc}`]), `One solution when Δ = k² − 4(${cc}) = 0, so k² = ${4 * cc} and k = ±${2 * s}.`); },
      () => { const a = P([1, 2, 3, -1, -2]), h = nz(-6, 6), b = -2 * a * h, c = R(-9, 9); return numQ(`Find the axis of symmetry of y = ${quad(a, b, c)}. (Give the x-value.)`, h, `x = −b/(2a) = ${N(-b)}/${N(2 * a)} = ${N(h)}.`, [-h, b, -b, h * 2], { allowNeg: true, fmt: x => "x = " + N(x) }); }
    ] });

  add({ id: "m11f3", unit: "Functions and graphs", code: "Methods Unit 1 · Algebra, number and structure", icon: "〰️", title: "Cubic and polynomial functions",
    learn: ["Polynomial vocabulary: degree, leading coefficient", "The remainder theorem", "The factor theorem", "Solving and sketching cubics"],
    html: `<h3>Vocabulary</h3><p>In P(x) = 2x³ − 5x + 1 the <b>degree</b> is 3 and the <b>leading coefficient</b> is 2.</p>
      <h3>Remainder theorem</h3><p>When P(x) is divided by (x − a), the remainder is <b>P(a)</b>.</p>${eg("P(x) = x³ − 2x + 5 divided by (x − 2): remainder P(2) = 8 − 4 + 5 = 9")}
      <h3>Factor theorem</h3><p>If P(a) = 0, then (x − a) is a factor.</p>${eg("P(x) = x³ − 7x + 6: P(1) = 0, so (x − 1) is a factor → P(x) = (x − 1)(x − 2)(x + 3)")}
      <h3>Sketching cubics</h3><ul><li>x-intercepts from the factors; y-intercept = P(0)</li><li>positive leading coefficient: starts low, ends high</li><li>a repeated factor (x − a)² touches the axis at a</li></ul>
      <div class="tip">💡 To find a first factor, try factors of the constant term: ±1, ±2, ±3…</div>`,
    gens: [
      () => { const cs = [1, R(-4, 4), R(-6, 6), R(-9, 9)], a = nz(-3, 3), r = polyV(cs, a); return numQ(`Find the remainder when P(x) = ${polyS(cs)} is divided by ${fac(-a)}.`, r, `By the remainder theorem, the remainder is P(${N(a)}) = ${N(r)}.`, [polyV(cs, -a), cs[3], r + a, polyV(cs, 1)], { allowNeg: true }); },
      () => { let rs; do { rs = [nz(-4, 4), nz(-4, 4), nz(-4, 4)]; } while (new Set(rs).size < 3); const cs = fromRoots(rs), r = P(rs), C = fac(-r); return txtQ(`Which of these is a factor of P(x) = ${polyS(cs)}?`, C, uniq(C, [...new Set([-r, r + 1, r - 1, 5, -5, 6, -6, 7].filter(v => v !== 0 && !rs.includes(v)))].slice(0, 3).map(v => fac(-v))), `P(${N(r)}) = 0, so ${C} is a factor. (The roots are ${rs.slice().sort((p, q) => p - q).map(N).join(", ")}.)`); },
      () => { let a, b; do { a = R(1, 7); b = R(1, 7); } while (a === b); const C = `x = −${b}, 0 or ${a}`; return txtQ(`Solve x(x − ${a})(x + ${b}) = 0.`, C, uniq(C, [`x = ${b}, 0 or −${a}`, `x = −${b} or ${a}`, `x = 0, ${a} or ${b}`]), `Null factor law: x = 0, x − ${a} = 0 or x + ${b} = 0.`); },
      () => { let rs; do { rs = [nz(-5, 5), nz(-5, 5), nz(-5, 5)]; } while (new Set(rs).size < 3); const cs = fromRoots(rs), yi = cs[3]; return numQ(`What is the y-intercept of y = ${rs.map(r => fac(-r)).join("")}?`, yi, `Substitute x = 0: ${rs.map(r => "(" + N(-r) + ")").join(" × ")} = ${N(yi)}.`, [-yi, rs.reduce((p, q) => p + q, 0), Math.abs(yi) + 1], { allowNeg: true }); },
      bank([
        ["What is the degree of P(x) = 4x⁵ − x² + 7?", "5", ["4", "7", "2"], "The highest power of x."],
        ["P(x) has a factor (x − 2)². What does its graph do at x = 2?", "Touches the x-axis and turns", ["Crosses the x-axis steeply", "Has a vertical asymptote", "Has a y-intercept of 2"], "A repeated factor gives a turning point on the axis."],
        ["As x → ∞, what happens to y = −2x³ + x?", "y → −∞", ["y → ∞", "y → 0", "y → −2"], "The negative leading term dominates."],
        ["If P(3) = 0, which statement is true?", "(x − 3) is a factor of P(x)", ["(x + 3) is a factor of P(x)", "P(x) has a remainder of 3", "The y-intercept of P is 3"], "Factor theorem."]
      ])
    ] });

  add({ id: "m11f4", unit: "Functions and graphs", code: "Methods Unit 1 · Functions, relations and graphs", icon: "🗺️", title: "Functions, domain, range and inverses",
    learn: ["Relations versus functions", "Function notation", "Domain and range", "Inverse functions"],
    html: `<h3>Functions</h3><p>A <b>function</b> gives exactly one output for each input. On a graph, any vertical line hits it at most once (the vertical line test). A circle is a relation but not a function.</p>
      <h3>Notation</h3>${eg("f(x) = 2x² − 3 → f(4) = 2(16) − 3 = 29")}<p>Mapping notation: f: R → R, f(x) = 2x² − 3.</p>
      <h3>Domain and range</h3><table class="tbtable"><tr><th>Domain</th><td>allowed x-values. Avoid dividing by 0 and square roots of negatives</td></tr><tr><th>Range</th><td>resulting y-values</td></tr></table>${eg("f(x) = √(x − 2): domain [2, ∞) · g(x) = 1/(x + 1): domain R \\ {−1}")}
      <h3>Inverse functions</h3><p>Swap x and y, then make y the subject. The graph of f⁻¹ is the reflection of f in the line y = x. Only one-to-one functions have inverse functions.</p>${eg("f(x) = 3x − 6 → x = 3y − 6 → f⁻¹(x) = (x + 6)/3")}
      <div class="tip">💡 Domain of f⁻¹ = range of f, and range of f⁻¹ = domain of f.</div>`,
    gens: [
      () => { const a = nz(-4, 5), b = R(-9, 9), k = nz(-5, 5), v = a * k * k + b; return numQ(`If f(x) = ${quad(a, 0, b)}, find f(${N(k)}).`, v, `f(${N(k)}) = ${N(a)} × (${N(k)})²${b > 0 ? " + " + b : b < 0 ? " − " + -b : ""} = ${N(v)}.`, [-v, a * k + b, a * 2 * k + b, a * k * k - b], { allowNeg: true }); },
      () => { const a = nz(-8, 8), C = `[${N(a)}, ∞)`; return txtQ(`What is the largest possible domain of f(x) = √(${lin(1, -a)})?`, C, [`(${N(a)}, ∞)`, `(−∞, ${N(a)}]`, `[${N(-a)}, ∞)`], `The expression under the root must be ≥ 0: x ≥ ${N(a)}.`); },
      () => { const h = nz(-6, 6), k = nz(-8, 8), up = Math.random() < .5, C = up ? `[${N(k)}, ∞)` : `(−∞, ${N(k)}]`; return txtQ(`What is the range of y = ${up ? "" : "−"}${fac(-h)}² ${k > 0 ? "+" : "−"} ${Math.abs(k)}?`, C, uniq(C, [up ? `(−∞, ${N(k)}]` : `[${N(k)}, ∞)`, `[${N(h)}, ∞)`, `[${N(-k)}, ∞)`, "R"]), `The turning point is ${pt(h, k)} and the parabola opens ${up ? "up" : "down"}, so the range is ${C}.`); },
      () => { const a = R(2, 9), b = nz(-9, 9), s1 = b > 0 ? "−" : "+", s2 = b > 0 ? "+" : "−", B = Math.abs(b), C = `f⁻¹(x) = (x ${s1} ${B})/${a}`; return txtQ(`Find the inverse of f(x) = ${lin(a, b)}.`, C, [`f⁻¹(x) = (x ${s2} ${B})/${a}`, `f⁻¹(x) = x/${a} ${s1} ${B}`, `f⁻¹(x) = 1/(${lin(a, b)})`], `Swap x and y: x = ${lin(a, b, "y")}. Solve for y: ${C.replace("f⁻¹(x)", "y")}.`); },
      () => { const a = nz(-7, 7), C = `R \\ {${N(a)}}`; return txtQ(`What is the largest possible domain of g(x) = 1/(${lin(1, -a)})?`, C, [`R \\ {${N(-a)}}`, `(${N(a)}, ∞)`, "R"], `The denominator can't be 0, so x ≠ ${N(a)}.`); },
      bank([
        ["Which relation is NOT a function?", "x² + y² = 9", ["y = x² + 1", "y = 2x − 7", "y = √x"], "A circle fails the vertical line test."],
        ["The graph of f⁻¹ is a reflection of f in which line?", "y = x", ["y = 0", "x = 0", "y = −x"], "Inverses swap x and y."],
        ["Why does f(x) = x² (with domain R) not have an inverse function?", "It isn't one-to-one", ["It has no y-intercept", "Its range is all of R", "It isn't a polynomial"], "Two x-values give the same y (e.g. f(2) = f(−2))."],
        ["If f has domain [0, 5] and range [1, 26], what is the domain of f⁻¹?", "[1, 26]", ["[0, 5]", "[0, 26]", "[1, 5]"], "Domain of f⁻¹ = range of f."]
      ])
    ] });

  add({ id: "m11f5", unit: "Functions and graphs", code: "Methods Unit 1 · Functions, relations and graphs", icon: "🔄", title: "Transformations of graphs",
    learn: ["Translations", "Reflections in the axes", "Dilations from the axes", "Combining transformations"],
    html: `<h3>Rules</h3><table class="tbtable"><tr><th>Translate h right, k up</th><td>y = f(x − h) + k</td></tr><tr><th>Reflect in the x-axis</th><td>y = −f(x)</td></tr><tr><th>Reflect in the y-axis</th><td>y = f(−x)</td></tr><tr><th>Dilate by factor a from the x-axis</th><td>y = a f(x) (stretches vertically)</td></tr><tr><th>Dilate by factor b from the y-axis</th><td>y = f(x/b) (stretches horizontally)</td></tr></table>
      ${eg("y = x² dilated by 3 from the x-axis, then translated 2 right and 1 down: y = 3(x − 2)² − 1")}
      <h3>Mapping points</h3><p>A translation of (h, k) moves (x, y) to (x + h, y + k). Reflection in the x-axis: (x, y) → (x, −y).</p>
      <div class="tip">💡 Changes inside the brackets (to x) feel 'backwards': x − 2 shifts the graph RIGHT by 2.</div>`,
    gens: [
      () => { const h = nz(-6, 6), k = nz(-6, 6), f = P([["x²", h => `${fac(-h)}²`], ["x³", h => `${fac(-h)}³`], ["√x", h => `√${fac(-h)}`]]), C = `y = ${f[1](h)} ${k > 0 ? "+" : "−"} ${Math.abs(k)}`; return txtQ(`The graph of y = ${f[0]} is translated ${Math.abs(h)} unit${Math.abs(h) > 1 ? "s" : ""} ${h > 0 ? "right" : "left"} and ${Math.abs(k)} unit${Math.abs(k) > 1 ? "s" : ""} ${k > 0 ? "up" : "down"}. What is its new rule?`, C, uniq(C, [`y = ${f[1](-h)} ${k > 0 ? "+" : "−"} ${Math.abs(k)}`, `y = ${f[1](h)} ${k > 0 ? "−" : "+"} ${Math.abs(k)}`, `y = ${f[1](-h)} ${k > 0 ? "−" : "+"} ${Math.abs(k)}`]), `Right/left goes inside the bracket with the opposite sign; up/down goes outside: ${C}.`); },
      () => { const x = nz(-6, 6), y = nz(-6, 6), h = nz(-5, 5), k = nz(-5, 5), C = pt(x + h, y + k); return txtQ(`The point ${pt(x, y)} is translated by ${h > 0 ? h + " right" : -h + " left"} and ${k > 0 ? k + " up" : -k + " down"}. Where does it end up?`, C, uniq(C, [pt(x - h, y - k), pt(x + h, y - k), pt(x - h, y + k), pt(x + k, y + h)]), `Add ${N(h)} to x and ${N(k)} to y: ${C}.`); },
      () => { const a = P([2, 3, 4, 5]), h = nz(-5, 5), k = nz(-6, 6), C = `y = ${a}${fac(-h)}² ${k > 0 ? "+" : "−"} ${Math.abs(k)}`; return txtQ(`y = x² is dilated by a factor of ${a} from the x-axis, then translated ${Math.abs(h)} ${h > 0 ? "right" : "left"} and ${Math.abs(k)} ${k > 0 ? "up" : "down"}. What is the new rule?`, C, uniq(C, [`y = ${a}${fac(h)}² ${k > 0 ? "+" : "−"} ${Math.abs(k)}`, `y = ${fac(-h)}² ${k > 0 ? "+" : "−"} ${Math.abs(k)}`, `y = (${a}x ${h > 0 ? "−" : "+"} ${Math.abs(h)})² ${k > 0 ? "+" : "−"} ${Math.abs(k)}`, `y = ${a}${fac(-h)}² ${k > 0 ? "−" : "+"} ${Math.abs(k)}`]), `Dilation multiplies the whole function by ${a}; then shift: ${C}.`); },
      bank([
        ["What transformation maps y = f(x) to y = −f(x)?", "Reflection in the x-axis", ["Reflection in the y-axis", "Translation down by 1", "Dilation by factor −1 from the y-axis"], "Every y-value changes sign."],
        ["What transformation maps y = f(x) to y = f(−x)?", "Reflection in the y-axis", ["Reflection in the x-axis", "Translation left by 1", "Dilation by factor 2 from the x-axis"], "Every x-value changes sign."],
        ["What does y = f(x/2) do to the graph of y = f(x)?", "Dilates it by factor 2 from the y-axis", ["Dilates it by factor 2 from the x-axis", "Dilates it by factor 1/2 from the y-axis", "Translates it 2 units right"], "Replacing x with x/2 stretches horizontally by 2."],
        ["The point (3, 4) is reflected in the x-axis. Where does it go?", "(3, −4)", ["(−3, 4)", "(−3, −4)", "(4, 3)"], "y changes sign."],
        ["y = 1/x is translated 2 units right. What is the new vertical asymptote?", "x = 2", ["x = −2", "y = 2", "y = −2"], "y = 1/(x − 2) has an asymptote at x = 2."]
      ])
    ] });

  add({ id: "m11f6", unit: "Functions and graphs", code: "Methods Unit 2 · Functions, relations and graphs", icon: "📈", title: "Exponential functions and index laws",
    learn: ["Rational indices", "Solving exponential equations", "Graphs of y = a·bˣ + c", "Exponential models"],
    html: `<h3>Rational indices</h3>${eg("a^(1/n) = ⁿ√a &nbsp;·&nbsp; a^(m/n) = (ⁿ√a)ᵐ &nbsp;·&nbsp; 8^(2/3) = (∛8)² = 4")}${eg("a⁻ⁿ = 1/aⁿ &nbsp;·&nbsp; 16^(−1/2) = 1/4")}
      <h3>Solving equations</h3><p>Write both sides with the same base, then equate indices.</p>${eg("9ˣ = 27 → 3^(2x) = 3³ → 2x = 3 → x = 3/2")}
      <h3>Graphs</h3><p>y = a·bˣ + c (b > 0, b ≠ 1) has a horizontal asymptote at <b>y = c</b> and y-intercept <b>a + c</b>. If b > 1 it grows; if 0 < b < 1 it decays.</p>
      <h3>Models</h3>${eg("Bacteria doubling every 3 hours from 500: N = 500 × 2^(t/3)")}
      <div class="tip">💡 Exponential graphs never touch their asymptote.</div>`,
    gens: [
      () => { const k = nz(-5, 6); return numQ(`Solve 4ˣ = 2^(x ${k > 0 ? "+" : "−"} ${Math.abs(k)}).`, k, `4ˣ = 2^(2x), so 2x = x ${k > 0 ? "+" : "−"} ${Math.abs(k)} and x = ${N(k)}.`, [-k, 2 * k, k / 2, k + 1], { allowNeg: true }); },
      () => { const [p, m, n] = P([[2, 2, 3], [3, 2, 3], [2, 3, 4], [2, 2, 5], [5, 2, 3], [2, 3, 2], [3, 3, 2], [2, 4, 3]]), a = p ** m, b = p ** n, C = frI(n, m); return txtQ(`Solve ${a}ˣ = ${b}.`, C, uniq(C, [frI(m, n), frI(b, a), String(n), frI(n, m + 1)]), `${a} = ${p}${sup(m)} and ${b} = ${p}${sup(n)}, so ${m}x = ${n} and x = ${C}.`); },
      () => { const a = nz(-4, 5), b = P([2, 3, 5]), c = nz(-6, 6), C = `y = ${N(c)}`; return txtQ(`What is the horizontal asymptote of y = ${a === 1 ? "" : a === -1 ? "−" : N(a) + " × "}${b}ˣ ${c > 0 ? "+" : "−"} ${Math.abs(c)}?`, C, uniq(C, [`y = ${N(a + c)}`, `y = ${N(-c)}`, "y = 0", `x = ${N(c)}`]), `As x → −∞, ${b}ˣ → 0, so y → ${N(c)}. (The y-intercept is ${N(a + c)}.)`); },
      () => { const [b, f, v] = P([[8, "2/3", 4], [27, "2/3", 9], [16, "3/4", 8], [32, "3/5", 8], [125, "2/3", 25], [9, "3/2", 27], [4, "5/2", 32], [64, "2/3", 16], [81, "3/4", 27]]); return numQ(`Evaluate ${b}^(${f}).`, v, `Take the root first, then the power: ${b}^(${f}) = ${v}.`, [Math.round(b * +f.split("/")[0] / +f.split("/")[1]), v * 2, Math.round(Math.sqrt(v)), b / 2], { allowDec: false }); },
      () => { const [b, n, d] = P([[16, 1, 2], [8, 1, 3], [27, 1, 3], [25, 1, 2], [4, 3, 2], [9, 3, 2], [8, 2, 3]]), v = Math.round(Math.pow(b, n / d)), C = `1/${v}`; return txtQ(`Evaluate ${b}^(−${n}/${d}).`, C, uniq(C, [`−${v}`, String(v), `−1/${v}`, `1/${b}`]), `${b}^(${n}/${d}) = ${v}, and the negative index means the reciprocal: ${C}.`); },
      () => { const N0 = 100 * R(2, 9), d = P([2, 3, 4, 5]), k = R(2, 5), t = d * k; return numQ(`A population starts at ${N0} and doubles every ${d} hours: N = ${N0} × 2^(t/${d}). What is N after ${t} hours?`, N0 * 2 ** k, `t/${d} = ${k}, so N = ${N0} × 2${sup(k)} = ${N0 * 2 ** k}.`, [N0 * 2 * k, N0 * 2 ** t, N0 * k, N0 * 2 ** (k - 1)]); }
    ] });

  add({ id: "m11f7", unit: "Functions and graphs", code: "Methods Unit 2 · Algebra, number and structure", icon: "🪵", title: "Logarithms",
    learn: ["What a logarithm means", "Logarithm laws", "Solving exponential equations with logs", "Logarithmic equations"],
    html: `<h3>Definition</h3>${eg("log_b(y) = x means bˣ = y &nbsp;·&nbsp; log₂ 32 = 5 because 2⁵ = 32")}
      <h3>Laws</h3><table class="tbtable"><tr><th>Product</th><td>log_b(m) + log_b(n) = log_b(mn)</td></tr><tr><th>Quotient</th><td>log_b(m) − log_b(n) = log_b(m/n)</td></tr><tr><th>Power</th><td>log_b(mᵖ) = p·log_b(m)</td></tr><tr><th>Special</th><td>log_b(1) = 0, log_b(b) = 1</td></tr></table>
      ${eg("log₆ 4 + log₆ 9 = log₆ 36 = 2")}
      <h3>Solving</h3>${eg("2ˣ = 7 → x = log₂ 7 (exact) ≈ 2.807")}${eg("log₃(x) = 4 → x = 3⁴ = 81")}
      <div class="tip">💡 You can only take the log of a positive number.</div>`,
    gens: [
      () => { const b = P([2, 3, 5, 10]), k = b === 2 ? R(-3, 7) : R(-2, 4), v = b ** k, s = k >= 0 ? String(v) : `1/${b ** -k}`; return numQ(`Evaluate log${b === 10 ? "₁₀" : String(b).split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join("")} ${s}.`, k, `${b}${supN(k)} = ${s}, so the answer is ${N(k)}.`, [-k, k + 1, v / b, k - 1], { allowNeg: true }); },
      () => { const [b, m, n, ans] = P([[6, 4, 9, 2], [10, 2, 50, 2], [10, 4, 25, 2], [10, 20, 50, 3], [2, 4, 8, 5], [3, 9, 27, 5], [12, 3, 48, 2], [10, 8, 125, 3]]), sb = String(b).split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join(""); return numQ(`Evaluate log${sb} ${m} + log${sb} ${n}.`, ans, `log${sb} ${m} + log${sb} ${n} = log${sb} ${m * n} = ${ans}, since ${b}${sup(ans)} = ${m * n}.`, [ans + 1, m + n, ans * 2, Math.round(Math.log(m + n) / Math.log(b))]); },
      () => { const [b, m, n, ans] = P([[3, 54, 2, 3], [2, 96, 3, 5], [5, 250, 2, 3], [10, 5000, 5, 3], [2, 40, 5, 3], [3, 162, 2, 4]]), sb = String(b).split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join(""); return numQ(`Evaluate log${sb} ${m} − log${sb} ${n}.`, ans, `log${sb} ${m} − log${sb} ${n} = log${sb} ${m / n} = ${ans}.`, [ans + 1, m - n, ans - 1, Math.round(m / n)]); },
      () => { const b = P([2, 3, 5]), y = P([7, 11, 13, 6, 10, 20].filter(v => !Number.isInteger(Math.log(v) / Math.log(b)))), sb = "₀₁₂₃₄₅₆₇₈₉"[b], C = `x = log${sb} ${y}`; return txtQ(`Solve ${b}ˣ = ${y}, giving an exact answer.`, C, [`x = ${frI(y, b)}`, `x = log${y.toString().split("").map(c => "₀₁₂₃₄₅₆₇₈₉"[c]).join("")} ${b}`, `x = ${b}${sup(y)}`], `By definition, ${b}ˣ = ${y} means x = log${sb} ${y}.`); },
      () => { const b = P([2, 3, 4, 5]), k = R(2, b === 2 ? 6 : 4), sb = "₀₁₂₃₄₅₆₇₈₉"[b]; return numQ(`Solve log${sb}(x) = ${k}.`, b ** k, `x = ${b}${sup(k)} = ${b ** k}.`, [b * k, k ** b, b ** (k - 1), b + k]); },
      bank([
        ["Which is equivalent to log_b(m) + log_b(n)?", "log_b(mn)", ["log_b(m + n)", "log_b(m) × log_b(n)", "log_b(m/n)"], "The product law."],
        ["What is log₇ 1?", "0", ["1", "7", "Undefined"], "7⁰ = 1."],
        ["Which is equivalent to 3 log₂ 5?", "log₂ 125", ["log₂ 15", "log₂ 8", "log₆ 5"], "Power law: 3 log₂ 5 = log₂ 5³."],
        ["Why can't you find log₂(−8)?", "No power of 2 gives a negative number", ["Because −8 isn't a whole number", "Because logs only use base 10", "Because 2 is an even number"], "2ˣ > 0 for all x."]
      ])
    ] });

  add({ id: "m11f8", unit: "Functions and graphs", code: "Methods Unit 2 · Functions, relations and graphs", icon: "⭕", title: "The unit circle and radians",
    learn: ["Radian measure", "The unit circle", "Exact values", "Signs of sin, cos and tan in each quadrant"],
    html: `<h3>Radians</h3><p>π radians = 180°. To convert degrees to radians, multiply by π/180.</p>${eg("60° = π/3 &nbsp;·&nbsp; 135° = 3π/4 &nbsp;·&nbsp; 3π/2 = 270°")}
      <h3>The unit circle</h3><p>For an angle θ measured anticlockwise from the positive x-axis, the point on the unit circle is (cos θ, sin θ), and tan θ = sin θ / cos θ.</p>
      <h3>Exact values</h3><table class="tbtable"><tr><th>θ</th><th>sin θ</th><th>cos θ</th><th>tan θ</th></tr><tr><td>π/6 (30°)</td><td>1/2</td><td>√3/2</td><td>√3/3</td></tr><tr><td>π/4 (45°)</td><td>√2/2</td><td>√2/2</td><td>1</td></tr><tr><td>π/3 (60°)</td><td>√3/2</td><td>1/2</td><td>√3</td></tr></table>
      <h3>Quadrants: ASTC</h3><p>All positive in Q1, Sin in Q2, Tan in Q3, Cos in Q4 ('All Stations To Central').</p>
      <h3>Arc length</h3>${eg("l = rθ (θ in radians): r = 6, θ = π/3 → l = 2π")}
      <div class="tip">💡 Use symmetry: sin(5π/6) = sin(π/6) = 1/2, because 5π/6 is in Q2 where sin is positive.</div>`,
    gens: [
      () => { const d = P(SPECIAL.filter(x => x)), C = piS(d, 180); return txtQ(`Convert ${d}° to radians.`, C, uniq(C, [piS(d, 90), piS(d, 360), piS(180, d), piS(d + 30, 180)]), `${d} × π/180 = ${C}.`); },
      () => { const d = P(SPECIAL.filter(x => x)); return numQ(`Convert ${piS(d, 180)} radians to degrees.`, d, `Replace π with 180°: ${d}°.`, [d / 2, d * 2, 180 - d, d + 30], { fmt: x => N(x) + "°" }); },
      () => { let d, fn, v; do { d = P(SPECIAL); fn = P(["sin", "cos", "tan"]); v = fn === "sin" ? Math.sin(d * D2R) : fn === "cos" ? Math.cos(d * D2R) : Math.tan(d * D2R); } while ((fn === "tan" && Math.abs(Math.cos(d * D2R)) < 1e-9) || !exS(v)); const C = exS(v), pool = ["0", "1/2", "−1/2", "√2/2", "−√2/2", "√3/2", "−√3/2", "1", "−1", "√3", "−√3", "√3/3", "−√3/3"]; const near = [exS(-v), exS(fn === "sin" ? Math.cos(d * D2R) : Math.sin(d * D2R))].filter(x => x && x !== C); return txtQ(`Find the exact value of ${fn}(${piS(d, 180)}).`, C, uniq(C, [...near, ...SH(pool)]).slice(0, 3), `${piS(d, 180)} is ${d}°. Using the unit circle and quadrant signs, ${fn}(${piS(d, 180)}) = ${C}.`); },
      () => { const [s, c, q] = P([["positive", "negative", "Quadrant 2"], ["negative", "negative", "Quadrant 3"], ["negative", "positive", "Quadrant 4"], ["positive", "positive", "Quadrant 1"]]); return txtQ(`sin θ is ${s} and cos θ is ${c}. Which quadrant is θ in?`, q, ["Quadrant 1", "Quadrant 2", "Quadrant 3", "Quadrant 4"].filter(x => x !== q), "Remember ASTC: All, Sin, Tan, Cos are positive in quadrants 1 to 4."); },
      () => { const [p, q] = P([[1, 3], [1, 6], [2, 3], [1, 4], [3, 4], [5, 6], [1, 2]]), r = q * R(1, 4), n = r * p / q, C = piS(n, 1); return txtQ(`Find the exact length of an arc with radius ${r} cm and angle ${piS(p, q)}.`, C + " cm", uniq(C + " cm", [piS(r * p, 1) + " cm", piS(n, 2) + " cm", piS(r * r * p, q) + " cm", piS(2 * n, 1) + " cm", piS(n + 1, 1) + " cm", piS(r * p, 2 * q) + " cm", piS(n + 2, 1) + " cm", piS(n, 4) + " cm"]), `l = rθ = ${r} × ${piS(p, q)} = ${C} cm.`); }
    ] });

  add({ id: "m11f9", unit: "Functions and graphs", code: "Methods Unit 2 · Functions, relations and graphs", icon: "🌊", title: "Graphs of circular functions",
    learn: ["Graphs of sin, cos and tan", "Amplitude and period", "Vertical translations and range", "Solving simple trig equations"],
    html: `<h3>y = a sin(nx) + c and y = a cos(nx) + c</h3><table class="tbtable"><tr><th>Amplitude</th><td>|a|: half the distance from max to min</td></tr><tr><th>Period</th><td>2π/n: the length of one full cycle</td></tr><tr><th>Mean (centre) line</th><td>y = c</td></tr><tr><th>Range</th><td>[c − |a|, c + |a|]</td></tr></table>
      ${eg("y = 3 sin(2x) + 1: amplitude 3, period π, range [−2, 4]")}
      <h3>tan</h3><p>y = tan(x) has period π and vertical asymptotes at x = π/2 + kπ.</p>
      <h3>Solving</h3>${eg("sin x = 1/2 for x ∈ [0, 2π]: x = π/6 or x = π − π/6 = 5π/6")}
      <div class="tip">💡 A negative a reflects the graph in its mean line; the amplitude is still positive.</div>`,
    gens: [
      () => { const a = nz(-6, 6), n = R(1, 4), c = R(-4, 4), fn = P(["sin", "cos"]); return numQ(`What is the amplitude of y = ${a === 1 ? "" : a === -1 ? "−" : N(a)} ${fn}(${n === 1 ? "" : n}x)${c ? (c > 0 ? " + " + c : " − " + -c) : ""}?`, Math.abs(a), `Amplitude = |a| = ${Math.abs(a)}.`, [a, Math.abs(a) * 2, n, Math.abs(c) + Math.abs(a)]); },
      () => { const n = P([1, 2, 3, 4, 6]), fn = P(["sin", "cos"]), C = piS(2, n); return txtQ(`What is the period of y = ${R(2, 5)} ${fn}(${n === 1 ? "" : n}x)?`, C, uniq(C, [piS(2 * n, 1), piS(1, n), piS(4, n), piS(n, 2)]), `Period = 2π/n = 2π/${n} = ${C}.`); },
      () => { const a = R(1, 6), c = nz(-5, 5), fn = P(["sin", "cos"]), C = `[${N(c - a)}, ${N(c + a)}]`; return txtQ(`What is the range of y = ${a === 1 ? "" : a} ${fn}(x) ${c > 0 ? "+" : "−"} ${Math.abs(c)}?`, C, uniq(C, [`[${N(-a)}, ${N(a)}]`, `[${N(c)}, ${N(c + a)}]`, `[${N(c - 2 * a)}, ${N(c + 2 * a)}]`, `[${N(-c - a)}, ${N(-c + a)}]`]), `The graph oscillates ${a} above and below y = ${N(c)}: range ${C}.`); },
      () => { const a = R(1, 7), c = nz(-5, 6); return numQ(`What is the maximum value of y = ${R(0, 1) ? "−" : ""}${a === 1 ? "" : a} cos(2x) ${c > 0 ? "+" : "−"} ${Math.abs(c)}?`, c + a, `Maximum = mean line + amplitude = ${N(c)} + ${a} = ${N(c + a)}.`, [c - a, a, c, a * 2 + c], { allowNeg: true }); },
      () => { const [v, sol] = P([["1/2", "x = π/6 or x = 5π/6"], ["√2/2", "x = π/4 or x = 3π/4"], ["√3/2", "x = π/3 or x = 2π/3"]]), all = ["x = π/6 or x = 5π/6", "x = π/4 or x = 3π/4", "x = π/3 or x = 2π/3", "x = π/6 or x = 7π/6", "x = π/3 or x = 4π/3"]; return txtQ(`Solve sin x = ${v} for x ∈ [0, 2π].`, sol, all.filter(s => s !== sol).slice(0, 3), `The first-quadrant angle is ${sol.split(" ")[2]}. sin is also positive in Q2: π minus that angle.`); },
      bank([
        ["What is the period of y = tan x?", "π", ["2π", "π/2", "4π"], "tan repeats every π."],
        ["Where does y = cos x have its maximum on [0, 2π]?", "x = 0 and x = 2π", ["x = π/2 only", "x = π only", "x = 3π/2 only"], "cos 0 = cos 2π = 1."],
        ["How does y = −sin x compare with y = sin x?", "It's reflected in the x-axis", ["It's shifted right by π/2", "It has double the period", "It has half the amplitude"], "Every y-value changes sign."]
      ])
    ] });
  /* ===================== CALCULUS ===================== */
  add({ id: "m11c1", unit: "Calculus", code: "Methods Unit 1 · Calculus", icon: "📐", title: "Rates of change and first principles",
    learn: ["Average rate of change (gradient of a chord)", "Instantaneous rate of change (gradient of a tangent)", "Limits", "The derivative from first principles"],
    html: `<h3>Average rate of change</h3>${eg("Between x = a and x = b: (f(b) − f(a)) / (b − a)")}${eg("f(x) = x² from x = 1 to x = 4: (16 − 1)/3 = 5")}
      <h3>Instantaneous rate of change</h3><p>Shrink the interval until the chord becomes a tangent. The gradient of the tangent is the <b>derivative</b>.</p>
      <h3>First principles</h3>${eg("f′(x) = lim (h → 0) [f(x + h) − f(x)] / h")}${eg("f(x) = x²: [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x")}
      <h3>Notation</h3><p>f′(x), dy/dx and 'the gradient function' all mean the derivative.</p>
      <div class="tip">💡 Displacement → (rate of change) → velocity → (rate of change) → acceleration.</div>`,
    gens: [
      () => { const a = nz(-3, 3), b = R(-6, 6), c = R(-9, 9), x1 = R(-4, 3), x2 = x1 + R(1, 4), f = x => a * x * x + b * x + c, ans = (f(x2) - f(x1)) / (x2 - x1); return numQ(`Find the average rate of change of f(x) = ${quad(a, b, c)} between x = ${N(x1)} and x = ${N(x2)}.`, ans, `(f(${N(x2)}) − f(${N(x1)}))/(${N(x2)} − ${sgn(x1)}) = (${N(f(x2))} − ${sgn(f(x1))})/${x2 - x1} = ${N(ans)}.`, [f(x2) - f(x1), 2 * a * x2 + b, ans + a, -ans], { allowNeg: true }); },
      () => { const a = P([1, 2, 3, 5]), t1 = R(0, 3), t2 = t1 + R(1, 4), s = t => a * t * t, v = (s(t2) - s(t1)) / (t2 - t1); return numQ(`A ball rolls so that its distance is s = ${a === 1 ? "" : a}t² metres after t seconds. Find its average speed between t = ${t1} and t = ${t2}.`, v, `(${s(t2)} − ${s(t1)})/(${t2} − ${t1}) = ${N(v)} m/s.`, [s(t2) / t2, 2 * a * t2, s(t2) - s(t1), v + a], { fmt: x => N(x) + " m/s" }); },
      () => { const a = nz(-5, 5), k = nz(-4, 4); return numQ(`Using f′(x) for f(x) = ${quad(a, 0, 0)}, find the instantaneous rate of change at x = ${N(k)}.`, 2 * a * k, `f′(x) = ${N(2 * a)}x, so f′(${N(k)}) = ${N(2 * a * k)}.`, [a * k * k, a * k, 2 * k, -2 * a * k], { allowNeg: true }); },
      bank([
        ["Which expression defines f′(x) from first principles?", "lim (h → 0) [f(x + h) − f(x)] / h", ["lim (h → 0) [f(x) − f(h)] / x", "[f(b) − f(a)] / (b − a) for any a, b", "lim (x → 0) f(x) / x"], "The limit of the chord gradient as h → 0."],
        ["Simplify [(x + h)² − x²]/h before taking the limit.", "2x + h", ["2x", "h", "x² + h"], "(x² + 2xh + h² − x²)/h = 2x + h."],
        ["The average rate of change between two points is the gradient of the…", "Chord joining them", ["Tangent at the first point", "Normal to the curve", "x-axis"], "A chord (secant) joins two points on a curve."],
        ["If s(t) is displacement, what does s′(t) represent?", "Velocity", ["Acceleration", "Distance travelled", "Time taken"], "Velocity is the rate of change of displacement."],
        ["What is lim (h → 0) (3x² + 5h)?", "3x²", ["3x² + 5", "5h", "0"], "Let h = 0."]
      ])
    ] });

  add({ id: "m11c2", unit: "Calculus", code: "Methods Unit 2 · Calculus", icon: "✏️", title: "Differentiating polynomials",
    learn: ["The power rule", "Sums and constant multiples", "Expanding before differentiating", "Negative powers"],
    html: `<h3>The power rule</h3>${eg("d/dx (xⁿ) = n·xⁿ⁻¹")}<p>Multiply by the power, then subtract 1 from the power. Constants differentiate to 0.</p>
      ${eg("y = 4x³ − 5x² + 7x − 2 → dy/dx = 12x² − 10x + 7")}
      <h3>Expand first</h3>${eg("y = (x + 3)(x − 1) = x² + 2x − 3 → dy/dx = 2x + 2")}
      <h3>Negative powers</h3>${eg("y = 6/x² = 6x⁻² → dy/dx = −12x⁻³ = −12/x³")}
      <h3>Evaluating</h3><p>To find the gradient at a point, substitute its x-value into f′(x).</p>
      <div class="tip">💡 You can't differentiate a product term by term: d/dx[(x + 3)(x − 1)] isn't 1 × 1. Expand first.</div>`,
    gens: [
      () => { let cs; do { cs = [nz(-5, 6), nz(-9, 9), nz(-9, 9), nz(-9, 9)]; } while (cs[2] + cs[3] === 0); const d = derivP(cs), C = "dy/dx = " + polyS(d); return txtQ(`Differentiate y = ${polyS(cs)}.`, C, uniq(C, ["dy/dx = " + polyS([3 * cs[0], 2 * cs[1], cs[2], 0]), "dy/dx = " + polyS([cs[0], cs[1], cs[2]]), "dy/dx = " + polyS([3 * cs[0], 2 * cs[1], cs[2] + cs[3]]), "dy/dx = " + polyS([3 * cs[0], -2 * cs[1], cs[2]])]), `Bring each power down and reduce it by 1. The constant ${N(cs[3])} differentiates to 0.`); },
      () => { const cs = [nz(-3, 3), R(-5, 5), R(-9, 9), R(-9, 9)], k = nz(-3, 3), d = derivP(cs), v = polyV(d, k); return numQ(`If f(x) = ${polyS(cs)}, find f′(${N(k)}).`, v, `f′(x) = ${polyS(d)}, so f′(${N(k)}) = ${N(v)}.`, [polyV(cs, k), polyV(d, -k), v + cs[1], polyV(d, k + 1)], { allowNeg: true }); },
      () => { const a = nz(-6, 7), n = R(1, 4), C = `dy/dx = ${N(-n * a)}/${pw("x", n + 1)}`; return txtQ(`Differentiate y = ${N(a)}/${pw("x", n)}.`, C, uniq(C, [`dy/dx = ${N(n * a)}/${pw("x", n + 1)}`, `dy/dx = ${N(-n * a)}/${pw("x", n - 1 || 1)}${n === 1 ? "⁰" : ""}`.replace("/x⁰", ""), `dy/dx = ${N(a)}/${pw("x", n + 1)}`, `dy/dx = ${N(-n * a)}/${pw("x", n)}`]), `y = ${N(a)}x${supN(-n)}, so dy/dx = ${N(-n * a)}x${supN(-n - 1)} = ${N(-n * a)}/${pw("x", n + 1)}.`); },
      () => { let a, b; do { a = nz(-6, 6); b = nz(-6, 6); } while (a === -b || a === b); const C = `dy/dx = ${lin(2, a + b)}`; return txtQ(`Differentiate y = ${fac(a)}${fac(b)}.`, C, uniq(C, ["dy/dx = 1", `dy/dx = ${lin(2, a * b)}`, `dy/dx = ${lin(1, a + b)}`, `dy/dx = ${lin(2, -(a + b))}`]), `Expand first: y = ${quad(1, a + b, a * b)}, so dy/dx = ${lin(2, a + b)}.`); },
      bank([
        ["What is the derivative of a constant, like y = 7?", "0", ["7", "1", "7x"], "A horizontal line has gradient 0."],
        ["What is d/dx (x)?", "1", ["0", "x", "2x"], "y = x has gradient 1 everywhere."],
        ["What does dy/dx tell you about a graph?", "Its gradient at each point", ["The area under the graph", "Where it crosses the x-axis", "The value of its y-intercept"], "The derivative is the gradient function."],
        ["What is d/dx (5x⁴)?", "20x³", ["5x³", "20x⁴", "4x³"], "4 × 5 = 20, then reduce the power to 3."]
      ])
    ] });

  add({ id: "m11c3", unit: "Calculus", code: "Methods Unit 2 · Calculus", icon: "⛰️", title: "Tangents and stationary points",
    learn: ["Equation of a tangent", "Stationary points: f′(x) = 0", "Nature of stationary points", "Increasing and decreasing functions"],
    html: `<h3>Tangent at x = a</h3><ol><li>Find f′(a): the gradient</li><li>Find f(a): the point</li><li>Use y − y₁ = m(x − x₁)</li></ol>${eg("y = x² + 3x at x = 1: m = 2(1) + 3 = 5, point (1, 4) → y = 5x − 1")}
      <h3>Stationary points</h3><p>Where the gradient is zero: solve f′(x) = 0.</p>${eg("y = x³ − 12x → 3x² − 12 = 0 → x = ±2 → points (2, −16) and (−2, 16)")}
      <h3>Nature</h3><table class="tbtable"><tr><th>Local minimum</th><td>f′ changes from − to +</td></tr><tr><th>Local maximum</th><td>f′ changes from + to −</td></tr><tr><th>Stationary point of inflection</th><td>f′ doesn't change sign (e.g. y = x³ at 0)</td></tr></table>
      <h3>Increasing and decreasing</h3><p>f is increasing where f′(x) > 0 and decreasing where f′(x) < 0.</p>
      <div class="tip">💡 Sketch a sign diagram of f′(x) to classify stationary points quickly.</div>`,
    gens: [
      () => { const b = R(-6, 6), c = R(-6, 6), k = nz(-3, 3), m = 2 * k + b, y0 = k * k + b * k + c, C = `y = ${lin(m, y0 - m * k)}`; return txtQ(`Find the equation of the tangent to y = ${quad(1, b, c)} at x = ${N(k)}.`, C, uniq(C, [`y = ${lin(m, y0)}`, `y = ${lin(m, y0 + m * k)}`, `y = ${lin(2 * k, y0 - 2 * k * k)}`, `y = ${lin(-m, y0 + m * k)}`, `y = ${lin(m, y0 - m * k + 1)}`, `y = ${lin(m + 1, y0 - (m + 1) * k)}`]), `dy/dx = ${lin(2, b)} → m = ${N(m)} at x = ${N(k)}. The point is ${pt(k, y0)}. y − ${sgn(y0)} = ${N(m)}(x − ${sgn(k)}) → ${C}.`); },
      () => { const a = P([1, 2, -1, -2, 3]), h = nz(-5, 5), b = -2 * a * h, c = R(-9, 9), y0 = a * h * h + b * h + c, C = pt(h, y0); return txtQ(`Find the stationary point of y = ${quad(a, b, c)}.`, C, uniq(C, [pt(-h, y0), pt(h, c), pt(h, -y0), pt(b, c)]), `dy/dx = ${lin(2 * a, b)} = 0 → x = ${N(h)}. Then y = ${N(y0)}.`); },
      () => { const p = R(1, 5), C = `x = −${p} or x = ${p}`; return txtQ(`Find the x-coordinates of the stationary points of y = x³ − ${3 * p * p}x.`, C, uniq(C, [`x = 0 or x = ${3 * p * p}`, `x = ${p} only`, `x = −${3 * p} or x = ${3 * p}`, `x = −${p * p} or x = ${p * p}`]), `dy/dx = 3x² − ${3 * p * p} = 0 → x² = ${p * p} → x = ±${p}.`); },
      () => { const k = nz(-6, 6), C = `x > ${N(k)}`; return txtQ(`For what values of x is y = x² ${k > 0 ? "−" : "+"} ${Math.abs(2 * k)}x increasing?`, C, uniq(C, [`x < ${N(k)}`, `x > ${N(2 * k)}`, `x > ${N(-k)}`]), `dy/dx = ${lin(2, -2 * k)} > 0 when x > ${N(k)}.`); },
      bank([
        ["f′ changes from positive to negative at x = 3. What is there?", "A local maximum", ["A local minimum", "A stationary point of inflection", "A vertical asymptote"], "The graph rises, then falls."],
        ["What kind of stationary point does y = x³ have at x = 0?", "A stationary point of inflection", ["A local maximum", "A local minimum", "It has no stationary point"], "dy/dx = 3x² is ≥ 0 on both sides."],
        ["At a stationary point, the tangent is…", "Horizontal", ["Vertical", "Parallel to y = x", "Undefined"], "Its gradient is 0."]
      ])
    ] });

  add({ id: "m11c4", unit: "Calculus", code: "Methods Unit 2 · Calculus", icon: "↩️", title: "Antidifferentiation",
    learn: ["Antiderivatives of polynomials", "The constant of integration", "Finding f(x) from f′(x) and a point", "Notation ∫ f(x) dx"],
    html: `<h3>Reverse of differentiating</h3>${eg("∫ xⁿ dx = xⁿ⁺¹/(n + 1) + c &nbsp;(n ≠ −1)")}<p>Add 1 to the power, then divide by the new power.</p>${eg("∫ (6x² − 4x + 5) dx = 2x³ − 2x² + 5x + c")}
      <h3>Why + c?</h3><p>x² + 1, x² − 7 and x² all differentiate to 2x. The <b>constant of integration</b> c covers every possibility.</p>
      <h3>Finding c</h3>${eg("f′(x) = 4x − 3 and f(1) = 5 → f(x) = 2x² − 3x + c → 2 − 3 + c = 5 → c = 6")}
      <div class="tip">💡 Check by differentiating your answer: you should get back the original.</div>`,
    gens: [
      () => { const n = R(1, 4), k = nz(-4, 5), a = k * (n + 1), C = `${term(k, pw("x", n + 1))} + c`; return txtQ(`Find ∫ ${term(a, pw("x", n))} dx.`, C, uniq(C, [`${term(a, pw("x", n + 1))} + c`, `${term(a * n, pw("x", n - 1 || 1))} + c`, `${term(k, pw("x", n))} + c`, `${term(k, pw("x", n + 1))}`]), `Add 1 to the power (${n + 1}) and divide by it: ${N(a)}/${n + 1} = ${N(k)}. Don't forget + c.`); },
      () => { const p = nz(-4, 4), q = nz(-6, 6), C = `${polyS([p, q, 0])} + c`; return txtQ(`Find ∫ (${polyS([2 * p, q])}) dx.`, C, uniq(C, [`${polyS([2 * p, q, 0])} + c`, `${polyS([p, q])} + c`, `${polyS([p, q, 0])}`, `${polyS([4 * p, q, 0])} + c`]), `∫ ${N(2 * p)}x dx = ${term(p, "x²")}, and ∫ ${N(q)} dx = ${term(q, "x")}. Add + c.`); },
      () => { const a = nz(-4, 4), b = nz(-6, 6), c = nz(-9, 9), C = `f(x) = ${polyS([a, b, c])}`; return txtQ(`f′(x) = ${lin(2 * a, b)} and f(0) = ${N(c)}. Find f(x).`, C, uniq(C, [`f(x) = ${polyS([2 * a, b, c])}`, `f(x) = ${polyS([a, b, 0])}`, `f(x) = ${polyS([a, b, -c])}`, `f(x) = ${polyS([a, -b, c])}`]), `Antidifferentiate: ${polyS([a, b, 0])} + k. f(0) = k = ${N(c)}.`); },
      () => { const k = R(-6, 9), c = k - 1, C = `f(x) = ${polyS([1, 0, 0, c])}`; return txtQ(`f′(x) = 3x² and f(1) = ${N(k)}. Find f(x).`, C, uniq(C, [`f(x) = ${polyS([1, 0, 0, k])}`, `f(x) = ${polyS([3, 0, 0, c])}`, `f(x) = ${polyS([1, 0, 0, k + 1])}`, `f(x) = ${polyS([6, 0])}`]), `f(x) = x³ + c. f(1) = 1 + c = ${N(k)}, so c = ${N(c)}.`); },
      bank([
        ["Why do we add '+ c' to an antiderivative?", "Constants vanish when differentiating", ["Because c always equals 1", "To make the answer look complete", "Because c is the gradient"], "Any constant could have been there."],
        ["What is ∫ 5 dx?", "5x + c", ["0", "5 + c", "5x²/2 + c"], "The antiderivative of a constant k is kx + c."],
        ["How can you check an antiderivative is correct?", "Differentiate it", ["Square it", "Set x = 0", "Add 1 to the power"], "You should get back the original function."]
      ])
    ] });

  /* ===================== PROBABILITY ===================== */
  add({ id: "m11p1", unit: "Probability and statistics", code: "Methods Unit 1 · Data analysis, probability and statistics", icon: "🎲", title: "Probability rules",
    learn: ["Addition rule and complements", "Karnaugh maps and Venn diagrams", "Conditional probability", "Independence"],
    html: `<h3>Rules</h3><table class="tbtable"><tr><th>Complement</th><td>P(A′) = 1 − P(A)</td></tr><tr><th>Addition</th><td>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</td></tr><tr><th>Conditional</th><td>P(A | B) = P(A ∩ B) / P(B)</td></tr><tr><th>Independent</th><td>P(A ∩ B) = P(A) × P(B)</td></tr></table>
      ${eg("P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2 → P(A ∪ B) = 0.7, P(A | B) = 0.5 → independent, since 0.5 × 0.4 = 0.2")}
      <h3>Karnaugh maps</h3><p>A 2 × 2 table of A, A′ against B, B′ with totals. Fill in what you know; the rows and columns must add up.</p>
      <div class="tip">💡 Mutually exclusive (can't happen together) is NOT the same as independent.</div>`,
    gens: [
      () => { let a, b, ab; do { a = R(3, 7) / 10; b = R(2, 6) / 10; ab = R(1, 6) / 20; } while (ab >= Math.min(a, b) || a + b - ab > 1); const u = r2(a + b - ab); return numQ(`P(A) = ${N(a)}, P(B) = ${N(b)} and P(A ∩ B) = ${N(ab)}. Find P(A ∪ B).`, u, `${N(a)} + ${N(b)} − ${N(ab)} = ${N(u)}.`, [r2(a + b), r2(a * b), r2(a + b + ab)].filter(x => x <= 1), { allowDec: true, fmt: x => N(r2(x)), step: 0.05 }); },
      () => { const pB = P([0.2, 0.25, 0.4, 0.5, 0.8]), c = P([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]), ab = r2(pB * c); return numQ(`P(A ∩ B) = ${N(ab)} and P(B) = ${N(pB)}. Find P(A | B).`, c, `P(A | B) = ${N(ab)} ÷ ${N(pB)} = ${N(c)}.`, [r2(ab * pB), r2(pB - ab), r2(1 - c)], { allowDec: true, fmt: x => N(r2(x)), step: 0.05 }); },
      () => { const a = P([0.2, 0.3, 0.4, 0.5, 0.6]), b = P([0.1, 0.2, 0.5, 0.7]); return numQ(`A and B are independent with P(A) = ${N(a)} and P(B) = ${N(b)}. Find P(A ∩ B).`, r2(a * b), `Independent, so multiply: ${N(a)} × ${N(b)} = ${N(r2(a * b))}.`, [r2(a + b), r2(a + b - a * b), r2(Math.abs(a - b))].filter(x => x <= 1), { allowDec: true, fmt: x => N(r2(x)), step: 0.04 }); },
      () => { const a = R(3, 7) / 10, ab = R(1, Math.round(a * 10) - 1) / 10; return numQ(`P(A) = ${N(a)} and P(A ∩ B) = ${N(ab)}. Find P(A ∩ B′).`, r2(a - ab), `P(A ∩ B′) = P(A) − P(A ∩ B) = ${N(a)} − ${N(ab)} = ${N(r2(a - ab))}.`, [r2(1 - ab), r2(a + ab), r2(1 - a)], { allowDec: true, fmt: x => N(r2(x)), step: 0.05 }); },
      bank([
        ["A and B are mutually exclusive. What is P(A ∩ B)?", "0", ["1", "P(A) × P(B)", "P(A) + P(B)"], "They can't both happen."],
        ["If P(A) = 0.35, what is P(A′)?", "0.65", ["0.35", "1.35", "0.035"], "1 − 0.35."],
        ["Which statement shows A and B are independent?", "P(A | B) = P(A)", ["P(A ∩ B) = 0", "P(A) + P(B) = 1", "P(A ∪ B) = 1"], "Knowing B happened doesn't change the chance of A."],
        ["Can two events with non-zero probabilities be both mutually exclusive and independent?", "No", ["Yes, always", "Only if P(A) = P(B)", "Only if they are complements"], "If they're mutually exclusive, P(A ∩ B) = 0 ≠ P(A)P(B)."]
      ])
    ] });

  add({ id: "m11p2", unit: "Probability and statistics", code: "Methods Unit 2 · Data analysis, probability and statistics", icon: "🔢", title: "Counting: permutations and combinations",
    learn: ["The multiplication principle and factorials", "Permutations: order matters", "Combinations: order doesn't matter", "Using counting in probability"],
    html: `<h3>Multiplication principle</h3><p>If one choice can be made in m ways and another in n ways, together there are m × n ways.</p>
      <h3>Factorials</h3>${eg("n! = n × (n − 1) × … × 1 &nbsp;·&nbsp; 5! = 120 &nbsp;·&nbsp; 0! = 1")}
      <h3>Permutations (order matters)</h3>${eg("ⁿPᵣ = n! / (n − r)! &nbsp;·&nbsp; first, second, third from 8 runners: 8 × 7 × 6 = 336")}
      <h3>Combinations (order doesn't matter)</h3>${eg("ⁿCᵣ = n! / (r!(n − r)!) &nbsp;·&nbsp; choose 3 from 8: 56")}
      <p>ⁿCᵣ values form Pascal's triangle, and ⁿCᵣ = ⁿCₙ₋ᵣ.</p>
      <h3>Probability</h3>${eg("Choose 2 from 5 red and 3 blue: P(both red) = ⁵C₂ / ⁸C₂ = 10/28 = 5/14")}
      <div class="tip">💡 Ask: does swapping two chosen items make a different outcome? If yes, use permutations.</div>`,
    gens: [
      () => { const n = R(3, 7); return numQ(`In how many different orders can ${n} books be arranged on a shelf?`, fact(n), `${n}! = ${fact(n)}.`, [n * n, fact(n - 1), 2 ** n, n * (n - 1)]); },
      () => { const n = R(5, 10), r = R(2, 3); return numQ(`${n} runners are in a race. How many ways can ${r === 2 ? "first and second" : "first, second and third"} places be awarded?`, nPr(n, r), `Order matters: ${Array.from({ length: r }, (_, i) => n - i).join(" × ")} = ${nPr(n, r)}.`, [nCr(n, r), n ** r, n * r, fact(n)]); },
      () => { const n = R(5, 12), r = R(2, 4); return numQ(`How many ways can a team of ${r} be chosen from ${n} people?`, nCr(n, r), `Order doesn't matter: ${n}C${r} = ${nCr(n, r)}.`, [nPr(n, r), n * r, nCr(n, r - 1), nCr(n, r + 1)]); },
      () => { const b = R(4, 7), g = R(4, 7); return numQ(`A committee of 2 boys and 2 girls is chosen from ${b} boys and ${g} girls. How many committees are possible?`, nCr(b, 2) * nCr(g, 2), `${b}C2 × ${g}C2 = ${nCr(b, 2)} × ${nCr(g, 2)} = ${nCr(b, 2) * nCr(g, 2)}.`, [nCr(b + g, 4), nCr(b, 2) + nCr(g, 2), nPr(b, 2) * nPr(g, 2)]); },
      () => { const r = R(3, 7), bl = R(2, 6), n = r + bl, C = frI(nCr(r, 2), nCr(n, 2)); return txtQ(`A bag has ${r} red and ${bl} blue marbles. Two are chosen at random. What is P(both red)?`, C, uniq(C, [frI(r * r, n * n), frI(r, n), frI(nCr(r, 2), nPr(n, 2)), frI(2 * r, n * 2 + 1)]), `${r}C2 / ${n}C2 = ${nCr(r, 2)}/${nCr(n, 2)} = ${C}.`); },
      bank([
        ["Choosing a president, vice-president and secretary from a club. Which do you use?", "Permutations", ["Combinations", "Neither", "Factorials only"], "The roles are different, so order matters."],
        ["What is 0!?", "1", ["0", "Undefined", "−1"], "By definition, 0! = 1."],
        ["Which equals ¹⁰C₃?", "¹⁰C₇", ["¹⁰C₄", "⁷C₃", "¹⁰P₃"], "ⁿCᵣ = ⁿCₙ₋ᵣ."],
        ["How many 3-digit codes can be made from digits 0–9 if digits can repeat?", "1000", ["720", "120", "30"], "10 × 10 × 10."]
      ])
    ] });
  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS11 = { key: "maths11", year: 11, title: "Year 11 Maths Methods", short: "Maths", icon: "🧮", curriculum: "VCE Mathematical Methods Units 1 and 2 (Study Design 2023–2027)", chapters, units };
  const GAME = { m11f1: "Coordinate geometry", m11f2: "Quadratics", m11f3: "Polynomials", m11f4: "Functions", m11f6: "Exponentials", m11f7: "Logarithms", m11f8: "Unit circle", m11c1: "Rates of change", m11c2: "Derivatives", m11c4: "Antiderivatives", m11p1: "Probability", m11p2: "Counting" };
  const pool = chapters.filter(c => GAME[c.id]);
  window.CLTCH_GEN11 = () => { let q, c, g = 0; do { c = P(pool); q = P(c.gens)(); g++; } while (q.fig && g < 50); q.c = "Y11 " + GAME[c.id]; return q; };
})();
