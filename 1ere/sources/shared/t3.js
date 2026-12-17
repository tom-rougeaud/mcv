/* Auteur : Tom Rougeaud · réalisé avec l’aide de Claude Opus 5.5 (Anthropic) · CC BY-NC 4.0 */
/* 1re · chapitre 3 — Fonctions polynômes de degré 2 : parabole, discriminant et racines, forme factorisée et signe, sommet.
   Un exercice « Je m’entraîne » par notion (e1 à e4) ; toutes les réponses sont calculées. */
(function (root) {
  'use strict';
  const { DEP, TR, H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, rnd, eur, tb, T, table, num, qcm, pick, int, P, xs: XS, lv, Q } = H;
  const par = n => n < 0 ? `(− ${fr(-n)})` : fr(n);
  const RED = P.RED, BLUE = P.BLUE, GRN = P.GRN;
  const opts = (...l) => `<span class="opts">${l.map(x => `<span class="opt">${x}</span>`).join('')}</span>`;
  /* pas de graduation adapté */
  const pas = h => h <= 8 ? 1 : h <= 16 ? 2 : h <= 40 ? 5 : 10;
  /* repère adapté à une fonction sur [x0 ; x1] */
  function repere(f, x0, x1, lab, o = {}) {
    let lo = Infinity, hi = -Infinity; for (let k = 0; k <= 200; k++) { const y = f(x0 + (x1 - x0) * k / 200); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    (o.extra || []).forEach(y => { lo = Math.min(lo, y); hi = Math.max(hi, y); }); lo = Math.min(lo, 0); hi = Math.max(hi, 0); const st = pas(hi - lo), y0 = Math.floor(lo / st) * st - (lo === 0 && o.neg ? st : 0), y1 = Math.ceil(hi / st) * st + (hi === 0 ? st : 0);
    return P.plot({ W: 600, H: 290, x: [x0, x1, 1], y: [y0, y1, st], ml: 48, mt: 16, mb: 30, zeroAxes: true, fine: true, cls: 'pic vis trs', lab, ...o });
  }
  /* parabole a (x − r1)(x − r2) à sommet entier */
  const parab = R => { const a = pick(R, [1, -1, 2, -2]), r1 = pick(R, [0, 1, 2, 3]), d = pick(R, [2, 4, 6]), r2 = r1 + d; const f = x => a * (x - r1) * (x - r2), xs = (r1 + r2) / 2; return { a, r1, r2, f, xs, ys: f(xs), fx: `${a === 1 ? '' : a === -1 ? '−' : a}(x ${r1 ? '− ' + r1 : ''})(x − ${r2})`.replace('(x )', '(x)') }; };
  const txtF = (a, b, c) => { let s = ''; const t = (v, p) => { if (!v) return; const sg = v < 0 ? '−' : '+', av = Math.abs(v); s += (s ? ' ' + sg + ' ' : (v < 0 ? '−' : '')) + (p === '' ? fr(av) : (av === 1 ? '' : fr(av)) + p); }; t(a, 'x²'); t(b, 'x'); t(c, ''); return s || '0'; };

  /* point de départ : bénéfice d’un stand selon le prix (tableau de valeurs) */
  DEP.c3 = R => {
    const r1 = pick(R, [1, 2, 3]), r2 = r1 + pick(R, [4, 6]), a = -1, f = x => a * (x - r1) * (x - r2), xs = (r1 + r2) / 2, xm = r2 + 1;
    const xsT = []; for (let x = 0; x <= xm; x++) xsT.push(x);
    const tab = `<table class="dt tcx dt-sm"><thead><tr><th>Prix x (€)</th>${xsT.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody><tr><th>Bénéfice B(x)</th>${xsT.map(x => `<td data-cell="${x}">${f(x)}</td>`).join('')}</tr></tbody></table>`;
    const g = repere(f, 0, xm, 'Bénéfice du stand selon le prix', { W: 600, H: 250 });
    const sv = g.wrap(g.base + g.curve(f, { n: 120 }) + g.pts(xsT.map(x => [x, f(x)]), { r: 4 }));
    const x3 = pick(R, [r1 + 1, r2 - 1]);
    return { titre: 'Le bénéfice d’un stand de bougies', doc: `<div class="wfig">${sv}</div>${tab}<p class="srcl">B(x) est le bénéfice du jour, en dizaines d’euros, pour un prix de vente x en euros.</p>`,
      qs: [{ t: `Quel est le bénéfice pour un prix de ${x3} € ?`, kind: 'tap', cell: String(x3), v: f(x3), tol: .006, a: String(f(x3)) },
        { t: 'Pour quel prix le bénéfice est-il le plus grand ?', kind: 'num', v: xs, tol: .006, a: `${xs} €`, x: `le sommet est au milieu des racines ${r1} et ${r2} : (${r1} + ${r2}) ÷ 2 = ${xs} €` },
        { t: 'Quel est ce bénéfice maximal ?', kind: 'num', v: f(xs), tol: .006, a: String(f(xs)), x: `B(${xs}) = − (${xs} − ${r1})(${xs} − ${r2}) = ${fr(f(xs))}` },
        { t: `Pour un prix de ${r1} €, le bénéfice est…`, kind: 'qcm', choices: ['positif', 'nul', 'négatif'], ok: 1, a: 'nul : la courbe touche l’axe horizontal' },
        { t: 'Pour un prix de 0 €, le stand gagne-t-il de l’argent ?', kind: 'qcm', choices: ['oui', 'non'], ok: f(0) > 0 ? 0 : 1, a: f(0) > 0 ? 'oui' : `non : B(0) = ${f(0)} est négatif` }] };
  };

  /* e1 · notion 1 : tableau de valeurs de ax² + bx + c */
  lv('c3e1', (R) => {
    const a = pick(R, [1, 2, -1]), xs = pick(R, [-1, 0, 1, 2]), k = int(R, -4, 4), b = -2 * a * xs, c = a * xs * xs + k, f = x => a * x * x + b * x + c, X = [-2, -1, 0, 1, 2];
    const ks = 'abcde'.split(''), items = X.map((x, i) => { const wrong = a * (-x * x) + b * x + c; return num(ks[i], f(x), 0, String(f(x)), x < 0 && wrong !== f(x) ? [{ v: wrong, m: `Attention : (${x})² = ${x * x} est positif. Le signe moins ne se met pas au carré avec la parenthèse oubliée.` }] : []); });
    const best = X.reduce((m, x) => (a > 0 ? f(x) < f(m) : f(x) > f(m)) ? x : m, X[0]);
    items.push(num('f', best, 0, String(best)));
    const xm = { f: `${a > 0 ? 'plus petite' : 'plus grande'} valeur de la ligne : f(${fr(best)}) = ${fr(f(best))}` }; X.forEach((x, i) => { xm[ks[i]] = `f(${fr(x)}) = ${fr(a)} × ${par(x)}² ${b < 0 ? '− ' + fr(-b) : '+ ' + fr(b)} × ${par(x)} ${c < 0 ? '− ' + fr(-c) : '+ ' + fr(c)} = ${fr(f(x))}`; }); XS(items, xm);
    const tabl = `<table class="dt tcx dt-sm"><thead><tr><th>x</th>${X.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody><tr><th>f(x)</th>${X.map((x, i) => `<td>${tb(ks[i], items[i].a, 12)}</td>`).join('')}</tr></tbody></table>`;
    return { titre: 'Tableau de valeurs', consigne: `On donne f(x) = ${txtF(a, b, c)}. Complète le tableau de valeurs (cases a à e), puis réponds à f.`, support: tabl + `<p class="tr-l">f. Dans le tableau, la valeur ${a > 0 ? 'la plus petite' : 'la plus grande'} de f(x) est obtenue pour x = ${tb('f', items[5].a, 12)}</p>`, items,
      hints: ['Remplace x par la valeur de la colonne, puis calcule.', 'Calcule d’abord x² : le carré d’un nombre négatif est positif.', `Cherche le nombre ${a > 0 ? 'le plus petit' : 'le plus grand'} de la ligne f(x).`] };
  });

  /* e2 · notion 2 : le discriminant Δ = b² − 4ac, le nombre de racines et les racines (racines entières) */
  lv('c3e2', (R) => {
    const a = pick(R, [1, -1, 2, -1, 1]), r1 = int(R, -3, 3), r2 = r1 + pick(R, [2, 4, 6]);
    const b = -a * (r1 + r2), c = a * r1 * r2, D = b * b - 4 * a * c, sD = Math.round(Math.sqrt(D));
    /* g : un autre trinôme, avec Δ > 0, Δ = 0 ou Δ < 0 */
    const cas = pick(R, [0, 1, 2]), ga = pick(R, [1, -1]), h = pick(R, [1, 2, 3]), k = cas === 0 ? -ga * pick(R, [1, 4, 9]) : cas === 1 ? 0 : ga * pick(R, [1, 2, 3]);
    const gb = -2 * ga * h, gc = ga * h * h + k, gD = gb * gb - 4 * ga * gc, nb = gD > 0 ? 2 : gD === 0 ? 1 : 0;
    const errD = (aa, bb, cc) => { const w = bb * bb + 4 * aa * cc; return w !== bb * bb - 4 * aa * cc ? [{ v: w, m: 'Attention au signe : Δ = b² − 4ac. Écris 4 × a × c avec les signes de a et de c, puis soustrais.' }] : []; };
    const x1 = (-b - sD) / (2 * a), x2 = (-b + sD) / (2 * a), lo = Math.min(x1, x2), hi = Math.max(x1, x2);
    return Q('Le discriminant et les racines', `On donne f(x) = ${txtF(a, b, c)} et g(x) = ${txtF(ga, gb, gc)}.`, [
      { lab: 'Discriminant de f : Δ = b² − 4ac', v: D, d: 0, w: 14, x: `a = ${fr(a)}, b = ${fr(b)}, c = ${fr(c)} : Δ = ${par(b)}² − 4 × ${par(a)} × ${par(c)} = ${fr(b * b)} ${4 * a * c < 0 ? '+ ' + fr(-4 * a * c) : '− ' + fr(4 * a * c)} = ${fr(D)}`, err: errD(a, b, c) },
      { lab: 'La plus petite racine de f', v: lo, d: 0, w: 14, x: `√Δ = ${sD} ; x = (− b ± √Δ) ÷ (2a) = (${fr(-b)} ± ${sD}) ÷ ${fr(2 * a)} : les racines sont ${fr(lo)} et ${fr(hi)}`, err: [{ v: hi, m: 'C’est la plus grande racine. Compare les deux résultats.' }] },
      { lab: 'La plus grande racine de f', v: hi, d: 0, w: 14, x: `${fr(hi)} (contrôle : f(${fr(hi)}) = 0)`, err: [{ v: lo, m: 'C’est la plus petite racine.' }] },
      { lab: 'Discriminant de g', v: gD, d: 0, w: 14, x: `Δ = ${par(gb)}² − 4 × ${par(ga)} × ${par(gc)} = ${fr(gD)}`, err: errD(ga, gb, gc) },
      { lab: 'Combien de racines a la fonction g ?', qcm: ['aucune', 'une', 'deux'], ok: nb, x: gD > 0 ? 'Δ > 0 : deux racines.' : gD === 0 ? 'Δ = 0 : une seule racine.' : 'Δ < 0 : aucune racine.' }],
      ['Repère a, b et c avec leurs signes : a est devant x², b devant x, c est le nombre seul.', 'Δ = b² − 4ac. Si Δ > 0, il y a deux racines : (− b − √Δ) ÷ (2a) et (− b + √Δ) ÷ (2a).', 'Δ > 0 : deux racines ; Δ = 0 : une ; Δ < 0 : aucune.']);
  });

  /* e3 · notion 3 : forme factorisée et signe */
  lv('c3e3', (R) => {
    const p = parab(R), x0 = p.r1 - 2, x1 = p.r2 + 2, W = 600, H = 120, X = x => 40 + (x - x0) / (x1 - x0) * (W - 80);
    let s = `<line x1="40" y1="60" x2="${W - 30}" y2="60" stroke="${P.INK}" stroke-width="2.4"/>`;
    for (let x = x0; x <= x1; x++) s += `<line x1="${X(x)}" y1="54" x2="${X(x)}" y2="66" stroke="${P.INK}" stroke-width="1.6"/>` + T(X(x), 86, String(x), { fs: 12, w: 400, c: 'ts' });
    const mid = (p.r1 + p.r2) / 2, mS = p.a > 0 ? '+' : '−';
    s += `<rect x="${X(p.r1)}" y="42" width="${X(p.r2) - X(p.r1)}" height="36" fill="${p.a > 0 ? '#C2332A' : '#1E7F45'}" opacity=".15"/>` + [p.r1, p.r2].map(r => `<circle cx="${X(r)}" cy="60" r="6" fill="#fff" stroke="${P.INK}" stroke-width="2.4"/>`).join('');
    const svg = `<svg viewBox="0 0 ${W} ${H}" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Axe des x avec les deux racines de f">${s}${T(X(p.r1), 32, 'x₁', { fs: 14, c: 'kt' })}${T(X(p.r2), 32, 'x₂', { fs: 14, c: 'kt' })}</svg>`;
    const m = pick(R, [p.r1 + 1, p.r2 - 1]), o = pick(R, [p.r1 - 1, p.r2 + 1]);
    const items = [num('a', p.r1, 0, String(p.r1)), num('b', p.r2, 0, String(p.r2)), num('c', p.xs, 0, String(p.xs), [{ v: p.ys, m: 'C’est l’ordonnée. L’abscisse du sommet est le milieu des deux racines.' }]), num('d', p.ys, 0, String(p.ys), [{ v: p.xs, m: 'C’est l’abscisse. L’extremum est la valeur de f en ce point.' }]), qcm('e', ['positif', 'négatif'], p.f(m) > 0 ? 0 : 1, `${p.f(m) > 0 ? 'positif' : 'négatif'} : f(${m}) = ${p.f(m)}`), qcm('f', ['positif', 'négatif'], p.f(o) > 0 ? 0 : 1, `${p.f(o) > 0 ? 'positif' : 'négatif'} : f(${o}) = ${p.f(o)}`)];
    XS(items, { a: `x − ${p.r1} = 0 donne x = ${p.r1}`, b: `x − ${p.r2} = 0 donne x = ${p.r2}`, c: `(${p.r1} + ${p.r2}) ÷ 2 = ${p.xs}`, d: `f(${p.xs}) = ${fr(p.a)} × (${p.xs} − ${p.r1}) × (${p.xs} − ${p.r2}) = ${fr(p.ys)}`, e: `f(${m}) = ${fr(p.a)} × (${m} − ${p.r1}) × (${m} − ${p.r2}) = ${fr(p.f(m))}`, f: `f(${o}) = ${fr(p.a)} × (${o} − ${p.r1}) × (${o} − ${p.r2}) = ${fr(p.f(o))}` });
    return { titre: 'Racines, sommet et signe', consigne: `On donne f(x) = ${p.fx}. Les deux racines sont placées sur l’axe : x₁ est la plus petite, x₂ la plus grande. Complète a à d, puis réponds à e et f.`, support: svg + `<p class="tr-l">a. x₁ = ${tb('a', items[0].a, 12)} &nbsp; b. x₂ = ${tb('b', items[1].a, 12)} &nbsp; c. abscisse du sommet = ${tb('c', items[2].a, 12)} &nbsp; d. f(sommet) = ${tb('d', items[3].a, 12)}</p><p class="tr-l">e. Pour x = ${m} (entre les racines), f(x) est</p><p class="tr-l">f. Pour x = ${o} (en dehors des racines), f(x) est</p>`, items,
      hints: ['Un produit est nul si l’un de ses facteurs est nul : cherche quand x − x₁ = 0 et x − x₂ = 0.', 'L’abscisse du sommet est le milieu des deux racines : additionne-les et divise par 2.', 'Pour le signe, calcule f pour la valeur donnée et regarde le résultat.'] };
  });

  if (typeof module !== 'undefined') module.exports = { repere, parab, txtF, pas };
  else root.MCVT3 = { repere, parab, txtF, pas };
  /* e4 · notion 4 : le sommet et l’extremum */
  lv('c3e4', (R) => {
      const p = parab(R), g = repere(p.f, p.r1 - 1, p.r2 + 1, 'Une parabole'), sv = g.wrap(g.base + g.curve(p.f)), up = p.a > 0, xs = p.xs, ys = p.ys, fa = (a, b, c) => txtF(a, b, c), A = p.a, B = -p.a * (p.r1 + p.r2), C = p.a * p.r1 * p.r2;
      return Q('Le sommet d’une parabole', `Une fonction f est définie par f(x) = ${fa(A, B, C)}. Elle s’annule pour x = ${fr(p.r1, 0)} et pour x = ${fr(p.r2, 0)}.`, [
        { lab: 'Abscisse du sommet : xS = − b ÷ (2a)', v: xs, d: 2, w: 14, x: `− ${par(B)} ÷ (2 × ${par(A)}) = ${fr(xs)} ; c’est aussi le milieu des racines : (${fr(p.r1, 0)} + ${fr(p.r2, 0)}) ÷ 2 = ${fr(xs)}`, err: (B / (2 * A) !== xs ? [{ v: B / (2 * A), m: 'Attention au signe : xS = − b ÷ (2a).' }] : []).concat(p.r1 + p.r2 !== xs ? [{ v: p.r1 + p.r2, m: 'Le sommet est au milieu des racines : divise leur somme par 2.' }] : []) },
        { lab: 'Ordonnée du sommet : yS = f(xS)', v: ys, d: 2, w: 14, x: `f(${fr(xs)}) = ${fr(A, 0)} × ${fr(xs)}² ${B < 0 ? '−' : '+'} ${fr(Math.abs(B), 0)} × ${fr(xs)} ${C < 0 ? '−' : '+'} ${fr(Math.abs(C), 0)} = ${fr(ys)}`, err: [{ v: xs, m: 'yS est l’image de xS par f : remplace x par xS dans f(x).' }] },
        { lab: 'Le sommet est un…', qcm: ['maximum', 'minimum'], ok: up ? 1 : 0, x: up ? 'Le coefficient de x² est positif (a > 0) : la parabole est tournée vers le haut, le sommet est un minimum.' : 'Le coefficient de x² est négatif (a < 0) : la parabole est tournée vers le bas, le sommet est un maximum.' },
        { lab: `Parmi f(${fr(xs - 1, 0)}), f(${fr(xs, 0)}) et f(${fr(xs + 1, 0)}), la valeur la plus ${up ? 'petite' : 'grande'} est…`, qcm: [`f(${fr(xs - 1, 0)})`, `f(${fr(xs, 0)})`, `f(${fr(xs + 1, 0)})`], ok: 1, x: `f(${fr(xs - 1, 0)}) = ${fr(p.f(xs - 1), 0)}, f(${fr(xs, 0)}) = ${fr(ys, 0)}, f(${fr(xs + 1, 0)}) = ${fr(p.f(xs + 1), 0)} : l’extremum est atteint au sommet.` }],
        ['xS = − b ÷ (2a) : c’est aussi le milieu des deux racines.', 'yS = f(xS) : remplace x par xS.', 'a > 0 : minimum ; a < 0 : maximum.'], sv);
    });
})(typeof module !== 'undefined' ? module.exports : window);
