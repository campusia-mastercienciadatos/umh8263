/* ══ Generadores de retos de la 8263. ══ */
const PLANTILLAS = {frontera: ['crs', 'vrs', 'escala', 'rend'], radial: ['meta', 'reduce', 'pesos', 'domina'], objetivos: ['holgura', 'lambda', 'cerca', 'camino'], ranking: ['super', 'cruzada', 'gana', 'aplica'], malmquist: ['indice', 'alcance', 'cambio', 'interpreta'], robusta: ['fdh', 'ordenm', 'prob', 'entorno'], arbol: ['escalon', 'hoja', 'ecm', 'eficiencia']};
const TEMA_PL = {frontera: _tm('A1', PLANTILLAS.frontera), radial: _tm('A2', PLANTILLAS.radial), objetivos: _tm('B1', PLANTILLAS.objetivos), ranking: _tm('B2', PLANTILLAS.ranking), malmquist: _tm('C1', PLANTILLAS.malmquist), robusta: _tm('D1', PLANTILLAS.robusta), arbol: _tm('D2', PLANTILLAS.arbol)};
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const pTxt = P => P.map((p, i) => `${ABC[i]} (${p.join('; ')})`).join(', ');
const unid = (r, n) => { for (;;) { const P = Array.from({length: n}, () => [entre(r, 2, 12), entre(r, 2, 15)]), q = P.map(prod).sort((a, b) => b - a); if (q[0] - q[1] > 0.08 && new Set(P.map(String)).size === n) return P; } };
/* tres unidades en la frontera VRS y una dentro */
const vrsReto = r => { for (;;) { const a = [entre(r, 2, 4), entre(r, 1, 3)], b = [a[0] + entre(r, 1, 3), 0], c = [0, 0]; b[1] = a[1] + entre(r, 3, 6); c[0] = b[0] + entre(r, 3, 6); c[1] = b[1] + entre(r, 1, 3); const s1 = (b[1] - a[1]) / (b[0] - a[0]), s2 = (c[1] - b[1]) / (c[0] - b[0]); if (s1 <= s2 + 0.2) continue; const y = entre(r, a[1] + 1, c[1] - 1); if (y === b[1]) continue; const P = [a, b, c], xf = xVRS(P, y), d = [Math.ceil(xf) + entre(r, 1, 4), y]; if (y > yVRS(P, d[0]) - 1e-9) continue; return {P: [...P, d], xf, seg: y < b[1] ? [0, 1] : [1, 2]}; } };
const GEN = {
  frontera: {
    pre: r => { const O = LABS.frontera.op, e = entre(r, 45, 85); return {tipo: 'om', ...om(r, O.nobaja, [O.baja, O.igual, O.cien]), a: [e], solA: [e], clave: [O.nobaja], data: {e}}; },
    crs: r => { const P = unid(r, 4), k = idxM(P.map(prod)), i = elige(r, [0, 1, 2, 3].filter(j => j !== k)), x = 100 * effCRS(P, i); return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [pTxt(P), ABC[i]], solA: [ABC[k], fx(prod(P[k]), 3), ABC[i], fx(prod(P[i]), 3), fx(x, 1)], numeros: [x], data: {P, i}}; },
    vrs: r => { const {P, xf, seg} = vrsReto(r), x = 100 * xf / P[3][0]; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [pTxt(P)], solA: [ABC[seg[0]], ABC[seg[1]], P[3][1], fx(xf, 3), P[3][0], fx(x, 1)], numeros: [x], data: {P}}; },
    escala: r => { const v = entre(r, 60, 100), c = entre(r, 35, v - 3), x = 100 * c / v; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [c, v], solA: [c, v, fx(x, 1)], numeros: [x], data: {c, v}}; },
    rend: r => { const O = LABS.frontera.op, y0 = entre(r, 40, 90, 5), k = entre(r, 0, 1), y = k ? y0 - entre(r, 10, 30, 5) : y0 + entre(r, 10, 60, 5); return {tipo: 'om', ...om(r, k ? O.crec : O.decr, [k ? O.decr : O.crec, O.cons]), a: [y, y0], solA: [y, y0, k ? O.crec : O.decr], clave: [k ? O.crec : O.decr], data: {y, y0}}; }
  },
  radial: {
    pre: r => { const O = LABS.radial.op, e = entre(r, 60, 90, 5); return {tipo: 'om', ...om(r, O.reducir, [O.mas, O.una, O.media]), a: [e], solA: [e], clave: [O.reducir], data: {e}}; },
    meta: r => { const x = entre(r, 20, 200, 10), e = entre(r, 55, 95) / 100; return {tipo: 'num', ok: x * e, tolAbs: 0.06, a: [x, num2(e)], solA: [x, num2(e), num2(R2(x * e))], numeros: [x * e], data: {x, e}}; },
    reduce: r => { const x = entre(r, 40, 200, 10), m = entre(r, Math.ceil(x * 0.5), x - 4), v = 100 * (1 - m / x); return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [x, m], solA: [m, x, fx(v, 1)], numeros: [v], data: {x, m}}; },
    pesos: r => { const X = Array.from({length: 3}, () => [entre(r, 2, 9), entre(r, 2, 9)]); let o = 0, w = [entre(r, 1, 3), entre(r, 1, 3)], s = X.map(p => pw(w, p)); if (new Set(s).size < 3) { X[1][0] += 3; X[2][1] += 5; s = X.map(p => pw(w, p)); } o = idxM(s); const m = Math.min(...s), v = 100 * m / s[o]; return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [pTxt(X), w[0], w[1], ABC[o]], solA: [lst(s), m, s[o], fx(v, 1)], numeros: [v], data: {X, w, o}}; },
    domina: r => { const O = LABS.radial.op, a = [entre(r, 3, 9), entre(r, 3, 9)], si = r() < 0.5, d = [entre(r, 1, 3), entre(r, 0, 3)], b = si ? [a[0] + d[0], a[1] + d[1]] : [a[0] + d[0], a[1] - entre(r, 1, 2)]; return {tipo: 'vf', ok: si, a: [a.join('; '), b.join('; ')], solA: [si ? O.sidom : O.nodom], data: {a, b}}; }
  },
  objetivos: {
    pre: r => { const O = LABS.objetivos.op, s = entre(r, 2, 9); return {tipo: 'om', ...om(r, O.puede, [O.nopuede, O.fuera, O.producir]), a: [s], solA: [s], clave: [O.puede], data: {s}}; },
    holgura: r => { const x = entre(r, 30, 120, 5), e = entre(r, 60, 95, 5) / 100, s = entre(r, 1, 8), v = x * e - s; return {tipo: 'num', ok: v, tolAbs: 0.06, a: [x, num2(e), s], solA: [x, num2(e), s, num2(R2(v))], numeros: [v], data: {x, e, s}}; },
    lambda: r => { const a = [entre(r, 10, 40), entre(r, 10, 40)], b = [entre(r, 10, 40), entre(r, 10, 40)], l = entre(r, 1, 9) / 10, v = l * a[0] + (1 - l) * b[0]; return {tipo: 'num', ok: v, tolAbs: 0.06, a: [num2(l), a.join('; '), num2(R2(1 - l)), b.join('; ')], solA: [num2(l), a[0], num2(R2(1 - l)), b[0], num2(R2(v))], numeros: [v], data: {a, b, l}}; },
    cerca: r => { let p, Q, d; do { p = [entre(r, 9, 14), entre(r, 9, 14)]; Q = Array.from({length: 3}, () => [p[0] - entre(r, 0, 8), p[1] - entre(r, 0, 8)]); d = Q.map(q => p[0] - q[0] + p[1] - q[1]); } while (new Set(d).size < 3 || Math.min(...d) < 1); const k = d.indexOf(Math.min(...d)); return {tipo: 'om', ...om(r, 'T' + (k + 1), [0, 1, 2].filter(i => i !== k).map(i => 'T' + (i + 1))), a: [p.join('; '), Q.map((q, i) => `T${i + 1} (${q.join('; ')})`).join(', ')], solA: [lst(d), 'T' + (k + 1)], data: {p, Q}}; },
    camino: r => { const p = [entre(r, 20, 60), entre(r, 20, 60)], q = [p[0] - entre(r, 2, 12), p[1] - entre(r, 2, 12)], v = 100 * ((p[0] - q[0]) + (p[1] - q[1])) / (p[0] + p[1]); return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [p.join('; '), q.join('; ')], solA: [p[0] + p[1], q[0] + q[1], fx(v, 1)], numeros: [v], data: {p, q}}; }
  },
  ranking: {
    pre: r => { const O = LABS.ranking.op, e = entre(r, 105, 160); return {tipo: 'om', ...om(r, O.excluye, [O.imposible, O.error, O.todas]), a: [e], solA: [e], clave: [O.excluye], data: {e}}; },
    super: r => { const P = unid(r, 4), q = P.map(prod), k = idxM(q), s = Math.max(...q.filter((_v, i) => i !== k)), x = 100 * q[k] / s; return {tipo: 'num', ok: x, tolAbs: 0.6, unidad: '%', a: [pTxt(P), ABC[k]], solA: [fx(q[k], 3), fx(s, 3), fx(x, 1)], numeros: [x], data: {P, k}}; },
    cruzada: r => { const v = Array.from({length: 4}, () => entre(r, 45, 100)), x = media(v); return {tipo: 'num', ok: x, tolAbs: 0.06, unidad: '%', a: [lst(v)], solA: [v.join(' + '), v.length, num2(R2(x))], numeros: [x], data: {v}}; },
    gana: r => { let E, m; do { E = Array.from({length: 3}, (_x, i) => Array.from({length: 3}, (_y, j) => i === j ? 100 : entre(r, 50, 99))); m = E.map(media); } while (new Set(m.map(v => v.toFixed(3))).size < 3); const k = idxM(m); return {tipo: 'om', ...om(r, ABC[k], [0, 1, 2].filter(i => i !== k).map(i => ABC[i])), a: [E.map((f, i) => `${ABC[i]} (${f.join('; ')})`).join(', ')], solA: [lst(m, 1), ABC[k]], data: {E}}; },
    aplica: r => { const w = [entre(r, 1, 4), entre(r, 1, 4)], x = [entre(r, 5, 15), entre(r, 5, 15)], s = pw(w, x), m = entre(r, Math.ceil(s * 0.5), s - 1), v = 100 * m / s; return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [w[0], w[1], m, x.join('; ')], solA: [w[0], x[0], w[1], x[1], s, m, fx(v, 1)], numeros: [v], data: {w, x, m}}; }
  },
  malmquist: {
    pre: r => { const O = LABS.malmquist.op, k = entre(r, 5, 20); return {tipo: 'om', ...om(r, O.baja, [O.igual, O.sube]), a: [k], solA: [k], clave: [O.baja], data: {k}}; },
    indice: r => { const a = [entre(r, 5, 20), entre(r, 10, 40)], b = [entre(r, 5, 20), entre(r, 10, 40)], v = prod(b) / prod(a); return {tipo: 'num', ok: v, tolAbs: 0.012, a: [...a, ...b], solA: [fx(prod(b), 3), fx(prod(a), 3), fx(v, 3)], numeros: [v], data: {a, b}}; },
    alcance: r => { const a = entre(r, 45, 95), b = entre(r, 45, 100), v = b / a; return {tipo: 'num', ok: v, tolAbs: 0.012, a: [a, b], solA: [b, a, fx(v, 3)], numeros: [v], data: {a, b}}; },
    cambio: r => { const m = entre(r, 80, 140) / 100, e = entre(r, 80, 125) / 100, v = m / e; return {tipo: 'num', ok: v, tolAbs: 0.012, a: [num2(m), num2(e)], solA: [num2(m), num2(e), fx(v, 3)], numeros: [v], data: {m, e}}; },
    interpreta: r => { const O = LABS.malmquist.op, k = entre(r, 0, 3), hi = () => entre(r, 105, 125) / 100, lo = () => entre(r, 80, 95) / 100, ec = k === 0 || k === 2 ? hi() : lo(), tc = k === 0 || k === 1 ? hi() : lo(), B = [O.ambos, O.sector, O.propia, O.nada]; return {tipo: 'om', ...om(r, B[k], B.filter((_b, i) => i !== k)), a: [num2(ec), num2(tc)], solA: [num2(ec), num2(tc), B[k]], clave: [B[k]], data: {ec, tc, k}}; }
  },
  robusta: {
    pre: r => { const O = LABS.robusta.op, n = entre(r, 20, 60, 5); return {tipo: 'om', ...om(r, O.baja, [O.sube, O.azar, O.solo]), a: [n], clave: [O.baja], data: {n}}; },
    fdh: r => { let P, i, x; do { P = unid(r, 5); i = entre(r, 0, 4); x = effFDH(P, i); } while (x > 0.99); const y = P[i][1], q = P.filter(p => p[1] >= y).map(p => p[0]); return {tipo: 'num', ok: 100 * x, tolAbs: 0.6, unidad: '%', a: [pTxt(P), ABC[i]], solA: [y, lst(q), Math.min(...q), P[i][0], fx(100 * x, 1)], numeros: [100 * x], data: {P, i}}; },
    ordenm: r => { const a = entre(r, 4, 9), b = a + entre(r, 2, 8), v = (3 * a + b) / 4; return {tipo: 'num', ok: v, tolAbs: 0.03, a: [a, b], solA: [a, b, num2(R3(v))], numeros: [v], data: {a, b}}; },
    prob: r => { const n = entre(r, 20, 100, 10), m = entre(r, 5, 40, 5), v = 100 * (1 - (1 - 1 / n) ** m); return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [n, m], solA: [n, m, fx(v, 1)], numeros: [v], data: {n, m}}; },
    entorno: r => { const a = entre(r, 20, 30) / 10, b = entre(r, 12, 18) / 10, c = entre(r, 6, 11) / 10, v = 100 * c / b; return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [num2(a), num2(b), num2(c)], solA: [num2(c), num2(b), fx(v, 1), fx(100 * c / a, 1)], numeros: [v], data: {a, b, c}}; }
  },
  arbol: {
    pre: r => { const O = LABS.arbol.op, n = entre(r, 30, 80, 10); return {tipo: 'om', ...om(r, O.nogar, [O.siempre, O.mas, O.nunca]), a: [n], solA: [n], clave: [O.nogar], data: {n}}; },
    escalon: r => { const P = unid(r, 5), xs = P.map(p => p[0]), x = entre(r, Math.min(...xs) + 1, 12), q = P.filter(p => p[0] <= x), v = yFDH(P, x); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [pTxt(P), x], solA: [x, lst(q.map(p => p[1])), v], numeros: [v], data: {P, x}}; },
    hoja: r => { let P, c; do { P = unid(r, 6); c = entre(r, 5, 9); } while (P.filter(p => p[0] < c).length < 2 || P.filter(p => p[0] >= c).length < 2); const q = P.filter(p => p[0] < c).map(p => p[1]), v = Math.max(...q); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [pTxt(P), c], solA: [c, lst(q), v], numeros: [v], data: {P, c}}; },
    ecm: r => { const y = Array.from({length: 4}, () => entre(r, 3, 12)), m = Math.max(...y), v = media(y.map(z => (m - z) ** 2)); return {tipo: 'num', ok: v, tolAbs: 0.02, a: [lst(y)], solA: [m, y.map(z => (m - z) ** 2).join(' + '), num2(R3(v))], numeros: [v], data: {y}}; },
    eficiencia: r => { const e = entre(r, 10, 40), y = entre(r, 5, e - 1), v = 100 * y / e; return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [y, e], solA: [y, e, fx(v, 1)], numeros: [v], data: {e, y}}; }
  }
};
function idxM(a) { return a.indexOf(Math.max(...a)); }
