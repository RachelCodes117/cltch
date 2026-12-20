/* Cltch Textbook: Year 10 Maths
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Mathematics Level 10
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
  const r2 = x => Math.round(x * 100) / 100;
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

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== NUMBER ===================== */
  add({ id: "m10n1", unit: "Number", code: "VC2M10N01", icon: "🎯", title: "Approximations and exact values",
    learn: ["Exact values versus rounded decimals", "How rounding early creates errors", "How errors grow in repeated calculations", "Absolute and percentage error"],
    html: `<h3>Exact or approximate?</h3>${grid([box("<b>Exact</b><br>√2, π, ⅓, 5√3: no information is lost"), box("<b>Approximate</b><br>1.41, 3.14, 0.33, 8.66: rounded, so slightly off")], 200)}
      <p>Leave answers as surds or in terms of π when a question asks for an <b>exact</b> value.</p>
      <h3>Rounding too early</h3><p>Each rounded number carries a small error. Use it again and again and the error can grow.</p>
      ${eg("Exact: (√10)² = 10 &nbsp;·&nbsp; Rounded first: 3.2² = 10.24 (an error of 0.24)")}
      <h3>Measuring the error</h3>${eg("Absolute error = |approximate − exact|")}${eg("Percentage error = absolute error ÷ exact value × 100%")}
      <p>Using 3 for π on a circle of radius 10: 3 × 100 = 300 instead of 314.16…, a percentage error of about 4.5%.</p>
      <div class="tip">💡 Keep the full calculator value (or the exact surd) until the very last step, then round once.</div>`,
    gens: [
      () => { let n; do { n = R(5, 99); } while (Number.isInteger(Math.sqrt(n))); const s = r1(Math.sqrt(n)), ans = r2(s * s); return numQ(`√${n} is rounded to ${f1(s)} and then squared. What answer does that give?`, ans, `${f1(s)}² = ${f2(ans)}. The exact answer is (√${n})² = ${n}, so rounding first caused an error of ${f2(Math.abs(ans - n))}.`, [n, r2(s * 2), r2(ans + 1), r2(n + 0.5)], { fmt: f2, allowDec: true, step: 0.4 }); },
      () => { const r = R(2, 12), d = r * r * (Math.PI - 3); return numQ(`A circle has radius ${r} cm. Someone uses π ≈ 3 instead of π. By how much (to 1 decimal place) is their area too small?`, r1(d), `Exact area = π × ${r}² = ${f1(Math.PI * r * r)} cm². Using 3: 3 × ${r * r} = ${3 * r * r} cm². Difference ≈ ${f1(d)} cm².`, [r1(r * (Math.PI - 3)), r1(2 * r * (Math.PI - 3)), r1(r * r * 0.4)], { fmt: x => f1(x) + " cm²", allowDec: true, step: Math.max(0.3, r1(d / 4)) }); },
      () => { const k = R(2, 9); const c = `${k}√2 cm`; return txtQ(`A square has sides of ${k} cm. What is the exact length of its diagonal?`, c, uniq(c, [`${f1(k * Math.SQRT2)} cm`, `${2 * k} cm`, `√${2 * k} cm`, `${k}√${k} cm`]), `d² = ${k}² + ${k}² = ${2 * k * k}, so d = √${2 * k * k} = ${k}√2 cm (≈ ${f1(k * Math.SQRT2)} cm, but that decimal is only approximate).`); },
      () => { const t = R(20, 200), d = R(1, Math.max(2, Math.round(t / 10))) * (Math.random() < .5 ? 1 : -1), a = t + d, pe = Math.abs(d) / t * 100; return numQ(`The true length is ${t} mm but it was measured as ${a} mm. What is the percentage error (to 1 decimal place)?`, r1(pe), `Absolute error = |${a} − ${t}| = ${Math.abs(d)} mm. Percentage error = ${Math.abs(d)} ÷ ${t} × 100% ≈ ${f1(pe)}%.`, [r1(Math.abs(d) / a * 100), Math.abs(d), r1(Math.abs(d) / t)], { fmt: x => f1(x) + "%", allowDec: true, step: Math.max(0.5, r1(pe / 3)) }); },
      bank([
        ["Why should you keep full calculator values until the last step?", "Rounding early adds errors that can build up", ["Rounded numbers are more accurate", "Calculators can't store long decimals", "It never changes the final answer"], "Each rounded value is slightly wrong, and repeated use can make that error bigger."],
        ["Which of these is an exact value?", "√7", ["2.6458", "2.646", "2.65"], "√7 is exact. Its decimal never ends, so any decimal version is an approximation."],
        ["What is the exact value of (√13)²?", "13", ["12.96", "13.04", "169"], "Squaring a square root gives back the original number exactly."],
        ["A calculation uses π ≈ 3.14 a hundred times in a row. What usually happens to the error?", "It tends to build up with each step", ["It disappears after a few steps", "It always ends up as exactly zero", "It changes the units of the answer"], "Small rounding errors repeated many times can add up or multiply."],
        ["Which answer to 'the area of a circle of radius 3' is exact?", "9π", ["28.27", "28.3", "28"], "9π keeps π exact. Any decimal is rounded."]
      ])
    ] });

  /* ===================== ALGEBRA ===================== */
  add({ id: "m10a1", unit: "Algebra", code: "VC2M10A01", icon: "🧲", title: "Factorising with common factors",
    learn: ["Finding the highest common factor (HCF)", "Taking out numbers and pronumerals", "Negative common factors", "Common binomial factors like (x + 3)"],
    html: `<h3>The idea</h3><p>Factorising is expanding in reverse. Find the <b>highest common factor</b> of every term and put it outside the brackets.</p>
      ${eg("12x + 18 = 6(2x + 3) &nbsp;·&nbsp; check: 6 × 2x = 12x and 6 × 3 = 18 ✓")}
      <h3>Numbers and letters</h3><p>Take the HCF of the numbers and the <b>lowest power</b> of each shared letter.</p>
      ${eg("8x² + 12x = 4x(2x + 3)")}${eg("6a³b² + 9a²b³ = 3a²b²(2a + 3b)")}
      <h3>Negative common factor</h3><p>Taking out a negative flips every sign inside.</p>${eg("−5x − 15 = −5(x + 3) &nbsp;·&nbsp; −4x + 8 = −4(x − 2)")}
      <h3>A whole bracket as the factor</h3>${eg("x(x + 2) + 7(x + 2) = (x + 2)(x + 7)")}
      <div class="tip">💡 'Fully factorise' means nothing more can come out. 2(4x² + 6x) isn't finished, because 2x can still come out of the bracket.</div>`,
    gens: [
      () => { let g, a, b; do { g = R(2, 9); a = R(1, 9); b = nz(-9, 9); } while (gcd(a, b) !== 1); const c = `${g}(${lin(a, b)})`; const part = [2, 3].filter(d => g % d === 0 && d < g).map(d => `${d}(${lin(a * g / d, b * g / d)})`); return txtQ(`Fully factorise ${lin(g * a, g * b)}.`, c, uniq(c, [...part, `${g}(${lin(a, g * b)})`, `${g}(${lin(a, -b)})`, a !== 1 ? `${g * a}(${lin(1, b)})` : `${g}(${lin(g, b)})`]), `The HCF of ${g * a} and ${Math.abs(g * b)} is ${g}. ${lin(g * a, g * b)} = ${c}.`); },
      () => { let k, a, b; do { k = R(2, 6); a = R(1, 7); b = R(1, 7); } while (gcd(a, b) !== 1); const v = P(["x", "a", "m"]); const e = `${term(k * a, v + "²")} + ${k * b}${v}`, c = `${k}${v}(${lin(a, b, v)})`; return txtQ(`Fully factorise ${e}.`, c, uniq(c, [`${k}(${term(a, v + "²")} + ${term(b, v)})`, `${v}(${lin(k * a, k * b, v)})`, `${k}${v}(${lin(a, -b, v)})`, `${k}${v}²(${lin(a, b, v)})`]), `HCF of the numbers: ${k}. Both terms contain ${v}. So the HCF is ${k}${v}: ${e} = ${c}.`); },
      () => { let g, a, b; do { g = R(2, 9); a = R(1, 6); b = nz(-9, 9); } while (gcd(a, Math.abs(b)) !== 1); const c = `−${g}(${lin(a, b)})`; return txtQ(`Factorise ${lin(-g * a, -g * b)} by taking out a negative common factor.`, c, uniq(c, [`−${g}(${lin(a, -b)})`, `${g}(${lin(a, b)})`, `${g}(${lin(-a, b)})`, `−${g}(${lin(-a, b)})`]), `Take out −${g}. Every sign inside flips: ${lin(-g * a, -g * b)} = ${c}.`); },
      () => { let k, a, b; do { k = R(2, 6); a = R(1, 5); b = R(1, 7); } while (gcd(a, b) !== 1); const n = R(2, 4), m = n + R(1, 3); const e = `${term(k * a, pw("x", m))} + ${term(k * b, pw("x", n))}`, c = `${k}${pw("x", n)}(${term(a, pw("x", m - n))} + ${b})`; return txtQ(`Fully factorise ${e}.`, c, uniq(c, [`${k}x(${term(a, pw("x", m - 1))} + ${term(b, pw("x", n - 1))})`, `${pw("x", n)}(${term(k * a, pw("x", m - n))} + ${k * b})`, `${k}${pw("x", n)}(${term(a, pw("x", m))} + ${b})`, `${k}${pw("x", m)}(${a} + ${term(b, pw("x", n))})`]), `HCF of ${k * a} and ${k * b} is ${k}. The lowest power of x is ${pw("x", n)}. So take out ${k}${pw("x", n)}: ${c}.`); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const e = `x${fac(p)} ${q > 0 ? "+" : "−"} ${Math.abs(q)}${fac(p)}`, c = `${fac(p)}${fac(q)}`; return txtQ(`Factorise ${e}.`, c, uniq(c, [`${fac(p)}²`, `x${fac(p)}${fac(q)}`, `${fac(-p)}${fac(q)}`, `${fac(q)}²`]), `Both terms share the bracket ${fac(p)}. Take it out: ${fac(p)}(x ${q > 0 ? "+" : "−"} ${Math.abs(q)}).`); },
      bank([
        ["Which expression is fully factorised?", "4x(2x + 3)", ["2(4x² + 6x)", "x(8x + 12)", "2x(4x + 6)"], "4x is the HCF of 8x² and 12x. The other answers still have a common factor inside the brackets."],
        ["How can you check that a factorisation is correct?", "Expand it and compare with the original", ["Square each factor and add them", "Add the factors together", "Divide the answer by x"], "Factorising and expanding are reverse processes."],
        ["What is the HCF of 12a²b and 18ab²?", "6ab", ["3ab", "6a²b²", "36ab"], "HCF of 12 and 18 is 6, and the lowest powers are a and b."],
        ["What is the HCF of 15x³ and 25x²?", "5x²", ["5x³", "x²", "75x²"], "HCF of 15 and 25 is 5, and the lowest power of x is x²."]
      ])
    ] });

  add({ id: "m10a2", unit: "Algebra", code: "VC2M10A02", icon: "⚡", title: "Exponent laws with products and quotients",
    learn: ["Multiplying terms with more than one pronumeral", "Dividing terms", "Raising a product to a power", "Negative indices and positive-index form"],
    html: `<h3>The laws</h3><table class="tbtable"><tr><th>Multiply</th><td>add indices</td><td>a³ × a⁴ = a⁷</td></tr><tr><th>Divide</th><td>subtract indices</td><td>a⁹ ÷ a⁴ = a⁵</td></tr><tr><th>Power of a power</th><td>multiply indices</td><td>(a³)² = a⁶</td></tr><tr><th>Zero index</th><td></td><td>a⁰ = 1</td></tr><tr><th>Negative index</th><td>reciprocal</td><td>a⁻² = 1/a²</td></tr></table>
      <h3>Several pronumerals</h3><p>Numbers with numbers, x with x, y with y.</p>${eg("3x²y × 5x³y⁴ = 15x⁵y⁵")}${eg("24x⁶y³ ÷ 6x²y = 4x⁴y²")}
      <h3>Power of a product</h3>${eg("(2x³y)⁴ = 2⁴x¹²y⁴ = 16x¹²y⁴")}
      <h3>Positive-index form</h3><p>Move a factor with a negative index to the other side of the fraction line and make the index positive.</p>${eg("x⁻³y² = y²/x³ &nbsp;·&nbsp; 5a⁻² = 5/a²")}
      <div class="tip">💡 In 5a⁻², the −2 only belongs to a. The 5 stays on top.</div>`,
    gens: [
      () => { const a = R(2, 7), b = R(2, 7), m = R(1, 5), n = R(1, 4), p = R(1, 5), q = R(1, 4); const c = xy(a * b, m + p, n + q); return txtQ(`Simplify ${xy(a, m, n)} × ${xy(b, p, q)}.`, c, uniq(c, [xy(a + b, m + p, n + q), xy(a * b, m * p, n * q), xy(a * b, m + p, n + q + 1), xy(a * b, m + p + 1, n + q), xy(a * b, m + p + 1, n + q + 1), xy(a + b, m * p, n * q)]), `Multiply the numbers (${a} × ${b} = ${a * b}) and add the indices for each letter.`); },
      () => { const b = R(2, 6), k = R(2, 6), a = b * k, p = R(1, 4), m = p + R(1, 4), q = R(1, 3), n = q + R(0, 3); const c = xy(k, m - p, n - q); return txtQ(`Simplify ${xy(a, m, n)} ÷ ${xy(b, p, q)}.`, c, uniq(c, [xy(k, m + p, n + q), xy(a - b, m - p, n - q), xy(k, m - p + 1, n - q), xy(a * b, m - p, n - q)]), `Divide the numbers (${a} ÷ ${b} = ${k}) and subtract the indices for each letter${n === q ? `. y${sup(n)} ÷ y${sup(q)} = y⁰ = 1, so y disappears` : ""}.`); },
      () => { const a = R(2, 3), m = R(1, 4), n = R(1, 4), k = R(2, 3); const c = xy(a ** k, m * k, n * k); return txtQ(`Simplify (${xy(a, m, n)})${sup(k)}.`, c, uniq(c, [xy(a * k, m * k, n * k), xy(a ** k, m + k, n + k), xy(a, m * k, n * k), xy(a ** k, m * k, n), xy(a ** k, m * k, n * k + 1), xy(a * k, m + k, n + k)]), `Everything in the brackets is raised to the power ${k}: ${a}${sup(k)} = ${a ** k}, and multiply each index by ${k}.`); },
      () => { const m = R(1, 6), n = R(1, 6); const c = `${pw("y", n)}/${pw("x", m)}`; return txtQ(`Write x${supN(-m)}${pw("y", n)} with positive indices.`, c, uniq(c, [`${pw("x", m)}/${pw("y", n)}`, `−${pw("x", m)}${pw("y", n)}`, `1/(${pw("x", m)}${pw("y", n)})`]), `x${supN(-m)} = 1/${pw("x", m)}, so x${supN(-m)}${pw("y", n)} = ${c}.`); },
      () => { const k = R(2, 9), m = R(1, 5); const c = `${k}/${pw("x", m)}`; return txtQ(`Write ${k}x${supN(-m)} with a positive index.`, c, uniq(c, [`1/(${k}${pw("x", m)})`, `−${k}${pw("x", m)}`, `${k}${pw("x", m)}`]), `Only x has the negative index, so ${k}x${supN(-m)} = ${k} × 1/${pw("x", m)} = ${c}.`); },
      () => { let m, n, p, e; do { m = R(2, 5); n = R(1, 6); p = R(1, 8); e = 2 * m + n - p; } while (e < 2); const c = pw("x", e); return txtQ(`Simplify (x${sup(m)})² × x${sup(n)} ÷ x${sup(p)}.`, c, uniq(c, [pw("x", m + 2 + n - p > 0 ? m + 2 + n - p : e + 3), pw("x", 2 * m + n + p), pw("x", e + 1), pw("x", e - 1 > 0 ? e - 1 : e + 2)]), `(x${sup(m)})² = x${sup(2 * m)}. Then ${2 * m} + ${n} − ${p} = ${e}.`); }
    ] });

  add({ id: "m10a3", unit: "Algebra", code: "VC2M10A03", icon: "➗", title: "Algebraic fractions",
    learn: ["Simplifying algebraic fractions", "Adding and subtracting with a common denominator", "Multiplying and dividing", "Fractions with binomial numerators"],
    html: `<h3>Same rules as number fractions</h3><p>Algebraic fractions follow exactly the same rules as ordinary fractions.</p>
      <h3>Adding and subtracting</h3><p>Find the lowest common denominator first.</p>${eg("x/3 + x/4 = 4x/12 + 3x/12 = 7x/12")}${eg("(x + 1)/2 + (x + 3)/5 = (5x + 5 + 2x + 6)/10 = (7x + 11)/10")}
      <h3>Multiplying</h3><p>Multiply tops, multiply bottoms, then simplify.</p>${eg("2x/3 × 9/4 = 18x/12 = 3x/2")}
      <h3>Dividing</h3><p>Flip the second fraction and multiply.</p>${eg("x/5 ÷ x/2 = x/5 × 2/x = 2/5")}
      <h3>Simplifying</h3><p>Factorise first, then cancel common <b>factors</b> (never single terms).</p>${eg("(4x + 12)/4 = 4(x + 3)/4 = x + 3")}
      <div class="tip">💡 You can't cancel the x in (x + 3)/x, because x is a term there, not a factor of the whole numerator.</div>`,
    gens: [
      () => { let a, b; do { a = R(2, 9); b = R(2, 9); } while (a === b); const c = fx(a + b, a * b); return txtQ(`Simplify x/${a} + x/${b}.`, c, uniq(c, [fx(2, a + b), fx(2, a * b), fx(1, a + b), fx(a * b, a + b)]), `Common denominator ${a * b}: ${b}x/${a * b} + ${a}x/${a * b} = ${a + b}x/${a * b}${c !== `${a + b}x/${a * b}` ? " = " + c : ""}.`); },
      () => { let a, b; do { a = R(2, 8); b = R(a + 1, 9); } while (gcd(a, b) === a); const c = fx(b - a, a * b); return txtQ(`Simplify x/${a} − x/${b}.`, c, uniq(c, [fx(a + b, a * b), fx(1, b - a), fx(b - a, a + b), fx(a - b, a * b)]), `Common denominator ${a * b}: ${b}x/${a * b} − ${a}x/${a * b} = ${b - a}x/${a * b}${c !== `${b - a}x/${a * b}` ? " = " + c : ""}.`); },
      () => { let p, q, r, s; do { p = R(1, 9); q = R(2, 9); r = R(2, 9); s = R(2, 9); } while (r % s === 0); if (fx(p, q) === "x") return txtQ("Simplify 2x/3 × 9/4.", "3x/2", ["11x/7", "8x/27", "18x/7"], "2x × 9 = 18x and 3 × 4 = 12, so 18x/12 = 3x/2."); const c = fx(p * r, q * s); return txtQ(`Simplify ${fx(p, q)} × ${frI(r, s)}.`, c, uniq(c, [fx(p * s, q * r), fx(p + r, q + s), fx(p * r, q + s), fx(p * r + 1, q * s), fx(p * r, s), fx(r, q * s)]), `Multiply the tops and the bottoms, then simplify: ${c}.`); },
      () => { let a, b; do { a = R(2, 9); b = R(2, 9); } while (a === b); const c = frI(b, a); return txtQ(`Simplify x/${a} ÷ x/${b}.`, c, uniq(c, [frI(a, b), `x²/${a * b}`, fx(b, a)]), `Flip and multiply: x/${a} × ${b}/x = ${b}/${a}${c !== `${b}/${a}` ? " = " + c : ""}. The x's cancel.`); },
      () => { if (Math.random() < .5) { const k = R(2, 9), m = nz(-9, 9); const c = lin(1, m); return txtQ(`Simplify (${lin(k, k * m)})/${k}.`, c, uniq(c, [lin(1, k * m), lin(k, m), `x ${m > 0 ? "+" : "−"} ${frI(Math.abs(m), k)}`, lin(1, m + k)]), `Factorise the top: ${k}(${lin(1, m)}). Then cancel the ${k}: ${c}.`); } const p = R(2, 9); const c = lin(1, p); return txtQ(`Simplify (x² + ${p}x)/x.`, c, uniq(c, [`x² + ${p}`, `x + ${p}x`, `${p + 1}x`, lin(1, p - 1)]), `Factorise the top: x(x + ${p}). Cancel x: ${c}.`); },
      () => { let a, b, p, q; do { a = R(2, 5); b = R(2, 5); p = R(1, 6); q = R(1, 6); } while (a === b || gcd(a, b) !== 1 || p === q); const c = `(${lin(a + b, b * p + a * q)})/${a * b}`; return txtQ(`Simplify (${lin(1, p)})/${a} + (${lin(1, q)})/${b}.`, c, uniq(c, [`(${lin(a + b, a * p + b * q)})/${a * b}`, `(${lin(2, p + q)})/${a + b}`, `(${lin(a + b, p + q)})/${a * b}`]), `Common denominator ${a * b}: ${b}(${lin(1, p)}) + ${a}(${lin(1, q)}) = ${lin(b, b * p)} + ${lin(a, a * q)} = ${lin(a + b, b * p + a * q)}. Answer: ${c}.`); }
    ] });

  add({ id: "m10a4", unit: "Algebra", code: "VC2M10A04", icon: "🧩", title: "Binomial products and monic quadratics",
    learn: ["Expanding (x + a)(x + b) and (ax + b)(cx + d)", "Factorising x² + bx + c", "Taking out a common factor first", "Perfect squares and difference of two squares"],
    html: `<h3>Expanding</h3><p>Every term in the first bracket multiplies every term in the second.</p>${eg("(x − 4)(x + 7) = x² + 7x − 4x − 28 = x² + 3x − 28")}${eg("(2x + 1)(3x − 5) = 6x² − 10x + 3x − 5 = 6x² − 7x − 5")}
      <h3>Factorising x² + bx + c</h3><p>Find two numbers that <b>multiply to c</b> and <b>add to b</b>.</p>${eg("x² − 2x − 15: −5 × 3 = −15 and −5 + 3 = −2 → (x − 5)(x + 3)")}
      <h3>Common factor first</h3>${eg("3x² + 9x − 30 = 3(x² + 3x − 10) = 3(x + 5)(x − 2)")}
      <h3>Special products</h3><table class="tbtable"><tr><th>Perfect square</th><td>x² + 2ax + a² = (x + a)²</td></tr><tr><th>Difference of two squares</th><td>a² − b² = (a + b)(a − b)</td></tr></table>${eg("x² − 12x + 36 = (x − 6)² &nbsp;·&nbsp; 9x² − 25 = (3x + 5)(3x − 5)")}
      <div class="tip">💡 Signs: if c is negative, the two numbers have different signs. If c is positive, they share the sign of b.</div>`,
    gens: [
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === -q); const c = quad(1, p + q, p * q); return txtQ(`Expand ${fac(p)}${fac(q)}.`, c, uniq(c, [quad(1, p * q, p + q), quad(1, p + q, -p * q), quad(1, 0, p * q), quad(1, -(p + q), p * q)]), `x² ${q < 0 ? "−" : "+"} ${Math.abs(q)}x ${p < 0 ? "−" : "+"} ${Math.abs(p)}x ${p * q < 0 ? "−" : "+"} ${Math.abs(p * q)} = ${c}.`); },
      () => { let a, b, p, q; do { a = R(1, 3); b = R(1, 3); p = nz(-6, 6); q = nz(-6, 6); } while (a * b === 1 || a * q + b * p === 0 || (a === b && p === q)); const c = quad(a * b, a * q + b * p, p * q); return txtQ(`Expand (${lin(a, p)})(${lin(b, q)}).`, c, uniq(c, [quad(a * b, a * p + b * q, p * q), quad(a * b, a * q + b * p, p + q), quad(a + b, a * q + b * p, p * q), quad(a * b, 0, p * q), quad(a * b, a * q + b * p, -p * q)]), `First: ${a * b}x². Outer + inner: ${N(a * q)}x ${b * p < 0 ? "−" : "+"} ${Math.abs(b * p)}x = ${N(a * q + b * p)}x. Last: ${N(p * q)}. So ${c}.`); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const c = fq(p, q); return txtQ(`Factorise ${quad(1, p + q, p * q)}.`, c, uniq(c, [fq(-p, -q), fq(p, -q), fq(-p, q)]), `${N(p)} × ${N(q)} = ${N(p * q)} and ${N(p)} + ${N(q)} = ${N(p + q)}, so ${c}.`); },
      () => { let k, p, q; do { k = R(2, 5); p = nz(-6, 6); q = nz(-6, 6); } while (p === q || p === -q); const c = `${k}${fq(p, q)}`; return txtQ(`Fully factorise ${quad(k, k * (p + q), k * p * q)}.`, c, uniq(c, [fq(p, q), `${k}${fq(-p, -q)}`, `${k}(${quad(1, p + q, p * q)})`]), `Take out ${k}: ${k}(${quad(1, p + q, p * q)}). Then factorise the quadratic: ${c}.`); },
      () => { let a, n; do { a = R(1, 3); n = R(1, 9); } while (gcd(a, n) !== 1); const c = `(${lin(a, n)})(${lin(a, -n)})`; return txtQ(`Factorise ${a === 1 ? "" : a * a}x² − ${n * n}.`, c, uniq(c, [`(${lin(a, -n)})²`, `(${lin(a, n)})²`, `(${lin(a * a, n)})(${lin(1, -n)})`, `(${lin(a, n * n)})(${lin(a, -1)})`, `(${lin(a, n + 1)})(${lin(a, -n - 1)})`]), `It's a difference of two squares: (${a === 1 ? "" : a}x)² − ${n}² = ${c}.`); },
      () => { const p = nz(-9, 9); const c = `${fac(p)}²`; return txtQ(`Factorise ${quad(1, 2 * p, p * p)}.`, c, uniq(c, [`${fac(-p)}²`, `${fac(p)}${fac(-p)}`, `${fac(2 * p)}${fac(p)}`]), `${N(p)} × ${N(p)} = ${p * p} and ${N(p)} + ${N(p)} = ${N(2 * p)}, so it's a perfect square: ${c}.`); }
    ] });

  add({ id: "m10a5", unit: "Algebra", code: "VC2M10A05", icon: "🔁", title: "Substitution and changing the subject",
    learn: ["Substituting into formulas, including negatives", "Rearranging to change the subject", "Using inverse operations in reverse order", "Rearranging, then substituting"],
    html: `<h3>Substitution</h3><p>Replace each pronumeral with its value, in brackets, then follow the order of operations.</p>${eg("E = ½mv², m = 6, v = 4: E = ½ × 6 × 4² = 48")}${eg("y = x² − 3x, x = −2: y = (−2)² − 3(−2) = 4 + 6 = 10")}
      <h3>Changing the subject</h3><p>Undo what's been done to the new subject using <b>inverse operations</b>, in the reverse order. Whatever you do to one side, do to the other.</p>
      ${eg("y = 3x + 5 → y − 5 = 3x → x = (y − 5)/3")}${eg("A = πr² → r² = A/π → r = √(A/π)")}${eg("v = u + at → v − u = at → a = (v − u)/t")}
      <div class="tip">💡 Put negative numbers in brackets when you substitute: −2² = −4 but (−2)² = 4.</div>`,
    gens: [
      () => { const t = R(0, 3); if (t === 0) { const u = R(0, 20), a = R(2, 10), tt = R(2, 12); return numQ(`Use v = u + at to find v when u = ${u}, a = ${a} and t = ${tt}.`, u + a * tt, `v = ${u} + ${a} × ${tt} = ${u + a * tt}.`, [(u + a) * tt, u * a + tt, u + a + tt]); } if (t === 1) { const m = 2 * R(1, 10), v = R(2, 12); return numQ(`Use E = ½mv² to find E when m = ${m} and v = ${v}.`, m * v * v / 2, `E = ½ × ${m} × ${v}² = ½ × ${m} × ${v * v} = ${m * v * v / 2}.`, [m * v * v, (m * v / 2) ** 2, m * v / 2]); } if (t === 2) { const a = R(2, 12), b = R(2, 12), h = 2 * R(1, 6); return numQ(`Use A = ½(a + b)h to find A when a = ${a}, b = ${b} and h = ${h}.`, (a + b) * h / 2, `A = ½ × (${a} + ${b}) × ${h} = ½ × ${a + b} × ${h} = ${(a + b) * h / 2}.`, [(a + b) * h, a + b * h / 2, (a * b) * h / 2]); } const u = R(0, 10), a = 2 * R(1, 4), tt = R(1, 6); return numQ(`Use s = ut + ½at² to find s when u = ${u}, a = ${a} and t = ${tt}.`, u * tt + a * tt * tt / 2, `s = ${u} × ${tt} + ½ × ${a} × ${tt}² = ${u * tt} + ${a * tt * tt / 2} = ${u * tt + a * tt * tt / 2}.`, [u * tt + a * tt * tt, u * tt + a * tt / 2, (u + a) * tt]); },
      () => { const a = R(2, 9), b = nz(-9, 9), s1 = b > 0 ? "−" : "+", s2 = b > 0 ? "+" : "−", B = Math.abs(b); const c = `x = (y ${s1} ${B})/${a}`; return txtQ(`Make x the subject of y = ${lin(a, b)}.`, c, uniq(c, [`x = (y ${s2} ${B})/${a}`, `x = y/${a} ${s1} ${B}`, `x = ${a}(y ${s1} ${B})`]), `Undo the ${b > 0 ? "+" : "−"} ${B} first: y ${s1} ${B} = ${a}x. Then divide by ${a}: ${c}.`); },
      bank([
        ["Make t the subject of v = u + at.", "t = (v − u)/a", ["t = (v + u)/a", "t = v/a − u", "t = a(v − u)"], "Subtract u, then divide by a."],
        ["Make r the subject of A = πr² (r > 0).", "r = √(A/π)", ["r = A/π²", "r = √A − π", "r = A/(2π)"], "Divide by π, then take the square root."],
        ["Make w the subject of P = 2(l + w).", "w = P/2 − l", ["w = P − 2l", "w = 2P − l", "w = (P − l)/2"], "Divide by 2, then subtract l."],
        ["Make r the subject of C = 2πr.", "r = C/(2π)", ["r = 2πC", "r = C − 2π", "r = 2π/C"], "Divide both sides by 2π."],
        ["Make m the subject of E = mc².", "m = E/c²", ["m = Ec²", "m = E − c²", "m = c²/E"], "Divide both sides by c²."],
        ["Make C the subject of F = 9C/5 + 32.", "C = 5(F − 32)/9", ["C = 9(F − 32)/5", "C = 5F/9 − 32", "C = (F − 32)/9"], "Subtract 32, multiply by 5, then divide by 9."],
        ["Make R the subject of V = IR.", "R = V/I", ["R = VI", "R = I/V", "R = V − I"], "Divide both sides by I."],
        ["Make t the subject of s = d/t.", "t = d/s", ["t = ds", "t = s/d", "t = d − s"], "Multiply both sides by t, then divide by s."]
      ]),
      () => { const k = R(1, 9), cc = R(-9, 9), n = R(1, 6), ans = n * n + k * n + cc; return numQ(`Find y when x = −${n} in y = ${quad(1, -k, cc)}.`, ans, `y = (−${n})² − ${k}(−${n})${cc ? (cc > 0 ? " + " + cc : " − " + -cc) : ""} = ${n * n} + ${k * n}${cc ? (cc > 0 ? " + " + cc : " − " + -cc) : ""} = ${N(ans)}.`, [-(n * n) + k * n + cc, n * n - k * n + cc, -(n * n) - k * n + cc], { allowNeg: true }); },
      () => { const a = R(2, 10), u = R(0, 20), t = R(2, 9), v = u + a * t; return numQ(`A car speeds up from u = ${u} m/s to v = ${v} m/s in t = ${t} s. Rearrange v = u + at to find the acceleration a.`, a, `a = (v − u)/t = (${v} − ${u})/${t} = ${v - u}/${t} = ${a} m/s².`, [(v + u) / t, v / t - u, (v - u) * t, v - u - t]); }
    ] });

  add({ id: "m10a6", unit: "Algebra", code: "VC2M10A06", icon: "💻", title: "Algorithms and data structures",
    learn: ["Reading pseudocode", "Loops: 'for' and 'while'", "Lists (arrays) and indexes", "Tracing an algorithm to find its output"],
    html: `<h3>Pseudocode</h3><p>Pseudocode writes an algorithm as plain-language steps that look like code. ← means 'store the value in'.</p>
      ${code(["total ← 0", "for i from 1 to 4", "    total ← total + i", "print(total)"])}
      <h3>Tracing</h3><p>Track every variable line by line in a <b>trace table</b>.</p>
      <table class="tbtable"><tr><th>i</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>total</th><td>1</td><td>3</td><td>6</td><td>10</td></tr></table><p>Output: <b>10</b>.</p>
      <h3>Loops</h3>${grid([box("<b>for</b><br>repeats a set number of times"), box("<b>while</b><br>repeats as long as a condition is true")], 180)}
      <h3>Lists</h3><p>A <b>list</b> (or array) stores many values in order. Most languages count positions from <b>0</b>.</p>${eg('names ← ["Ava", "Ben", "Chloe"] &nbsp;·&nbsp; names[0] = "Ava", names[2] = "Chloe"')}
      <div class="tip">💡 In Python the same loop is <code>for i in range(1, 5):</code>. The 5 is where it stops, not a value it uses.</div>`,
    gens: [
      () => { const n = R(3, 6), k = R(1, 5), ans = k * n * (n + 1) / 2; return numQ("What does this algorithm print?", ans, `i takes the values 1 to ${n}. total = ${k} × (1 + 2 + … + ${n}) = ${k} × ${n * (n + 1) / 2} = ${ans}.`, [k * n * (n - 1) / 2, k * n, k * (n + 1) * (n + 2) / 2, n * (n + 1) / 2], { fig: code(["total ← 0", `for i from 1 to ${n}`, `    total ← total + ${k} × i`, "print(total)"]) }); },
      () => { const a = R(2, 5), Nn = R(40, 200); let x = a, c = 0; while (x < Nn) { x *= 2; c++; } return numQ("What does this algorithm print?", c, `x goes ${a}${(() => { let s = "", y = a; while (y < Nn) { y *= 2; s += " → " + y; } return s; })()}. It doubled ${c} times before reaching ${Nn} or more.`, [c + 1, c - 1, x], { fig: code([`x ← ${a}`, "count ← 0", `while x < ${Nn}`, "    x ← x × 2", "    count ← count + 1", "print(count)"]) }); },
      () => { const nums = SH(Array.from({ length: 30 }, (_, i) => i + 1)).slice(0, 6), mx = Math.max(...nums); return numQ("What does this algorithm print?", mx, `It keeps the largest value seen so far. The biggest number in the list is ${mx}.`, [Math.min(...nums), nums[0], nums[5], nums.reduce((p, q) => p + q, 0)], { fig: code([`nums ← [${nums.join(", ")}]`, "biggest ← nums[0]", "for each n in nums", "    if n > biggest", "        biggest ← n", "print(biggest)"]) }); },
      () => { const nums = Array.from({ length: 7 }, () => R(1, 40)), ev = nums.filter(n => n % 2 === 0).length; return numQ("What does this algorithm print?", ev, `n mod 2 = 0 means n is even. The even numbers are ${nums.filter(n => n % 2 === 0).join(", ") || "none"}, so count = ${ev}.`, [7 - ev, nums.filter(n => n % 2 === 0).reduce((p, q) => p + q, 0), ev + 1], { fig: code([`nums ← [${nums.join(", ")}]`, "count ← 0", "for each n in nums", "    if n mod 2 = 0", "        count ← count + 1", "print(count)"]) }); },
      () => { const names = SH(NAMES).slice(0, 5), i = R(1, 3); return txtQ(`names ← [${names.map(n => `"${n}"`).join(", ")}]. What is names[${i}]? (The first item is names[0].)`, names[i], [names[i - 1], names[i + 1], names[(i + 3) % 5]], `Counting from 0: names[0] = ${names[0]}, so names[${i}] = ${names[i]}.`); },
      bank([
        ["In most programming languages, what index does the first item in a list have?", "0", ["1", "−1", "It depends on the item"], "Lists are usually zero-indexed: the first item is at index 0."],
        ["What does a loop let an algorithm do?", "Repeat steps without rewriting them", ["Store just a single number", "Stop the program straight away", "Sort a list into order by itself"], "Loops repeat a block of instructions."],
        ["Which is best for storing the test scores of 30 students?", "A list (array)", ["One single variable", "An if statement", "A print command"], "A list stores many values in order under one name."],
        ["What is pseudocode?", "Plain-language steps written like code", ["A program that is already running", "Code that contains a bug", "A secret code that hides data"], "Pseudocode describes an algorithm without the exact syntax of a language."],
        ["When does a 'while' loop stop?", "When its condition becomes false", ["After exactly ten repeats", "When the list is sorted", "Whenever a value is printed"], "A while loop keeps going as long as its condition is true."]
      ])
    ] });
  const lin2 = (a, b, e) => `${term(a, "x")} ${b < 0 ? "−" : "+"} ${term(Math.abs(b), "y")} = ${N(e)}`;
  const FLIP = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };

  add({ id: "m10a7", unit: "Algebra", code: "VC2M10A07 · VC2M10A12", icon: "⚖️", title: "Linear equations and formulas",
    learn: ["Pronumerals on both sides", "Equations with algebraic fractions", "Equations with two fractions", "Writing and solving equations from formulas"],
    html: `<h3>Pronumerals on both sides</h3><p>Collect the x terms on one side and the numbers on the other.</p>${eg("5x − 4 = 2x + 11 → 3x = 15 → x = 5")}
      <h3>One fraction</h3><p>Multiply both sides by the denominator.</p>${eg("(x + 4)/3 = 7 → x + 4 = 21 → x = 17")}
      <h3>Two fractions</h3><p>Multiply every term by the lowest common denominator, or cross-multiply when there's one fraction on each side.</p>${eg("x/2 + x/3 = 10 → (×6) 3x + 2x = 60 → x = 12")}${eg("(x + 1)/4 = (x + 5)/6 → 6(x + 1) = 4(x + 5) → 6x + 6 = 4x + 20 → x = 7")}
      <h3>From a formula</h3><p>A plan costs C = 15 + 0.5m dollars for m minutes. If C = 40, then 15 + 0.5m = 40, so m = 50.</p>
      <div class="tip">💡 Check by substituting your answer back into the original equation.</div>`,
    gens: [
      () => { let a, c, b, x; do { a = R(2, 9); c = R(1, 8); b = nz(-12, 12); x = R(-9, 9); } while (a === c); const d = a * x + b - c * x; return numQ(`Solve ${lin(a, b)} = ${lin(c, d)}.`, x, `${lin(a, b)} = ${lin(c, d)} → ${N(a - c)}x = ${N(d)} − ${sgn(b)} = ${N(d - b)} → x = ${N(x)}.`, [-x, (d + b) / (a - c), (d - b) / (a + c), x + 1], { allowNeg: true }); },
      () => { const a = R(2, 9), b = R(-6, 9), p = nz(-9, 9), x = a * b - p; return numQ(`Solve (${lin(1, p)})/${a} = ${N(b)}.`, x, `Multiply both sides by ${a}: ${lin(1, p)} = ${N(a * b)}. So x = ${N(a * b)} − ${sgn(p)} = ${N(x)}.`, [a * b + p, a * (b - p), b - p, x + a], { allowNeg: true }); },
      () => { let a, b; do { a = R(2, 6); b = R(2, 6); } while (a === b); const L = lcm(a, b), x = R(1, 4) * L, c = x / a + x / b; return numQ(`Solve x/${a} + x/${b} = ${c}.`, x, `Multiply every term by ${L}: ${L / a}x + ${L / b}x = ${c * L}, so ${L / a + L / b}x = ${c * L} and x = ${x}.`, [c * (a + b), c * a * b, x / 2, c]); },
      () => { let a, b; do { a = R(2, 6); b = R(2, 6); } while (a === b); const x = R(-6, 9), k = nz(-4, 5), p = a * k - x, q = b * k - x; return numQ(`Solve (${lin(1, p)})/${a} = (${lin(1, q)})/${b}.`, x, `Cross-multiply: ${b}(${lin(1, p)}) = ${a}(${lin(1, q)}) → ${lin(b, b * p)} = ${lin(a, a * q)} → ${N(b - a)}x = ${N(a * q - b * p)} → x = ${N(x)}.`, [-x, k, x + 2, (a * q + b * p) / (b - a)], { allowNeg: true }); },
      () => { const f = P([10, 15, 20, 25]), r = P([0.25, 0.5, 2]), m = r === 2 ? R(5, 30) : 4 * R(10, 60), C = f + r * m; return numQ(`A phone plan costs C = ${f} + ${N(r)}m dollars for m minutes of calls. How many minutes give a bill of $${N(C)}?`, m, `${f} + ${N(r)}m = ${N(C)} → ${N(r)}m = ${N(C - f)} → m = ${N(C - f)} ÷ ${N(r)} = ${m}.`, [C / r, (C + f) / r, (C - f) * r, m + 10]); },
      () => { const k = R(2, 3), d = R(1, 8), w = R(2, 15), l = k * w + d, Pm = 2 * (l + w); return numQ(`A rectangle's length is ${d} cm more than ${k === 2 ? "twice" : "three times"} its width. Its perimeter is ${Pm} cm. What is the width?`, w, `Let the width be w. Length = ${k}w + ${d}. 2(${k}w + ${d} + w) = ${Pm} → ${2 * (k + 1)}w + ${2 * d} = ${Pm} → w = ${w} cm.`, [l, Pm / 4, (Pm - d) / (2 * (k + 1)), w + 1], { fmt: unit("cm") }); }
    ] });

  add({ id: "m10a8", unit: "Algebra", code: "VC2M10A08", icon: "↔️", title: "Linear inequalities",
    learn: ["Inequality signs <, ≤, >, ≥", "Solving like an equation", "Reversing the sign for negatives", "Showing solutions on a number line"],
    html: `<h3>Signs</h3><table class="tbtable"><tr><th>&lt;</th><td>less than</td><th>≤</th><td>less than or equal to</td></tr><tr><th>&gt;</th><td>greater than</td><th>≥</th><td>greater than or equal to</td></tr></table>
      <h3>Solving</h3><p>Solve just like an equation.</p>${eg("3x + 4 < 19 → 3x < 15 → x < 5")}
      <h3>The one big rule</h3><p>If you <b>multiply or divide by a negative number</b>, reverse the inequality sign.</p>${eg("−2x + 1 ≥ 9 → −2x ≥ 8 → x ≤ −4")}
      <h3>Number lines</h3>${grid([box("<b>Closed dot ●</b><br>the number is included (≤ or ≥)"), box("<b>Open dot ○</b><br>the number is not included (&lt; or &gt;)")], 180)}${figNumLine(2, true, true)}<p style="text-align:center" class="muted">x ≥ 2</p>
      <div class="tip">💡 Check with a test value. For x ≤ −4, try x = −5: −2(−5) + 1 = 11, and 11 ≥ 9 ✓.</div>`,
    gens: [
      () => { const a = R(2, 9), k = R(-6, 9), b = nz(-9, 9), sym = P(["<", "≤", ">", "≥"]), c = a * k + b; const C = `x ${sym} ${N(k)}`; return txtQ(`Solve ${lin(a, b)} ${sym} ${N(c)}.`, C, uniq(C, [`x ${FLIP[sym]} ${N(k)}`, `x ${sym} ${N(c - b)}`, `x ${FLIP[sym]} ${N(c - b)}`, `x ${sym} ${N(k + 1)}`, `x ${sym} ${N(c)}`, `x ${FLIP[sym]} ${N(k + 1)}`]), `${lin(a, b)} ${sym} ${N(c)} → ${a}x ${sym} ${N(c - b)} → x ${sym} ${N(k)}. Dividing by a positive number keeps the sign.`); },
      () => { const a = R(2, 6), k = nz(-6, 6), b = R(-9, 9), sym = P(["<", "≤", ">", "≥"]), c = -a * k + b; const C = `x ${FLIP[sym]} ${N(k)}`; return txtQ(`Solve ${lin(-a, b)} ${sym} ${N(c)}.`, C, uniq(C, [`x ${sym} ${N(k)}`, `x ${FLIP[sym]} ${N(-k)}`, `x ${sym} ${N(-k)}`]), `−${a}x ${sym} ${N(c - b)}. Dividing by −${a} reverses the sign: x ${FLIP[sym]} ${N(k)}.`); },
      () => { const k = R(-4, 4), closed = Math.random() < .5, right = Math.random() < .5; const sym = right ? (closed ? "≥" : ">") : (closed ? "≤" : "<"); const C = `x ${sym} ${N(k)}`; return txtQ("Which inequality does this number line show?", C, ["<", "≤", ">", "≥"].filter(s => s !== sym).map(s => `x ${s} ${N(k)}`), `A ${closed ? "closed dot means " + N(k) + " is included" : "open dot means " + N(k) + " is not included"}, and the arrow points ${right ? "right (bigger numbers)" : "left (smaller numbers)"}: ${C}.`, figNumLine(k, closed, right)); },
      () => { const f = R(3, 6), r = P([2, 2.5, 3]), B = R(20, 60), km = Math.floor((B - f) / r); return numQ(`A taxi charges $${f} plus $${N(r)} per km. You have $${B}. What is the greatest whole number of kilometres you can travel?`, km, `${f} + ${N(r)}k ≤ ${B} → k ≤ ${N(r1((B - f) / r * 10) / 10)}…, so the most whole kilometres is ${km}.`, [km + 1, Math.floor(B / r), Math.ceil((B - f) / r) + (Number.isInteger((B - f) / r) ? 1 : 0), km - 1]); },
      () => { const a = R(-5, 3), b = a + R(3, 8), lc = Math.random() < .5, rc = Math.random() < .5; let n = 0; for (let x = a; x <= b; x++) if ((x > a || (lc && x === a)) && (x < b || (rc && x === b))) n++; return numQ(`How many integers satisfy ${N(a)} ${lc ? "≤" : "<"} x ${rc ? "≤" : "<"} ${N(b)}?`, n, `Count from ${N(lc ? a : a + 1)} to ${N(rc ? b : b - 1)}: that's ${n} integers.`, [b - a, b - a + 1, b - a - 1, n + 2]); },
      bank([
        ["When must you reverse the inequality sign?", "When you multiply or divide by a negative", ["When you add a negative number", "Whenever x is on the right side", "When you subtract from both sides"], "Multiplying or dividing by a negative swaps the order of numbers."],
        ["On a number line, what does an open circle at 3 mean?", "3 itself is not included", ["3 is included in the answer", "The line stops exactly at 3", "x is equal to 3"], "Open circles go with < and >."],
        ["Is x = 4 a solution of 2x − 1 > 7?", "No, because 7 > 7 is false", ["Yes, because 7 > 7 is true", "Yes, because 4 is even", "No, because 2x is always even"], "2(4) − 1 = 7, and 7 is not greater than 7."]
      ])
    ] });

  add({ id: "m10a9", unit: "Algebra", code: "VC2M10A09", icon: "✖️", title: "Simultaneous equations",
    learn: ["What a simultaneous solution means", "Solving graphically", "Substitution", "Elimination and word problems"],
    html: `<h3>What it means</h3><p>Two equations, two unknowns. The solution is the pair (x, y) that makes <b>both</b> true: where the two lines cross.</p>
      <h3>Substitution</h3><p>Use it when one equation already says y = … or x = ….</p>${eg("y = 2x + 1 and y = −x + 7 → 2x + 1 = −x + 7 → 3x = 6 → x = 2, y = 5")}
      <h3>Elimination</h3><p>Add or subtract the equations so one pronumeral disappears. Multiply first if needed.</p>${eg("2x + 3y = 12 and 2x − y = 4 → subtract: 4y = 8 → y = 2 → 2x + 6 = 12 → x = 3")}
      <h3>Special cases</h3>${grid([box("<b>Parallel lines</b><br>same gradient, different intercepts: no solution"), box("<b>Same line</b><br>infinitely many solutions")], 180)}
      <div class="tip">💡 Always check: substitute your (x, y) into both original equations.</div>`,
    gens: [
      () => { let m1, m2, x, y; do { m1 = nz(-3, 3); m2 = nz(-3, 3); x = R(-5, 5); y = R(-5, 5); } while (m1 === m2 || x === 0 || y === 0 || Math.abs(x) === Math.abs(y)); const c1 = y - m1 * x, c2 = y - m2 * x, C = pt(x, y); return txtQ(`Solve y = ${lin(m1, c1)} and y = ${lin(m2, c2)}.`, C, uniq(C, [pt(y, x), pt(-x, y), pt(x, -y), pt(x + 1, y + m1)]), `${lin(m1, c1)} = ${lin(m2, c2)} → ${N(m1 - m2)}x = ${N(c2 - c1)} → x = ${N(x)}. Then y = ${N(y)}.`); },
      () => { let a, b, c, d, x, y; do { a = nz(-5, 5); b = nz(-5, 5); c = nz(-5, 5); d = nz(-5, 5); x = R(-5, 6); y = R(-5, 6); } while (a * d - b * c === 0 || a < 0 || c < 0 || x === 0 || y === 0 || Math.abs(x) === Math.abs(y)); const e = a * x + b * y, f = c * x + d * y, C = pt(x, y); return txtQ(`Solve ${lin2(a, b, e)} and ${lin2(c, d, f)}.`, C, uniq(C, [pt(y, x), pt(-x, -y), pt(x, -y), pt(-x, y), pt(x + 1, y - 1)]), `Eliminate one pronumeral to get x = ${N(x)}, y = ${N(y)}. Check: ${N(a)}(${N(x)}) + ${sgn(b)}(${N(y)}) = ${N(e)} ✓.`); },
      () => { const A = R(12, 20), Cc = R(5, 10), a = R(2, 12), ch = R(2, 12), n = a + ch, T = A * a + Cc * ch; return numQ(`Adult tickets cost $${A} and child tickets cost $${Cc}. A group of ${n} people paid $${T}. How many adults were there?`, a, `a + c = ${n} and ${A}a + ${Cc}c = ${T}. Replace c with ${n} − a: ${A}a + ${Cc}(${n} − a) = ${T} → ${A - Cc}a = ${T - Cc * n} → a = ${a}.`, [ch, n - 1, Math.round(T / (A + Cc)), a + 1]); },
      () => { let m1, m2, x, y, c1, c2; do { m1 = nz(-2, 2); m2 = nz(-2, 2); x = R(-3, 3); y = R(-3, 3); c1 = y - m1 * x; c2 = y - m2 * x; } while (m1 === m2 || Math.abs(c1) > 5 || Math.abs(c2) > 5 || x === 0 || y === 0 || Math.abs(x) === Math.abs(y)); const C = pt(x, y); return txtQ("Where do the two lines on this graph intersect?", C, uniq(C, [pt(y, x), pt(x + 1, y), pt(x, y - 1), pt(0, c1)]), `The lines cross at ${C}. That point is on both lines, so it solves both equations.`, figLines(m1, c1, m2, c2)); },
      bank([
        ["How many solutions do y = 2x + 1 and y = 2x − 3 have?", "None, because the lines are parallel", ["One, at the point (1, 3) only", "Two, one on each of the lines", "Infinitely many solutions in all"], "Same gradient, different intercepts: the lines never meet."],
        ["What does the solution of two simultaneous equations represent on a graph?", "The point where the two lines cross", ["The y-intercept of the first line", "The steeper of the two lines", "The gap between the two lines"], "That point lies on both lines."],
        ["How many solutions do y = 3x + 2 and 2y = 6x + 4 have?", "Infinitely many: they're the same line", ["None, because the lines are parallel", "Exactly one, where the lines cross", "Exactly two, one on each line"], "Divide the second equation by 2 and it becomes y = 3x + 2."],
        ["Which method suits y = 4x − 1 and 3x + y = 13 best?", "Substitution, since y is already alone", ["Elimination by adding 4x", "Graphing on a number line", "Cross-multiplying the two lines"], "Replace y in the second equation with 4x − 1."]
      ])
    ] });

  add({ id: "m10a10", unit: "Algebra", code: "VC2M10A10 · VC2M10A11", icon: "📈", title: "Parallel and perpendicular lines",
    learn: ["Gradients of parallel lines", "Gradients of perpendicular lines", "Finding the equation of a line", "Matching graphs and equations"],
    html: `<h3>Parallel lines</h3><p>Parallel lines have the <b>same gradient</b>.</p>${eg("y = 3x + 1 and y = 3x − 5 are parallel")}
      <h3>Perpendicular lines</h3><p>Perpendicular gradients multiply to −1. Flip the fraction and change the sign.</p>${eg("m = 2/3 → perpendicular gradient = −3/2 &nbsp;·&nbsp; m = −4 → 1/4")}
      <h3>Equation of a line</h3><p>Use y = mx + c. Find m, then substitute a point to find c.</p>${eg("Parallel to y = 2x + 7 through (3, 1): 1 = 2(3) + c → c = −5 → y = 2x − 5")}
      <h3>Through two points</h3>${eg("(1, 5) and (3, 11): m = (11 − 5)/(3 − 1) = 3 → 5 = 3(1) + c → c = 2 → y = 3x + 2")}
      <div class="tip">💡 In y = mx + c, m is the slope (rise ÷ run) and c is where the line crosses the y-axis.</div>`,
    gens: [
      () => { let p, q; do { p = nz(-6, 6); q = R(1, 5); } while (Math.abs(p) === q || gcd(p, q) !== 1); const m = frI(p, q), C = m; return txtQ(`What is the gradient of a line parallel to y = ${q === 1 ? lin(p, R(-6, 6)) : "(" + m + ")x " + P(["+ 1", "− 2", "+ 4"])}?`, C, uniq(C, [frI(-p, q), frI(q, p), frI(-q, p)]), `Parallel lines have the same gradient: ${C}.`); },
      () => { let p, q; do { p = nz(-6, 6); q = R(1, 5); } while (Math.abs(p) === q || gcd(p, q) !== 1); const m = frI(p, q), C = frI(-q, p); return txtQ(`A line has gradient ${m}. What is the gradient of a line perpendicular to it?`, C, uniq(C, [m, frI(-p, q), frI(q, p)]), `Flip the fraction and change the sign: ${m} → ${C}. Check: ${m} × ${C} = −1.`); },
      () => { let m, x1, y1, c; do { m = nz(-4, 4); x1 = R(-4, 4); y1 = R(-6, 6); c = R(-6, 6); } while (c === y1 - m * x1 || x1 === 0); const k = y1 - m * x1, C = `y = ${lin(m, k)}`; return txtQ(`Find the equation of the line parallel to y = ${lin(m, c)} that passes through ${pt(x1, y1)}.`, C, uniq(C, [`y = ${lin(m, y1 + m * x1)}`, `y = ${lin(m, y1)}`, `y = ${lin(-m, k)}`, `y = ${lin(m, c)}`]), `Same gradient ${N(m)}. ${N(y1)} = ${N(m)}(${N(x1)}) + c → c = ${N(k)}. So ${C}.`); },
      () => { let p, q; do { p = nz(-5, 5); q = R(1, 4); } while (Math.abs(p) === q || gcd(p, q) !== 1); const t = R(0, 2), m1 = frI(p, q), m2 = t === 0 ? m1 : t === 1 ? frI(-q, p) : frI(q, p), OPT = ["parallel to each other", "perpendicular to each other", "neither parallel nor perpendicular", "exactly the same line"], ans = OPT[t]; return txtQ(`Lines A and B have gradients ${m1} and ${m2}. They are…`, ans, OPT.filter(x => x !== ans), t === 0 ? "Same gradient means parallel. (We can't say they're the same line without the intercepts.)" : t === 1 ? `${m1} × ${m2} = −1, so they're perpendicular.` : `The gradients aren't equal and they don't multiply to −1 (${m1} × ${m2} = ${frI(p * q, q * p) === "1" ? "1" : frI(p * q, q * p)}).`); },
      () => { let m, c, x1, x2; do { m = nz(-4, 4); c = R(-6, 6); x1 = R(-4, 4); x2 = R(-4, 4); } while (x1 === x2 || c === 0); const y1 = m * x1 + c, y2 = m * x2 + c, C = `y = ${lin(m, c)}`; return txtQ(`Find the equation of the line through ${pt(x1, y1)} and ${pt(x2, y2)}.`, C, uniq(C, [`y = ${lin(-m, c)}`, `y = ${lin(m, -c)}`, `y = ${lin(m, y1)}`, `y = ${lin(m, c + 1)}`]), `m = (${N(y2)} − ${sgn(y1)})/(${N(x2)} − ${sgn(x1)}) = ${N(m)}. Then ${N(y1)} = ${N(m)}(${N(x1)}) + c → c = ${N(c)}.`); },
      () => { let m, c; do { m = nz(-3, 3); c = R(-4, 4); } while (c === m || c === 0); const C = `y = ${lin(m, c)}`; return txtQ("Which equation matches this graph?", C, uniq(C, [`y = ${lin(-m, c)}`, `y = ${lin(m, -c)}`, `y = ${lin(c, m)}`, `y = ${lin(m, c + 2)}`]), `The line crosses the y-axis at ${N(c)} and has a gradient of ${N(m)} (rise ÷ run): ${C}.`, figLine(m, c)); }
    ] });

  add({ id: "m10a11", unit: "Algebra", code: "VC2M10A13", icon: "🎯", title: "Solving quadratic equations",
    learn: ["Equations like x² = 49", "The null factor law", "Solving by factorising", "Quadratic word problems"],
    html: `<h3>Square roots</h3><p>x² = 49 has <b>two</b> solutions, because 7² = 49 and (−7)² = 49.</p>${eg("x² = 49 → x = 7 or x = −7 &nbsp;(x = ±7)")}
      <h3>Null factor law</h3><p>If a × b = 0, then a = 0 or b = 0.</p>${eg("(x − 3)(x + 5) = 0 → x − 3 = 0 or x + 5 = 0 → x = 3 or x = −5")}
      <h3>Factorise first</h3><p>Make one side 0, factorise, then use the null factor law.</p>${eg("x² + 2x − 15 = 0 → (x + 5)(x − 3) = 0 → x = −5 or x = 3")}${eg("x² − 6x = 0 → x(x − 6) = 0 → x = 0 or x = 6")}
      <h3>Word problems</h3><p>A rectangle is 3 cm longer than it is wide, with area 40 cm²: x(x + 3) = 40 → x² + 3x − 40 = 0 → (x + 8)(x − 5) = 0. A length can't be negative, so x = 5.</p>
      <div class="tip">💡 Don't divide both sides of x² = 6x by x. You'd lose the solution x = 0.</div>`,
    gens: [
      () => { const n = R(2, 12); const C = roots(-n, n); return txtQ(`Solve x² = ${n * n}.`, C, uniq(C, [roots(-n * n, n * n), roots(0, n), `x = ${n}`, roots(-n * n / 2, n * n / 2)]), `Both ${n}² and (−${n})² equal ${n * n}, so ${C}.`); },
      () => { let p, q; do { p = nz(-9, 9); q = nz(-9, 9); } while (p === q || p === -q); const C = roots(p, -q); return txtQ(`Solve ${fac(-p)}${fac(q)} = 0.`, C, uniq(C, [roots(-p, q), roots(p, q), roots(-p, -q)]), `${fac(-p).slice(1, -1)} = 0 or ${fac(q).slice(1, -1)} = 0, so ${C}.`); },
      () => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a === b || a === -b); const C = roots(a, b); return txtQ(`Solve ${quad(1, -(a + b), a * b)} = 0.`, C, uniq(C, [roots(-a, -b), roots(a, -b), roots(-a, b)]), `Factorise: ${fq(-a, -b)} = 0, so ${C}.`); },
      () => { const k = nz(-9, 9); const C = roots(0, k); return txtQ(`Solve x² ${k > 0 ? "−" : "+"} ${Math.abs(k)}x = 0.`, C, uniq(C, [`x = ${N(k)}`, roots(0, -k), roots(-k, k)]), `Take out x: x(${lin(1, -k)}) = 0, so x = 0 or x = ${N(k)}.`); },
      () => { const w = R(2, 12), d = R(1, 6), A = w * (w + d); return numQ(`A rectangle is ${d} cm longer than it is wide, and its area is ${A} cm². What is its width?`, w, `x(x + ${d}) = ${A} → ${quad(1, d, -A)} = 0 → ${fq(w + d, -w)} = 0. Widths can't be negative, so x = ${w} cm.`, [w + d, Math.round(Math.sqrt(A)), A / d, w + 1], { fmt: unit("cm") }); },
      () => { const a = R(2, 5), n = R(2, 6); const C = roots(-n, n); return txtQ(`Solve ${a}x² = ${a * n * n}.`, C, uniq(C, [`x = ${n}`, roots(-n * n, n * n), `x = ${N(a * n * n / 2)}`]), `Divide by ${a}: x² = ${n * n}, so ${C}.`); }
    ] });

  add({ id: "m10a12", unit: "Algebra", code: "VC2M10A14 · VC2M10A15", icon: "📊", title: "Exponential growth, decay and compound interest",
    learn: ["Solving simple exponential equations", "Growth and decay multipliers", "Compound interest A = P(1 + r)ⁿ", "Inverse proportion"],
    html: `<h3>Exponential equations</h3><p>Write both sides with the same base, then set the indices equal.</p>${eg("2ˣ = 32 = 2⁵ → x = 5 &nbsp;·&nbsp; 3^(x + 1) = 81 = 3⁴ → x + 1 = 4 → x = 3")}
      <h3>Growth and decay</h3><p>Repeated percentage change multiplies by the same amount every time period.</p>${grid([box("<b>Growth by r%</b><br>× (1 + r/100) each time"), box("<b>Decay by r%</b><br>× (1 − r/100) each time")], 180)}
      <h3>Compound interest</h3>${eg("A = P(1 + r)ⁿ")}<p>P = principal, r = rate per period as a decimal, n = number of periods.</p>${eg("$5000 at 4% p.a. for 3 years: 5000 × 1.04³ = $5624.32")}
      <h3>Inverse proportion</h3><p>When one quantity doubles, the other halves: y = k/x. 6 workers take 10 days, so 4 workers take 6 × 10 ÷ 4 = 15 days.</p>
      <div class="tip">💡 Compound interest earns interest on earlier interest, so it beats simple interest over time.</div>`,
    gens: [
      () => { const b = P([2, 3, 5, 10]), x = b === 2 ? R(2, 8) : R(2, 4); return numQ(`Solve ${b}ˣ = ${b ** x}.`, x, `${b ** x} = ${b}${sup(x)}, so x = ${x}.`, [b ** x / b, x + 1, x - 1, b * x]); },
      () => { const b = P([2, 3, 5]), n = b === 2 ? R(3, 8) : R(2, 4), k = nz(-3, 4); return numQ(`Solve ${b}^(x ${k > 0 ? "+" : "−"} ${Math.abs(k)}) = ${b ** n}.`, n - k, `${b ** n} = ${b}${sup(n)}, so x ${k > 0 ? "+" : "−"} ${Math.abs(k)} = ${n} and x = ${N(n - k)}.`, [n + k, n, k - n], { allowNeg: true }); },
      () => { const Pp = 500 * R(2, 20), r = R(2, 8), n = R(2, 6), A = Pp * (1 + r / 100) ** n; return numQ(`$${comma(Pp)} is invested at ${r}% p.a. compound interest for ${n} years. What is it worth at the end?`, r2(A), `A = ${Pp} × ${N(1 + r / 100)}${sup(n)} = ${money(A)}.`, [Pp * (1 + r * n / 100), Pp * (1 + r / 100) * n, Pp * r * n / 100], { fmt: money, allowDec: true, step: Math.max(1, Math.round(A / 40)) }); },
      () => { const V = 1000 * R(15, 45), r = P([10, 12, 15, 20, 25]), n = R(2, 5), A = V * (1 - r / 100) ** n; return numQ(`A car bought for $${comma(V)} loses ${r}% of its value each year. What is it worth after ${n} years?`, r2(A), `Multiply by ${N(1 - r / 100)} each year: ${V} × ${N(1 - r / 100)}${sup(n)} = ${money(A)}.`, [V * (1 - r * n / 100), V * (r / 100) ** n * 1000, V * (1 + r / 100) ** n], { fmt: money, allowDec: true, step: Math.max(1, Math.round(A / 30)) }); },
      () => { let w1, d1, w2, T; do { w1 = R(2, 8); d1 = R(2, 12); T = w1 * d1; w2 = R(2, 12); } while (w2 === w1 || T % w2 !== 0); const d2 = T / w2; return numQ(`${w1} painters take ${d1} days to paint a building. At the same rate, how many days would ${w2} painters take?`, d2, `Total work = ${w1} × ${d1} = ${T} painter-days. ${T} ÷ ${w2} = ${d2} days. More painters means fewer days (inverse proportion).`, [d1 * w2 / w1, d1, T, d2 + 2], { allowDec: true, fmt: x => N(Math.round(x * 10) / 10) }); },
      bank([
        ["Which rule shows exponential growth?", "y = 5 × 1.2ˣ", ["y = 5 × 0.8ˣ", "y = 5x + 1.2", "y = 1.2x²"], "A multiplier greater than 1, raised to the power x, means exponential growth."],
        ["A population grows by 5% each year. What is the yearly multiplier?", "1.05", ["0.05", "1.5", "0.95"], "100% + 5% = 105% = 1.05."],
        ["A value falls by 12% each year. What is the yearly multiplier?", "0.88", ["0.12", "1.12", "−0.12"], "100% − 12% = 88% = 0.88."],
        ["Why does compound interest beat simple interest over time?", "You earn interest on earlier interest", ["The interest rate rises each year", "Simple interest is paid less often", "Banks add a bonus every year"], "With compound interest the balance being multiplied keeps growing."]
      ])
    ] });
  /* ---------- Year 10 figures ---------- */
  function figSphere(r) { return svg(200, 170, `<circle cx="100" cy="85" r="65" ${SHAPE}/><ellipse cx="100" cy="85" rx="65" ry="16" fill="none" stroke="#14532D" stroke-dasharray="4 3"/><line x1="100" y1="85" x2="165" y2="85" stroke="#14532D" stroke-width="1.5"/><circle cx="100" cy="85" r="3" fill="#14532D"/>` + T(132, 79, `${r} cm`, 'text-anchor="middle"'), "Sphere"); }
  function figCone(r, h) { return svg(220, 190, `<path d="M110 20 L45 150 A65 16 0 0 0 175 150 Z" ${SHAPE}/><ellipse cx="110" cy="150" rx="65" ry="16" fill="none" stroke="#14532D" stroke-width="2"/><line x1="110" y1="20" x2="110" y2="150" stroke="#14532D" stroke-dasharray="4 3"/><line x1="110" y1="150" x2="175" y2="150" stroke="#14532D" stroke-dasharray="4 3"/>` + T(116, 92, `${h} cm`) + T(142, 145, `${r} cm`, 'text-anchor="middle" font-size="12"'), "Cone"); }
  function figPyr(b, h) { return svg(240, 180, `<polygon points="40,140 160,140 200,110 80,110" fill="#BBF7D0" stroke="#14532D" stroke-width="2"/><polygon points="40,140 160,140 120,20" ${SHAPE}/><polygon points="160,140 200,110 120,20" fill="#86EFAC" stroke="#14532D" stroke-width="2"/><line x1="120" y1="20" x2="120" y2="125" stroke="#14532D" stroke-dasharray="4 3"/>` + T(100, 160, `${b} cm`, 'text-anchor="middle"') + T(126, 90, `${h} cm`), "Square-based pyramid"); }
  function figCapsule(r, h) { return svg(280, 150, `<path d="M70 35 H210 A40 40 0 0 1 210 115 H70 A40 40 0 0 1 70 35 Z" ${SHAPE}/><line x1="70" y1="35" x2="70" y2="115" stroke="#14532D" stroke-dasharray="4 3"/><line x1="210" y1="35" x2="210" y2="115" stroke="#14532D" stroke-dasharray="4 3"/><line x1="210" y1="75" x2="250" y2="75" stroke="#14532D"/>` + T(140, 135, `${h} cm`, 'text-anchor="middle"') + T(230, 68, `${r} cm`, 'text-anchor="middle" font-size="12"'), "Cylinder with a hemisphere on each end"); }
  const NODES = { A: [40, 45], B: [160, 25], C: [280, 60], D: [70, 160], E: [225, 165] };
  const EDGES = [["A", "B"], ["B", "C"], ["A", "D"], ["B", "D"], ["B", "E"], ["C", "E"], ["D", "E"]];
  function figNet(edges, weights) {
    let g = ""; edges.forEach(([u, v], i) => { const [x1, y1] = NODES[u], [x2, y2] = NODES[v]; g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#10301C" stroke-width="2"/>`; if (weights) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; g += `<circle cx="${mx}" cy="${my}" r="11" fill="#fff" stroke="#CA8A04" stroke-width="1.5"/>` + T(mx, my + 4, String(weights[i]), 'text-anchor="middle" font-size="12" font-weight="700"'); } });
    const used = new Set(edges.flat()); Object.entries(NODES).forEach(([k, [x, y]]) => { if (!used.has(k)) return; g += `<circle cx="${x}" cy="${y}" r="13" fill="#16A34A"/>` + T(x, y + 5, k, 'text-anchor="middle" fill="#fff" font-weight="700"'); });
    return svg(320, 190, g, "Network diagram");
  }
  const connected = edges => { const adj = {}; edges.forEach(([u, v]) => { (adj[u] = adj[u] || []).push(v); (adj[v] = adj[v] || []).push(u); }); const vs = Object.keys(adj); if (vs.length < 5) return false; const seen = new Set([vs[0]]), st = [vs[0]]; while (st.length) { const x = st.pop(); for (const y of adj[x]) if (!seen.has(y)) { seen.add(y); st.push(y); } } return seen.size === vs.length; };
  function randNet(min) { let e; do { e = SH(EDGES).slice(0, R(min || 5, 7)); } while (!connected(e)); return EDGES.filter(x => e.includes(x)); }
  const degOf = (edges, v) => edges.filter(e => e.includes(v)).length;
  function pathLens(edges, w, s, t) { const out = []; const go = (v, seen, d) => { if (v === t) { out.push(d); return; } edges.forEach(([a, b], i) => { const nx = a === v ? b : b === v ? a : null; if (nx && !seen.has(nx)) { seen.add(nx); go(nx, seen, d + w[i]); seen.delete(nx); } }); }; go(s, new Set([s]), 0); return out; }
  const quart = arr => { const a = arr.slice().sort((x, y) => x - y), n = a.length, med = v => v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2; const h = Math.floor(n / 2); return { min: a[0], max: a[n - 1], med: med(a), q1: med(a.slice(0, h)), q3: med(a.slice(n - h)) }; };
  function figBox(s, lo, hi) {
    const W = 280, x0 = 20, sc = (W - 40) / (hi - lo), X = v => x0 + (v - lo) * sc; let g = `<line x1="${x0}" y1="95" x2="${W - 20}" y2="95" stroke="#10301C" stroke-width="1.5"/>`;
    for (let v = lo; v <= hi; v += 10) g += `<line x1="${X(v)}" y1="91" x2="${X(v)}" y2="99" stroke="#10301C"/>` + T(X(v), 113, String(v), 'text-anchor="middle" font-size="11"');
    for (let v = lo + 5; v < hi; v += 10) g += `<line x1="${X(v)}" y1="93" x2="${X(v)}" y2="97" stroke="#10301C"/>`;
    g += `<line x1="${X(s.min)}" y1="50" x2="${X(s.q1)}" y2="50" stroke="#14532D" stroke-width="2"/><line x1="${X(s.q3)}" y1="50" x2="${X(s.max)}" y2="50" stroke="#14532D" stroke-width="2"/>`;
    g += `<line x1="${X(s.min)}" y1="40" x2="${X(s.min)}" y2="60" stroke="#14532D" stroke-width="2"/><line x1="${X(s.max)}" y1="40" x2="${X(s.max)}" y2="60" stroke="#14532D" stroke-width="2"/>`;
    g += `<rect x="${X(s.q1)}" y="30" width="${X(s.q3) - X(s.q1)}" height="40" ${SHAPE}/><line x1="${X(s.med)}" y1="30" x2="${X(s.med)}" y2="70" stroke="#14532D" stroke-width="3"/>`;
    return svg(W, 122, g, "Box plot");
  }
  function figScatter(type) {
    const s = 18, o = 30, H = 210; let g = `<line x1="${o}" y1="${H - o}" x2="${o + 10 * s + 6}" y2="${H - o}" stroke="#10301C" stroke-width="1.5"/><line x1="${o}" y1="${H - o}" x2="${o}" y2="${H - o - 9.5 * s}" stroke="#10301C" stroke-width="1.5"/>`;
    for (let i = 0; i < 14; i++) { const x = 0.6 + Math.random() * 9; let y = type === "pos" ? 1 + 0.8 * x + (Math.random() - .5) * 1.4 : type === "neg" ? 9 - 0.8 * x + (Math.random() - .5) * 1.4 : type === "wneg" ? 8 - 0.5 * x + (Math.random() - .5) * 4 : 1 + Math.random() * 8; y = Math.max(0.3, Math.min(9, y)); g += `<circle cx="${o + x * s}" cy="${H - o - y * s}" r="4.5" fill="#16A34A"/>`; }
    g += T(o + 5 * s, H - 8, "x", 'text-anchor="middle" font-style="italic"') + T(12, H - o - 5 * s, "y", 'font-style="italic"');
    return svg(230, H, g, "Scatterplot");
  }
  const bear = d => String(((Math.round(d) % 360) + 360) % 360).padStart(3, "0") + "°T";
  const tA = () => P([R(15, 40), R(50, 75)]);

  /* ===================== MEASUREMENT ===================== */
  add({ id: "m10m1", unit: "Measurement", code: "VC2M10M01", icon: "🌐", title: "Surface area and volume of composite solids",
    learn: ["Volume of pyramids and cones", "Volume and surface area of spheres", "Slant height and the curved surface of a cone", "Composite solids"],
    html: `<h3>Pointy solids are one third</h3><p>A pyramid or cone holds exactly ⅓ of the prism or cylinder with the same base and height.</p>
      <table class="tbtable"><tr><th>Pyramid</th><td>V = ⅓ × base area × h</td></tr><tr><th>Cone</th><td>V = ⅓πr²h</td></tr><tr><th>Sphere</th><td>V = ⁴⁄₃πr³ &nbsp;·&nbsp; SA = 4πr²</td></tr><tr><th>Cone surface</th><td>curved SA = πrs, where s is the slant height</td></tr></table>
      ${figCone(6, 8)}
      <h3>Slant height</h3><p>The height, radius and slant height form a right-angled triangle, so s² = r² + h².</p>${eg("r = 6, h = 8 → s = 10 → curved SA = π × 6 × 10 ≈ 188.5 cm²")}
      <h3>Composite solids</h3><p>Split the solid into familiar parts, find each one and add them. For surface area, count only the faces on the outside.</p>${eg("Cylinder (r = 3, h = 10) with a hemisphere on each end: π × 3² × 10 + ⁴⁄₃π × 3³ ≈ 395.8 cm³")}
      <div class="tip">💡 Two hemispheres make one whole sphere.</div>`,
    gens: [
      () => { const r = R(1, 10), V = 4 / 3 * Math.PI * r ** 3; return numQ(`Find the volume of a sphere with radius ${r} cm (to 1 decimal place).`, r1(V), `V = ⁴⁄₃ × π × ${r}³ ≈ ${f1(V)} cm³.`, [r1(4 * Math.PI * r * r), r1(4 / 3 * Math.PI * r * r), r1(Math.PI * r ** 3)], { fmt: x => f1(x) + " cm³", allowDec: true, step: Math.max(1, r1(V / 6)), fig: figSphere(r) }); },
      () => { const r = R(1, 12), S = 4 * Math.PI * r * r; return numQ(`Find the surface area of a sphere with radius ${r} cm (to 1 decimal place).`, r1(S), `SA = 4 × π × ${r}² ≈ ${f1(S)} cm².`, [r1(Math.PI * r * r), r1(4 / 3 * Math.PI * r ** 3), r1(2 * Math.PI * r * r)], { fmt: x => f1(x) + " cm²", allowDec: true, step: Math.max(1, r1(S / 6)) }); },
      () => { const r = R(2, 8), h = R(3, 15), V = Math.PI * r * r * h / 3; return numQ("Find the volume of this cone (to 1 decimal place).", r1(V), `V = ⅓ × π × ${r}² × ${h} ≈ ${f1(V)} cm³.`, [r1(Math.PI * r * r * h), r1(Math.PI * r * h / 3), r1(Math.PI * r * r * h / 2)], { fmt: x => f1(x) + " cm³", allowDec: true, step: Math.max(1, r1(V / 6)), fig: figCone(r, h) }); },
      () => { let b, h; do { b = R(3, 12); h = R(3, 15); } while ((b * b * h) % 3); const V = b * b * h / 3; return numQ("Find the volume of this square-based pyramid.", V, `V = ⅓ × ${b}² × ${h} = ⅓ × ${b * b} × ${h} = ${V} cm³.`, [b * b * h, b * b * h / 2, b * h / 3 * 2], { fmt: unit("cm³"), fig: figPyr(b, h) }); },
      () => { const r = R(2, 6), h = R(5, 15), V = Math.PI * r * r * h + 4 / 3 * Math.PI * r ** 3; return numQ("This solid is a cylinder with a hemisphere on each end. Find its volume (to 1 decimal place).", r1(V), `Cylinder: π × ${r}² × ${h} ≈ ${f1(Math.PI * r * r * h)}. Two hemispheres = one sphere: ⁴⁄₃π × ${r}³ ≈ ${f1(4 / 3 * Math.PI * r ** 3)}. Total ≈ ${f1(V)} cm³.`, [r1(Math.PI * r * r * h), r1(Math.PI * r * r * h + 2 / 3 * Math.PI * r ** 3), r1(Math.PI * r * r * (h + 2 * r))], { fmt: x => f1(x) + " cm³", allowDec: true, step: Math.max(1, r1(V / 8)), fig: figCapsule(r, h) }); },
      () => { const [r, h, s] = P([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [9, 12, 15]]), A = Math.PI * r * s; return numQ(`A cone has radius ${r} cm and height ${h} cm. Find its curved surface area (to 1 decimal place).`, r1(A), `Slant height s = √(${r}² + ${h}²) = ${s}. Curved SA = π × ${r} × ${s} ≈ ${f1(A)} cm².`, [r1(Math.PI * r * h), r1(Math.PI * r * (s + r)), r1(2 * Math.PI * r * s)], { fmt: x => f1(x) + " cm²", allowDec: true, step: Math.max(1, r1(A / 6)) }); }
    ] });

  add({ id: "m10m2", unit: "Measurement", code: "VC2M10M02", icon: "📏", title: "Logarithmic scales",
    learn: ["What a logarithm is", "Reading a logarithmic scale", "Earthquakes, sound and pH", "Comparing quantities on a log scale"],
    html: `<h3>What is a logarithm?</h3><p>log₁₀ asks: 'what power of 10 gives this number?'</p>${eg("log₁₀ 1000 = 3 because 10³ = 1000 &nbsp;·&nbsp; log₁₀ 0.01 = −2")}
      <h3>Logarithmic scales</h3><p>Each step on a log scale <b>multiplies</b> by the same amount (usually 10) instead of adding. That lets tiny and huge values fit on one axis.</p>
      <table class="tbtable"><tr><th>Scale</th><th>Each step of 1 means…</th></tr><tr><td>Earthquake magnitude</td><td>10 × the ground shaking (about 32 × the energy)</td></tr><tr><td>Sound: decibels</td><td>+10 dB = 10 × the intensity</td></tr><tr><td>pH</td><td>1 lower = 10 × more acidic</td></tr></table>
      ${eg("Magnitude 7 vs magnitude 5: 2 steps → 10² = 100 times the shaking")}
      <div class="tip">💡 On a log axis, 1, 10, 100, 1000 are equally spaced, so halfway between 10 and 1000 is 100, not 505.</div>`,
    gens: [
      () => { const d = R(1, 3), a = R(3, 6); const C = `${comma(10 ** d)} times`; return txtQ(`About how many times more ground shaking does a magnitude ${a + d} earthquake cause than a magnitude ${a}?`, C, uniq(C, [`${d} times`, `${d * 10 + 10} times`, `${comma(10 ** (d + 1))} times`, `${d + 1} times`]), `${d} step${d > 1 ? "s" : ""} on the scale → 10${sup(d)} = ${comma(10 ** d)} times the shaking.`); },
      () => { const n = R(1, 4), a = 10 * R(3, 6); const C = `${comma(10 ** n)} times`; return txtQ(`A sound is ${a + 10 * n} dB and another is ${a} dB. How many times more intense is the louder sound?`, C, uniq(C, [`${10 * n} times`, `${n} times`, `${comma(10 ** (n + 1))} times`, `${2 * n} times`]), `Every 10 dB multiplies intensity by 10. ${10 * n} dB more → 10${sup(n)} = ${comma(10 ** n)} times.`); },
      () => { const a = R(2, 5), d = R(1, 3); const C = `${comma(10 ** d)} times`; return txtQ(`Solution A has pH ${a} and solution B has pH ${a + d}. How many times more acidic is A?`, C, uniq(C, [`${d} times`, `${a + d} times`, `${comma(10 ** (d + 1))} times`, `${d * 2} times`]), `Each 1 lower on the pH scale is 10 times more acidic. ${d} lower → 10${sup(d)} = ${comma(10 ** d)} times.`); },
      () => { const k = R(-3, 6), v = 10 ** k, s = k >= 0 ? comma(v) : v.toFixed(-k); return numQ(`What is log₁₀ ${s}?`, k, `10${supN(k)} = ${s}, so log₁₀ ${s} = ${N(k)}.`, [-k, k + 1, k - 1, String(Math.abs(k)).length], { allowNeg: true }); },
      bank([
        ["On a log scale marked 1, 10, 100, 1000 at equal spacing, what value is halfway between 10 and 1000?", "100", ["505", "500", "990"], "Each equal step multiplies by 10: 10 → 100 → 1000."],
        ["Why do scientists use logarithmic scales?", "To fit tiny and huge values on one scale", ["To make every value the same size", "Because log scales are always more exact", "To avoid using any negative numbers"], "Earthquakes, sounds and acidity vary over huge ranges."],
        ["About how many times more energy does a magnitude 7 earthquake release than a magnitude 6?", "About 32 times", ["Exactly 7 times", "About 1.2 times", "About 1000 times"], "Each magnitude step releases about 10^1.5 ≈ 32 times the energy."],
        ["What is log₁₀ 1?", "0", ["1", "10", "−1"], "10⁰ = 1."]
      ])
    ] });

  add({ id: "m10m3", unit: "Measurement", code: "VC2M10M03", icon: "🏔️", title: "Trigonometry: elevation, depression and bearings",
    learn: ["Angles of elevation and depression", "Choosing SOH, CAH or TOA", "Finding unknown angles", "True bearings"],
    html: `<h3>Recap: SOH CAH TOA</h3><table class="tbtable"><tr><th>sin θ</th><td>opposite ÷ hypotenuse</td></tr><tr><th>cos θ</th><td>adjacent ÷ hypotenuse</td></tr><tr><th>tan θ</th><td>opposite ÷ adjacent</td></tr></table>
      <h3>Elevation and depression</h3>${grid([box("<b>Angle of elevation</b><br>measured <b>up</b> from the horizontal"), box("<b>Angle of depression</b><br>measured <b>down</b> from the horizontal")], 180)}${eg("You stand 40 m from a tower and look up at 35°: height = 40 × tan 35° ≈ 28.0 m")}
      <h3>Finding an angle</h3><p>Use inverse trig (sin⁻¹, cos⁻¹, tan⁻¹).</p>${eg("A 6 m ladder with its foot 2 m from the wall: cos θ = 2/6 → θ = cos⁻¹(1/3) ≈ 71°")}
      <h3>True bearings</h3><p>Measured <b>clockwise from north</b>, written with 3 digits: N = 000°T, E = 090°T, S = 180°T, W = 270°T.</p>${eg("Walk 3 km east and 4 km north: θ = tan⁻¹(3/4) ≈ 37°, so the bearing is 037°T")}
      <div class="tip">💡 The angle of depression from A to B equals the angle of elevation from B to A (alternate angles).</div>`,
    gens: [
      () => { const d = 5 * R(2, 16), t = tA(), h = d * tanD(t); return numQ(`You stand ${d} m from the base of a building. The angle of elevation to the top is ${t}°. How tall is the building (to 1 decimal place)?`, r1(h), `tan ${t}° = h/${d}, so h = ${d} × tan ${t}° ≈ ${f1(h)} m.`, [r1(d * sinD(t)), r1(d * cosD(t)), r1(d / tanD(t))], { fmt: x => f1(x) + " m", allowDec: true, step: Math.max(0.5, r1(h / 5)) }); },
      () => { const h = 10 * R(2, 12), t = tA(), d = h / tanD(t); return numQ(`From the top of a ${h} m cliff, the angle of depression to a boat is ${t}°. How far is the boat from the base of the cliff (to 1 decimal place)?`, r1(d), `The angle of elevation from the boat is also ${t}°. tan ${t}° = ${h}/d, so d = ${h} ÷ tan ${t}° ≈ ${f1(d)} m.`, [r1(h * tanD(t)), r1(h / sinD(t)), r1(h * cosD(t))], { fmt: x => f1(x) + " m", allowDec: true, step: Math.max(0.5, r1(d / 5)) }); },
      () => { let L, d, th; do { L = R(4, 10); d = R(1, L - 1); th = Math.acos(d / L) / D2R; } while (d / L < 0.2 || d / L > 0.8 || Math.abs(th - 45) < 3); const C = deg(th); return txtQ(`A ${L} m ladder leans against a wall with its foot ${d} m from the wall. What angle does it make with the ground?`, C, uniq(C, [deg(90 - th), deg(Math.atan(d / L) / D2R), deg(th + 6), deg(th - 8), deg(90 - th + 5)]), `The ground is adjacent to the angle and the ladder is the hypotenuse: cos θ = ${d}/${L}, θ = cos⁻¹(${frI(d, L)}) ≈ ${C}.`); },
      () => { const [a, b] = P([[3, 4], [4, 3], [5, 12], [12, 5], [8, 15], [15, 8], [7, 24], [6, 8]]), k = R(1, 3), th = Math.atan(a / b) / D2R; const C = bear(th); return txtQ(`A hiker walks ${a * k} km east, then ${b * k} km north. What is her bearing from the start point?`, C, uniq(C, [bear(90 - th), bear(360 - th), bear(180 - th)]), `tan θ = ${a * k}/${b * k}, so θ ≈ ${Math.round(th)}° east of north. As a true bearing: ${C}.`); },
      () => { const d = R(5, 30), t = R(15, 75), e = d * sinD(t); return numQ(`A ship sails ${d} km on a bearing of ${bear(t)}. How far east of its start is it (to 1 decimal place)?`, r1(e), `The bearing is ${t}° from north, so east = ${d} × sin ${t}° ≈ ${f1(e)} km.`, [r1(d * cosD(t)), r1(d * tanD(t)), r1(d / sinD(t))], { fmt: x => f1(x) + " km", allowDec: true, step: Math.max(0.5, r1(e / 5)) }); },
      bank([
        ["What is the true bearing of due west?", "270°T", ["090°T", "180°T", "360°T"], "Clockwise from north: N 000°, E 090°, S 180°, W 270°."],
        ["What is the true bearing of south-east?", "135°T", ["045°T", "225°T", "315°T"], "South-east is halfway between east (090°) and south (180°)."],
        ["An angle of depression is measured from…", "the horizontal, looking down", ["the vertical, looking down", "the ground, looking up", "north, turning clockwise"], "Both elevation and depression are measured from the horizontal."],
        ["If the bearing of B from A is 060°T, what is the bearing of A from B?", "240°T", ["060°T", "120°T", "300°T"], "Add 180°: 60° + 180° = 240°."]
      ])
    ] });

  add({ id: "m10m4", unit: "Measurement", code: "VC2M10M04", icon: "🔍", title: "Proportion and scaling",
    learn: ["Direct proportion y = kx", "Inverse proportion y = k/x", "How scaling changes area and volume", "Similar solids and map scales"],
    html: `<h3>Direct and inverse</h3>${grid([box("<b>Direct</b><br>y = kx: double x, double y"), box("<b>Inverse</b><br>y = k/x: double x, halve y")], 180)}${eg("Direct: 3 kg costs $12, so 5 kg costs 5 × 4 = $20")}${eg("Inverse: at 60 km/h a trip takes 4 h. At 80 km/h: 240 ÷ 80 = 3 h")}
      <h3>Scaling</h3><p>If lengths are multiplied by a scale factor k:</p><table class="tbtable"><tr><th>Lengths</th><td>× k</td></tr><tr><th>Areas</th><td>× k²</td></tr><tr><th>Volumes</th><td>× k³</td></tr></table>${eg("A model is enlarged by k = 3: its surface area × 9 and its volume × 27")}
      <h3>Map scales</h3><p>On a 1 : 10 000 map, 1 cm stands for 100 m, so 1 cm² stands for 100 m × 100 m = 10 000 m².</p>
      <div class="tip">💡 Doubling every length of a box makes it hold 8 times as much, not twice as much.</div>`,
    gens: [
      () => { const k = R(2, 5); const C = `${k * k} times`; return txtQ(`Every length of a shape is multiplied by ${k}. What happens to its area?`, C, uniq(C, [`${k} times`, `${2 * k} times`, `${k ** 3} times`, `${k ** 4} times`]), `Area scales by k² = ${k}² = ${k * k}.`); },
      () => { const k = R(2, 5); const C = `${k ** 3} times`; return txtQ(`A solid is enlarged by a scale factor of ${k}. What happens to its volume?`, C, uniq(C, [`${k} times`, `${k * k} times`, `${3 * k} times`, `${k ** 4} times`]), `Volume scales by k³ = ${k}³ = ${k ** 3}.`); },
      () => { const V = R(2, 30), k = R(2, 4); return numQ(`A small bottle holds ${V} mL. A similar bottle is ${k} times as tall. How much does it hold?`, V * k ** 3, `Volume scale factor = ${k}³ = ${k ** 3}. ${V} × ${k ** 3} = ${V * k ** 3} mL.`, [V * k, V * k * k, V * 3 * k], { fmt: unit("mL") }); },
      () => { const k = R(2, 9), b = R(2, 9), a = k * b, c = R(2, 15); return numQ(`y is directly proportional to x. When x = ${b}, y = ${a}. Find y when x = ${c}.`, k * c, `k = ${a} ÷ ${b} = ${k}, so y = ${k}x = ${k} × ${c} = ${k * c}.`, [a * b / c, a + c - b, k * c + k, a * c]); },
      () => { let a, b, c; do { a = R(2, 12); b = R(2, 12); c = R(2, 24); } while (c === b || (a * b) % c); const y = a * b / c; return numQ(`y is inversely proportional to x. When x = ${b}, y = ${a}. Find y when x = ${c}.`, y, `k = xy = ${b} × ${a} = ${a * b}, so y = ${a * b} ÷ ${c} = ${y}.`, [a * c / b, a * b, a + b - c, y + 1]); },
      () => { const n = P([1000, 2000, 5000, 10000]), A = R(2, 12), real = A * n * n / 10000; return numQ(`On a 1 : ${comma(n)} map, a park covers ${A} cm². What is its real area in m²?`, real, `1 cm on the map = ${comma(n / 100)} m, so 1 cm² = ${comma((n / 100) ** 2)} m². ${A} × ${comma((n / 100) ** 2)} = ${comma(real)} m².`, [A * n / 100, real / 100, real * 10, A * n], { fmt: x => comma(x) + " m²" }); }
    ] });

  /* ===================== SPACE ===================== */
  add({ id: "m10sp1", unit: "Space", code: "VC2M10SP01", icon: "⭕", title: "Geometric proofs and circle theorems",
    learn: ["Congruence tests: SSS, SAS, ASA, RHS", "Writing a deductive proof", "Angle theorems in circles", "Tangents and cyclic quadrilaterals"],
    html: `<h3>Congruence tests</h3><table class="tbtable"><tr><th>SSS</th><td>three sides equal</td></tr><tr><th>SAS</th><td>two sides and the included angle</td></tr><tr><th>ASA (AAS)</th><td>two angles and a matching side</td></tr><tr><th>RHS</th><td>right angle, hypotenuse and one side</td></tr></table>
      <h3>Proofs</h3><p>A deductive proof is a chain of statements, each with a <b>reason</b> (a definition, a test or a known theorem).</p>
      <h3>Circle theorems</h3><ul><li>The angle at the centre is <b>twice</b> the angle at the circumference standing on the same arc.</li><li>The angle in a <b>semicircle</b> is 90°.</li><li>Angles in the <b>same segment</b> are equal.</li><li>Opposite angles of a <b>cyclic quadrilateral</b> add to 180°.</li><li>A <b>tangent</b> is perpendicular to the radius at the point of contact.</li></ul>
      ${eg("Angle at circumference = 35° → angle at centre = 70°")}
      <div class="tip">💡 Two radii make an isosceles triangle. Look for them in circle questions.</div>`,
    gens: [
      () => { const a = R(15, 85); return numQ(`An angle at the circumference of a circle is ${a}°. What is the angle at the centre standing on the same arc?`, 2 * a, `The angle at the centre is twice the angle at the circumference: 2 × ${a}° = ${2 * a}°.`, [a, 180 - a, a / 2, 360 - 2 * a], { fmt: x => N(x) + "°", allowDec: true }); },
      () => { const a = R(50, 130); return numQ(`ABCD is a cyclic quadrilateral. If ∠A = ${a}°, what is ∠C?`, 180 - a, `Opposite angles of a cyclic quadrilateral add to 180°: 180° − ${a}° = ${180 - a}°.`, [a, 360 - a, 90, 360 - 2 * a], { fmt: x => N(x) + "°" }); },
      () => { const a = R(15, 75); return numQ(`AB is a diameter and C is a point on the circle. If ∠CAB = ${a}°, what is ∠CBA?`, 90 - a, `The angle in a semicircle (∠ACB) is 90°. So ∠CBA = 180° − 90° − ${a}° = ${90 - a}°.`, [180 - a, a, 90 + a], { fmt: x => N(x) + "°" }); },
      () => { const c = 2 * R(15, 70); return numQ(`O is the centre of a circle, and A and B are on the circle. If ∠AOB = ${c}°, what is ∠OAB?`, (180 - c) / 2, `OA = OB (radii), so triangle OAB is isosceles. ∠OAB = (180° − ${c}°) ÷ 2 = ${(180 - c) / 2}°.`, [c / 2, 180 - c, 90 - c / 4], { fmt: x => N(x) + "°", allowDec: true }); },
      () => { const a = R(20, 70); return numQ(`A tangent touches a circle at T. O is the centre and P is on the tangent. If ∠TOP = ${a}°, what is ∠OPT?`, 90 - a, `The tangent is perpendicular to the radius, so ∠OTP = 90°. ∠OPT = 180° − 90° − ${a}° = ${90 - a}°.`, [180 - a, a, 90], { fmt: x => N(x) + "°" }); },
      bank([
        ["Two triangles have all three pairs of sides equal. Which test proves they're congruent?", "SSS", ["SAS", "ASA", "RHS"], "Side-side-side."],
        ["Two right-angled triangles have equal hypotenuses and one other equal side. Which test applies?", "RHS", ["SSS", "SAS", "AAA"], "Right angle, hypotenuse, side."],
        ["Why isn't AAA a congruence test?", "Same-angle triangles can differ in size", ["Three angles always add to 360°", "Angles can never be measured exactly", "It only works for right angles"], "Equal angles prove similarity, not congruence."],
        ["Which reason justifies 'OA = OB' when O is the centre and A, B are on the circle?", "Radii of the same circle are equal", ["Vertically opposite angles", "Alternate angles are equal", "The angle in a semicircle"], "Every radius of a circle has the same length."],
        ["Two sides and the angle between them are equal in two triangles. Which test is this?", "SAS", ["SSS", "ASA", "RHS"], "Side-angle-side, with the angle between the two sides."]
      ])
    ] });

  add({ id: "m10sp2", unit: "Space", code: "VC2M10SP02", icon: "🕸️", title: "Networks",
    learn: ["Vertices, edges and degree", "The handshake rule", "Shortest paths in weighted networks", "Euler trails and circuits"],
    html: `<h3>Network words</h3><table class="tbtable"><tr><th>Vertex</th><td>a point (node)</td></tr><tr><th>Edge</th><td>a line joining two vertices</td></tr><tr><th>Degree</th><td>number of edges meeting at a vertex</td></tr><tr><th>Weighted network</th><td>edges have values, like distance or time</td></tr></table>
      ${figNet(EDGES, [4, 6, 5, 3, 7, 2, 8])}
      <h3>The handshake rule</h3><p>Every edge has two ends, so the sum of all degrees = 2 × the number of edges.</p>
      <h3>Shortest path</h3><p>Compare the total weight of each possible route. Above, A → C: A–B–C = 10, A–B–E–C = 13, A–D–E–C = 15, so the shortest is 10.</p>
      <h3>Euler trails and circuits</h3><p>An <b>Euler trail</b> uses every edge exactly once. Count the vertices with odd degree:</p><table class="tbtable"><tr><th>0 odd vertices</th><td>Euler circuit (finishes where it started)</td></tr><tr><th>2 odd vertices</th><td>Euler trail (start at one odd vertex, end at the other)</td></tr><tr><th>more than 2</th><td>neither</td></tr></table>
      <div class="tip">💡 Networks model real problems: delivery routes, social connections, the internet and the spread of disease.</div>`,
    gens: [
      () => { const e = randNet(5), vs = [...new Set(e.flat())], v = P(vs), d = degOf(e, v); return numQ(`What is the degree of vertex ${v}?`, d, `${d} edge${d === 1 ? "" : "s"} meet at ${v}.`, [d + 1, d - 1, e.length], { fig: figNet(e) }); },
      () => { const e = R(5, 20); return numQ(`A network has ${e} edges. What is the sum of the degrees of all its vertices?`, 2 * e, `Each edge adds 1 to the degree of each of its two ends: 2 × ${e} = ${2 * e}.`, [e, e + 2, e * e]); },
      () => { const w = EDGES.map(() => R(2, 9)), t = P(["C", "E"]), lens = pathLens(EDGES, w, "A", t), best = Math.min(...lens), others = [...new Set(lens)].filter(x => x !== best).sort((a, b) => a - b); return numQ(`What is the length of the shortest path from A to ${t}?`, best, `Check the routes from A to ${t}. The shortest has total weight ${best}.`, [...others.slice(0, 3), best + 1], { fig: figNet(EDGES, w) }); },
      () => { const e = randNet(5), vs = [...new Set(e.flat())], odd = vs.filter(v => degOf(e, v) % 2).length; const C = odd === 0 ? "An Euler circuit" : odd === 2 ? "An Euler trail, but not a circuit" : "Neither"; return txtQ("Does this network have an Euler trail or an Euler circuit?", C, ["An Euler circuit", "An Euler trail, but not a circuit", "Neither", "Both a trail and a circuit at once"].filter(x => x !== C), `Odd-degree vertices: ${vs.filter(v => degOf(e, v) % 2).join(", ") || "none"} (${odd}). ${odd === 0 ? "0 odd vertices → Euler circuit." : odd === 2 ? "Exactly 2 odd vertices → Euler trail from one to the other." : "More than 2 odd vertices → neither."}`, figNet(e)); },
      bank([
        ["In a network, what is a vertex?", "A point where edges meet", ["A line joining two points", "The total weight of a path", "A route that uses every edge"], "Vertices are the points (nodes)."],
        ["Which situation is best modelled by a weighted network?", "Roads between towns with distances", ["The heights of students in a class", "A list of favourite colours", "A single bus timetable entry"], "Weights can show distances, times or costs."],
        ["A network has exactly 2 vertices of odd degree. What does it have?", "An Euler trail but not a circuit", ["An Euler circuit, but no trail", "Neither a trail nor a circuit", "An Euler circuit and a trail"], "Start at one odd vertex and finish at the other."],
        ["What does 'connected' mean for a network?", "You can get from any vertex to any other", ["Every vertex has the same degree", "Every edge has the same weight", "No edges cross each other"], "There's a path between every pair of vertices."]
      ])
    ] });

  /* ===================== STATISTICS ===================== */
  add({ id: "m10st1", unit: "Statistics", code: "VC2M10ST01", icon: "📦", title: "Quartiles, IQR and box plots",
    learn: ["Five-number summary", "Quartiles and interquartile range", "Box plots and outliers", "Describing and comparing distributions"],
    html: `<h3>Five-number summary</h3><p>Minimum, Q1 (lower quartile), median, Q3 (upper quartile), maximum.</p>${eg("Data: 3, 5, 7, 8, 9, 12, 15 → median 8 · lower half 3, 5, 7 → Q1 = 5 · upper half 9, 12, 15 → Q3 = 12")}
      <h3>Spread</h3>${grid([box("<b>Range</b><br>max − min"), box("<b>IQR</b><br>Q3 − Q1: the spread of the middle 50%")], 180)}
      <h3>Box plots</h3>${figBox({ min: 22, q1: 35, med: 41, q3: 52, max: 68 }, 20, 70)}<p>The box covers Q1 to Q3, the line inside is the median, and the whiskers reach the min and max.</p>
      <h3>Outliers</h3><p>A value is an outlier if it's below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR.</p>
      <h3>Shape</h3>${grid([box("<b>Symmetric</b><br>median in the middle"), box("<b>Positively skewed</b><br>long tail to the right"), box("<b>Negatively skewed</b><br>long tail to the left")], 140)}
      <div class="tip">💡 When comparing groups, talk about centre (median) <b>and</b> spread (IQR).</div>`,
    gens: [
      () => { const n = R(7, 11), d = Array.from({ length: n }, () => R(10, 60)), s = quart(d); return numQ(`Find the median of: ${d.join(", ")}.`, s.med, `Order the data: ${d.slice().sort((a, b) => a - b).join(", ")}. The middle ${n % 2 ? "value is" : "two values average to"} ${N(s.med)}.`, [d[Math.floor(n / 2)], s.q1, s.q3, (s.min + s.max) / 2], { allowDec: true }); },
      () => { const n = R(7, 11), d = Array.from({ length: n }, () => R(10, 60)), s = quart(d), iqr = s.q3 - s.q1; return numQ(`Find the interquartile range of: ${d.join(", ")}.`, iqr, `Ordered: ${d.slice().sort((a, b) => a - b).join(", ")}. Q1 = ${N(s.q1)}, Q3 = ${N(s.q3)}, so IQR = ${N(s.q3)} − ${N(s.q1)} = ${N(iqr)}.`, [s.max - s.min, s.q3, s.med - s.q1, iqr + 2], { allowDec: true }); },
      () => { const q1 = R(20, 40), iqr = 2 * R(4, 10), q3 = q1 + iqr, up = q3 + 1.5 * iqr, out = Math.ceil(up) + R(1, 8), ins = SH([q3 + R(1, Math.floor(1.5 * iqr) - 1), q1 + R(1, iqr - 1), Math.max(1, q1 - R(1, Math.floor(1.5 * iqr) - 1)), q3 + Math.floor(iqr / 2)]); return txtQ(`A data set has Q1 = ${q1} and Q3 = ${q3}. Which value is an outlier?`, String(out), [...new Set(ins.map(String))].filter(x => x !== String(out)), `IQR = ${iqr}. Upper fence = ${q3} + 1.5 × ${iqr} = ${N(up)}. ${out} is above it.`); },
      () => { const q1 = 5 * R(5, 8), med = q1 + R(2, 10), q3 = med + R(3, 12), mn = q1 - R(3, 12), mx = q3 + R(3, 15), s = { min: mn, q1, med, q3, max: mx }, lo = Math.floor((mn - 2) / 10) * 10, hi = Math.ceil((mx + 2) / 10) * 10, t = R(0, 2); if (t === 0) return numQ("What is the median of the data in this box plot?", med, `The line inside the box marks the median: ${med}.`, [q1, q3, (mn + mx) / 2], { fig: figBox(s, lo, hi) }); if (t === 1) return numQ("What is the interquartile range of the data in this box plot?", q3 - q1, `IQR = Q3 − Q1 = ${q3} − ${q1} = ${q3 - q1}.`, [mx - mn, q3 - med, med - q1], { fig: figBox(s, lo, hi) }); return numQ("What is the range of the data in this box plot?", mx - mn, `Range = max − min = ${mx} − ${mn} = ${mx - mn}.`, [q3 - q1, mx - q1, q3 - mn], { fig: figBox(s, lo, hi) }); },
      bank([
        ["In a box plot, the median is close to Q1 and the right whisker is long. What shape is the data?", "Positively skewed", ["Negatively skewed", "Symmetric", "Perfectly even"], "A long tail to the right means positively skewed."],
        ["What does the IQR measure?", "The spread of the middle 50% of the data", ["The average of all the data values", "The gap between the min and max", "How many values there are in total"], "IQR = Q3 − Q1."],
        ["Two classes have the same median, but class A has a larger IQR. What does that tell you?", "Class A's middle results are more spread out", ["Class A did better on average overall", "Class A has more students in the class", "Class A can't have any outliers at all"], "A larger IQR means more spread in the middle half."],
        ["Why is the median often better than the mean for skewed data?", "Outliers and long tails affect it less", ["It always equals the mode of the data", "It uses the size of every single value", "It is always a whole number in the data"], "The median depends only on the middle position."]
      ])
    ] });

  add({ id: "m10st2", unit: "Statistics", code: "VC2M10ST02 · VC2M10ST05", icon: "📉", title: "Scatterplots and lines of good fit",
    learn: ["Explanatory and response variables", "Describing association", "Lines of good fit and predictions", "Interpolation, extrapolation and causation"],
    html: `<h3>Bivariate data</h3><p>Two numerical variables measured for each item, like hours of study and test score. The <b>explanatory</b> variable goes on the x-axis and the <b>response</b> variable on the y-axis.</p>
      <h3>Association</h3><p>Describe the <b>direction</b> (positive or negative) and <b>strength</b> (strong, moderate, weak) of the pattern.</p>${figScatter("pos")}<p style="text-align:center" class="muted">Strong positive association</p>
      <h3>Line of good fit</h3><p>Draw a straight line through the middle of the points, with about as many above as below. Use it to make predictions.</p>${eg("score = 4 × hours + 50 → after 6 hours, predicted score = 74")}
      ${grid([box("<b>Interpolation</b><br>predicting inside the data range: fairly reliable"), box("<b>Extrapolation</b><br>predicting outside the range: much less reliable")], 180)}
      <div class="tip">💡 Association isn't causation. Ice-cream sales and sunburn rise together because both are caused by hot weather.</div>`,
    gens: [
      () => { const type = P(["pos", "neg", "none", "wneg"]), C = { pos: "Strong positive association", neg: "Strong negative association", none: "No association", wneg: "Weak negative association" }[type]; return txtQ("How would you describe the association in this scatterplot?", C, ["Strong positive association", "Strong negative association", "No association", "Weak negative association"].filter(x => x !== C), type === "none" ? "The points are scattered with no clear trend." : `The points ${type === "pos" ? "rise" : "fall"} from left to right${type === "wneg" ? ", but they're widely scattered, so it's weak" : " and sit close to a straight line, so it's strong"}.`, figScatter(type)); },
      () => { const m = R(2, 6), c = 5 * R(2, 10), x = R(2, 12); return numQ(`A line of good fit is score = ${m} × hours + ${c}. Predict the score for ${x} hours of study.`, m * x + c, `${m} × ${x} + ${c} = ${m * x + c}.`, [m * (x + c), m + x + c, m * x, c * x + m]); },
      () => { const lo = R(1, 5), hi = lo + R(5, 10), inside = Math.random() < .5, x = inside ? R(lo + 1, hi - 1) : hi + R(5, 20); const C = inside ? "Interpolation, so it's fairly reliable" : "Extrapolation, so it's less reliable"; return txtQ(`Data were collected for x from ${lo} to ${hi}. A line of good fit is used to predict y at x = ${x}. This is…`, C, ["Interpolation, so it's fairly reliable", "Extrapolation, so it's less reliable", "Interpolation, so it's less reliable", "Extrapolation, so it's fairly reliable"].filter(z => z !== C), inside ? `${x} is inside the data range (${lo} to ${hi}).` : `${x} is outside the data range, and the trend might not continue.`); },
      () => { const m = R(2, 8), c = 5 * R(4, 12); const C = `Each extra hour adds about ${m} marks`; return txtQ(`A line of good fit is score = ${m} × hours + ${c}. What does the ${m} tell you?`, C, [`Students score ${m} marks with no study`, `Each extra hour adds about ${c} marks`, `The highest score in the data is ${m}`], `${m} is the gradient: the predicted increase in score for each extra hour. ${c} is the predicted score with no study.`); },
      bank([
        ["Shark attacks and ice-cream sales are strongly associated. What is the best explanation?", "Both rise in hot weather, so heat links them", ["Eating ice-cream attracts the sharks", "Shark attacks make people buy ice-cream", "The data must have been made up"], "A third variable (temperature) drives both."],
        ["A study looks at whether hours of sleep affect reaction time. Which is the explanatory variable?", "Hours of sleep", ["Reaction time", "The number of people", "The time of day"], "The explanatory variable is the one thought to influence the other."],
        ["Where should a line of good fit be drawn?", "Through the middle, with points on both sides", ["Through as many of the points as possible", "Through the first point and the last point", "Along the very top edge of all the points"], "Aim for roughly equal numbers of points above and below."]
      ])
    ] });

  add({ id: "m10st3", unit: "Statistics", code: "VC2M10ST03 · VC2M10ST04", icon: "🧾", title: "Two-way tables and evaluating claims",
    learn: ["Reading two-way tables", "Comparing groups with percentages", "Spotting misleading graphs", "Judging samples and statistical claims"],
    html: `<h3>Two-way tables</h3><p>A two-way table sorts data by two categorical variables at once.</p>${twoWay(["Year 9", "Year 10"], ["Sport", "Music"], [[45, 15], [30, 30]])}
      <h3>Compare with percentages, not counts</h3><p>Groups can be different sizes, so compare percentages of each row.</p>${eg("Year 9: 45/60 = 75% chose sport. Year 10: 30/60 = 50%. Year 9 students were more likely to choose sport.")}
      <h3>Misleading statistics</h3><ul><li>A vertical axis that doesn't start at 0 can exaggerate small differences.</li><li>Small or biased samples may not represent the population.</li><li>Averages can hide spread and outliers.</li><li>Correlation is reported as if it were causation.</li></ul>
      <div class="tip">💡 Always ask: who was surveyed, how many, who paid for it, and what's being compared?</div>`,
    gens: [
      () => { const a = R(10, 50), b = R(10, 50), c = R(10, 50), d = R(10, 50), p = c / (c + d) * 100; return numQ(`In the table below, what percentage of Year 10 students chose sport (to the nearest whole number)?`, Math.round(p), `Year 10 total = ${c} + ${d} = ${c + d}. ${c} ÷ ${c + d} × 100% ≈ ${Math.round(p)}%.`, [Math.round(c / (a + c) * 100), Math.round(c / (a + b + c + d) * 100), Math.round(a / (a + b) * 100)], { fmt: x => N(x) + "%", fig: twoWay(["Year 9", "Year 10"], ["Sport", "Music"], [[a, b], [c, d]]) }); },
      () => { let a, b, c, d; do { a = R(10, 60); b = R(10, 60); c = R(10, 60); d = R(10, 60); } while (Math.abs(a / (a + b) - c / (c + d)) < 0.05); const C = a / (a + b) > c / (c + d) ? "Year 9" : "Year 10"; return txtQ("Using percentages, which year level was more likely to choose sport?", C, [C === "Year 9" ? "Year 10" : "Year 9", "They were exactly equally likely", "You can't compare groups of different sizes"], `Year 9: ${a}/${a + b} ≈ ${Math.round(a / (a + b) * 100)}%. Year 10: ${c}/${c + d} ≈ ${Math.round(c / (c + d) * 100)}%. ${C} is higher.`, twoWay(["Year 9", "Year 10"], ["Sport", "Music"], [[a, b], [c, d]])); },
      () => { const a = R(10, 50), b = R(10, 50), c = R(10, 50), d = R(10, 50), p = b / (b + d) * 100; return numQ("Of the students who chose music, what percentage were in Year 9 (to the nearest whole number)?", Math.round(p), `Music total = ${b} + ${d} = ${b + d}. ${b} ÷ ${b + d} × 100% ≈ ${Math.round(p)}%.`, [Math.round(b / (a + b) * 100), Math.round(b / (a + b + c + d) * 100), Math.round(d / (b + d) * 100)], { fmt: x => N(x) + "%", fig: twoWay(["Year 9", "Year 10"], ["Sport", "Music"], [[a, b], [c, d]]) }); },
      bank([
        ["A bar graph's vertical axis starts at 95 instead of 0. What is the likely effect?", "Small differences look much bigger", ["The graph becomes more accurate", "The bars show the true ratios", "It has no effect on readers"], "Cutting the axis exaggerates differences."],
        ["A drinks company surveys 12 of its own staff and says '9 out of 10 people prefer our drink'. What's the main problem?", "The sample is small and biased", ["9 out of 10 is too low to report", "Surveys can never be trusted", "The company asked too many people"], "A good sample is large and represents the population."],
        ["A report says 'average income rose', but most people earn less than before. How is that possible?", "A few very high incomes can pull the mean up", ["The median always equals the mean", "Averages can't change over time", "Incomes were measured in a new currency"], "The mean is affected by extreme values."],
        ["Which sample best represents all students at a school?", "Randomly chosen students from every year level", ["Every student in the basketball team", "The students waiting in the canteen line", "The first 20 students to reply online"], "Random selection across the whole population reduces bias."],
        ["A headline says 'Students who eat breakfast get better marks, so breakfast makes you smarter.' What's wrong?", "It treats a link as proof of cause", ["Breakfast can't affect anything", "Marks can't be measured fairly", "It should talk about lunch instead"], "Other factors could explain both."]
      ])
    ] });

  /* ===================== PROBABILITY ===================== */
  add({ id: "m10p1", unit: "Probability", code: "VC2M10P01", icon: "🎲", title: "Conditional probability",
    learn: ["The language of 'given', 'if … then', 'of'", "Conditional probability from two-way tables", "Conditional probability from Venn diagrams", "P(A | B) = P(A and B) ÷ P(B)"],
    html: `<h3>What 'given' means</h3><p>P(A | B) means 'the probability of A <b>given</b> that B has happened'. Knowing B shrinks the sample space to just the B outcomes.</p>
      <h3>From a table</h3>${twoWay(["Wore a jacket", "No jacket"], ["Cold day", "Warm day"], [[40, 10], [5, 45]])}${eg("P(jacket | cold) = 40 ÷ 45 = 8/9 &nbsp;·&nbsp; P(cold | jacket) = 40 ÷ 50 = 4/5")}
      <h3>The formula</h3>${eg("P(A | B) = P(A and B) ÷ P(B)")}${eg("P(A and B) = 0.12, P(B) = 0.4 → P(A | B) = 0.3")}
      <h3>Without replacement</h3><p>A bag has 5 red and 3 blue. Given the first ball drawn is red (and not replaced), P(second is red) = 4/7.</p>
      <div class="tip">💡 P(A | B) and P(B | A) are usually different. P(cloudy | rain) is high, but P(rain | cloudy) is much lower.</div>`,
    gens: [
      () => { let a, b, c, d; do { a = R(5, 40); b = R(5, 40); c = R(5, 40); d = R(5, 40); } while (a === b || a === c || b === d || c === d); const C = frI(a, a + b); return txtQ("A student is chosen at random. Given they are in Year 9, what is the probability they chose sport?", C, uniq(C, [frI(a, a + b + c + d), frI(a, a + c), frI(a + b, a + b + c + d), frI(b, a + b), frI(c, c + d), frI(a + c, a + b + c + d), frI(b, b + d)]), `Only look at the Year 9 row: ${a} out of ${a + b} → ${C}.`, twoWay(["Year 9", "Year 10"], ["Sport", "Music"], [[a, b], [c, d]])); },
      () => { let a, b; do { a = R(3, 15); b = R(3, 15); } while (a === b); const c = R(2, 12), d = R(2, 12), T = a + b + c + d; const C = frI(c, b + c); return txtQ(`In a Venn diagram, ${a} people are in A only, ${b} in B only, ${c} in both and ${d} in neither. Find P(A | B).`, C, uniq(C, [frI(c, T), frI(c, a + c), frI(b + c, T), frI(b, b + c), frI(c, b)]), `Given B, there are ${b} + ${c} = ${b + c} people. ${c} of them are also in A: ${C}.`); },
      () => { const pB = P([0.2, 0.25, 0.4, 0.5, 0.8]), pAgB = P([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.75]), pAB = r2(pB * pAgB); return numQ(`P(A and B) = ${N(pAB)} and P(B) = ${N(pB)}. Find P(A | B).`, pAgB, `P(A | B) = ${N(pAB)} ÷ ${N(pB)} = ${N(pAgB)}.`, [r2(pAB * pB), r2(pB - pAB), r2(pAB + pB) > 1 ? 0.95 : r2(pAB + pB)], { allowDec: true, fmt: x => N(r2(x)), step: 0.05 }); },
      () => { const r = R(3, 8), b = R(2, 7), n = r + b; const C = frI(r - 1, n - 1); return txtQ(`A bag has ${r} red and ${b} blue counters. One is taken out and not replaced. Given it was red, what is the probability the next one is red?`, C, uniq(C, [frI(r, n), frI(r - 1, n), frI(r, n - 1)]), `After taking a red, ${r - 1} red remain out of ${n - 1}: ${C}.`); },
      bank([
        ["How is P(A | B) read?", "The probability of A given B", ["The probability of A or B", "The probability of A divided by B", "The probability of A and then not B"], "The bar means 'given'."],
        ["Which is usually larger: P(cloudy | raining) or P(raining | cloudy)?", "P(cloudy | raining)", ["P(raining | cloudy)", "They are always equal", "You can't ever compare them"], "When it rains it's almost always cloudy, but plenty of cloudy days are dry."],
        ["'Of the students who play sport, 40% also play music.' What does this describe?", "P(music | sport) = 0.4", ["P(sport | music) = 0.4", "P(sport and music) = 0.4", "P(music) = 0.4"], "'Of the students who play sport' is the condition."]
      ])
    ] });

  add({ id: "m10p2", unit: "Probability", code: "VC2M10P02", icon: "🌳", title: "Multi-step experiments and independence",
    learn: ["Two- and three-step experiments", "With and without replacement", "'At least one' problems", "Testing for independence"],
    html: `<h3>Multiply along the branches</h3><p>For several steps in a row, multiply the probabilities along the path in a tree diagram.</p>
      ${grid([box("<b>With replacement</b><br>the probabilities stay the same: (3/8) × (3/8)"), box("<b>Without replacement</b><br>the probabilities change: (3/8) × (2/7)")], 180)}
      <h3>Three coins</h3><p>8 equally likely outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.</p>${eg("P(exactly 2 heads) = 3/8 &nbsp;·&nbsp; P(at least one head) = 1 − P(TTT) = 7/8")}
      <h3>Independence</h3><p>A and B are <b>independent</b> if one happening doesn't change the chance of the other. Test: P(A and B) = P(A) × P(B).</p>${eg("P(A) = 0.5, P(B) = 0.3, P(A and B) = 0.15 = 0.5 × 0.3 → independent")}
      <div class="tip">💡 'At least one' is usually quickest as 1 − P(none).</div>`,
    gens: [
      () => { const r = R(3, 8), b = R(2, 7), n = r + b; const C = frI(r * (r - 1), n * (n - 1)); return txtQ(`A bag has ${r} red and ${b} blue marbles. Two are drawn without replacement. What is P(both red)?`, C, uniq(C, [frI(r * r, n * n), frI(r - 1, n - 1), frI(r * r, n * (n - 1))]), `${r}/${n} × ${r - 1}/${n - 1} = ${C}.`); },
      () => { const r = R(2, 7), b = R(2, 7), n = r + b; const C = frI(r * r, n * n); return txtQ(`A bag has ${r} green and ${b} yellow balls. A ball is drawn, replaced, then another is drawn. What is P(both green)?`, C, uniq(C, [frI(r * (r - 1), n * (n - 1)), frI(r, n), frI(2 * r, 2 * n + 1)]), `With replacement the chance stays ${frI(r, n)}: ${frI(r, n)} × ${frI(r, n)} = ${C}.`); },
      () => { const [q, a] = P([["exactly 2 heads", "3/8"], ["all three heads", "1/8"], ["at least one head", "7/8"], ["exactly one head", "3/8"], ["no heads", "1/8"], ["at least two heads", "1/2"]]); return txtQ(`Three fair coins are tossed. What is P(${q})?`, a, ["1/8", "3/8", "7/8", "1/2", "1/4", "2/3"].filter(x => x !== a).slice(0, 3), `List the 8 outcomes (HHH, HHT, HTH, THH, HTT, THT, TTH, TTT) and count: P(${q}) = ${a}.`); },
      () => { const pa = P([0.2, 0.3, 0.4, 0.5, 0.6]), pb = P([0.2, 0.25, 0.5, 0.7]), ind = Math.random() < .5, pab = ind ? r2(pa * pb) : r2(pa * pb + P([0.05, 0.1, -0.04])); const C = ind ? "Yes, because P(A) × P(B) = P(A and B)" : "No, because P(A) × P(B) ≠ P(A and B)"; return txtQ(`P(A) = ${N(pa)}, P(B) = ${N(pb)} and P(A and B) = ${N(pab)}. Are A and B independent?`, C, ["Yes, because P(A) × P(B) = P(A and B)", "No, because P(A) × P(B) ≠ P(A and B)", "Yes, because P(A) + P(B) is less than 1", "No, because P(A) and P(B) are different"].filter(x => x !== C), `P(A) × P(B) = ${N(pa)} × ${N(pb)} = ${N(r2(pa * pb))}, which ${ind ? "equals" : "doesn't equal"} ${N(pab)}.`); },
      () => { const r = R(3, 7), b = R(2, 6), n = r + b; const C = frI(r * (r - 1) * (r - 2), n * (n - 1) * (n - 2)); return txtQ(`A box has ${r} red and ${b} white tickets. Three are drawn without replacement. What is P(all three red)?`, C, uniq(C, [frI(r ** 3, n ** 3), frI(r * (r - 1), n * (n - 1)), frI(3 * r, 3 * n)]), `${r}/${n} × ${r - 1}/${n - 1} × ${r - 2}/${n - 2} = ${C}.`); },
      bank([
        ["A die is rolled twice. What is P(at least one 6)?", "11/36", ["1/3", "1/36", "2/6"], "1 − P(no sixes) = 1 − (5/6)² = 1 − 25/36 = 11/36."],
        ["A coin is tossed 4 times. What is P(at least one head)?", "15/16", ["1/16", "1/2", "4/16"], "1 − P(TTTT) = 1 − 1/16 = 15/16."],
        ["Which pair of events is independent?", "Rolling a 6, then tossing a head", ["Drawing two cards without replacement", "It's cloudy, and it rains", "Studying, and passing the test"], "The die doesn't affect the coin."],
        ["Why do the probabilities change when drawing without replacement?", "There are fewer items left after each draw", ["The items get heavier each time", "The first item is put back in", "Probabilities always go up by 1/10"], "The sample space shrinks after each draw."]
      ])
    ] });
  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS10 = { key: "maths10", year: 10, title: "Year 10 Maths", short: "Maths", icon: "🧮", curriculum: "Victorian Curriculum F–10 Version 2.0 · Mathematics Level 10", chapters, units };
  // Year 10 questions for games and the daily challenge
  const GAME = { m10n1: "Exact values", m10a1: "Factorising", m10a2: "Exponent laws", m10a3: "Algebraic fractions", m10a4: "Quadratics", m10a5: "Formulas", m10a7: "Equations", m10a8: "Inequalities", m10a9: "Simultaneous equations", m10a11: "Quadratic equations", m10a12: "Growth and decay", m10m3: "Trigonometry", m10m4: "Proportion", m10p2: "Probability" };
  const pool = chapters.filter(c => GAME[c.id]);
  window.CLTCH_GEN10 = () => { let q, c, g = 0; do { c = P(pool); q = P(c.gens)(); g++; } while (q.fig && g < 50); q.c = "Y10 " + GAME[c.id]; return q; };
})();
