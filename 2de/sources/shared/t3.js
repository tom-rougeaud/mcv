/* Maths et MCV · 2de · chapitre 3 — Problèmes du premier degré : équations, mise en équation, intervalles, inéquations.
   Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées. Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd, svg, T } = H;
  const SX = typeof module !== 'undefined' ? require('../lib/stat2.js') : root.MCVSTAT;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const e2 = v => fr(rnd(v, 2), 2), pr = v => { const r = rnd(v, 2); return Number.isInteger(r) ? fr(r, 0) : fr(r, 2); };
  const op = (b, s = '+') => (b < 0 ? `− ${-b}` : `${s} ${b}`);

  /* e1 · équation ax + b = c : abonnements et frais */
  lv('c3e1', R => {
    const eq = () => { const a = int(R, 2, 9), x = int(R, 2, 12), b = pick(R, [-1, 1]) * int(R, 3, 25); return { a, x, b, c: a * x + b }; };
    const E = [eq(), eq(), eq()], shown = e => `${e.a}x ${op(e.b)} = ${e.c}`;
    const [n, p, f] = pick(R, [['un abonnement', 9, 15], ['une carte de membre', 12, 20], ['un forfait', 15, 30], ['une location', 8, 25]]), mois = int(R, 4, 12), tot = p * mois + f;
    const items = E.map((e, i) => num('abc'[i], e.x, 0, fr(e.x), [{ v: e.c - e.b, m: 'Tu as déplacé le nombre sans diviser. Après avoir isolé ax, divise par a.' }, { v: (e.c + e.b) / e.a, m: 'Attention au signe : pour supprimer + b, on retire b ; pour supprimer − b, on ajoute b.' }]));
    items.push(num('d', mois, 0, fr(mois), [{ v: tot - f, m: 'C’est la somme payée sans les frais. Divise-la par le prix mensuel.' }]));
    xs(items, Object.fromEntries(E.map((e, i) => ['abc'[i], `${e.a}x = ${e.c} ${e.b < 0 ? '+' : '−'} ${Math.abs(e.b)} = ${e.c - e.b}, donc x = ${e.c - e.b} ÷ ${e.a} = ${e.x}`]).concat([['d', `${p}x + ${f} = ${tot} ; ${p}x = ${tot - f} ; x = ${tot - f} ÷ ${p} = ${mois}`]])));
    return { titre: 'Des équations et un abonnement', consigne: 'Résous chaque équation. Pour la question d, mets la situation en équation avec x = le nombre de mois.', support: E.map((e, i) => rep('abc'[i], `Résous ${shown(e)}`, fr(e.x), '', 12).replace(`${'abc'[i]}. Résous`, `${'abc'[i]}. Résous`)).join('') + `<p class="tr-l">d. ${n[0].toUpperCase() + n.slice(1)} coûte ${p} € par mois, plus ${f} € de frais d’inscription. Une cliente a payé ${tot} € en tout. Pendant combien de mois ? ${tb('d', fr(mois), 12)}</p>`, items,
      hints: ['Isole le terme en x : retire (ou ajoute) le nombre seul des deux côtés.', 'Puis divise par le nombre qui multiplie x.', 'Vérifie en remplaçant x par ta réponse dans l’équation.'] };
  });

  /* e2 · mise en équation : deux tarifs, x des deux côtés */
  lv('c3e2', R => {
    const [nom1, nom2] = pick(R, [['la boutique A', 'la boutique B'], ['le loueur A', 'le loueur B'], ['le magasin A', 'le magasin B']]);
    const p1 = int(R, 3, 9), d = int(R, 1, 4), p2 = p1 + d, xs0 = int(R, 3, 9), f = d * xs0, n = xs0 + int(R, 2, 4), cA = p1 * n + f, cB = p2 * n, cm = p2 * xs0, win = cA < cB ? 0 : cA > cB ? 1 : 2;
    const ch = [nom1, nom2, 'même prix'];
    const items = [num('a', xs0, 0, fr(xs0), [{ v: f, m: 'C’est le prix de la carte. Écris l’équation p₁x + carte = p₂x, puis regroupe les x.' }]), num('b', cm, 0, fr(cm)), num('c', cA, 0, fr(cA)), qcm('d', ch, win, ch[win])];
    xs(items, { a: `${p1}x + ${f} = ${p2}x ; ${f} = ${p2}x − ${p1}x = ${d}x ; x = ${f} ÷ ${d} = ${xs0}`, b: `${p2} × ${xs0} = ${cm}`, c: `${p1} × ${n} + ${f} = ${p1 * n} + ${f} = ${cA}`, d: `pour ${n} articles : ${nom1} coûte ${cA} € et ${nom2} coûte ${p2} × ${n} = ${cB} € : ${ch[win]} est le moins cher` });
    const tab = table(['', 'Prix de l’article', 'Frais fixes'], [[nom1[0].toUpperCase() + nom1.slice(1), `${p1} €`, `${f} €`], [nom2[0].toUpperCase() + nom2.slice(1), `${p2} €`, '0 €']]);
    return { titre: 'Deux tarifs à comparer', consigne: `Deux tarifs pour le même article. Pour x articles, ${nom1} coûte ${p1}x + ${f} et ${nom2} coûte ${p2}x. Trouve le nombre d’articles pour lequel les prix sont égaux, puis compare pour ${n} articles.`, support: tab + rep('a', 'Nombre d’articles pour des prix égaux', fr(xs0)) + rep('b', 'Prix commun pour ce nombre d’articles', fr(cm), '€') + rep('c', `Prix de ${nom1} pour ${n} articles`, fr(cA), '€') + `<p class="tr-l">d. Pour ${n} articles, le moins cher est :</p>`, items,
      hints: ['Égalité des prix : p₁x + frais = p₂x. Regroupe les termes en x du même côté.', 'Remplace x par la valeur trouvée dans l’un des deux prix.', 'Calcule les deux prix pour le nombre d’articles demandé et compare.'] };
  });

  /* e3 · intervalles : une zone de prix sur une droite graduée */
  lv('c3e3', R => {
    const a = pick(R, [20, 30, 40, 50, 60]), w = pick(R, [20, 30, 40]), b = a + w, lc = R() < .5, rc = R() < .5;
    const wr = (a, b, lc, rc) => `${lc ? '[' : ']'} ${a} ; ${b} ${rc ? ']' : '['}`;
    const good = wr(a, b, lc, rc), bad = [wr(a, b, !lc, rc), wr(a, b, lc, !rc), wr(a, b, !lc, !rc)], ch = shuffle(R, [good, ...bad]), ok = ch.indexOf(good);
    const v = pick(R, [a, b, a + w / 2, b + 10]), inn = (v > a || (v === a && lc)) && (v < b || (v === b && rc)), n = int(R, 3, 8), m = n + int(R, 4, 9);
    const cnt = (lc ? 0 : 1) + (rc ? 0 : 1);
    const L = 10, Rr = 372, top = 14, bot = 58, ax = SX.axeX(L, Rr, top, bot, a - 10, b + 20, 10, '€'), X = ax.X, y = 36;
    const bk = (x, d) => `<path d="M${(x + d * 9).toFixed(1)} ${y - 14}H${x.toFixed(1)}V${y + 14}H${(x + d * 9).toFixed(1)}" fill="none" class="ks" stroke-width="3"/>`;
    const fig = `<svg viewBox="0 0 388 100" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Une droite graduée avec une zone de prix coloriée">${ax.s}<line x1="${X(a).toFixed(1)}" y1="${y}" x2="${X(b).toFixed(1)}" y2="${y}" class="ks" stroke-width="5"/>${bk(X(a), lc ? 1 : -1)}${bk(X(b), rc ? -1 : 1)}</svg>`;
    const items = [qcm('a', ch, ok, good), qcm('b', ['oui', 'non'], inn ? 0 : 1, inn ? 'oui' : 'non'), num('c', m - n + 1, 0, fr(m - n + 1)), num('d', b - a + 1 - cnt, 0, fr(b - a + 1 - cnt), [{ v: b - a, m: 'Compte les entiers : attention aux bornes, comprises ou non.' }])];
    xs(items, { a: `le crochet est tourné vers l’intérieur quand la borne est comprise, vers l’extérieur sinon : ${good}`, b: `${v} ${inn ? 'est' : 'n’est pas'} dans ${good}`, c: `de ${n} à ${m} : ${m} − ${n} + 1 = ${m - n + 1} entiers`, d: `de ${lc ? a : a + 1} à ${rc ? b : b - 1} : ${b - a + 1 - cnt} entiers` });
    return { titre: 'Une zone de prix', consigne: 'Une offre vaut pour les prix de la zone coloriée (le crochet tourné vers l’intérieur marque une borne comprise). Choisis l’intervalle correct, puis réponds aux questions.', support: fig + `<p class="tr-l">a. L’intervalle des prix en offre est :</p><p class="tr-l">b. Le prix ${v} € est-il en offre ?</p>` + rep('c', `Combien d’entiers y a-t-il dans l’intervalle [ ${n} ; ${m} ] ?`, fr(m - n + 1)) + rep('d', `Combien d’euros entiers y a-t-il dans l’intervalle des prix en offre (zone de la figure) ?`, fr(b - a + 1 - cnt)), items,
      hints: ['Un crochet tourné vers l’intérieur de l’intervalle : la borne est comprise. Tourné vers l’extérieur : elle n’est pas comprise.', 'Une borne exclue ne compte pas dans les entiers de l’intervalle.', 'Pour [ n ; m ], il y a m − n + 1 entiers.'] };
  });

  /* e4 · inéquation : un budget */
  lv('c3e4', R => {
    const [nom, a, b, c] = pick(R, [['des cadeaux clients', 4, 75, 600], ['des sacs', 3, 20, 200], ['des affiches', 5, 30, 250], ['des échantillons', 2, 45, 300], ['des flacons', 6, 15, 150], ['des goodies', 8, 40, 500], ['des badges', 4, 30, 180], ['des tote bags', 6, 30, 300]]);
    const lim = (c - b) / a, k = Math.floor(lim + 1e-9), cost = a * k + b, left = c - cost, d4 = Number.isInteger(lim) ? lim : lim;
    const wr = x => `] −∞ ; ${fr(x)} ]`, good = wr(lim), cands = [good, `[ ${fr(lim)} ; +∞ [`, `] −∞ ; ${fr(lim)} [`, `] −∞ ; ${fr(k)} ]`, `] ${fr(lim)} ; +∞ [`].filter((x, i, a) => a.indexOf(x) === i), ch = shuffle(R, [good, ...shuffle(R, cands.slice(1)).slice(0, 3)]), ok = ch.indexOf(good);
    const items = [num('a', lim, 2, fr(lim), [{ v: c - b, m: 'C’est le budget restant après les frais. Divise-le par le prix d’un objet.' }, { v: c / a, m: 'Tu as oublié les frais fixes : retire-les du budget avant de diviser.' }]), num('b', k, 0, fr(k), [{ v: k + 1, m: 'Le nombre doit être entier ET respecter l’inégalité : arrondis vers le bas.' }]), num('c', cost, 2, pr(cost), [{ v: left, m: 'C’est la somme qui reste. Calcule le coût total : prix × nombre + frais.' }]), qcm('d', ch, ok, good)];
    xs(items, { a: `${a}x + ${b} ≤ ${c} ; ${a}x ≤ ${c} − ${b} = ${c - b} ; x ≤ ${c - b} ÷ ${a} = ${fr(lim)}`, b: `x est un nombre entier inférieur ou égal à ${fr(lim)} : au maximum ${k}`, c: `${a} × ${k} + ${b} = ${cost} €`, d: `x ≤ ${fr(lim)} : toutes les valeurs de moins l’infini jusqu’à ${fr(lim)} compris, c’est ${good}` });
    return { titre: 'Un budget à ne pas dépasser', consigne: `Un magasin dispose de ${c} € pour commander ${nom}. Chaque article coûte ${a} €, avec ${b} € de frais de livraison. Pour x articles, la dépense est ${a}x + ${b} et doit vérifier ${a}x + ${b} ≤ ${c}.`, support: rep('a', 'Valeur limite de x (x ≤ …)', fr(lim)) + rep('b', 'Nombre maximal d’articles (entier)', fr(k)) + rep('c', 'Dépense totale pour ce nombre d’articles', pr(cost), '€') + '<p class="tr-l">d. L’ensemble des solutions de l’inéquation est :</p>', items,
      hints: ['Résous comme une équation : retire les frais, puis divise par le prix d’un article.', 'Le nombre d’articles est entier : prends le plus grand entier inférieur ou égal à la valeur limite.', 'Pour x ≤ n, l’intervalle est ] −∞ ; n ] : le crochet de n est tourné vers l’intérieur car n est compris.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
