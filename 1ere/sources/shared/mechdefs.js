/* Maths et MCV · 1re — « Je m’entraîne à la mécanique » : quatre petits calculs sans contexte pour chaque notion.
   Les définitions sont chargées par mech.js. Toutes les réponses sont calculées ; une réponse arrondie n’existe que si l’énoncé le demande. */
'use strict';
module.exports = ({ def, num, it, R2, pick, int, shuffle, fr, rnd, yn, sg, sf, eur, M, gcd }) => {
  /* réponse signée en pourcentage : « + 8 % » ou « − 15 % » ; la valeur attendue est le nombre (positif ou négatif) */
  const sp = (t, v, d = 1) => { const r = rnd(v, d); if (Math.abs(v - r) > 1e-9) throw new Error('taux non exact : ' + t); return it(t, (r > 0 ? '+' : r < 0 ? M : '') + fr(Math.abs(r)) + ' %', r, { tol: 1e-9 }); };
  const pr = v => { const r = rnd(v, 2); return Number.isInteger(r) ? fr(r, 0) : fr(r, 2); };
  const TXT = s => (s > 0 ? 'une hausse' : 'une baisse');

  /* ======================= c1 · Calculs commerciaux et financiers ======================= */
  def('c1', 1, 'Coût total, recette et résultat', 'Coût total = charges fixes + coût par article × nombre. Recette = prix × nombre. Résultat = recette − coût total ; un résultat négatif est une perte.', [
    R => { const [cf, cv, q] = pick(R, [[600, 4, 100], [500, 3, 200], [300, 5, 60], [450, 6, 80], [200, 2, 150]]); return num(`Charges fixes : ${fr(cf, 0)} €. Coût d’un article : ${cv} €. Calcule le coût total de ${q} articles.`, cf + cv * q, 2, '€'); },
    R => { const [p, q] = pick(R, [[12, 100], [14, 150], [8, 250], [15, 60], [9, 120]]); return num(`Un article est vendu ${p} €. Calcule la recette de ${q} articles vendus.`, p * q, 2, '€'); },
    R => { const [rec, ct] = pick(R, [[1200, 1000], [2100, 1200], [3000, 1600], [900, 700], [1500, 1100]]); return num(`Recette : ${fr(rec, 0)} €. Coût total : ${fr(ct, 0)} €. Calcule le résultat.`, rec - ct, 2, '€'); },
    R => { const [rec, ct] = pick(R, [[600, 800], [450, 500], [900, 1100], [640, 800], [1000, 1250]]); return num(`Recette : ${fr(rec, 0)} €. Coût total : ${fr(ct, 0)} €. Calcule le résultat (négatif si c’est une perte).`, rec - ct, 2, '€'); }
  ]);
  def('c1', 2, 'Coût moyen et coût marginal', 'Coût moyen = coût total ÷ nombre d’articles. Coût marginal = C(q + 1) − C(q) : le coût de l’article en plus.', [
    R => { const [ct, q] = pick(R, [[1000, 100], [1200, 150], [800, 50], [900, 60], [2000, 250]]); return num(`Le coût total de ${q} articles est de ${fr(ct, 0)} €. Calcule le coût moyen d’un article.`, ct / q, 2, '€'); },
    R => { const [ct, q] = pick(R, [[1560, 240], [2200, 400], [1000, 80], [1320, 180]]); return num(`Le coût total de ${q} articles est de ${fr(ct, 0)} €. Calcule le coût moyen d’un article, arrondi au centime.`, ct / q, 2, '€'); },
    R => { const [a, b] = pick(R, [[1000, 1004], [800, 805], [1200, 1206], [500, 503], [2200, 2204]]); return num(`C(100) = ${fr(a, 0)} € et C(101) = ${fr(b, 0)} €. Calcule le coût marginal.`, b - a, 2, '€'); },
    R => { const [cf, cv, q] = pick(R, [[600, 4, 100], [500, 3, 50], [300, 5, 60], [450, 6, 80]]); return num(`C(q) = ${cf} + ${cv}q. Calcule le coût marginal entre ${q} et ${q + 1} articles.`, cv, 2, '€'); }
  ]);
  def('c1', 3, 'Les intérêts simples', 'Intérêts : I = C × t × n, avec t en écriture décimale (3 % = 0,03) et n en années. Valeur acquise = capital + intérêts.', [
    R => { const t = pick(R, [3, 5, 12, 2.4, 4.5, 8]); return num(`Écris ${fr(t)} % sous forme décimale.`, t / 100, 4); },
    R => { const m = pick(R, [3, 6, 9, 18, 24, 30]); return num(`Convertis ${m} mois en années.`, m / 12, 2); },
    R => { const [C, t, n] = pick(R, [[1500, 2, 1], [2000, 3, 2], [800, 5, 1], [1000, 4, 3], [2500, 2, 2]]); return num(`${fr(C, 0)} € placés à ${t} % par an pendant ${n} an${n > 1 ? 's' : ''}. Calcule les intérêts simples.`, C * t / 100 * n, 2, '€'); },
    R => { const [C, t] = pick(R, [[1000, 2], [500, 4], [2000, 3], [800, 5], [1500, 2]]); return num(`${fr(C, 0)} € placés 1 an à ${t} % (intérêts simples). Calcule la valeur acquise.`, C * (1 + t / 100), 2, '€'); }
  ]);
  def('c1', 4, 'Les taux : an, mois, quinzaine, jour', 'Taux mensuel = taux annuel ÷ 12 ; par quinzaine = ÷ 24 ; par jour = ÷ 360 (année commerciale). On multiplie ensuite par le nombre de périodes.', [
    R => { const t = pick(R, [2.4, 3.6, 6, 1.2, 4.8, 7.2]); return num(`Le taux annuel est de ${fr(t)} %. Calcule le taux mensuel, en %.`, t / 12, 3); },
    R => { const t = pick(R, [2.4, 3.6, 4.8, 6, 7.2, 1.2]); return num(`Le taux annuel est de ${fr(t)} %. Calcule le taux par quinzaine, en %.`, t / 24, 3); },
    R => { const t = pick(R, [3.6, 7.2, 1.8, 5.4, 10.8]); return num(`Le taux annuel est de ${fr(t)} %. Calcule le taux journalier (année de 360 jours), en %.`, t / 360, 3); },
    R => { const [C, t, j] = pick(R, [[2000, 3, 45], [1800, 4, 90], [3600, 2, 30], [1440, 5, 60], [2400, 6, 15]]); return num(`${fr(C, 0)} € placés à ${t} % par an pendant ${j} jours (année de 360 jours). Calcule les intérêts, arrondis au centime.`, C * t / 100 * j / 360, 2, '€'); }
  ]);

  /* ======================= c2 · Résolution graphique d’équations et d’inéquations ======================= */
  def('c2', 1, 'Image et antécédent', 'L’image de a est f(a) : on remplace x par a. Un antécédent de b est un nombre x tel que f(x) = b : on résout l’équation.', [
    R => { const [a, b, x] = pick(R, [[3, 2, 4], [2, 5, 7], [4, -1, 3], [5, 10, 6], [-2, 20, 4]]); return num(`f(x) = ${a}x ${b < 0 ? M + ' ' + (-b) : '+ ' + b}. Calcule l’image de ${x}.`, a * x + b, 2); },
    R => { const [a, b, x] = pick(R, [[15, 60, 4], [25, 0, 8], [12, 30, 5], [20, 40, 3], [8, 100, 10]]); return num(`Le coût est C(j) = ${b ? b + ' + ' : ''}${a}j euros. Calcule le coût pour ${x} jours.`, a * x + b, 2, '€'); },
    R => { const [a, b, x] = pick(R, [[3, 2, 6], [2, 5, 7], [4, 1, 5], [5, 10, 4], [6, 3, 8]]); return num(`f(x) = ${a}x + ${b}. Trouve l’antécédent de ${a * x + b}.`, x, 2); },
    R => { const [a, b, x] = pick(R, [[15, 60, 9], [12, 30, 10], [20, 40, 6], [8, 100, 25]]); return num(`Le coût est ${b} + ${a}j euros. Pour combien de jours paie-t-on ${a * x + b} € ?`, x, 2); }
  ]);
  def('c2', 2, 'Résoudre f(x) = g(x)', 'La solution de f(x) = g(x) est l’abscisse du point d’intersection des deux courbes. Par le calcul : on regroupe les x d’un côté, les nombres de l’autre.', [
    R => { const [a, c, d, x] = pick(R, [[25, 15, 60, 6], [4, 2, 10, 5], [30, 20, 90, 9], [7, 3, 20, 5], [12, 8, 40, 10]]); return num(`Résous ${a}x = ${d} + ${c}x.`, x, 2); },
    R => { const [x, y] = pick(R, [[6, 150], [4, 80], [9, 270], [3, 45], [12, 96]]); return num(`Deux droites se coupent au point (${x} ; ${y}). Quelle est la solution de f(x) = g(x) ?`, x, 2); },
    R => { const [x, y] = pick(R, [[6, 150], [4, 80], [9, 270], [3, 45], [12, 96]]); return num(`Deux droites se coupent au point (${x} ; ${y}). Quelle est la valeur commune de f(x) et g(x) ?`, y, 2); },
    R => { const [a, b, c, x] = pick(R, [[5, 3, 2, 3], [6, 4, 2, 4], [9, 5, 4, 5], [8, 10, 3, 5]]), d = (a - c) * x + b; return num(`Résous ${a}x + ${b} = ${c}x + ${d}.`, x, 2); }
  ]);
  def('c2', 3, 'Résoudre f(x) ≥ g(x)', 'f(x) ≥ g(x) quand la courbe de f est au-dessus de celle de g. Le point d’intersection partage le graphique en deux zones ; on contrôle avec une valeur.', [
    R => { const [a, b, c, j] = pick(R, [[25, 60, 15, 8], [30, 90, 20, 12], [20, 40, 10, 6], [12, 30, 7, 9]]); return num(`Offre A : ${a}j euros. Offre B : ${b} + ${c}j euros. Calcule la différence A − B pour ${j} jours.`, a * j - (b + c * j), 2, '€'); },
    R => { const [a, b, c, j] = pick(R, [[25, 60, 15, 3], [30, 90, 20, 5], [20, 40, 10, 2], [12, 30, 7, 4]]); return num(`Offre A : ${a}j euros. Offre B : ${b} + ${c}j euros. Calcule la différence A − B pour ${j} jours (négative si A est moins chère).`, a * j - (b + c * j), 2, '€'); },
    R => { const [a, x] = pick(R, [[3, 4], [2, 8], [5, 6], [4, 5], [6, 7]]); return num(`Résous ${a}x ≥ ${a * x}. Donne la plus petite valeur de x qui convient.`, x, 2); },
    R => { const [x0, y0] = pick(R, [[6, 150], [9, 270], [4, 80], [5, 60]]); return num(`Deux droites se coupent en (${x0} ; ${y0}). À droite de ce point, f est au-dessus de g. Donne la plus petite valeur de x telle que f(x) ≥ g(x).`, x0, 2); }
  ]);
  def('c2', 4, 'Le seuil de rentabilité', 'Le seuil de rentabilité est la quantité q telle que R(q) = C(q). Avant le seuil : perte ; après : bénéfice.', [
    R => { const [p, cf, cv] = pick(R, [[12, 600, 4], [10, 300, 4], [16, 800, 6], [35, 900, 15], [13, 1200, 5]]); return num(`R(q) = ${p}q et C(q) = ${fr(cf, 0)} + ${cv}q. Calcule le seuil de rentabilité.`, cf / (p - cv), 2); },
    R => { const [p, cf, cv] = pick(R, [[12, 600, 4], [10, 300, 4], [16, 800, 6], [13, 1200, 5]]); return num(`R(q) = ${p}q et C(q) = ${fr(cf, 0)} + ${cv}q. Calcule la recette au seuil de rentabilité.`, p * cf / (p - cv), 2, '€'); },
    R => { const [p, cf, cv, q] = pick(R, [[12, 600, 4, 100], [10, 300, 4, 80], [16, 800, 6, 120], [13, 1200, 5, 200]]); return num(`R(q) = ${p}q et C(q) = ${fr(cf, 0)} + ${cv}q. Calcule le résultat pour q = ${q}.`, p * q - cf - cv * q, 2, '€'); },
    R => { const [p, cf, cv, q] = pick(R, [[12, 600, 4, 50], [10, 300, 4, 30], [16, 800, 6, 50], [13, 1200, 5, 120]]); return num(`R(q) = ${p}q et C(q) = ${fr(cf, 0)} + ${cv}q. Calcule le résultat pour q = ${q} (négatif si c’est une perte).`, p * q - cf - cv * q, 2, '€'); }
  ]);

  /* ======================= c3 · Fonctions polynômes de degré 2 ======================= */
  /* écriture d’un trinôme : tx(1, −3, 2) → « x² − 3x + 2 » */
  const tx3 = (a, b, c) => { let o = ''; [[a, 'x²'], [b, 'x'], [c, '']].forEach(([v, p]) => { if (!v) return; const av = Math.abs(v), m = av === 1 && p ? '' : fr(av); o += o ? (v < 0 ? ' − ' : ' + ') + m + p : (v < 0 ? M : '') + m + p; }); return o || '0'; };
  const f3 = (a, b, c, k) => a * k * k + b * k + c;
  def('c3', 1, 'La parabole : ax² + bx + c', 'Pour calculer f(k), on remplace x par k : d’abord le carré, puis les produits, puis les sommes. Le carré d’un nombre négatif est positif.', [
    R => { const [a, b, c, k] = pick(R, [[1, -3, 2, 4], [1, 4, -5, 3], [1, -6, 8, 5], [2, -1, 3, 2], [1, 2, -7, 3]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule f(${k}).`, f3(a, b, c, k), 0); },
    R => { const [a, b, c, k] = pick(R, [[-1, 5, -1, 2], [-1, 10, -16, 3], [-2, 8, 1, 3], [-1, 6, 4, 1], [-3, 12, -5, 2]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule f(${k}).`, f3(a, b, c, k), 0); },
    R => { const [a, b, c, k] = pick(R, [[2, -1, 3, -1], [1, 3, -2, -2], [1, -4, 1, -3], [3, 2, -4, -1], [-1, 2, 5, -2]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule f(${fr(k).replace('-', M)}).`, f3(a, b, c, k), 0); },
    R => { const [a, b, c] = pick(R, [[3, -2, -7], [-2, 5, 9], [1, 6, -12], [-1, -4, 15], [4, 1, -3]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule f(0).`, c, 0); }
  ]);
  def('c3', 2, 'Le discriminant et les racines', 'Δ = b² − 4ac. Si Δ > 0 : deux racines, (− b − √Δ) ÷ (2a) et (− b + √Δ) ÷ (2a). Si Δ = 0 : une racine, − b ÷ (2a). Si Δ < 0 : aucune racine.', [
    R => { const [a, b, c] = pick(R, [[1, -6, 5], [1, -8, 12], [1, 2, -8], [-1, 10, -16], [2, -6, 4], [1, -5, 6]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule le discriminant Δ.`, b * b - 4 * a * c, 0); },
    R => { const [a, b, c] = pick(R, [[1, 2, 5], [1, -4, 7], [-1, 2, -3], [2, 1, 1], [1, 0, 4]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule le discriminant Δ.`, b * b - 4 * a * c, 0); },
    R => { const [a, b, c] = pick(R, [[1, -6, 9], [1, 4, 4], [1, 2, 5], [1, -6, 5], [-1, 2, -3], [1, -1, -6]]); const D = b * b - 4 * a * c; return num(`f(x) = ${tx3(a, b, c)}. Combien de racines a f ? (écris 0, 1 ou 2)`, D > 0 ? 2 : D === 0 ? 1 : 0, 0); },
    R => { const [a, b, c, r] = pick(R, [[1, -2, -8, 4], [1, -6, 5, 5], [1, 2, -15, 3], [1, -7, 10, 5], [-1, 6, 16, 8]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule la plus grande racine de f.`, r, 0); }
  ]);
  def('c3', 3, 'Forme factorisée et signe', 'f(x) = a(x − x₁)(x − x₂) : les racines sont x₁ et x₂. La fonction a le signe de a à l’extérieur des racines, le signe contraire entre les racines.', [
    R => { const [a, p, q] = pick(R, [[3, 2, 7], [2, 1, 6], [-1, 3, 8], [5, 4, 9], [-2, 1, 5]]); return num(`f(x) = ${a === 1 ? '' : a === -1 ? M : fr(a).replace('-', M)}(x − ${p})(x − ${q}). Donne la plus petite racine de f.`, p, 0); },
    R => { const [p, q] = pick(R, [[4, 1], [2, 5], [3, 2], [6, 1], [5, 3]]); return num(`f(x) = (x + ${p})(x − ${q}). Donne la plus petite racine de f.`, -p, 0); },
    R => { const [a, p, q, k] = pick(R, [[-2, 1, 5, 3], [-1, 2, 8, 5], [-3, 0, 4, 2], [-1, 1, 7, 4]]); return num(`f(x) = ${a === -1 ? M : fr(a).replace('-', M)}(x − ${p})(x − ${q}). Calcule f(${k}).`.replace('(x − 0)', 'x'), a * (k - p) * (k - q), 0); },
    R => { const [a, p, q, k] = pick(R, [[2, 1, 6, 2], [1, 3, 7, 5], [3, 0, 4, 1], [2, 2, 8, 4]]); return num(`f(x) = ${a === 1 ? '' : a}(x − ${p})(x − ${q}). Calcule f(${k}).`.replace('(x − 0)', 'x'), a * (k - p) * (k - q), 0); }
  ]);
  def('c3', 4, 'Le sommet et l’extremum', 'Abscisse du sommet : xS = − b ÷ (2a). Extremum : yS = f(xS). Si a < 0, c’est un maximum ; si a > 0, c’est un minimum.', [
    R => { const [a, b, c] = pick(R, [[1, -8, 3], [1, -6, 1], [1, 4, -2], [2, -12, 5], [1, -10, 7]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule l’abscisse du sommet.`, -b / (2 * a), 0); },
    R => { const [a, b, c] = pick(R, [[-2, 12, -5], [-1, 8, 3], [-1, -4, 2], [-3, 6, 1], [-1, 10, -16]]); return num(`f(x) = ${tx3(a, b, c)}. Calcule l’abscisse du sommet.`, -b / (2 * a), 0); },
    R => { const [a, b, c] = pick(R, [[1, -6, 10], [1, -4, 1], [-1, 10, -16], [2, -8, 3], [-1, 6, -5]]); const x = -b / (2 * a); return num(`f(x) = ${tx3(a, b, c)}. Calcule l’extremum de f (l’ordonnée du sommet).`, f3(a, b, c, x), 0); },
    R => { const [p, q] = pick(R, [[2, 10], [1, 7], [-2, 6], [3, 11], [-4, 2]]); return num(`Les racines d’une fonction polynôme de degré 2 sont ${fr(p).replace('-', M)} et ${q}. Donne l’abscisse du sommet.`, (p + q) / 2, 0); }
  ]);

  /* ======================= c4 · Fonction dérivée et étude des variations ======================= */
  def('c4', 1, 'Nombre dérivé et tangente', 'Taux de variation entre a et b : (f(b) − f(a)) ÷ (b − a). Le nombre dérivé f′(a) est la pente de la tangente au point d’abscisse a.', [
    R => { const [a, fa, b, fb] = pick(R, [[2, 5, 4, 11], [1, 3, 3, 11], [0, 4, 2, 0], [1, 7, 5, 3], [3, 2, 5, 12]]); return num(`f(${a}) = ${fa} et f(${b}) = ${fb}. Calcule le taux de variation de f entre ${a} et ${b}.`, (fb - fa) / (b - a), 2); },
    R => { const [x1, y1, y2] = pick(R, [[1, 3, 7], [2, 5, 3], [0, 4, 6], [3, 8, 5], [1, -2, 1]]); return num(`La tangente en A passe par A (${x1} ; ${fr(y1)}) et par B (${x1 + 1} ; ${fr(y2)}). Calcule le nombre dérivé en ${x1}.`, y2 - y1, 2); },
    R => { const [m, p, a] = pick(R, [[5, -2, 1], [-3, 7, 2], [2, 1, 4], [-1, 6, 3], [4, -5, 2]]); return num(`La tangente à la courbe de f au point d’abscisse ${a} a pour équation y = ${m < 0 ? M + ' ' + Math.abs(m) : m}x ${p < 0 ? M + ' ' + Math.abs(p) : '+ ' + p}. Donne f′(${a}).`, m, 2); },
    R => { const [a, h] = pick(R, [[3, .1], [2, .1], [4, .1], [5, .1], [1, .1]]); return num(`f(x) = x². Calcule le taux de variation de f entre ${a} et ${fr(a + h)}.`, rnd(((a + h) * (a + h) - a * a) / h, 6), 2); }
  ]);
  def('c4', 2, 'La fonction dérivée', 'On dérive terme à terme : (k)′ = 0 ; (ax + b)′ = a ; (ax²)′ = 2ax ; (x³)′ = 3x². Puis on remplace x par la valeur demandée.', [
    R => { const [a, b, x] = pick(R, [[5, -3, 2], [-4, 7, 3], [2, 9, 10], [-1, 4, 6], [3, -8, 5]]); return num(`f(x) = ${a < 0 ? M + ' ' + Math.abs(a) : a}x ${b < 0 ? M + ' ' + Math.abs(b) : '+ ' + b}. Calcule f′(${x}).`, a, 2); },
    R => { const k = pick(R, [3, 4, 5, 7, -2, -3]); return num(`f(x) = x². Calcule f′(${k < 0 ? '(' + M + ' ' + Math.abs(k) + ')' : k}).`, 2 * k, 2); },
    R => { const [a, b, c, x] = pick(R, [[3, -4, 1, 2], [2, 5, -3, 1], [4, -10, 7, 3], [1, -6, 2, 5], [5, 2, 0, 1]]); return num(`f(x) = ${a}x² ${b < 0 ? M + ' ' + Math.abs(b) : '+ ' + b}x${c ? (c < 0 ? ' ' + M + ' ' + Math.abs(c) : ' + ' + c) : ''}. Calcule f′(${x}).`, 2 * a * x + b, 2); },
    R => { const [a, b, x] = pick(R, [[-2, 12, 5], [-1, 10, 7], [-3, 18, 4], [-2, 8, 6], [-1, 6, 5]]); return num(`f(x) = ${M} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x² + ${b}x. Calcule f′(${x}).`, 2 * a * x + b, 2); }
  ]);
  def('c4', 3, 'Signe de la dérivée et variations', 'On résout f′(x) = 0 ; si f′ passe de + à −, f a un maximum ; de − à +, un minimum. L’extremum est la valeur de f en ce point.', [
    R => { const [a, b] = pick(R, [[-2, 10], [2, -6], [-4, 12], [3, -12], [-2, 14]]); return num(`f′(x) = ${a < 0 ? M + ' ' + Math.abs(a) : a}x ${b < 0 ? M + ' ' + Math.abs(b) : '+ ' + b}. Pour quelle valeur de x la dérivée s’annule-t-elle ?`, -b / a, 2); },
    R => { const [a, b, x] = pick(R, [[2, -6, 1], [-2, 10, 7], [4, -8, 0], [-3, 9, 5], [2, -10, 3]]); return num(`f′(x) = ${a < 0 ? M + ' ' + Math.abs(a) : a}x ${b < 0 ? M + ' ' + Math.abs(b) : '+ ' + b}. Calcule f′(${x}) (avec son signe).`, a * x + b, 2); },
    R => { const [b, c] = pick(R, [[8, 3], [6, -1], [10, 4], [4, 7], [12, -5]]); return num(`f(x) = x² ${M} ${b}x ${c < 0 ? M + ' ' + Math.abs(c) : '+ ' + c}. Pour quelle valeur de x f atteint-elle son minimum ?`, b / 2, 2); },
    R => { const [b, c] = pick(R, [[6, 1], [8, -6], [4, 3], [10, -9], [2, 5]]); const xs = b / 2; return num(`f(x) = ${M} x² + ${b}x ${c < 0 ? M + ' ' + Math.abs(c) : '+ ' + c}. Sa dérivée s’annule pour x = ${xs}. Calcule le maximum de f.`, -xs * xs + b * xs + c, 2); }
  ]);
  def('c4', 4, 'Dérivée et coût marginal', 'Coût marginal exact : C(q + 1) − C(q). Estimation par la dérivée : C′(q). Les deux nombres sont proches.', [
    R => { const [b, c, q] = pick(R, [[2, 10, 10], [4, 50, 20], [1, 30, 10], [3, 20, 5], [5, 40, 10]]); return num(`C(q) = q² + ${b}q + ${c}. Calcule C(${q}).`, q * q + b * q + c, 2, '€'); },
    R => { const [b, c, q] = pick(R, [[2, 10, 10], [4, 50, 20], [1, 30, 10], [3, 20, 5], [5, 40, 10]]); return num(`C(q) = q² + ${b}q + ${c}. Calcule le coût marginal exact C(${q + 1}) − C(${q}).`, 2 * q + 1 + b, 2, '€'); },
    R => { const [b, q] = pick(R, [[2, 10], [4, 20], [1, 30], [3, 15], [5, 40]]); return num(`C(q) = q² + ${b}q + 25, donc C′(q) = 2q + ${b}. Calcule C′(${q}).`, 2 * q + b, 2, '€'); },
    R => { const [a, b, q] = pick(R, [[.4, 3, 50], [.2, 5, 100], [.5, 2, 40], [.1, 8, 200], [.3, 4, 30]]); return num(`C′(q) = ${fr(a)}q + ${b}. Estime le coût marginal pour q = ${q}.`, rnd(a * q + b, 6), 2, '€'); }
  ]);

  /* ======================= c5 · Suites numériques (1re) ======================= */
  const U5 = (l, k) => `${l}<sub>${k}</sub>`;                                   // terme indicé en HTML
  def('c5', 1, 'Termes et sens de variation', 'Avec une formule, on remplace n par le rang. Avec une récurrence, on part du terme précédent. Le signe de u<sub>n+1</sub> − u<sub>n</sub> donne le sens de variation.', [
    R => { const [a, b, k] = pick(R, [[50, 4, 5], [120, 15, 6], [30, 7, 8], [200, 12, 4], [75, 5, 9]]); return num(`${U5('u', 'n')} = ${a} + ${b}n. Calcule ${U5('u', k)}.`, a + b * k, 0); },
    R => { const [a, b] = pick(R, [[12, 7], [40, 9], [5, 6], [100, 25], [18, 11]]); return num(`${U5('u', 0)} = ${a} et ${U5('u', 'n+1')} = ${U5('u', 'n')} + ${b}. Calcule ${U5('u', 2)}.`, a + 2 * b, 0); },
    R => { const [c, k] = pick(R, [[3, 4], [5, 3], [10, 5], [1, 6], [7, 2]]); return num(`${U5('u', 'n')} = n² + ${c}. Calcule ${U5('u', k)}.`, k * k + c, 0); },
    R => { const [a, b] = pick(R, [[100, 6], [80, 4], [250, 15], [60, 3], [45, 2]]); return num(`${U5('u', 'n')} = ${a} − ${b}n. Calcule ${U5('u', 1)} − ${U5('u', 0)} (avec son signe).`, -b, 0); }
  ]);
  def('c5', 2, 'Suites arithmétiques', 'On passe d’un terme au suivant en ajoutant la raison r. Terme général : u<sub>n</sub> = u<sub>0</sub> + n × r. Raison : r = u<sub>n+1</sub> − u<sub>n</sub>.', [
    R => { const [a, b] = pick(R, [[90, 82], [45, 52], [120, 135], [300, 275], [18, 11]]); return num(`Une suite arithmétique commence par ${a} ; ${b}. Quelle est sa raison r ?`, b - a, 0); },
    R => { const [a, r, k] = pick(R, [[30, 4, 10], [12, 5, 8], [200, 15, 6], [7, 3, 20], [50, 6, 12]]); return num(`${U5('u', 0)} = ${a} et r = ${r}. Calcule ${U5('u', k)}.`, a + r * k, 0); },
    R => { const [a, r, k] = pick(R, [[480, 35, 4], [100, 8, 5], [60, 7, 10], [250, 20, 15], [90, 12, 9]]); return num(`${U5('u', 0)} = ${a} et r = ${M}${r}. Calcule ${U5('u', k)}.`, a - r * k, 0); },
    R => { const [a, r, t] = pick(R, [[120, 15, 300], [20, 5, 65], [50, 4, 90], [10, 3, 40], [200, 25, 400]]); return num(`${U5('u', 0)} = ${a} et r = ${r}. Pour quel rang n a-t-on ${U5('u', 'n')} = ${t} ?`, (t - a) / r, 0); }
  ]);
  def('c5', 3, 'Suites géométriques', 'On passe d’un terme au suivant en multipliant par la raison q. Terme général : v<sub>n</sub> = v<sub>0</sub> × q<sup>n</sup>. Hausse de t % : q = 1 + t ÷ 100 ; baisse de t % : q = 1 − t ÷ 100.', [
    R => { const t = pick(R, [4, 5, 8, 10, 12, 25, 50]), s = pick(R, [1, -1]); return num(`Une valeur ${s > 0 ? 'augmente' : 'baisse'} de ${t} % à chaque étape. Quelle est la raison q de la suite géométrique ?`, 1 + s * t / 100, 2); },
    R => { const [a, b] = pick(R, [[200, 600], [50, 100], [800, 400], [40, 60], [1000, 1100]]); return num(`Une suite géométrique commence par ${a} ; ${b}. Quelle est sa raison q ?`, b / a, 2); },
    R => { const [a, q, k] = pick(R, [[200, 3, 2], [5, 2, 4], [1000, 0.5, 3], [10, 3, 3], [64, 0.5, 2]]); return num(`${U5('v', 0)} = ${a} et q = ${fr(q)}. Calcule ${U5('v', k)}.`, a * q ** k, 2); },
    R => { const [a, t, k] = pick(R, [[500, 10, 2], [1000, 5, 2], [2000, 20, 2], [800, 10, 3], [400, 25, 2]]); return num(`${U5('v', 0)} = ${a} et la suite augmente de ${t} % par étape. Calcule ${U5('v', k)}.`, a * (1 + t / 100) ** k, 2); }
  ]);
  def('c5', 4, 'Somme des premiers termes', 'Arithmétique : somme = nombre de termes × (premier + dernier) ÷ 2. Géométrique : somme = premier × (1 − q<sup>N</sup>) ÷ (1 − q), N étant le nombre de termes.', [
    R => { const [k] = pick(R, [[11], [9], [14], [19], [7]]); return num(`Combien y a-t-il de termes de ${U5('u', 0)} à ${U5('u', k)} ?`, k + 1, 0); },
    R => { const [N, a, b] = pick(R, [[10, 5, 50], [12, 120, 285], [8, 10, 45], [20, 1, 20], [6, 15, 40]]); return num(`Une suite arithmétique a ${N} termes ; le premier vaut ${a}, le dernier ${b}. Calcule leur somme.`, N * (a + b) / 2, 1); },
    R => { const [a, q, N] = pick(R, [[3, 2, 4], [100, 2, 6], [1, 3, 4], [5, 2, 5], [2, 3, 3]]); return num(`Suite géométrique : premier terme ${a}, raison q = ${q}. Calcule la somme des ${N} premiers termes.`, a * (1 - q ** N) / (1 - q), 0); },
    R => { const [a, r, N] = pick(R, [[20, 5, 10], [10, 2, 6], [100, 10, 5], [40, 4, 8], [15, 3, 12]]); return num(`${U5('u', 0)} = ${a} et r = ${r}. Calcule la somme des ${N} premiers termes, de ${U5('u', 0)} à ${U5('u', N - 1)}.`, N * (2 * a + (N - 1) * r) / 2, 0); }
  ]);

  /* ======================= c6 · Statistique à deux variables (1re) ======================= */
  def('c6', 1, 'Le point moyen', 'Le point moyen G a pour abscisse la moyenne des x et pour ordonnée la moyenne des y : on additionne les valeurs, puis on divise par leur nombre.', [
    R => { const v = pick(R, [[2, 4, 6, 8], [1, 3, 5, 7], [3, 5, 6, 10], [2, 5, 7, 10], [4, 6, 9, 13]]); return num(`Les valeurs de x sont ${v.join(' ; ')}. Calcule la moyenne des x.`, v.reduce((a, b) => a + b, 0) / 4, 2); },
    R => { const v = pick(R, [[12, 15, 18, 23], [20, 24, 31, 37], [8, 11, 15, 18], [30, 34, 41, 47], [5, 9, 12, 16]]); return num(`Les valeurs de y sont ${v.join(' ; ')}. Calcule la moyenne des y.`, v.reduce((a, b) => a + b, 0) / 4, 2); },
    R => { const [s, n] = pick(R, [[36, 8], [42, 6], [45, 5], [63, 7], [54, 4]]); return num(`La somme des ${n} valeurs de x est ${s}. Calcule l’abscisse du point moyen G.`, s / n, 2); },
    R => { const v = pick(R, [[21, 24, 28, 31, 36], [40, 44, 47, 52, 57], [10, 13, 17, 19, 26], [62, 65, 71, 74, 78]]); return num(`Les valeurs de y sont ${v.join(' ; ')}. Calcule l’ordonnée du point moyen G.`, v.reduce((a, b) => a + b, 0) / 5, 2); }
  ]);
  def('c6', 2, 'La droite d’ajustement', 'La droite d’ajustement y = ax + b est donnée par le tableur (PENTE pour a, ORDONNEE.ORIGINE pour b). Elle passe par le point moyen G : a × (moyenne des x) + b ≈ moyenne des y.', [
    R => { const v = pick(R, [2.4567, 3.2381, 5.2857, 1.8749, 6.0333]); return num(`Le tableur affiche PENTE = ${fr(v)}. Donne a arrondi au centième.`, v, 2); },
    R => { const v = pick(R, [-27.9333, 17.9286, 4.7857, -12.4167, 23.8]); return num(`Le tableur affiche ORDONNEE.ORIGINE = ${fr(v)}. Donne b arrondi au centième.`, v, 2); },
    R => { const [a, b, x] = pick(R, [[3, 5, 4], [2, 7, 6], [5, -4, 3], [1.5, 10, 4], [4, 12, 5]]); return num(`La droite est y = ${fr(a)}x ${b < 0 ? '− ' + fr(-b) : '+ ' + fr(b)}. La moyenne des x vaut ${x}. Calcule a × ${x} + b : c’est presque la moyenne des y.`, a * x + b, 2); },
    R => { const [a, gx, gy] = pick(R, [[3, 5, 20], [2, 4, 15], [4, 6, 30], [5, 3, 22], [1.5, 8, 19]]); return num(`La droite d’ajustement passe par G (${gx} ; ${gy}) et a pour pente a = ${fr(a)}. Calcule b = ${gy} − ${fr(a)} × ${gx}.`, gy - a * gx, 2); }
  ]);
  def('c6', 3, 'Le coefficient de détermination R²', 'R² est compris entre 0 et 1. Plus R² est proche de 1, plus les points sont proches de la droite : l’ajustement affine est pertinent.', [
    R => { const v = pick(R, [.99847, .96512, .87239, .99054, .93368]); return num(`Le tableur affiche R² = ${fr(v)}. Arrondis R² au centième.`, v, 2); },
    R => { const [u, w] = pick(R, [[.72, .95], [.31, .88], [.99, .64], [.45, .97], [.83, .21]]); return num(`Deux ajustements ont R² = ${fr(u)} et R² = ${fr(w)}. Écris le R² du meilleur ajustement.`, Math.max(u, w), 2); },
    R => { const v = pick(R, [.98, .91, .995, .87, .96]); return num(`R² = ${fr(v)}. Calcule 1 − R² : plus ce nombre est petit, meilleur est l’ajustement.`, 1 - v, 3); },
    R => { const [l, v] = pick(R, [[['0,12', '0,57', '0,98'], .98], [['0,35', '0,99', '0,64'], .99], [['0,93', '0,41', '0,08'], .93]]); return num(`Parmi R² = ${l.join(' ; ')}, écris celui qui donne un ajustement pertinent.`, v, 2); }
  ]);
  def('c6', 4, 'Estimer avec la droite', 'Pour estimer y, on remplace x dans y = ax + b. Pour retrouver x à partir de y, on calcule x = (y − b) ÷ a.', [
    R => { const [a, b, x] = pick(R, [[2, 7, 6], [3, 5, 10], [1.5, 4, 8], [4, 12, 9], [2.5, 20, 6]]); return num(`La droite est y = ${fr(a)}x + ${b}. Estime y pour x = ${x}.`, a * x + b, 2); },
    R => { const [a, b, x] = pick(R, [[5.29, 4.79, 9], [3.24, 17.93, 10], [6.4, -27.93, 32], [6.03, 23.8, 15]]); return num(`La droite est y = ${fr(a)}x ${b < 0 ? '− ' + fr(-b) : '+ ' + fr(b)}. Estime y pour x = ${x}.`, a * x + b, 2); },
    R => { const [a, b, y] = pick(R, [[4, 3, 23], [2, 7, 19], [3, 5, 35], [5, 10, 60], [2.5, 4, 29]]); return num(`La droite est y = ${fr(a)}x + ${b}. Calcule x pour y = ${y}.`, (y - b) / a, 2); },
    R => { const [a, b, y] = pick(R, [[3.24, 17.93, 45], [5.29, 4.79, 70], [6.4, -27.93, 120]]); return num(`La droite est y = ${fr(a)}x ${b < 0 ? '− ' + fr(-b) : '+ ' + fr(b)}. Calcule x pour y = ${y}, arrondi au dixième.`, (y - b) / a, 1); }
  ]);

  /* ======================= c7 · Probabilités (1re) ======================= */
  /* pc : une probabilité peut s’écrire en fraction, en décimal ou en pourcentage */
  const pc = o => { o.pc = 1; return o; };
  def('c7', 1, 'Probabilité et contraire', 'Probabilité d’un évènement = nombre d’issues favorables ÷ nombre d’issues possibles. Évènement contraire : P(non A) = 1 − P(A).', [
    R => { const [k, n] = pick(R, [[3, 10], [5, 20], [12, 50], [9, 25], [6, 40], [7, 20]]); return pc(num(`Une urne contient ${n} tickets dont ${k} gagnants. On tire un ticket au hasard. Calcule la probabilité de gagner.`, k / n, 3)); },
    R => { const [k, n, w] = pick(R, [[2, 6, '5 ou 6'], [3, 6, 'un nombre pair'], [1, 6, '4'], [4, 8, 'un nombre impair'], [2, 8, '7 ou 8']]); return pc(num(`On lance un dé équilibré à ${n} faces numérotées de 1 à ${n}. Calcule la probabilité d’obtenir ${w}, arrondie au centième.`, k / n, 2)); },
    R => { const p = pick(R, [.15, .3, .45, .62, .08, .7]); return pc(num(`P(A) = ${fr(p)}. Calcule P(non A).`, rnd(1 - p, 2), 2)); },
    R => { const [g, n] = pick(R, [[15, 50], [8, 40], [30, 120], [12, 60]]); return pc(num(`Sur ${n} tickets, ${g} sont gagnants. Calcule la probabilité de perdre.`, (n - g) / n, 3)); }
  ]);
  def('c7', 2, 'Et, ou, non', 'A ∩ B : « A et B ». A ∪ B : « A ou B » (ou les deux). P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si A et B sont incompatibles, P(A ∪ B) = P(A) + P(B).', [
    R => { const [a, b, ab] = pick(R, [[.5, .4, .2], [.45, .4, .15], [.6, .3, .1], [.35, .5, .25], [.7, .2, .1]]); return pc(num(`P(A) = ${fr(a)}, P(B) = ${fr(b)} et P(A ∩ B) = ${fr(ab)}. Calcule P(A ∪ B).`, rnd(a + b - ab, 2), 2)); },
    R => { const [a, b] = pick(R, [[.25, .1], [.3, .45], [.12, .2], [.05, .35], [.4, .4]]); return pc(num(`A et B sont incompatibles, P(A) = ${fr(a)} et P(B) = ${fr(b)}. Calcule P(A ∪ B).`, rnd(a + b, 2), 2)); },
    R => { const [n, a, b, ab] = pick(R, [[100, 40, 30, 10], [200, 90, 80, 30], [50, 20, 15, 5], [100, 55, 35, 20]]); return pc(num(`Sur ${n} clients, ${a} sont dans A, ${b} dans B et ${ab} dans A et B. Calcule la probabilité qu’un client soit dans A ∪ B.`, (a + b - ab) / n, 2)); },
    R => { const [a, b, ab] = pick(R, [[.5, .4, .2], [.45, .4, .15], [.6, .3, .1], [.35, .5, .25]]); return pc(num(`P(A) = ${fr(a)}, P(B) = ${fr(b)}, P(A ∩ B) = ${fr(ab)}. Calcule la probabilité de n’être ni dans A ni dans B.`, rnd(1 - (a + b - ab), 2), 2)); }
  ]);
  def('c7', 3, 'Tableau croisé et « sachant »', 'Parmi tous : case ÷ total général. Sachant A (parmi les A) : P<sub>A</sub>(B) = n(A ∩ B) ÷ n(A).', [
    R => { const [k, n] = pick(R, [[68, 200], [30, 250], [45, 150], [18, 120]]); return pc(num(`Dans un tableau croisé de ${n} clients, une case vaut ${k}. Calcule la probabilité correspondante, pour un client choisi parmi tous.`, k / n, 2)); },
    R => { const [k, n] = pick(R, [[68, 80], [30, 150], [9, 36], [24, 60], [45, 75]]); return pc(num(`Parmi ${n} clients en ligne, ${k} sont satisfaits. Calcule la probabilité qu’un client soit satisfait sachant qu’il achète en ligne.`, k / n, 2)); },
    R => { const [a, b] = pick(R, [[35, 45], [52, 28], [60, 40], [18, 32]]); return num(`Une ligne d’un tableau croisé contient ${a} et ${b}. Calcule le total de la ligne.`, a + b, 0); },
    R => { const [k, nA] = pick(R, [[30, 90], [10, 40], [12, 48], [21, 70]]); return pc(num(`n(A ∩ B) = ${k} et n(A) = ${nA}. Calcule P<sub>A</sub>(B), arrondie au centième.`, k / nA, 2)); }
  ]);
  def('c7', 4, 'L’arbre pondéré', 'Les branches qui partent d’un même point font 1. Probabilité d’un chemin = produit des probabilités des branches. P(A) = somme des chemins qui mènent à A.', [
    R => { const p = pick(R, [.6, .35, .72, .15, .8]); return pc(num(`Une branche porte ${fr(p)}. Il n’y a qu’une autre branche au même point. Quelle probabilité porte-t-elle ?`, rnd(1 - p, 2), 2)); },
    R => { const [a, b] = pick(R, [[.6, .3], [.7, .2], [.4, .5], [.8, .15], [.25, .4]]); return pc(num(`Un chemin passe par deux branches : ${fr(a)} puis ${fr(b)}. Calcule la probabilité de ce chemin.`, rnd(a * b, 4), 4)); },
    R => { const [a, b] = pick(R, [[.18, .2], [.14, .03], [.21, .12], [.3, .05], [.08, .27]]); return pc(num(`Deux chemins mènent à A : ${fr(a)} et ${fr(b)}. Calcule P(A).`, rnd(a + b, 2), 2)); },
    R => { const [p, a, b] = pick(R, [[.6, .3, .5], [.7, .2, .1], [.4, .5, .25], [.5, .4, .2]]); return pc(num(`P(S) = ${fr(p)}, P<sub>S</sub>(A) = ${fr(a)} ; P(non S) = ${fr(rnd(1 - p, 2))}, P<sub>non S</sub>(A) = ${fr(b)}. Calcule P(A).`, rnd(p * a + (1 - p) * b, 4), 4)); }
  ]);

  /* ======================= c8 · Géométrie dans l’espace ======================= */
  def('c8', 1, 'Représenter un solide en perspective', 'En perspective cavalière, la face avant est en vraie grandeur ; les fuyantes sont parallèles, à 45°, et leur longueur est multipliée par 0,5. Les arêtes cachées sont en pointillés.', [
    R => { const d = pick(R, [12, 16, 24, 30, 18, 40]); return num(`Coefficient 0,5 : une profondeur réelle de ${d} cm est dessinée de combien de cm ?`, d / 2, 1); },
    R => { const f = pick(R, [4, 6, 7.5, 9, 10, 12]); return num(`Coefficient 0,5 : une fuyante est dessinée de ${fr(f)} cm. Quelle est la profondeur réelle, en cm ?`, 2 * f, 1); },
    R => { const [t, a] = pick(R, [['Combien d’arêtes a un pavé droit ?', 12], ['Combien de sommets a un cube ?', 8], ['Combien de faces a un pavé droit ?', 6]]); return num(t, a, 0); },
    R => { const [t, a] = pick(R, [['Combien de faces a une pyramide à base carrée ?', 5], ['Combien d’arêtes a une pyramide à base carrée ?', 8], ['Combien de sommets a une pyramide à base carrée ?', 5]]); return num(t, a, 0); }
  ]);
  def('c8', 2, 'Les sections planes', 'Cylindre coupé parallèlement à la base : disque de même rayon. Pavé coupé parallèlement à une face : rectangle identique à cette face. Cône ou pyramide coupés parallèlement à la base : réduction de la base.', [
    R => { const r = pick(R, [4, 5, 7, 9, 12]); return num(`Un cylindre de rayon ${r} cm est coupé parallèlement à sa base. Quel est le rayon de la section, en cm ?`, r, 1); },
    R => { const [L, l, h] = pick(R, [[30, 20, 15], [12, 8, 5], [40, 25, 10], [20, 15, 6]]); return num(`Un pavé de ${L} cm × ${l} cm × ${h} cm est coupé parallèlement à la face de ${L} cm × ${l} cm. Quelle est l’aire de la section, en cm² ?`, L * l, 0); },
    R => { const r = pick(R, [4, 6, 8, 10, 5]); return num(`Un cône de rayon ${r} cm est coupé à mi-hauteur, parallèlement à sa base. Quel est le rayon de la section, en cm ?`, r / 2, 1); },
    R => { const c = pick(R, [6, 9, 12, 15]); return num(`Une pyramide à base carrée de ${c} cm de côté est coupée parallèlement à sa base, au tiers de sa hauteur en partant du sommet. Quel est le côté de la section, en cm ?`, c / 3, 1); }
  ]);
  def('c8', 3, 'Volumes : prismes, cylindres, pyramides, cônes', 'Prisme et cylindre : V = B × h. Pyramide et cône : V = B × h ÷ 3. Aire d’un disque : B = π × r². 1 L = 1 000 cm³.', [
    R => { const [L, l, h] = pick(R, [[10, 5, 4], [8, 6, 5], [12, 10, 3], [20, 15, 10], [7, 4, 5]]); return num(`Calcule le volume d’un pavé droit de ${L} cm × ${l} cm × ${h} cm, en cm³.`, L * l * h, 0); },
    R => { const [c, h] = pick(R, [[6, 9], [3, 10], [6, 5], [9, 4], [12, 5]]); return num(`Calcule le volume d’une pyramide à base carrée de ${c} cm de côté et de ${h} cm de hauteur, en cm³.`, c * c * h / 3, 0); },
    R => { const [r, h] = pick(R, [[3, 10], [4, 5], [2, 12], [5, 8], [6, 4]]); return num(`Calcule le volume d’un cylindre de rayon ${r} cm et de hauteur ${h} cm, en cm³, arrondi au dixième.`, Math.PI * r * r * h, 1); },
    R => { const v = pick(R, [2500, 750, 1200, 4000, 350]); return num(`Convertis ${fr(v)} cm³ en litres.`, v / 1000, 2); }
  ]);
  def('c8', 4, 'Le volume de la boule', 'V = 4/3 × π × r³. Le rayon est la moitié du diamètre.', [
    R => { const d = pick(R, [8, 10, 14, 20, 7]); return num(`Une boule a un diamètre de ${d} cm. Quel est son rayon, en cm ?`, d / 2, 1); },
    R => { const r = pick(R, [2, 3, 4, 5, 10]); return num(`Calcule ${r}³.`, r ** 3, 0); },
    R => { const [r, k] = pick(R, [[3, 36], [6, 288], [9, 972], [3 / 2, 4.5]]); return num(`Le volume d’une boule de rayon ${fr(r)} cm s’écrit k × π cm³. Quel est le nombre k ?`, k, 1); },
    R => { const r = pick(R, [2, 4, 5, 10, 1]); return num(`Calcule le volume d’une boule de rayon ${r} cm, en cm³, arrondi au dixième.`, 4 / 3 * Math.PI * r ** 3, 1); }
  ]);

};
