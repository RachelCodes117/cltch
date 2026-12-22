/* Cltch Textbook: Year 12 Maths Methods
   Written for Cltch. Chapters follow the VCE Mathematical Methods Units 3 and 4 (Study Design 2023–2027)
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

  /* ---------- extra Year 12 (Methods 3 & 4) helpers ---------- */
  const SUBD = "₀₁₂₃₄₅₆₇₈₉";
  const subN = n => String(n).split("").map(d => SUBD[+d]).join("");
  const eX = k => "e" + (k === 1 ? "" : k === -1 ? "⁻" : supN(k)) + "ˣ";
  const kx = k => (k === 1 ? "" : k === -1 ? "−" : N(k)) + "x";
  const sgnT = v => v > 0 ? " + " + N(v) : v < 0 ? " − " + N(-v) : "";
  const coef = k => k === 1 ? "" : k === -1 ? "−" : N(k);
  const intS = (lo, hi) => "∫" + subN(lo) + sup(hi);
  const dp = (x, d) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);

  /* ===================== FUNCTIONS, RELATIONS AND GRAPHS ===================== */
  add({ id: "m12f1", unit: "Functions and graphs", code: "Methods Units 3 & 4 · Functions, relations and graphs", icon: "🔄", title: "Transformations and mapping rules",
    learn: ["Writing transformations as a mapping (x, y) → (x′, y′)", "Finding the image of a graph", "Finding the image of a point", "Describing a sequence of transformations"],
    html: `<h3>Mapping notation</h3><p>Units 3 & 4 write transformations as a rule for points: (x, y) → (bx + h, ay + k). This means dilate by factor b from the y-axis, dilate by factor a from the x-axis, then translate h across and k up.</p>
      <h3>Finding the image rule</h3>${flow(["Write x′ and y′", "Make x and y the subject", "Substitute into y = f(x)", "Tidy up"])}
      ${eg("y = x² under (x, y) → (x + 2, 3y − 1): x = x′ − 2 and y = (y′ + 1)/3, so (y′ + 1)/3 = (x′ − 2)² → y = 3(x − 2)² − 1")}
      <h3>Rules to remember</h3><table class="tbtable"><tr><th>y = f(x − h) + k</th><td>translation h right, k up</td></tr><tr><th>y = a f(x)</th><td>dilation by factor a from the x-axis</td></tr><tr><th>y = f(nx)</th><td>dilation by factor 1/n from the y-axis</td></tr><tr><th>y = −f(x)</th><td>reflection in the x-axis</td></tr><tr><th>y = f(−x)</th><td>reflection in the y-axis</td></tr></table>
      <div class="tip">💡 Order matters: dilate and reflect first, then translate, unless the question says otherwise.</div>`,
    gens: [
      () => { const a = P([2, 3, 4, -1, -2]), h = nz(-5, 5), k = nz(-6, 6), mp = `(x, y) → (x ${h > 0 ? "+" : "−"} ${Math.abs(h)}, ${coef(a)}y ${k > 0 ? "+" : "−"} ${Math.abs(k)})`, ks = k > 0 ? "+ " + k : "− " + -k, C = `y = ${coef(a)}${fac(-h)}² ${ks}`; return txtQ(`The graph of y = x² is transformed by ${mp}. Find the rule of the image.`, C, uniq(C, [`y = ${coef(a)}${fac(h)}² ${ks}`, `y = ${coef(a)}${fac(-h)}² ${k > 0 ? "− " + k : "+ " + -k}`, `y = ${fac(-h)}² ${ks}`, `y = (${coef(a)}x ${h > 0 ? "−" : "+"} ${Math.abs(h)})² ${ks}`]), `x′ = x ${h > 0 ? "+" : "−"} ${Math.abs(h)} and y′ = ${coef(a)}y ${ks}, so x = x′ ${h > 0 ? "−" : "+"} ${Math.abs(h)} and the graph is multiplied by ${N(a)} then shifted: ${C}.`); },
      () => { const b = P([2, 3, -1]), a = P([2, -1, 3, -2]), h = nz(-4, 4), k = nz(-4, 4), p = nz(-4, 4), q = nz(-4, 4), C = pt(b * p + h, a * q + k); return txtQ(`Find the image of the point ${pt(p, q)} under (x, y) → (${coef(b)}x ${h > 0 ? "+" : "−"} ${Math.abs(h)}, ${coef(a)}y ${k > 0 ? "+" : "−"} ${Math.abs(k)}).`, C, uniq(C, [pt(b * (p + h), a * (q + k)), pt(b * p - h, a * q - k), pt(a * p + h, b * q + k), pt(b * p + k, a * q + h), pt(p + h, q + k), pt(-(b * p + h), a * q + k), pt(b * p + h, -(a * q + k)), pt(a * q + k, b * p + h), pt(b * p + h + 1, a * q + k - 1)]), `Substitute x = ${N(p)}, y = ${N(q)}: x′ = ${N(b * p + h)}, y′ = ${N(a * q + k)}.`); },
      () => { const n = P([2, 3, 4, 5]), C = `Dilation by factor 1/${n} from the y-axis`; return txtQ(`Which transformation maps y = f(x) onto y = f(${n}x)?`, C, [`Dilation by factor ${n} from the y-axis`, `Dilation by factor ${n} from the x-axis`, `Dilation by factor 1/${n} from the x-axis`], `Replacing x with ${n}x squashes the graph horizontally, so the factor is 1/${n} from the y-axis.`); },
      bank([
        ["Which transformation maps y = eˣ to y = e⁻ˣ?", "Reflection in the y-axis", ["Reflection in the x-axis", "Translation 1 unit left", "Dilation by factor 1/2 from the y-axis"], "x is replaced by −x."],
        ["y = √x is mapped to y = √(x − 4) + 1. What happens to the endpoint (0, 0)?", "It moves to (4, 1)", ["It moves to (−4, 1)", "It moves to (1, 4)", "It stays at (0, 0)"], "Translation 4 right and 1 up."],
        ["What is the image of y = 1/x under a translation 3 units left?", "y = 1/(x + 3)", ["y = 1/(x − 3)", "y = 1/x − 3", "y = 1/x + 3"], "Moving left means replacing x with x + 3."],
        ["The point (2, 5) lies on y = f(x). Which point must lie on y = 2f(x)?", "(2, 10)", ["(4, 5)", "(1, 5)", "(2, 7)"], "Dilation from the x-axis doubles the y-coordinate."],
        ["The point (6, 1) lies on y = f(x). Which point must lie on y = f(3x)?", "(2, 1)", ["(18, 1)", "(6, 3)", "(3, 1)"], "x-coordinates are divided by 3."]
      ])
    ] });

  add({ id: "m12f2", unit: "Functions and graphs", code: "Methods Units 3 & 4 · Functions, relations and graphs", icon: "🧩", title: "Composite and inverse functions",
    learn: ["Composite functions f(g(x))", "When a composite function exists", "Inverse functions and restricted domains", "Graphs of inverses and y = x"],
    html: `<h3>Composite functions</h3><p>f(g(x)) means: apply g first, then f. It is also written (f ∘ g)(x).</p>${eg("f(x) = x², g(x) = 2x + 1 → f(g(x)) = (2x + 1)², but g(f(x)) = 2x² + 1")}
      <h3>When does f(g(x)) exist?</h3><p>The <b>range of g must be a subset of the domain of f</b>. The domain of f ∘ g is then the domain of g.</p>${eg("f(x) = √x needs inputs ≥ 0. g(x) = x − 3 has range R, so f ∘ g only exists if g's domain is restricted to x ≥ 3")}
      <h3>Inverse functions</h3><p>f⁻¹ exists only if f is one-to-one. Swap x and y, then make y the subject. Domain of f⁻¹ = range of f.</p>${eg("f: [2, ∞) → R, f(x) = (x − 2)² + 1 → f⁻¹(x) = 2 + √(x − 1), domain [1, ∞)")}
      <div class="tip">💡 f and f⁻¹ always meet on the line y = x if they meet at all for increasing functions, so solving f(x) = x is a handy shortcut.</div>`,
    gens: [
      () => { const a = nz(-4, 4), b = R(-6, 6), c = R(-5, 5), k = nz(-3, 3), g = k * k + c, v = a * g + b; return numQ(`f(x) = ${lin(a, b)} and g(x) = ${quad(1, 0, c)}. Find f(g(${N(k)})).`, v, `g(${N(k)}) = ${N(g)}, then f(${N(g)}) = ${N(v)}.`, [(a * k + b) ** 2 + c, a * k + b + g, a * k * k + b, -v], { allowNeg: true }); },
      () => { const a = P([2, 3, 4, 5]), b = nz(-6, 6), C = `(${lin(a, b)})²`; return txtQ(`f(x) = x² and g(x) = ${lin(a, b)}. Find f(g(x)).`, C, [`${quad(a, 0, b)}`, `${a}(x² ${b > 0 ? "+" : "−"} ${Math.abs(b)})`, `${quad(a * a, 0, b)}`], `Put g(x) inside f: f(${lin(a, b)}) = ${C}. (The other way round, g(f(x)) = ${quad(a, 0, b)}.)`); },
      () => { const h = nz(-5, 5), k = nz(-6, 6), hs = sgnT(h), C = `f⁻¹(x) = √${fac(-k)}${hs}`; return txtQ(`f: [${N(h)}, ∞) → R, f(x) = ${fac(-h)}² ${k > 0 ? "+ " + k : "− " + -k}. Find f⁻¹(x).`, C, uniq(C, [`f⁻¹(x) = −√${fac(-k)}${hs}`, `f⁻¹(x) = √${fac(-h)}${sgnT(k)}`, `f⁻¹(x) = √${fac(k)}${hs}`, `f⁻¹(x) = √${fac(-k)}${sgnT(-h)}`]), `Swap: x = (y ${h > 0 ? "−" : "+"} ${Math.abs(h)})² ${k > 0 ? "+ " + k : "− " + -k}. Then y ${h > 0 ? "−" : "+"} ${Math.abs(h)} = +√${fac(-k)} (positive root because y ≥ ${N(h)}).`); },
      () => { const a = P([2, 3, 4, 5, -2, -3]), b = nz(-9, 9), t = nz(-6, 6), v = a * t + b; return numQ(`f(x) = ${lin(a, b)}. Find f⁻¹(${N(v)}).`, t, `f⁻¹(${N(v)}) is the x with f(x) = ${N(v)}: ${lin(a, b)} = ${N(v)} gives x = ${N(t)}.`, [a * v + b, -t, t + 1, v - b], { allowNeg: true }); },
      bank([
        ["For f(g(x)) to exist, which condition must hold?", "Range of g ⊆ domain of f", ["Domain of g ⊆ range of f", "Range of f ⊆ domain of g", "f and g have the same domain"], "g's outputs become f's inputs."],
        ["The domain of f is [0, 4] and its range is [1, 9]. What is the range of f⁻¹?", "[0, 4]", ["[1, 9]", "[0, 9]", "[1, 4]"], "Range of f⁻¹ = domain of f."],
        ["Why restrict y = x² to x ≥ 0 before finding an inverse?", "So the function is one-to-one", ["So the graph has a y-intercept", "So the range becomes all of R", "So the gradient is always zero"], "Without the restriction, two x-values give each y."],
        ["Is (f ∘ g)(x) always the same as (g ∘ f)(x)?", "No, the order usually changes the result", ["Yes, composition is always commutative", "Only when both are polynomials", "Only when both have domain R"], "e.g. (2x + 1)² ≠ 2x² + 1."]
      ])
    ] });

  add({ id: "m12f3", unit: "Functions and graphs", code: "Methods Units 3 & 4 · Algebra, number and structure", icon: "📈", title: "Exponential and logarithmic functions",
    learn: ["Graphs of y = a·eᵏˣ + c and y = a·ln(x − h)", "Logarithm laws", "Solving exponential and log equations", "Inverses of exponentials and logs"],
    html: `<h3>Key facts</h3><table class="tbtable"><tr><th>y = eˣ</th><td>passes through (0, 1), asymptote y = 0, range (0, ∞)</td></tr><tr><th>y = ln x</th><td>passes through (1, 0), asymptote x = 0, domain (0, ∞)</td></tr><tr><th>Inverses</th><td>e^(ln x) = x and ln(eˣ) = x</td></tr></table>
      <h3>Log laws</h3><table class="tbtable"><tr><th>Product</th><td>logₐ(mn) = logₐm + logₐn</td></tr><tr><th>Quotient</th><td>logₐ(m/n) = logₐm − logₐn</td></tr><tr><th>Power</th><td>logₐ(mᵖ) = p logₐm</td></tr><tr><th>Specials</th><td>logₐ1 = 0, logₐa = 1</td></tr></table>
      <h3>Solving</h3>${eg("e²ˣ = 7 → 2x = ln 7 → x = ½ ln 7")}${eg("log₃(x − 1) = 2 → x − 1 = 3² → x = 10")}${eg("e²ˣ − 5eˣ + 6 = 0 → let u = eˣ: (u − 2)(u − 3) = 0 → x = ln 2 or ln 3")}
      <div class="tip">💡 Check log answers: the inside of every log must be positive.</div>`,
    gens: [
      () => { const k = P([1, 2, 3, 4, 5]), c = P([2, 3, 5, 6, 7, 10]), C = k === 1 ? `x = ln ${c}` : `x = ln(${c})/${k}`; return txtQ(`Solve ${eX(k)} = ${c}.`, C, uniq(C, [k === 1 ? `x = e^${c}` : `x = ${k} ln(${c})`, k === 1 ? `x = ${c}/e` : `x = ln(${c}/${k})`, `x = e^${c}/${k}`, `x = log${subN(10)}(${c})`, k === 1 ? `x = ln(${c + 1})` : `x = ln(${c * k})`]), `Take ln of both sides: ${kx(k)} = ln ${c}, so ${C}.`); },
      () => { const b = P([2, 3, 5]), n = b === 2 ? R(3, 7) : R(2, 4), v = b ** n; return numQ(`Evaluate log${subN(b)}(${v}).`, n, `${b}${sup(n)} = ${v}, so log${subN(b)}(${v}) = ${n}.`, [v / b, n + 1, n - 1, b * n]); },
      () => { const b = P([2, 3, 6, 10]), k = R(2, 3), tot = b ** k; const divs = []; for (let d = 2; d < tot; d++) if (tot % d === 0) divs.push(d); const p = P(divs), q = tot / p; return numQ(`Evaluate log${subN(b)}(${p}) + log${subN(b)}(${q}).`, k, `Product law: log${subN(b)}(${p} × ${q}) = log${subN(b)}(${tot}) = ${k}.`, [p + q, k + 1, k * 2, p * q]); },
      () => { const b = P([2, 3, 4, 5]), n = R(2, 4), h = R(-5, 5), v = b ** n + h; return numQ(`Solve log${subN(b)}(${lin(1, -h)}) = ${n}.`, v, `${lin(1, -h)} = ${b}${sup(n)} = ${b ** n}, so x = ${N(v)}.`, [b * n + h, n ** b + h, b ** n - h, b ** n], { allowNeg: true }); },
      () => { const c = nz(-6, 6), a = P([1, 2, 3]), C = a === 1 ? `f⁻¹(x) = ln${fac(-c)}` : `f⁻¹(x) = ln((x ${c > 0 ? "−" : "+"} ${Math.abs(c)})/${a})`; return txtQ(`Find the inverse of f(x) = ${coef(a)}eˣ ${c > 0 ? "+ " + c : "− " + -c}.`, C, uniq(C, [a === 1 ? `f⁻¹(x) = ln${fac(c)}` : `f⁻¹(x) = ln((x ${c > 0 ? "+" : "−"} ${Math.abs(c)})/${a})`, `f⁻¹(x) = ln(x)${sgnT(-c)}`, `f⁻¹(x) = e${"⁻"}ˣ${sgnT(-c)}`, `f⁻¹(x) = ${a === 1 ? "" : a}ln(x)${sgnT(c)}`]), `Swap x and y, isolate eʸ, then take ln: ${C}.`); },
      bank([
        ["What is the horizontal asymptote of y = 2eˣ − 3?", "y = −3", ["y = 3", "y = 2", "x = −3"], "eˣ → 0 as x → −∞, leaving −3."],
        ["What is the largest domain of y = ln(x − 4)?", "x > 4", ["x ≥ 4", "x > −4", "All real x"], "The inside of ln must be positive."],
        ["Simplify e^(ln 5).", "5", ["ln 5", "e⁵", "1"], "eˣ and ln x undo each other."],
        ["Simplify 3 log₂ 4.", "6", ["12", "8", "64"], "log₂ 4 = 2, so 3 × 2 = 6. (Or log₂ 64 = 6.)"],
        ["What is log₇ 1?", "0", ["1", "7", "Undefined"], "7⁰ = 1."],
        ["Solve e²ˣ − 3eˣ + 2 = 0.", "x = 0 or x = ln 2", ["x = 1 or x = 2", "x = ln 3 only", "x = 0 or x = 2"], "(eˣ − 1)(eˣ − 2) = 0."]
      ])
    ] });

  add({ id: "m12f4", unit: "Functions and graphs", code: "Methods Units 3 & 4 · Functions, relations and graphs", icon: "🌊", title: "Circular functions",
    learn: ["Amplitude, period and range of y = a sin(nx) + k", "The graph of y = tan(nx)", "Exact values in radians", "Solving trig equations over an interval"],
    html: `<h3>y = a sin(n(x − h)) + k and y = a cos(n(x − h)) + k</h3><table class="tbtable"><tr><th>Amplitude</th><td>|a|</td></tr><tr><th>Period</th><td>2π/n</td></tr><tr><th>Range</th><td>[k − |a|, k + |a|]</td></tr><tr><th>Phase shift</th><td>h to the right</td></tr></table>
      <h3>y = tan(nx)</h3><p>Period π/n. Vertical asymptotes where cos(nx) = 0, e.g. y = tan x has asymptotes at x = π/2 + kπ.</p>
      <h3>Exact values</h3><table class="tbtable"><tr><th></th><td>π/6</td><td>π/4</td><td>π/3</td></tr><tr><th>sin</th><td>1/2</td><td>√2/2</td><td>√3/2</td></tr><tr><th>cos</th><td>√3/2</td><td>√2/2</td><td>1/2</td></tr><tr><th>tan</th><td>√3/3</td><td>1</td><td>√3</td></tr></table>
      <h3>Solving</h3>${eg("sin x = 1/2 on [0, 2π]: x = π/6 or x = π − π/6 = 5π/6")}${eg("cos(2x) = 0 on [0, π]: 2x = π/2, 3π/2 → x = π/4, 3π/4")}
      <div class="tip">💡 Use the CAST quadrants to find every solution, and widen the interval when the angle is nx.</div>`,
    gens: [
      () => { const n = P([2, 3, 4, 5, 6]), a = P([1, 2, 3, 4]), f = P(["sin", "cos"]), C = piS(2, n); return txtQ(`What is the period of y = ${coef(a)}${f}(${n}x)?`, C, uniq(C, [piS(1, n), piS(2 * n, 1), piS(n, 1), piS(4, n), piS(1, 2 * n)]), `Period = 2π/n = 2π/${n} = ${C}.`); },
      () => { const a = P([2, 3, 4, 5, -2, -3]), n = P([2, 3, 4]), k = R(-4, 4), f = P(["sin", "cos"]); return numQ(`What is the amplitude of y = ${coef(a)}${f}(${n}x)${sgnT(k)}?`, Math.abs(a), `Amplitude = |a| = ${Math.abs(a)}. (k only shifts the graph up or down.)`, [n, Math.abs(a) * 2, Math.abs(k) + Math.abs(a), 2 * n]); },
      () => { const a = P([1, 2, 3, 4, 5]), n = P([2, 3]), k = nz(-5, 5), f = P(["sin", "cos"]), C = `[${N(k - a)}, ${N(k + a)}]`; return txtQ(`What is the range of y = ${coef(a)}${f}(${n}x)${sgnT(k)}?`, C, uniq(C, [`[${N(-a)}, ${N(a)}]`, `[${N(k - n)}, ${N(k + n)}]`, `[${N(k)}, ${N(k + a)}]`, `[${N(-k - a)}, ${N(-k + a)}]`]), `Centre ${N(k)}, amplitude ${a}: from ${N(k - a)} to ${N(k + a)}.`); },
      () => { const n = P([2, 3, 4, 5]), C = piS(1, n); return txtQ(`What is the period of y = tan(${n}x)?`, C, uniq(C, [piS(2, n), piS(n, 1), piS(1, 2 * n), piS(2 * n, 1)]), `tan has period π, so tan(${n}x) has period π/${n}.`); },
      () => { let d, f, v; do { d = P(SPECIAL.filter(x => x > 0 && x < 360 && x % 90 !== 0)); f = P(["sin", "cos"]); v = f === "sin" ? sinD(d) : cosD(d); } while (!exS(v)); const C = exS(v), pool = ["1/2", "−1/2", "√3/2", "−√3/2", "√2/2", "−√2/2", "1", "0"]; return txtQ(`Find the exact value of ${f}(${piS(d, 180)}).`, C, pool.filter(x => x !== C).sort(() => Math.random() - .5).slice(0, 5), `${piS(d, 180)} is in quadrant ${Math.floor(d / 90) + 1}, related angle ${piS(d % 180 < 90 ? d % 180 : 180 - d % 180, 180)}: ${f} = ${C}.`); },
      bank([
        ["Solve sin x = 1/2 for x ∈ [0, 2π].", "x = π/6 or 5π/6", ["x = π/3 or 2π/3", "x = π/6 or 7π/6", "x = π/6 only"], "sin is positive in quadrants 1 and 2."],
        ["Solve cos x = −1/2 for x ∈ [0, 2π].", "x = 2π/3 or 4π/3", ["x = π/3 or 5π/3", "x = 2π/3 or 5π/3", "x = π/6 or 11π/6"], "cos is negative in quadrants 2 and 3."],
        ["Solve tan x = 1 for x ∈ [0, 2π].", "x = π/4 or 5π/4", ["x = π/4 or 3π/4", "x = π/4 only", "x = 3π/4 or 7π/4"], "tan repeats every π."],
        ["Where are the asymptotes of y = tan x for x ∈ [0, 2π]?", "x = π/2 and x = 3π/2", ["x = 0 and x = π", "x = π/4 and x = 3π/4", "x = π only"], "Where cos x = 0."],
        ["How many solutions does sin(2x) = 0.3 have for x ∈ [0, 2π]?", "4", ["2", "1", "8"], "2x ∈ [0, 4π] covers two full periods, each with 2 solutions."]
      ])
    ] });

  /* ===================== CALCULUS ===================== */
  add({ id: "m12c1", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "⛓️", title: "Chain, product and quotient rules",
    learn: ["The chain rule", "The product rule", "The quotient rule", "Choosing the right rule"],
    html: `<h3>The three rules</h3><table class="tbtable"><tr><th>Chain</th><td>d/dx f(g(x)) = f′(g(x)) · g′(x)</td></tr><tr><th>Product</th><td>d/dx (uv) = u′v + uv′</td></tr><tr><th>Quotient</th><td>d/dx (u/v) = (u′v − uv′)/v²</td></tr></table>
      ${eg("Chain: d/dx (3x + 1)⁵ = 5(3x + 1)⁴ × 3 = 15(3x + 1)⁴")}${eg("Product: d/dx x²eˣ = 2xeˣ + x²eˣ = xeˣ(2 + x)")}${eg("Quotient: d/dx x/(x + 2) = ((1)(x + 2) − x(1))/(x + 2)² = 2/(x + 2)²")}
      <h3>Which rule?</h3><ul><li>A function <b>inside</b> another → chain</li><li>Two functions <b>multiplied</b> → product</li><li>One function <b>divided</b> by another → quotient</li></ul>
      <div class="tip">💡 Many questions need two rules at once, like x·sin(2x): product rule, with the chain rule for sin(2x).</div>`,
    gens: [
      () => { const a = P([2, 3, 4, 5]), b = nz(-6, 6), n = R(3, 6), C = `${n * a}(${lin(a, b)})${sup(n - 1)}`; return txtQ(`Differentiate y = (${lin(a, b)})${sup(n)}.`, C, uniq(C, [`${n}(${lin(a, b)})${sup(n - 1)}`, `${n * a}(${lin(a, b)})${sup(n)}`, `${a}(${lin(a, b)})${sup(n - 1)}`, `${n + a}(${lin(a, b)})${sup(n - 1)}`]), `Chain rule: bring down ${n}, lower the power, then multiply by the inside derivative ${a}: ${C}.`); },
      () => { const a = P([1, 2, 3]), b = nz(-5, 5), k = nz(-3, 3), v = 2 * k * (a * k + b) + a * k * k; return numQ(`If f(x) = x²(${lin(a, b)}), use the product rule to find f′(${N(k)}).`, v, `f′(x) = 2x(${lin(a, b)}) + x² × ${a}. At x = ${N(k)}: ${N(2 * k * (a * k + b))} + ${N(a * k * k)} = ${N(v)}.`, [2 * k * a, 2 * k * (a * k + b), a * k * k, 3 * a * k * k + 2 * b * k + 1], { allowNeg: true }); },
      () => { const c = nz(-6, 6), C = `${N(c)}/(${lin(1, c)})²`; return txtQ(`Differentiate y = x/(${lin(1, c)}).`, C, uniq(C, [`1/(${lin(1, c)})²`, `${N(-c)}/(${lin(1, c)})²`, `x/(${lin(1, c)})²`, `${N(c)}/(${lin(1, c)})`]), `Quotient rule: ((1)(${lin(1, c)}) − x(1))/(${lin(1, c)})² = ${C}.`); },
      () => { const a = P([2, 3, 4, 5]), b = nz(-6, 6), C = `${a}/(2√(${lin(a, b)}))`; return txtQ(`Differentiate y = √(${lin(a, b)}).`, C, uniq(C, [`1/(2√(${lin(a, b)}))`, `${a}√(${lin(a, b)})/2`, `${a}/√(${lin(a, b)})`, `2√(${lin(a, b)})/${a}`]), `Write it as (${lin(a, b)})^(1/2). Chain rule: ½(${lin(a, b)})^(−1/2) × ${a} = ${C}.`); },
      bank([
        ["Which rule is needed first to differentiate sin(x²)?", "Chain rule", ["Product rule", "Quotient rule", "No rule, it's a standard result"], "x² is inside sin."],
        ["Which rule do you use for x³ ln x?", "Product rule", ["Chain rule only", "Quotient rule", "Power rule only"], "Two functions multiplied together."],
        ["Differentiate y = x eˣ.", "eˣ + xeˣ", ["eˣ", "xeˣ", "x²eˣ/2"], "Product rule: (1)eˣ + x(eˣ)."],
        ["Differentiate y = (x² + 1)³.", "6x(x² + 1)²", ["3(x² + 1)²", "6x(x² + 1)³", "3x(x² + 1)²"], "3(x² + 1)² × 2x."]
      ])
    ] });

  add({ id: "m12c2", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "🧮", title: "Derivatives of exponential, log and trig functions",
    learn: ["d/dx eᵏˣ", "d/dx ln(ax + b)", "d/dx sin, cos and tan", "Combining with the chain rule"],
    html: `<h3>Standard derivatives</h3><table class="tbtable"><tr><th>f(x)</th><th>f′(x)</th></tr><tr><td>eᵏˣ</td><td>k eᵏˣ</td></tr><tr><td>ln x</td><td>1/x</td></tr><tr><td>ln(ax + b)</td><td>a/(ax + b)</td></tr><tr><td>sin(kx)</td><td>k cos(kx)</td></tr><tr><td>cos(kx)</td><td>−k sin(kx)</td></tr><tr><td>tan(kx)</td><td>k/cos²(kx)</td></tr></table>
      ${eg("d/dx 4e³ˣ = 12e³ˣ")}${eg("d/dx ln(5x − 2) = 5/(5x − 2)")}${eg("d/dx cos(2x) = −2 sin(2x)")}
      <h3>With the chain rule</h3>${eg("d/dx e^(x²) = 2x e^(x²) · d/dx ln(sin x) = cos x / sin x")}
      <div class="tip">💡 The derivative of cos has a minus sign; the derivative of sin doesn't.</div>`,
    gens: [
      () => { const k = P([2, 3, 4, 5, -2, -3]), a = P([1, 2, 3]), C = `${N(a * k)}${eX(k)}`; return txtQ(`Differentiate y = ${coef(a)}${eX(k)}.`, C, uniq(C, [`${coef(a)}${eX(k)}`, `${N(a * k)}${eX(k - 1)}`, `${coef(a)}${eX(k)}/${k}`.replace("/-", "/−"), `${N(a * k)}x${eX(k)}`]), `d/dx eᵏˣ = k eᵏˣ, so multiply ${coef(a) || "1"}${eX(k)} by ${N(k)}: ${C}.`); },
      () => { const a = P([2, 3, 4, 5]), b = nz(-7, 7), C = `${a}/(${lin(a, b)})`; return txtQ(`Differentiate y = ln(${lin(a, b)}).`, C, uniq(C, [`1/(${lin(a, b)})`, `${a}ln(${lin(a, b)})`, `1/(${a}x)`, `${a}/x`]), `d/dx ln(ax + b) = a/(ax + b) = ${C}.`); },
      () => { const k = P([2, 3, 4, 5]), a = P([1, 2, 3]), C = `${N(a * k)} cos(${k}x)`; return txtQ(`Differentiate y = ${coef(a)}sin(${k}x).`, C, uniq(C, [`${N(-a * k)} cos(${k}x)`, `${coef(a)}cos(${k}x)`, `${N(a * k)} sin(${k}x)`, `${coef(a)}cos(x)`]), `d/dx sin(kx) = k cos(kx), so ${C}.`); },
      () => { const k = P([2, 3, 4, 5]), a = P([1, 2, 3]), C = `${N(-a * k)} sin(${k}x)`; return txtQ(`Differentiate y = ${coef(a)}cos(${k}x).`, C, uniq(C, [`${N(a * k)} sin(${k}x)`, `${coef(-a)}sin(${k}x)`, `${N(-a * k)} cos(${k}x)`, `${N(a * k)} cos(${k}x)`]), `d/dx cos(kx) = −k sin(kx), so ${C}.`); },
      () => { const a = P([2, 3, 4, 5]), k = P([2, 3, -2, 4]); return numQ(`f(x) = ${a}${eX(k)}. Find f′(0).`, a * k, `f′(x) = ${N(a * k)}${eX(k)} and e⁰ = 1, so f′(0) = ${N(a * k)}.`, [a, k, a + k, 0], { allowNeg: true }); },
      bank([
        ["What is d/dx ln(x³)?", "3/x", ["1/x³", "3/x³", "3 ln x"], "ln(x³) = 3 ln x, so the derivative is 3/x."],
        ["What is d/dx tan x?", "1/cos²x", ["1/sin²x", "−1/cos²x", "sec x tan x"], "Quotient rule on sin x / cos x."],
        ["What is d/dx e^(x²)?", "2x e^(x²)", ["e^(x²)", "x² e^(x²−1)", "2e^(x²)"], "Chain rule: e^(x²) × 2x."],
        ["What is d/dx sin²x?", "2 sin x cos x", ["2 sin x", "cos²x", "−2 sin x cos x"], "Chain rule: 2 sin x × cos x."]
      ])
    ] });

  add({ id: "m12c3", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "⛰️", title: "Tangents, normals and stationary points",
    learn: ["Equations of tangents and normals", "Stationary points and their nature", "Increasing and decreasing intervals", "Points of inflection"],
    html: `<h3>Tangents and normals</h3><p>At x = a, the tangent has gradient f′(a). The normal is perpendicular: gradient −1/f′(a).</p>${eg("y = x² + 1 at x = 2: point (2, 5), gradient 4 → tangent y = 4x − 3, normal gradient −1/4")}
      <h3>Stationary points</h3><p>Solve f′(x) = 0. Then check the nature with a sign table or the second derivative.</p><table class="tbtable"><tr><th>f′ changes + to −</th><td>local maximum</td></tr><tr><th>f′ changes − to +</th><td>local minimum</td></tr><tr><th>f′ same sign both sides</th><td>stationary point of inflection</td></tr></table>
      ${eg("y = x³ − 12x: f′(x) = 3x² − 12 = 0 → x = ±2. Local max (−2, 16), local min (2, −16)")}
      <h3>Second derivative test</h3><p>f″(a) &lt; 0 → local max; f″(a) &gt; 0 → local min; f″(a) = 0 → test further.</p>
      <div class="tip">💡 'Strictly increasing' intervals usually include their endpoints in Methods answers, e.g. [2, ∞).</div>`,
    gens: [
      () => { let b, c, k, m; do { b = R(-6, 6); c = R(-6, 6); k = nz(-3, 3); m = 2 * k + b; } while (m === 0); const y0 = k * k + b * k + c, cc = y0 - m * k, C = yEq(term(m, "x"), cc); return txtQ(`Find the equation of the tangent to y = ${quad(1, b, c)} at x = ${N(k)}.`, C, uniq(C, [yEq(term(m, "x"), y0), yEq(term(2 * k, "x"), y0 - 2 * k * k), yEq(term(m, "x"), -cc), yEq(term(-m, "x"), y0 + m * k), yEq(term(m + 1, "x"), cc), yEq(term(m, "x"), cc + 2), yEq(term(2 * m, "x"), cc)].filter(s => !s.includes(" 0x"))), `Point ${pt(k, y0)}, gradient f′(${N(k)}) = ${N(m)}. y − ${sgn(y0)} = ${N(m)}(x − ${sgn(k)}) → ${C}.`); },
      () => { let a, k, m; do { a = P([1, 2, 3]); k = nz(-3, 3); m = 2 * a * k; } while (m === 0); const C = frI(-1, m); return txtQ(`What is the gradient of the normal to y = ${quad(a, 0, R(-5, 5))} at x = ${N(k)}?`, C, uniq(C, [N(m), frI(1, m), N(-m), frI(-1, 2 * a)]), `Tangent gradient = ${N(m)}, so the normal gradient is −1/${sgn(m)} = ${C}.`); },
      () => { const a = R(1, 4), d = R(-5, 5), f = x => x ** 3 - 3 * a * a * x + d, C = pt(-a, f(-a)); return txtQ(`Find the local maximum of y = x³ − ${3 * a * a}x${sgnT(d)}.`, C, uniq(C, [pt(a, f(a)), pt(-a, f(a)), pt(0, d), pt(a, f(-a))]), `y′ = 3x² − ${3 * a * a} = 0 → x = ±${a}. y′ goes + to − at x = −${a}, so the local max is ${C}.`); },
      () => { const a = P([1, 2, 3, -1, -2]), h = nz(-5, 5), b = -2 * a * h, c = R(-8, 8); return numQ(`Find the x-coordinate of the stationary point of y = ${quad(a, b, c)}.`, h, `y′ = ${lin(2 * a, b)} = 0 → x = ${N(h)}.`, [-h, b, -b, 2 * h], { allowNeg: true }); },
      bank([
        ["f′(a) = 0 and f″(a) > 0. What is at x = a?", "A local minimum", ["A local maximum", "A point of inflection", "An asymptote"], "Concave up at a stationary point."],
        ["What kind of stationary point does y = x³ have at x = 0?", "Stationary point of inflection", ["Local maximum", "Local minimum", "It has no stationary point"], "y′ = 3x² ≥ 0 on both sides."],
        ["If f′(x) > 0 on an interval, f is…", "Strictly increasing there", ["Strictly decreasing there", "Constant there", "Undefined there"], "Positive gradient means rising."],
        ["The tangent at a point has gradient 0. The normal there is…", "Vertical", ["Horizontal", "Also gradient 0", "Gradient 1"], "Perpendicular to a horizontal line."]
      ])
    ] });

  add({ id: "m12c4", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "🎯", title: "Optimisation and rates of change",
    learn: ["Setting up a function to maximise or minimise", "Checking endpoints of a domain", "Rates of change in context", "Interpreting answers"],
    html: `<h3>Optimisation steps</h3>${flow(["Draw and label", "Write the quantity as a function of one variable", "State the domain", "Solve f′(x) = 0", "Check it's a max/min (and the endpoints)"])}
      ${eg("Fence a rectangle against a wall with 40 m of fence: A = x(40 − 2x). A′ = 40 − 4x = 0 → x = 10, A = 200 m²")}
      <h3>Rates of change</h3><p>dV/dt is the rate V changes over time. A negative rate means the quantity is decreasing.</p>${eg("h(t) = −5t² + 20t: h′(t) = −10t + 20, so the ball's maximum height is at t = 2 s, h = 20 m")}
      <div class="tip">💡 Always check the endpoints: the biggest value on a restricted domain may be at an end, not at a stationary point.</div>`,
    gens: [
      () => { const s = R(3, 15), Pm = 4 * s; return numQ(`A rectangle has a perimeter of ${Pm} cm. What is its maximum possible area (in cm²)?`, s * s, `A = x(${Pm / 2} − x). A′ = ${Pm / 2} − 2x = 0 → x = ${s}, so it's a ${s} × ${s} square: ${s * s} cm².`, [Pm, s * s * 2, (Pm / 2) ** 2, s * (Pm / 2 - s + 2)]); },
      () => { const m = R(3, 15), L = 4 * m; return numQ(`A farmer has ${L} m of fencing to make a rectangular pen against a long wall (fence on three sides). What is the maximum area in m²?`, 2 * m * m, `A = x(${L} − 2x). A′ = ${L} − 4x = 0 → x = ${m}, other side ${2 * m}: A = ${2 * m * m} m².`, [m * m, (L / 3) ** 2 | 0, 4 * m * m, L * m]); },
      () => { const u = P([10, 20, 30, 40]), t = u / 10, H = u * u / 20; return numQ(`A ball's height is h(t) = −5t² + ${u}t metres. What is its maximum height?`, H, `h′(t) = −10t + ${u} = 0 → t = ${t}. h(${t}) = −5(${t * t}) + ${u * t} = ${H} m.`, [t, u * t, H * 2, H + 5]); },
      () => { const S = 2 * R(4, 20); return numQ(`Two positive numbers add to ${S}. What is the largest possible value of their product?`, S * S / 4, `P = x(${S} − x), P′ = ${S} − 2x = 0 → x = ${S / 2}. Product ${S / 2} × ${S / 2} = ${S * S / 4}.`, [S * S / 2, S, (S / 2 - 1) * (S / 2 + 1), S * S]); },
      () => { const k = R(2, 6), t = R(2, 6); return numQ(`The volume of water in a tank is V(t) = ${k}t³ litres. At what rate is it filling when t = ${t} minutes? (L/min)`, 3 * k * t * t, `V′(t) = ${3 * k}t², so V′(${t}) = ${3 * k * t * t} L/min.`, [k * t ** 3, 3 * k * t, k * t * t, 3 * t * t]); },
      bank([
        ["Why check the endpoints of the domain in optimisation?", "The max or min may occur at an endpoint", ["Endpoints are always the maximum", "Stationary points can't be maxima", "Calculators require it"], "On a restricted domain the extreme value can sit at an end."],
        ["dT/dt = −3 °C per minute. What's happening?", "The temperature is falling", ["The temperature is rising", "The temperature is constant", "Time is going backwards"], "A negative rate means decreasing."],
        ["A = πr². What is the rate of change of area with respect to r?", "2πr", ["πr", "πr²/2", "2π"], "dA/dr = 2πr."]
      ])
    ] });

  add({ id: "m12c5", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "↩️", title: "Antidifferentiation",
    learn: ["Antiderivatives of xⁿ and (ax + b)ⁿ", "Antiderivatives of eᵏˣ, 1/x, sin and cos", "The constant of integration", "Finding f from f′ and a point"],
    html: `<h3>Standard antiderivatives</h3><table class="tbtable"><tr><th>f(x)</th><th>∫ f(x) dx</th></tr><tr><td>xⁿ (n ≠ −1)</td><td>xⁿ⁺¹/(n + 1) + c</td></tr><tr><td>(ax + b)ⁿ</td><td>(ax + b)ⁿ⁺¹/(a(n + 1)) + c</td></tr><tr><td>eᵏˣ</td><td>eᵏˣ/k + c</td></tr><tr><td>1/x</td><td>ln|x| + c</td></tr><tr><td>1/(ax + b)</td><td>(1/a) ln|ax + b| + c</td></tr><tr><td>sin(kx)</td><td>−cos(kx)/k + c</td></tr><tr><td>cos(kx)</td><td>sin(kx)/k + c</td></tr></table>
      <h3>Finding the constant</h3>${eg("f′(x) = 6x + 2 and f(1) = 10 → f(x) = 3x² + 2x + c → 3 + 2 + c = 10 → c = 5")}
      <div class="tip">💡 Check by differentiating your answer: you should get back the original function.</div>`,
    gens: [
      () => { const n = R(2, 5), a = R(1, 4), C = `${coef(a)}x${sup(n + 1)} + c`; return txtQ(`Find ∫ ${a * (n + 1)}x${sup(n)} dx.`, C, uniq(C, [`${a * (n + 1) * n}x${sup(n - 1)} + c`, `${a * (n + 1)}x${sup(n + 1)} + c`, `${coef(a)}x${sup(n)} + c`, `${a * (n + 1) * (n + 1)}x${sup(n + 1)} + c`]), `Raise the power to ${n + 1} and divide by ${n + 1}: ${a * (n + 1)}/${n + 1} = ${a}, so ${C}.`); },
      () => { const k = P([2, 3, 4, 5]), C = `${eX(k)}/${k} + c`; return txtQ(`Find ∫ ${eX(k)} dx.`, C, uniq(C, [`${k}${eX(k)} + c`, `${eX(k)} + c`, `${eX(k + 1)}/${k + 1} + c`, `${eX(k - 1)} + c`]), `Divide by the coefficient of x: ${C}.`); },
      () => { const a = P([2, 3, 4, 5]), b = nz(-6, 6), C = `(1/${a}) ln|${lin(a, b)}| + c`; return txtQ(`Find ∫ 1/(${lin(a, b)}) dx.`, C, uniq(C, [`${a} ln|${lin(a, b)}| + c`, `ln|${lin(a, b)}| + c`, `−1/(${lin(a, b)})² + c`, `(1/${a}) ln|x| + c`]), `∫ 1/(ax + b) dx = (1/a) ln|ax + b| + c.`); },
      () => { const k = P([2, 3, 4, 5]), f = P(["sin", "cos"]), C = f === "sin" ? `−cos(${k}x)/${k} + c` : `sin(${k}x)/${k} + c`; return txtQ(`Find ∫ ${f}(${k}x) dx.`, C, uniq(C, f === "sin" ? [`cos(${k}x)/${k} + c`, `−${k} cos(${k}x) + c`, `−cos(${k}x) + c`, `${k} cos(${k}x) + c`] : [`−sin(${k}x)/${k} + c`, `${k} sin(${k}x) + c`, `sin(${k}x) + c`, `−${k} sin(${k}x) + c`]), `${f === "sin" ? "∫ sin(kx) dx = −cos(kx)/k" : "∫ cos(kx) dx = sin(kx)/k"} + c.`); },
      () => { const a = R(1, 4), b = R(-6, 6), c = R(-8, 8), x0 = nz(-2, 2), y0 = a * x0 * x0 + b * x0 + c, k = nz(-3, 3), v = a * k * k + b * k + c; return numQ(`f′(x) = ${lin(2 * a, b)} and f(${N(x0)}) = ${N(y0)}. Find f(${N(k)}).`, v, `f(x) = ${quad(a, b, 0).replace(/ \+ 0$/, "")} + c. Using f(${N(x0)}) = ${N(y0)} gives c = ${N(c)}. Then f(${N(k)}) = ${N(v)}.`, [v - c, 2 * a * k + b, v + y0, a * k * k + b * k + y0], { allowNeg: true }); },
      bank([
        ["Why do we add '+ c' to an antiderivative?", "Constants vanish when you differentiate", ["To make the answer look complete", "Because c is always equal to 1", "To account for negative x-values"], "Many functions share the same derivative."],
        ["What is ∫ 5/x dx (x > 0)?", "5 ln x + c", ["5/x² + c", "ln 5x + c", "−5/x² + c"], "∫ 1/x dx = ln x."],
        ["What is ∫ (2x + 1)³ dx?", "(2x + 1)⁴/8 + c", ["(2x + 1)⁴/4 + c", "3(2x + 1)² + c", "(2x + 1)⁴ + c"], "Divide by the new power 4 and by the 2 inside."]
      ])
    ] });

  add({ id: "m12c6", unit: "Calculus", code: "Methods Units 3 & 4 · Calculus", icon: "▦", title: "Definite integrals and area",
    learn: ["The fundamental theorem of calculus", "Evaluating definite integrals", "Area under a curve and signed area", "Area between two curves"],
    html: `<h3>Fundamental theorem</h3><p>If F is an antiderivative of f, then ∫ₐᵇ f(x) dx = F(b) − F(a).</p>${eg("∫₁³ 2x dx = [x²]₁³ = 9 − 1 = 8")}
      <h3>Area</h3><p>A definite integral gives <b>signed</b> area: regions below the x-axis count as negative. For total area, split at the x-intercepts and add the absolute values.</p>${eg("Area between y = sin x and the x-axis from 0 to 2π = 2 + |−2| = 4, but ∫₀²π sin x dx = 0")}
      <h3>Between two curves</h3><p>Area = ∫ₐᵇ (top − bottom) dx, where a and b are the intersection points.</p>${eg("y = x and y = x² meet at 0 and 1: ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6")}
      <div class="tip">💡 Properties: ∫ₐᵃ f = 0 and ∫ₐᵇ f = −∫ᵇₐ f.</div>`,
    gens: [
      () => { const a = 2 * R(1, 5), k = R(2, 6); return numQ(`Evaluate ${intS(0, k)} ${a}x dx.`, a * k * k / 2, `[${a / 2 === 1 ? "" : a / 2}x²]${subN(0)}${sup(k)} = ${a / 2} × ${k * k} = ${a * k * k / 2}.`, [a * k * k, a * k, a / 2 * k, a * k * k / 2 + a]); },
      () => { const lo = R(0, 3), hi = lo + R(1, 4), c = R(-4, 6), v = (hi * hi - lo * lo) + c * (hi - lo); return numQ(`Evaluate ${intS(lo, hi)} (${lin(2, c)}) dx.`, v, `[x²${c ? sgnT(c) + "x" : ""}] from ${lo} to ${hi} = ${sgn(hi * hi + c * hi)} − ${sgn(lo * lo + c * lo)} = ${N(v)}.`, [hi * hi - lo * lo, 2 * (hi - lo), v + c, (hi * hi + c * hi)], { allowNeg: true }); },
      () => { const k = R(1, 5), b = R(1, 6); return numQ(`Find the area between y = 3x² + ${b} and the x-axis from x = 0 to x = ${k}.`, k ** 3 + b * k, `∫${subN(0)}${sup(k)} (3x² + ${b}) dx = [x³ + ${b}x]${subN(0)}${sup(k)} = ${k ** 3} + ${b * k} = ${k ** 3 + b * k}.`, [k ** 3, 6 * k + b, 3 * k * k + b, k ** 3 + b]); },
      bank([
        ["Evaluate ∫₀^π sin x dx.", "2", ["0", "1", "π"], "[−cos x]₀^π = 1 − (−1) = 2."],
        ["Evaluate ∫₀^(ln 2) eˣ dx.", "1", ["2", "ln 2", "e²"], "[eˣ] = 2 − 1 = 1."],
        ["What is the area between y = x and y = x² for 0 ≤ x ≤ 1?", "1/6", ["1/2", "1/3", "5/6"], "∫₀¹ (x − x²) dx = 1/2 − 1/3."],
        ["A curve lies below the x-axis on [a, b]. Its definite integral there is…", "Negative", ["Positive", "Always zero", "Undefined"], "Signed area below the axis is negative."],
        ["If ∫₁⁴ f(x) dx = 7, what is ∫₄¹ f(x) dx?", "−7", ["7", "0", "1/7"], "Swapping the limits changes the sign."],
        ["If ∫₀³ f(x) dx = 5, what is ∫₀³ 2f(x) dx?", "10", ["7", "5", "2.5"], "Constants factor out of integrals."]
      ])
    ] });

  /* ===================== DATA ANALYSIS, PROBABILITY AND STATISTICS ===================== */
  const tenths = () => { let p; do { p = [R(1, 4), R(1, 4), R(1, 4)]; } while (p[0] + p[1] + p[2] >= 10); p.push(10 - p[0] - p[1] - p[2]); return p; };
  const dist = (p, miss) => p.map((v, i) => `Pr(X = ${i}) = ${i === miss ? "k" : dp(v / 10, 1)}`).join(", ");

  add({ id: "m12p1", unit: "Probability and statistics", code: "Methods Units 3 & 4 · Data analysis, probability and statistics", icon: "🎲", title: "Discrete random variables",
    learn: ["Probability distributions", "Expected value E(X)", "Variance and standard deviation", "E(aX + b) and Var(aX + b)"],
    html: `<h3>Discrete distributions</h3><p>Each probability is between 0 and 1, and they all add to 1.</p>
      <h3>Expected value and variance</h3><table class="tbtable"><tr><th>E(X)</th><td>Σ x · Pr(X = x) (the long-run mean, μ)</td></tr><tr><th>Var(X)</th><td>E(X²) − [E(X)]²</td></tr><tr><th>sd(X)</th><td>√Var(X)</td></tr></table>
      ${eg("X = 0, 1, 2 with probabilities 0.2, 0.5, 0.3: E(X) = 0 + 0.5 + 0.6 = 1.1. E(X²) = 0 + 0.5 + 1.2 = 1.7. Var(X) = 1.7 − 1.21 = 0.49")}
      <h3>Linear changes</h3><table class="tbtable"><tr><th>E(aX + b)</th><td>a E(X) + b</td></tr><tr><th>Var(aX + b)</th><td>a² Var(X) (adding b doesn't change spread)</td></tr></table>
      <div class="tip">💡 Var(X) can never be negative. If you get a negative, you've likely squared E(X) wrong.</div>`,
    gens: [
      () => { const p = tenths(), m = R(0, 3); return numQ(`X has distribution ${dist(p, m)}. Find k.`, p[m] / 10, `The probabilities add to 1: k = 1 − ${dp((10 - p[m]) / 10, 1)} = ${dp(p[m] / 10, 1)}.`, [(10 - p[m]) / 10, 0.25, p[m] / 10 + 0.1, p[m] / 10 - 0.1].filter(x => x > 0 && x < 1), { fmt: x => dp(x, 1), allowDec: true, step: 0.1 }); },
      () => { const p = tenths(), E = p.reduce((s, v, i) => s + v * i, 0) / 10; return numQ(`X has distribution ${dist(p, -1)}. Find E(X).`, E, `E(X) = Σ x·p = ${p.map((v, i) => `${i}(${dp(v / 10, 1)})`).join(" + ")} = ${dp(E, 1)}.`, [1.5, p.reduce((s, v, i) => s + v * i * i, 0) / 10, E + 0.5, E - 0.3].filter(x => x >= 0), { fmt: x => dp(x, 1), allowDec: true, step: 0.2 }); },
      () => { const E = R(2, 9), a = P([2, 3, 4, 5, -2]), b = nz(-6, 6), v = a * E + b; return numQ(`E(X) = ${E}. Find E(${N(a)}X${sgnT(b)}).`, v, `E(aX + b) = aE(X) + b = ${N(a)} × ${E}${sgnT(b)} = ${N(v)}.`, [a * E, a * (E + b), E + b, a * a * E + b], { allowNeg: true }); },
      () => { const V = R(2, 9), a = P([2, 3, 4, -2, -3]), b = nz(-6, 6); return numQ(`Var(X) = ${V}. Find Var(${N(a)}X${sgnT(b)}).`, a * a * V, `Var(aX + b) = a²Var(X) = ${a * a} × ${V} = ${a * a * V}. Adding ${N(b)} doesn't change the spread.`, [a * V, a * V + b, a * a * V + b, Math.abs(a) * V]); },
      () => { const m = R(1, 6), s = m * m + R(1, 9); return numQ(`E(X) = ${m} and E(X²) = ${s}. Find Var(X).`, s - m * m, `Var(X) = E(X²) − [E(X)]² = ${s} − ${m * m} = ${s - m * m}.`, [s - m, s - 2 * m, s + m * m, s]); },
      bank([
        ["Which list could be a probability distribution?", "0.1, 0.4, 0.3, 0.2", ["0.2, 0.5, 0.4, 0.1", "0.5, 0.6, −0.1, 0.0", "0.3, 0.3, 0.3, 0.3"], "Non-negative and adding to exactly 1."],
        ["What does E(X) represent?", "The long-run average value of X", ["The most likely single value of X", "The largest value X can take", "The spread of X around its mean"], "The mean of the distribution."],
        ["Var(X) = 9. What is sd(X)?", "3", ["81", "4.5", "9"], "sd = √Var."]
      ])
    ] });

  add({ id: "m12p2", unit: "Probability and statistics", code: "Methods Units 3 & 4 · Data analysis, probability and statistics", icon: "🪙", title: "The binomial distribution",
    learn: ["Conditions for a binomial distribution", "Pr(X = x) = ⁿCₓ pˣ(1 − p)ⁿ⁻ˣ", "Mean and variance: np and np(1 − p)", "'At least' problems"],
    html: `<h3>When is it binomial?</h3><ul><li>A fixed number of trials, n</li><li>Each trial has two outcomes: success or failure</li><li>The probability of success p is the same each time</li><li>Trials are independent</li></ul>
      <h3>Formula</h3>${eg("X ~ Bi(n, p): Pr(X = x) = ⁿCₓ pˣ(1 − p)ⁿ⁻ˣ")}${eg("5 coin flips, Pr(exactly 2 heads) = ⁵C₂(½)²(½)³ = 10/32 = 5/16")}
      <h3>Mean and variance</h3><table class="tbtable"><tr><th>E(X)</th><td>np</td></tr><tr><th>Var(X)</th><td>np(1 − p)</td></tr></table>
      <h3>At least one</h3>${eg("Pr(X ≥ 1) = 1 − Pr(X = 0) = 1 − (1 − p)ⁿ")}
      <div class="tip">💡 Drawing without replacement is NOT binomial, because p changes after each draw.</div>`,
    gens: [
      () => { const [p, n] = P([[0.2, 20 * R(1, 5)], [0.25, 4 * R(3, 25)], [0.4, 10 * R(1, 10)], [0.5, 2 * R(5, 50)], [0.6, 10 * R(1, 10)], [0.75, 4 * R(3, 25)], [0.8, 20 * R(1, 5)]]), E = Math.round(n * p); return numQ(`X ~ Bi(${n}, ${p}). Find E(X).`, E, `E(X) = np = ${n} × ${p} = ${E}.`, [Math.round(n * p * (1 - p) * 100) / 100, n - E, Math.round(n / 2), E + 2], { allowDec: true }); },
      () => { const [p, n] = P([[0.5, 4 * R(3, 25)], [0.2, 25 * R(1, 8)], [0.8, 25 * R(1, 8)], [0.4, 25 * R(1, 8)], [0.6, 25 * R(1, 8)], [0.1, 100 * R(1, 5)]]), V = Math.round(n * p * (1 - p) * 100) / 100; return numQ(`X ~ Bi(${n}, ${p}). Find Var(X).`, V, `Var(X) = np(1 − p) = ${n} × ${p} × ${Math.round((1 - p) * 10) / 10} = ${N(V)}.`, [Math.round(n * p), Math.round(Math.sqrt(V) * 100) / 100, Math.round(n * p * p * 100) / 100, V * 2], { allowDec: true }); },
      () => { const n = R(3, 6), k = R(0, n), num = nCr(n, k), den = 2 ** n, C = frI(num, den); return txtQ(`A fair coin is tossed ${n} times. What is the probability of exactly ${k} head${k === 1 ? "" : "s"}?`, C, uniq(C, [frI(1, den), frI(k + 1, n + 1), frI(num, 2 * n), frI(nCr(n, Math.max(0, k - 1)) + (k === 0 ? 1 : 0), den), frI(num + 1, den), frI(num, den * 2), frI(num + 2, den), frI(n, den)].filter(x => x !== "0" && x !== "1")), `${n}C${k} × (½)${sup(n)} = ${num}/${den}${C !== num + "/" + den ? " = " + C : ""}.`); },
      () => { const n = R(2, 6), den = 2 ** n, C = frI(den - 1, den); return txtQ(`A fair coin is tossed ${n} times. Find Pr(at least one head).`, C, uniq(C, [frI(1, den), frI(1, 2), frI(n, den), frI(den - n, den), frI(n, n + 1), frI(den - 1, 2 * den), frI(den + 1, 2 * den)]), `1 − Pr(no heads) = 1 − (½)${sup(n)} = 1 − 1/${den} = ${C}.`); },
      bank([
        ["Which situation is NOT binomial?", "Drawing 3 cards without replacement", ["Rolling a die 10 times, counting sixes", "Flipping a coin 20 times, counting heads", "Testing 50 bulbs, each faulty with p = 0.02"], "Without replacement, p changes each draw."],
        ["X ~ Bi(n, p). Which formula gives Pr(X ≥ 1)?", "1 − (1 − p)ⁿ", ["1 − pⁿ", "np", "(1 − p)ⁿ"], "The complement of 'none'."],
        ["For X ~ Bi(10, 0.5), which value of X is most likely?", "5", ["10", "0", "1"], "The mode is at np when p = 0.5."]
      ])
    ] });

  add({ id: "m12p3", unit: "Probability and statistics", code: "Methods Units 3 & 4 · Data analysis, probability and statistics", icon: "📉", title: "Continuous random variables",
    learn: ["Probability density functions", "Finding probabilities by integration", "Mean and median of a continuous variable", "Uniform distributions"],
    html: `<h3>Probability density functions (pdfs)</h3><p>For a continuous random variable, probability is <b>area under the pdf</b>.</p><table class="tbtable"><tr><th>Rule 1</th><td>f(x) ≥ 0 for all x</td></tr><tr><th>Rule 2</th><td>total area ∫ f(x) dx = 1</td></tr><tr><th>Probability</th><td>Pr(a &lt; X &lt; b) = ∫ₐᵇ f(x) dx</td></tr></table>
      ${eg("f(x) = kx on [0, 2]: ∫₀² kx dx = 2k = 1 → k = 1/2")}
      <h3>Mean and median</h3><table class="tbtable"><tr><th>E(X)</th><td>∫ x f(x) dx</td></tr><tr><th>Median m</th><td>∫ from the start to m of f(x) dx = 0.5</td></tr></table>
      <h3>Uniform distribution on [a, b]</h3><p>f(x) = 1/(b − a), mean (a + b)/2.</p>
      <div class="tip">💡 For a continuous variable, Pr(X = c) = 0, so &lt; and ≤ give the same answer.</div>`,
    gens: [
      () => { const a = R(2, 6), C = frI(2, a * a); return txtQ(`f(x) = kx for 0 ≤ x ≤ ${a} (and 0 elsewhere) is a pdf. Find k.`, C, uniq(C, [frI(1, a), frI(1, a * a), frI(2, a), frI(a * a, 2)]), `∫${subN(0)}${sup(a)} kx dx = k × ${a * a}/2 = 1, so k = ${C}.`); },
      () => { const a = R(0, 5), w = P([4, 5, 8, 10]), b = a + w, c = a + R(1, w - 1), C = frI(c - a, w); return txtQ(`X is uniformly distributed on [${a}, ${b}]. Find Pr(X < ${c}).`, C, uniq(C, [frI(b - c, w), frI(c, b), frI(1, w), frI(c - a, b), frI(c - a + 1, w), frI(c - a, w + 1), frI(c - a, 2 * w)].filter(x => x !== "1" && x !== "0")), `f(x) = 1/${w}, so Pr(X < ${c}) = (${c} − ${a})/${w} = ${C}.`); },
      () => { const [m, n] = P([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]), C = frI(m * m, n * n); return txtQ(`X has pdf f(x) = 2x for 0 ≤ x ≤ 1. Find Pr(X < ${m}/${n}).`, C, uniq(C, [frI(m, n), frI(2 * m, n), frI(m * m, n), frI(n * n - m * m, n * n)]), `∫${subN(0)}^(${m}/${n}) 2x dx = [x²] = (${m}/${n})² = ${C}.`); },
      () => { const a = R(0, 10), b = a + 2 * R(1, 8); return numQ(`X is uniformly distributed on [${a}, ${b}]. Find E(X).`, (a + b) / 2, `For a uniform distribution, E(X) = (a + b)/2 = (${a} + ${b})/2 = ${(a + b) / 2}.`, [b - a, (b - a) / 2, a + b, b]); },
      bank([
        ["For a continuous random variable, what is Pr(X = 3)?", "0", ["1", "f(3)", "Depends on the pdf"], "A single point has no area."],
        ["Which is NOT a requirement for a pdf?", "f(x) ≤ 1 for every x", ["f(x) ≥ 0 for all x", "Total area under it is 1", "Probabilities come from areas"], "A pdf can be taller than 1 if it's narrow."],
        ["How do you find the median m of a continuous random variable?", "Solve area up to m = 0.5", ["Find where f(x) is largest", "Average the endpoints", "Solve f(m) = 0.5"], "Half the probability lies below the median."]
      ])
    ] });

  const PHI = [[0.5, "0.6915"], [0.8, "0.7881"], [1, "0.8413"], [1.2, "0.8849"], [1.5, "0.9332"], [2, "0.9772"]];
  add({ id: "m12p4", unit: "Probability and statistics", code: "Methods Units 3 & 4 · Data analysis, probability and statistics", icon: "🔔", title: "The normal distribution",
    learn: ["Properties of the normal curve", "The 68–95–99.7% rule", "Standardising with z-scores", "Using symmetry to find probabilities"],
    html: `<h3>X ~ N(μ, σ²)</h3><p>Bell-shaped and symmetric about the mean μ. Mean = median = mode.</p>
      <h3>68–95–99.7% rule</h3><table class="tbtable"><tr><th>μ ± σ</th><td>about 68%</td></tr><tr><th>μ ± 2σ</th><td>about 95%</td></tr><tr><th>μ ± 3σ</th><td>about 99.7%</td></tr></table>
      ${eg("Heights ~ N(170, 8²): about 95% are between 154 cm and 186 cm, and about 2.5% are above 186 cm")}
      <h3>Standardising</h3><p>z = (x − μ)/σ turns any normal into the standard normal Z ~ N(0, 1).</p>${eg("x = 182, μ = 170, σ = 8 → z = 12/8 = 1.5")}
      <h3>Symmetry</h3><p>Pr(Z &lt; −a) = Pr(Z &gt; a) = 1 − Pr(Z &lt; a).</p>
      <div class="tip">💡 Sketch the bell curve and shade the area you want. It stops most sign mistakes.</div>`,
    gens: [
      () => { const s = P([2, 4, 5, 8, 10]), mu = 10 * R(3, 15), z = P([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 2.5]), x = mu + z * s; return numQ(`X ~ N(${mu}, ${s}²). Find the z-score of x = ${N(x)}.`, z, `z = (${N(x)} − ${mu})/${s} = ${N(z)}.`, [-z, z * s, z / 2, z + 1], { allowNeg: true, allowDec: true, step: 0.5 }); },
      () => { const s = P([2, 3, 4, 5, 10]), mu = 10 * R(3, 15), t = P([["above", 1, "0.16"], ["above", 2, "0.025"], ["between", 1, "0.68"], ["between", 2, "0.95"], ["below", 1, "0.84"], ["below", -2, "0.025"]]); const [kind, k, C] = t; const q = kind === "between" ? `Pr(${mu - k * s} < X < ${mu + k * s})` : kind === "above" ? `Pr(X > ${mu + k * s})` : `Pr(X < ${mu + k * s})`; return txtQ(`X ~ N(${mu}, ${s}²). Use the 68–95–99.7% rule to estimate ${q}.`, C, ["0.025", "0.16", "0.68", "0.95", "0.84", "0.5", "0.975", "0.32"].filter(x => x !== C).sort(() => Math.random() - .5).slice(0, 4), `${mu + k * s} is ${Math.abs(k)} standard deviation${Math.abs(k) > 1 ? "s" : ""} ${k > 0 ? "above" : "below"} the mean. Use the 68–95–99.7 split and symmetry: ${C}.`); },
      () => { const [a, ph] = P(PHI), q = 1 - +ph, form = R(0, 2), C = form === 2 ? dp(2 * +ph - 1, 4) : dp(q, 4); const ask = [`Pr(Z > ${a})`, `Pr(Z < −${a})`, `Pr(−${a} < Z < ${a})`][form]; return txtQ(`Given Pr(Z < ${a}) = ${ph}, find ${ask}.`, C, uniq(C, [ph, dp(q, 4), dp(2 * +ph - 1, 4), dp(2 * q, 4), dp(+ph - 0.5, 4)]), form === 2 ? `Pr(−a < Z < a) = 2 Pr(Z < a) − 1 = ${C}.` : `By symmetry, this is 1 − ${ph} = ${C}.`); },
      bank([
        ["For any normal distribution, what is Pr(X < μ)?", "0.5", ["0.68", "0.95", "It depends on σ"], "The curve is symmetric about μ."],
        ["What are the mean and standard deviation of Z?", "Mean 0, standard deviation 1", ["Mean 1, standard deviation 0", "Mean 0, standard deviation 0", "Mean μ, standard deviation σ"], "Z ~ N(0, 1)."],
        ["Increasing σ makes the normal curve…", "Wider and flatter", ["Narrower and taller", "Shift to the right", "Skewed to the left"], "More spread, same total area."]
      ])
    ] });

  const SE = [[0.5, 100, "0.05"], [0.2, 100, "0.04"], [0.1, 100, "0.03"], [0.5, 25, "0.1"], [0.2, 400, "0.02"], [0.1, 900, "0.01"], [0.5, 400, "0.025"], [0.4, 600, "0.02"], [0.8, 100, "0.04"], [0.9, 100, "0.03"]];
  add({ id: "m12p5", unit: "Probability and statistics", code: "Methods Units 3 & 4 · Data analysis, probability and statistics", icon: "📊", title: "Sample proportions and confidence intervals",
    learn: ["Populations, samples, parameters and statistics", "The sample proportion p̂ and its distribution", "Standard deviation of p̂", "Approximate 95% confidence intervals"],
    html: `<h3>Parameters and statistics</h3><p>The population proportion p is a <b>parameter</b> (usually unknown). The sample proportion p̂ = x/n is a <b>statistic</b> that changes from sample to sample.</p>
      <h3>Distribution of P̂</h3><table class="tbtable"><tr><th>E(P̂)</th><td>p</td></tr><tr><th>sd(P̂)</th><td>√(p(1 − p)/n)</td></tr><tr><th>Shape</th><td>approximately normal for large n</td></tr></table>
      <h3>Approximate 95% confidence interval</h3>${eg("p̂ ± 1.96 √(p̂(1 − p̂)/n)")}${eg("120 of 400 people say yes: p̂ = 0.3, se = √(0.3 × 0.7/400) ≈ 0.0229, CI ≈ (0.255, 0.345)")}
      <h3>Interpreting</h3><p>If we took many samples and built an interval from each, about 95% of those intervals would contain p.</p>
      <div class="tip">💡 To halve the margin of error, you need four times the sample size.</div>`,
    gens: [
      () => { const n = P([50, 80, 200, 250, 400, 500]), x = Math.round(n * P([0.1, 0.15, 0.2, 0.3, 0.35, 0.4, 0.45, 0.6, 0.7])); return numQ(`In a sample of ${n} students, ${x} walk to school. Find p̂.`, x / n, `p̂ = ${x}/${n} = ${N(x / n)}.`, [(n - x) / n, x / 100, x / n + 0.1, x / (n + x), x / n - 0.05].filter(v => v > 0 && v < 1), { allowDec: true, step: 0.05, fmt: v => N(Math.round(v * 1000) / 1000) }); },
      () => { const [p, n, C] = P(SE); return txtQ(`The population proportion is p = ${p}. Find the standard deviation of P̂ for samples of size n = ${n}.`, C, ["0.01", "0.02", "0.025", "0.03", "0.04", "0.05", "0.1", "0.2"].filter(x => x !== C).sort(() => Math.random() - .5).slice(0, 4), `sd(P̂) = √(${p} × ${N(1 - p)}/${n}) = √${N(p * (1 - p) / n)} = ${C}.`); },
      () => { const [p, n, se] = P(SE), lo = dp(p - 1.96 * +se, 3), hi = dp(p + 1.96 * +se, 3), C = `(${lo}, ${hi})`; return txtQ(`A sample of ${n} gives p̂ = ${p}, with standard error ${se}. Find an approximate 95% confidence interval for p.`, C, uniq(C, [`(${dp(p - +se, 3)}, ${dp(p + +se, 3)})`, `(${dp(p - 2.58 * +se, 3)}, ${dp(p + 2.58 * +se, 3)})`, `(${dp(p - 1.96 * +se / 2, 3)}, ${dp(p + 1.96 * +se / 2, 3)})`, `(${dp(p - 1.645 * +se, 3)}, ${dp(p + 1.645 * +se, 3)})`, `(${dp(p - 3 * +se, 3)}, ${dp(p + 3 * +se, 3)})`]), `p̂ ± 1.96 × ${se} = ${p} ± ${dp(1.96 * +se, 4)}, giving ${C}.`); },
      () => { const [, , se] = P(SE); return txtQ(`The standard error of p̂ is ${se}. What is the margin of error for an approximate 95% confidence interval?`, dp(1.96 * +se, 4), uniq(dp(1.96 * +se, 4), [se, dp(2 * 1.96 * +se, 4), dp(1.96 * +se / 2, 4), dp(2.58 * +se, 4)]), `Margin of error = 1.96 × ${se} = ${dp(1.96 * +se, 4)}.`); },
      bank([
        ["What happens to a confidence interval if the sample size increases?", "It gets narrower", ["It gets wider", "It stays the same width", "It moves further from p̂"], "sd(P̂) shrinks as n grows."],
        ["Which is a parameter?", "The proportion of all Victorians who cycle", ["The proportion of a sample of 200 who cycle", "The number of cyclists in one sample", "The margin of error of a survey"], "Parameters describe the whole population."],
        ["What does a 95% confidence level mean?", "About 95% of such intervals contain p", ["There's a 95% chance p̂ equals p", "95% of the sample agreed", "The interval contains 95% of the data"], "It's about the long-run method."],
        ["Changing from a 95% to a 99% confidence level makes the interval…", "Wider", ["Narrower", "Unchanged", "Centred on a different value"], "More confidence needs more room: z = 2.58 instead of 1.96."],
        ["What is E(P̂)?", "p", ["p̂", "np", "√(p(1 − p)/n)"], "P̂ is an unbiased estimator of p."]
      ])
    ] });
  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS12 = { key: "maths12", year: 12, title: "Year 12 Maths Methods", short: "Maths", icon: "🧮", curriculum: "VCE Mathematical Methods Units 3 and 4 (Study Design 2023–2027)", chapters, units };
  const GAME = { m12f1: "Transformations", m12f2: "Composite functions", m12f3: "Logs", m12f4: "Circular functions", m12c1: "Chain rule", m12c2: "Derivatives", m12c3: "Stationary points", m12c5: "Antiderivatives", m12c6: "Integrals", m12p1: "Random variables", m12p2: "Binomial", m12p4: "Normal" };
  const pool = chapters.filter(c => GAME[c.id]);
  window.CLTCH_GEN12 = () => { let q, c, g = 0; do { c = P(pool); q = P(c.gens)(); g++; } while (q.fig && g < 50); q.c = "Y12 " + GAME[c.id]; return q; };
})();
