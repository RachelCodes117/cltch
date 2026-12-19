/* Cltch Textbook: Year 7 Maths
   Written for Cltch. Chapters follow the Victorian Curriculum F–10 Version 2.0, Mathematics Level 7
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

  /* ---------- reusable lesson bits ---------- */
  const squaresTable = (() => { let a = "", b = ""; for (let i = 1; i <= 15; i++) { a += `<td>${i}²</td>`; b += `<td>${i * i}</td>`; } return `<div style="overflow-x:auto"><table class="tbtable"><tr>${a}</tr><tr>${b}</tr></table></div>`; })();

  const chapters = [];
  const add = c => chapters.push(c);

  /* ===================== NUMBER ===================== */
  add({ id: "n1", unit: "Number", code: "VC2M7N01", icon: "🟩", title: "Squares and square roots",
    learn: ["What square numbers are", "How square roots undo squaring", "The perfect squares up to 15²", "How to estimate a square root"],
    html: `<h3>Square numbers</h3><p>When you multiply a number by itself, you <b>square</b> it. We show this with a small 2: <code>6² = 6 × 6 = 36</code>.</p>
      <p>Numbers like 1, 4, 9, 16 and 25 are called <b>perfect squares</b>, because that many dots can be arranged into a perfect square.</p>${squaresTable}
      <h3>Square roots</h3><p>The <b>square root</b> asks: "what number times itself makes this?" Its symbol is √. So <code>√36 = 6</code>, because 6 × 6 = 36.</p>
      <div class="ex">Squaring and square-rooting are <b>opposites</b> (inverse operations): <code>5² = 25</code> and <code>√25 = 5</code>.</div>
      <h3>Squares of tens</h3><p><code>30² = 30 × 30 = 900</code>. Square the 3 to get 9, then add two zeros.</p>
      <h3>Estimating square roots</h3><p>√50 isn't a whole number. But 50 is between 49 (7²) and 64 (8²), so √50 is between 7 and 8, and close to 7.</p>
      <div class="tip">💡 Don't mix up 6² (6 × 6 = 36) with 6 × 2 = 12. It's the most common mistake!</div>`,
    gens: [
      () => { const n = R(2, 15); return numQ(`What is ${n}²?`, n * n, `${n}² = ${n} × ${n} = ${n * n}.`, [n * 2, (n - 1) * (n - 1), n * n + n]); },
      () => { const n = R(2, 15); return numQ(`What is √${n * n}?`, n, `${n} × ${n} = ${n * n}, so √${n * n} = ${n}.`, [n * n / 2, n + 1, n - 1]); },
      () => { const k = R(2, 9); return numQ(`What is ${k * 10}²?`, k * k * 100, `${k * 10}² = ${k * 10} × ${k * 10}. Square ${k} to get ${k * k}, then add two zeros: ${k * k * 100}.`, [k * k * 10, k * 20, k * k * 1000]); },
      () => { const a = R(2, 6), b = R(2, 6); return numQ(`What is ${a}² + ${b}²?`, a * a + b * b, `${a}² = ${a * a} and ${b}² = ${b * b}. ${a * a} + ${b * b} = ${a * a + b * b}.`, [(a + b) * (a + b), 2 * a + 2 * b, a * a + b * b + 1]); },
      () => { const n = R(4, 15), sq = n * n; const ws = [sq + 1, sq - 2, sq + n, sq + 3, sq - 1].filter(x => !Number.isInteger(Math.sqrt(x))); return txtQ("Which of these is a perfect square?", N(sq), ws.slice(0, 3).map(N), `${sq} = ${n} × ${n}, so it's a perfect square.`); },
      () => { const m = R(3, 12), x = m * m + R(1, 2 * m); return txtQ(`√${x} is between which two whole numbers?`, `${m} and ${m + 1}`, [`${m - 1} and ${m}`, `${m + 1} and ${m + 2}`, `${Math.floor(x / 2)} and ${Math.floor(x / 2) + 1}`], `${m}² = ${m * m} and ${m + 1}² = ${(m + 1) * (m + 1)}. ${x} is between them, so √${x} is between ${m} and ${m + 1}.`); }
    ] });

  add({ id: "n2", unit: "Number", code: "VC2M7N02", icon: "🔢", title: "Powers and prime factors",
    learn: ["Index (exponent) notation", "Writing numbers in expanded notation with powers of 10", "Prime numbers and factor trees", "HCF and LCM"],
    html: `<h3>Index notation</h3><p>A <b>power</b> is a short way to write repeated multiplication: <code>2⁴ = 2 × 2 × 2 × 2 = 16</code>. The 2 is the <b>base</b> and the small 4 is the <b>index</b> (or exponent).</p>
      <h3>Powers of 10</h3><table class="tbtable"><tr><td>10¹</td><td>10²</td><td>10³</td><td>10⁴</td></tr><tr><td>10</td><td>100</td><td>1000</td><td>10 000</td></tr></table>
      <p>The index tells you how many zeros. <b>Expanded notation</b> splits a number into place values using powers of 10:</p>
      <div class="ex"><code>4307 = 4 × 10³ + 3 × 10² + 0 × 10¹ + 7 × 1</code><br>(You can leave out the 0 × 10¹ part.)</div>
      <h3>Prime numbers</h3><p>A <b>prime number</b> has exactly two factors: 1 and itself. 2, 3, 5, 7, 11 and 13 are prime. <b>1 is not prime</b>, and 2 is the only even prime.</p>
      <h3>Prime factorisation</h3><p>Every whole number above 1 can be written as a product of primes. Use a <b>factor tree</b>: keep splitting until every branch is prime.</p>
      <div class="ex"><code>60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5</code><br>In index notation: <code>60 = 2² × 3 × 5</code></div>
      <h3>HCF and LCM</h3><p>The <b>highest common factor</b> (HCF) is the biggest number that divides into both. The <b>lowest common multiple</b> (LCM) is the smallest number both divide into.</p>
      <div class="ex">HCF of 12 and 18 = <code>6</code>. LCM of 4 and 6 = <code>12</code>.</div>
      <div class="tip">💡 2⁴ is NOT 2 × 4. It's 2 multiplied by itself 4 times.</div>`,
    gens: [
      () => { const [b, e] = P([[2, R(3, 6)], [3, R(2, 4)], [4, R(2, 3)], [5, R(2, 3)], [10, R(2, 5)]]); const v = Math.pow(b, e); return numQ(`What is ${b}${sup(e)}?`, v, `${b}${sup(e)} = ${Array(e).fill(b).join(" × ")} = ${v}.`, [b * e, Math.pow(b, e - 1), Math.pow(b, e + 1)]); },
      () => { const d = [R(1, 9), R(0, 9), R(0, 9), R(1, 9)]; if (R(0, 1)) d[R(1, 2)] = 0; const n = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
        const parts = []; if (d[0]) parts.push(`${d[0]} × 10³`); if (d[1]) parts.push(`${d[1]} × 10²`); if (d[2]) parts.push(`${d[2]} × 10¹`); parts.push(String(d[3]));
        const s = String(n), swap = s[0] !== s[1] ? s[1] + s[0] + s.slice(2) : s.slice(0, 2) + s[3] + s[2];
        return numQ(`Which number is ${parts.join(" + ")}?`, n, `${parts.join(" + ")} = ${d[0] * 1000} + ${d[1] * 100} + ${d[2] * 10} + ${d[3]} = ${n}.`, [s.includes("0") ? Number(s.replace(/0/g, "")) : null, Number(swap), Number(s.slice(0, 2) + s[3] + s[2]), n * 10]); },
      () => { let a, b, c, e, n; do { a = R(1, 4); b = R(0, 2); c = R(0, 1); e = R(0, 1); n = Math.pow(2, a) * Math.pow(3, b) * Math.pow(5, c) * Math.pow(7, e); } while (n < 12 || n > 420 || a + b + c + e < 3);
        const f = (a, b, c, e) => [a ? "2" + (a > 1 ? sup(a) : "") : "", b ? "3" + (b > 1 ? sup(b) : "") : "", c ? "5" + (c > 1 ? sup(c) : "") : "", e ? "7" + (e > 1 ? sup(e) : "") : ""].filter(Boolean).join(" × ");
        const long = [].concat(Array(a).fill(2), Array(b).fill(3), Array(c).fill(5), Array(e).fill(7)).join(" × ");
        const ws = [f(a + 1, b, c, e), f(Math.max(a - 1, 0) || 2, b + 1, c, e), f(a, b, c + 1, e), (a >= 2 ? ["4", f(a - 2, b, c, e)].filter(Boolean).join(" × ") : f(a, b + 2, c, e))];
        return txtQ(`Write ${n} as a product of prime factors.`, f(a, b, c, e), ws.filter(x => x !== f(a, b, c, e)), `Factor tree: ${n} = ${long} = ${f(a, b, c, e)}. Every factor must be prime, so 4 isn't allowed.`); },
      () => { const h = R(2, 12); let m1, m2; do { m1 = R(2, 7); m2 = R(2, 7); } while (m1 === m2 || gcd(m1, m2) !== 1); const a = h * m1, b = h * m2;
        return numQ(`What is the highest common factor (HCF) of ${a} and ${b}?`, h, `${a} = ${h} × ${m1} and ${b} = ${h} × ${m2}. ${m1} and ${m2} share no other factor, so the HCF is ${h}.`, [h * m1 * m2, Math.min(a, b), h > 3 ? h / 2 : h + 2]); },
      () => { let x, y; do { x = R(2, 12); y = R(2, 12); } while (x === y || lcm(x, y) > 120 || lcm(x, y) === Math.max(x, y) && R(0, 1)); const l = lcm(x, y);
        return numQ(`What is the lowest common multiple (LCM) of ${x} and ${y}?`, l, `Multiples of ${x}: ${[1, 2, 3, 4, 5].map(k => x * k).join(", ")}… The first one that ${y} also divides into is ${l}.`, [x * y, gcd(x, y), x + y]); },
      () => { const p = P([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]); const ws = SH([1, 9, 15, 21, 27, 33, 39, 49, 51, 57, 87, 91]).slice(0, 3);
        return txtQ("Which of these is a prime number?", String(p), ws.map(String), `${p} has exactly two factors: 1 and ${p}. (Watch out: 1 isn't prime, 51 = 3 × 17, 57 = 3 × 19 and 91 = 7 × 13.)`); }
    ] });

  const FR_DEC = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [7, 20], [1, 25], [3, 25]];
  const NICE = { 0.2: "1/5", 0.25: "1/4", 0.3: "3/10", 0.375: "3/8", 0.4: "2/5", 0.45: "9/20", 0.5: "1/2", 0.6: "3/5", 0.625: "5/8", 0.7: "7/10", 0.75: "3/4", 0.8: "4/5", 0.9: "9/10" };
  add({ id: "n3", unit: "Number", code: "VC2M7N03", icon: "🔄", title: "Fractions, decimals and percentages",
    learn: ["Equivalent and simplified fractions", "Converting between fractions, decimals and percentages", "Mixed numbers and improper fractions", "Placing positive and negative fractions on a number line"],
    html: `<h3>Equivalent fractions</h3><p>Fractions are <b>equivalent</b> if they show the same amount: <code>1/2 = 2/4 = 3/6</code>. Multiply or divide the top and bottom by the same number.</p>
      <p>To <b>simplify</b>, divide the top and bottom by their HCF: <code>18/24 → ÷6 → 3/4</code>.</p>
      <h3>Fractions, decimals and percentages</h3><table class="tbtable"><tr><th>Fraction</th><td>1/2</td><td>1/4</td><td>3/4</td><td>1/5</td><td>1/10</td><td>1/8</td></tr><tr><th>Decimal</th><td>0.5</td><td>0.25</td><td>0.75</td><td>0.2</td><td>0.1</td><td>0.125</td></tr><tr><th>Percent</th><td>50%</td><td>25%</td><td>75%</td><td>20%</td><td>10%</td><td>12.5%</td></tr></table>
      <ul><li><b>Fraction → decimal:</b> divide the top by the bottom (<code>3 ÷ 8 = 0.375</code>)</li><li><b>Decimal → percent:</b> × 100 (<code>0.375 = 37.5%</code>)</li><li><b>Percent → fraction:</b> put it over 100 and simplify (<code>35% = 35/100 = 7/20</code>)</li></ul>
      <h3>Mixed numbers</h3><p><code>2 3/4</code> means 2 wholes and 3 quarters. As an improper fraction: <code>2 × 4 + 3 = 11</code>, so <code>2 3/4 = 11/4</code>. To go back, divide: <code>11 ÷ 4 = 2 remainder 3</code>.</p>
      <h3>Negative fractions on a number line</h3><p><code>−3/4</code> is between −1 and 0. <code>−1 1/2</code> is between −2 and −1. The further left, the smaller.</p>
      <div class="tip">💡 To compare a fraction, a decimal and a percentage, turn them all into decimals first.</div>`,
    gens: [
      () => { let p, q; do { q = R(2, 9); p = R(1, q - 1); } while (gcd(p, q) !== 1); const k = R(2, 6), n = p * k, d = q * k; const part = k % 2 === 0 && k > 2 ? `${n / 2}/${d / 2}` : null;
        return txtQ(`Simplify ${n}/${d}.`, `${p}/${q}`, [part, `${q}/${p}`, p + 1 < q ? `${p + 1}/${q}` : `${p}/${q + 1}`, `${n}/${q}`].filter(Boolean), `The HCF of ${n} and ${d} is ${k}. ${n} ÷ ${k} = ${p} and ${d} ÷ ${k} = ${q}, so ${n}/${d} = ${p}/${q}.`); },
      () => { const [n, d] = P(FR_DEC); return numQ(`Write ${n}/${d} as a decimal.`, n / d, `${n} ÷ ${d} = ${N(n / d)}.`, [n / d * 10, n / 10, n / d + 0.1], { step: 0.05, allowDec: true }); },
      () => { const [x, p] = P([[0.07, 7], [0.3, 30], [0.45, 45], [0.6, 60], [0.125, 12.5], [0.85, 85], [1.2, 120], [0.05, 5], [0.9, 90]]); const f = v => N(v) + "%";
        return txtQ(`Write ${N(x)} as a percentage.`, f(p), [f(p / 10), f(x), f(p * 10)], `Multiply by 100: ${N(x)} × 100 = ${N(p)}%.`); },
      () => { const p = P([5, 10, 15, 20, 25, 35, 40, 45, 60, 75, 80]); return txtQ(`Write ${p}% as a fraction in simplest form.`, frI(p, 100), [frI(100 - p, 100), `1/${p}`, frI(p + 5, 100)], `${p}% = ${p}/100. Divide top and bottom by ${gcd(p, 100)}: ${frI(p, 100)}.`); },
      () => { let d, r; do { d = R(2, 9); r = R(1, d - 1); } while (gcd(r, d) !== 1); const w = R(1, 5), n = w * d + r;
        return txtQ(`Write ${n}/${d} as a mixed number.`, `${w} ${r}/${d}`, [`${w + 1} ${r}/${d}`, `${r} ${w}/${d}`, `${w} ${r + 1}/${d + 1}`], `${n} ÷ ${d} = ${w} remainder ${r}, so ${n}/${d} = ${w} ${r}/${d}.`); },
      () => { let d, r; do { d = R(2, 9); r = R(1, d - 1); } while (gcd(r, d) !== 1); const w = R(1, 5), n = w * d + r;
        return txtQ(`Write ${w} ${r}/${d} as an improper fraction.`, `${n}/${d}`, [`${w + r}/${d}`, `${w * r + d}/${d}`, `${n}/${w}`], `${w} × ${d} = ${w * d}, plus ${r} is ${n}. So ${w} ${r}/${d} = ${n}/${d}.`); },
      () => { const vals = SH(Object.keys(NICE).map(Number)).slice(0, 4); const rep = v => { const t = R(0, 2); return t === 0 ? NICE[v] : t === 1 ? N(v) : N(v * 100) + "%"; }; const reps = vals.map(rep); const mx = Math.max(...vals);
        return txtQ("Which of these is the largest?", reps[vals.indexOf(mx)], reps.filter((_, i) => vals[i] !== mx), `As decimals: ${reps.map((r, i) => `${r} = ${N(vals[i])}`).join(", ")}. The largest is ${reps[vals.indexOf(mx)]}.`); },
      () => { let p, q; do { q = R(2, 8); p = R(1, q - 1); } while (gcd(p, q) !== 1);
        return txtQ("Which number is between −1 and 0 on a number line?", `−${p}/${q}`, [`${p}/${q}`, `−1 ${p}/${q}`, "−2", `1 ${p}/${q}`], `−${p}/${q} is less than 0, but ${p}/${q} is less than one whole, so it's more than −1.`); }
    ] });

  add({ id: "n4", unit: "Number", code: "VC2M7N04", icon: "🎯", title: "Rounding and estimation",
    learn: ["Rounding to decimal places", "Rounding to the nearest 10, 100 or 1000", "Estimating answers", "Checking whether an answer is reasonable"],
    html: `<h3>How to round</h3><ol><li>Find the digit you're rounding to.</li><li>Look at the digit <b>straight after it</b>.</li><li>If it's <b>0–4</b>, leave the digit. If it's <b>5–9</b>, round the digit <b>up</b>.</li><li>Drop everything after it.</li></ol>
      <div class="ex"><code>3.476</code> to 1 decimal place → look at the 7 → round up → <code>3.5</code><br><code>3.476</code> to 2 decimal places → look at the 6 → round up → <code>3.48</code><br><code>12.95</code> to 1 decimal place → <code>13.0</code></div>
      <p>Whole numbers work the same way: <code>4 638</code> to the nearest hundred is <code>4 600</code> (the 3 means round down).</p>
      <h3>Estimating</h3><p>Round each number to something easy, then calculate. The symbol <b>≈</b> means "is approximately equal to".</p>
      <div class="ex"><code>4.9 × 21.3 ≈ 5 × 20 = 100</code></div>
      <h3>Is it reasonable?</h3><p>Estimate first, then compare with your calculator. If you estimate 100 and the calculator says 1043.7, you probably pressed a wrong button.</p>
      <div class="tip">💡 Only look at ONE digit after the rounding place. 2.449 to 1 decimal place is 2.4, not 2.5.</div>`,
    gens: [
      () => { const X = R(1000, 99999), q = Math.floor(X / 100), r = X % 100, ans = (r >= 50 ? q + 1 : q) / 10; const x = (X / 1000).toFixed(3);
        return txtQ(`Round ${x} to 1 decimal place.`, ans.toFixed(1), [(q / 10).toFixed(1), (Math.round(X / 10) / 100).toFixed(2), String(Math.round(X / 1000)), ((q + (r >= 50 ? 0 : 1)) / 10).toFixed(1)].filter(s => s !== ans.toFixed(1)), `Look at the second decimal place of ${x}: it's ${x[x.indexOf(".") + 2]}. ${r >= 50 ? "5 or more, so round up" : "4 or less, so leave it"}: ${ans.toFixed(1)}.`); },
      () => { const X = R(1000, 99999), q = Math.floor(X / 10), r = X % 10, ans = (r >= 5 ? q + 1 : q) / 100; const x = (X / 1000).toFixed(3);
        return txtQ(`Round ${x} to 2 decimal places.`, ans.toFixed(2), [(q / 100).toFixed(2), ((q + 1) / 100).toFixed(2), (Math.round(X / 100) / 10).toFixed(1), ((q + 2) / 100).toFixed(2)].filter(s => s !== ans.toFixed(2)), `Look at the third decimal place: it's ${r}. ${r >= 5 ? "5 or more, so round up" : "4 or less, so leave it"}: ${ans.toFixed(2)}.`); },
      () => { const p = P([10, 100, 1000]), n = R(p * 2 + 1, p * 99), ans = Math.round(n / p) * p; const nm = { 10: "ten", 100: "hundred", 1000: "thousand" }[p];
        return numQ(`Round ${n} to the nearest ${nm}.`, ans, `Look at the digit after the ${nm}s place. ${n} rounds to ${ans}.`, [Math.floor(n / p) * p === ans ? Math.ceil(n / p) * p : Math.floor(n / p) * p, Math.round(n / (p * 10)) * p * 10, Math.round(n / (p / 10 || 1)) * (p / 10 || 1)], { step: p }); },
      () => { const ai = R(2, 9), ad = R(1, 9), bi = R(11, 98), bd = R(1, 9); const a = ai + ad / 10, b = bi + bd / 10; const ra = ad >= 5 ? ai + 1 : ai, v = bi * 10 + bd, rb = Math.round(v / 100) * 10; const est = ra * rb;
        return numQ(`Estimate ${N(a)} × ${N(b)} by rounding each number first.`, est, `${N(a)} ≈ ${ra} and ${N(b)} ≈ ${rb}, so ${N(a)} × ${N(b)} ≈ ${ra} × ${rb} = ${est}.`, [est * 10, est / 10, ra + rb], { step: rb }); },
      () => { const a = R(21, 89) + R(1, 9) / 10, b = R(3, 9) + R(1, 9) / 10, real = a * b, ok = R(0, 1) === 1, shown = ok ? real : real * 10; const est = Math.round(a / 10) * 10 * Math.round(b);
        return txtQ(`Mia's calculator says ${N(a)} × ${N(b)} = ${N(Math.round(shown * 100) / 100)}. Is that reasonable?`, ok ? "Yes, it's close to the estimate" : `No, it should be about ${est}`, ok ? [`No, it should be about ${est * 10}`, `No, it should be about ${est / 10}`, `No, it should be about ${est + 100}`] : ["Yes, it's close to the estimate", `No, it should be about ${est * 10}`, `No, it should be about ${est / 10}`], `Estimate: ${N(a)} ≈ ${Math.round(a / 10) * 10} and ${N(b)} ≈ ${Math.round(b)}, so the answer should be about ${est}. ${ok ? "The calculator answer is close, so it's reasonable." : "The calculator answer is 10 times too big, so a button was probably pressed wrong."}`); }
    ] });

  add({ id: "n5", unit: "Number", code: "VC2M7N05", icon: "✖️", title: "Multiplying and dividing fractions and decimals",
    learn: ["Multiplying fractions", "Dividing fractions (keep, change, flip)", "Multiplying and dividing decimals", "Multiplying and dividing by 10, 100 and 1000"],
    html: `<h3>Multiplying fractions</h3><p>Multiply the tops, multiply the bottoms, then simplify: <code>2/3 × 4/5 = 8/15</code>.</p>
      <div class="ex"><code>3/4 × 2/9 = 6/36 = 1/6</code><br>Fraction of a whole number: <code>2/3 × 12 = 24/3 = 8</code></div>
      <h3>Dividing fractions</h3><p><b>Keep</b> the first fraction, <b>change</b> ÷ to ×, <b>flip</b> the second fraction.</p>
      <div class="ex"><code>3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 1 1/2</code></div><p>This makes sense: dividing by 1/2 asks "how many halves fit in 3/4?" The answer is one and a half.</p>
      <h3>Multiplying decimals</h3><p>Ignore the decimal points, multiply, then put back as many decimal places as the question had altogether.</p>
      <div class="ex"><code>0.3 × 0.4</code> → <code>3 × 4 = 12</code> → 2 decimal places → <code>0.12</code></div>
      <h3>Dividing decimals</h3><p>Dividing by a whole number: divide as normal and keep the point in line: <code>7.2 ÷ 3 = 2.4</code>.</p><p>Dividing by a decimal: multiply both numbers by 10 (or 100) until you're dividing by a whole number: <code>6 ÷ 0.2 = 60 ÷ 2 = 30</code>.</p>
      <h3>Powers of 10</h3><p>× 10 moves every digit one place left (bigger); ÷ 10 moves every digit one place right (smaller): <code>3.45 × 100 = 345</code>, <code>3.45 ÷ 100 = 0.0345</code>.</p>
      <div class="tip">💡 Multiplying by a number less than 1 makes the answer smaller. Dividing by a number less than 1 makes it bigger.</div>`,
    gens: [
      () => { const b = R(2, 9), d = R(2, 9), a = cop(b), c = cop(d); return txtQ(`${a}/${b} × ${c}/${d} = ?`, fr(a * c, b * d), [fr(a * d, b * c), `${a + c}/${b + d}`, fr(a * c + 1, b * d)], `Tops: ${a} × ${c} = ${a * c}. Bottoms: ${b} × ${d} = ${b * d}. ${eqS(a * c, b * d)}.`); },
      () => { const b = R(2, 9), d = R(2, 9), a = cop(b), c = cop(d); return txtQ(`${a}/${b} ÷ ${c}/${d} = ?`, fr(a * d, b * c), [fr(a * c, b * d), fr(b * c, a * d), fr(a * d + b, b * c)], `Keep, change, flip: ${a}/${b} × ${d}/${c} = ${eqS(a * d, b * c)}.`); },
      () => { const d = P([2, 3, 4, 5, 6, 8]), a = R(1, d - 1), k = R(2, 9), n = d * k; return numQ(`${a}/${d} × ${n} = ?`, a * k, `${n} ÷ ${d} = ${k}, then × ${a} = ${a * k}.`, [n * a, n / a, a + n]); },
      () => { const x = R(1, 9), y = R(2, 9), big = R(0, 1); const xi = big ? R(11, 59) : x; return numQ(`${N(xi / 10)} × ${N(y / 10)} = ?`, xi * y / 100, `${xi} × ${y} = ${xi * y}. There are 2 decimal places in the question, so the answer is ${N(xi * y / 100)}.`, [xi * y / 10, xi * y / 1000, (xi + y) / 10], { step: 0.01, allowDec: true }); },
      () => { const xi = R(11, 9999), x = xi / 100, p = P([10, 100, 1000]), mul = R(0, 1) === 1; const ans = mul ? xi * p / 100 : xi / (100 * p);
        return numQ(`${N(x)} ${mul ? "×" : "÷"} ${p} = ?`, ans, `${mul ? "×" : "÷"} ${p} moves every digit ${String(p).length - 1} place${p > 10 ? "s" : ""} to the ${mul ? "left (bigger)" : "right (smaller)"}: ${N(ans)}.`, [mul ? xi / (100 * p) : xi * p / 100, mul ? xi * p / 1000 : xi / (1000 * p), mul ? xi * p / 10 : xi / (10 * p)], { step: ans / 10 || 0.1, allowDec: true }); },
      () => { const d = R(2, 9), q = R(11, 99); return numQ(`${N(q * d / 10)} ÷ ${d} = ?`, q / 10, `Think ${q * d} ÷ ${d} = ${q}, then put the decimal point back: ${N(q / 10)}.`, [q, q / 100, q / 10 + 1], { step: 0.1, allowDec: true }); },
      () => { const t = P([2, 4, 5]), k = R(2, 20); const dv = k * t / 10; return numQ(`${N(dv)} ÷ ${N(t / 10)} = ?`, k, `Multiply both by 10: ${N(dv * 10)} ÷ ${t} = ${k}.`, [k / 10, k * 10, dv * t / 10], { allowDec: true }); }
    ] });

  add({ id: "n6", unit: "Number", code: "VC2M7N06", icon: "➕", title: "Working with fractions and decimals",
    learn: ["Adding and subtracting fractions with different denominators", "Adding mixed numbers", "Adding and subtracting decimals", "Order of operations in problems"],
    html: `<h3>Adding and subtracting fractions</h3><p>You can only add fractions when the bottoms (denominators) match. Use the LCM to find a common denominator.</p>
      <div class="ex"><code>1/3 + 1/4 = 4/12 + 3/12 = 7/12</code><br><code>5/6 − 1/4 = 10/12 − 3/12 = 7/12</code></div>
      <p>Never add the bottoms! <code>1/3 + 1/4</code> is NOT <code>2/7</code>.</p>
      <h3>Mixed numbers</h3><p>Add the wholes, then add the fractions: <code>2 1/2 + 1 2/3 = 3 + 3/6 + 4/6 = 3 + 7/6 = 4 1/6</code>.</p>
      <h3>Decimals</h3><p>Line up the decimal points, and fill gaps with zeros: <code>12.50 + 3.75 = 16.25</code>.</p>
      <h3>Order of operations (BODMAS)</h3><p><b>B</b>rackets, <b>O</b>rders, <b>D</b>ivision and <b>M</b>ultiplication (left to right), <b>A</b>ddition and <b>S</b>ubtraction (left to right).</p>
      <div class="ex"><code>18 − 2 × (3 + 1) = 18 − 2 × 4 = 18 − 8 = 10</code></div>
      <div class="tip">💡 Word clues: <b>sum</b> = add, <b>difference</b> = subtract, <b>product</b> = multiply, <b>quotient</b> = divide.</div>`,
    gens: [
      () => { let b, d; do { b = R(2, 9); d = R(2, 9); } while (b === d); const a = cop(b), c = cop(d); const L = lcm(b, d);
        return txtQ(`${a}/${b} + ${c}/${d} = ?`, fr(a * d + c * b, b * d), [`${a + c}/${b + d}`, fr(a * c, b * d), fr(a * d + c * b + L / Math.min(b, d), b * d)], `Common denominator ${L}: ${a * L / b}/${L} + ${c * L / d}/${L} = ${eqS(a * L / b + c * L / d, L)}.`); },
      () => { let a, b, c, d; do { b = R(2, 9); d = R(2, 9); a = cop(b); c = cop(d); } while (b === d || a * d <= c * b); const L = lcm(b, d);
        return txtQ(`${a}/${b} − ${c}/${d} = ?`, fr(a * d - c * b, b * d), [a !== c && b !== d ? `${Math.abs(a - c)}/${Math.abs(b - d)}` : null, fr(a * d + c * b, b * d), fr(a * d - c * b + 1, b * d)].filter(Boolean), `Common denominator ${L}: ${a * L / b}/${L} − ${c * L / d}/${L} = ${eqS(a * L / b - c * L / d, L)}.`); },
      () => { const b = P([2, 3, 4, 5, 6, 8]), d = P([2, 3, 4, 6]); let a, c; do { a = R(1, b - 1); c = R(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1); const w1 = R(1, 4), w2 = R(1, 3); const num = (w1 * b + a) * d + (w2 * d + c) * b, den = b * d;
        return txtQ(`${w1} ${a}/${b} + ${w2} ${c}/${d} = ?`, fr(num, den), [fr(num + den, den), fr(num - den, den), fr(a * d + c * b, den)], `Wholes: ${w1} + ${w2} = ${w1 + w2}. Fractions: ${a}/${b} + ${c}/${d} = ${fr(a * d + c * b, den)}. Total: ${fr(num, den)}.`); },
      () => { const x = R(100, 9999), y = R(10, 999), plus = R(0, 1) === 1 || x <= y * 10; const ans = plus ? (x + y) / 100 : (x - y) / 100;
        return numQ(`${N(x / 100)} ${plus ? "+" : "−"} ${N(y / 100)} = ?`, ans, `Line up the decimal points and ${plus ? "add" : "subtract"}: ${N(ans)}.`, [plus ? (x + y * 10) / 100 : (x - y * 10) / 100, plus ? (x * 10 + y) / 1000 : ans + 1, ans + 0.1], { step: 0.1, allowDec: true }); },
      () => { if (R(0, 1)) { const c = R(1, 5), d = R(1, 5), b = R(2, 5), a = b * (c + d) + R(1, 20); const ans = a - b * (c + d);
          return numQ(`${a} − ${b} × (${c} + ${d}) = ?`, ans, `Brackets: ${c} + ${d} = ${c + d}. Multiply: ${b} × ${c + d} = ${b * (c + d)}. Subtract: ${a} − ${b * (c + d)} = ${ans}.`, [(a - b) * (c + d), a - b * c + d, a + b * (c + d)]); }
        const c = R(2, 6), k = R(2, 9), d = R(1, 9), a = R(1, c * k - 1), b = c * k - a; const ans = k + d;
        return numQ(`(${a} + ${b}) ÷ ${c} + ${d} = ?`, ans, `Brackets: ${a} + ${b} = ${a + b}. Divide: ${a + b} ÷ ${c} = ${k}. Add: ${k} + ${d} = ${ans}.`, [(a + b) / (c + d), a + b / c + d, k * d]); },
      () => { const [b, d] = P([[3, 4], [4, 6], [3, 6], [2, 3], [4, 8], [3, 8]]); let a, c; do { a = R(1, b - 1); c = R(1, d - 1); } while (gcd(a, b) !== 1 || gcd(c, d) !== 1); const nm = SH(["Sam", "Priya", "Jay", "Mei", "Leo", "Ava"]);
        return txtQ(`${nm[0]} ate ${a}/${b} of a pizza and ${nm[1]} ate ${c}/${d} of the same-sized pizza. How much pizza did they eat altogether?`, fr(a * d + c * b, b * d), [`${a + c}/${b + d}`, fr(a * c, b * d), fr(Math.abs(a * d - c * b) || 1, b * d)], `${a}/${b} + ${c}/${d} = ${fr(a * d + c * b, b * d)} of a pizza.`); }
    ] });

  add({ id: "n7", unit: "Number", code: "VC2M7N07 · VC2M7N10", icon: "💯", title: "Percentages and best buys",
    learn: ["Finding a percentage of an amount", "Writing one amount as a percentage of another", "Discounts and increases", "Working out the best buy"],
    html: `<h3>Percentage of an amount</h3><p><b>Method 1, build from 10%:</b> 35% of 80 → 10% = 8, so 30% = 24 and 5% = 4 → <code>24 + 4 = 28</code>.</p><p><b>Method 2, multiply:</b> <code>35% of 80 = 0.35 × 80 = 28</code>.</p>
      <h3>One amount as a percentage of another</h3><p>Divide the part by the whole, then × 100.</p><div class="ex">18 out of 24 → <code>18 ÷ 24 = 0.75</code> → <code>75%</code></div>
      <h3>Discounts and increases</h3><div class="ex">20% off $45: 20% of 45 = <code>$9</code>, so the sale price is <code>$45 − $9 = $36</code>.<br>Shortcut: 20% off means you pay 80%: <code>0.8 × 45 = 36</code>.</div>
      <h3>Best buys</h3><p>Compare the <b>unit price</b>: the price for the same amount of each.</p>
      <div class="ex">500 g for $4.00 → <code>$0.80 per 100 g</code><br>750 g for $5.40 → <code>$0.72 per 100 g</code> ← better buy</div>
      <div class="tip">💡 The bigger pack isn't always cheaper. Always check the unit price.</div>`,
    gens: [
      () => { const p = P([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), n = R(1, 20) * 20, ans = n * p / 100; return numQ(`What is ${p}% of ${n}?`, ans, `${p}% of ${n} = ${n} × ${p} ÷ 100 = ${N(ans)}.`, [n * p / 10, n - ans, ans + 10]); },
      () => { const b = P([20, 25, 40, 50, 80, 200]); let p; do { p = P([5, 10, 20, 25, 40, 50, 60, 75, 80]); } while (!Number.isInteger(b * p / 100) || b * p / 100 === 0); const a = b * p / 100; const f = v => N(v) + "%";
        return txtQ(`${a} out of ${b} is what percentage?`, f(p), [f(100 - p), f(a), f(Math.round(a / b * 1000) / 100)].filter(x => x !== f(p)), `${a} ÷ ${b} = ${N(a / b)}, and × 100 = ${p}%.`); },
      () => { const price = R(4, 40) * 5, p = P([10, 20, 25, 30, 40, 50]), off = price * p / 100; return numQ(`A $${price} jacket is ${p}% off. What is the sale price?`, price - off, `${p}% of $${price} is ${money(off)}. ${money(price)} − ${money(off)} = ${money(price - off)}.`, [off, price - p, price + off], { fmt: money, step: 5 }); },
      () => { const price = R(2, 20) * 10, p = P([10, 20, 25, 50]), up = price * p / 100; return numQ(`A $${price} concert ticket goes up by ${p}%. What is the new price?`, price + up, `${p}% of $${price} is ${money(up)}. ${money(price)} + ${money(up)} = ${money(price + up)}.`, [up, price + p, price - up], { fmt: money, step: 5 }); },
      () => { const s1 = P([200, 250, 400, 500]), s2 = P([600, 750, 1000]); let u1, u2; do { u1 = R(5, 15) * 10; u2 = R(5, 15) * 10; } while (u1 === u2);
        const p1 = u1 * s1 / 100, p2 = u2 * s2 / 100; const A = `${s1} g for ${money(p1 / 100)}`, B = `${s2} g for ${money(p2 / 100)}`;
        const res = opts(u1 < u2 ? A : B, [u1 < u2 ? B : A, "They're the same value"]);
        return { q: `Which is the better buy: ${A} or ${B}?`, o: res.o, a: res.a, w: `Per 100 g: ${A} is ${money(u1 / 100)}, and ${B} is ${money(u2 / 100)}. The cheaper unit price is the better buy.` }; },
      () => { const n = R(101, 999); return numQ(`What is 1% of ${n}?`, n / 100, `1% means divide by 100: ${n} ÷ 100 = ${N(n / 100)}.`, [n / 10, n / 1000, n - 1], { step: 0.1, allowDec: true }); }
    ] });

  add({ id: "n8", unit: "Number", code: "VC2M7N08", icon: "🌡️", title: "Integers",
    learn: ["Ordering integers on a number line", "Adding and subtracting integers", "Using integers in real life, like temperature"],
    html: `<h3>What are integers?</h3><p>Integers are whole numbers, including <b>negatives</b> and <b>zero</b>: … −3, −2, −1, 0, 1, 2, 3 …</p>
      <p>On a number line, numbers get smaller as you go left. So <code>−8 &lt; −3</code>, even though 8 is bigger than 3.</p>
      <h3>Adding and subtracting</h3><ul><li><b>Add a positive:</b> move right. <code>−4 + 6 = 2</code></li><li><b>Subtract a positive:</b> move left. <code>3 − 7 = −4</code></li><li><b>Add a negative</b> = subtract: <code>5 + (−8) = 5 − 8 = −3</code></li><li><b>Subtract a negative</b> = add: <code>2 − (−5) = 2 + 5 = 7</code></li></ul>
      <h3>Real life</h3><p>Temperatures, bank balances and heights above or below sea level all use integers.</p>
      <div class="ex">It's −3°C at 6 am and 9°C at noon. The temperature rose by <code>9 − (−3) = 12</code> degrees.</div>
      <div class="tip">💡 Two signs side by side: same signs (+ + or − −) become +, different signs (+ − or − +) become −.</div>`,
    gens: [
      () => { const a = R(-20, 20); let b; do { b = R(-15, 15); } while (b === 0); return numQ(`${N(a)} + ${sgn(b)} = ?`, a + b, b < 0 ? `Adding a negative is the same as subtracting: ${N(a)} − ${-b} = ${N(a + b)}.` : `Start at ${N(a)} and move ${b} right: ${N(a + b)}.`, [a - b, -(a + b), Math.abs(a) + Math.abs(b)], { allowNeg: true, step: 2 }); },
      () => { const a = R(-15, 15); let b; do { b = R(-12, 12); } while (b === 0); return numQ(`${N(a)} − ${sgn(b)} = ?`, a - b, b < 0 ? `Subtracting a negative is the same as adding: ${N(a)} + ${-b} = ${N(a - b)}.` : `Start at ${N(a)} and move ${b} left: ${N(a - b)}.`, [a + b, b - a, -(a - b)], { allowNeg: true, step: 2 }); },
      () => { const s = new Set(); s.add(R(-20, -1)); s.add(R(-20, -1)); while (s.size < 4) s.add(R(-20, 20)); const v = [...s]; const mn = Math.min(...v);
        return txtQ("Which number is the smallest?", N(mn), v.filter(x => x !== mn).map(N), `On a number line, the number furthest to the left is the smallest. That's ${N(mn)}.`); },
      () => { const t = R(-10, 5), c = R(3, 15), rise = R(0, 1) === 1, ans = rise ? t + c : t - c; const place = P(["Ballarat", "Falls Creek", "Mount Buller", "Canberra"]);
        return numQ(`In ${place} it was ${N(t)}°C. The temperature ${rise ? "rose" : "dropped"} by ${c} degrees. What is the temperature now?`, ans, `${N(t)} ${rise ? "+" : "−"} ${c} = ${N(ans)}°C.`, [rise ? t - c : t + c, Math.abs(t) + c, -ans], { allowNeg: true, fmt: x => N(x) + "°C", step: 2 }); },
      () => { const lo = R(-12, -1), hi = R(1, 15); return numQ(`The overnight low was ${N(lo)}°C and the daytime high was ${hi}°C. How many degrees warmer was the high?`, hi - lo, `${hi} − (${N(lo)}) = ${hi} + ${-lo} = ${hi - lo} degrees.`, [hi + lo, hi - lo + 2, -lo], { fmt: x => N(x) + " degrees" }); },
      () => { let a, b; do { a = R(-15, -1); b = R(-15, -1); } while (a >= b);
        return txtQ("Which statement is true?", `${N(a)} < ${N(b)}`, [`${N(a)} > ${N(b)}`, `${N(b)} < ${N(a)}`, `0 < ${N(a)}`], `${N(a)} is further left on the number line than ${N(b)}, so ${N(a)} < ${N(b)}.`); }
    ] });

  add({ id: "n9", unit: "Number", code: "VC2M7N09 · VC2M7M06", icon: "⚖️", title: "Ratios and scale",
    learn: ["What a ratio means", "Simplifying and finding equivalent ratios", "Sharing an amount in a ratio", "Scaling recipes and scale drawings"],
    html: `<h3>What is a ratio?</h3><p>A ratio compares two (or more) amounts. If a class has 3 cats and 2 dogs as pets, the ratio of cats to dogs is <code>3 : 2</code>. <b>Order matters</b>: dogs to cats is <code>2 : 3</code>.</p>
      <h3>Simplifying</h3><p>Divide both parts by their HCF: <code>12 : 18 → ÷6 → 2 : 3</code>. Equivalent ratios are made by multiplying or dividing both parts by the same number: <code>2 : 3 = 4 : 6 = 10 : 15</code>.</p>
      <h3>Ratios and fractions</h3><p>In <code>2 : 3</code> there are 5 parts altogether, so the first amount is <code>2/5</code> of the total.</p>
      <h3>Sharing in a ratio</h3><div class="ex">Share $40 in the ratio 3 : 5.<br>Total parts: <code>3 + 5 = 8</code>. One part: <code>$40 ÷ 8 = $5</code>.<br>Shares: <code>3 × $5 = $15</code> and <code>5 × $5 = $25</code>.</div>
      <h3>Scale</h3><p>A recipe for 4 people needs 2 cups of flour. For 12 people (3 times as many) you need <code>3 × 2 = 6</code> cups.</p><p>On a scale drawing of <code>1 : 100</code>, 1 cm on paper is 100 cm (1 m) in real life.</p>
      <div class="tip">💡 Check your shares add up to the total: $15 + $25 = $40 ✓</div>`,
    gens: [
      () => { let p, q; do { p = R(1, 9); q = R(1, 9); } while (p === q || gcd(p, q) !== 1); const k = R(2, 9), a = p * k, b = q * k; const part = k % 2 === 0 && k > 2 ? `${a / 2} : ${b / 2}` : null;
        return txtQ(`Simplify the ratio ${a} : ${b}.`, `${p} : ${q}`, [`${q} : ${p}`, part, `${p + 1} : ${q}`, `${a} : ${q}`].filter(Boolean), `The HCF of ${a} and ${b} is ${k}. ${a} ÷ ${k} = ${p} and ${b} ÷ ${k} = ${q}.`); },
      () => { let p, q; do { p = R(1, 7); q = R(1, 7); } while (p === q); const u = R(2, 15), T = (p + q) * u, big = R(0, 1) === 1; const nm = SH(["Zara", "Tom", "Aisha", "Ben", "Kai", "Lily"]);
        const ans = big ? Math.max(p, q) * u : Math.min(p, q) * u, who = (big ? (p > q) : (p < q)) ? nm[0] : nm[1];
        return numQ(`${nm[0]} and ${nm[1]} share $${T} in the ratio ${p} : ${q}. How much does ${who} get?`, ans, `Total parts: ${p} + ${q} = ${p + q}. One part: $${T} ÷ ${p + q} = $${u}. ${who} gets ${ans / u} × $${u} = $${ans}.`, [T - ans, T / 2, T / Math.max(p, q)], { fmt: x => "$" + N(x) }); },
      () => { let p, q; do { p = R(1, 9); q = R(1, 9); } while (p === q || gcd(p, q) !== 1); const k = R(2, 8);
        return numQ(`${p} : ${q} = ${p * k} : ?`, q * k, `${p} was multiplied by ${k} to get ${p * k}, so multiply ${q} by ${k}: ${q * k}.`, [q + (p * k - p), p * k * q, q * k + 1]); },
      () => { let p, q; do { p = R(1, 7); q = R(1, 7); } while (p === q || gcd(p, q) !== 1);
        return txtQ(`The ratio of boys to girls in a club is ${p} : ${q}. What fraction of the club are boys?`, frI(p, p + q), [`${p}/${q}`, frI(q, p + q), `1/${p}`].filter(x => x !== frI(p, p + q)), `There are ${p} + ${q} = ${p + q} parts, and ${p} of them are boys, so boys are ${frI(p, p + q)}.`); },
      () => { const x = R(2, 4), n = R(2, 4), k = R(2, 4), m = n * k; const food = P([["cups of flour", "cups"], ["eggs", "eggs"], ["tablespoons of sugar", "tablespoons"]]);
        return numQ(`A recipe for ${n} people uses ${x} ${food[0]}. How many ${food[1]} are needed for ${m} people?`, x * k, `${m} people is ${k} times as many as ${n}, so use ${k} × ${x} = ${x * k} ${food[1]}.`, [x + (m - n), x * m, x * k + 1]); },
      () => { const s = P([100, 200, 500, 1000]), d = R(2, 12); const f = v => N(v) + " m";
        return txtQ(`A plan has a scale of 1 : ${s}. A wall is ${d} cm long on the plan. How long is the real wall?`, f(d * s / 100), [f(d * s), f(d * s / 1000), f(d)].filter(x => x !== f(d * s / 100)), `1 cm on the plan = ${s} cm in real life. ${d} × ${s} = ${d * s} cm = ${N(d * s / 100)} m.`); }
    ] });

  /* ===================== ALGEBRA ===================== */
  add({ id: "a1", unit: "Algebra", code: "VC2M7A01 · VC2M7A06", icon: "🔤", title: "Variables and formulas",
    learn: ["What a variable is", "Writing expressions from words", "Substituting values into formulas", "How changing one variable changes the result"],
    html: `<h3>Variables</h3><p>A <b>variable</b> is a letter that stands for a number that can change. An <b>expression</b> is made of numbers, variables and operations, like <code>3n + 2</code>. A <b>formula</b> is a rule that connects variables with an equals sign, like <code>A = l × w</code>.</p>
      <h3>Algebra shorthand</h3><ul><li><code>3n</code> means 3 × n (the number goes first)</li><li><code>n/4</code> means n ÷ 4</li><li><code>n²</code> means n × n</li></ul>
      <table class="tbtable"><tr><th>Words</th><th>Expression</th></tr><tr><td>5 more than n</td><td>n + 5</td></tr><tr><td>5 less than n</td><td>n − 5</td></tr><tr><td>n less than 5</td><td>5 − n</td></tr><tr><td>5 times n</td><td>5n</td></tr><tr><td>double n, then add 3</td><td>2n + 3</td></tr></table>
      <h3>Substitution</h3><p>Replace each letter with its value, then use BODMAS.</p>
      <div class="ex">Perimeter of a rectangle: <code>P = 2l + 2w</code>. If l = 7 and w = 4: <code>P = 2 × 7 + 2 × 4 = 14 + 8 = 22</code>.</div>
      <h3>Changing variables</h3><p>In <code>A = l × w</code>, if you double l, the area doubles. If you double both l and w, the area becomes 4 times bigger.</p>
      <div class="tip">💡 When x = 4, 3x is 3 × 4 = 12, NOT 34!</div>`,
    gens: [
      () => { const x = R(2, 10), a = R(2, 9), b = R(1, 12); const forms = [[`${a}x + ${b}`, a * x + b, [Number(`${a}${x}`) + b, a + x + b]], [`${a}x − ${b}`, a * x - b, [Number(`${a}${x}`) - b, a + x - b]], [`x² + ${b}`, x * x + b, [2 * x + b, x + b]], [`${a}(x + ${b})`, a * (x + b), [a * x + b, a + x + b]]];
        const [e, v, ws] = P(forms); return numQ(`What is ${e} when x = ${x}?`, v, `Replace x with ${x}: ${e.replace(/x²/g, `${x}²`).replace(/(\d)x/g, `$1 × ${x}`).replace(/x/g, String(x))} = ${v}.`, ws, { allowNeg: true }); },
      () => { const m = R(2, 9), n = R(2, 9), b = R(1, 9); const forms = [[`3m + n`, 3 * m + n, `3 × ${m} + ${n}`, [3 + m + n, Number(`3${m}`) + n]], [`mn − ${b}`, m * n - b, `${m} × ${n} − ${b}`, [m + n - b, Number(`${m}${n}`) - b]], [`2(m + n)`, 2 * (m + n), `2 × (${m} + ${n})`, [2 * m + n, m + n + 2]]];
        const [e, v, sub, ws] = P(forms); return numQ(`If m = ${m} and n = ${n}, what is ${e}?`, v, `${sub} = ${v}.`, ws, { allowNeg: true }); },
      () => { const l = R(3, 20), w = R(2, 15); return numQ(`Use P = 2l + 2w to find the perimeter of a rectangle with l = ${l} cm and w = ${w} cm.`, 2 * l + 2 * w, `P = 2 × ${l} + 2 × ${w} = ${2 * l} + ${2 * w} = ${2 * l + 2 * w} cm.`, [l * w, l + w, 2 * l + w], { fmt: unit("cm") }); },
      () => { const k = R(3, 9); const F = { add: `n + ${k}`, sub: `n − ${k}`, rsub: `${k} − n`, mul: `${k}n`, div: `n/${k}`, dbl: `2n + ${k}`, brk: `2(n + ${k})` };
        const words = [["add", `${k} more than n`], ["add", `n increased by ${k}`], ["sub", `${k} less than n`], ["sub", `n decreased by ${k}`], ["rsub", `n less than ${k}`], ["rsub", `${k} take away n`], ["mul", `${k} times n`], ["mul", `the product of ${k} and n`], ["div", `n divided by ${k}`], ["dbl", `${k} more than double n`], ["brk", `double the sum of n and ${k}`]];
        const [key, phrase] = P(words); return txtQ(`Which expression means "${phrase}"?`, F[key], Object.keys(F).filter(x => x !== key).map(x => F[x]), `"${phrase}" is written ${F[key]}.`); },
      () => { const t = R(2, 5), s = R(8, 20) * 5, d = s * t; return numQ(`A car travels ${d} km in ${t} hours. Use s = d ÷ t to find its average speed.`, s, `s = ${d} ÷ ${t} = ${s} km/h.`, [d * t, d - t, s + 10], { fmt: unit("km/h"), step: 5 }); },
      () => { const v = P([["l is doubled and w stays the same", "A doubles", ["A stays the same", "A halves", "A becomes 4 times bigger"]], ["both l and w are doubled", "A becomes 4 times bigger", ["A doubles", "A stays the same", "A becomes 8 times bigger"]], ["l is tripled and w stays the same", "A triples", ["A doubles", "A becomes 9 times bigger", "A stays the same"]], ["l is doubled and w is halved", "A stays the same", ["A doubles", "A halves", "A becomes 4 times bigger"]]]);
        return txtQ(`In the formula A = l × w, what happens to A if ${v[0]}?`, v[1], v[2], `Try numbers: l = 2, w = 4 gives A = 8. Make the change and work out A again to see. The answer is: ${v[1]}.`); }
    ] });

  const vv = () => P(["x", "y", "a", "m", "n", "p"]);
  const term = (c, v) => (c === 1 ? "" : String(c)) + v;
  add({ id: "a2", unit: "Algebra", code: "VC2M7A02", icon: "🧩", title: "Algebra laws and expressions",
    learn: ["The commutative, associative and distributive laws", "Expanding brackets", "Collecting like terms", "Using the laws for mental maths"],
    html: `<h3>Commutative law</h3><p>Order doesn't matter for + and ×: <code>3 + 8 = 8 + 3</code> and <code>4 × 7 = 7 × 4</code>. It does NOT work for − or ÷ (<code>8 − 3 ≠ 3 − 8</code>).</p>
      <h3>Associative law</h3><p>Grouping doesn't matter for + and ×: <code>(2 + 5) + 5 = 2 + (5 + 5)</code>. Handy for mental maths!</p>
      <h3>Distributive law</h3><p><code>a(b + c) = ab + ac</code>. Multiply everything inside the brackets.</p>
      <div class="ex"><code>6 × 13 = 6 × 10 + 6 × 3 = 60 + 18 = 78</code><br><code>7 × 98 = 7 × 100 − 7 × 2 = 700 − 14 = 686</code></div>
      <h3>Expanding brackets</h3><div class="ex"><code>3(x + 4) = 3x + 12</code><br><code>5(2a − 1) = 10a − 5</code></div>
      <h3>Like terms</h3><p>Like terms have exactly the same letter part. You can add them: <code>3x + 5x = 8x</code>, <code>4a + 2b + a = 5a + 2b</code>. You can't combine <code>x</code> with <code>y</code>, or <code>x</code> with <code>x²</code>.</p>
      <div class="tip">💡 Expanding: multiply the number outside by EVERY term inside. 3(x + 4) is not 3x + 4.</div>`,
    gens: [
      () => { const a = R(2, 9), b = R(1, 9), v = vv(); return txtQ(`Expand ${a}(${v} + ${b}).`, `${a}${v} + ${a * b}`, [`${a}${v} + ${b}`, `${v} + ${a * b}`, `${a}${v} + ${a + b}`], `Multiply ${a} by each term: ${a} × ${v} = ${a}${v} and ${a} × ${b} = ${a * b}.`); },
      () => { const a = R(2, 6), c = R(1, 4), b = R(1, 9), v = vv(); const cv = term(c, v); return txtQ(`Expand ${a}(${cv} − ${b}).`, `${term(a * c, v)} − ${a * b}`, [`${term(a * c, v)} − ${b}`, `${term(a * c, v)} + ${a * b}`, `${term(a + c, v)} − ${a * b}`], `${a} × ${cv} = ${term(a * c, v)} and ${a} × ${b} = ${a * b}, so the answer is ${term(a * c, v)} − ${a * b}.`); },
      () => { const p = R(2, 8), q = R(1, 8), r = R(1, 6), x = P(["x", "a", "m"]), y = P(["y", "b", "n"]);
        return txtQ(`Simplify ${term(p, x)} + ${term(q, y)} + ${term(r, x)}.`, `${term(p + r, x)} + ${term(q, y)}`, [`${p + q + r}${x}${y}`, `${term(p + q + r, x)}`, `${term(p + r, x)} + ${q}`], `Collect like terms: ${term(p, x)} + ${term(r, x)} = ${term(p + r, x)}. ${term(q, y)} is a different term, so it stays: ${term(p + r, x)} + ${term(q, y)}.`); },
      () => { const a = R(2, 9), b = R(2, 9), c = R(2, 9); const L = ["Commutative law", "Associative law", "Distributive law", "None (it isn't true)"];
        const v = P([[`${a} + ${b} = ${b} + ${a}`, 0], [`${a} × ${b} = ${b} × ${a}`, 0], [`(${a} + ${b}) + ${c} = ${a} + (${b} + ${c})`, 1], [`(${a} × ${b}) × ${c} = ${a} × (${b} × ${c})`, 1], [`${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ${c}`, 2], [`${a + b} − ${a} = ${a} − ${a + b}`, 3]]);
        const res = opts(L[v[1]], L.filter((_, i) => i !== v[1])); return { q: `Which law does this show? ${v[0]}`, o: res.o, a: res.a, w: v[1] === 3 ? "Subtraction isn't commutative: swapping the order changes the answer." : v[1] === 0 ? "Swapping the order of + or × doesn't change the answer: that's the commutative law." : v[1] === 1 ? "Changing the grouping (brackets) of + or × doesn't change the answer: that's the associative law." : "Multiplying a sum by multiplying each part separately is the distributive law." }; },
      () => { const a = R(3, 9), n = P([99, 98, 101, 102, 49, 51, 19, 21]); const base = Math.round(n / 10) * 10 === n ? n : (n > 90 ? 100 : n > 40 ? 50 : 20), diff = n - base;
        return numQ(`Use the distributive law to work out ${a} × ${n}.`, a * n, `${a} × ${n} = ${a} × ${base} ${diff < 0 ? "−" : "+"} ${a} × ${Math.abs(diff)} = ${a * base} ${diff < 0 ? "−" : "+"} ${a * Math.abs(diff)} = ${a * n}.`, [a * n + a, a * n - a, a * base]); },
      () => { const k = R(2, 6), b = R(1, 9), v = vv(); return txtQ(`Which expression means "${k} lots of (${v} plus ${b})"?`, `${k}(${v} + ${b})`, [`${k}${v} + ${b}`, `${k} + ${v} + ${b}`, `${v} + ${k} × ${b} + ${k}`], `"${k} lots of" the whole of (${v} + ${b}) needs brackets: ${k}(${v} + ${b}). Without brackets, only the ${v} would be multiplied.`); }
    ] });

  add({ id: "a3", unit: "Algebra", code: "VC2M7A03", icon: "🔍", title: "Solving equations",
    learn: ["What an equation is", "Using inverse operations", "Solving one-step and two-step equations", "Checking answers by substitution"],
    html: `<h3>Equations</h3><p>An <b>equation</b> says two things are equal, like <code>x + 7 = 12</code>. Solving it means finding the value of x that makes it true.</p>
      <h3>Keep it balanced</h3><p>Think of a balance scale: whatever you do to one side, you must do to the other. Use <b>inverse (opposite) operations</b>: + undoes −, × undoes ÷.</p>
      <div class="ex"><code>x + 7 = 12</code> → subtract 7 from both sides → <code>x = 5</code><br><code>4x = 36</code> → divide both sides by 4 → <code>x = 9</code><br><code>x/3 = 6</code> → multiply both sides by 3 → <code>x = 18</code></div>
      <h3>Two-step equations</h3><p>Undo the + or − first, then the × or ÷ (it's BODMAS backwards).</p>
      <div class="ex"><code>4x + 3 = 31</code><br>Subtract 3: <code>4x = 28</code><br>Divide by 4: <code>x = 7</code><br>Check: <code>4 × 7 + 3 = 31</code> ✓</div>
      <div class="tip">💡 Always check by putting your answer back into the original equation.</div>`,
    gens: [
      () => { const x = R(1, 30), a = R(2, 20); return numQ(`Solve x + ${a} = ${x + a}.`, x, `Subtract ${a} from both sides: x = ${x + a} − ${a} = ${x}.`, [x + 2 * a, x + a, x - 1 || x + 3]); },
      () => { const x = R(5, 40), a = R(2, 15); return numQ(`Solve x − ${a} = ${x - a}.`, x, `Add ${a} to both sides: x = ${x - a} + ${a} = ${x}.`, [x - 2 * a, x - a, x + 1]); },
      () => { const a = R(2, 9), x = R(2, 15); return numQ(`Solve ${a}x = ${a * x}.`, x, `Divide both sides by ${a}: x = ${a * x} ÷ ${a} = ${x}.`, [a * x - a, a * a * x, x + a]); },
      () => { const a = R(2, 9), b = R(2, 12); return numQ(`Solve x/${a} = ${b}.`, a * b, `Multiply both sides by ${a}: x = ${b} × ${a} = ${a * b}.`, [b / a, a + b, b - a]); },
      () => { const a = R(2, 9), x = R(1, 12), b = R(1, 20), c = a * x + b; return numQ(`Solve ${a}x + ${b} = ${c}.`, x, `Subtract ${b}: ${a}x = ${c - b}. Divide by ${a}: x = ${x}. Check: ${a} × ${x} + ${b} = ${c} ✓`, [c / a - b, (c + b) / a, c - b]); },
      () => { const a = R(2, 9), x = R(2, 12), b = R(1, 15), c = a * x - b; return numQ(`Solve ${a}x − ${b} = ${c}.`, x, `Add ${b}: ${a}x = ${c + b}. Divide by ${a}: x = ${x}. Check: ${a} × ${x} − ${b} = ${c} ✓`, [(c - b) / a, c / a + b, c + b]); },
      () => { const a = R(2, 9), x = R(2, 15), b = R(1, 20), c = a * x + b; return numQ(`I think of a number. I multiply it by ${a}, then add ${b}. The answer is ${c}. What was my number?`, x, `Work backwards: ${c} − ${b} = ${c - b}, then ${c - b} ÷ ${a} = ${x}.`, [(c + b) / a, c / a - b, c - b]); }
    ] });

  add({ id: "a4", unit: "Algebra", code: "VC2M7A04 · VC2M7A05", icon: "📈", title: "Patterns, tables and the Cartesian plane",
    learn: ["Finding rules for patterns", "Tables of values", "Plotting points on the Cartesian plane", "Reading graphs of real data"],
    html: `<h3>Patterns and rules</h3><p>In the pattern 4, 7, 10, 13, … each term goes up by 3. A <b>table of values</b> helps find the rule:</p>
      <table class="tbtable"><tr><th>x</th><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>y</th><td>4</td><td>7</td><td>10</td><td>13</td></tr></table>
      <p>y goes up by 3 each time, so the rule starts with <code>3x</code>. When x = 1, 3x = 3, but y = 4, so add 1: <code>y = 3x + 1</code>.</p>
      <h3>The Cartesian plane</h3>${figPlane([[3, 2, "A"], [-4, 3, "B"], [-2, -3, "C"], [4, -2, "D"]])}<p style="text-align:center">A (3, 2) · B (−4, 3) · C (−2, −3) · D (4, −2)</p>
      <p>The <b>x-axis</b> goes across and the <b>y-axis</b> goes up. They cross at the <b>origin</b> (0, 0). A point (x, y) means go <b>across</b> x first, then <b>up or down</b> y. ("Along the corridor, then up the stairs.")</p>
      <ul><li><b>1st quadrant:</b> (+, +)</li><li><b>2nd quadrant:</b> (−, +)</li><li><b>3rd quadrant:</b> (−, −)</li><li><b>4th quadrant:</b> (+, −)</li></ul>
      <h3>Graphs of real data</h3><p>On a distance–time graph, a <b>steeper</b> line means moving <b>faster</b>, and a <b>flat</b> line means <b>stopped</b>.</p>
      <div class="tip">💡 Quadrants go anticlockwise, starting top right.</div>`,
    gens: [
      () => { const s = R(1, 10), d = R(2, 9); const seq = [0, 1, 2, 3].map(i => s + i * d); return numQ(`What is the next term? ${seq.join(", ")}, …`, s + 4 * d, `The pattern goes up by ${d} each time: ${seq[3]} + ${d} = ${s + 4 * d}.`, [s + 4 * d + 1, seq[3] + s, seq[3] * 2]); },
      () => { const m = R(2, 5), c = R(0, 9), xs = [1, 2, 3, 4], ys = xs.map(x => m * x + c); const rule = (m, c) => c === 0 ? `y = ${m}x` : `y = ${m}x + ${c}`;
        return txtQ("Which rule matches this table?", rule(m, c), [`y = x + ${m + c - 1}`, rule(m + c, 0), rule(c || 1, m), rule(m, c + 1)].filter(x => x !== rule(m, c)), `y goes up by ${m} each time, so the rule starts with ${m}x. When x = 1, ${m}x = ${m}, and y = ${m + c}, so add ${c}: ${rule(m, c)}.`, figTable(xs, ys)); },
      () => { const m = R(2, 6), c = R(1, 9), x = R(2, 10); return numQ(`If y = ${m}x + ${c}, what is y when x = ${x}?`, m * x + c, `y = ${m} × ${x} + ${c} = ${m * x} + ${c} = ${m * x + c}.`, [Number(`${m}${x}`) + c, m + x + c, m * (x + c)]); },
      () => { const x = R(1, 6) * (R(0, 1) ? 1 : -1), y = R(1, 6) * (R(0, 1) ? 1 : -1); const Q = ["First quadrant", "Second quadrant", "Third quadrant", "Fourth quadrant"]; const qi = x > 0 && y > 0 ? 0 : x < 0 && y > 0 ? 1 : x < 0 ? 2 : 3;
        const res = opts(Q[qi], Q.filter((_, i) => i !== qi)); return { q: `Which quadrant is the point ${pt(x, y)} in?`, o: res.o, a: res.a, w: `x is ${x > 0 ? "positive" : "negative"} and y is ${y > 0 ? "positive" : "negative"}, so it's in the ${Q[qi].toLowerCase()}.`, fig: figPlane([[x, y, "P"]]) }; },
      () => { const a = R(1, 6), b = R(1, 6), lr = R(0, 1) ? "left" : "right", ud = R(0, 1) ? "up" : "down"; const x = lr === "left" ? -a : a, y = ud === "down" ? -b : b;
        return txtQ(`Start at the origin. Move ${a} ${lr} and ${b} ${ud}. Where are you?`, pt(x, y), [pt(y, x), pt(-x, y), pt(x, -y), pt(-x, -y)].filter(p => p !== pt(x, y)), `Left is negative x and down is negative y, so the point is ${pt(x, y)}.`); },
      () => { const v = P([["On a distance–time graph, what does a flat (horizontal) section mean?", "The object has stopped", ["It is moving at its fastest", "It is going backwards", "It is speeding up"]], ["On a distance–time graph, what does a steeper line mean?", "The object is moving faster", ["The object is moving slower", "The object has stopped", "The object is going uphill"]], ["A line graph of temperature goes down from left to right. What does that show?", "The temperature is decreasing over time", ["The temperature is increasing over time", "The temperature stays the same", "It's getting later in the year"]]]);
        return txtQ(v[0], v[1], v[2], `${end(v[1])} Time goes along the bottom, so read the graph from left to right.`); }
    ] });

  /* ===================== MEASUREMENT ===================== */
  add({ id: "m1", unit: "Measurement", code: "VC2M7M01", icon: "📐", title: "Area of rectangles, triangles and parallelograms",
    learn: ["What area is and its units", "Area formulas for rectangles, triangles and parallelograms", "Finding a missing side", "Area of composite shapes"],
    html: `<h3>Area</h3><p>Area is the amount of flat space inside a shape. It's measured in <b>square units</b>, like cm² or m².</p>
      <h3>Rectangle</h3>${figRect(8, 5, "cm")}<p><code>A = l × w = 8 × 5 = 40 cm²</code></p>
      <h3>Triangle</h3>${figTri(10, 6, "cm")}<p>A triangle is half a rectangle: <code>A = ½ × b × h = ½ × 10 × 6 = 30 cm²</code>. The height must be <b>perpendicular</b> (at right angles) to the base.</p>
      <h3>Parallelogram</h3>${figPara(9, 4, 5, "cm")}<p>Cut a triangle off one end and move it to the other: it becomes a rectangle! <code>A = b × h = 9 × 4 = 36 cm²</code>. Use the perpendicular height (4), not the slanted side (5).</p>
      <h3>Composite shapes</h3><p>Split the shape into rectangles and add them, or take the missing piece away from a big rectangle.</p>
      <div class="tip">💡 Perimeter is the distance around (cm). Area is the space inside (cm²). Don't mix them up!</div>`,
    gens: [
      () => { const l = R(3, 20), w = R(2, 15), u = P(["cm", "m"]); return numQ(`What is the area of this rectangle?`, l * w, `A = l × w = ${l} × ${w} = ${l * w} ${u}².`, [2 * (l + w), l + w, l * w * 2], { fmt: unit(u + "²"), fig: figRect(l, w, u) }); },
      () => { const b = R(2, 10) * 2, h = R(3, 15); return numQ(`What is the area of this triangle?`, b * h / 2, `A = ½ × b × h = ½ × ${b} × ${h} = ${b * h / 2} cm².`, [b * h, b + h, b * h / 4], { fmt: unit("cm²"), fig: figTri(b, h, "cm") }); },
      () => { const b = R(4, 15), h = R(3, 10), s = h + R(1, 3); return numQ(`What is the area of this parallelogram?`, b * h, `A = b × h = ${b} × ${h} = ${b * h} cm². The slanted side (${s} cm) isn't the height, so you don't use it.`, [b * s, b * h / 2, 2 * (b + s)], { fmt: unit("cm²"), fig: figPara(b, h, s, "cm") }); },
      () => { const l = R(4, 15), w = R(2, 12); return numQ(`A rectangle has an area of ${l * w} cm² and a length of ${l} cm. What is its width?`, w, `A = l × w, so w = A ÷ l = ${l * w} ÷ ${l} = ${w} cm.`, [l * w - l, l * w / 2, w + 2], { fmt: unit("cm") }); },
      () => { const L = R(8, 16), W = R(6, 12), a = R(2, L - 4), b = R(2, W - 3); return numQ(`An L-shape is made by cutting a ${a} cm × ${b} cm rectangle from the corner of a ${L} cm × ${W} cm rectangle. What is the area of the L-shape?`, L * W - a * b, `Big rectangle: ${L} × ${W} = ${L * W} cm². Cut-out: ${a} × ${b} = ${a * b} cm². Area = ${L * W} − ${a * b} = ${L * W - a * b} cm².`, [L * W, L * W + a * b, (L - a) * (W - b)], { fmt: unit("cm²"), fig: figL(L, W, a, b) }); }
    ] });

  add({ id: "m2", unit: "Measurement", code: "VC2M7M02", icon: "📦", title: "Volume of prisms",
    learn: ["What volume is and its units", "Volume of rectangular prisms and cubes", "Volume of triangular prisms", "Volume and capacity (mL and L)"],
    html: `<h3>Volume</h3><p>Volume is the amount of space inside a 3D object. It's measured in <b>cubic units</b>, like cm³ or m³.</p>
      <h3>Prisms</h3><p>A <b>prism</b> has the same cross-section (shape) all the way through. For any prism:</p><div class="ex"><code>V = area of the base × height</code></div>
      <h3>Rectangular prism</h3><div class="ex"><code>V = l × w × h</code>. A box 5 cm × 4 cm × 3 cm has <code>V = 5 × 4 × 3 = 60 cm³</code>.<br>A cube with sides of 4 cm: <code>V = 4 × 4 × 4 = 64 cm³</code>.</div>
      <h3>Triangular prism</h3><div class="ex">Triangle base 6 cm, triangle height 4 cm, prism length 10 cm:<br><code>Base area = ½ × 6 × 4 = 12 cm²</code>, so <code>V = 12 × 10 = 120 cm³</code>.</div>
      <h3>Capacity</h3><p>Capacity is how much liquid fits inside. <code>1 cm³ = 1 mL</code> and <code>1000 cm³ = 1 L</code>.</p>
      <div class="tip">💡 Volume uses 3 dimensions multiplied together, so the units are cubed (cm³).</div>`,
    gens: [
      () => { const l = R(2, 12), w = R(2, 10), h = R(2, 10); return numQ(`What is the volume of a rectangular prism that is ${l} cm long, ${w} cm wide and ${h} cm high?`, l * w * h, `V = ${l} × ${w} × ${h} = ${l * w * h} cm³.`, [l + w + h, l * w, 2 * (l * w + l * h + w * h)], { fmt: unit("cm³") }); },
      () => { const s = R(2, 10); return numQ(`What is the volume of a cube with sides of ${s} cm?`, s * s * s, `V = ${s} × ${s} × ${s} = ${s * s * s} cm³.`, [3 * s, s * s, 6 * s * s], { fmt: unit("cm³") }); },
      () => { const b = R(2, 8) * 2, h = R(3, 10), L = R(5, 20); return numQ(`A triangular prism has a triangle with base ${b} cm and height ${h} cm. The prism is ${L} cm long. What is its volume?`, b * h / 2 * L, `Base area = ½ × ${b} × ${h} = ${b * h / 2} cm². V = ${b * h / 2} × ${L} = ${b * h / 2 * L} cm³.`, [b * h * L, b * h / 2 + L, b + h + L], { fmt: unit("cm³") }); },
      () => { let l, w, h; do { l = R(1, 6) * 10; w = R(1, 5) * 10; h = R(1, 5) * 10; } while ((l * w * h) % 1000 !== 0); const V = l * w * h; const f = v => N(v) + " L";
        return txtQ(`A fish tank is ${l} cm × ${w} cm × ${h} cm. How many litres of water can it hold?`, f(V / 1000), [f(V), f(V / 100), f(V / 10000)], `V = ${l} × ${w} × ${h} = ${V} cm³ = ${V} mL. 1000 mL = 1 L, so it holds ${N(V / 1000)} L.`); },
      () => { const l = R(2, 10), w = R(2, 8), h = R(2, 12); return numQ(`A box has a volume of ${l * w * h} cm³. Its base is ${l} cm by ${w} cm. How tall is it?`, h, `V = l × w × h, so h = ${l * w * h} ÷ (${l} × ${w}) = ${l * w * h} ÷ ${l * w} = ${h} cm.`, [l * w * h - l * w, l * w * h / l, h + 2], { fmt: unit("cm") }); },
      () => { const A = R(5, 40), L = R(3, 20); return numQ(`A prism has a cross-section with an area of ${A} cm² and a length of ${L} cm. What is its volume?`, A * L, `V = area of base × length = ${A} × ${L} = ${A * L} cm³.`, [A + L, A * L / 2, A * L * 2], { fmt: unit("cm³") }); }
    ] });

  add({ id: "m3", unit: "Measurement", code: "VC2M7M03", icon: "⭕", title: "Circles and π",
    learn: ["The parts of a circle", "How the radius and diameter are connected", "What π (pi) is", "Finding the circumference"],
    html: `<h3>Parts of a circle</h3>${svg(220, 180, `<circle cx="110" cy="90" r="70" ${SHAPE}/><circle cx="110" cy="90" r="3" fill="#14532D"/><line x1="40" y1="90" x2="180" y2="90" stroke="#16A34A" stroke-width="2"/><line x1="110" y1="90" x2="160" y2="40" stroke="#FACC15" stroke-width="3"/>` + T(62, 106, "diameter") + T(140, 58, "radius") + T(84, 82, "centre") + T(150, 176, "circumference"), "Circle parts")}
      <ul><li><b>Radius (r):</b> from the centre to the edge</li><li><b>Diameter (d):</b> all the way across, through the centre. <code>d = 2 × r</code></li><li><b>Circumference (C):</b> the distance around the circle</li></ul>
      <h3>What is π?</h3><p>Measure any circle and divide its circumference by its diameter. You always get about <b>3.14</b>! This special number is called <b>π (pi)</b>. Its decimals go on forever: 3.14159265…</p>
      <h3>Circumference</h3><div class="ex"><code>C = π × d</code> or <code>C = 2 × π × r</code><br>If d = 10 cm, <code>C ≈ 3.14 × 10 = 31.4 cm</code>.</div>
      <p>Working backwards: <code>d = C ÷ π</code>.</p>
      <div class="tip">💡 The circumference is always a bit more than 3 times the diameter.</div>`,
    gens: [
      () => { const r = R(2, 50); return numQ(`A circle has a radius of ${r} cm. What is its diameter?`, 2 * r, `d = 2 × r = 2 × ${r} = ${2 * r} cm.`, [r / 2, r, r * r], { fmt: unit("cm"), allowDec: true }); },
      () => { const d = R(2, 40) * 2; return numQ(`A circle has a diameter of ${d} cm. What is its radius?`, d / 2, `r = d ÷ 2 = ${d} ÷ 2 = ${d / 2} cm.`, [d * 2, d, d / 4], { fmt: unit("cm"), allowDec: true }); },
      () => { const d = R(2, 20); return numQ(`Use π ≈ 3.14 to find the circumference of a circle with a diameter of ${d} cm.`, 3.14 * d, `C = π × d ≈ 3.14 × ${d} = ${N(3.14 * d)} cm.`, [3.14 * d / 2, 3.14 * d * 2, 3.14 + d], { fmt: unit("cm"), step: 3.14 }); },
      () => { const r = R(2, 15); return numQ(`Use π ≈ 3.14 to find the circumference of a circle with a radius of ${r} cm.`, 2 * 3.14 * r, `C = 2 × π × r ≈ 2 × 3.14 × ${r} = ${N(2 * 3.14 * r)} cm.`, [3.14 * r, 3.14 * r * r, 4 * 3.14 * r], { fmt: unit("cm"), step: 3.14 }); },
      () => { const d = R(2, 20); return numQ(`A circle has a circumference of ${N(3.14 * d)} cm. Using π ≈ 3.14, what is its diameter?`, d, `d = C ÷ π = ${N(3.14 * d)} ÷ 3.14 = ${d} cm.`, [d * 2, d / 2, d + 3], { fmt: unit("cm"), allowDec: true }); },
      () => { const v = P([["What is π (pi)?", "A circle's circumference divided by its diameter", ["A circle's radius divided by its diameter", "The area of a circle", "Exactly 3"]], ["Which number is closest to π?", "3.14", ["3.41", "2.14", "31.4"]], ["How does a circle's diameter compare to its radius?", "The diameter is twice the radius", ["The diameter is half the radius", "They're the same length", "The diameter is π times the radius"]]]);
        return txtQ(v[0], v[1], v[2], end(v[1])); }
    ] });

  const AC = ["a", "d", "e", "h"]; // acute angles in the diagram
  const PAIRS = { "a-d": "vertically opposite angles (equal)", "b-c": "vertically opposite angles (equal)", "e-h": "vertically opposite angles (equal)", "f-g": "vertically opposite angles (equal)",
    "a-b": "angles on a straight line (add to 180°)", "a-c": "angles on a straight line (add to 180°)", "b-d": "angles on a straight line (add to 180°)", "c-d": "angles on a straight line (add to 180°)", "e-f": "angles on a straight line (add to 180°)", "e-g": "angles on a straight line (add to 180°)", "f-h": "angles on a straight line (add to 180°)", "g-h": "angles on a straight line (add to 180°)",
    "a-e": "corresponding angles (equal)", "b-f": "corresponding angles (equal)", "c-g": "corresponding angles (equal)", "d-h": "corresponding angles (equal)",
    "c-f": "alternate angles (equal)", "d-e": "alternate angles (equal)", "c-e": "co-interior angles (add to 180°)", "d-f": "co-interior angles (add to 180°)" };
  const CORR = { a: "e", b: "f", c: "g", d: "h", e: "a", f: "b", g: "c", h: "d" };
  const rel = (x, y) => PAIRS[[x, y].sort().join("-")];
  add({ id: "m4", unit: "Measurement", code: "VC2M7M04", icon: "📏", title: "Angles and parallel lines",
    learn: ["Types of angles", "Angles on a straight line and around a point", "Vertically opposite angles", "Corresponding, alternate and co-interior angles"],
    html: `<h3>Types of angles</h3><table class="tbtable"><tr><th>Acute</th><th>Right</th><th>Obtuse</th><th>Straight</th><th>Reflex</th><th>Revolution</th></tr><tr><td>less than 90°</td><td>90°</td><td>90°–180°</td><td>180°</td><td>180°–360°</td><td>360°</td></tr></table>
      <h3>Angle rules</h3><ul><li>Angles on a <b>straight line</b> add to <b>180°</b></li><li>Angles <b>around a point</b> add to <b>360°</b></li><li><b>Vertically opposite</b> angles (opposite each other where two lines cross) are <b>equal</b></li></ul>
      <h3>Parallel lines</h3><p>When a line (a <b>transversal</b>) cuts across two parallel lines, it makes 8 angles:</p>${figParallel()}
      <ul><li><b>Corresponding angles</b> are equal: a = e, b = f, c = g, d = h (look for an <b>F</b> shape)</li><li><b>Alternate angles</b> are equal: c = f, d = e (look for a <b>Z</b> shape)</li><li><b>Co-interior angles</b> add to 180°: c + e = 180°, d + f = 180° (look for a <b>C</b> shape)</li></ul>
      <div class="tip">💡 In this diagram, every angle is either the acute one or 180° minus it. If you know one angle, you know all eight!</div>`,
    gens: [
      () => { const v = R(35, 80), L = "abcdefgh".split(""), g = P(L); let t; do { t = P(L); } while (t === g); const gv = AC.includes(g) ? v : 180 - v, same = AC.includes(g) === AC.includes(t), ans = same ? gv : 180 - gv;
        let why = rel(g, t); if (why) why = `${g} and ${t} are ${why}, so ${t} = ${ans}°.`; else { const g2 = CORR[g]; const r2 = rel(g2, t); why = `${g} = ${g2} (corresponding angles). ${g2} and ${t} are ${r2}, so ${t} = ${ans}°.`; }
        return numQ(`In the diagram, angle ${g} = ${gv}°. What is angle ${t}?`, ans, why, [180 - ans, 360 - ans, 90 - (ans % 90)], { fmt: x => N(x) + "°", fig: figParallel() }); },
      () => { const x = R(20, 160); return numQ(`Two angles sit together on a straight line. One is ${x}°. What is the other?`, 180 - x, `Angles on a straight line add to 180°: 180 − ${x} = ${180 - x}°.`, [360 - x, 90 - x, x], { fmt: x => N(x) + "°" }); },
      () => { const a = R(60, 140), b = R(50, 150); if (a + b >= 340) return numQ(`Angles around a point are 100°, 120° and x°. What is x?`, 140, `Angles around a point add to 360°: 360 − 100 − 120 = 140°.`, [60, 160, 220], { fmt: x => N(x) + "°" });
        return numQ(`Angles around a point are ${a}°, ${b}° and x°. What is x?`, 360 - a - b, `Angles around a point add to 360°: 360 − ${a} − ${b} = ${360 - a - b}°.`, [180 - a - b, a + b, 360 - a], { fmt: x => N(x) + "°", allowNeg: false }); },
      () => { const x = R(25, 155); return numQ(`Two straight lines cross. One angle is ${x}°. What is the angle vertically opposite it?`, x, `Vertically opposite angles are equal, so it's ${x}°.`, [180 - x, 360 - x, 90], { fmt: x => N(x) + "°" }); },
      () => { const T = ["Acute", "Right", "Obtuse", "Reflex"]; const k = R(0, 3), v = [R(5, 89), 90, R(91, 179), R(181, 359)][k]; const res = opts(T[k], T.filter((_, i) => i !== k));
        return { q: `What type of angle is ${v}°?`, o: res.o, a: res.a, w: `${T[k]} angles are ${["less than 90°", "exactly 90°", "between 90° and 180°", "between 180° and 360°"][k]}.` }; },
      () => { const types = [["corresponding angles (equal)", [["a", "e"], ["b", "f"], ["c", "g"], ["d", "h"]]], ["alternate angles (equal)", [["c", "f"], ["d", "e"]]], ["co-interior angles (add to 180°)", [["c", "e"], ["d", "f"]]], ["vertically opposite angles (equal)", [["a", "d"], ["b", "c"], ["e", "h"], ["f", "g"]]]];
        const k = R(0, 3), pr = P(types[k][1]); const cap = s => s[0].toUpperCase() + s.slice(1); const res = opts(cap(types[k][0]), types.filter((_, i) => i !== k).map(t => cap(t[0])));
        return { q: `In the diagram, what kind of angle pair are ${pr[0]} and ${pr[1]}?`, o: res.o, a: res.a, w: `${pr[0]} and ${pr[1]} are ${types[k][0]}.`, fig: figParallel() }; }
    ] });

  add({ id: "m5", unit: "Measurement", code: "VC2M7M05", icon: "🔺", title: "Triangles and angle sums",
    learn: ["Why a triangle's angles add to 180°", "Types of triangles", "Isosceles and equilateral triangle angles", "Angle sums of quadrilaterals and other polygons"],
    html: `<h3>The angle sum of a triangle</h3><p>Draw any triangle, tear off its three corners and line them up. They always make a straight line, so the angles in a triangle <b>add to 180°</b>.</p>
      <div class="ex">Angles 50° and 70° → third angle <code>180 − 50 − 70 = 60°</code></div>
      <h3>Types of triangles</h3><table class="tbtable"><tr><th>By sides</th><td><b>Equilateral:</b> all sides equal, all angles 60°</td><td><b>Isosceles:</b> two equal sides, two equal angles</td><td><b>Scalene:</b> no equal sides</td></tr><tr><th>By angles</th><td><b>Acute:</b> all angles under 90°</td><td><b>Right-angled:</b> one 90° angle</td><td><b>Obtuse:</b> one angle over 90°</td></tr></table>
      <h3>Isosceles triangles</h3><p>The two <b>base angles</b> are equal. If the top angle is 40°: <code>180 − 40 = 140</code>, then <code>140 ÷ 2 = 70°</code> each.</p>
      <h3>Exterior angles</h3><p>An exterior angle equals the <b>two opposite interior angles added together</b>.</p>
      <h3>Quadrilaterals</h3><p>Any quadrilateral splits into 2 triangles, so its angles add to <code>2 × 180 = 360°</code>. A polygon with n sides has an angle sum of <code>(n − 2) × 180°</code>.</p>
      <div class="tip">💡 Check: your three triangle angles should always add to exactly 180°.</div>`,
    gens: [
      () => { const a = R(20, 100), b = R(20, 160 - a); return numQ(`A triangle has angles of ${a}° and ${b}°. What is the third angle?`, 180 - a - b, `180 − ${a} − ${b} = ${180 - a - b}°.`, [360 - a - b, a + b, 90 - (a + b) % 90], { fmt: x => N(x) + "°" }); },
      () => { const ap = R(10, 70) * 2; return numQ(`An isosceles triangle has a top angle of ${ap}°. What is each base angle?`, (180 - ap) / 2, `The base angles share 180 − ${ap} = ${180 - ap}°, so each is ${180 - ap} ÷ 2 = ${(180 - ap) / 2}°.`, [180 - ap, ap, (180 - ap) / 2 + 10], { fmt: x => N(x) + "°", allowDec: true }); },
      () => { const b = R(30, 80); return numQ(`An isosceles triangle has two base angles of ${b}° each. What is the third angle?`, 180 - 2 * b, `180 − ${b} − ${b} = ${180 - 2 * b}°.`, [180 - b, b, 90 - b], { fmt: x => N(x) + "°" }); },
      () => { const a = R(60, 120), b = R(60, 120), c = R(50, 110), d = 360 - a - b - c; if (d < 30 || d > 170) return numQ(`A quadrilateral has angles of 90°, 85° and 100°. What is the fourth angle?`, 85, `Angles in a quadrilateral add to 360°: 360 − 90 − 85 − 100 = 85°.`, [5, 95, 180], { fmt: x => N(x) + "°" });
        return numQ(`A quadrilateral has angles of ${a}°, ${b}° and ${c}°. What is the fourth angle?`, d, `Angles in a quadrilateral add to 360°: 360 − ${a} − ${b} − ${c} = ${d}°.`, [180 - (a + b + c) % 180, d + 10, a + b + c - 180], { fmt: x => N(x) + "°" }); },
      () => { const a = R(25, 80), b = R(25, 80); return numQ(`Two interior angles of a triangle are ${a}° and ${b}°. What is the exterior angle at the third corner?`, a + b, `An exterior angle equals the two opposite interior angles added: ${a} + ${b} = ${a + b}°.`, [180 - a - b, 360 - a - b, Math.abs(a - b)], { fmt: x => N(x) + "°" }); },
      () => { const T = ["Acute-angled", "Right-angled", "Obtuse-angled", "Not possible (the angles don't add to 180°)"]; const k = R(0, 3); let ang;
        if (k === 0) { do { const a = R(50, 85), b = R(50, 85); ang = [a, b, 180 - a - b]; } while (ang[2] >= 90 || ang[2] < 10); } else if (k === 1) { const a = R(20, 70); ang = [90, a, 90 - a]; } else if (k === 2) { const a = R(100, 140), b = R(10, 170 - a - 5); ang = [a, b, 180 - a - b]; } else { const a = R(40, 90), b = R(40, 90); ang = [a, b, R(30, 90)]; if (ang[0] + ang[1] + ang[2] === 180) ang[2] += 5; }
        ang = SH(ang); const res = opts(T[k], T.filter((_, i) => i !== k)); return { q: `A triangle has angles of ${ang.join("°, ")}°. What type is it?`, o: res.o, a: res.a, w: k === 3 ? `${ang.join(" + ")} = ${ang[0] + ang[1] + ang[2]}, not 180, so it can't be a triangle.` : `The angles add to 180° ✓. ${["All three are under 90°.", "One angle is exactly 90°.", "One angle is more than 90°."][k]}` }; },
      () => { const n = R(5, 8), nm = { 5: "pentagon", 6: "hexagon", 7: "heptagon", 8: "octagon" }[n]; const an = n === 8 ? "an" : "a"; return numQ(`What do the interior angles of ${an} ${nm} add up to?`, (n - 2) * 180, `${an === "an" ? "An" : "A"} ${nm} has ${n} sides. (${n} − 2) × 180 = ${n - 2} × 180 = ${(n - 2) * 180}°.`, [n * 180, (n - 1) * 180, 360], { fmt: x => N(x) + "°", step: 180 }); }
    ] });

  /* ===================== SPACE ===================== */
  const POLY = { 3: "Triangle", 4: "Quadrilateral", 5: "Pentagon", 6: "Hexagon", 7: "Heptagon", 8: "Octagon", 9: "Nonagon", 10: "Decagon" };
  const QUADS = [["4 equal sides and 4 right angles", "Square"], ["opposite sides equal and 4 right angles, but not all sides equal", "Rectangle"], ["4 equal sides, but no right angles", "Rhombus"], ["only one pair of parallel sides", "Trapezium"], ["two pairs of equal sides that are next to each other", "Kite"], ["two pairs of parallel sides, no right angles, and not all sides equal", "Parallelogram"]];
  add({ id: "s1", unit: "Space", code: "VC2M7SP01 · VC2M7SP02", icon: "🧊", title: "2D shapes and 3D objects",
    learn: ["Naming polygons", "Classifying triangles and quadrilaterals", "Faces, edges and vertices of prisms and pyramids", "Drawing 3D objects in 2D: nets, isometric drawings and views"],
    html: `<h3>Polygons</h3><table class="tbtable"><tr><th>Sides</th><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td></tr><tr><th>Name</th><td>triangle</td><td>quadrilateral</td><td>pentagon</td><td>hexagon</td><td>heptagon</td><td>octagon</td><td>nonagon</td><td>decagon</td></tr></table>
      <p>A <b>regular</b> polygon has all sides equal and all angles equal.</p>
      <h3>Quadrilaterals</h3><ul><li><b>Square:</b> 4 equal sides, 4 right angles</li><li><b>Rectangle:</b> opposite sides equal, 4 right angles</li><li><b>Rhombus:</b> 4 equal sides, opposite angles equal</li><li><b>Parallelogram:</b> 2 pairs of parallel sides</li><li><b>Trapezium:</b> one pair of parallel sides</li><li><b>Kite:</b> 2 pairs of equal sides next to each other</li></ul>
      <h3>3D objects</h3><p><b>Faces</b> are the flat surfaces, <b>edges</b> are where faces meet, and <b>vertices</b> are the corners.</p>
      <ul><li>A <b>prism</b> has two identical ends joined by rectangles. A prism with an n-sided base has <code>n + 2</code> faces, <code>3n</code> edges and <code>2n</code> vertices.</li><li>A <b>pyramid</b> has a base and triangles meeting at a point (the apex). It has <code>n + 1</code> faces, <code>2n</code> edges and <code>n + 1</code> vertices.</li></ul>
      <div class="ex"><b>Euler's rule:</b> <code>Faces + Vertices − Edges = 2</code>. A cube: <code>6 + 8 − 12 = 2</code> ✓</div>
      <h3>Showing 3D objects on paper</h3><ul><li><b>Net:</b> a flat pattern that folds up into the object. It shows every face, but not how it looks built.</li><li><b>Isometric drawing:</b> drawn on a dot grid so three faces show at once. It looks 3D, but some faces are hidden.</li><li><b>Views (plans):</b> the front, side and top views. Each is easy to measure, but shows only one side.</li></ul>
      <div class="tip">💡 A square is also a rectangle, a rhombus AND a parallelogram. It ticks all their boxes!</div>`,
    gens: [
      () => { const n = R(3, 10); return txtQ(`What is a polygon with ${n} sides called?`, POLY[n], SH(Object.keys(POLY).filter(k => +k !== n)).slice(0, 3).map(k => POLY[k]), `A polygon with ${n} sides is a ${POLY[n].toLowerCase()}.`); },
      () => { const [d, nm] = P(QUADS); return txtQ(`Which quadrilateral has ${d}?`, nm, QUADS.map(q => q[1]).filter(x => x !== nm), `That's a ${nm.toLowerCase()}.`); },
      () => { const k = R(0, 2); let s; if (k === 0) { const a = R(3, 12); s = [a, a, a]; } else if (k === 1) { const a = R(4, 12); let b; do { b = R(3, 2 * a - 1); } while (b === a); s = SH([a, a, b]); } else { do { s = [R(3, 12), R(3, 12), R(3, 12)].sort((x, y) => x - y); } while (s[0] === s[1] || s[1] === s[2] || s[0] + s[1] <= s[2] || s[0] * s[0] + s[1] * s[1] === s[2] * s[2]); s = SH(s); }
        const T = ["Equilateral", "Isosceles", "Scalene"]; const res = opts(T[k], T.filter((_, i) => i !== k)); return { q: `A triangle has sides of ${s.join(" cm, ")} cm. What type of triangle is it?`, o: res.o, a: res.a, w: ["All three sides are equal.", "Exactly two sides are equal.", "No sides are equal."][k] }; },
      () => { const n = R(3, 8), pyr = R(0, 1) === 1, what = P(["faces", "edges", "vertices"]); const base = { 3: "triangular", 4: "square", 5: "pentagonal", 6: "hexagonal", 7: "heptagonal", 8: "octagonal" }[n];
        const vals = pyr ? { faces: n + 1, edges: 2 * n, vertices: n + 1 } : { faces: n + 2, edges: 3 * n, vertices: 2 * n }; const others = Object.keys(vals).filter(k => k !== what).map(k => vals[k]);
        return numQ(`How many ${what} does a ${base} ${pyr ? "pyramid" : "prism"} have?`, vals[what], `A ${pyr ? "pyramid" : "prism"} with a ${n}-sided base has ${vals.faces} faces, ${vals.edges} edges and ${vals.vertices} vertices.`, others.concat([vals[what] + 1, vals[what] + n])); },
      () => { const n = R(3, 8), pyr = R(0, 1) === 1, F = pyr ? n + 1 : n + 2, V = pyr ? n + 1 : 2 * n, E = F + V - 2; return numQ(`A 3D object has ${F} faces and ${V} vertices. Use Euler's rule to find how many edges it has.`, E, `F + V − E = 2, so E = F + V − 2 = ${F} + ${V} − 2 = ${E}.`, [F + V, F + V + 2, F * V / 2]); },
      () => { const v = P([["Which drawing shows a 3D object from directly above?", "Top view (plan)", ["Front view", "Side view", "Net"]], ["What do you call a flat pattern that folds up into a 3D object?", "A net", ["An isometric drawing", "A top view", "A cross-section"]], ["Which drawing shows three faces of an object at once, using a dot grid?", "An isometric drawing", ["A net", "A front view", "A side view"]], ["What is one disadvantage of a net?", "It doesn't show how the object looks when it's built", ["It hides some of the faces", "It only shows one side", "It can't be measured"]]]);
        return txtQ(v[0], v[1], v[2], end(v[1])); }
    ] });

  add({ id: "s2", unit: "Space", code: "VC2M7SP03 · VC2M7SP04", icon: "🔁", title: "Transformations and shape algorithms",
    learn: ["Translations (slides)", "Reflections in the x-axis and y-axis", "Rotations about the origin", "Algorithms for sorting shapes"],
    html: `<h3>Transformations</h3><p>A transformation moves a shape. The new shape is called the <b>image</b>. Point A moves to A′ (say "A dash").</p>
      <h3>Translation (slide)</h3><p>Every point moves the same distance in the same direction. Right is +x, left is −x, up is +y, down is −y.</p><div class="ex">(2, 1) moved 3 right and 4 down → <code>(2 + 3, 1 − 4) = (5, −3)</code></div>
      <h3>Reflection (flip)</h3><table class="tbtable"><tr><th>Reflect in the x-axis</th><td>(x, y) → (x, −y)</td></tr><tr><th>Reflect in the y-axis</th><td>(x, y) → (−x, y)</td></tr></table>
      <h3>Rotation about the origin (turn)</h3><table class="tbtable"><tr><th>180°</th><td>(x, y) → (−x, −y)</td></tr><tr><th>90° clockwise</th><td>(x, y) → (y, −x)</td></tr><tr><th>90° anticlockwise</th><td>(x, y) → (−y, x)</td></tr></table>
      ${figPlane([[3, 2, "A"], [3, -2, "B"], [-3, 2, "C"], [-3, -2, "D"]])}<p>A (3, 2) reflected in the x-axis is B (3, −2). Reflected in the y-axis, it's C (−3, 2). Rotated 180° about the origin, it's D (−3, −2).</p>
      <h3>Algorithms for sorting shapes</h3><p>An <b>algorithm</b> is a set of step-by-step instructions. To sort shapes, ask yes/no questions in order, like a flowchart:</p>
      <div class="ex">1. Does it have 3 sides? <b>Yes</b> → go to step 2. <b>No</b> → "not a triangle".<br>2. Are all sides equal? <b>Yes</b> → "equilateral". <b>No</b> → go to step 3.<br>3. Are two sides equal? <b>Yes</b> → "isosceles". <b>No</b> → "scalene".</div>
      <div class="tip">💡 After a rotation or reflection, the point is still the same distance from the origin. Use that to check!</div>`,
    gens: [
      () => { const x = R(-5, 5), y = R(-5, 5), a = R(1, 5), b = R(1, 5), lr = R(0, 1) ? 1 : -1, ud = R(0, 1) ? 1 : -1; const X = x + lr * a, Y = y + ud * b;
        return txtQ(`Point P ${pt(x, y)} is translated ${a} ${lr > 0 ? "right" : "left"} and ${b} ${ud > 0 ? "up" : "down"}. Where is P′?`, pt(X, Y), [pt(x - lr * a, y - ud * b), pt(x + ud * b, y + lr * a), pt(X, y - ud * b), pt(x - lr * a, Y)].filter(p => p !== pt(X, Y)), `x: ${N(x)} ${lr > 0 ? "+" : "−"} ${a} = ${N(X)}. y: ${N(y)} ${ud > 0 ? "+" : "−"} ${b} = ${N(Y)}. So P′ is ${pt(X, Y)}.`, figPlane([[x, y, "P"]])); },
      () => { let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y)); const ax = R(0, 1) === 1;
        return txtQ(`Point P ${pt(x, y)} is reflected in the ${ax ? "x" : "y"}-axis. Where is P′?`, ax ? pt(x, -y) : pt(-x, y), [ax ? pt(-x, y) : pt(x, -y), pt(-x, -y), pt(y, x)], ax ? `Reflecting in the x-axis keeps x the same and changes the sign of y: ${pt(x, -y)}.` : `Reflecting in the y-axis keeps y the same and changes the sign of x: ${pt(-x, y)}.`, figPlane([[x, y, "P"]])); },
      () => { let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y)); return txtQ(`Point P ${pt(x, y)} is rotated 180° about the origin. Where is P′?`, pt(-x, -y), [pt(x, -y), pt(-x, y), pt(y, -x)], `A 180° rotation changes the sign of both coordinates: ${pt(-x, -y)}.`, figPlane([[x, y, "P"]])); },
      () => { let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y)); const cw = R(0, 1) === 1;
        return txtQ(`Point P ${pt(x, y)} is rotated 90° ${cw ? "clockwise" : "anticlockwise"} about the origin. Where is P′?`, cw ? pt(y, -x) : pt(-y, x), [cw ? pt(-y, x) : pt(y, -x), pt(-x, -y), pt(x, -y)], cw ? `90° clockwise: (x, y) → (y, −x), so ${pt(x, y)} → ${pt(y, -x)}.` : `90° anticlockwise: (x, y) → (−y, x), so ${pt(x, y)} → ${pt(-y, x)}.`, figPlane([[x, y, "P"]])); },
      () => { let x, y, a; do { x = R(-5, 5); y = R(-5, 5); a = R(1, 4); } while (!x || !y || x + a === -x); const T = ["Reflection in the x-axis", "Reflection in the y-axis", "Rotation of 180° about the origin", `Translation ${a} units right`];
        const img = [pt(x, -y), pt(-x, y), pt(-x, -y), pt(x + a, y)]; const k = R(0, 3); const res = opts(T[k], T.filter((_, i) => i !== k));
        return { q: `Point P ${pt(x, y)} moves to P′ ${img[k]}. Which transformation was it?`, o: res.o, a: res.a, w: `${T[k]}: ${pt(x, y)} → ${img[k]}.`, fig: figPlane([[x, y, "P"], [Number(img[k].slice(1).split(",")[0].replace("−", "-")), Number(img[k].split(",")[1].replace(")", "").replace("−", "-")), "P′"]]) }; },
      () => { const v = P([["A sorting algorithm asks: 1) Does it have 3 sides? If yes: 2) Are all sides equal? If yes, label it A. Which shape is labelled A?", "An equilateral triangle", ["An isosceles triangle with a 4 cm base and two 6 cm sides", "A square", "A regular pentagon"]], ["A sorting algorithm asks: 1) Does it have 4 sides? If yes: 2) Are all angles right angles? If yes: 3) Are all sides equal? If no, label it B. Which shape is labelled B?", "A rectangle that isn't a square", ["A square", "A rhombus", "A kite"]], ["Why do the steps in a sorting algorithm need to be in the right order?", "Each answer decides which question comes next", ["Computers can only read one line", "Shapes must be sorted alphabetically", "The order doesn't matter"]]]);
        return txtQ(v[0], v[1], v[2], `${end(v[1])} Follow each step in order and see where the shape ends up.`); }
    ] });

  /* ===================== STATISTICS ===================== */
  function dataset(n, lo, hi) { return Array.from({ length: n }, () => R(lo, hi)); }
  const med = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  add({ id: "st1", unit: "Statistics", code: "VC2M7ST01", icon: "📊", title: "Mean, median, mode and range",
    learn: ["Calculating the mean, median, mode and range", "Finding the median of an even number of values", "How outliers affect the mean", "Choosing the best measure"],
    html: `<h3>The four measures</h3><table class="tbtable"><tr><th>Mean</th><td>Add all the values, then divide by how many there are</td></tr><tr><th>Median</th><td>The middle value when they're in order</td></tr><tr><th>Mode</th><td>The value that appears most often</td></tr><tr><th>Range</th><td>Highest − lowest (it shows the spread)</td></tr></table>
      <div class="ex">Data: <code>2, 4, 4, 5, 10</code><br>Mean: <code>(2 + 4 + 4 + 5 + 10) ÷ 5 = 25 ÷ 5 = 5</code><br>Median: <code>4</code> (the middle one) · Mode: <code>4</code> · Range: <code>10 − 2 = 8</code></div>
      <h3>Even number of values</h3><p>With an even number of values there are two middle values. The median is halfway between them: <code>3, 5, 8, 9 → (5 + 8) ÷ 2 = 6.5</code>.</p>
      <h3>Outliers</h3><p>An <b>outlier</b> is a value much bigger or smaller than the rest. It pulls the mean a long way but barely moves the median. For data with outliers (like house prices), the <b>median</b> is usually the best "typical" value.</p>
      <div class="tip">💡 Always put the data in order before finding the median!</div>`,
    gens: [
      () => { let v, m, n; do { n = R(5, 7); m = R(4, 15); v = dataset(n - 1, 1, 2 * m); const last = n * m - v.reduce((a, b) => a + b, 0); v.push(last); } while (v[v.length - 1] < 0 || v[v.length - 1] > 30); v = SH(v); const s = v.reduce((a, b) => a + b, 0);
        return numQ(`What is the mean of: ${v.join(", ")}?`, m, `Total: ${v.join(" + ")} = ${s}. There are ${n} values: ${s} ÷ ${n} = ${m}.`, [med(v), s, Math.max(...v) - Math.min(...v)]); },
      () => { const n = P([5, 7]), v = dataset(n, 1, 30), s = v.slice().sort((a, b) => a - b), m = s[n >> 1];
        return numQ(`What is the median of: ${v.join(", ")}?`, m, `In order: ${s.join(", ")}. The middle value is ${m}.`, [v[n >> 1], Math.round(v.reduce((a, b) => a + b, 0) / n), s[(n >> 1) + 1]]); },
      () => { const v = dataset(6, 1, 30), s = v.slice().sort((a, b) => a - b), m = (s[2] + s[3]) / 2;
        return numQ(`What is the median of: ${v.join(", ")}?`, m, `In order: ${s.join(", ")}. The two middle values are ${s[2]} and ${s[3]}: (${s[2]} + ${s[3]}) ÷ 2 = ${N(m)}.`, [s[2], s[3], (v[2] + v[3]) / 2], { allowDec: true, step: 0.5 }); },
      () => { const mo = R(2, 20); let others; do { others = dataset(4, 1, 25); } while (others.includes(mo) || new Set(others).size < 4); const v = SH([mo, mo, mo].concat(others));
        return numQ(`What is the mode of: ${v.join(", ")}?`, mo, `${mo} appears 3 times, more than any other value.`, [med(v), Math.max(...v), others[0]]); },
      () => { const v = dataset(R(6, 8), 2, 40); const mx = Math.max(...v), mn = Math.min(...v); return numQ(`What is the range of: ${v.join(", ")}?`, mx - mn, `Highest − lowest = ${mx} − ${mn} = ${mx - mn}.`, [mx, mx + mn, Math.abs(v[0] - v[v.length - 1])]); },
      () => { const base = dataset(4, 8, 15), out = R(60, 120), v = SH(base.concat([out])); return txtQ(`Five friends get this much pocket money a week: $${v.join(", $")}. Which measure best shows a typical amount?`, `The median, because the $${out} outlier pulls the mean up`, ["The mean, because it uses every value", "The range, because it shows the spread", `The highest value, $${out}`], `The mean is $${N(v.reduce((a, b) => a + b, 0) / 5)}, which is more than four of the five friends get. The median ($${N(med(v))}) shows a typical amount much better.`); }
    ] });

  add({ id: "st2", unit: "Statistics", code: "VC2M7ST02 · VC2M7ST03", icon: "📉", title: "Data displays and investigations",
    learn: ["Reading and making dot plots", "Reading and making stem-and-leaf plots", "Describing the shape of data", "The steps of a statistical investigation"],
    html: `<h3>Dot plots</h3>${figDots([1, 3, 4, 2, 1, 0, 1], 0, "Goals scored per game")}<p>Each dot is one value. The tallest stack is the <b>mode</b> (2 goals). You can also spot gaps, clusters and outliers (6 goals).</p>
      <h3>Stem-and-leaf plots</h3>${figStem([12, 15, 18, 21, 23, 23, 27, 30, 34, 41])}<p>The <b>stem</b> is the tens digit and the <b>leaf</b> is the units digit. Leaves go in order. This plot shows 10 values from 12 to 41. The median is halfway between the 5th and 6th values: <code>(23 + 23) ÷ 2 = 23</code>.</p>
      <h3>Describing data</h3><ul><li><b>Symmetrical:</b> most values in the middle, tailing off evenly on both sides</li><li><b>Positively skewed:</b> most values are low, with a long tail to the right (high values)</li><li><b>Negatively skewed:</b> most values are high, with a long tail to the left</li><li><b>Clusters</b> are groups of values close together; <b>outliers</b> sit far away from the rest</li></ul>
      <h3>Statistical investigations</h3><ol><li><b>Pose a question</b> that can be answered with data</li><li><b>Plan and collect</b> the data (survey, measuring, experiment)</li><li><b>Display and analyse</b> it (graphs, mean, median, range)</li><li><b>Interpret and report</b>: answer your question</li></ol>
      <div class="tip">💡 A good statistical question expects different answers, like "How many hours do Year 7s sleep on a school night?"</div>`,
    gens: [
      () => { let v; do { v = dataset(R(8, 12), 10, 59); } while (new Set(v.map(x => Math.floor(x / 10))).size < 3); const s = v.slice().sort((a, b) => a - b); const fig = figStem(s); const k = R(0, 3);
        if (k === 0) return numQ("How many values are shown in this stem-and-leaf plot?", s.length, `Count the leaves: there are ${s.length}.`, [s.length - 1, s.length + 1, new Set(s.map(x => Math.floor(x / 10))).size], { fig });
        if (k === 1) return numQ("What is the smallest value in this stem-and-leaf plot?", s[0], `The first leaf on the first stem: ${s[0]}.`, [s[0] % 10, Math.floor(s[0] / 10), s[1]], { fig });
        if (k === 2) return numQ("What is the range of this data?", s[s.length - 1] - s[0], `Highest − lowest = ${s[s.length - 1]} − ${s[0]} = ${s[s.length - 1] - s[0]}.`, [s[s.length - 1], s[s.length - 1] + s[0], s[s.length - 1] % 10 - s[0] % 10], { fig });
        return numQ("What is the median of this data?", med(s), s.length % 2 ? `There are ${s.length} values, so the median is value number ${(s.length + 1) / 2}: ${med(s)}.` : `There are ${s.length} values, so the median is halfway between values ${s.length / 2} and ${s.length / 2 + 1}: (${s[s.length / 2 - 1]} + ${s[s.length / 2]}) ÷ 2 = ${N(med(s))}.`, [s[s.length >> 1] + 1, s[(s.length >> 1) - 1] - 1, Math.round(s.reduce((a, b) => a + b, 0) / s.length) + 2], { fig, allowDec: true }); },
      () => { const c = [R(0, 3), R(1, 4), R(2, 5), R(1, 4), R(0, 3), R(0, 2)]; const mx = Math.max(...c); if (c.filter(x => x === mx).length > 1) c[2] = mx + 1; const fig = figDots(c, 0, "Goals scored per game"); const total = c.reduce((a, b) => a + b, 0); const k = R(0, 2);
        if (k === 0) { const mo = c.indexOf(Math.max(...c)); return numQ("What is the mode of this data?", mo, `The tallest stack is above ${mo}.`, [Math.max(...c), total, mo + 1], { fig }); }
        if (k === 1) return numQ("How many games are shown in this dot plot?", total, `Count every dot: ${c.join(" + ")} = ${total}.`, [c.length, total - 1, Math.max(...c)], { fig });
        const t = R(1, 3), more = c.slice(t + 1).reduce((a, b) => a + b, 0); return numQ(`In how many games were more than ${t} goals scored?`, more, `Count the dots above ${c.map((_, i) => i).filter(i => i > t).join(", ")}: ${more}.`, [more + c[t], total - more, c.length - t - 1], { fig }); },
      () => { const v = P([["A dot plot has most of its dots on the left, with a long tail to the right. How would you describe it?", "Positively skewed", ["Negatively skewed", "Symmetrical", "It has no shape"]], ["A dot plot has most dots in the middle, tailing off evenly on both sides. How would you describe it?", "Symmetrical", ["Positively skewed", "Negatively skewed", "Clustered at one end"]], ["Most test scores are 80–95, but a few are much lower, making a tail to the left. How would you describe the data?", "Negatively skewed", ["Positively skewed", "Symmetrical", "It has no outliers"]], ["In a data set, one value is much bigger than all the others. What is it called?", "An outlier", ["The mode", "The median", "A cluster"]]]);
        return txtQ(v[0], v[1], v[2], v[1] === "An outlier" ? "A value far away from the rest of the data is called an outlier." : v[1] === "Symmetrical" ? "Evenly balanced on both sides means symmetrical." : `${v[1]}. The skew is named after the side the tail points to (right = positive, left = negative).`); },
      () => { const v = P([["What is the first step of a statistical investigation?", "Pose a question that can be answered with data", ["Draw a graph", "Calculate the mean", "Write the conclusion"]], ["Which is the best statistical question?", "How many hours of sleep do Year 7 students at my school get on a school night?", ["How many hours did I sleep last night?", "Is sleep good?", "What time is it?"]], ["After collecting and displaying the data, what should you do last?", "Interpret the results and answer the question", ["Collect more data forever", "Change the question", "Delete any outliers"]]]);
        return txtQ(v[0], v[1], v[2], `${end(v[1])} The steps are: pose a question, collect data, display and analyse it, then interpret and report.`); }
    ] });

  /* ===================== PROBABILITY ===================== */
  const DIE = [["an even number", [2, 4, 6]], ["an odd number", [1, 3, 5]], ["a 6", [6]], ["a number greater than 4", [5, 6]], ["a number less than 3", [1, 2]], ["a multiple of 3", [3, 6]], ["a prime number", [2, 3, 5]], ["a factor of 6", [1, 2, 3, 6]], ["a number greater than 1", [2, 3, 4, 5, 6]]];
  add({ id: "p1", unit: "Probability", code: "VC2M7P01 · VC2M7P02", icon: "🎲", title: "Probability and experiments",
    learn: ["The probability scale from 0 to 1", "Sample spaces and equally likely outcomes", "Calculating probabilities and complements", "Relative frequency, expected results and simulations"],
    html: `<h3>The probability scale</h3><p>Probability measures how likely something is, from <b>0 (impossible)</b> to <b>1 (certain)</b>. 0.5 is an <b>even chance</b>.</p>
      <table class="tbtable"><tr><td>0</td><td>0.1–0.4</td><td>0.5</td><td>0.6–0.9</td><td>1</td></tr><tr><td>impossible</td><td>unlikely</td><td>even chance</td><td>likely</td><td>certain</td></tr></table>
      <h3>Sample space</h3><p>The <b>sample space</b> is the list of every possible outcome. Rolling a die: <code>{1, 2, 3, 4, 5, 6}</code>.</p>
      <h3>Calculating probability</h3><p>When all outcomes are equally likely:</p><div class="ex"><code>P(event) = number of favourable outcomes ÷ total number of outcomes</code><br>P(rolling an even number) = <code>3/6 = 1/2 = 0.5 = 50%</code></div>
      <p>The <b>complement</b> is "the event doesn't happen": <code>P(not A) = 1 − P(A)</code>. If P(rain) = 0.3, then P(no rain) = 0.7.</p>
      <h3>Experiments</h3><p><b>Relative frequency</b> = times it happened ÷ number of trials. Flip a coin 50 times and get 23 heads: <code>23 ÷ 50 = 0.46</code>.</p>
      <p><b>Expected number</b> = probability × number of trials. Roll a die 60 times: expect about <code>1/6 × 60 = 10</code> sixes.</p>
      <p>The <b>more trials</b> you do, the closer the relative frequency usually gets to the real probability. A <b>simulation</b> uses coins, dice, spinners or a computer to model a real situation many times.</p>
      <div class="tip">💡 Probabilities of all the outcomes always add up to 1.</div>`,
    gens: [
      () => { const [e, fav] = P(DIE); return txtQ(`You roll a fair 6-sided die. What is the probability of rolling ${e}?`, frI(fav.length, 6), [frI(6 - fav.length, 6), "1/6", "1/2", "2/3", "1/3", "5/6"].filter(x => x !== frI(fav.length, 6)), `Favourable outcomes: {${fav.join(", ")}}, so ${fav.length} out of 6 = ${frI(fav.length, 6)}.`); },
      () => { const r = R(1, 8), b = R(1, 8), g = R(1, 8), tot = r + b + g; const [nm, c] = P([["red", r], ["blue", b], ["green", g]]);
        return txtQ(`A bag has ${r} red, ${b} blue and ${g} green marbles. You pick one without looking. What is P(${nm})?`, frI(c, tot), [frI(tot - c, tot), "1/3", c < tot - c ? frI(c, tot - c) : null, frI(1, tot)].filter(x => x && x !== frI(c, tot)), `There are ${tot} marbles and ${c} ${c === 1 ? "is" : "are"} ${nm}: P(${nm}) = ${c}/${tot}${frI(c, tot) !== `${c}/${tot}` ? " = " + frI(c, tot) : ""}.`); },
      () => { const p = R(1, 9) / 10, ev = P(["it rains tomorrow", "the bus is late", "you win the raffle", "the team wins"]); return numQ(`The probability that ${ev} is ${N(p)}. What is the probability that it doesn't happen?`, 1 - p, `P(not) = 1 − ${N(p)} = ${N(1 - p)}.`, [p, 1 + p, 0.5], { step: 0.1, allowDec: true }); },
      () => { const k = P([4, 5, 6, 8, 10]), t = k * R(3, 12); return numQ(`A spinner has ${k} equal sections and one is red. It's spun ${t} times. About how many times would you expect red?`, t / k, `P(red) = 1/${k}. Expected = 1/${k} × ${t} = ${t / k}.`, [t / k + k, t - t / k, k], { allowDec: true }); },
      () => { const T = P([20, 25, 50, 100]), h = R(Math.round(T * 0.3), Math.round(T * 0.7)); return numQ(`A coin is flipped ${T} times and lands on heads ${h} times. What is the relative frequency of heads, as a decimal?`, h / T, `Relative frequency = ${h} ÷ ${T} = ${N(h / T)}.`, [(T - h) / T, h / 100 === h / T ? 0.5 : h / 100, 0.5], { step: 0.02, allowDec: true }); },
      () => { const C = [[0, "Impossible"], [0.1, "Unlikely"], [0.5, "Even chance"], [0.85, "Likely"], [1, "Certain"]]; const k = R(0, 4); const res = opts(C[k][1], C.filter((_, i) => i !== k).map(c => c[1]));
        return { q: `An event has a probability of ${N(C[k][0])}. Which word describes it best?`, o: res.o, a: res.a, w: `${N(C[k][0])} on the scale from 0 to 1 is "${C[k][1].toLowerCase()}".` }; },
      () => { const v = P([["Why does flipping a coin 1000 times usually give closer to 50% heads than flipping it 10 times?", "More trials make the relative frequency closer to the real probability", ["Heads gets more likely the more you flip", "The coin wears out", "It doesn't: fewer flips are more accurate"]], ["What is the sample space for spinning a spinner numbered 1 to 5?", "{1, 2, 3, 4, 5}", ["{1, 5}", "{5}", "{0, 1, 2, 3, 4, 5}"]], ["Which is a good way to simulate whether a baby is a boy or a girl (assuming it's 50/50)?", "Flip a coin many times", ["Roll a die once", "Ask one friend", "Pick the answer you like"]]]);
        return txtQ(v[0], v[1], v[2], end(v[1])); }
    ] });

  chapters.forEach((c, i) => { c.num = i + 1; c.gen = () => { const q = P(c.gens)(); q.c = "TB:" + c.id; return q; }; });
  const units = []; chapters.forEach(c => { let u = units.find(x => x.name === c.unit); if (!u) units.push(u = { name: c.unit, chapters: [] }); u.chapters.push(c); });
  window.TB_MATHS = { title: "Year 7 Maths", curriculum: "Victorian Curriculum F–10 Version 2.0 · Mathematics Level 7", chapters, units };
})();
