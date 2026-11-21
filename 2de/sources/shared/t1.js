/* Maths et MCV · 2de · chapitre 1 — Prix, marges et TVA : pourcentage d’une quantité, coefficient multiplicateur, taux d’évolution,
   prix HT, TVA et prix TTC, marge, taux de marge et taux de marque. Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées.
   Le niveau (niv) n’est plus utilisé : les trois ids id, id + 'a', id + 'd' donnent le même exercice. */
(function (root) {
  'use strict';
  const { DEP, TR, H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd, svg, T } = H;
  const pr = v => { const r = rnd(v, 2); return Number.isInteger(r) ? fr(r, 0) : fr(r, 2); };      // prix : entier ou deux décimales
  const e2 = v => fr(rnd(v, 2), 2);                                                                  // réponse en euros : deux décimales
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + fr(Math.abs(rnd(v, 1)));                      // taux signé
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const cap = s => s[0].toUpperCase() + s.slice(1);

  /* e1 · Prendre un pourcentage : les remises d’une boutique */
  lv('c1e1', R => {
    const ART = [['le jean', [40, 50, 60, 80]], ['le pull', [30, 45, 60]], ['la veste', [80, 100, 120]], ['la casquette', [20, 25, 40]], ['les baskets', [50, 60, 90]], ['le sac', [35, 40, 70]]];
    let rows;
    for (let t = 0; t < 200; t++) {
      const arts = shuffle(R, ART).slice(0, 3); rows = arts.map(([n, ps]) => { const x = pick(R, ps), p = pick(R, [10, 15, 20, 25, 30, 40, 50]); return { n, x, p, v: x * p / 100 }; });
      const mx = Math.max(...rows.map(r => r.v)); if (rows.filter(r => r.v === mx).length === 1) break;
    }
    const best = rows.indexOf(rows.reduce((a, b) => (b.v > a.v ? b : a))), names = rows.map(r => r.n);
    const items = rows.map((r, i) => num('abc'[i], r.v, 2, e2(r.v), [{ v: r.p, m: 'Tu as recopié le pourcentage. Calcule le pourcentage du prix : multiplie le prix par le pourcentage écrit en décimal.' }, { v: r.x - r.v, m: 'Tu as calculé le prix après la remise. Ici, on demande le montant de la remise.' }]));
    items.push(qcm('d', names.map(cap), best, cap(names[best])));
    xs(items, { a: `${rows[0].x} × ${fr(rows[0].p / 100)} = ${e2(rows[0].v)} €`, b: `${rows[1].x} × ${fr(rows[1].p / 100)} = ${e2(rows[1].v)} €`, c: `${rows[2].x} × ${fr(rows[2].p / 100)} = ${e2(rows[2].v)} €`, d: `les remises valent ${rows.map(r => e2(r.v) + ' €').join(', ')} : la plus grande est celle de ${names[best]}` });
    const tab = table(['Article', 'Prix avant remise', 'Remise'], rows.map(r => [cap(r.n), pr(r.x) + ' €', r.p + ' %']));
    return { titre: 'Les remises du magasin', consigne: 'Une boutique affiche trois remises. Calcule le montant de chaque remise, en euros.', support: tab + rows.map((r, i) => rep('abc'[i], `Remise sur ${r.n}`, e2(r.v), '€')).join('') + `<p class="tr-l">d. Quelle remise est la plus grande, en euros ?</p>`, items,
      hints: ['Remise = prix × pourcentage ÷ 100. Par exemple, 20 % de 60 € : 60 × 0,20.', 'Compare les trois montants en euros, pas les pourcentages.'] };
  });

  /* e2 · Le coefficient multiplicateur : des étiquettes de soldes et de hausses */
  lv('c1e2', R => {
    const [n1, x1, t1] = pick(R, [['un manteau', 120, 20], ['une paire de baskets', 80, 25], ['un sac à dos', 60, 35], ['un sweat', 45, 20], ['une veste', 250, 12]]);
    const [n2, x2, t2] = pick(R, [['un jeu vidéo', 60, 5], ['un casque audio', 80, 15], ['un abonnement', 20, 10], ['une console', 300, 5], ['une montre', 150, 20]]);
    const k1 = 1 - t1 / 100, k2 = 1 + t2 / 100, v1 = x1 * k1, v2 = x2 * k2;
    const [kq, lab] = pick(R, [[0.9, 'baisse de 10 %'], [1.15, 'hausse de 15 %'], [0.75, 'baisse de 25 %'], [1.4, 'hausse de 40 %']]);
    const wrong = lab.startsWith('baisse') ? ['hausse de ' + lab.slice(11), 'baisse de ' + fr(rnd(kq * 100, 0)) + ' %'] : ['baisse de ' + lab.slice(11), 'hausse de ' + fr(rnd(kq * 100, 0)) + ' %'];
    const ch = shuffle(R, [lab, ...wrong]), ok = ch.indexOf(lab);
    const items = [num('a', k1, 2, fr(k1), [{ v: t1, m: 'Tu as recopié le pourcentage. Pour une baisse, le coefficient est 1 − t ÷ 100.' }, { v: 1 + t1 / 100, m: 'C’est le coefficient d’une hausse. Ici, c’est une baisse : 1 − t ÷ 100.' }]), num('b', v1, 2, e2(v1), [{ v: x1 * t1 / 100, m: 'Tu as calculé le montant de la baisse. Pour le nouveau prix, multiplie le prix de départ par le coefficient.' }]),
      num('c', k2, 2, fr(k2), [{ v: t2, m: 'Tu as recopié le pourcentage. Pour une hausse, le coefficient est 1 + t ÷ 100.' }]), num('d', v2, 2, e2(v2)), qcm('e', ch, ok, lab)];
    xs(items, { a: `1 − ${t1} ÷ 100 = 1 − ${fr(t1 / 100)} = ${fr(k1)}`, b: `${x1} × ${fr(k1)} = ${e2(v1)} €`, c: `1 + ${t2} ÷ 100 = 1 + ${fr(t2 / 100)} = ${fr(k2)}`, d: `${x2} × ${fr(k2)} = ${e2(v2)} €`, e: `${fr(kq)} ${kq < 1 ? 'est plus petit que 1 : c’est une baisse' : 'est plus grand que 1 : c’est une hausse'} ; ${fr(kq)} = 1 ${kq < 1 ? '−' : '+'} ${fr(Math.abs(kq - 1))} : ${lab}` });
    const tab = table(['Article', 'Prix de départ', 'Évolution'], [[cap(n1), x1 + ' €', 'baisse de ' + t1 + ' %'], [cap(n2), x2 + ' €', 'hausse de ' + t2 + ' %']]);
    return { titre: 'Soldes et hausses de prix', consigne: 'Un magasin modifie le prix de deux articles. Pour chacun, écris le coefficient multiplicateur, puis calcule le nouveau prix.', support: tab + rep('a', `Coefficient pour ${n1}`, fr(k1)) + rep('b', `Nouveau prix de ${n1}`, e2(v1), '€') + rep('c', `Coefficient pour ${n2}`, fr(k2)) + rep('d', `Nouveau prix de ${n2}`, e2(v2), '€') + `<p class="tr-l">e. Un coefficient multiplicateur de ${fr(kq)} correspond à une :</p>`, items,
      hints: ['Baisse de t % : coefficient 1 − t ÷ 100. Hausse de t % : coefficient 1 + t ÷ 100.', 'Nouveau prix = prix de départ × coefficient.', 'Un coefficient plus petit que 1 est une baisse, plus grand que 1 une hausse.'] };
  });

  /* e3 · Taux d’évolution : la fréquentation d’un magasin, mois par mois */
  lv('c1e3', R => {
    const CM = [[0.8, 1.25], [1.25, 0.8], [1.2, 0.9], [0.9, 1.2], [1.1, 1.1], [0.9, 0.9], [1.5, 0.8], [0.75, 1.2], [1.2, 1.25], [0.8, 0.75]];
    let c = pick(R, CM), v0, tries = 0;
    do { v0 = pick(R, [200, 400, 500, 800, 1000, 300, 600]); tries++; } while (!(Number.isInteger(v0 * c[0]) && Number.isInteger(v0 * c[0] * c[1])) && tries < 50);
    const v1 = Math.round(v0 * c[0]), v2 = Math.round(v1 * c[1]), t1 = rnd((c[0] - 1) * 100, 1), t2 = rnd((c[1] - 1) * 100, 1), kg = rnd(c[0] * c[1], 2), tg = rnd((kg - 1) * 100, 1);
    const items = [num('a', t1, 1, sgn(t1), [{ v: v1 - v0, m: 'C’est la variation en visiteurs. Divise-la par la valeur de départ pour obtenir le taux.' }, { v: -t1, m: 'Le signe est inversé : une augmentation donne un taux positif, une baisse un taux négatif.' }]), num('b', t2, 1, sgn(t2), [{ v: v2 - v1, m: 'C’est la variation en visiteurs. Divise-la par la valeur de départ (celle de février).' }]),
      num('c', kg, 2, fr(kg), [{ v: rnd(1 + (t1 + t2) / 100, 2), m: 'Tu as additionné les deux taux. Pour deux évolutions de suite, on multiplie les deux coefficients.' }]), num('d', tg, 1, sgn(tg), [{ v: rnd(t1 + t2, 1), m: 'Les taux ne s’additionnent pas. Calcule le taux global à partir du coefficient global.' }])];
    xs(items, { a: `(${v1} − ${v0}) ÷ ${v0} = ${fr(rnd((v1 - v0) / v0, 3))}, soit ${sgn(t1)} %`, b: `(${v2} − ${v1}) ÷ ${v1} = ${fr(rnd((v2 - v1) / v1, 3))}, soit ${sgn(t2)} %`, c: `${fr(c[0])} × ${fr(c[1])} = ${fr(kg)}`, d: `${fr(kg)} − 1 = ${fr(rnd(kg - 1, 2))}, soit ${sgn(tg)} %` });
    const tab = table(['Mois', 'Janvier', 'Février', 'Mars'], [['Visiteurs du magasin', String(v0), String(v1), String(v2)]]);
    return { titre: 'La fréquentation du magasin', consigne: 'Un magasin compte ses visiteurs. Calcule les taux d’évolution, avec leur signe (+ pour une hausse, − pour une baisse), puis le coefficient et le taux entre janvier et mars.', support: tab + rep('a', 'Taux d’évolution de janvier à février', sgn(t1), '%') + rep('b', 'Taux d’évolution de février à mars', sgn(t2), '%') + rep('c', 'Coefficient multiplicateur global, de janvier à mars', fr(kg)) + rep('d', 'Taux d’évolution global, de janvier à mars', sgn(tg), '%'), items,
      hints: ['Taux d’évolution = (valeur d’arrivée − valeur de départ) ÷ valeur de départ.', 'Coefficient global = coefficient de janvier à février × coefficient de février à mars.', 'Taux global = coefficient global − 1, en pourcentage.'] };
  });

  /* e4 · Prix HT, TVA et prix TTC : une facture de boutique */
  lv('c1e4', R => {
    const L1 = pick(R, [20, 30, 40, 60]), [n2, p2] = pick(R, [['Coque de téléphone', 25], ['Câble de chargement', 15], ['Écouteurs', 50], ['Chargeur', 30]]), [n3, h3] = pick(R, [['Menu étudiant', 8], ['Menu du jour', 12], ['Sandwich et boisson', 6], ['Petit-déjeuner', 5]]);
    const tva1 = L1 * 5.5 / 100, ttc1 = L1 + tva1, ttc2 = p2 * 1.2, ttc3 = h3 * 1.1;
    const ch = ['5,5 %', '10 %', '20 %'];
    const items = [num('a', tva1, 2, e2(tva1), [{ v: ttc1, m: 'C’est le prix TTC. Ici, on demande seulement la TVA : le prix HT multiplié par 5,5 %.' }]), num('b', ttc1, 2, e2(ttc1), [{ v: tva1, m: 'C’est la TVA seule. Le prix TTC, c’est le prix HT plus la TVA.' }]),
      num('c', p2, 2, e2(p2), [{ v: rnd(ttc2 * 0.8, 2), m: 'Tu as retiré 20 % du prix TTC. Pour retrouver le HT, divise le prix TTC par 1,2.' }]), qcm('d', ch, 1, '10 %')];
    xs(items, { a: `${L1} × 0,055 = ${e2(tva1)} €`, b: `${L1} + ${e2(tva1)} = ${e2(ttc1)} €`, c: `${e2(ttc2)} ÷ 1,2 = ${e2(p2)} €`, d: `${e2(ttc3)} − ${e2(h3)} = ${e2(ttc3 - h3)} ; ${e2(ttc3 - h3)} ÷ ${e2(h3)} = ${fr(rnd((ttc3 - h3) / h3, 2))} : taux de 10 %` });
    const tab = `<table class="dt tcx dt-sm"><thead><tr><th>Article</th><th>Prix HT</th><th>Taux de TVA</th><th>Prix TTC</th></tr></thead><tbody><tr><th>Livre</th><td>${L1} €</td><td>5,5 %</td><td>à calculer</td></tr><tr><th>${n2}</th><td>à calculer</td><td>20 %</td><td>${e2(ttc2)} €</td></tr><tr><th>${n3} (sur place)</th><td>${e2(h3)} €</td><td>à trouver</td><td>${e2(ttc3)} €</td></tr></tbody></table>`;
    return { titre: 'La facture d’une boutique', consigne: 'Complète les prix et les taux de TVA du tableau.', support: tab + rep('a', 'Montant de la TVA sur le livre', e2(tva1), '€') + rep('b', 'Prix TTC du livre', e2(ttc1), '€') + rep('c', `Prix HT de l’article « ${n2.toLowerCase()} »`, e2(p2), '€') + `<p class="tr-l">d. Taux de TVA appliqué à « ${n3.toLowerCase()} » :</p>`, items,
      hints: ['TVA = prix HT × taux ÷ 100. Prix TTC = prix HT + TVA.', 'Pour retrouver le prix HT : prix TTC ÷ (1 + taux). Avec 20 %, on divise par 1,2.', 'Taux = TVA ÷ prix HT. Les taux courants sont 5,5 %, 10 % et 20 %.'] };
  });

  /* e5 · La marge, le taux de marge, le taux de marque : une étiquette */
  lv('c1e5', R => {
    const [n, a, b] = pick(R, [['une gourde', 20, 25], ['une veste', 40, 50], ['un sac', 60, 75], ['une paire de baskets', 50, 80], ['une coque', 5, 8], ['un jeu de société', 24, 30], ['un casque', 40, 50]]);
    const m = b - a, tm = m * 100 / a, tq = m * 100 / b;
    const items = [num('a', m, 2, e2(m), [{ v: b, m: 'C’est le prix de vente. La marge est la différence entre le prix de vente HT et le coût d’achat HT.' }]), num('b', tm, 1, fr(rnd(tm, 1)), [{ v: rnd(tq, 1), m: 'C’est le taux de marque (marge ÷ prix de vente). Le taux de marge se calcule en divisant par le coût d’achat.' }]),
      num('c', tq, 1, fr(rnd(tq, 1)), [{ v: rnd(tm, 1), m: 'C’est le taux de marge (marge ÷ coût d’achat). Le taux de marque se calcule en divisant par le prix de vente HT.' }]), qcm('d', ['le taux de marge', 'le taux de marque', 'ils sont égaux'], 0, 'le taux de marge')];
    const arr = x => (Number.isInteger(rnd(x, 1)) ? fr(rnd(x, 1), 0) : fr(rnd(x, 1), 1));
    xs(items, { a: `${pr(b)} − ${pr(a)} = ${e2(m)} €`, b: `${e2(m)} ÷ ${pr(a)} = ${fr(rnd(m / a, 3))}, soit ${arr(tm)} %`, c: `${e2(m)} ÷ ${pr(b)} = ${fr(rnd(m / b, 3))}, soit ${arr(tq)} %`, d: `${arr(tm)} % est plus grand que ${arr(tq)} % : on divise la même marge par un nombre plus petit (le coût d’achat)` });
    const tab = table(['Article', 'Coût d’achat HT', 'Prix de vente HT'], [[cap(n), pr(a) + ' €', pr(b) + ' €']]);
    return { titre: 'La marge d’un article', consigne: `Un magasin achète ${n} et la revend. Calcule la marge, le taux de marge et le taux de marque.`, support: tab + rep('a', 'Marge', e2(m), '€') + rep('b', 'Taux de marge', arr(tm), '%') + rep('c', 'Taux de marque', arr(tq), '%') + `<p class="tr-l">d. Lequel des deux taux est le plus grand ?</p>`, items,
      hints: ['Marge = prix de vente HT − coût d’achat HT.', 'Taux de marge = marge ÷ coût d’achat. Taux de marque = marge ÷ prix de vente HT.', 'Pour comparer, regarde par quel nombre on divise la marge dans chaque cas.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
