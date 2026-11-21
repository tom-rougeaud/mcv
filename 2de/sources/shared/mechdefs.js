/* Maths et MCV · 2de — « Je m’entraîne à la mécanique » : quatre petits calculs sans contexte pour chaque notion.
   Les définitions sont chargées par mech.js. Toutes les réponses sont calculées ; une réponse arrondie n’existe que si l’énoncé le demande. */
'use strict';
module.exports = ({ def, num, it, R2, pick, int, shuffle, fr, rnd, yn, sg, sf, eur, M, gcd }) => {
  /* réponse signée en pourcentage : « + 8 % » ou « − 15 % » ; la valeur attendue est le nombre (positif ou négatif) */
  const sp = (t, v, d = 1) => { const r = rnd(v, d); if (Math.abs(v - r) > 1e-9) throw new Error('taux non exact : ' + t); return it(t, (r > 0 ? '+' : r < 0 ? M : '') + fr(Math.abs(r)) + ' %', r, { tol: 1e-9 }); };
  const pr = v => { const r = rnd(v, 2); return Number.isInteger(r) ? fr(r, 0) : fr(r, 2); };
  const TXT = s => (s > 0 ? 'une hausse' : 'une baisse');

  /* ======================= c1 · Prix, marges et TVA ======================= */
  def('c1', 1, 'Prendre un pourcentage', 'Pour calculer t % d’une quantité, on multiplie la quantité par t ÷ 100. Pour écrire une proportion en pourcentage, on divise la partie par le total, puis on multiplie par 100.', [
    R => { const [p, x] = pick(R, [[10, 350], [25, 160], [5, 240], [20, 85], [50, 38], [15, 120], [30, 70]]); return num(`Calcule ${p} % de ${x}.`, p * x / 100, 2); },
    R => { const [p, x] = pick(R, [[12, 150], [8, 250], [35, 40], [6, 500], [40, 65]]); return num(`Un article coûte ${x} €. Calcule ${p} % de ce prix.`, p * x / 100, 2, '€'); },
    R => { const [k, n] = pick(R, [[12, 80], [21, 60], [33, 60], [18, 40], [7, 20], [45, 150]]); return num(`${k} clients sur ${n} paient sans contact. Quel pourcentage cela représente-t-il ?`, k * 100 / n, 1, '%'); },
    R => { const [p, x, w] = pick(R, [[75, 48, 'trois quarts'], [25, 84, 'un quart'], [50, 46, 'la moitié'], [10, 230, 'un dixième'], [20, 65, 'un cinquième']]); return num(`Calcule ${p} % de ${x}. Astuce : ${p} % correspond à ${w}.`, p * x / 100, 2); }
  ]);
  def('c1', 2, 'Le coefficient multiplicateur', 'Hausse de t % : coefficient 1 + t ÷ 100. Baisse de t % : coefficient 1 − t ÷ 100. Valeur d’arrivée = valeur de départ × coefficient.', [
    R => { const t = pick(R, [5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 50]), s = pick(R, [1, -1]); return num(`Écris le coefficient multiplicateur d’${TXT(s)} de ${t} %.`, 1 + s * t / 100, 2); },
    R => { const [x, t, s] = pick(R, [[60, 35, -1], [80, 15, 1], [120, 20, -1], [45, 20, 1], [250, 12, -1], [200, 5, 1], [90, 10, -1]]); return num(`Un prix de ${x} € subit ${TXT(s)} de ${t} %. Calcule le nouveau prix.`, x * (1 + s * t / 100), 2, '€'); },
    R => { const [k, v] = pick(R, [[1.08, 8], [0.85, -15], [1.4, 40], [0.7, -30], [1.25, 25], [0.95, -5]]); return sp(`Le coefficient multiplicateur est ${fr(k)}. Donne le taux d’évolution en pourcentage : un nombre positif pour une hausse, négatif pour une baisse.`, v); },
    R => { const [x, t, s] = pick(R, [[80, 25, -1], [200, 5, 1], [150, 20, -1], [60, 50, 1], [250, 20, 1], [40, 10, -1]]); return num(`Après ${TXT(s)} de ${t} %, un prix est égal à ${pr(x * (1 + s * t / 100))} €. Quel était le prix de départ ?`, x, 2, '€'); }
  ]);
  def('c1', 3, 'Taux d’évolution et évolutions successives', 'Taux d’évolution = (valeur d’arrivée − valeur de départ) ÷ valeur de départ. Pour deux évolutions de suite, on multiplie les deux coefficients : les taux ne s’additionnent pas.', [
    R => { const [a, b] = pick(R, [[50, 60], [80, 60], [40, 50], [200, 150], [20, 25], [250, 300], [60, 45], [120, 150], [400, 380], [50, 53]]); return sp(`Un prix passe de ${a} € à ${b} €. Calcule le taux d’évolution, en pourcentage (avec son signe).`, (b - a) * 100 / a); },
    R => { const [a, b] = pick(R, [[200, 250], [160, 120], [500, 550], [80, 96], [300, 240], [75, 90]]); return sp(`Un magasin accueille ${a} clients un samedi et ${b} clients le samedi suivant. Calcule le taux d’évolution, en pourcentage (avec son signe).`, (b - a) * 100 / a); },
    R => { const [t1, t2] = pick(R, [[20, -10], [50, -20], [10, 10], [-20, 25], [30, -10], [-10, -10], [-50, 20]]), k = (1 + t1 / 100) * (1 + t2 / 100), tx = t => `${TXT(t)} de ${Math.abs(t)} %`; return num(`${tx(t1)[0].toUpperCase() + tx(t1).slice(1)}, puis ${tx(t2)}. Calcule le coefficient multiplicateur global.`, k, 2); },
    R => { const [k, v] = pick(R, [[0.72, -28], [1.08, 8], [1.21, 21], [0.81, -19], [0.9, -10], [1.5, 50]]); return sp(`Après deux évolutions successives, le coefficient multiplicateur global est ${fr(k)}. Donne le taux d’évolution global, en pourcentage (avec son signe).`, v); }
  ]);
  def('c1', 4, 'Prix HT, TVA et prix TTC', 'TTC = HT × (1 + taux de TVA). HT = TTC ÷ (1 + taux de TVA). La TVA est la différence entre le prix TTC et le prix HT.', [
    R => { const [ht, tx] = pick(R, [[50, 20], [80, 10], [120, 5.5], [200, 20], [40, 5.5], [60, 10], [150, 20]]); return num(`Un article coûte ${ht} € HT. Le taux de TVA est de ${fr(tx)} %. Calcule la TVA.`, ht * tx / 100, 2, '€'); },
    R => { const [ht, tx] = pick(R, [[50, 20], [80, 10], [40, 5.5], [100, 20], [200, 10], [120, 5.5], [30, 20]]); return num(`Un article coûte ${ht} € HT. Le taux de TVA est de ${fr(tx)} %. Calcule le prix TTC.`, ht * (1 + tx / 100), 2, '€'); },
    R => { const [ht, tx] = pick(R, [[50, 20], [80, 10], [40, 5.5], [100, 20], [120, 10], [200, 5.5]]); return num(`Un article coûte ${pr(ht * (1 + tx / 100))} € TTC. Le taux de TVA est de ${fr(tx)} %. Calcule le prix HT.`, ht, 2, '€'); },
    R => { const [ht, tx] = pick(R, [[50, 20], [80, 10], [200, 5.5], [40, 20], [120, 10], [60, 5.5]]); return num(`Le prix HT est de ${ht} € et le prix TTC de ${pr(ht * (1 + tx / 100))} €. Quel est le taux de TVA, en pourcentage ?`, tx, 1, '%'); }
  ]);
  def('c1', 5, 'La marge et ses taux', 'Marge = prix de vente HT − coût d’achat HT. Taux de marge = marge ÷ coût d’achat. Taux de marque = marge ÷ prix de vente HT.', [
    R => { const [a, b] = pick(R, [[40, 50], [20, 25], [60, 75], [30, 40], [80, 100], [50, 80], [24, 36]]); return num(`Un article est acheté ${a} € HT et vendu ${b} € HT. Calcule la marge.`, b - a, 2, '€'); },
    R => { const [m, a] = pick(R, [[12, 48], [30, 60], [9, 36], [24, 80], [15, 50], [18, 72], [35, 70]]); return num(`La marge est de ${m} € pour un coût d’achat de ${a} € HT. Calcule le taux de marge, en pourcentage.`, m * 100 / a, 1, '%'); },
    R => { const [m, b] = pick(R, [[20, 80], [15, 50], [24, 60], [9, 30], [35, 70], [18, 45], [12, 48]]); return num(`La marge est de ${m} € pour un prix de vente de ${b} € HT. Calcule le taux de marque, en pourcentage.`, m * 100 / b, 1, '%'); },
    R => { const [a, t] = pick(R, [[40, 50], [80, 25], [60, 30], [50, 20], [120, 40], [25, 60]]); return num(`Le coût d’achat est de ${a} € HT et le taux de marge de ${t} %. Calcule le prix de vente HT.`, a * (1 + t / 100), 2, '€'); }
  ]);

  /* ======================= c2 · Statistique à une variable ======================= */
  const sumA = a => a.reduce((x, y) => x + y, 0), srt = a => a.slice().sort((x, y) => x - y);
  def('c2', 1, 'Effectifs et fréquences', 'Effectif total = somme des effectifs. Fréquence = effectif ÷ effectif total ; pour un pourcentage, on multiplie par 100.', [
    R => { const e = pick(R, [[5, 8, 3, 4], [6, 9, 7, 3], [12, 8, 15, 5], [7, 11, 9, 13], [20, 14, 9, 7]]); return num(`Effectifs d’une série : ${e.join(' ; ')}. Quel est l’effectif total ?`, sumA(e), 0); },
    R => { const [k, n] = pick(R, [[6, 20], [9, 25], [12, 40], [15, 50], [7, 20], [18, 25], [21, 50]]); return num(`Dans une série de ${n} valeurs, la valeur 3 apparaît ${k} fois. Calcule sa fréquence, en pourcentage.`, k * 100 / n, 1, '%'); },
    R => { const [f, n] = pick(R, [[30, 40], [25, 60], [20, 50], [35, 20], [15, 80], [40, 25]]); return num(`Dans une série de ${n} valeurs, une valeur a une fréquence de ${f} %. Calcule son effectif.`, f * n / 100, 2); },
    R => { const [a, b, c] = pick(R, [[12, 30, 28], [25, 35, 10], [45, 15, 20], [8, 42, 30], [18, 22, 40]]); return num(`Trois valeurs ont pour fréquences ${a} %, ${b} % et ${c} %. La série n’a pas d’autre valeur. Quelle est la fréquence de la quatrième valeur ?`, 100 - a - b - c, 1, '%'); }
  ]);
  def('c2', 2, 'La moyenne', 'Moyenne = somme des valeurs ÷ nombre de valeurs. Avec des effectifs : on multiplie chaque valeur par son effectif, on additionne, puis on divise par l’effectif total.', [
    R => { const v = pick(R, [[12, 15, 18, 15], [8, 10, 14, 12, 6], [20, 25, 30], [7, 9, 11, 13], [4, 6, 8, 10, 12], [15, 18, 12, 11]]); return num(`Calcule la moyenne de ${v.join(' ; ')}.`, sumA(v) / v.length, 2); },
    R => { const [a, b, c, d] = pick(R, [[2, 5, 3, 0], [3, 4, 3, 0], [1, 5, 4, 0], [1, 2, 2, 0], [5, 10, 5, 0], [8, 6, 6, 0]]); return num(`Valeur 2 avec l’effectif ${a}, valeur 4 avec l’effectif ${b}, valeur 6 avec l’effectif ${c}. Calcule la moyenne.`, (2 * a + 4 * b + 6 * c) / (a + b + c), 2); },
    R => { const [n, m, mx] = pick(R, [[4, 12, 13], [5, 8, 6], [3, 15, 12], [6, 10, 11], [4, 20, 24]]), s = n * m, last = s - (n - 1) * mx; if (last < 1) throw new Error('moyenne c2.2'); return num(`Sur ${n} jours, la moyenne des ventes est ${m}. Pendant les ${n - 1} premiers jours, on a vendu ${mx} articles par jour. Combien d’articles a-t-on vendus le dernier jour ?`, last, 0); },
    R => { const [n, m] = pick(R, [[8, 15], [12, 20], [6, 45], [10, 32], [5, 18], [20, 7]]); return num(`La moyenne de ${n} valeurs est ${m}. Calcule la somme de ces ${n} valeurs.`, n * m, 0); }
  ]);
  def('c2', 3, 'Médiane et quartiles', 'On range la série dans l’ordre croissant. Médiane : valeur du milieu (moyenne des deux valeurs du milieu si l’effectif est pair). Q1 : rang N ÷ 4 arrondi au rang supérieur. Q3 : rang 3 × N ÷ 4 arrondi au rang supérieur.', [
    R => { const v = pick(R, [[7, 3, 9, 5, 1], [12, 4, 8, 10, 6, 14, 2], [15, 9, 21, 12, 18], [5, 20, 10, 15, 25, 30, 35], [8, 2, 6, 4, 10]]); return num(`Donne la médiane de ${v.join(' ; ')}.`, srt(v)[(v.length - 1) / 2], 0); },
    R => { const v = pick(R, [[2, 8, 4, 6], [10, 3, 7, 5, 9, 1], [12, 20, 16, 14], [9, 15, 11, 13, 7, 17], [6, 2, 10, 4]]), s = srt(v), n = v.length; return num(`Donne la médiane de ${v.join(' ; ')}.`, (s[n / 2 - 1] + s[n / 2]) / 2, 1); },
    R => { const v = pick(R, [[3, 4, 6, 7, 9, 10, 12, 13], [2, 5, 6, 8, 9, 11, 14, 15, 17], [1, 3, 4, 6, 8, 9, 11, 12, 14, 15, 16], [5, 7, 8, 10, 12, 13, 15, 18]]), n = v.length; return num(`La série est rangée : ${v.join(' ; ')}. Donne le premier quartile Q1.`, v[Math.ceil(n / 4 - 1e-9) - 1], 0); },
    R => { const v = pick(R, [[3, 4, 6, 7, 9, 10, 12, 13], [2, 5, 6, 8, 9, 11, 14, 15, 17], [1, 3, 4, 6, 8, 9, 11, 12, 14, 15, 16], [5, 7, 8, 10, 12, 13, 15, 18]]), n = v.length; return num(`La série est rangée : ${v.join(' ; ')}. Donne le troisième quartile Q3.`, v[Math.ceil(3 * n / 4 - 1e-9) - 1], 0); }
  ]);
  def('c2', 4, 'Étendue et écart interquartile', 'Étendue = maximum − minimum. Écart interquartile = Q3 − Q1. Plus ils sont petits, plus les valeurs sont regroupées.', [
    R => { const [a, b] = pick(R, [[3, 11], [5, 20], [12, 47], [8, 15], [20, 65], [2, 9]]); return num(`Le minimum d’une série est ${a} et son maximum ${b}. Calcule l’étendue.`, b - a, 0); },
    R => { const [a, b] = pick(R, [[12, 20], [4, 9], [30, 52], [15, 24], [6, 14], [18, 33]]); return num(`Pour une série, Q1 = ${a} et Q3 = ${b}. Calcule l’écart interquartile.`, b - a, 0); },
    R => { const [a, e] = pick(R, [[12, 8], [5, 4], [30, 15], [8, 6], [20, 9], [16, 12]]); return num(`L’écart interquartile est ${e} et Q1 = ${a}. Calcule Q3.`, a + e, 0); },
    R => { const v = pick(R, [[4, 9, 2, 7, 6], [15, 22, 8, 30, 12], [11, 3, 14, 6, 9], [40, 25, 33, 18, 29]]); return num(`Calcule l’étendue de la série ${v.join(' ; ')}.`, Math.max(...v) - Math.min(...v), 0); }
  ]);

  /* ======================= c3 · Problèmes du premier degré ======================= */
  def('c3', 1, 'Résoudre ax + b = c', 'Pour résoudre une équation, on isole x : on retire (ou on ajoute) le nombre seul des deux côtés, puis on divise par le nombre qui multiplie x. On vérifie en remplaçant x.', [
    R => { const [b, x] = pick(R, [[7, 5], [12, 9], [15, 8], [9, 21], [25, 13], [6, 14]]); return num(`Résous x + ${b} = ${x + b}.`, x, 0); },
    R => { const [a, x] = pick(R, [[4, 7], [6, 8], [9, 5], [12, 6], [5, 11], [8, 9]]); return num(`Résous ${a}x = ${a * x}.`, x, 0); },
    R => { const [a, b, x] = pick(R, [[3, 8, 7], [5, 12, 6], [4, 15, 9], [6, 9, 8], [8, 20, 5], [7, 11, 4]]); return num(`Résous ${a}x + ${b} = ${a * x + b}.`, x, 0); },
    R => { const [a, b, x] = pick(R, [[3, 8, 9], [5, 12, 8], [4, 15, 10], [6, 9, 7], [8, 20, 6], [7, 11, 5]]); return num(`Résous ${a}x − ${b} = ${a * x - b}.`, x, 0); }
  ]);
  def('c3', 2, 'Équations avec x des deux côtés', 'Pour comparer deux prix, on écrit une égalité. On regroupe les termes en x d’un côté et les nombres de l’autre, puis on divise par le nombre qui multiplie x.', [
    R => { const [a, d, x] = pick(R, [[5, 2, 5], [3, 4, 6], [6, 3, 4], [4, 5, 8], [7, 2, 9], [2, 3, 12]]); return num(`Résous ${a}x + ${d * x} = ${a + d}x.`, x, 0); },
    R => { const [a, c, x, b] = pick(R, [[3, 5, 4, 7], [2, 6, 5, 3], [4, 7, 3, 2], [1, 4, 6, 9], [5, 8, 7, 4]]); return num(`Résous ${a}x + ${b + (c - a) * x} = ${c}x + ${b}.`, x, 0); },
    R => { const [a, b, x] = pick(R, [[6, 5, 4], [7, 2, 5], [9, 8, 3], [4, 11, 6], [8, 3, 7]]); return num(`Pour x = ${x}, calcule ${a}x + ${b}.`, a * x + b, 0); },
    R => { const [p, f, x] = pick(R, [[6, 15, 8], [4, 25, 10], [9, 12, 5], [12, 20, 7], [5, 30, 6]]); return num(`Un article coûte ${p} € et une carte de membre ${f} €. Quel est le prix de ${x} articles avec la carte, en euros ?`, p * x + f, 0, '€'); }
  ]);
  def('c3', 3, 'Intervalles', 'Un crochet tourné vers l’intérieur : la borne est comprise. Tourné vers l’extérieur : elle n’est pas comprise. L’infini n’est jamais compris.', [
    R => { const [n, m] = pick(R, [[3, 9], [2, 11], [5, 12], [10, 25], [1, 8], [4, 15]]); return num(`Combien d’entiers y a-t-il dans l’intervalle [ ${n} ; ${m} ] ?`, m - n + 1, 0); },
    R => { const [n, m] = pick(R, [[3, 9], [2, 11], [5, 12], [10, 25], [1, 8], [4, 15]]); return num(`Combien d’entiers y a-t-il dans l’intervalle ] ${n} ; ${m} [ ?`, m - n - 1, 0); },
    R => { const n = pick(R, [4, 9, 12, 20, 35, 50]); return num(`Quel est le plus petit entier de l’intervalle ] ${n} ; +∞ [ ?`, n + 1, 0); },
    R => { const m = pick(R, [7.5, 12.5, 3.2, 20.9, 15.5, 9.1]); return num(`Quel est le plus grand entier de l’intervalle ] −∞ ; ${fr(m)} ] ?`, Math.floor(m), 0); }
  ]);
  def('c3', 4, 'Inéquations', 'On résout une inéquation comme une équation, avec le même sens, sauf quand on divise (ou multiplie) par un nombre négatif : le sens s’inverse.', [
    R => { const [b, c] = pick(R, [[7, 20], [12, 45], [8, 30], [15, 60], [25, 90], [9, 31]]); return num(`Résous x + ${b} ≤ ${c}. Donne la valeur limite de x (x ≤ …).`, c - b, 0); },
    R => { const [a, b, x] = pick(R, [[3, 2, 6], [4, 6, 9], [5, 10, 8], [6, 4, 7], [2, 15, 12], [8, 8, 5]]); return num(`Résous ${a}x + ${b} ≤ ${a * x + b}. Donne la valeur limite de x (x ≤ …).`, x, 0); },
    R => { const [a, b, c] = pick(R, [[4, 3, 21], [5, 2, 30], [3, 7, 31], [6, 5, 29], [2, 9, 20]]), lim = (c - b) / a; return num(`Quel est le plus grand entier x qui vérifie ${a}x + ${b} < ${c} ?`, Number.isInteger(lim) ? lim - 1 : Math.floor(lim), 0); },
    R => { const [a, k] = pick(R, [[2, 4], [3, 5], [4, 3], [5, 2], [3, 6], [2, 9]]); return num(`Résous −${a}x ≥ ${a * k}. Donne la valeur limite de x (x ≤ …).`, -k, 0); }
  ]);

  /* ======================= c4 · Réductions, factures et intérêts ======================= */
  def('c4', 1, 'Réductions successives', 'Après une réduction de r %, on paie 100 − r % du prix, soit le prix multiplié par le coefficient 1 − r ÷ 100. Pour deux réductions à la suite, on multiplie les coefficients.', [
    R => { const [P, r] = pick(R, [[80, 25], [200, 30], [60, 20], [150, 10], [90, 50], [120, 40]]); return num(`Un article coûte ${P} € et baisse de ${r} %. Quel est son nouveau prix, en euros ?`, P * (100 - r) / 100, 2, '€'); },
    R => { const [a, b] = pick(R, [[10, 20], [20, 25], [50, 20], [10, 50], [30, 10], [25, 20]]); return num(`Écris le coefficient multiplicateur d’une baisse de ${a} %, puis d’une baisse de ${b} %. Quel est le coefficient global (le produit) ?`, (100 - a) * (100 - b) / 10000, 4); },
    R => { const [P, a, b] = pick(R, [[100, 20, 10], [200, 50, 20], [80, 25, 20], [60, 50, 50], [150, 20, 20], [40, 25, 10]]); return num(`Un article à ${P} € baisse de ${a} %, puis de ${b} % sur le nouveau prix. Quel est son prix final, en euros ?`, P * (100 - a) * (100 - b) / 10000, 2, '€'); },
    R => { const [a, b] = pick(R, [[10, 10], [20, 10], [50, 20], [20, 20], [10, 30], [25, 20]]); return num(`Deux baisses successives de ${a} % puis de ${b} %. Quel est le pourcentage de baisse total ?`, 100 - (100 - a) * (100 - b) / 100, 2, '%'); }
  ]);
  def('c4', 2, 'Devis et facture', 'Sur une facture, chaque ligne vaut quantité × prix unitaire HT. On additionne les lignes (total HT), on ajoute la TVA (20 % du total HT) pour obtenir le total TTC.', [
    R => { const [q, p] = pick(R, [[6, 12], [8, 15], [12, 9], [5, 24], [10, 18], [7, 20]]); return num(`Une ligne de facture : ${q} articles à ${p} € HT. Quel est le total HT de la ligne, en euros ?`, q * p, 2, '€'); },
    R => { const [a, b, c] = pick(R, [[72, 25, 18], [60, 40, 20], [96, 24, 30], [45, 15, 40], [80, 50, 70]]); return num(`Trois lignes de facture : ${a} € ; ${b} € ; ${c} € (HT). Quel est le total HT, en euros ?`, a + b + c, 2, '€'); },
    R => { const ht = pick(R, [50, 100, 120, 150, 200, 250]); return num(`Un total HT de ${ht} €. Calcule la TVA à 20 %, en euros.`, ht * .2, 2, '€'); },
    R => { const ht = pick(R, [50, 100, 120, 150, 200, 250]); return num(`Un total HT de ${ht} € et une TVA de ${fr(ht * .2)} €. Quel est le total TTC, en euros ?`, ht * 1.2, 2, '€'); }
  ]);
  def('c4', 3, 'Intérêt simple', 'Avec un intérêt simple, l’intérêt d’une année vaut capital × taux ÷ 100. Il est le même chaque année : pour n années, on multiplie par n.', [
    R => { const [C, t] = pick(R, [[1000, 2], [500, 3], [2000, 4], [800, 5], [1500, 2], [3000, 1]]); return num(`Un capital de ${fr(C, 0)} € est placé à ${t} % par an. Quel est l’intérêt d’une année, en euros ?`, C * t / 100, 2, '€'); },
    R => { const [C, t, n] = pick(R, [[1000, 2, 3], [500, 4, 5], [2000, 3, 2], [800, 5, 4], [1500, 2, 6], [600, 3, 3]]); return num(`Un capital de ${fr(C, 0)} € est placé à ${t} % par an pendant ${n} ans (intérêt simple). Quels sont les intérêts reçus, en euros ?`, C * t / 100 * n, 2, '€'); },
    R => { const [C, i] = pick(R, [[1000, 60], [500, 45], [2000, 120], [800, 64], [1500, 90]]); return num(`Un capital de ${fr(C, 0)} € rapporte ${i} € d’intérêts. Quelle somme a-t-on en tout, en euros ?`, C + i, 2, '€'); },
    R => { const [C, t, i] = pick(R, [[1000, 2, 80], [500, 4, 100], [2000, 3, 180], [800, 5, 120], [1500, 2, 120]]); return num(`Un capital de ${fr(C, 0)} € placé à ${t} % par an rapporte ${i} € d’intérêts. Pendant combien d’années ?`, i / (C * t / 100), 0, 'ans'); }
  ]);
  def('c4', 4, 'Acompte et reste à payer', 'Un acompte est une partie du prix payée à la commande : c’est un pourcentage du total. Le reste à payer est le total moins l’acompte.', [
    R => { const [T, p] = pick(R, [[240, 30], [600, 20], [150, 40], [480, 25], [900, 10], [360, 50]]); return num(`Un devis de ${T} € TTC. Quel est l’acompte de ${p} %, en euros ?`, T * p / 100, 2, '€'); },
    R => { const [T, p] = pick(R, [[240, 30], [600, 20], [150, 40], [480, 25], [900, 10], [360, 50]]); return num(`Un devis de ${T} € TTC avec un acompte de ${p} %. Quel est le reste à payer, en euros ?`, T - T * p / 100, 2, '€'); },
    R => { const [T, a] = pick(R, [[200, 50], [300, 60], [400, 100], [500, 75], [250, 50]]); return num(`Un acompte de ${a} € représente une partie d’un total de ${T} €. Quel est le pourcentage du total, en % ?`, a * 100 / T, 2, '%'); },
    R => { const [T, v] = pick(R, [[120, 6], [200, 30], [80, 20], [400, 20], [60, 3], [50, 5]]); return num(`Remise de ${v} € sur un achat de ${T} € : quel pourcentage de remise cela représente-t-il, en % ?`, v * 100 / T, 2, '%'); }
  ]);

  /* ======================= c5 · Fonctions ======================= */
  def('c5', 1, 'Image et antécédent', 'L’image de x est le nombre f(x). L’antécédent d’un nombre y est le nombre x tel que f(x) = y : pour le trouver, on résout une équation.', [
    R => { const [a, b, x] = pick(R, [[3, 5, 4], [2, 7, 6], [5, 2, 3], [4, 10, 5], [6, 1, 8], [7, 4, 2]]); return num(`Soit f(x) = ${a}x + ${b}. Calcule l’image de ${x}, c’est-à-dire f(${x}).`, a * x + b, 0); },
    R => { const [a, b, x] = pick(R, [[3, 5, 4], [2, 7, 6], [5, 2, 3], [4, 10, 5], [6, 1, 8], [7, 4, 2]]); return num(`Soit f(x) = ${a}x + ${b}. Quel est l’antécédent de ${a * x + b} ?`, x, 0); },
    R => { const [a, b] = pick(R, [[3, 5], [2, 7], [5, 2], [4, 10], [6, 1], [7, 4]]); return num(`Soit f(x) = ${a}x + ${b}. Calcule f(0).`, b, 0); },
    R => { const [a, b, x] = pick(R, [[2, -3, 5], [3, -4, 6], [5, -10, 4], [4, -6, 7], [6, -8, 3]]); return num(`Soit f(x) = ${a}x − ${-b}. Calcule f(${x}).`, a * x + b, 0); }
  ]);
  def('c5', 2, 'Tableau de valeurs et courbe', 'Pour tracer une courbe, on calcule des valeurs f(x) dans un tableau, on place les points (x ; f(x)) puis on les relie.', [
    R => { const [a, b] = pick(R, [[2, 1], [3, 2], [4, 5], [5, 0], [2, 8], [3, 6]]), x = pick(R, [1, 2, 3, 4, 5]); return num(`Soit f(x) = ${a}x + ${b}. Quelle est l’ordonnée du point de la courbe d’abscisse ${x} ?`, a * x + b, 0); },
    R => { const [a, b] = pick(R, [[2, 1], [3, 2], [4, 5], [5, 0], [2, 8], [3, 6]]), x = pick(R, [6, 7, 8, 9, 10]); return num(`Soit f(x) = ${a}x + ${b}. Complète le tableau : quelle est la valeur de f(${x}) ?`, a * x + b, 0); },
    R => { const [a, b, x] = pick(R, [[2, 1, 4], [3, 2, 5], [4, 5, 3], [5, 0, 6], [2, 8, 7]]); return num(`Le point A(${x} ; y) est sur la courbe de f(x) = ${a}x + ${b}. Quelle est la valeur de y ?`, a * x + b, 0); },
    R => { const [a, b, x] = pick(R, [[2, 1, 4], [3, 2, 5], [4, 5, 3], [5, 0, 6], [2, 8, 7]]); return num(`Le point B(x ; ${a * x + b}) est sur la courbe de f(x) = ${a}x + ${b}. Quelle est la valeur de x ?`, x, 0); }
  ]);
  def('c5', 3, 'Coefficient directeur', 'Pour une fonction affine f(x) = ax + b : a est le coefficient directeur, b est l’ordonnée à l’origine (la valeur de f(0)). On a a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).', [
    R => { const [x1, y1, x2, y2] = pick(R, [[1, 5, 3, 11], [2, 7, 5, 16], [0, 4, 4, 20], [1, 12, 4, 6], [2, 20, 6, 4], [1, 3, 2, 8]]); return num(`Une fonction affine vérifie f(${x1}) = ${y1} et f(${x2}) = ${y2}. Calcule son coefficient directeur a.`, (y2 - y1) / (x2 - x1), 0); },
    R => { const [a, b] = pick(R, [[3, 7], [5, 2], [-2, 10], [4, 1], [-3, 20], [6, 5]]); return num(`La fonction f(x) = ${a < 0 ? '−' + (-a) : a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} est affine. Quelle est son ordonnée à l’origine ?`, b, 0); },
    R => { const [a, b, x] = pick(R, [[-2, 30, 5], [-3, 40, 6], [-5, 50, 4], [-4, 36, 7], [-6, 60, 3]]); return num(`Soit f(x) = ${a < 0 ? '−' + (-a) : a}x + ${b}. Calcule f(${x}).`, a * x + b, 0); },
    R => { const [a, b] = pick(R, [[3, 7], [-2, 10], [4, 1], [-3, 20], [5, 2], [-6, 40]]); return num(`Pour f(x) = ${a < 0 ? '−' + (-a) : a}x + ${b}, de combien varie f(x) quand x augmente de 1 ?`, a, 0); }
  ]);
  def('c5', 4, 'Fonction carré', 'La fonction carré est f(x) = x² = x × x. Elle est toujours positive ou nulle, et x et −x ont la même image.', [
    R => { const x = pick(R, [4, 5, 6, 7, 8, 9, 11, 12]); return num(`Calcule ${x}².`, x * x, 0); },
    R => { const x = pick(R, [3, 4, 5, 6, 7, 8, 9]); return num(`Calcule (−${x})².`, x * x, 0); },
    R => { const [k, x] = pick(R, [[2, 3], [3, 4], [5, 2], [4, 5], [10, 3], [3, 6]]); return num(`Soit g(x) = ${k}x². Calcule g(${x}).`, k * x * x, 0); },
    R => { const n = pick(R, [4, 5, 6, 7, 8, 9, 10]); return num(`Quel nombre positif a pour carré ${n * n} ?`, n, 0); }
  ]);

  /* ======================= c6 · Fluctuation et probabilités ======================= */
  def('c6', 1, 'Fréquence d’un échantillon', 'La fréquence d’un caractère dans un échantillon est l’effectif divisé par la taille de l’échantillon. Pour l’écrire en pourcentage, on multiplie par 100.', [
    R => { const [k, n] = pick(R, [[9, 20], [12, 50], [7, 25], [30, 100], [14, 50], [6, 20]]); return num(`Dans un échantillon de ${n} clients, ${k} paient par carte. Calcule la fréquence de ces clients (nombre décimal).`, k / n, 2); },
    R => { const [k, n] = pick(R, [[9, 20], [12, 50], [7, 25], [30, 100], [14, 50], [6, 20]]); return num(`Dans un échantillon de ${n} clients, ${k} prennent un sac. Écris la fréquence en pourcentage.`, 100 * k / n, 0, '%'); },
    R => { const [f, n] = pick(R, [[0.35, 20], [0.4, 50], [0.25, 100], [0.2, 25], [0.15, 200], [0.6, 50]]); return num(`Dans un échantillon de ${n} clients, la fréquence de ceux qui reviennent est ${fr(f)}. Combien de clients reviennent ?`, rnd(f * n, 6), 0); },
    R => { const [a, b] = pick(R, [[30, 36], [24, 40], [45, 31], [18, 25], [50, 42]]); return num(`Deux échantillons de même taille donnent les fréquences ${a} % et ${b} %. Calcule l’écart entre les deux, en points.`, Math.abs(a - b), 0, 'points'); }
  ]);
  def('c6', 2, 'Fluctuation d’échantillonnage', 'Deux échantillons de même taille n’ont pas la même fréquence : c’est la fluctuation d’échantillonnage. L’étendue des fréquences est la plus grande moins la plus petite.', [
    R => { const F = pick(R, [[35, 40, 25, 30], [20, 28, 24, 32], [45, 50, 42, 48], [10, 16, 12, 8], [60, 52, 56, 64]]); return num(`Quatre échantillons donnent ces fréquences (en %) : ${F.join(' ; ')}. Quelle est la plus petite ?`, Math.min(...F), 0, '%'); },
    R => { const F = pick(R, [[35, 40, 25, 30], [20, 28, 24, 32], [45, 50, 42, 48], [10, 16, 12, 8], [60, 52, 56, 64]]); return num(`Quatre échantillons donnent ces fréquences (en %) : ${F.join(' ; ')}. Quelle est la plus grande ?`, Math.max(...F), 0, '%'); },
    R => { const F = pick(R, [[35, 40, 25, 30], [20, 28, 24, 32], [45, 50, 42, 48], [10, 16, 12, 8], [60, 52, 56, 64]]); return num(`Quatre échantillons donnent ces fréquences (en %) : ${F.join(' ; ')}. Calcule l’étendue de ces fréquences, en points.`, Math.max(...F) - Math.min(...F), 0, 'points'); },
    R => { const [k, n] = pick(R, [[18, 50], [35, 100], [12, 25], [7, 20], [46, 100]]); return num(`Un échantillon de ${n} clients compte ${k} clients satisfaits. Calcule la fréquence de clients satisfaits, en pourcentage.`, 100 * k / n, 0, '%'); }
  ]);
  def('c6', 3, 'Probabilité d’un événement', 'Quand toutes les issues ont la même chance, la probabilité d’un événement A est P(A) = nombre de cas favorables ÷ nombre de cas possibles. Elle est comprise entre 0 et 1.', [
    R => { const [g, n] = pick(R, [[5, 20], [3, 10], [8, 50], [10, 25], [6, 100], [2, 5]]); return num(`Une urne contient ${n} boules, dont ${g} rouges. On tire une boule au hasard. Calcule la probabilité de tirer une boule rouge (nombre décimal).`, rnd(g / n, 6), 2); },
    R => { const [g, n] = pick(R, [[5, 20], [3, 10], [4, 50], [10, 25], [6, 100], [2, 5]]); return num(`Sur ${n} tickets de tombola, ${g} sont gagnants. Calcule la probabilité de gagner, en pourcentage.`, rnd(100 * g / n, 6), 0, '%'); },
    R => { const [p, n] = pick(R, [[0.2, 50], [0.1, 100], [0.25, 20], [0.3, 10], [0.4, 50]]); return num(`Une boîte contient ${n} bons. La probabilité de tirer un bon gagnant est ${fr(p)}. Combien y a-t-il de bons gagnants ?`, rnd(p * n, 6), 0); },
    R => { const [f, n] = pick(R, [[1, 4], [1, 5], [1, 10], [3, 4], [2, 5]]); return num(`Une roue de jeu est partagée en ${n} secteurs identiques. ${f} secteur${f > 1 ? 's' : ''} ${f > 1 ? 'sont gagnants' : 'est gagnant'}. Calcule la probabilité de gagner (nombre décimal).`, rnd(f / n, 6), 2); }
  ]);
  def('c6', 4, 'Événement contraire', 'L’événement contraire de A se réalise quand A ne se réalise pas : P(contraire de A) = 1 − P(A). Sur un grand nombre d’essais, la fréquence se rapproche de la probabilité.', [
    R => { const p = pick(R, [0.1, 0.2, 0.25, 0.3, 0.35, 0.4, 0.6, 0.15]); return num(`La probabilité d’un événement A est ${fr(p)}. Calcule la probabilité de son événement contraire.`, rnd(1 - p, 2), 2); },
    R => { const p = pick(R, [10, 20, 25, 30, 35, 40, 60, 15]); return num(`La probabilité de gagner est ${p} %. Quelle est la probabilité de ne pas gagner, en pourcentage ?`, 100 - p, 0, '%'); },
    R => { const [p, n] = pick(R, [[0.1, 200], [0.2, 300], [0.25, 100], [0.4, 200], [0.5, 400]]); return num(`La probabilité qu’un client paie par carte est ${fr(p)}. Sur ${n} clients, combien paieront par carte environ ?`, rnd(p * n, 6), 0); },
    R => { const [k, n] = pick(R, [[26, 100], [52, 200], [30, 50], [64, 200], [21, 50]]); return num(`Sur ${n} tirages simulés, un événement arrive ${k} fois. Calcule sa fréquence, en pourcentage.`, rnd(100 * k / n, 6), 0, '%'); }
  ]);

  /* ======================= c7 · Géométrie ======================= */
  def('c7', 1, 'Périmètres et aires', 'Rectangle : périmètre 2 × (L + l), aire L × l. Triangle : aire base × hauteur ÷ 2. Disque : aire π × r × r ; cercle : périmètre 2 × π × r.', [
    R => { const [L, l] = pick(R, [[8, 5], [12, 7], [15, 6], [9, 9], [20, 4], [11, 3]]); return num(`Un rectangle mesure ${L} m sur ${l} m. Calcule son périmètre.`, 2 * (L + l), 0, 'm'); },
    R => { const [L, l] = pick(R, [[8, 5], [12, 7], [15, 6], [9, 9], [20, 4], [11, 3]]); return num(`Un rectangle mesure ${L} m sur ${l} m. Calcule son aire.`, L * l, 0, 'm²'); },
    R => { const [b, h] = pick(R, [[10, 6], [8, 5], [12, 7], [14, 9], [6, 4], [20, 3]]); return num(`Un triangle a pour base ${b} cm et pour hauteur ${h} cm. Calcule son aire.`, b * h / 2, 0, 'cm²'); },
    R => { const r = pick(R, [2, 3, 4, 5, 6, 7, 10]); return num(`Calcule l’aire d’un disque de rayon ${r} cm (arrondie au centième).`, Math.PI * r * r, 2, 'cm²'); }
  ]);
  def('c7', 2, 'Volumes', 'Pavé droit : L × l × h. Cube : c × c × c. Cylindre : π × r × r × h. 1 dm³ = 1 L ; 1 m³ = 1 000 L.', [
    R => { const [L, l, h] = pick(R, [[4, 3, 5], [10, 6, 2], [8, 5, 3], [6, 6, 4], [12, 5, 2], [9, 4, 5]]); return num(`Un pavé droit mesure ${L} cm sur ${l} cm sur ${h} cm. Calcule son volume.`, L * l * h, 0, 'cm³'); },
    R => { const c = pick(R, [2, 3, 4, 5, 6, 10]); return num(`Calcule le volume d’un cube de ${c} cm d’arête.`, c * c * c, 0, 'cm³'); },
    R => { const v = pick(R, [3, 8, 12, 25, 40, 60]); return num(`Un bidon a un volume de ${v} dm³. Quelle est sa capacité en litres ?`, v, 0, 'L'); },
    R => { const [r, h] = pick(R, [[2, 5], [3, 10], [4, 6], [5, 8], [6, 4]]); return num(`Calcule le volume d’un cylindre de rayon ${r} cm et de hauteur ${h} cm (arrondi au dixième).`, Math.PI * r * r * h, 1, 'cm³'); }
  ]);
  def('c7', 3, 'Théorème de Pythagore', 'Dans un triangle rectangle, c² = a² + b² (c est l’hypoténuse). Si c² = a² + b² dans un triangle, alors il est rectangle.', [
    R => { const [a, b, c] = pick(R, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]); return num(`Un triangle rectangle a des côtés de l’angle droit de ${a} cm et ${b} cm. Calcule l’hypoténuse.`, c, 0, 'cm'); },
    R => { const [a, b, c] = pick(R, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]); return num(`Un triangle rectangle a une hypoténuse de ${c} cm et un côté de l’angle droit de ${a} cm. Calcule l’autre côté.`, b, 0, 'cm'); },
    R => { const n = pick(R, [3, 4, 5, 6, 7, 8, 9, 12]); return num(`Calcule ${n}² + ${n + 1}².`, n * n + (n + 1) * (n + 1), 0); },
    R => { const [a, b, c] = pick(R, [[6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25]]); return num(`Un écran rectangulaire mesure ${a} dm sur ${b} dm. Calcule sa diagonale.`, c, 0, 'dm'); }
  ]);
  def('c7', 4, 'Agrandissement et réduction', 'Dans un agrandissement ou une réduction de coefficient k : les longueurs sont multipliées par k, les aires par k², les volumes par k³.', [
    R => { const [k, L] = pick(R, [[2, 7], [3, 5], [4, 6], [0.5, 12], [1.5, 8], [2.5, 4]]); return num(`Une longueur de ${L} cm est agrandie ou réduite avec k = ${fr(k)}. Quelle est la nouvelle longueur ?`, rnd(k * L, 6), 1, 'cm'); },
    R => { const [k, A] = pick(R, [[2, 5], [3, 4], [4, 2], [0.5, 40], [1.5, 8], [10, 3]]); return num(`Une aire de ${A} cm² est agrandie ou réduite avec k = ${fr(k)}. Quelle est la nouvelle aire ?`, rnd(k * k * A, 6), 3, 'cm²'); },
    R => { const [k, V] = pick(R, [[2, 5], [3, 2], [0.5, 80], [10, 1], [4, 3]]); return num(`Un volume de ${V} cm³ est agrandi ou réduit avec k = ${fr(k)}. Quel est le nouveau volume ?`, rnd(k * k * k * V, 6), 3, 'cm³'); },
    R => { const [a, b] = pick(R, [[4, 12], [5, 20], [6, 18], [8, 4], [10, 25]]); return num(`Une longueur passe de ${a} cm à ${b} cm. Quel est le coefficient k de l’agrandissement ou de la réduction ?`, rnd(b / a, 6), 2); }
  ]);

  /* ======================= c8 · Tableaux à double entrée ======================= */
  def('c8', 1, 'Lire un tableau à double entrée', 'Un effectif se lit au croisement d’une ligne et d’une colonne. Le total d’une ligne est la somme de ses cases ; le total général est la somme de tous les effectifs.', [
    R => { const [a, b] = pick(R, [[18, 12], [24, 16], [30, 20], [35, 15], [9, 21], [40, 10]]); return num(`Le matin, ${a} clients paient par carte et ${b} paient en espèces. Combien de clients le matin ?`, a + b, 0); },
    R => { const [a, b] = pick(R, [[18, 24], [30, 35], [12, 9], [20, 15], [45, 32]]); return num(`${a} clients du matin et ${b} clients de l’après-midi paient par carte. Combien de clients paient par carte ?`, a + b, 0); },
    R => { const [a, b, c, d] = pick(R, [[18, 12, 30, 20], [24, 16, 30, 30], [10, 20, 25, 45], [35, 15, 20, 30]]); return num(`Un tableau donne ${a} et ${b} pour la première ligne, ${c} et ${d} pour la seconde. Quel est le total général ?`, a + b + c + d, 0); },
    R => { const [t, a] = pick(R, [[50, 30], [40, 25], [80, 52], [100, 65], [60, 35]]); return num(`Sur ${t} clients du matin, ${a} paient par carte. Combien paient autrement ?`, t - a, 0); }
  ]);
  def('c8', 2, 'Compléter un tableau', 'Pour une case manquante : on retire les cases connues du total de la ligne (ou de la colonne). Le total général est la somme des totaux de lignes.', [
    R => { const [t, a] = pick(R, [[50, 30], [40, 25], [80, 52], [100, 65], [60, 35]]); return num(`La ligne « matin » a un total de ${t} et une case de ${a}. Que vaut l’autre case de la ligne ?`, t - a, 0); },
    R => { const [t, a] = pick(R, [[65, 30], [48, 25], [90, 52], [100, 35], [72, 40]]); return num(`La colonne « carte » a un total de ${t} et une case de ${a}. Que vaut l’autre case de la colonne ?`, t - a, 0); },
    R => { const [a, b] = pick(R, [[50, 50], [20, 80], [30, 40], [25, 35], [45, 55]]); return num(`Les totaux des deux lignes sont ${a} et ${b}. Quel est le total général ?`, a + b, 0); },
    R => { const [n, a, b] = pick(R, [[100, 30, 20], [80, 25, 15], [50, 10, 15], [120, 40, 35]]); return num(`Le total général est ${n}. Deux totaux de colonnes valent ${a} et ${b}, avec une troisième colonne manquante. Que vaut-elle ?`, n - a - b, 0); }
  ]);
  def('c8', 3, 'Fréquences dans un tableau', 'Fréquence sur le total : effectif de la case ÷ total général. Fréquence « parmi » un groupe : effectif de la case ÷ total du groupe. On multiplie par 100 pour un pourcentage.', [
    R => { const [k, N] = pick(R, [[30, 100], [13, 50], [24, 100], [7, 20], [9, 25], [18, 50]]); return num(`${k} clients sur ${N} paient par carte. Quel pourcentage cela représente-t-il ?`, rnd(100 * k / N, 6), 0, '%'); },
    R => { const [k, n] = pick(R, [[30, 50], [10, 25], [8, 20], [20, 40], [35, 50]]); return num(`Parmi ${n} clients du matin, ${k} paient par carte. Quel pourcentage des clients du matin paient par carte ?`, rnd(100 * k / n, 6), 1, '%'); },
    R => { const [k, n] = pick(R, [[35, 50], [18, 25], [12, 20], [60, 80], [21, 50]]); return num(`Parmi ${n} clients de l’après-midi, ${k} paient par carte. Quel pourcentage des clients de l’après-midi paient par carte ?`, rnd(100 * k / n, 6), 1, '%'); },
    R => { const [a, b] = pick(R, [[60, 70], [40, 55], [35, 52], [20, 28], [45, 38]]); return num(`Deux groupes ont des pourcentages de ${a} % et ${b} %. Calcule l’écart en points.`, Math.abs(a - b), 0, 'points'); }
  ]);
  def('c8', 4, 'Probabilité avec un tableau', 'On choisit un client au hasard : P = effectif de la case ÷ total général. Pour le contraire : 1 − P.', [
    R => { const [k, N] = pick(R, [[30, 100], [13, 50], [24, 100], [7, 20], [9, 25], [18, 50]]); return num(`Dans un tableau de ${N} clients, ${k} sont du matin et paient par carte. On choisit un client au hasard. Quelle est la probabilité qu’il soit du matin et paie par carte ?`, rnd(k / N, 6), 2); },
    R => { const [k, N] = pick(R, [[65, 100], [26, 50], [40, 100], [14, 20], [15, 25]]); return num(`Sur ${N} clients, ${k} paient par carte. On choisit un client au hasard. Quelle est la probabilité qu’il paie par carte ?`, rnd(k / N, 6), 2); },
    R => { const p = pick(R, [0.65, 0.3, 0.45, 0.2, 0.52, 0.8]); return num(`La probabilité qu’un client choisi au hasard paie par carte est ${fr(p)}. Quelle est la probabilité qu’il ne paie pas par carte ?`, rnd(1 - p, 6), 2); },
    R => { const [p, n] = pick(R, [[0.65, 200], [0.3, 100], [0.45, 200], [0.2, 500], [0.5, 300]]); return num(`La probabilité de paiement par carte est ${fr(p)}. Sur ${n} clients, combien paieront par carte environ ?`, rnd(p * n, 6), 0); }
  ]);
};
