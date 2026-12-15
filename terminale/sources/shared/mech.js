/* Terminale · « Je m’entraîne à la mécanique » : quatre petits calculs sans contexte pour chaque notion (33 notions).
   Commun au manuel (tirage fixe) et à l’appli (nouveau tirage au choix).
   MCVT.mech('c2', 1, seed) → { titre, consigne, items:[{ k, t, a, v?, tol? }] }
   t : énoncé court ; a : réponse affichée ; v : valeur numérique attendue (fractions et décimaux acceptés).
   Toutes les réponses sont calculées, jamais écrites à la main. */
(function (root) {
  'use strict';
  const MCVT = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { H, L } = MCVT, { fr, rnd, pick, int, MC } = H;
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  const sup = n => String(n).replace('-', '⁻').split('').map(c => c === '⁻' ? c : SUP[c]).join('');
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = n => String(n).split('').map(c => SUBS[c]).join('');
  const M = '−';
  const sg = n => (n < 0 ? M : '') + Math.abs(n);
  const yn = b => b ? 'oui' : 'non';
  const it = (t, a, v, o) => ({ t, a: String(a), ...(v != null ? { v } : {}), ...(o || {}) });
  const num = (t, v, d, u) => it(t, (d === 0 ? fr(Math.round(v), 0) : fr(rnd(v, d))) + (u ? ' ' + u : ''), rnd(v, d), { tol: 0.5 * Math.pow(10, -d) + 1e-9 });
  const R2 = (R, lo, hi) => int(R, lo, hi);
  const pw = (q, n) => Math.pow(q, n);
  const MECH = {};
  const def = (cid, k, titre, consigne, mk) => { MECH[cid + '.' + k] = { titre, consigne, mk }; };
  const Q = (t) => fr(t);                       // 1,05
  const poly = (...tm) => { let s = ''; tm.forEach(([c, v]) => { if (!c) return; const ab = Math.abs(c), body = v ? (ab === 1 ? v : ab + v) : String(ab); s += s ? (c < 0 ? ' − ' : ' + ') + body : (c < 0 ? M : '') + body; }); return s || '0'; };

  /* ======================= chapitre 1 · suites numériques ======================= */
  def('c1', 1, 'Reconnaître une suite géométrique', 'Une suite est géométrique quand on passe d’un terme au suivant en multipliant toujours par le même nombre, la raison.', [
    R => { const u = pick(R, [2, 3, 5, 4]), q = pick(R, [2, 3, 4]); return num(`Suite : ${u} ; ${u * q} ; ${u * q * q} ; ${u * q * q * q}. Quelle est la raison ?`, q, 0); },
    R => { const a = pick(R, [3, 4, 5, 7]), r = pick(R, [2, 3, 4]); return it(`La suite ${a} ; ${a + r} ; ${a + 2 * r} ; ${a + 3 * r} est-elle géométrique ? Réponds par oui ou par non.`, `non (on ajoute ${r} à chaque fois)`, null); },
    R => { const p = pick(R, [3, 4, 5, 8, 12]); return num(`Une valeur augmente de ${p} % chaque mois. Par quel nombre la multiplie-t-on à chaque mois ?`, 1 + p / 100, 2); },
    R => { const p = pick(R, [10, 15, 20, 25, 30]); return num(`Un stock baisse de ${p} % chaque année. Par quel nombre le multiplie-t-on à chaque année ?`, 1 - p / 100, 2); }
  ]);
  def('c1', 2, 'Le terme de rang n', 'Pour une suite géométrique de premier terme u₀ et de raison q : uₙ = u₀ × qⁿ.', [
    R => { const u = pick(R, [100, 200, 500]), q = pick(R, [2, 3]), n = R2(R, 3, 4); return num(`u₀ = ${u} et q = ${q}. Calcule u${sub(n)}.`, u * pw(q, n), 0); },
    R => { const u = pick(R, [500, 800, 1000]), q = pick(R, [1.1, 1.2, 1.05]), n = 2; return num(`u₀ = ${u} et q = ${Q(q)}. Calcule u₂, arrondi au centième.`, u * pw(q, n), 2); },
    R => { const a = pick(R, [2, 3, 4, 5]), n = R2(R, 3, 5); return num(`uₙ = ${a} × 2ⁿ. Calcule u${sub(n)}.`, a * pw(2, n), 0); },
    R => { const a = pick(R, [64, 80, 100, 200]), q = pick(R, [0.5, 0.1]); return num(`u₀ = ${a} et q = ${Q(q)}. Calcule u₂.`, a * q * q, 3); }
  ]);
  def('c1', 3, 'Sens de variation et nuage de points', 'Une suite géométrique de premier terme positif est croissante si q > 1, décroissante si 0 < q < 1.', [
    R => { const q = pick(R, [1.03, 1.2, 1.5, 2]); return it(`La suite géométrique de premier terme 4 et de raison ${Q(q)} est-elle croissante ?`, 'oui', null); },
    R => { const q = pick(R, [0.9, 0.8, 0.5, 0.95]); return it(`La suite géométrique de premier terme 100 et de raison ${Q(q)} est-elle croissante ?`, `non : elle est décroissante (q < 1)`, null); },
    R => { const a = pick(R, [3, 5, 8]), q = pick(R, [1.5, 2]); return num(`uₙ = ${a} × ${Q(q)}ⁿ. Calcule u₁ − u₀.`, a * q - a, 2); },
    R => { const a = pick(R, [40, 60, 80]), q = pick(R, [0.5, 0.25]); return num(`uₙ = ${a} × ${Q(q)}ⁿ. Calcule u₁ − u₀ (un nombre négatif : la suite diminue).`, a * q - a, 2); }
  ]);
  def('c1', 4, 'La somme des premiers termes', 'Somme de n termes d’une suite géométrique : S = u₀ × (1 − qⁿ) ÷ (1 − q).', [
    R => { const q = pick(R, [2, 3]), n = R2(R, 4, 5); let s = 0; for (let i = 0; i < n; i++) s += pw(q, i); return num(`Calcule 1 + ${q} + ${q * q} + ${q * q * q}${n === 5 ? ' + ' + pw(q, 4) : ''}.`, s, 0); },
    R => { const u = pick(R, [3, 5, 10]), n = R2(R, 3, 4); let s = 0; for (let i = 0; i < n; i++) s += u * pw(2, i); return num(`u₀ = ${u} et q = 2. Calcule la somme des ${n} premiers termes.`, s, 0); },
    R => { const u = pick(R, [10, 100]), n = 3; let s = 0; for (let i = 0; i < n; i++) s += u * pw(1.1, i); return num(`u₀ = ${u} et q = 1,1. Calcule la somme des 3 premiers termes.`, s, 2); },
    R => { const u = pick(R, [8, 16, 32]), n = 4; let s = 0; for (let i = 0; i < n; i++) s += u * pw(0.5, i); return num(`u₀ = ${u} et q = 0,5. Calcule la somme des 4 premiers termes.`, s, 2); }
  ]);
  def('c1', 5, 'Évolution à taux fixe et fonction exponentielle', 'Une évolution de t % se traduit par le coefficient multiplicateur 1 + t ÷ 100.', [
    R => { const v = pick(R, [200, 400, 500]), p = pick(R, [10, 20]); return num(`Une valeur de ${v} augmente de ${p} % par an. Quelle est sa valeur après 2 ans ?`, v * pw(1 + p / 100, 2), 2); },
    R => { const v = pick(R, [80, 120, 200]), p = pick(R, [25, 50]); return num(`Une valeur de ${v} baisse de ${p} % en un an. Quelle est sa valeur après 1 an ?`, v * (1 - p / 100), 2); },
    R => { const p = pick(R, [10, 20, 30]); return num(`Deux hausses successives de ${p} %. Quel est le taux d’évolution global, en % ?`, (pw(1 + p / 100, 2) - 1) * 100, 0, '%'); },
    R => { const a = pick(R, [100, 150, 200]), t = pick(R, [10, 20, 30, 40]); return num(`Une valeur passe de ${a} à ${a * (1 + t / 100)}. Quel est le taux d’évolution, en % ?`, t, 0, '%'); }
  ]);

  /* ======================= chapitre 2 · calculs commerciaux et financiers ======================= */
  def('c2', 1, 'Les intérêts composés', 'À intérêts composés, le capital est multiplié par (1 + t) chaque année : Cₙ = C₀ × (1 + t)ⁿ.', [
    R => { const c = pick(R, [1000, 2000, 5000]), t = pick(R, [3, 5]); return num(`${fr(c)} € placés à ${t} % par an, à intérêts composés. Capital après 1 an ?`, c * (1 + t / 100), 2, '€'); },
    R => { const c = pick(R, [1000, 2000, 4000]), t = pick(R, [5, 10]); return num(`${fr(c)} € placés à ${t} % par an, à intérêts composés. Capital après 2 ans ?`, c * pw(1 + t / 100, 2), 2, '€'); },
    R => { const c = pick(R, [500, 800, 1500]), t = pick(R, [2, 4]); return num(`${fr(c)} € placés à ${t} % par an. Quel est le total des intérêts au bout de 2 ans ?`, c * pw(1 + t / 100, 2) - c, 2, '€'); },
    R => { const c = pick(R, [800, 1200, 2500]), t = pick(R, [2, 3]); return num(`${fr(c)} € placés à ${t} % par an pendant 3 ans. Capital final, arrondi au centime ?`, c * pw(1 + t / 100, 3), 2, '€'); }
  ]);
  def('c2', 2, 'La durée d’un placement', 'On calcule les puissances de 1 + t pour savoir à partir de quand le capital dépasse un objectif.', [
    R => { const q = pick(R, [1.02, 1.03, 1.05]), n = R2(R, 5, 10); return num(`Calcule ${Q(q)}${sup(n)}, arrondi au millième.`, pw(q, n), 3); },
    R => { const q = pick(R, [1.04, 1.05, 1.06]); return num(`Un capital est multiplié par ${Q(q)} chaque année. Par quel nombre est-il multiplié en 10 ans ? (arrondi au centième)`, pw(q, 10), 2); },
    R => { const q = pick(R, [1.1, 1.2]), obj = 1.5; let n = 0; while (pw(q, n) < obj) n++; return num(`Avec le coefficient ${Q(q)} par an, quel est le plus petit nombre d’années n pour que ${Q(q)}ⁿ dépasse 1,5 ?`, n, 0); },
    R => { const t = pick(R, [5, 8]), c = 1000, obj = 1200; let n = 0; while (c * pw(1 + t / 100, n) < obj) n++; return num(`1 000 € placés à ${t} % par an. Au bout de combien d’années au minimum le capital dépasse-t-il 1 200 € ?`, n, 0); }
  ]);
  def('c2', 3, 'Taux mensuel équivalent et taux moyen', 'Un taux équivalent se trouve avec une racine : si le coefficient annuel est c, le coefficient pour 1/k d’année est c^(1/k).', [
    R => { const r = pick(R, [1.1, 1.2, 1.3]); return num(`Le coefficient annuel est ${Q(r * r)}. Quel est le coefficient équivalent pour 6 mois ?`, r, 2); },
    R => { const r = pick(R, [1.1, 1.2, 1.3]); return num(`Un taux annuel de ${rnd((r * r - 1) * 100, 0)} % équivaut à quel taux semestriel, en % ?`, (r - 1) * 100, 0, '%'); },
    R => { const r = pick(R, [1.1, 1.2, 1.3]); return num(`En 3 ans, un capital est multiplié par ${fr(rnd(pw(r, 3), 3))}. Quel est le coefficient annuel moyen ?`, r, 2); },
    R => { const a = pick(R, [10, 20, 25]), b = pick(R, [10, 20]); return num(`Une hausse de ${a} % puis une hausse de ${b} %. Quel est le taux global, en % ? (arrondi à l’unité)`, ((1 + a / 100) * (1 + b / 100) - 1) * 100, 0, '%'); }
  ]);
  def('c2', 4, 'L’emprunt à amortissement constant', 'Amortissement constant : on rembourse le même capital chaque année, plus les intérêts du capital restant dû.', [
    R => { const c = pick(R, [8000, 12000, 20000]), n = pick(R, [4, 5]); return num(`Emprunt de ${fr(c)} € remboursé en ${n} ans à amortissement constant. Capital remboursé chaque année ?`, c / n, 0, '€'); },
    R => { const n = 4, a = pick(R, [2000, 3000]), c = a * n; return num(`Emprunt de ${fr(c)} € sur ${n} ans à amortissement constant. Capital restant dû après la 1re année ?`, c - a, 0, '€'); },
    R => { const c = pick(R, [10000, 20000]), t = pick(R, [3, 5]); return num(`Capital restant dû de ${fr(c)} € au taux de ${t} %. Intérêts de l’année ?`, c * t / 100, 0, '€'); },
    R => { const n = 4, a = pick(R, [2000, 3000]), c = a * n, t = pick(R, [4, 5]); return num(`Emprunt de ${fr(c)} € sur ${n} ans à ${t} %, amortissement constant. Première annuité (amortissement + intérêts) ?`, a + c * t / 100, 0, '€'); }
  ]);
  def('c2', 5, 'L’emprunt à annuités constantes', 'Annuités constantes : on rembourse la même somme chaque année. Coût du crédit = total payé − capital emprunté.', [
    R => { const a = pick(R, [500, 800, 1200]), n = pick(R, [4, 5]); return num(`Annuité constante de ${fr(a)} € pendant ${n} ans. Quelle somme totale est remboursée ?`, a * n, 0, '€'); },
    R => { const c = pick(R, [3000, 5000]), n = 4, a = c / n + pick(R, [100, 200]); return num(`Emprunt de ${fr(c)} € remboursé par ${n} annuités de ${fr(a)} €. Quel est le coût du crédit ?`, a * n - c, 0, '€'); },
    R => { const c = pick(R, [1000, 2000, 5000]), t = 0.1, a = c * t / (1 - pw(1 + t, -2)); return num(`Pour emprunter ${fr(c)} € à 10 % en 2 ans par annuités constantes, l’annuité vaut ${c} × 0,1 ÷ (1 − 1,1⁻²). Calcule-la, arrondie au centime.`, a, 2, '€'); },
    R => { const [a, c] = pick(R, [[1200, 5400], [1200, 5500], [1500, 6500], [1500, 6800]]), n = 5; return num(`Annuités de ${fr(a)} € pendant ${n} ans pour un emprunt de ${fr(c)} €. Quel est le total des intérêts ?`, a * n - c, 0, '€'); }
  ]);

  /* ======================= chapitre 3 · fonctions polynômes de degré 3 ======================= */
  def('c3', 1, 'La fonction cube', 'La fonction cube : f(x) = x³. Un nombre négatif au cube reste négatif.', [
    R => { const x = pick(R, [2, 3, 4, 5]); return num(`f(x) = x³. Calcule f(${x}).`, pw(x, 3), 0); },
    R => { const x = pick(R, [2, 3, 4]); return num(`f(x) = x³. Calcule f(${M}${x}).`, -pw(x, 3), 0); },
    R => { const x = pick(R, [0.5, 0.1, 1.5]); return num(`f(x) = x³. Calcule f(${fr(x)}).`, pw(x, 3), 3); },
    R => { const x = pick(R, [2, 3, 4, 5]); return num(`Résous x³ = ${pw(x, 3)}.`, x, 0); }
  ]);
  def('c3', 2, 'Dériver un polynôme de degré 3', 'On dérive terme à terme : (xⁿ)′ = n xⁿ⁻¹. La dérivée d’une constante est 0.', [
    R => { const a = R2(R, 2, 6); return it(`Dérive f(x) = ${a}x³.`, `f′(x) = ${3 * a}x²`, null); },
    R => { const a = R2(R, 1, 4), b = R2(R, 2, 6); return it(`Dérive f(x) = ${poly([a, 'x³'], [b, 'x²'])}.`, `f′(x) = ${poly([3 * a, 'x²'], [2 * b, 'x'])}`, null); },
    R => { const a = R2(R, 1, 3), b = R2(R, 1, 4) * pick(R, [-1, 1]), c = R2(R, 2, 9), d = R2(R, 1, 9); return it(`Dérive f(x) = ${poly([a, 'x³'], [b, 'x²'], [c, 'x'], [d, ''])}.`, `f′(x) = ${poly([3 * a, 'x²'], [2 * b, 'x'], [c, ''])}`, null); },
    R => { const a = R2(R, 1, 3), b = R2(R, 1, 5), x = R2(R, 1, 3); return num(`f(x) = ${poly([a, 'x³'], [b, 'x'])}. Calcule f′(${x}).`, 3 * a * x * x + b, 0); }
  ]);
  def('c3', 3, 'Variations et extremums locaux', 'Si f′ > 0, f est croissante ; si f′ < 0, f est décroissante. Un extremum local apparaît quand f′ change de signe.', [
    R => { const r1 = R2(R, 1, 3), r2 = r1 + R2(R, 2, 4), a = pick(R, [1, 2, 3]); return num(`f′(x) = ${a}(x − ${r1})(x − ${r2}). Calcule f′(0).`, a * r1 * r2, 0); },
    R => { const r1 = R2(R, 1, 3), r2 = r1 + R2(R, 2, 4); return it(`f′(x) est positive sur [${r1} ; ${r2}]. La fonction f est-elle croissante sur [${r1} ; ${r2}] ?`, 'oui', null); },
    R => { const x = R2(R, 2, 6); return it(`Vrai ou faux : si f′ passe du signe + au signe − en x = ${x}, alors f admet un maximum local en ${x}.`, 'vrai', null); },
    R => { const x = R2(R, 2, 6); return it(`Vrai ou faux : si f′ passe du signe + au signe − en x = ${x}, alors f admet un minimum local en ${x}.`, 'faux : c’est un maximum', null); }
  ]);
  def('c3', 4, 'Nombre de solutions de f(x) = c', 'On lit le tableau de variations : on compte combien de fois la courbe croise la droite y = c.', [
    R => { const m = R2(R, 1, 3) * -10, Mx = R2(R, 2, 5) * 10, c = Mx + 20; return num(`f est croissante, puis décroissante, puis croissante, avec un maximum local ${Mx} et un minimum local ${sg(m)}. Combien de solutions pour f(x) = ${c} ?`, 1, 0); },
    R => { const m = R2(R, 1, 3) * -10, Mx = R2(R, 2, 5) * 10, c = Math.round((m + Mx) / 2); return num(`f est croissante, puis décroissante, puis croissante, avec un maximum local ${Mx} et un minimum local ${sg(m)}. Combien de solutions pour f(x) = ${sg(c)} ?`, 3, 0); },
    R => { const m = R2(R, 1, 3) * -10, Mx = R2(R, 2, 5) * 10; return num(`f est croissante, puis décroissante, puis croissante, avec un maximum local ${Mx} et un minimum local ${sg(m)}. Combien de solutions pour f(x) = ${Mx} ?`, 2, 0); },
    R => { const m = R2(R, 1, 3) * -10, Mx = R2(R, 2, 5) * 10, c = m - 15; return num(`f est croissante, puis décroissante, puis croissante, avec un maximum local ${Mx} et un minimum local ${sg(m)}. Combien de solutions pour f(x) = ${sg(c)} ?`, 1, 0); }
  ]);

  /* ======================= chapitre 4 · exponentielles et logarithme décimal ======================= */
  def('c4', 1, 'La fonction exponentielle x ↦ qˣ', 'f(x) = qˣ : croissante si q > 1, décroissante si 0 < q < 1. Elle vaut toujours 1 en x = 0.', [
    R => { const q = pick(R, [2, 3, 5]), x = R2(R, 2, 4); return num(`f(x) = ${q}ˣ. Calcule f(${x}).`, pw(q, x), 0); },
    R => { const x = R2(R, 1, 3); return num(`f(x) = 0,5ˣ. Calcule f(${x}).`, pw(0.5, x), 3); },
    R => { const x = R2(R, 1, 3); return num(`f(x) = 10ˣ. Calcule f(${M}${x}).`, pw(10, -x), 3); },
    R => { const q = pick(R, [1.5, 2, 1.1, 0.8, 0.5]); return it(`La fonction f(x) = ${Q(q)}ˣ est-elle croissante ?`, yn(q > 1), null); }
  ]);
  def('c4', 2, 'Les propriétés opératoires', 'qᵃ × qᵇ = qᵃ⁺ᵇ ; qᵃ ÷ qᵇ = qᵃ⁻ᵇ ; (qᵃ)ᵇ = qᵃᵇ.', [
    R => { const q = pick(R, [2, 3, 5]), a = R2(R, 2, 5), b = R2(R, 2, 5); return num(`${q}${sup(a)} × ${q}${sup(b)} = ${q}ⁿ. Quelle est la valeur de n ?`, a + b, 0); },
    R => { const q = pick(R, [2, 3, 5]), a = R2(R, 5, 9), b = R2(R, 2, 4); return num(`${q}${sup(a)} ÷ ${q}${sup(b)} = ${q}ⁿ. Quelle est la valeur de n ?`, a - b, 0); },
    R => { const q = pick(R, [2, 3]), a = R2(R, 2, 4), b = R2(R, 2, 3); return num(`(${q}${sup(a)})${sup(b)} = ${q}ⁿ. Quelle est la valeur de n ?`, a * b, 0); },
    R => { const q = pick(R, [2, 4, 5, 10]), a = R2(R, 1, 3); return num(`Calcule ${q}${sup(-a)}.`, pw(q, -a), 3); }
  ]);
  def('c4', 3, 'Le logarithme décimal', 'log(10ⁿ) = n. Le logarithme décimal d’un nombre est la puissance de 10 qui donne ce nombre.', [
    R => { const n = R2(R, 2, 6); return num(`Calcule log(${pw(10, n)}).`, n, 0); },
    R => { const n = R2(R, 1, 3); return num(`Calcule log(${fr(pw(10, -n))}).`, -n, 0); },
    R => { const a = R2(R, 1, 3), b = R2(R, 1, 3); return num(`Calcule log(10${sup(a)}) + log(10${sup(b)}).`, a + b, 0); },
    R => it('Calcule log(1).', '0', 0)
  ]);
  def('c4', 4, 'Résoudre qˣ = a', 'On cherche la puissance : qˣ = qⁿ donne x = n. Sinon on utilise le logarithme : x = log(a) ÷ log(q).', [
    R => { const n = R2(R, 2, 5); return num(`Résous 10ˣ = ${pw(10, n)}.`, n, 0); },
    R => { const n = R2(R, 3, 6); return num(`Résous 2ˣ = ${pw(2, n)}.`, n, 0); },
    R => { const n = R2(R, 2, 4); return num(`Résous 3ˣ = ${pw(3, n)}.`, n, 0); },
    R => { const n = R2(R, 1, 3); return num(`Résous 2ˣ = ${fr(pw(2, -n))}.`, -n, 0); }
  ]);
  def('c4', 5, 'Équation log(x) = a et inéquations', 'log(x) = a équivaut à x = 10ᵃ. Pour une inéquation avec 10ˣ, on garde le sens car 10ˣ est croissante.', [
    R => { const a = R2(R, 1, 4); return num(`Résous log(x) = ${a}.`, pw(10, a), 0); },
    R => { const a = R2(R, 1, 3); return num(`Résous log(x) = ${M}${a}.`, pw(10, -a), 3); },
    R => { const n = R2(R, 2, 4); return num(`Résous 10ˣ > ${pw(10, n)} : donne le plus petit entier x qui convient.`, n + 1, 0); },
    R => { const a = pick(R, [0.5, 1.5, 2.5]); return num(`Résous log(x) = ${fr(a)}. Donne x arrondi au centième.`, pw(10, a), 2); }
  ]);

  /* ======================= chapitre 5 · statistique à deux variables ======================= */
  def('c5', 1, 'Nuage de points et choix d’un modèle', 'Écart constant → modèle affine. Quotient constant → modèle exponentiel.', [
    R => { const a = pick(R, [3, 4, 5]), b = pick(R, [2, 3]); return it(`y vaut ${b} ; ${b + a} ; ${b + 2 * a} ; ${b + 3 * a} quand x vaut 0 ; 1 ; 2 ; 3. Le modèle affine convient-il ? Oui ou non.`, `oui (on ajoute ${a} à chaque fois)`, null); },
    R => { const a = pick(R, [2, 3]), b = pick(R, [1, 2]); return it(`y vaut ${b} ; ${b * a} ; ${b * a * a} ; ${b * a * a * a} quand x vaut 0 ; 1 ; 2 ; 3. Le modèle exponentiel convient-il ? Oui ou non.`, `oui (on multiplie par ${a} à chaque fois)`, null); },
    R => { const a = pick(R, [2, 3, 4]), b = pick(R, [1, 3, 5]), x = pick(R, [10, 20]); return num(`Droite d’ajustement y = ${a}x + ${b}. Estime y pour x = ${x}.`, a * x + b, 0); },
    R => { const a = pick(R, [0.5, 1.5, 2.5]), b = pick(R, [4, 6]), x = pick(R, [4, 6, 8]); return num(`Droite d’ajustement y = ${fr(a)}x + ${b}. Estime y pour x = ${x}.`, a * x + b, 1); }
  ]);
  def('c5', 2, 'Le coefficient de détermination R²', 'R² est compris entre 0 et 1. Plus il est proche de 1, plus le modèle est pertinent.', [
    R => { const r = pick(R, [0.96, 0.98, 0.99]); return it(`R² = ${fr(r)}. L’ajustement est-il pertinent ? Oui ou non.`, 'oui', null); },
    R => { const r = pick(R, [0.2, 0.35, 0.4]); return it(`R² = ${fr(r)}. L’ajustement est-il pertinent ? Oui ou non.`, 'non (R² est loin de 1)', null); },
    R => { const a = pick(R, [0.72, 0.65, 0.81]), b = pick(R, [0.95, 0.97, 0.99]); return num(`Deux modèles ont pour R² : ${fr(a)} et ${fr(b)}. Quel R² correspond au meilleur modèle ?`, b, 2); },
    R => { const r = pick(R, [1.2, 1.5, 2]); return it(`Peut-on trouver R² = ${fr(r)} ? Oui ou non.`, 'non (R² est toujours compris entre 0 et 1)', null); }
  ]);
  def('c5', 3, 'Le changement de variable z = log(y)', 'Si le nuage (x ; z = log y) est presque aligné, alors y est de la forme a × qˣ.', [
    R => { const n = R2(R, 1, 4); return num(`y = ${pw(10, n)}. Calcule z = log(y).`, n, 0); },
    R => { const n = R2(R, 2, 5); return num(`z = log(y) = ${n}. Calcule y.`, pw(10, n), 0); },
    R => { const z = pick(R, [0.3, 0.5, 1.5, 2.5]); return num(`z = log(y) = ${fr(z)}. Calcule y, arrondi au centième.`, pw(10, z), 2); },
    R => { const a = pick(R, [0.2, 0.5]), b = pick(R, [1, 2]), x = pick(R, [2, 3]); return num(`On a trouvé z = ${fr(a)}x + ${b}. Que vaut z pour x = ${x} ?`, a * x + b, 1); }
  ]);
  def('c5', 4, 'Les changements de variable z = 1/x et z = qˣ', 'On remplace x (ou y) par une autre variable pour que le nuage devienne presque une droite.', [
    R => { const x = pick(R, [2, 4, 5, 8]); return num(`z = 1/x. Calcule z pour x = ${x}.`, 1 / x, 3); },
    R => { const z = pick(R, [0.5, 0.25, 0.2, 0.1]); return num(`z = 1/x vaut ${fr(z)}. Calcule x.`, 1 / z, 0); },
    R => { const x = R2(R, 3, 6); return num(`z = 2ˣ. Calcule z pour x = ${x}.`, pw(2, x), 0); },
    R => { const a = pick(R, [2, 3, 4]), b = pick(R, [1, 2]), x = pick(R, [2, 4]); return num(`z = 1/x et y = ${a}z + ${b}. Calcule y pour x = ${x}.`, a / x + b, 1); }
  ]);
  def('c5', 5, 'Interpoler et extrapoler', 'Interpoler : estimer à l’intérieur des données. Extrapoler : estimer en dehors, c’est moins fiable.', [
    R => { const a = R2(R, 1, 3), b = a + R2(R, 6, 9), x = a + R2(R, 2, 4); return it(`Les données vont de x = ${a} à x = ${b}. Estimer en x = ${x} est-ce une extrapolation ? Oui ou non.`, 'non : c’est une interpolation', null); },
    R => { const a = R2(R, 1, 3), b = a + R2(R, 6, 9), x = b + R2(R, 3, 6); return it(`Les données vont de x = ${a} à x = ${b}. Estimer en x = ${x} est-ce une extrapolation ? Oui ou non.`, 'oui', null); },
    R => { const a = R2(R, 2, 5), b = R2(R, 3, 9), x = R2(R, 4, 12); return num(`Modèle y = ${a}x + ${b}. Estime y pour x = ${x}.`, a * x + b, 0); },
    R => { const q = pick(R, [2, 3]), x = R2(R, 3, 5); return num(`Modèle y = 5 × ${q}ˣ. Estime y pour x = ${x}.`, 5 * pw(q, x), 0); }
  ]);

  /* ======================= chapitre 6 · probabilités ======================= */
  def('c6', 1, 'L’arbre pondéré', 'Sur un arbre pondéré, la somme des probabilités des branches qui partent d’un même nœud vaut 1.', [
    R => { const p = pick(R, [0.3, 0.4, 0.6, 0.7]); return num(`Deux branches partent d’un nœud. L’une porte ${fr(p)}. Quelle est la probabilité de l’autre ?`, 1 - p, 2); },
    R => { const a = pick(R, [0.2, 0.3]), b = pick(R, [0.4, 0.5]); return num(`Trois branches partent d’un nœud : ${fr(a)}, ${fr(b)} et la dernière. Quelle est la probabilité de la dernière ?`, 1 - a - b, 2); },
    R => { const p = pick(R, [0.15, 0.25, 0.35]); return num(`P(A) = ${fr(p)}. Calcule P(Ā).`, 1 - p, 2); },
    R => { const p = pick(R, [0.12, 0.28, 0.45]); return num(`Sur un arbre, une branche issue de A porte ${fr(p)} : c’est P_A(B). Quelle est la probabilité de la branche P_A(B̄) ?`, 1 - p, 2); }
  ]);
  def('c6', 2, 'La probabilité d’un chemin', 'La probabilité d’un chemin est le produit des probabilités de ses branches.', [
    R => { const a = pick(R, [0.2, 0.4, 0.6]), b = pick(R, [0.5, 0.3]); return num(`Un chemin passe par deux branches : ${fr(a)} puis ${fr(b)}. Quelle est sa probabilité ?`, a * b, 2); },
    R => { const a = pick(R, [0.25, 0.5]), b = pick(R, [0.4, 0.8]); return num(`${fr(a)} × ${fr(b)} : quelle est la probabilité de ce chemin ?`, a * b, 2); },
    R => { const a = pick(R, [0.5, 0.2]); return num(`Un chemin à trois branches de probabilité ${fr(a)} chacune. Quelle est sa probabilité ?`, a * a * a, 3); },
    R => { const a = pick(R, [0.1, 0.2, 0.3]), b = pick(R, [0.7, 0.6]); return num(`P(A) = ${fr(a)} et P_A(B) = ${fr(b)}. Calcule P(A ∩ B).`, a * b, 2); }
  ]);
  def('c6', 3, 'La probabilité conditionnelle', 'P_A(B) = P(A ∩ B) ÷ P(A).', [
    R => { const pa = pick(R, [0.4, 0.5, 0.6]), pb = pick(R, [0.25, 0.5]); return num(`P(A) = ${fr(pa)} et P(A ∩ B) = ${fr(rnd(pa * pb, 2))}. Calcule P_A(B).`, rnd(pa * pb, 2) / pa, 2); },
    R => { const pa = pick(R, [0.2, 0.4, 0.8]), pb = pick(R, [0.25, 0.5]); return num(`P(A) = ${fr(pa)} et P(A ∩ B) = ${fr(rnd(pa * pb, 2))}. Calcule P_A(B).`, rnd(pa * pb, 2) / pa, 2); },
    R => { const pa = pick(R, [0.4, 0.5]), q = pick(R, [0.25, 0.6]); return num(`P(A) = ${fr(pa)} et P_A(B) = ${fr(q)}. Calcule P(A ∩ B).`, pa * q, 2); },
    R => { const pb = pick(R, [0.5, 0.4]), x = pick(R, [0.2, 0.1]); return num(`P(B) = ${fr(pb)} et P(A ∩ B) = ${fr(x)}. Calcule P_B(A).`, x / pb, 2); }
  ]);
  def('c6', 4, 'La formule des probabilités totales', 'P(B) = P(A ∩ B) + P(Ā ∩ B) : on additionne les chemins qui mènent à B.', [
    R => { const a = pick(R, [0.12, 0.18, 0.24]), b = pick(R, [0.08, 0.16, 0.2]); return num(`P(A ∩ B) = ${fr(a)} et P(Ā ∩ B) = ${fr(b)}. Calcule P(B).`, a + b, 2); },
    R => { const pa = pick(R, [0.4, 0.5]), q1 = pick(R, [0.5, 0.3]), q2 = pick(R, [0.2, 0.4]); return num(`P(A) = ${fr(pa)}, P_A(B) = ${fr(q1)}, P(Ā) = ${fr(rnd(1 - pa, 2))}, P_Ā(B) = ${fr(q2)}. Calcule P(B).`, pa * q1 + (1 - pa) * q2, 2); },
    R => { const t = pick(R, [0.3, 0.45]), a = pick(R, [0.12, 0.2]); return num(`P(B) = ${fr(t)} et P(A ∩ B) = ${fr(a)}. Calcule P(Ā ∩ B).`, t - a, 2); },
    R => { const pa = 0.6, q1 = pick(R, [0.5, 0.25]), q2 = pick(R, [0.1, 0.5]); return num(`60 % des clients viennent par la boutique (A). P_A(B) = ${fr(q1)} et P_Ā(B) = ${fr(q2)}. Calcule P(B).`, pa * q1 + 0.4 * q2, 2); }
  ]);
  def('c6', 5, 'Évènements indépendants', 'A et B sont indépendants quand P(A ∩ B) = P(A) × P(B).', [
    R => { const a = pick(R, [0.4, 0.5]), b = pick(R, [0.5, 0.2]); return it(`P(A) = ${fr(a)}, P(B) = ${fr(b)}, P(A ∩ B) = ${fr(rnd(a * b, 2))}. A et B sont-ils indépendants ? Oui ou non.`, 'oui', null); },
    R => { const a = pick(R, [0.4, 0.5]), b = pick(R, [0.5, 0.2]), x = rnd(a * b + 0.1, 2); return it(`P(A) = ${fr(a)}, P(B) = ${fr(b)}, P(A ∩ B) = ${fr(x)}. A et B sont-ils indépendants ? Oui ou non.`, `non (${fr(a)} × ${fr(b)} = ${fr(rnd(a * b, 2))})`, null); },
    R => { const a = pick(R, [0.3, 0.5]), b = pick(R, [0.6, 0.4]); return num(`A et B sont indépendants, P(A) = ${fr(a)} et P(B) = ${fr(b)}. Calcule P(A ∩ B).`, a * b, 2); },
    R => { const b = pick(R, [0.3, 0.4, 0.7]); return num(`A et B sont indépendants et P(B) = ${fr(b)}. Que vaut P_A(B) ?`, b, 2); }
  ]);

  /* ======================= chapitre 7 · exponentielle et logarithme népérien ======================= */
  def('c7', 1, 'Le nombre e et la fonction exponentielle', 'e ≈ 2,718. e⁰ = 1 et eˣ est toujours strictement positif.', [
    R => it('Calcule e⁰.', '1', 1),
    R => num('Calcule e¹, arrondi au centième.', Math.E, 2),
    R => { const x = pick(R, [2, 3]); return num(`Calcule e${sup(x)}, arrondi au centième.`, Math.exp(x), 2); },
    R => { const x = pick(R, [1, 2]); return num(`Calcule e${sup(-x)}, arrondi au centième.`, Math.exp(-x), 2); }
  ]);
  def('c7', 2, 'Dérivée de eˣ et croissance continue', 'La dérivée de eˣ est eˣ. La fonction eˣ est donc strictement croissante.', [
    R => it('Quelle est la dérivée de f(x) = eˣ ?', 'f′(x) = eˣ', null),
    R => { const k = R2(R, 2, 5); return it(`Dérive f(x) = ${k}eˣ.`, `f′(x) = ${k}eˣ`, null); },
    R => { const k = R2(R, 2, 9); return it(`Dérive f(x) = eˣ − ${k}x.`, `f′(x) = eˣ − ${k}`, null); },
    R => { const k = R2(R, 2, 5); return num(`f(x) = ${k}eˣ. Calcule f′(0).`, k, 0); }
  ]);
  def('c7', 3, 'Le logarithme népérien', 'ln est la fonction réciproque de eˣ : ln(eˣ) = x et ln(1) = 0.', [
    R => it('Calcule ln(1).', '0', 0),
    R => it('Calcule ln(e).', '1', 1),
    R => { const n = R2(R, 2, 6); return num(`Calcule ln(e${sup(n)}).`, n, 0); },
    R => { const x = pick(R, [2, 3, 5, 10]); return num(`Calcule ln(${x}), arrondi au centième.`, Math.log(x), 2); }
  ]);
  def('c7', 4, 'Résoudre eˣ = a et ln(x) = a', 'eˣ = a (a > 0) donne x = ln(a). ln(x) = a donne x = eᵃ.', [
    R => { const n = R2(R, 2, 5); return num(`Résous eˣ = e${sup(n)}.`, n, 0); },
    R => { const a = pick(R, [2, 5, 10]); return num(`Résous eˣ = ${a}. Donne x arrondi au centième.`, Math.log(a), 2); },
    R => { const a = pick(R, [1, 2, 3]); return num(`Résous ln(x) = ${a}. Donne x arrondi au centième.`, Math.exp(a), 2); },
    R => num('Résous ln(x) = 0.', 1, 0)
  ]);

  /* méthode (rappel court affiché au professeur et dans l’appli) */
  const REG = {
    'c1.1': 'On divise un terme par le précédent : le quotient est la raison. Un pourcentage t % donne le coefficient 1 + t ÷ 100 (ou 1 − t ÷ 100).',
    'c1.2': 'uₙ = u₀ × qⁿ : on calcule d’abord la puissance, puis on multiplie.',
    'c1.3': 'Premier terme positif : q > 1 donne une suite croissante, 0 < q < 1 une suite décroissante.',
    'c1.4': 'S = u₀ × (1 − qⁿ) ÷ (1 − q), où n est le nombre de termes.',
    'c1.5': 'Coefficient multiplicateur : 1 + t ÷ 100. Plusieurs évolutions : on multiplie les coefficients.',
    'c2.1': 'Cₙ = C₀ × (1 + t)ⁿ ; les intérêts sont Cₙ − C₀.',
    'c2.2': 'On calcule (1 + t)ⁿ pour n = 1, 2, 3… jusqu’à dépasser l’objectif.',
    'c2.3': 'Coefficient pour 1/k d’année : c^(1/k) ; coefficient global : produit des coefficients.',
    'c2.4': 'Amortissement = capital ÷ n. Intérêts = capital restant dû × t. Annuité = amortissement + intérêts.',
    'c2.5': 'Total remboursé = annuité × n. Coût du crédit = total remboursé − capital emprunté.',
    'c3.1': 'x³ = x × x × x : le signe est conservé. x³ = a se résout par la racine cubique.',
    'c3.2': '(xⁿ)′ = n xⁿ⁻¹ ; (ax)′ = a ; une constante a pour dérivée 0.',
    'c3.3': 'Signe de f′ → sens de variation. Changement de signe → extremum local.',
    'c3.4': 'On trace la droite y = c et on compte les croisements avec la courbe.',
    'c4.1': 'qˣ est croissante si q > 1, décroissante si q < 1 ; q⁰ = 1.',
    'c4.2': 'On additionne les exposants pour un produit, on les soustrait pour un quotient, on les multiplie pour une puissance de puissance.',
    'c4.3': 'log(10ⁿ) = n ; log(0,01) = log(10⁻²) = −2.',
    'c4.4': 'On écrit a comme une puissance de q : qˣ = qⁿ donc x = n.',
    'c4.5': 'log(x) = a donne x = 10ᵃ. 10ˣ est croissante : le sens de l’inégalité est conservé.',
    'c5.1': 'Différences constantes : modèle affine. Quotients constants : modèle exponentiel.',
    'c5.2': 'Plus R² est proche de 1, plus le modèle est pertinent.',
    'c5.3': 'z = log(y) ; réciproquement y = 10ᶻ.',
    'c5.4': 'On calcule la nouvelle variable à la calculatrice (1 ÷ x ou la puissance).',
    'c5.5': 'À l’intérieur de l’intervalle des données : interpolation ; en dehors : extrapolation.',
    'c6.1': 'Les branches d’un même nœud ont une somme égale à 1.',
    'c6.2': 'On multiplie les probabilités le long du chemin.',
    'c6.3': 'P_A(B) = P(A ∩ B) ÷ P(A) ; P(A ∩ B) = P(A) × P_A(B).',
    'c6.4': 'P(B) = P(A) × P_A(B) + P(Ā) × P_Ā(B).',
    'c6.5': 'Indépendants si P(A ∩ B) = P(A) × P(B), c’est-à-dire P_A(B) = P(B).',
    'c7.1': 'e⁰ = 1 ; e¹ ≈ 2,72 ; eˣ > 0. On utilise la touche eˣ de la calculatrice.',
    'c7.2': '(eˣ)′ = eˣ ; (k eˣ)′ = k eˣ ; (eˣ − kx)′ = eˣ − k.',
    'c7.3': 'ln(1) = 0 ; ln(e) = 1 ; ln(eⁿ) = n.',
    'c7.4': 'eˣ = a donne x = ln(a) ; ln(x) = a donne x = eᵃ.'
  };

  const mech = (cid, k, seed) => {
    const m = MECH[cid + '.' + k]; if (!m) throw new Error('mécanique inconnue : ' + cid + '.' + k);
    const R = MC.rng(seed);
    return { titre: m.titre, consigne: m.consigne, items: m.mk.map((g, i) => { const o = g(R); o.k = L[i]; return o; }) };
  };
  MCVT.MECH = MECH; MCVT.mech = mech; MCVT.MECH_REGLE = REG;
})(typeof module !== 'undefined' ? module.exports : window);
