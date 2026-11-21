/* Maths et MCV · 2de · chapitre 2 — Statistique à une variable : effectifs et fréquences, moyenne, médiane et quartiles, étendue et écart interquartile.
   Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées. Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd, svg, T } = H;
  const SX = typeof module !== 'undefined' ? require('../lib/stat2.js') : root.MCVSTAT;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const sum = a => a.reduce((x, y) => x + y, 0);
  /* médiane et quartiles d’une série (programme de seconde : rang ⌈N/4⌉ et ⌈3N/4⌉) */
  const stats = v => { const s = v.slice().sort((a, b) => a - b), n = s.length, md = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return { s, n, md, q1: s[Math.ceil(n / 4 - 1e-9) - 1], q3: s[Math.ceil(3 * n / 4 - 1e-9) - 1] }; };

  /* e1 · effectifs et fréquences : le nombre d’articles par ticket */
  lv('c2e1', R => {
    const T20 = [[7, 8, 3, 1, 1], [6, 7, 4, 2, 1], [8, 6, 3, 2, 1], [5, 8, 4, 2, 1]], T25 = [[10, 7, 5, 2, 1], [9, 8, 5, 2, 1], [8, 9, 4, 3, 1]], T50 = [[18, 17, 9, 4, 2], [20, 15, 9, 4, 2], [16, 18, 10, 4, 2]];
    const e = pick(R, [...T20, ...T25, ...T50]), N = sum(e), k = pick(R, [2, 3]), plus3 = e[2] + e[3] + e[4], mx = Math.max(...e), mode = e.indexOf(mx) + 1;
    const ch = ['1 article', '2 articles', '3 articles', '4 articles'], ok = Math.min(mode, 4) - 1;
    const items = [num('a', N, 0, fr(N)), num('b', e[k - 1] * 100 / N, 1, fr(e[k - 1] * 100 / N), [{ v: e[k - 1] / N, m: 'C’est la fréquence en nombre décimal. On demande un pourcentage : multiplie par 100.' }, { v: e[k - 1], m: 'C’est l’effectif. Divise-le par l’effectif total pour obtenir la fréquence.' }]), num('c', plus3 * 100 / N, 1, fr(plus3 * 100 / N), [{ v: plus3, m: 'C’est l’effectif des tickets de 3 articles ou plus. Divise-le par l’effectif total, puis multiplie par 100.' }]), qcm('d', ch, ok, ch[ok])];
    xs(items, { a: e.join(' + ') + ' = ' + N, b: `${e[k - 1]} ÷ ${N} = ${fr(e[k - 1] / N)}, soit ${fr(e[k - 1] * 100 / N)} %`, c: `${e[2]} + ${e[3]} + ${e[4]} = ${plus3} ; ${plus3} ÷ ${N} = ${fr(plus3 / N)}, soit ${fr(plus3 * 100 / N)} %`, d: `l’effectif le plus grand est ${mx} : c’est ${ch[ok]}` });
    const tab = table(['Articles par ticket', '1', '2', '3', '4', '5'], [['Effectif', ...e.map(String)]]);
    return { titre: 'Les tickets de caisse', consigne: 'Une supérette a relevé le nombre d’articles de ses tickets de caisse. Calcule l’effectif total, puis les fréquences demandées, en pourcentage.', support: tab + rep('a', 'Effectif total', fr(N)) + rep('b', `Fréquence des tickets de ${k} articles`, fr(e[k - 1] * 100 / N), '%') + rep('c', 'Fréquence des tickets de 3 articles ou plus', fr(plus3 * 100 / N), '%') + '<p class="tr-l">d. Quel nombre d’articles est le plus fréquent ?</p>', items,
      hints: ['Effectif total = somme des effectifs.', 'Fréquence = effectif ÷ effectif total. Pour un pourcentage, multiplie par 100.', '« 3 articles ou plus » : additionne les effectifs de 3, 4 et 5 articles.'] };
  });

  /* e2 · la moyenne : les notes laissées par des clients */
  lv('c2e2', R => {
    const T = [[2, 3, 5, 6, 4], [1, 2, 5, 7, 5], [3, 2, 4, 7, 4], [2, 3, 6, 8, 6], [1, 4, 6, 9, 5], [4, 6, 10, 18, 12], [2, 5, 13, 20, 10]];
    const e = pick(R, T), N = sum(e), S = sum(e.map((n, i) => n * (i + 1))), m = S / N, x = pick(R, [1, 5]), nm = (S + x) / (N + 1);
    const res = x > m ? 'augmente' : x < m ? 'diminue' : 'ne change pas', ch = ['augmente', 'diminue', 'ne change pas'], ok = ch.indexOf(res);
    const items = [num('a', N, 0, fr(N)), num('b', S, 0, fr(S), [{ v: sum(e), m: 'Tu as additionné les effectifs. Ici, multiplie chaque note par son effectif, puis additionne.' }]), num('c', m, 2, fr(m), [{ v: S / 5, m: 'Tu as divisé par 5, le nombre de notes différentes. Divise par l’effectif total.' }, { v: 3, m: 'Pour une moyenne avec effectifs, il faut tenir compte des effectifs : n’utilise pas seulement les notes 1 à 5.' }]), qcm('d', ch, ok, res)];
    xs(items, { a: e.join(' + ') + ' = ' + N, b: e.map((n, i) => `${n} × ${i + 1}`).join(' + ') + ' = ' + S, c: `${S} ÷ ${N} = ${fr(m)}`, d: `la nouvelle note ${x} est ${x > m ? 'plus grande' : 'plus petite'} que la moyenne ${fr(m)} : la moyenne ${res}` });
    const tab = table(['Note', '1', '2', '3', '4', '5'], [['Effectif', ...e.map(String)]]);
    return { titre: 'Les notes des clients', consigne: `Des clients ont noté un produit de 1 à 5. Calcule l’effectif total, la somme des notes, puis la moyenne. Un nouveau client donne la note ${x} : la moyenne change-t-elle ?`, support: tab + rep('a', 'Effectif total', fr(N)) + rep('b', 'Somme de toutes les notes', fr(S)) + rep('c', 'Moyenne des notes', fr(m)) + `<p class="tr-l">d. Avec la note ${x}, la moyenne :</p>`, items,
      hints: ['Somme = 1 × effectif de la note 1 + 2 × effectif de la note 2 + …', 'Moyenne = somme des notes ÷ effectif total.', 'Une note plus grande que la moyenne la fait monter ; une note plus petite la fait baisser.'] };
  });

  /* e3 · médiane et quartiles : des temps d’attente */
  lv('c2e3', R => {
    const n = pick(R, [8, 9, 10, 11, 12]); let v, st, t = 0;
    do { v = Array.from({ length: n }, () => int(R, 2, 15)); st = stats(v); t++; } while ((st.q3 === st.q1 || st.md === st.q1 || new Set(v).size < n - 2) && t < 200);
    const mean = sum(v) / n, e = st.q3 - st.q1, mm = Number.isInteger(st.md) ? fr(st.md) : fr(st.md, 1);
    const items = [num('a', st.md, 1, mm, [{ v: rnd(mean, 1), m: 'C’est la moyenne. La médiane est la valeur du milieu de la série rangée dans l’ordre croissant.' }]), num('b', st.q1, 0, fr(st.q1), [{ v: v[Math.ceil(n / 4) - 1], m: 'Tu as lu dans la liste non rangée. Range d’abord les valeurs dans l’ordre croissant.' }]), num('c', st.q3, 0, fr(st.q3)), num('d', e, 0, fr(e), [{ v: st.q3 + st.q1, m: 'Tu as additionné. L’écart interquartile est Q3 − Q1.' }])];
    xs(items, { a: `rangée : ${st.s.join(', ')} ; ${n % 2 ? `la valeur du milieu est la ${(n + 1) / 2}e : ${mm}` : `les deux valeurs du milieu (${n / 2}e et ${n / 2 + 1}e) sont ${st.s[n / 2 - 1]} et ${st.s[n / 2]} : (${st.s[n / 2 - 1]} + ${st.s[n / 2]}) ÷ 2 = ${mm}`}`, b: `rang ⌈${n} ÷ 4⌉ = ${Math.ceil(n / 4 - 1e-9)} : Q1 = ${st.q1}`, c: `rang ⌈3 × ${n} ÷ 4⌉ = ${Math.ceil(3 * n / 4 - 1e-9)} : Q3 = ${st.q3}`, d: `${st.q3} − ${st.q1} = ${e}` });
    return { titre: 'Les temps d’attente', consigne: 'Un magasin a relevé le temps d’attente en caisse (en minutes) de plusieurs clients. Range la série dans l’ordre croissant, puis donne la médiane, les quartiles et l’écart interquartile.', support: `<p class="tr-l"><b>Temps d’attente (min) :</b> ${v.join(' ; ')}</p>` + rep('a', 'Médiane', mm, 'min') + rep('b', 'Premier quartile Q1', fr(st.q1), 'min') + rep('c', 'Troisième quartile Q3', fr(st.q3), 'min') + rep('d', 'Écart interquartile', fr(e), 'min'), items,
      hints: ['Range les valeurs dans l’ordre croissant sur ton brouillon avant tout.', 'Médiane : valeur du milieu (ou moyenne des deux valeurs du milieu si l’effectif est pair).', 'Q1 : valeur de rang N ÷ 4 arrondi au rang supérieur. Q3 : rang 3 × N ÷ 4 arrondi au rang supérieur.'] };
  });

  /* e4 · étendue, écart interquartile, boîtes à moustaches : deux magasins */
  lv('c2e4', R => {
    const mk = (a, b) => { const mn = int(R, 1, 4), q1 = mn + int(R, a, b), md = q1 + int(R, 1, 2), q3 = md + int(R, a, b), mx = q3 + int(R, 1, b); return [mn, q1, md, q3, mx]; };
    let A, B, t = 0; do { A = mk(2, 3); B = mk(1, 2); t++; } while ((A[3] - A[1] === B[3] - B[1] || A[4] > 16 || B[4] > 16) && t < 200);
    const swap = R() < .5, rows = swap ? [{ nom: 'Magasin B', v: B }, { nom: 'Magasin A', v: A }] : [{ nom: 'Magasin A', v: A }, { nom: 'Magasin B', v: B }];
    const fig = SX.boxPlot({ rows, x0: 0, x1: 16, lab: 2, titre: 'jours', label: 'Boîtes à moustaches des délais de livraison des magasins A et B, sur un quadrillage' });
    const eA = A[4] - A[0], eB = B[4] - B[0], iA = A[3] - A[1], iB = B[3] - B[1], ch = ['Magasin A', 'Magasin B'], ok = iA < iB ? 0 : 1;
    const items = [num('a', eA, 0, fr(eA)), num('b', iA, 0, fr(iA), [{ v: eA, m: 'C’est l’étendue. L’écart interquartile est la largeur de la boîte : Q3 − Q1.' }]), num('c', eB, 0, fr(eB)), num('d', iB, 0, fr(iB), [{ v: eB, m: 'C’est l’étendue. L’écart interquartile est la largeur de la boîte : Q3 − Q1.' }]), qcm('e', ch, ok, ch[ok])];
    xs(items, { a: `${A[4]} − ${A[0]} = ${eA}`, b: `${A[3]} − ${A[1]} = ${iA}`, c: `${B[4]} − ${B[0]} = ${eB}`, d: `${B[3]} − ${B[1]} = ${iB}`, e: `l’écart interquartile de ${ch[ok]} est le plus petit (${Math.min(iA, iB)} contre ${Math.max(iA, iB)}) : ses délais sont les plus réguliers` });
    return { titre: 'Les délais de livraison', consigne: 'Deux magasins ont relevé leurs délais de livraison, en jours. Lis les boîtes à moustaches, puis calcule l’étendue et l’écart interquartile de chaque magasin.', support: fig + rep('a', 'Étendue du magasin A', fr(eA), 'jours') + rep('b', 'Écart interquartile du magasin A', fr(iA), 'jours') + rep('c', 'Étendue du magasin B', fr(eB), 'jours') + rep('d', 'Écart interquartile du magasin B', fr(iB), 'jours') + '<p class="tr-l">e. Quel magasin livre de façon plus régulière ? (écart interquartile le plus petit)</p>', items,
      hints: ['Le trait de gauche marque le minimum, celui de droite le maximum. La boîte va de Q1 à Q3.', 'Étendue = maximum − minimum. Écart interquartile = Q3 − Q1.', 'Plus l’écart interquartile est petit, plus les valeurs sont regroupées.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
