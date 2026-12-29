/* ══ Núcleo de la 8263: fronteras con una entrada y una salida, y con dos entradas y salida igual a 1. Lógica pura. ══ */
const prod = p => p[1] / p[0];
const effCRS = (P, i) => prod(P[i]) / Math.max(...P.map(prod));
/* menor entrada que permite producir y: convexa (VRS) o sin convexidad (FDH) */
function xVRS(P, y) { let m = Infinity; P.forEach(a => { if (a[1] >= y - 1e-12) m = Math.min(m, a[0]); P.forEach(b => { if (a[1] < y && b[1] > y) m = Math.min(m, a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])); }); }); return m; }
function yVRS(P, x) { let m = -Infinity; P.forEach(a => { if (a[0] <= x + 1e-12) m = Math.max(m, a[1]); P.forEach(b => { if (a[0] < x && b[0] > x) m = Math.max(m, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])); }); }); return m; }
const xFDH = (P, y) => Math.min(Infinity, ...P.filter(p => p[1] >= y - 1e-12).map(p => p[0])), yFDH = (P, x) => Math.max(-Infinity, ...P.filter(p => p[0] <= x + 1e-12).map(p => p[1]));
const effVRS = (P, i) => xVRS(P, P[i][1]) / P[i][0], effFDH = (P, i) => xFDH(P, P[i][1]) / P[i][0];
/* rendimientos en la proyección: −1 decrecientes, 0 constantes, 1 crecientes */
function rendimientos(P, i) { const c = effCRS(P, i), v = effVRS(P, i); if (Math.abs(c - v) < 1e-9) return 0; const k = P.reduce((b, p) => prod(p) > prod(b) ? p : b); return P[i][1] < k[1] ? 1 : -1; }
/* dos entradas, salida 1. θ = máx_w mín_j (w·x_j)/(w·x_o) */
const pw = (w, p) => w[0] * p[0] + w[1] * p[1];
function radial(X, o, fuera = false) {
  const R0 = X.filter((_x, j) => !(fuera && j === o)), W = [[1, 0], [0, 1]];
  R0.forEach((a, i) => R0.slice(i + 1).forEach(b => { let w = [b[1] - a[1], a[0] - b[0]]; if (w[0] < 0 || (w[0] === 0 && w[1] < 0)) w = [-w[0], -w[1]]; if (w[0] >= 0 && w[1] >= 0 && w[0] + w[1] > 0) W.push([w[0] / (w[0] + w[1]), w[1] / (w[0] + w[1])]); }));
  let m = null; W.forEach(w => { const v = Math.min(...R0.map(p => pw(w, p))) / pw(w, X[o]); if (!m || v > m.th + 1e-12) m = {th: v, w}; }); return m;
}
const domina2 = (a, b) => a[0] <= b[0] && a[1] <= b[1] && (a[0] < b[0] || a[1] < b[1]);
/* vértices de la frontera eficiente fuerte, ordenados por la primera entrada */
function frontera2(X) { const u = X.map((_p, i) => i).filter(i => radial(X, i).th > 1 - 1e-9 && !X.some(q => domina2(q, X[i]))).sort((a, b) => X[a][0] - X[b][0]); return u.filter((i, k) => k === 0 || X[i][0] !== X[u[k - 1]][0]); }
/* proyección radial y holguras respecto a la frontera eficiente fuerte */
function objetivo(X, o) { const {th} = radial(X, o), p = X[o].map(v => v * th), F = frontera2(X).map(i => X[i]), a = F[0], b = F[F.length - 1], q = p[0] < a[0] + 1e-9 && p[1] > a[1] ? a : p[1] < b[1] + 1e-9 && p[0] > b[0] ? b : p; return {th, radial: p, meta: q.slice(), holg: [Math.max(0, p[0] - q[0]), Math.max(0, p[1] - q[1])]}; }
function masCercano(X, o) { const F = frontera2(X).map(i => X[i]), p = X[o]; let m = null; const mira = q => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (q[0] <= p[0] + 1e-9 && q[1] <= p[1] + 1e-9 && (!m || d < m.d)) m = {q, d}; }; F.forEach(q => mira(q)); F.slice(1).forEach((b, i) => { const a = F[i]; for (let t = 0; t <= 200; t++) mira([a[0] + (b[0] - a[0]) * t / 200, a[1] + (b[1] - a[1]) * t / 200]); }); return m; }
/* eficiencia cruzada: la unidad d se evalúa con los pesos óptimos de cada unidad k */
function cruzada(X) { const W = X.map((_p, k) => radial(X, k).w), E = W.map(w => { const m = Math.min(...X.map(p => pw(w, p))); return X.map(p => m / pw(w, p)); }); return {W, E, med: X.map((_p, d) => media(E.map(f => f[d])))}; }
/* Malmquist con una entrada, una salida y rendimientos constantes */
function malmquist(P0, P1, i) { const e0 = effCRS(P0, i), e1 = effCRS(P1, i), ec = e1 / e0, tc = Math.max(...P1.map(prod)) / Math.max(...P0.map(prod)); return {e0, e1, ec, tc, m: ec * tc}; }
/* orden m, orientada a la entrada: esperanza del mínimo de m unidades extraídas con reemplazamiento entre las que producen al menos y */
function ordenM(P, i, m) { const x = P.filter(p => p[1] >= P[i][1]).map(p => p[0]).sort((a, b) => a - b), n = x.length; return suma(x.map((v, k) => v * (((n - k) / n) ** m - ((n - k - 1) / n) ** m))) / P[i][0]; }
/* árbol de eficiencia con una entrada: cada hoja estima el máximo de y hasta su borde derecho (monótono) */
const yArbol = (P, C, x) => { const d = C.filter(c => c > x).sort((a, b) => a - b)[0] ?? Infinity; return Math.max(...P.filter(p => p[0] < d).map(p => p[1])); };
const eca = (P, f) => media(P.map(p => (f(p[0]) - p[1]) ** 2));
function cortesArbol(P, hojas) { const xs = [...new Set(P.map(p => p[0]))].sort((a, b) => a - b), cand = xs.slice(1), C = []; while (C.length < hojas - 1 && C.length < cand.length) { let b = null; cand.filter(c => !C.includes(c)).forEach(c => { const e = eca(P, x => yArbol(P, [...C, c], x)); if (!b || e < b.e - 1e-12) b = {c, e}; }); C.push(b.c); } return C.sort((a, b) => a - b); }
const fVerdad = x => 3 * Math.sqrt(x);
function muestraF(n, seed) { const r = prng(seed); return Array.from({length: n}, () => { const x = redondea(0.5 + r() * 9.3, 2); return [x, redondea(fVerdad(x) * Math.exp(-Math.abs(normal(r)) * 0.35), 2)]; }); }
