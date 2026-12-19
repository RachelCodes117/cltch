/* Cltch Textbook: Year 8 Maths
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Mathematics Level 8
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

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== NUMBER ===================== */
  add({ id: "m8n1", unit: "Number", code: "VC2M8N01", icon: "♾️", title: "Irrational numbers",
    learn: ["Rational and irrational numbers", "Why √2 and π are irrational", "Estimating square roots", "Placing irrational numbers on a number line"],
    html: `<h3>Rational numbers</h3><p>A <b>rational number</b> can be written as a fraction of two integers, like <code>3/4</code>, <code>−5 = −5/1</code> or <code>0.333… = 1/3</code>. As decimals, they either <b>stop</b> (terminate) or <b>repeat</b>.</p>
      <h3>Irrational numbers</h3><p>An <b>irrational number</b> can't be written as a fraction. Its decimal goes on forever <b>without repeating</b>.</p>
      <ul><li>Square roots of non-perfect squares: <code>√2 = 1.41421356…</code>, <code>√3</code>, <code>√10</code></li><li><code>π = 3.14159265…</code></li></ul>
      ${grid([box("<b>Rational</b><br>√9 = 3, 0.25, 2/7, −4, 0.121212…"), box("<b>Irrational</b><br>√2, √5, π, √50")])}
      <h3>Estimating square roots</h3><p>√40 is between √36 = 6 and √49 = 7. Because 40 is much closer to 36, √40 ≈ 6.3.</p>
      <h3>The real number line</h3><p>Rational and irrational numbers together make the <b>real numbers</b>. Every one has a place on the number line: √2 sits between 1.4 and 1.5.</p>
      <div class="tip">💡 Only square roots of perfect squares (1, 4, 9, 16, …) are whole numbers. The rest are irrational.</div>`,
    gens: [
      () => txtQ("Which of these numbers is irrational?", P(["√2", "√3", "√5", "√7", "√10", "π", "√50"]), SH(["√9", "0.5", "3/4", "−2", "√16", "0.333…", "1.25", "√25"]).slice(0, 3), "Irrational numbers can't be written as a fraction. Their decimals never end or repeat."),
      () => txtQ("Which of these numbers is rational?", P(["√36", "0.75", "−8", "2/9", "0.141414…", "√1"]), SH(["√2", "√11", "π", "√20", "√3"]).slice(0, 3), "A rational number can be written as a fraction: its decimal stops or repeats."),
      () => { const m = R(3, 12), x = m * m + R(1, 2 * m); return txtQ(`√${x} is between which two whole numbers?`, `${m} and ${m + 1}`, [`${m - 1} and ${m}`, `${m + 1} and ${m + 2}`, `${Math.floor(x / 2)} and ${Math.floor(x / 2) + 1}`], `${m}² = ${m * m} and ${m + 1}² = ${(m + 1) * (m + 1)}, so √${x} is between ${m} and ${m + 1}.`); },
      () => { let n; do { n = R(2, 99); } while (Number.isInteger(Math.sqrt(n))); const v = Math.sqrt(n); return txtQ(`What is √${n}, correct to 1 decimal place?`, f1(v), [f1(v + 0.2), f1(v - 0.2), f1(n / 2)].filter(x => x !== f1(v)), `√${n} = ${v.toFixed(4)}…, which rounds to ${f1(v)}.`); },
      () => txtQ("Which decimal is irrational?", "3.14159265… (never repeats)", ["0.25", "0.333… (3 repeats)", "0.121212… (12 repeats)"], "A decimal that goes on forever without a repeating pattern is irrational."),
      () => { const v = P([["√2", 1.414], ["√3", 1.732], ["√5", 2.236], ["√8", 2.828], ["√10", 3.162], ["π", 3.142]]); const lo = Math.floor(v[1] * 10) / 10;
        return txtQ(`Between which two numbers does ${v[0]} lie?`, `${lo.toFixed(1)} and ${(lo + 0.1).toFixed(1)}`, [`${(lo - 0.1).toFixed(1)} and ${lo.toFixed(1)}`, `${(lo + 0.1).toFixed(1)} and ${(lo + 0.2).toFixed(1)}`, `${Math.floor(v[1])} and ${Math.floor(v[1]) - 1}`], `${v[0]} ≈ ${v[1]}, which is between ${lo.toFixed(1)} and ${(lo + 0.1).toFixed(1)}.`); }
    ] });

  add({ id: "m8n2", unit: "Number", code: "VC2M8N02", icon: "🔢", title: "Index laws",
    learn: ["Multiplying powers with the same base", "Dividing powers with the same base", "Raising a power to a power", "The zero index"],
    html: `<h3>The index laws</h3><table class="tbtable"><tr><th>Multiply: add the indices</th><td>a${sup("m")} × a${sup("n")} = a${sup("m+n")}</td><td>2³ × 2⁴ = 2⁷</td></tr><tr><th>Divide: subtract the indices</th><td>a${sup("m")} ÷ a${sup("n")} = a${sup("m−n")}</td><td>5⁶ ÷ 5² = 5⁴</td></tr><tr><th>Power of a power: multiply</th><td>(a${sup("m")})${sup("n")} = a${sup("mn")}</td><td>(3²)⁴ = 3⁸</td></tr><tr><th>Zero index</th><td>a⁰ = 1</td><td>7⁰ = 1</td></tr></table>
      <h3>Why they work</h3><p><code>2³ × 2⁴ = (2 × 2 × 2) × (2 × 2 × 2 × 2) = 2⁷</code>. Counting the 2s gives 3 + 4 = 7.</p>
      <p>And <code>5² ÷ 5² = 1</code>, but the law says it's <code>5⁰</code>, so <code>5⁰ = 1</code>.</p>
      <h3>With letters</h3>${eg("x⁵ × x³ = x⁸ &nbsp;·&nbsp; y⁹ ÷ y⁴ = y⁵ &nbsp;·&nbsp; (m²)³ = m⁶")}
      <div class="tip">💡 The laws only work when the bases are the same. 2³ × 3² can't be simplified this way.</div>`,
    gens: [
      () => { const v = P(["x", "a", "m", "y"]), m = R(2, 9), n = R(2, 9); return txtQ(`Simplify ${pw(v, m)} × ${pw(v, n)}.`, pw(v, m + n), [pw(v, m * n), m > n ? pw(v, m - n) : pw(v, m + n + 1), "2" + pw(v, m + n)], `Same base, so add the indices: ${m} + ${n} = ${m + n}.`); },
      () => { const v = P(["x", "a", "m", "y"]); let m = R(5, 12), n = R(2, m - 1); return txtQ(`Simplify ${pw(v, m)} ÷ ${pw(v, n)}.`, pw(v, m - n), [pw(v, m + n), m % n === 0 && m / n !== m - n ? pw(v, m / n) : pw(v, m - n + 1), pw(v, m * n), pw(v, m - n + 2)].filter((x, i, a) => x !== pw(v, m - n) && a.indexOf(x) === i), `Same base, so subtract the indices: ${m} − ${n} = ${m - n}.`); },
      () => { const v = P(["x", "a", "2", "3"]), m = R(2, 5), n = R(2, 4); return txtQ(`Simplify (${pw(v, m)})${sup(n)}.`, pw(v, m * n), [pw(v, m + n), pw(v, m * n + 1), pw(v, Math.pow(m, n)), pw(v, m * n - 1), pw(v, m), pw(v, m * n + 2)].filter((x, i, a) => x !== pw(v, m * n) && a.indexOf(x) === i), `Power of a power: multiply the indices: ${m} × ${n} = ${m * n}.`); },
      () => { const b = R(2, 99); return numQ(`What is ${b}${sup(0)}?`, 1, `Anything (except 0) to the power of 0 equals 1.`, [0, b, b * 10]); },
      () => { const m = R(1, 4), n = R(1, 4), v = Math.pow(2, m + n); return numQ(`Work out 2${sup(m)} × 2${sup(n)}.`, v, `2${sup(m)} × 2${sup(n)} = 2${sup(m + n)} = ${v}.`, [Math.pow(2, m * n), Math.pow(4, m + n), 2 * (m + n)]); },
      () => { const b = P([3, 5, 10]), m = R(4, 7), n = R(1, m - 2), v = Math.pow(b, m - n); return numQ(`Work out ${b}${sup(m)} ÷ ${b}${sup(n)}.`, v, `${b}${sup(m)} ÷ ${b}${sup(n)} = ${b}${sup(m - n)} = ${v}.`, [Math.pow(b, m + n), b * (m - n), Math.pow(b, m - n - 1)]); }
    ] });

  const REC = [[1, 3, "0.333…"], [2, 3, "0.666…"], [1, 6, "0.1666…"], [5, 6, "0.8333…"], [1, 9, "0.111…"], [4, 9, "0.444…"], [7, 9, "0.777…"], [1, 11, "0.0909…"], [2, 11, "0.1818…"], [1, 12, "0.08333…"], [5, 11, "0.4545…"]];
  add({ id: "m8n3", unit: "Number", code: "VC2M8N03", icon: "🔁", title: "Terminating and recurring decimals",
    learn: ["Terminating and recurring decimals", "Dot notation", "Converting fractions to decimals", "Converting recurring decimals to fractions"],
    html: `<h3>Two kinds of decimal</h3>${grid([box("<b>Terminating</b><br>Stops: 3/8 = 0.375"), box("<b>Recurring</b><br>Repeats forever: 1/3 = 0.333…")])}
      <p>A fraction (in simplest form) terminates only if its denominator's prime factors are just <b>2s and 5s</b>. So 7/20 terminates (20 = 2 × 2 × 5), but 5/6 recurs (6 has a factor of 3).</p>
      <h3>Dot notation</h3><p>A dot above a digit shows it repeats: <code>0.3̇ = 0.333…</code>. Dots above the first and last digits of a block show the whole block repeats: <code>0.1̇8̇ = 0.181818…</code></p>
      <h3>Fraction → decimal</h3><p>Divide the top by the bottom: <code>5 ÷ 6 = 0.8333…</code></p>
      <h3>Recurring decimal → fraction</h3><p>Shortcuts for decimals that repeat from straight after the point:</p>${eg("One repeating digit: <code>0.444… = 4/9</code><br>Two repeating digits: <code>0.272727… = 27/99 = 3/11</code>")}
      <div class="tip">💡 Ninths are easy: 1/9 = 0.111…, 2/9 = 0.222…, all the way to 8/9 = 0.888…</div>`,
    gens: [
      () => { const [n, d, dec] = P(REC); return txtQ(`Write ${n}/${d} as a decimal.`, dec, SH(REC.filter(r => r[2] !== dec).map(r => r[2])).slice(0, 2).concat([N(Math.round(n / d * 100) / 100)]), `${n} ÷ ${d} = ${dec}`); },
      () => txtQ("Which fraction gives a terminating decimal?", P(["3/8", "7/20", "9/25", "11/40", "13/50"]), SH(["1/3", "5/6", "2/7", "4/9", "7/12", "5/11"]).slice(0, 3), "In simplest form, its denominator has only 2s and 5s as prime factors, so the decimal stops."),
      () => { const d = R(1, 8); return txtQ(`Write 0.${String(d).repeat(3)}… as a fraction in simplest form.`, frI(d, 9), [`${d}/10`, `${d}/100`, frI(d, 99)].filter(x => x !== frI(d, 9)), `One repeating digit goes over 9: ${d}/9${frI(d, 9) !== `${d}/9` ? " = " + frI(d, 9) : ""}.`); },
      () => { let ab; do { ab = R(10, 98); } while (ab % 11 === 0); const s = String(ab); return txtQ(`Write 0.${s}${s}${s}… as a fraction in simplest form.`, frI(ab, 99), [`${ab}/100`, frI(ab, 9) === frI(ab, 99) ? `${ab}/999` : frI(ab, 9), `${ab}/10`].filter(x => x !== frI(ab, 99)), `Two repeating digits go over 99: ${ab}/99${frI(ab, 99) !== `${ab}/99` ? " = " + frI(ab, 99) : ""}.`); },
      () => { const [n, d] = P([[3, 8], [9, 20], [1, 8], [7, 25], [5, 16], [3, 40]]); return txtQ(`Write ${N(n / d)} as a fraction in simplest form.`, `${n}/${d}`, [`${n}/${d * 2}`, `${n + 1}/${d}`, `1/${Math.round(d / n)}`].filter(x => x !== `${n}/${d}`), (() => { const dp = String(N(n / d)).split(".")[1].length, den = Math.pow(10, dp); return `${N(n / d)} = ${Math.round(n / d * den)}/${den}, which simplifies to ${n}/${d}.`; })()); },
      () => { const [n, d, dec] = P(REC.filter(r => r[1] !== 6 && r[1] !== 12)); return txtQ(`Is ${n}/${d} a terminating or recurring decimal?`, "Recurring", ["Terminating", "Neither", "It's irrational"], `${n}/${d} = ${dec}, which repeats forever. It's still rational because it's a fraction.`); }
    ] });

  add({ id: "m8n4", unit: "Number", code: "VC2M8N04", icon: "➖", title: "Operations with integers and rational numbers",
    learn: ["Multiplying and dividing integers", "Order of operations with negatives", "Calculating with negative fractions and decimals", "Estimating answers"],
    html: `<h3>Sign rules</h3><table class="tbtable"><tr><th>Same signs</th><td>positive</td><td>(−4) × (−3) = 12 &nbsp; (−20) ÷ (−5) = 4</td></tr><tr><th>Different signs</th><td>negative</td><td>(−4) × 3 = −12 &nbsp; 20 ÷ (−5) = −4</td></tr></table>
      <h3>Order of operations</h3><p>BODMAS still applies: <code>−3 + 4 × (−2) = −3 + (−8) = −11</code>.</p>
      <p>⚠️ Squaring a negative: <code>(−3)² = 9</code>, but <code>−3² = −9</code> because only the 3 is squared.</p>
      <h3>Negative fractions and decimals</h3>${eg("−1/2 + 3/4 = −2/4 + 3/4 = 1/4<br>(−2/3) × 3/4 = −6/12 = −1/2<br>−2.5 × 4 = −10")}
      <h3>Estimating</h3><p>Round first to check your answer: <code>49.8 × (−2.1) ≈ 50 × (−2) = −100</code>.</p>
      <div class="tip">💡 Work out the size of the answer first, then decide the sign.</div>`,
    gens: [
      () => { let a = R(2, 12) * (R(0, 1) ? 1 : -1), b = R(2, 12) * (R(0, 1) ? 1 : -1); if (a > 0 && b > 0) a = -a; return numQ(`${sgn(a)} × ${sgn(b)} = ?`, a * b, `${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(a * b)}. ${(a < 0) === (b < 0) ? "Same signs, so positive" : "Different signs, so negative"}: ${N(a * b)}.`, [-a * b, a + b, Math.abs(a) + Math.abs(b)], { allowNeg: true }); },
      () => { let q = R(2, 12) * (R(0, 1) ? 1 : -1), d = R(2, 9) * (R(0, 1) ? 1 : -1); if (q > 0 && d > 0) d = -d; const n = q * d; return numQ(`${sgn(n)} ÷ ${sgn(d)} = ?`, q, `${Math.abs(n)} ÷ ${Math.abs(d)} = ${Math.abs(q)}. ${(n < 0) === (d < 0) ? "Same signs, so positive" : "Different signs, so negative"}: ${N(q)}.`, [-q, n - d, n * d], { allowNeg: true }); },
      () => { const a = R(1, 10), b = R(2, 6), c = -R(2, 6); const ans = -a + b * c; return numQ(`−${a} + ${b} × (${N(c)}) = ?`, ans, `Multiply first: ${b} × (${N(c)}) = ${N(b * c)}. Then −${a} + (${N(b * c)}) = ${N(ans)}.`, [(-a + b) * c, -a - b - c, -ans], { allowNeg: true }); },
      () => { const n = R(2, 9), neg = R(0, 1); return numQ(neg ? `What is (−${n})²?` : `What is −${n}²?`, neg ? n * n : -n * n, neg ? `(−${n})² = (−${n}) × (−${n}) = ${n * n}.` : `Only the ${n} is squared: −(${n} × ${n}) = −${n * n}.`, [neg ? -n * n : n * n, -2 * n, 2 * n], { allowNeg: true }); },
      () => { const [b, d] = P([[2, 4], [3, 6], [2, 6], [4, 8], [3, 4], [2, 3]]); const a = R(1, b - 1), c = R(1, d - 1); return txtQ(`−${a}/${b} + ${c}/${d} = ?`, fr(-a * d + c * b, b * d), [fr(a * d + c * b, b * d), fr(-a * d - c * b, b * d), fr(c - a, d - b || 1)].filter(x => x !== fr(-a * d + c * b, b * d)), `Common denominator ${b * d}: −${a * d}/${b * d} + ${c * b}/${b * d} = ${fr(-a * d + c * b, b * d)}.`); },
      () => { const x = R(11, 49) / 10, k = R(2, 9); return numQ(`−${N(x)} × ${k} = ?`, -x * k, `${N(x)} × ${k} = ${N(x * k)}, and a negative × positive is negative: −${N(x * k)}.`, [x * k, -x * k / 10, -(x + k)], { allowNeg: true, allowDec: true, step: 0.5 }); },
      () => { const a = R(2, 9) * 10 + P([-0.2, 0.1, 0.3, -0.1]), b = R(2, 6) + P([0.1, -0.1, 0.2]); const est = Math.round(a / 10) * 10 * -Math.round(b);
        return numQ(`Estimate ${N(a)} × (−${N(b)}).`, est, `${N(a)} ≈ ${Math.round(a / 10) * 10} and ${N(b)} ≈ ${Math.round(b)}, so the answer is about ${N(est)}.`, [-est, est * 10, est / 10], { allowNeg: true, step: 10 }); }
    ] });

  add({ id: "m8n5", unit: "Number", code: "VC2M8N05", icon: "📊", title: "Percentage increase, decrease and error",
    learn: ["Percentage increase and decrease", "Using multipliers", "Finding the original amount", "Percentage error"],
    html: `<h3>Percentage change</h3>${eg("percentage change = change ÷ original × 100%<br>A price goes from $40 to $50: change = $10, so 10 ÷ 40 × 100 = <b>25% increase</b>")}
      <h3>Multipliers</h3><table class="tbtable"><tr><th>Increase by 15%</th><td>× 1.15</td></tr><tr><th>Decrease by 15%</th><td>× 0.85</td></tr><tr><th>Increase by 100%</th><td>× 2 (doubles!)</td></tr></table>
      <h3>Finding the original</h3><p>After a 20% discount, a shirt costs $40. The new price is 80% of the original, so the original was <code>40 ÷ 0.8 = $50</code>.</p>
      <h3>Percentage error</h3><p>How far a measurement or estimate is from the real value:</p>${eg("percentage error = |measured − actual| ÷ actual × 100%<br>You estimate 48 jellybeans; there are 50. Error = 2 ÷ 50 × 100 = <b>4%</b>")}
      <div class="tip">💡 Always divide by the ORIGINAL (or actual) value, not the new one.</div>`,
    gens: [
      () => { const p = P([5, 10, 20, 25, 40, 50, 75, 100]), o = R(1, 10) * 20, n = o * (1 + p / 100); return numQ(`A price rises from $${o} to $${N(n)}. What is the percentage increase?`, p, `Change: $${N(n - o)}. ${N(n - o)} ÷ ${o} × 100 = ${p}%.`, [Math.round((n - o) / n * 100), n - o, p + 10], { fmt: x => N(x) + "%", step: 5 }); },
      () => { const p = P([5, 10, 20, 25, 40, 50, 60]), o = R(1, 10) * 20, n = o * (1 - p / 100); return numQ(`A team's crowd falls from ${o * 10} to ${N(n * 10)}. What is the percentage decrease?`, p, `Change: ${N((o - n) * 10)}. ${N((o - n) * 10)} ÷ ${o * 10} × 100 = ${p}%.`, [Math.round((o - n) / n * 100), p + 10, 100 - p], { fmt: x => N(x) + "%", step: 5 }); },
      () => { const p = P([10, 15, 20, 25, 30, 40]), o = R(2, 30) * 10, up = R(0, 1) === 1; const n = up ? o * (1 + p / 100) : o * (1 - p / 100);
        return numQ(`${up ? "Increase" : "Decrease"} $${o} by ${p}%.`, n, `Multiplier: × ${N(up ? 1 + p / 100 : 1 - p / 100)}. $${o} × ${N(up ? 1 + p / 100 : 1 - p / 100)} = ${money(n)}.`, [up ? o * (1 - p / 100) : o * (1 + p / 100), o * p / 100, o + (up ? p : -p)], { fmt: money, step: 5 }); },
      () => { const p = P([10, 20, 25, 40, 50]), orig = R(2, 20) * 10, sale = orig * (1 - p / 100); return numQ(`After a ${p}% discount, a hoodie costs ${money(sale)}. What was the original price?`, orig, `The sale price is ${100 - p}% of the original: ${money(sale)} ÷ ${N(1 - p / 100)} = ${money(orig)}.`, [sale * (1 + p / 100), sale + p, sale / (p / 100)], { fmt: money, step: 5 }); },
      () => { const A = P([20, 25, 40, 50, 80, 100, 200]); let d; do { d = R(1, Math.round(A / 4)); } while (!Number.isInteger(d / A * 100) || d / A * 100 > 30); const M = R(0, 1) ? A + d : A - d; const e = d / A * 100;
        return numQ(`You estimate ${M} lollies in a jar. There are actually ${A}. What is your percentage error?`, e, `|${M} − ${A}| = ${d}. ${d} ÷ ${A} × 100 = ${N(e)}%.`, [Math.round(d / M * 1000) / 10, d, e * 2], { fmt: x => N(x) + "%", allowDec: true, step: 1 }); },
      () => { const p = P([5, 12, 15, 35, 60, 150]); return txtQ(`What single multiplier increases an amount by ${p}%?`, `× ${N(1 + p / 100)}`, [`× ${N(p / 100)}`, `× ${N(1 - p / 100 > 0 ? 1 - p / 100 : 0.5)}`, `× ${p}`], `100% + ${p}% = ${100 + p}%, so multiply by ${N(1 + p / 100)}.`); }
    ] });

  add({ id: "m8n6", unit: "Number", code: "VC2M8N06", icon: "💰", title: "Profit, loss and financial maths",
    learn: ["Profit and loss", "Profit as a percentage of cost", "Pricing to make a profit, and GST", "Break-even points"],
    html: `<h3>Profit and loss</h3>${eg("profit = selling price − cost price<br>If the answer is negative, it's a <b>loss</b>.")}
      <h3>Percentage profit</h3><p>Usually calculated on the <b>cost price</b>: <code>profit ÷ cost × 100%</code>. Buy a bundle for $2 and sell it for $3: profit $1, so 1 ÷ 2 × 100 = <b>50% profit</b>.</p>
      <h3>Setting a price</h3><p>For a 40% profit on a $15 item: <code>15 × 1.4 = $21</code>.</p>
      <h3>GST</h3><p>In Australia, the <b>Goods and Services Tax</b> is <b>10%</b> on most goods and services. A price of $50 before GST becomes <code>50 × 1.1 = $55</code>.</p>
      <h3>Break-even</h3><p>A business <b>breaks even</b> when income equals costs. If a stall costs $30 to run and each item makes $2 profit, you need <code>30 ÷ 2 = 15</code> sales to break even.</p>
      <div class="tip">💡 Revenue is ALL the money coming in. Profit is what's left after costs.</div>`,
    gens: [
      () => { const c = R(5, 80), s = c + R(-20, 40); return txtQ(`Something costs $${c} to make and sells for $${s}. What's the result?`, s >= c ? (s === c ? "Break even ($0)" : `$${s - c} profit`) : `$${c - s} loss`, s >= c ? [`$${s - c} loss`, `$${s + c} profit`, `$${c} profit`] : [`$${c - s} profit`, `$${c + s} loss`, `$${s} profit`], `Selling price − cost = $${s} − $${c} = ${s - c >= 0 ? "$" + (s - c) : "−$" + (c - s)}.`); },
      () => { const c = P([2, 4, 5, 10, 20, 25, 40]), p = P([10, 20, 25, 50, 75, 100]), s = c * (1 + p / 100); return numQ(`You buy a bundle for $${c} and sell it for ${money(s)}. What is the percentage profit on cost?`, p, `Profit: ${money(s - c)}. ${money(s - c)} ÷ $${c} × 100 = ${p}%.`, [Math.round((s - c) / s * 100), p / 2, (s - c) * 10], { fmt: x => N(x) + "%", step: 5 }); },
      () => { const c = R(2, 30) * 5, p = P([20, 25, 40, 50, 60]); return numQ(`An item costs $${c}. What price gives a ${p}% profit?`, c * (1 + p / 100), `$${c} × ${N(1 + p / 100)} = ${money(c * (1 + p / 100))}.`, [c + p, c * p / 100, c * (1 - p / 100)], { fmt: money, step: 5 }); },
      () => { const x = R(2, 40) * 5; return numQ(`A pair of boots costs $${x} before GST. What is the price including 10% GST?`, x * 1.1, `$${x} × 1.1 = ${money(x * 1.1)}.`, [x + 10, x * 0.9, x * 1.01], { fmt: money, step: 2 }); },
      () => { const pr = R(2, 5), n = R(5, 40), F = pr * n; return numQ(`A school stall costs $${F} to set up. Each item sold makes $${pr} profit. How many items must be sold to break even?`, n, `$${F} ÷ $${pr} = ${n} items.`, [F * pr, F - pr, n + pr]); },
      () => { const cost = P([1, 1.5, 2]), price = cost + P([1, 1.5, 2]), n = R(20, 80); return numQ(`Candy bundles cost ${money(cost)} each to make and sell for ${money(price)}. You sell ${n}. What is your total profit?`, (price - cost) * n, `Profit per bundle: ${money(price - cost)}. × ${n} = ${money((price - cost) * n)}.`, [price * n, cost * n, (price + cost) * n], { fmt: money, step: 5 }); }
    ] });

  /* ===================== ALGEBRA ===================== */
  add({ id: "m8a1", unit: "Algebra", code: "VC2M8A01", icon: "🧩", title: "Expanding, factorising and simplifying",
    learn: ["Expanding brackets with negatives", "Expanding and simplifying", "Factorising using the HCF", "Multiplying and dividing algebraic terms"],
    html: `<h3>Expanding with negatives</h3>${eg("−3(2x − 5) = −6x + 15 &nbsp; (−3 × −5 = +15)")}
      <h3>Expand, then collect like terms</h3>${eg("2(x + 3) + 4(x − 1) = 2x + 6 + 4x − 4 = 6x + 2")}
      <h3>Factorising</h3><p>Factorising is the opposite of expanding: take out the <b>highest common factor</b>.</p>${eg("6x + 9 = 3(2x + 3)<br>10a − 15 = 5(2a − 3)<br>x² + 4x = x(x + 4)")}
      <h3>Multiplying and dividing terms</h3>${eg("3a × 4b = 12ab &nbsp;·&nbsp; 2x × 5x = 10x² &nbsp;·&nbsp; 12xy ÷ 4x = 3y")}
      <div class="tip">💡 Check a factorisation by expanding it again. You should get back to where you started.</div>`,
    gens: [
      () => { const a = -R(2, 6), b = R(2, 6), c = R(1, 9) * (R(0, 1) ? 1 : -1), v = P(["x", "a", "m"]); return txtQ(`Expand ${N(a)}(${lin(b, c, v)}).`, lin(a * b, a * c, v), [lin(a * b, -a * c, v), lin(a * b, c, v), lin(-a * b, a * c, v)].filter(x => x !== lin(a * b, a * c, v)), `Multiply every term by ${N(a)}: ${N(a)} × ${b}${v} = ${N(a * b)}${v}, and ${N(a)} × ${N(c)} = ${N(a * c)}.`); },
      () => { const p = R(2, 5), b = R(1, 6), q = R(2, 5), d = -R(1, 6), v = "x"; return txtQ(`Expand and simplify ${p}(x + ${b}) + ${q}(x − ${-d}).`, lin(p + q, p * b + q * d, v), [lin(p + q, p * b - q * d, v), lin(p * q, p * b + q * d, v), lin(p + q, b + d, v), lin(p + q, p * b + q * d + 2, v), lin(p + q + 1, p * b + q * d, v)].filter((x, i, a) => x !== lin(p + q, p * b + q * d, v) && a.indexOf(x) === i), `${p}x + ${p * b} + ${q}x − ${-q * d} = ${lin(p + q, p * b + q * d, v)}.`); },
      () => { let k, a, b; do { k = R(2, 9); a = R(1, 7); b = R(1, 9); } while (gcd(a, b) !== 1 || a === 1 && b === 1); const v = P(["x", "a", "y"]); const neg = R(0, 1) === 1;
        const expr = `${N(k * a)}${v} ${neg ? "−" : "+"} ${k * b}`, ans = `${k}(${term(a, v)} ${neg ? "−" : "+"} ${b})`;
        return txtQ(`Factorise ${expr}.`, ans, [`${k * a}(${v} ${neg ? "−" : "+"} ${b})`, `${k}(${term(a, v)} ${neg ? "+" : "−"} ${b})`, k % 2 === 0 && k > 2 ? `2(${term(k * a / 2, v)} ${neg ? "−" : "+"} ${k * b / 2})` : `${k}${v}(${a} ${neg ? "−" : "+"} ${b})`, `${k}(${term(a, v)} ${neg ? "−" : "+"} ${k * b})`, `${k * b}(${term(a, v)} ${neg ? "−" : "+"} 1)`].filter((x, i, a) => x !== ans && a.indexOf(x) === i), `The HCF of ${k * a} and ${k * b} is ${k}: ${expr} = ${ans}.`); },
      () => { const a = R(2, 9), b = R(2, 9), x = P(["a", "x", "m"]), y = P(["b", "y", "n"]); return txtQ(`Simplify ${a}${x} × ${b}${y}.`, `${a * b}${x}${y}`, [`${a + b}${x}${y}`, `${a * b}${x} + ${y}`, `${a}${b}${x}${y}`].filter(s => s !== `${a * b}${x}${y}`), `Multiply the numbers (${a} × ${b} = ${a * b}) and write the letters together: ${a * b}${x}${y}.`); },
      () => { const a = R(2, 6), b = R(2, 6); return txtQ(`Simplify ${a}x × ${b}x.`, `${a * b}x²`, [`${a * b}x`, `${a + b}x²`, `${a * b}x + x`], `${a} × ${b} = ${a * b}, and x × x = x², so ${a * b}x².`); },
      () => { const k = R(2, 6), m = R(2, 6); return txtQ(`Simplify ${k * m}xy ÷ ${k}x.`, term(m, "y"), [`${m}xy`, `${k * m - k}y`, `${m}x`], `${k * m} ÷ ${k} = ${m}, and xy ÷ x = y, so ${term(m, "y")}.`); },
      () => { const a = R(2, 9), b = -R(2, 9), c = R(1, 9); return txtQ(`Simplify ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}.`, lin(a + b, c), [lin(a - b, c), lin(a + b + c, 0), lin(a + b, -c)].filter(x => x !== lin(a + b, c)), `${a}x − ${-b}x = ${lin(a + b, 0)}, so the answer is ${lin(a + b, c)}.`); }
    ] });

  add({ id: "m8a2", unit: "Algebra", code: "VC2M8A02", icon: "⚖️", title: "Linear equations",
    learn: ["Equations with the variable on both sides", "Equations with brackets", "Equations with negative and fraction solutions", "Turning word problems into equations"],
    html: `<h3>Variable on both sides</h3>${eg("5x + 3 = 2x + 15<br>Subtract 2x from both sides: 3x + 3 = 15<br>Subtract 3: 3x = 12<br>Divide by 3: x = 4")}
      <h3>Brackets</h3>${eg("3(x + 2) = 21<br>Expand: 3x + 6 = 21 → 3x = 15 → x = 5<br>(Or divide both sides by 3 first: x + 2 = 7 → x = 5)")}
      <h3>Fractions</h3>${eg("x/4 + 3 = 7 → x/4 = 4 → x = 16")}
      <h3>Answers can be negative</h3>${eg("x + 9 = 4 → x = −5")}
      <h3>Word problems</h3><p>"Three times a number, plus 4, equals the number plus 18" becomes <code>3n + 4 = n + 18</code>, so <code>2n = 14</code> and <code>n = 7</code>.</p>
      <div class="tip">💡 Get all the x terms on the side with MORE x's, so you don't end up with negatives.</div>`,
    gens: [
      () => { const x = R(-5, 12), c = R(1, 5), a = c + R(1, 5), b = R(-10, 15), d = a * x + b - c * x; return numQ(`Solve ${lin(a, b)} = ${lin(c, d)}.`, x, `Subtract ${term(c, "x")} from both sides: ${lin(a - c, b)} = ${N(d)}. Then ${lin(a - c, 0)} = ${N(d - b)}, so x = ${N(x)}.`, [-x, (d - b) / (a + c), d - b], { allowNeg: true }); },
      () => { const x = R(-4, 10), a = R(2, 6), b = R(1, 8) * (R(0, 1) ? 1 : -1), c = a * (x + b); return numQ(`Solve ${a}(${lin(1, b)}) = ${N(c)}.`, x, `Divide by ${a}: ${lin(1, b)} = ${N(c / a)}. Then x = ${N(x)}.`, [c / a + b, c - b, x + 2 * b], { allowNeg: true }); },
      () => { const a = R(5, 20), b = R(1, a - 1); return numQ(`Solve x + ${a} = ${b}.`, b - a, `Subtract ${a}: x = ${b} − ${a} = ${N(b - a)}.`, [a - b, a + b, b], { allowNeg: true }); },
      () => { const a = R(2, 6), b = R(1, 9), x = a * R(1, 8), c = x / a + b; return numQ(`Solve x/${a} + ${b} = ${c}.`, x, `Subtract ${b}: x/${a} = ${c - b}. Multiply by ${a}: x = ${x}.`, [(c - b) / a, c * a - b, (c + b) * a]); },
      () => { const n = R(2, 12), k = R(2, 5), b = R(1, 10), c = n * k + b - n; return numQ(`${k === 2 ? "Twice" : ["", "", "", "Three times", "Four times", "Five times"][k]} a number, plus ${b}, equals the number plus ${c}. What is the number?`, n, `${k}n + ${b} = n + ${c} → ${term(k - 1, "n")} = ${c - b} → n = ${n}.`, [(c - b) / k, c - b, n + 1], { allowDec: false }); },
      () => { const x = R(-6, 6), a = -R(2, 5), b = R(1, 10), c = a * x + b; return numQ(`Solve ${lin(a, b)} = ${N(c)}.`, x, `Subtract ${b}: ${lin(a, 0)} = ${N(c - b)}. Divide by ${N(a)}: x = ${N(x)}.`, [-x, (c + b) / a, c - b], { allowNeg: true }); }
    ] });

  add({ id: "m8a3", unit: "Algebra", code: "VC2M8A02", icon: "↔️", title: "Linear inequalities",
    learn: ["Inequality symbols", "Showing inequalities on a number line", "Solving one-step and two-step inequalities", "Flipping the sign when multiplying or dividing by a negative"],
    html: `<h3>Symbols</h3><table class="tbtable"><tr><th>&gt;</th><td>greater than</td></tr><tr><th>&lt;</th><td>less than</td></tr><tr><th>≥</th><td>greater than or equal to</td></tr><tr><th>≤</th><td>less than or equal to</td></tr></table>
      <h3>Number lines</h3><p>An <b>open circle</b> ○ means the number is <b>not included</b> (&gt; or &lt;). A <b>closed circle</b> ● means it <b>is included</b> (≥ or ≤). The arrow shows which way the solutions go.</p>
      <h3>Solving</h3><p>Solve inequalities like equations, with one big exception:</p>${eg("2x + 1 &lt; 9 → 2x &lt; 8 → x &lt; 4")}
      <p>⚠️ When you <b>multiply or divide by a negative</b>, <b>flip the inequality sign</b>:</p>${eg("−3x &gt; 12 → x &lt; −4 &nbsp;(divided by −3, so &gt; becomes &lt;)")}
      <p>Check: try x = −5. Is −3 × (−5) = 15 &gt; 12? Yes ✓</p>
      <div class="tip">💡 An inequality has many solutions. x &lt; 4 includes 3, 0, −100 and 3.99.</div>`,
    gens: [
      () => { const a = R(1, 12), b = a + R(-5, 10), s = P([">", "<", "≥", "≤"]); return txtQ(`Solve x + ${a} ${s} ${b}.`, `x ${s} ${N(b - a)}`, [`x ${s} ${N(b + a)}`, `x ${{ ">": "<", "<": ">", "≥": "≤", "≤": "≥" }[s]} ${N(b - a)}`, `x = ${N(b - a)}`], `Subtract ${a} from both sides: x ${s} ${N(b - a)}.`); },
      () => { const a = R(2, 9), x = R(-4, 10), s = P([">", "<", "≥", "≤"]); return txtQ(`Solve ${a}x ${s} ${N(a * x)}.`, `x ${s} ${N(x)}`, [`x ${s} ${N(a * x - a)}`, `x ${{ ">": "<", "<": ">", "≥": "≤", "≤": "≥" }[s]} ${N(x)}`, `x ${s} ${N(a * x * a)}`], `Divide both sides by ${a} (positive, so the sign stays): x ${s} ${N(x)}.`); },
      () => { const a = R(2, 6), x = R(-5, 5) || 2, s = P([">", "<"]); const flip = { ">": "<", "<": ">" }[s]; return txtQ(`Solve −${a}x ${s} ${N(-a * x)}.`, `x ${flip} ${N(x)}`, [`x ${s} ${N(x)}`, `x ${flip} ${N(-x)}`, `x ${s} ${N(-x)}`], `Divide both sides by −${a}. Dividing by a negative flips the sign: x ${flip} ${N(x)}.`); },
      () => { const a = R(2, 5), b = R(1, 9), lim = R(1, 8), c = a * lim + b; const good = R(lim - 6, lim - 1); return txtQ(`Which value of x satisfies ${a}x + ${b} < ${c}?`, N(good), [N(lim), N(lim + 1), N(lim + R(2, 5))], `${a}x + ${b} < ${c} → ${a}x < ${c - b} → x < ${lim}. Only ${N(good)} is less than ${lim}.`); },
      () => { const n = R(-5, 8), closed = R(0, 1) === 1, right = R(0, 1) === 1; const sym = right ? (closed ? "≥" : ">") : (closed ? "≤" : "<");
        return txtQ(`A number line has a${closed ? " closed (filled)" : "n open"} circle at ${N(n)} with an arrow pointing ${right ? "right" : "left"}. What inequality does it show?`, `x ${sym} ${N(n)}`, [`x ${right ? (closed ? ">" : "≥") : (closed ? "<" : "≤")} ${N(n)}`, `x ${right ? (closed ? "≤" : "<") : (closed ? "≥" : ">")} ${N(n)}`, `x = ${N(n)}`], `${closed ? "Closed means included (≥ or ≤)" : "Open means not included (> or <)"}, and pointing ${right ? "right means greater" : "left means less"}.`); }
    ] });

  add({ id: "m8a4", unit: "Algebra", code: "VC2M8A02 · VC2M8A03 · VC2M8A05", icon: "📈", title: "Linear graphs and modelling",
    learn: ["Gradient and y-intercept", "The equation y = mx + c", "Finding the gradient between two points", "Using linear models for real problems"],
    html: `<h3>y = mx + c</h3><p>Every straight-line graph can be written as <code>y = mx + c</code>.</p><ul><li><b>m</b> is the <b>gradient</b> (steepness): rise ÷ run</li><li><b>c</b> is the <b>y-intercept</b>: where the line crosses the y-axis</li></ul>
      ${figLine(2, -1)}<p style="text-align:center">y = 2x − 1: gradient 2, y-intercept −1</p>
      <h3>Positive and negative gradients</h3><p>A <b>positive</b> gradient goes <b>up</b> from left to right. A <b>negative</b> gradient goes <b>down</b>. A gradient of 0 is flat (horizontal).</p>
      <h3>Gradient between two points</h3>${eg("From (1, 3) to (4, 9): rise = 9 − 3 = 6, run = 4 − 1 = 3, gradient = 6 ÷ 3 = 2")}
      <h3>Linear models</h3><p>A taxi charges $4 plus $2 per km. Cost: <code>C = 2d + 4</code>. The <b>$2 per km</b> is the gradient (rate) and <b>$4</b> is the starting value (intercept). For 7 km: <code>C = 2 × 7 + 4 = $18</code>.</p>
      <div class="tip">💡 To check if a point is on a line, substitute its x into the equation and see if you get its y.</div>`,
    gens: [
      () => { const m = R(-4, 5) || 3, c = R(-6, 6); const eq = `y = ${lin(m, c)}`; return numQ(`What is the gradient of ${eq}?`, m, `In y = mx + c, the gradient is the number in front of x: ${N(m)}.`, [c, -m, m + c], { allowNeg: true }); },
      () => { const m = R(-4, 5) || 2, c = R(-6, 6) || 3; const eq = `y = ${lin(m, c)}`; return numQ(`What is the y-intercept of ${eq}?`, c, `In y = mx + c, the y-intercept is the constant: ${N(c)}.`, [m, -c, m + c], { allowNeg: true }); },
      () => { const m = R(-3, 4) || 2, x1 = R(-3, 2), run = R(1, 4), y1 = R(-4, 4), x2 = x1 + run, y2 = y1 + m * run; return numQ(`What is the gradient of the line through ${pt(x1, y1)} and ${pt(x2, y2)}?`, m, `Rise = ${N(y2)} − ${sgn(y1)} = ${N(y2 - y1)}. Run = ${N(x2)} − ${sgn(x1)} = ${run}. Gradient = ${N(y2 - y1)} ÷ ${run} = ${N(m)}.`, [m + 1, y2 - y1, -m], { allowNeg: true }); },
      () => { const m = R(-3, 3) || 1, c = R(-4, 4), x = R(-3, 3); const y = m * x + c; return txtQ(`Which point lies on the line y = ${lin(m, c)}?`, pt(x, y), [pt(x, y + 1), pt(x, y - 2), pt(y, x)].filter(p => p !== pt(x, y)), `Substitute x = ${N(x)}: y = ${N(m)} × ${sgn(x)} ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = ${N(y)}.`); },
      () => { const m = R(-4, 5) || 3, c = R(-6, 6) || -2; return txtQ(`Which equation has a gradient of ${N(m)} and a y-intercept of ${N(c)}?`, `y = ${lin(m, c)}`, [`y = ${lin(c, m)}`, `y = ${lin(-m, c)}`, `y = ${lin(m, -c)}`].filter(x => x !== `y = ${lin(m, c)}`), `y = mx + c with m = ${N(m)} and c = ${N(c)}.`); },
      () => { const m = P([-3, -2, -1, 1, 2, 3]), c = R(-3, 3); return txtQ("What is the equation of this line?", `y = ${lin(m, c)}`, [`y = ${lin(-m, c)}`, `y = ${lin(m, -c || 1)}`, `y = ${lin(c || 2, m)}`].filter(x => x !== `y = ${lin(m, c)}`), `It crosses the y-axis at ${N(c)}, and goes ${m > 0 ? "up" : "down"} ${Math.abs(m)} for every 1 across, so y = ${lin(m, c)}.`, figLine(m, c)); },
      () => { const rate = R(2, 6), base = R(3, 10), d = R(3, 15); return numQ(`A taxi charges $${base} plus $${rate} per km. Using C = ${rate}d + ${base}, what does a ${d} km trip cost?`, rate * d + base, `C = ${rate} × ${d} + ${base} = $${rate * d + base}.`, [(rate + base) * d, rate * d, rate + base + d], { fmt: x => "$" + N(x) }); },
      () => { const rate = R(5, 15), fixed = R(10, 50) ; return txtQ(`A bike hire company charges $${fixed} plus $${rate} per hour. Which rule gives the cost C for h hours?`, `C = ${rate}h + ${fixed}`, [`C = ${fixed}h + ${rate}`, `C = ${rate + fixed}h`, `C = ${rate}(h + ${fixed})`], `The per-hour rate (${rate}) is the gradient and the fixed charge (${fixed}) is the intercept.`); }
    ] });

  add({ id: "m8a5", unit: "Algebra", code: "VC2M8A04", icon: "🛠️", title: "Algorithms and checking for errors",
    learn: ["Following algorithms step by step", "Finding the error in a worked solution", "Checking answers by substitution", "Testing with different values"],
    html: `<h3>Algorithms</h3><p>An <b>algorithm</b> is a precise list of steps. Computers follow them, and so do you every time you solve an equation.</p>
      ${eg("Start with n. If n is even, halve it. If n is odd, multiply by 3 and add 1. Repeat.<br>Start at 6: 6 → 3 → 10 → 5 → 16 → …")}
      <h3>Finding errors</h3><p>When a worked solution goes wrong, check each step in order and find the <b>first</b> line that doesn't follow from the one before.</p>
      ${steps(["3x + 5 = 20", "3x = 25 ❌ (should subtract 5, giving 15)", "x = 25/3"])}
      <h3>Checking</h3><p>The best way to check a solution is <b>substitution</b>: put the answer back into the original equation.</p>${eg("Is x = 4 a solution of 2x + 3 = 11? 2 × 4 + 3 = 11 ✓")}
      <h3>Testing</h3><p>To test a rule like "a(b + c) = ab + c", try numbers: a = 2, b = 3, c = 4 gives 14 on the left but 10 on the right, so the rule is wrong.</p>
      <div class="tip">💡 Most errors come from signs (+/−) and forgetting to multiply every term.</div>`,
    gens: [
      () => { const a = R(2, 6), x = R(2, 9), b = R(1, 12), c = a * x + b, k = R(1, 3); const good = [`${a}x + ${b} = ${c}`, `${a}x = ${c - b}`, `x = ${x}`]; const bad = good.slice();
        if (k === 1) { bad[1] = `${a}x = ${c + b}`; bad[2] = `x = ${N((c + b) / a)}`; } else if (k === 2) { bad[2] = `x = ${(c - b) * a}`; } else { bad[1] = `${a}x = ${c - b}`; bad[2] = `x = ${x}`; }
        const lines = bad.slice(1).map((l, i) => `Step ${i + 1}: ${l}`);
        if (k === 3) return txtQ(`Sam solved ${good[0]}. Which step contains the first mistake?`, "There is no mistake", ["Step 1", "Step 2", "Both steps"], `Step 1: subtract ${b} → ${a}x = ${c - b}. Step 2: divide by ${a} → x = ${x}. Check: ${a} × ${x} + ${b} = ${c} ✓`, steps(lines));
        return txtQ(`Sam solved ${good[0]}. Which step contains the first mistake?`, `Step ${k}`, [`Step ${3 - k}`, "There is no mistake", "Both steps"], k === 1 ? `Step 1 should subtract ${b}, giving ${a}x = ${c - b}, not add it.` : `Step 2 should divide by ${a}, giving x = ${x}, not multiply.`, steps(lines)); },
      () => { const a = R(2, 9), b = R(1, 9); return txtQ(`Jay expanded ${a}(x − ${b}) and got ${a}x − ${b}. What went wrong?`, `He didn't multiply ${b} by ${a}`, ["Nothing, it's correct", "He should have added instead", `He multiplied x by ${b}`], `Every term must be multiplied: ${a}(x − ${b}) = ${a}x − ${a * b}.`); },
      () => { let n = R(3, 12); const start = n, seq = [n]; for (let i = 0; i < 3; i++) { n = n % 2 === 0 ? n / 2 : 3 * n + 1; seq.push(n); }
        return numQ(`Algorithm: if n is even, halve it; if n is odd, multiply by 3 and add 1. Start at ${start}. What number do you have after 3 steps?`, seq[3], `${seq.join(" → ")}`, [seq[2], seq[3] * 2, seq[3] + 1]); },
      () => { const a = R(2, 6), x = R(2, 9), b = R(1, 9), c = a * x + b; return txtQ(`What is the best way to check that x = ${x} solves ${a}x + ${b} = ${c}?`, `Substitute x = ${x}: ${a} × ${x} + ${b} = ${c} ✓`, ["Ask a friend", `Check that ${x} is a whole number`, "Solve it a completely different way without checking"], "Substituting the answer back into the original equation is the most reliable check."); },
      () => { const a = R(2, 5), b = R(2, 5), c = R(2, 5); return txtQ(`Test the rule "a(b + c) = ab + c" with a = ${a}, b = ${b}, c = ${c}. What do you find?`, `The rule is wrong: ${a * (b + c)} ≠ ${a * b + c}`, [`The rule works: both sides equal ${a * (b + c)}`, "You can't test rules with numbers", `The rule works: both sides equal ${a * b + c}`], `Left: ${a}(${b} + ${c}) = ${a * (b + c)}. Right: ${a} × ${b} + ${c} = ${a * b + c}. They're different, so the rule is false.`); }
    ] });

  /* ===================== MEASUREMENT ===================== */
  add({ id: "m8m1", unit: "Measurement", code: "VC2M8M01", icon: "📐", title: "Area and perimeter of composite shapes",
    learn: ["Area of trapeziums", "Area of rhombuses and kites", "Area of composite shapes", "Perimeter of composite shapes"],
    html: `<h3>Trapezium</h3>${figTrap(6, 10, 4)}${eg("A = ½ × (a + b) × h = ½ × (6 + 10) × 4 = 32 cm²")}<p>a and b are the two parallel sides; h is the perpendicular height.</p>
      <h3>Rhombus and kite</h3>${figKite(10, 6)}${eg("A = ½ × x × y (the two diagonals) = ½ × 10 × 6 = 30 cm²")}
      <h3>Composite shapes</h3><p>Split the shape into rectangles, triangles and other shapes you know, then add the areas (or subtract a missing piece).</p>
      <h3>Perimeter</h3><p>Perimeter is the distance around the outside. Find any missing side lengths first. A handy trick: an L-shape has the <b>same perimeter</b> as the rectangle around it.</p>
      <div class="tip">💡 Write the formula first, then substitute. It earns marks and stops mistakes.</div>`,
    gens: [
      () => { let a = R(2, 12), b = R(3, 16), h = R(2, 10); if ((a + b) * h % 2) h++; return numQ("What is the area of this trapezium?", (a + b) * h / 2, `A = ½ × (${a} + ${b}) × ${h} = ${(a + b) * h / 2} cm².`, [(a + b) * h, a * b * h / 2, (a + b + h)], { fmt: unit("cm²"), fig: figTrap(a, b, h) }); },
      () => { let x = R(4, 16), y = R(3, 12); if (x * y % 2) x++; return numQ("What is the area of this kite?", x * y / 2, `A = ½ × ${x} × ${y} = ${x * y / 2} cm².`, [x * y, x + y, 2 * (x + y)], { fmt: unit("cm²"), fig: figKite(x, y) }); },
      () => { let x = R(4, 16), y = R(4, 16); if (x * y % 2) x++; return numQ(`A rhombus has diagonals of ${x} cm and ${y} cm. What is its area?`, x * y / 2, `A = ½ × ${x} × ${y} = ${x * y / 2} cm².`, [x * y, (x + y) * 2, x * y / 4], { fmt: unit("cm²") }); },
      () => { const L = R(8, 16), W = R(6, 12), a = R(2, L - 4), b = R(2, W - 3); return numQ(`An L-shape is made by cutting a ${a} cm × ${b} cm rectangle from the corner of a ${L} cm × ${W} cm rectangle. What is its perimeter?`, 2 * (L + W), `An L-shape has the same perimeter as its surrounding rectangle: 2 × (${L} + ${W}) = ${2 * (L + W)} cm.`, [2 * (L + W) - 2 * (a + b), L * W - a * b, 2 * (L + W) + 2 * (a + b)], { fmt: unit("cm"), fig: figL(L, W, a, b) }); },
      () => { const w = R(4, 12), l = R(5, 14); let h = R(2, 8); if (w * h % 2) h++; return numQ(`A shape is made of a ${l} cm × ${w} cm rectangle with a triangle on top. The triangle's base is ${w} cm and its height is ${h} cm. What is the total area?`, l * w + w * h / 2, `Rectangle: ${l} × ${w} = ${l * w}. Triangle: ½ × ${w} × ${h} = ${w * h / 2}. Total = ${l * w + w * h / 2} cm².`, [l * w + w * h, l * w, (l + h) * w], { fmt: unit("cm²") }); }
    ] });

  add({ id: "m8m2", unit: "Measurement", code: "VC2M8M03", icon: "⭕", title: "Area and circumference of circles",
    learn: ["Circumference: C = πd", "Area: A = πr²", "Using the diameter to find area", "Semicircles and quarter circles"],
    html: `<h3>Circumference</h3>${eg("C = π × d = 2 × π × r")}
      <h3>Area</h3>${eg("A = π × r²<br>r = 5 cm: A ≈ 3.14 × 25 = 78.5 cm²")}<p>Cut a circle into thin slices and rearrange them: they make a shape close to a rectangle with height r and length πr, so the area is πr × r = πr².</p>
      <h3>Watch out for the diameter</h3><p>If you're given the diameter, <b>halve it</b> first. A circle with d = 10 cm has r = 5 cm.</p>
      <h3>Parts of circles</h3><ul><li><b>Semicircle:</b> half the area: <code>½πr²</code></li><li><b>Quadrant</b> (quarter circle): <code>¼πr²</code></li></ul>
      <h3>Working backwards</h3><p>If A = 314 cm² (π ≈ 3.14): r² = 314 ÷ 3.14 = 100, so r = 10 cm.</p>
      <div class="tip">💡 Area units are squared (cm²). Circumference units aren't (cm).</div>`,
    gens: [
      () => { const r = R(2, 15); return numQ(`Using π ≈ 3.14, find the area of a circle with radius ${r} cm.`, 3.14 * r * r, `A = π × r² ≈ 3.14 × ${r}² = 3.14 × ${r * r} = ${N(3.14 * r * r)} cm².`, [3.14 * 2 * r, 3.14 * r, 3.14 * 4 * r * r], { fmt: unit("cm²"), step: 3.14 }); },
      () => { const r = R(2, 10), d = 2 * r; return numQ(`Using π ≈ 3.14, find the area of a circle with diameter ${d} cm.`, 3.14 * r * r, `Radius = ${d} ÷ 2 = ${r}. A ≈ 3.14 × ${r}² = ${N(3.14 * r * r)} cm².`, [3.14 * d * d, 3.14 * d, 3.14 * r * r * 2], { fmt: unit("cm²"), step: 3.14 }); },
      () => { const r = R(2, 12); return numQ(`Using π ≈ 3.14, find the area of a semicircle with radius ${r} cm.`, 3.14 * r * r / 2, `Half of π × r²: ½ × 3.14 × ${r * r} = ${N(3.14 * r * r / 2)} cm².`, [3.14 * r * r, 3.14 * r, 3.14 * r * r / 4], { fmt: unit("cm²"), step: 3.14 }); },
      () => { const r = R(2, 12) * 2; return numQ(`Using π ≈ 3.14, find the area of a quarter circle (quadrant) with radius ${r} cm.`, 3.14 * r * r / 4, `¼ × 3.14 × ${r}² = ¼ × ${N(3.14 * r * r)} = ${N(3.14 * r * r / 4)} cm².`, [3.14 * r * r / 2, 3.14 * r * r, 3.14 * r / 2], { fmt: unit("cm²"), step: 3.14 }); },
      () => { const d = R(3, 30); return numQ(`Using π ≈ 3.14, find the circumference of a circle with diameter ${d} m.`, 3.14 * d, `C = π × d ≈ 3.14 × ${d} = ${N(3.14 * d)} m.`, [3.14 * d * d / 4, 3.14 * d * 2, 3.14 * d / 2], { fmt: unit("m"), step: 3.14 }); },
      () => { const r = P([1, 2, 3, 4, 5, 10, 20]); return numQ(`A circle has an area of ${N(3.14 * r * r)} cm². Using π ≈ 3.14, what is its radius?`, r, `r² = ${N(3.14 * r * r)} ÷ 3.14 = ${r * r}, so r = ${r} cm.`, [r * r, 2 * r, r + 1], { fmt: unit("cm") }); }
    ] });

  add({ id: "m8m3", unit: "Measurement", code: "VC2M8M02", icon: "🥫", title: "Volume and capacity of prisms and cylinders",
    learn: ["V = area of base × height", "Prisms with triangle and trapezium cross-sections", "Volume of cylinders", "Converting between cm³, mL, L and m³"],
    html: `<h3>Any right prism</h3>${eg("V = A × h (area of the cross-section × height or length)")}
      <ul><li><b>Rectangular prism:</b> V = l × w × h</li><li><b>Triangular prism:</b> V = (½ × b × h) × length</li><li><b>Trapezium prism:</b> V = ½(a + b)h × length</li></ul>
      <h3>Cylinders</h3><p>A cylinder's cross-section is a circle:</p>${eg("V = π × r² × h<br>r = 3 cm, h = 10 cm: V ≈ 3.14 × 9 × 10 = 282.6 cm³")}
      <h3>Capacity conversions</h3><table class="tbtable"><tr><td>1 cm³ = 1 mL</td><td>1000 cm³ = 1 L</td><td>1 m³ = 1000 L</td></tr></table>
      <div class="tip">💡 A 1 m × 1 m × 1 m tank holds 1000 L. That's a lot of water!</div>`,
    gens: [
      () => { const r = R(1, 6), h = R(2, 15); return numQ(`Using π ≈ 3.14, find the volume of a cylinder with radius ${r} cm and height ${h} cm.`, 3.14 * r * r * h, `V = π × r² × h ≈ 3.14 × ${r * r} × ${h} = ${N(3.14 * r * r * h)} cm³.`, [3.14 * 2 * r * h, 3.14 * r * h, 3.14 * r * r], { fmt: unit("cm³"), step: 3.14 }); },
      () => { let a = R(2, 8), b = a + R(1, 6), h = R(2, 6), L = R(3, 12); if ((a + b) * h % 2) h++; const A = (a + b) * h / 2; return numQ(`A prism has a trapezium cross-section with parallel sides ${a} cm and ${b} cm and height ${h} cm. The prism is ${L} cm long. What is its volume?`, A * L, `Cross-section: ½ × (${a} + ${b}) × ${h} = ${A} cm². V = ${A} × ${L} = ${A * L} cm³.`, [(a + b) * h * L, A + L, a * b * h * L], { fmt: unit("cm³") }); },
      () => { const v = R(2, 9) * 1000 * P([1, 2, 5]); return txtQ(`How many litres is ${v} cm³?`, N(v / 1000) + " L", [N(v / 100) + " L", N(v) + " L", N(v / 10000) + " L"], `1000 cm³ = 1 L, so ${v} ÷ 1000 = ${N(v / 1000)} L.`); },
      () => { const m = R(2, 12); return txtQ(`A water tank holds ${m} m³. How many litres is that?`, N(m * 1000) + " L", [N(m * 100) + " L", N(m) + " L", N(m * 1000000) + " L"], `1 m³ = 1000 L, so ${m} × 1000 = ${N(m * 1000)} L.`); },
      () => { const l = R(2, 10), w = R(2, 8), h = R(2, 10); return numQ(`A box measures ${l} cm × ${w} cm × ${h} cm. How many mL of water could it hold?`, l * w * h, `V = ${l * w * h} cm³, and 1 cm³ = 1 mL, so ${l * w * h} mL.`, [l * w * h * 1000, l * w * h / 1000, l + w + h], { fmt: unit("mL") }); },
      () => { const b = R(2, 8) * 2, ht = R(3, 9), L = R(5, 20); return numQ(`A tent is a triangular prism. The triangle has base ${b} m and height ${ht} m, and the tent is ${L} m long. What is its volume?`, b * ht / 2 * L, `Cross-section: ½ × ${b} × ${ht} = ${b * ht / 2} m². V = ${b * ht / 2} × ${L} = ${b * ht / 2 * L} m³.`, [b * ht * L, b * ht / 2 + L, b + ht + L], { fmt: unit("m³") }); }
    ] });

  add({ id: "m8m4", unit: "Measurement", code: "VC2M8M04", icon: "🕒", title: "Time, duration and time zones",
    learn: ["12-hour and 24-hour time", "Calculating durations", "Time zones and UTC offsets", "Daylight saving"],
    html: `<h3>12-hour and 24-hour time</h3><table class="tbtable"><tr><th>12-hour</th><td>7:05 am</td><td>12:30 pm</td><td>3:45 pm</td><td>11:20 pm</td></tr><tr><th>24-hour</th><td>0705</td><td>1230</td><td>1545</td><td>2320</td></tr></table>
      <p>For pm times (except 12 pm), add 12 to the hours. Midnight is 0000.</p>
      <h3>Durations</h3><p>Count up in chunks: 9:40 am → 10:00 am (20 min) → 2:00 pm (4 h) → 2:15 pm (15 min). Total: <b>4 h 35 min</b>.</p>
      <h3>Time zones</h3><p>The world uses <b>UTC</b> (Coordinated Universal Time) as a reference. Each place has an offset.</p>
      <table class="tbtable"><tr><th>Hong Kong</th><td>UTC+8 (all year)</td></tr><tr><th>Perth</th><td>UTC+8 (all year)</td></tr><tr><th>Melbourne</th><td>UTC+10, or UTC+11 during daylight saving (October to April)</td></tr><tr><th>London</th><td>UTC+0, or UTC+1 in its summer</td></tr></table>
      ${eg("In December, Melbourne is UTC+11 and Hong Kong is UTC+8, so Hong Kong is 3 hours behind. 4:00 pm in Melbourne = 1:00 pm in Hong Kong.")}
      <div class="tip">💡 Going east, clocks go forward. Going west, clocks go back.</div>`,
    gens: [
      () => { const m = R(0, 23) * 60 + R(0, 11) * 5; return txtQ(`What is ${t24(m)} in 12-hour time?`, t12(m), [t12((m + 720) % 1440), t12((m + 60) % 1440), t12((m + 120) % 1440)].filter(x => x !== t12(m)), `${t24(m)} → ${t12(m)}.`); },
      () => { const m = R(0, 23) * 60 + R(0, 11) * 5; return txtQ(`What is ${t12(m)} in 24-hour time?`, t24(m), [t24((m + 720) % 1440), t24((m + 60) % 1440), String(Math.floor(m / 60) % 12 || 12).padStart(2, "0") + String(m % 60).padStart(2, "0")].filter(x => x !== t24(m)), `${t12(m)} → ${t24(m)}.`); },
      () => { const s = R(6, 11) * 60 + R(0, 11) * 5, d = R(1, 8) * 60 + R(1, 11) * 5; const e = s + d; return txtQ(`A trip leaves at ${t12(s)} and arrives at ${t12(e)}. How long does it take?`, dur(d), [dur(d + 60), dur(Math.max(5, d - 60)), dur(d + 20)].filter(x => x !== dur(d)), `From ${t12(s)} to ${t12(e)} is ${dur(d)}.`); },
      () => { const cities = [["Melbourne (UTC+11 in December)", 11], ["Hong Kong (UTC+8)", 8], ["London (UTC+0 in December)", 0], ["Tokyo (UTC+9)", 9], ["Perth (UTC+8)", 8], ["Auckland (UTC+13 in December)", 13]]; let a, b; do { a = P(cities); b = P(cities); } while (a[1] === b[1]);
        let m; do { m = R(6, 20) * 60 + P([0, 30]); } while (m + (b[1] - a[1]) * 60 < 0 || m + (b[1] - a[1]) * 60 >= 1440); const t = m + (b[1] - a[1]) * 60, diff = b[1] - a[1];
        return txtQ(`It's ${t12(m)} in ${a[0]}. What time is it in ${b[0]}?`, t12(t), [t12(m - (b[1] - a[1]) * 60 >= 0 && m - (b[1] - a[1]) * 60 < 1440 ? m - (b[1] - a[1]) * 60 : (m + 60) % 1440), t12(m), t12((t + 60) % 1440)].filter(x => x !== t12(t)), `The difference is ${Math.abs(diff)} hour${Math.abs(diff) > 1 ? "s" : ""}. ${b[0].split(" (")[0]} is ${diff > 0 ? "ahead" : "behind"}, so ${t12(m)} ${diff > 0 ? "+" : "−"} ${Math.abs(diff)} h = ${t12(t)}.`); },
      () => { const mins = R(65, 400); return txtQ(`Convert ${mins} minutes to hours and minutes.`, dur(mins), [dur(mins + 10), `${(mins / 60).toFixed(1).replace(".", " h ")} min`, dur(mins - 10)].filter(x => x !== dur(mins)), `${mins} ÷ 60 = ${Math.floor(mins / 60)} remainder ${mins % 60}, so ${dur(mins)}.`); },
      () => txtQ("Why is Melbourne UTC+11 in summer but UTC+10 in winter?", "Daylight saving moves clocks forward 1 hour in summer", ["Melbourne moves east in summer", "The Earth spins faster in summer", "UTC changes every season"], "From October to April, Victoria uses daylight saving time (UTC+11).")
    ] });

  add({ id: "m8m5", unit: "Measurement", code: "VC2M8M05 · VC2M8M07", icon: "🏃", title: "Rates, speed and ratios",
    learn: ["Rates and unit rates", "Speed, distance and time", "Converting km/h and m/s", "Solving ratio and rate problems"],
    html: `<h3>Rates</h3><p>A <b>rate</b> compares two quantities with <b>different units</b>: $4 per kg, 72 beats per minute, 60 km/h. A <b>unit rate</b> is "per one": $12 for 3 kg is <code>$4 per kg</code>.</p>
      <h3>Speed</h3><table class="tbtable"><tr><th>Speed</th><td>distance ÷ time</td></tr><tr><th>Distance</th><td>speed × time</td></tr><tr><th>Time</th><td>distance ÷ speed</td></tr></table>
      ${eg("A car travels 150 km in 2 hours: speed = 150 ÷ 2 = 75 km/h")}
      <h3>km/h ↔ m/s</h3><p>Divide km/h by <b>3.6</b> to get m/s (1 km/h = 1000 m ÷ 3600 s). So <code>72 km/h = 20 m/s</code>. Multiply by 3.6 to go back.</p>
      <h3>Distance–time graphs</h3><p>On a distance–time graph, the <b>gradient</b> is the speed. Steeper = faster; flat = stopped.</p>
      <div class="tip">💡 Write the units in your answer. "75" means nothing; "75 km/h" means everything.</div>`,
    gens: [
      () => { const u = R(2, 15), k = R(2, 8); return numQ(`${k} kg of apples cost $${u * k}. What is the cost per kg?`, u, `$${u * k} ÷ ${k} = $${u} per kg.`, [u * k * k, u + k, u * k - k], { fmt: x => "$" + N(x) + " per kg" }); },
      () => { const s = R(4, 20) * 5, t = R(2, 6); return numQ(`A car travels ${s * t} km in ${t} hours. What is its average speed?`, s, `Speed = ${s * t} ÷ ${t} = ${s} km/h.`, [s * t * t, s * t - t, s + 10], { fmt: unit("km/h"), step: 5 }); },
      () => { const s = R(4, 20) * 5, t = R(2, 6); return numQ(`A bus travels at ${s} km/h for ${t} hours. How far does it go?`, s * t, `Distance = ${s} × ${t} = ${s * t} km.`, [s * t + s, s + t, s * t / 2], { fmt: unit("km") }); },
      () => { const s = R(4, 20) * 10, t = R(1, 5); return numQ(`How long does it take to drive ${s * t} km at ${s} km/h?`, t, `Time = ${s * t} ÷ ${s} = ${t} hours.`, [s * t * s, t + 1, s / t], { fmt: x => N(x) + " h", allowDec: true }); },
      () => { const ms = R(1, 10) * 5, kmh = ms * 3.6; return numQ(`Convert ${N(kmh)} km/h to m/s.`, ms, `${N(kmh)} ÷ 3.6 = ${ms} m/s.`, [kmh * 3.6, kmh / 60, kmh / 10], { fmt: unit("m/s"), allowDec: true, step: 5 }); },
      () => { const b = R(60, 100), mins = R(2, 5); return numQ(`Your heart beats ${b * mins} times in ${mins} minutes. What is your heart rate in beats per minute?`, b, `${b * mins} ÷ ${mins} = ${b} beats per minute.`, [b * mins * mins, b + mins, b * mins - mins], { fmt: x => N(x) + " bpm" }); },
      () => { const r = R(2, 5), t = R(10, 40); return numQ(`A tap fills a bucket at ${r} L per minute. How long to fill a ${r * t} L bath?`, t, `Time = ${r * t} ÷ ${r} = ${t} minutes.`, [r * t * r, t + r, r * t - r], { fmt: x => N(x) + " min" }); }
    ] });

  const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [10, 24, 26], [20, 21, 29]];
  add({ id: "m8m6", unit: "Measurement", code: "VC2M8M06", icon: "📏", title: "Pythagoras' theorem",
    learn: ["Identifying the hypotenuse", "Finding the hypotenuse", "Finding a shorter side", "Checking for right angles and solving real problems"],
    html: `<h3>The theorem</h3><p>In a <b>right-angled triangle</b>, the longest side (opposite the right angle) is the <b>hypotenuse</b>, c.</p>${figRight("a", "b", "c (hypotenuse)")}${eg("a² + b² = c²")}
      <h3>Finding the hypotenuse</h3>${eg("a = 6, b = 8: c² = 36 + 64 = 100, so c = √100 = 10")}
      <h3>Finding a shorter side</h3>${eg("c = 13, a = 5: b² = 13² − 5² = 169 − 25 = 144, so b = 12")}
      <h3>Is it right-angled?</h3><p>Check if a² + b² = c² using the longest side as c. 7, 24, 25: 49 + 576 = 625 = 25² ✓</p>
      <h3>Pythagorean triples</h3><p>Whole-number sets that work: <b>3-4-5, 5-12-13, 8-15-17, 7-24-25</b>, and their multiples (6-8-10, 9-12-15…).</p>
      <h3>Real problems</h3><p>A 5 m ladder leans against a wall with its foot 3 m out. How high does it reach? <code>√(25 − 9) = √16 = 4 m</code>.</p>
      <div class="tip">💡 Finding the long side? Add the squares. Finding a short side? Subtract.</div>`,
    gens: [
      () => { const [a, b, c] = P(TRIPLES); return numQ("Find the length of the hypotenuse.", c, `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, so c = √${c * c} = ${c}.`, [a + b, c + 1, Math.round(Math.sqrt(b * b - a * a)) || c - 2], { fmt: unit("cm"), fig: figRight(`${a} cm`, `${b} cm`, "?") }); },
      () => { const [a, b, c] = P(TRIPLES); return numQ(`A right-angled triangle has a hypotenuse of ${c} cm and one side of ${a} cm. Find the other side.`, b, `b² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, so b = ${b}.`, [Math.round(Math.sqrt(c * c + a * a)), c - a, b + 1], { fmt: unit("cm"), fig: figRight(`${a} cm`, "?", `${c} cm`) }); },
      () => { let a, b; do { a = R(2, 12); b = R(2, 12); } while (Number.isInteger(Math.sqrt(a * a + b * b))); const c = Math.sqrt(a * a + b * b); return txtQ(`Find the hypotenuse of a right-angled triangle with shorter sides ${a} cm and ${b} cm, correct to 1 decimal place.`, f1(c) + " cm", [f1(c + 0.3) + " cm", (a + b) + ".0 cm", f1(Math.abs(c - 1.2)) + " cm"].filter(x => x !== f1(c) + " cm"), `c² = ${a * a} + ${b * b} = ${a * a + b * b}, so c = √${a * a + b * b} ≈ ${f1(c)} cm.`); },
      () => { const ok = R(0, 1) === 1; let s; if (ok) s = P(TRIPLES); else { do { s = [R(3, 15), R(3, 15), R(5, 20)].sort((x, y) => x - y); } while (s[0] * s[0] + s[1] * s[1] === s[2] * s[2] || s[0] + s[1] <= s[2]); }
        return txtQ(`A triangle has sides ${s[0]} cm, ${s[1]} cm and ${s[2]} cm. Is it right-angled?`, ok ? "Yes" : "No", ok ? ["No", "Only if it's isosceles", "You can't tell from side lengths"] : ["Yes", "Only if it's isosceles", "You can't tell from side lengths"], `${s[0]}² + ${s[1]}² = ${s[0] * s[0] + s[1] * s[1]}, and ${s[2]}² = ${s[2] * s[2]}. ${ok ? "They're equal, so it's right-angled." : "They're not equal, so it isn't right-angled."}`); },
      () => { const [a, b, c] = P(TRIPLES.filter(t => t[2] <= 17)); return numQ(`A ${c} m ladder leans against a wall. Its foot is ${a} m from the wall. How high up the wall does it reach?`, b, `h² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, so h = ${b} m.`, [Math.round(Math.sqrt(c * c + a * a)), c - a, c + a], { fmt: unit("m") }); },
      () => { const [a, b, c] = P(TRIPLES); return txtQ(`In a right-angled triangle with sides ${a}, ${b} and ${c}, which side is the hypotenuse?`, String(c), [String(a), String(b), "None of them"], `The hypotenuse is always the longest side, opposite the right angle: ${c}.`); }
    ] });

  /* ===================== SPACE ===================== */
  add({ id: "m8s1", unit: "Space", code: "VC2M8SP01 · VC2M8SP04", icon: "🔺", title: "Congruence and similarity",
    learn: ["Congruent and similar shapes", "Congruence tests: SSS, SAS, AAS, RHS", "Scale factors", "Finding missing sides in similar shapes"],
    html: `<h3>Congruent vs similar</h3>${grid([box("<b>Congruent</b> (≅)<br>Exactly the same shape <b>and</b> size. One can be flipped, turned or slid onto the other."), box("<b>Similar</b><br>Same shape, different size. Angles are equal and sides are in the same ratio.")])}
      <h3>Congruence tests for triangles</h3><table class="tbtable"><tr><th>SSS</th><td>All three pairs of sides are equal</td></tr><tr><th>SAS</th><td>Two sides and the angle <b>between</b> them are equal</td></tr><tr><th>AAS</th><td>Two angles and a matching side are equal</td></tr><tr><th>RHS</th><td>Right angle, hypotenuse and one other side are equal</td></tr></table>
      <h3>Scale factor</h3>${eg("scale factor = image length ÷ original length<br>A 4 cm side becomes 12 cm: scale factor = 3")}
      <p>If triangles are similar with scale factor 3, every side of the bigger one is 3 times the matching side of the smaller one.</p>
      <h3>An algorithm</h3><p>To test if two triangles are similar: 1) list the angles in each, 2) check if all three match. If they do, they're similar (AAA).</p>
      <div class="tip">💡 Congruent shapes are always similar (scale factor 1), but similar shapes aren't always congruent.</div>`,
    gens: [
      () => { const T = [["All three pairs of sides are equal.", "SSS"], ["Two sides and the angle between them are equal.", "SAS"], ["Two angles and a matching side are equal.", "AAS"], ["Both have a right angle, and the hypotenuse and one other side are equal.", "RHS"]]; const k = R(0, 3); const res = opts(T[k][1], T.filter((_, i) => i !== k).map(t => t[1]));
        return { q: `Two triangles are congruent because: "${T[k][0]}" Which test is this?`, o: res.o, a: res.a, w: `That's the ${T[k][1]} test.` }; },
      () => { const s = R(2, 9), k = R(2, 5); return numQ(`A side of ${s} cm is enlarged to ${s * k} cm. What is the scale factor?`, k, `${s * k} ÷ ${s} = ${k}.`, [s * k - s, 1 / k, s * k * s], { allowDec: true }); },
      () => { const a = R(2, 9), b = R(3, 12), k = R(2, 4); return numQ(`Two triangles are similar. A ${a} cm side matches a ${a * k} cm side. What length matches a ${b} cm side?`, b * k, `Scale factor = ${a * k} ÷ ${a} = ${k}. So ${b} × ${k} = ${b * k} cm.`, [b + (a * k - a), b * k + k, b * a], { fmt: unit("cm") }); },
      () => txtQ("Which statement is true?", "Congruent shapes are always similar", ["Similar shapes are always congruent", "Congruent shapes must be different sizes", "Similar shapes have different angles"], "Congruent shapes have a scale factor of 1, so they're similar too. Similar shapes can be different sizes."),
      () => { const x = R(30, 80), y = R(30, 150 - x), z = 180 - x - y; const same = R(0, 1) === 1; const other = same ? SH([x, y, z]) : SH([x, y + 5, z - 5]);
        return txtQ(`Triangle A has angles ${x}°, ${y}°, ${z}°. Triangle B has angles ${other.join("°, ")}°. Are they similar?`, same ? "Yes, all three angles match" : "No, the angles don't all match", same ? ["No, the angles don't all match", "Only if they're the same size", "You need the side lengths"] : ["Yes, all three angles match", "Yes, because they're both triangles", "Only if they're the same size"], same ? "Matching angles (AAA) means the triangles are similar." : "Similar triangles must have all three angles equal."); },
      () => { const k = P([2, 3, 4, 0.5]), s = R(2, 10) * 2; return numQ(`A shape is enlarged by a scale factor of ${N(k)}. A side was ${s} cm. How long is it now?`, s * k, `${s} × ${N(k)} = ${N(s * k)} cm.`, [s + k, s * k + s, s * k * k], { fmt: unit("cm"), allowDec: true }); }
    ] });

  add({ id: "m8s2", unit: "Space", code: "VC2M8SP02", icon: "🔷", title: "Properties of quadrilaterals",
    learn: ["Parallelograms, rectangles, rhombuses and squares", "Kites and trapeziums", "Properties of diagonals", "Finding unknown angles in quadrilaterals"],
    html: `<h3>Quadrilateral properties</h3><table class="tbtable"><tr><th>Parallelogram</th><td>Opposite sides parallel and equal; opposite angles equal; diagonals bisect each other</td></tr><tr><th>Rectangle</th><td>A parallelogram with 4 right angles; diagonals are equal</td></tr><tr><th>Rhombus</th><td>A parallelogram with 4 equal sides; diagonals are perpendicular</td></tr><tr><th>Square</th><td>All of the above: equal sides, right angles, equal perpendicular diagonals</td></tr><tr><th>Kite</th><td>Two pairs of adjacent equal sides; one pair of opposite angles equal; diagonals perpendicular</td></tr><tr><th>Trapezium</th><td>One pair of parallel sides</td></tr></table>
      <h3>Angles</h3><ul><li>Angles in any quadrilateral add to <b>360°</b></li><li>In a parallelogram, <b>opposite angles are equal</b> and <b>neighbouring angles add to 180°</b> (co-interior angles)</li></ul>
      ${eg("A parallelogram has a 70° angle. The opposite angle is 70°, and the other two are 180 − 70 = 110° each.")}
      <h3>Proving properties</h3><p>A diagonal splits a parallelogram into two <b>congruent triangles</b>. That's how we prove its opposite sides and angles are equal.</p>
      <div class="tip">💡 A square is a special rectangle AND a special rhombus.</div>`,
    gens: [
      () => { const a = R(40, 140); if (a === 90) return numQ("A parallelogram has an angle of 65°. What is the size of a neighbouring angle?", 115, "Neighbouring angles in a parallelogram add to 180°: 180 − 65 = 115°.", [65, 295, 25], { fmt: x => N(x) + "°" });
        return numQ(`A parallelogram has an angle of ${a}°. What is the size of a neighbouring angle?`, 180 - a, `Neighbouring angles in a parallelogram add to 180°: 180 − ${a} = ${180 - a}°.`, [a, 360 - a, 90 - (a % 90)], { fmt: x => N(x) + "°" }); },
      () => { const a = R(40, 140); return numQ(`A parallelogram has an angle of ${a}°. What is the angle opposite it?`, a, `Opposite angles in a parallelogram are equal: ${a}°.`, [180 - a, 360 - a, a / 2], { fmt: x => N(x) + "°", allowDec: true }); },
      () => { const v = P([["diagonals that are equal and bisect each other, but aren't perpendicular", "Rectangle"], ["four equal sides and perpendicular diagonals, but no right angles", "Rhombus"], ["four equal sides, four right angles and equal diagonals", "Square"], ["only one pair of parallel sides", "Trapezium"], ["two pairs of equal adjacent sides and perpendicular diagonals", "Kite"]]);
        return txtQ(`Which quadrilateral has ${v[0]}?`, v[1], ["Rectangle", "Rhombus", "Square", "Trapezium", "Kite", "Parallelogram"].filter(x => x !== v[1]).slice(0, 3), `That's a ${v[1].toLowerCase()}.`); },
      () => txtQ("Which property do ALL parallelograms have?", "Opposite sides are equal and parallel", ["All sides are equal", "All angles are 90°", "Diagonals are always equal"], "Every parallelogram has opposite sides equal and parallel. Equal sides or right angles only apply to special ones."),
      () => { const a = R(60, 120), b = R(60, 120), c = R(50, 110), d = 360 - a - b - c; if (d < 20 || d > 175) return numQ("A kite has angles of 120°, 70° and 70°. What is the fourth angle?", 100, "Angles in a quadrilateral add to 360°: 360 − 120 − 70 − 70 = 100°.", [70, 120, 180], { fmt: x => N(x) + "°" });
        return numQ(`A quadrilateral has angles ${a}°, ${b}° and ${c}°. What is the fourth angle?`, d, `360 − ${a} − ${b} − ${c} = ${d}°.`, [180 - (a + b + c) % 180, d + 10, d - 10], { fmt: x => N(x) + "°" }); },
      () => txtQ("How can you prove that opposite sides of a parallelogram are equal?", "Draw a diagonal to split it into two congruent triangles", ["Measure it with a ruler once", "Count the corners", "Fold it in half along any line"], "The diagonal creates two triangles that are congruent (AAS), so matching sides are equal.")
    ] });

  add({ id: "m8s3", unit: "Space", code: "VC2M8SP03", icon: "🧭", title: "Location in 3D",
    learn: ["The 3D Cartesian system", "Reading (x, y, z) coordinates", "Moving points in 3D", "Describing position in real contexts"],
    html: `<h3>Three axes</h3><p>A 3D coordinate system adds a third axis, <b>z</b>, for height. A point is written <code>(x, y, z)</code>.</p>
      <ul><li><b>x:</b> left/right</li><li><b>y:</b> forward/back</li><li><b>z:</b> up/down</li></ul>
      ${eg("(3, 2, 5) is 3 along x, 2 along y and 5 up.<br>The origin is (0, 0, 0).")}
      <h3>Special places</h3><ul><li>Points on the <b>z-axis</b> look like (0, 0, z)</li><li>Points on the <b>flat ground</b> (the xy-plane) have z = 0</li></ul>
      <h3>Moving points</h3><p>To move (1, 2, 3) up 4 units, add 4 to z: <code>(1, 2, 7)</code>.</p>
      <h3>Real life</h3><p>3D coordinates are used for drones, video games, 3D printing, architecture and flight paths.</p>
      <div class="tip">💡 Same order every time: x, y, z.</div>`,
    gens: [
      () => { const x = R(-5, 5), y = R(-5, 5), z = R(1, 9); return numQ(`How far above the ground (the xy-plane) is the point (${N(x)}, ${N(y)}, ${z})?`, z, `The z-coordinate gives the height: ${z} units.`, [x, y, x + y + z], { fmt: x => N(x) + (x === 1 ? " unit" : " units") }); },
      () => { const z = R(1, 9); return txtQ("Which point lies on the z-axis?", `(0, 0, ${z})`, [`(${z}, 0, 0)`, `(0, ${z}, 0)`, `(${z}, ${z}, ${z})`], "On the z-axis, both x and y are 0."); },
      () => { const p = [R(-4, 4), R(-4, 4), R(0, 6)], d = R(1, 5), ax = R(0, 2), dir = R(0, 1) ? 1 : -1; const q = p.slice(); q[ax] += d * dir; const nm = ["x", "y", "z"][ax]; const f = a => `(${a.map(N).join(", ")})`;
        const w1 = p.slice(); w1[ax] -= d * dir; const w2 = p.slice(); w2[(ax + 1) % 3] += d * dir;
        return txtQ(`Move the point ${f(p)} ${d} units in the ${dir > 0 ? "positive" : "negative"} ${nm} direction. Where does it end up?`, f(q), [f(w1), f(w2), f(p.map(v => v + d * dir))].filter(x => x !== f(q)), `Only the ${nm}-coordinate changes: ${N(p[ax])} ${dir > 0 ? "+" : "−"} ${d} = ${N(q[ax])}.`); },
      () => txtQ("How many numbers do you need to describe a position in 3D space?", "3", ["2", "1", "4"], "You need x, y and z."),
      () => { const h = R(5, 60); return txtQ(`A drone is at (2, 3, ${h}) on a map measured in metres. What does ${h} most likely represent?`, "Its height above the ground", ["Its speed", "Its battery level", "How far east it is"], "The z-coordinate represents height."); },
      () => { const a = [R(0, 5), R(0, 5), R(0, 5)], b = a.slice(); const ax = R(0, 2), d = R(2, 8); b[ax] += d; const f = v => `(${v.join(", ")})`; return numQ(`How far apart are ${f(a)} and ${f(b)}?`, d, `Only the ${["x", "y", "z"][ax]}-coordinate is different: ${b[ax]} − ${a[ax]} = ${d} units.`, [d * 2, a[ax] + b[ax], d + 1], { fmt: x => N(x) + " units" }); }
    ] });

  /* ===================== STATISTICS ===================== */
  add({ id: "m8st1", unit: "Statistics", code: "VC2M8ST01–ST04", icon: "📋", title: "Populations, samples and data collection",
    learn: ["Populations, samples and censuses", "Random and biased sampling", "How sample size affects results", "Making fair and ethical inferences"],
    html: `<h3>Population vs sample</h3>${grid([box("<b>Population</b><br>Everyone (or everything) you want to know about: all Year 8s in Victoria"), box("<b>Sample</b><br>A smaller group chosen from the population: 100 Year 8s")])}
      <p>A <b>census</b> collects data from the whole population. Australia runs a national census every 5 years.</p>
      <h3>Sampling</h3><ul><li><b>Random sample:</b> everyone has an equal chance of being picked. This gives the fairest results.</li><li><b>Biased sample:</b> some groups are more likely to be picked. Asking people at a gym how often they exercise gives a biased answer!</li></ul>
      <h3>Sample size</h3><p>Bigger random samples usually give results <b>closer to the true population</b>. Different samples of the same size will vary a little.</p>
      <h3>Primary vs secondary data</h3><p><b>Primary data</b> is collected by you (your own survey). <b>Secondary data</b> was collected by someone else (ABS statistics, a website).</p>
      <h3>Making inferences</h3>${eg("In a random sample of 50 students, 20 walk to school (40%).<br>In a school of 800, estimate: 40% × 800 = <b>320</b> walkers.")}
      <p><b>Ethics:</b> get consent, keep data private, and don't claim more than the data shows.</p>
      <div class="tip">💡 Ask: "Could the way I chose my sample change the answer?" If yes, it's probably biased.</div>`,
    gens: [
      () => { const v = P([["all Year 8 students in Victoria", "100 Year 8 students chosen at random"], ["every car sold in Australia last year", "200 cars from 10 dealerships"], ["all members of a soccer club", "15 players from the under-14s"]]); return txtQ(`A researcher wants to learn about ${v[0]}. She surveys ${v[1]}. What is the group she surveys called?`, "A sample", ["The population", "A census", "Secondary data"], "A sample is a smaller group chosen from the population."); },
      () => txtQ("What is a census?", "Data collected from the whole population", ["A survey of a small group", "A type of graph", "A biased sample"], "A census includes everyone. Australia runs one every 5 years."),
      () => { const v = P([["how much people exercise", "people at a gym"], ["how often people read", "people at a library"], ["whether people like soccer", "fans leaving a soccer match"], ["what young people's favourite app is", "only your own friends"]]); return txtQ(`To find out ${v[0]}, Ali surveys ${v[1]}. What's the problem?`, "The sample is biased", ["The sample is too random", "There's no problem", "It's a census"], `${v[1][0].toUpperCase() + v[1].slice(1)} aren't typical of everyone, so the results will be biased.`); },
      () => txtQ("Which method gives the fairest sample of students at a school?", "Pick names at random from the whole school roll", ["Ask your friends", "Ask students in the canteen queue at 1 pm", "Ask only the Year 12s"], "In a random sample, every student has an equal chance of being picked."),
      () => txtQ("Why are bigger random samples usually better?", "Their results are usually closer to the true population", ["They're quicker to collect", "They're always biased", "They need fewer questions"], "Larger samples reduce the effect of random variation."),
      () => { const n = P([20, 40, 50, 100]), p = P([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), k = Math.round(p * n), N0 = P([400, 500, 800, 1000, 1200]); return numQ(`In a random sample of ${n} students, ${k} play an instrument. Estimate how many students in a school of ${N0} play one.`, p * N0, `${k} ÷ ${n} = ${N(p * 100)}%. ${N(p * 100)}% of ${N0} = ${N(p * N0)}.`, [k * N0 / 100, N0 - p * N0, k * 10], { step: 20, allowDec: true }); },
      () => txtQ("Which is secondary data?", "Population figures from the Australian Bureau of Statistics", ["A survey you designed and ran yourself", "Temperatures you measured with a thermometer", "Your own reaction-time experiment"], "Secondary data was collected by someone else.")
    ] });

  /* ===================== PROBABILITY ===================== */
  add({ id: "m8p1", unit: "Probability", code: "VC2M8P01–P03", icon: "🎲", title: "Two-step chance and Venn diagrams",
    learn: ["Complementary events", "Two-step experiments with tables and tree diagrams", "Two-way tables", "Venn diagrams: 'and', 'or' and 'not'"],
    html: `<h3>Complementary events</h3><p>An event and its complement (the event NOT happening) add to 1: <code>P(not A) = 1 − P(A)</code>.</p>
      <h3>Two-step experiments</h3><p>List all outcomes with a <b>table</b> or <b>tree diagram</b>. Flipping two coins: HH, HT, TH, TT, so <code>P(two heads) = 1/4</code> and <code>P(at least one head) = 3/4</code>.</p>
      <p>Rolling two dice gives <b>36</b> outcomes. Six of them sum to 7, so <code>P(sum of 7) = 6/36 = 1/6</code>.</p>
      <h3>Two-way tables</h3>${twoWay(["Plays sport", "No sport"], ["Year 7", "Year 8"], [[30, 25], [10, 15]])}<p>P(a random student is a Year 8 who plays sport) = 25/80 = 5/16</p>
      <h3>Venn diagrams</h3><ul><li><b>A and B</b> (A ∩ B): in both circles (the overlap)</li><li><b>A or B</b> (A ∪ B): in either circle, or both</li><li><b>not A</b>: outside circle A</li></ul>${eg("n(A or B) = n(A) + n(B) − n(A and B)")}
      <h3>Simulations</h3><p>Repeating an experiment many times (or simulating it on a computer) gives relative frequencies that get closer to the true probability.</p>
      <div class="tip">💡 "At least one" is often easiest as 1 − P(none).</div>`,
    gens: [
      () => { const p = R(1, 9) / 10; return numQ(`P(rain) = ${N(p)}. What is P(no rain)?`, 1 - p, `1 − ${N(p)} = ${N(1 - p)}.`, [p, 1 + p, 0.5], { allowDec: true, step: 0.1 }); },
      () => { const v = P([["two heads", "1/4", "HH is 1 of 4 outcomes (HH, HT, TH, TT)."], ["at least one head", "3/4", "HH, HT and TH: 3 of 4 outcomes."], ["one head and one tail", "1/2", "HT and TH: 2 of 4 outcomes."], ["no heads", "1/4", "Only TT: 1 of 4 outcomes."]]); return txtQ(`You flip two coins. What is P(${v[0]})?`, v[1], ["1/4", "1/2", "3/4", "1/3", "2/3"].filter(x => x !== v[1]).slice(0, 3), v[2]); },
      () => { const s = R(2, 12); const ways = 6 - Math.abs(7 - s); return txtQ(`You roll two dice and add them. What is P(the total is ${s})?`, frI(ways, 36), [frI(1, 11), frI(ways + 1, 36), frI(1, 12)].filter(x => x !== frI(ways, 36)), `There are 36 outcomes. ${ways} of them total ${s}, so P = ${ways}/36${frI(ways, 36) !== `${ways}/36` ? " = " + frI(ways, 36) : ""}.`); },
      () => txtQ("You flip a coin and roll a die. How many possible outcomes are there?", "12", ["8", "6", "2"], "2 coin outcomes × 6 die outcomes = 12."),
      () => { const d = [[R(10, 30), R(10, 30)], [R(5, 20), R(5, 20)]], tot = d.flat().reduce((a, b) => a + b, 0), cell = d[0][1]; return txtQ("Using the two-way table, what is the probability a random student is in Year 8 AND plays sport?", frI(cell, tot), [frI(d[0][0], tot), frI(cell, d[0][0] + d[0][1]), frI(d[1][1], tot), frI(d[1][0], tot), frI(cell + 1, tot), frI(cell, d[0][1] + d[1][1])].filter((x, i, a) => x !== frI(cell, tot) && a.indexOf(x) === i), `${cell} students are Year 8 and play sport, out of ${tot} total: ${cell}/${tot}${frI(cell, tot) !== `${cell}/${tot}` ? " = " + frI(cell, tot) : ""}.`, twoWay(["Plays sport", "No sport"], ["Year 7", "Year 8"], d)); },
      () => { const both = R(2, 10), a = both + R(3, 15), b = both + R(3, 15), none = R(1, 10), T = a + b - both + none; return numQ(`In a class of ${T}, ${a} like soccer, ${b} like netball, and ${both} like both. How many like soccer OR netball?`, a + b - both, `${a} + ${b} − ${both} = ${a + b - both}. (Subtract the overlap so it isn't counted twice.)`, [a + b, a + b + both, T - both]); },
      () => { const both = R(2, 8), a = both + R(3, 12), b = both + R(3, 12), none = R(1, 8), T = a + b - both + none; return txtQ(`${T} students: ${a} have a dog, ${b} have a cat, ${both} have both. What is P(a random student has neither)?`, frI(none, T), [frI(both, T), frI(T - none, T), frI(none, a + b), frI(none + 1, T), frI(none, T - both)].filter((x, i, a) => x !== frI(none, T) && a.indexOf(x) === i), `Dog or cat: ${a} + ${b} − ${both} = ${a + b - both}. Neither: ${T} − ${a + b - both} = ${none}. P = ${frI(none, T)}.`); }
    ] });

  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS8 = { key: "maths8", year: 8, title: "Year 8 Maths", short: "Maths", icon: "🧮", curriculum: "Victorian Curriculum F–10 Version 2.0 · Mathematics Level 8", chapters, units };
  // Year 8 questions for games and the daily challenge (numeric-friendly chapters)
  const GAME = { m8n2: "Index laws", m8n4: "Integers", m8n5: "Percentages", m8n6: "Profit and loss", m8a1: "Algebra", m8a2: "Equations", m8a4: "Linear graphs", m8m1: "Area", m8m2: "Circles", m8m5: "Rates", m8m6: "Pythagoras", m8p1: "Probability" };
  const pool = chapters.filter(c => GAME[c.id]);
  window.CLTCH_GEN8 = () => { let q, c; do { c = P(pool); q = P(c.gens)(); } while (q.fig); q.c = "Y8 " + GAME[c.id]; return q; };
})();
