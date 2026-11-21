/* Maths et MCV 2de — figures statistiques quadrillées (diagramme en bâtons, boîtes à moustaches).
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). Les valeurs lues sur les figures sont toujours entières ou au demi, sur un quadrillage. */
(function (root) {
'use strict';
const { MCVP } = typeof module !== 'undefined' ? require('../shared/g1.js') : root;
const { GRID, GRIDM, INK } = MCVP;
const f1 = x => Math.round(x * 10) / 10;
const tx = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.fs || 11}" text-anchor="${o.a || 'middle'}" font-weight="${o.w || 400}" class="${o.c || 'ts'}">${s}</text>`;

/* axe horizontal quadrillé : x0 à x1, un trait par unité (étiquette tous les `lab`), zone de tracé [L, R] × [top, bot] */
function axeX(L, R, top, bot, x0, x1, lab = 1, titre = '') {
  const X = v => L + (v - x0) / (x1 - x0) * (R - L); let s = '';
  for (let v = x0; v <= x1 + 1e-9; v++) s += `<line x1="${f1(X(v))}" y1="${top}" x2="${f1(X(v))}" y2="${bot}" stroke="${v % lab === 0 ? GRID : GRIDM}" stroke-width="${v % lab === 0 ? 1 : .8}"/>` + (v % lab === 0 ? `<line x1="${f1(X(v))}" y1="${bot}" x2="${f1(X(v))}" y2="${bot + 5}" stroke="${INK}" stroke-width="1.6"/>` + tx(X(v), bot + 18, String(v)) : '');
  s += `<line x1="${L}" y1="${bot}" x2="${R}" y2="${bot}" stroke="${INK}" stroke-width="2"/>` + (titre ? tx(R, bot + 34, titre, { a: 'end', fs: 11 }) : '');
  return { X, s };
}
/* boîtes à moustaches : rows = [{ nom, v: [min, Q1, médiane, Q3, max] }] ; les valeurs sont placées sur un quadrillage d’une unité */
function boxPlot({ rows, x0 = 0, x1 = 12, lab = 1, titre = '', W = 560, rowH = 58, note = null, label = 'Boîtes à moustaches' }) {
  const L = 92, R = W - 16, top = 10, bot = top + rows.length * rowH, H = bot + 44, ax = axeX(L, R, top, bot, x0, x1, lab, titre);
  let s = ax.s;
  rows.forEach((r, i) => {
    const y = top + i * rowH + rowH / 2, [mn, q1, md, q3, mx] = r.v, X = ax.X;
    s += tx(10, y + 4, r.nom, { a: 'start', fs: 12, w: 700, c: 'tx' })
      + `<line x1="${f1(X(mn))}" y1="${y}" x2="${f1(X(q1))}" y2="${y}" class="ks" stroke-width="2.4"/><line x1="${f1(X(q3))}" y1="${y}" x2="${f1(X(mx))}" y2="${y}" class="ks" stroke-width="2.4"/>`
      + `<line x1="${f1(X(mn))}" y1="${y - 8}" x2="${f1(X(mn))}" y2="${y + 8}" class="ks" stroke-width="2.4"/><line x1="${f1(X(mx))}" y1="${y - 8}" x2="${f1(X(mx))}" y2="${y + 8}" class="ks" stroke-width="2.4"/>`
      + `<rect x="${f1(X(q1))}" y="${y - 15}" width="${f1(X(q3) - X(q1))}" height="30" rx="3" class="k2 ks" stroke-width="2.4" opacity=".95"/><line x1="${f1(X(md))}" y1="${y - 15}" x2="${f1(X(md))}" y2="${y + 15}" class="ks" stroke-width="4"/>`;
    if (r.lab) s += r.lab(X, y);
  });
  if (note) s += note(ax.X, top, bot);
  return `<svg viewBox="0 0 ${W} ${H}" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${s}</svg>`;
}
const API = { axeX, boxPlot, tx };
if (typeof module !== 'undefined') module.exports = API; else root.MCVSTAT = API;
})(typeof module !== 'undefined' ? module.exports : window);
