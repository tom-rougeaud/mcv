/* Maths et MCV · 2de · chapitre 6 — Fluctuation et probabilités : fréquence d’un échantillon, fluctuation, probabilité, événement contraire.
   Les échantillons sont tirés par simulation (graine fixe dans le manuel, nouveau tirage dans l’appli) ; toutes les réponses sont calculées sur ces tirages.
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd } = H;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  /* tailles d’échantillon dont la fréquence s’écrit exactement en pourcentage entier */
  const NS = [20, 25, 50, 100];
  const sim = (R, n, p) => { let k = 0; for (let i = 0; i < n; i++) if (R() < p) k++; return k; };

  /* e1 · fréquence d’un échantillon */
  lv('c6e1', R => {
    const [qui, evt, lieu] = pick(R, [['clients', 'prennent un sac en papier', 'Une boutique (inventée) interroge'], ['clients', 'paient avec la carte', 'Une boutique (inventée) interroge'], ['visiteurs', 'repartent avec un échantillon', 'Un stand (inventé) accueille'], ['clients', 'achètent un article en promotion', 'Une boutique (inventée) observe']]);
    const n = pick(R, NS), k = int(R, 3, Math.floor(n * .7)), n2 = pick(R, NS.filter(x => x !== n)), k2 = int(R, 3, Math.floor(n2 * .7));
    const f = rnd(k / n, 6), f2 = rnd(k2 / n2, 6), pc = rnd(100 * k / n, 6), pc2 = rnd(100 * k2 / n2, 6);
    const kk = int(R, 2, 9), nn = pick(R, [20, 100, 200]), ff = rnd(kk * 5 / 100, 6), eff = rnd(ff * nn, 6);
    const items = [num('a', rnd(f, 3), 2, fr(rnd(f, 2)), [{ v: k, m: 'C’est l’effectif. La fréquence est l’effectif divisé par la taille de l’échantillon.' }, { v: pc, m: 'C’est le pourcentage. On demande la fréquence écrite en nombre décimal.' }]), num('b', pc, 0, fr(pc) + ' %', [{ v: f, m: 'C’est la fréquence en nombre décimal. Multiplie-la par 100 pour l’écrire en pourcentage.' }]), num('c', pc2, 0, fr(pc2) + ' %')];
    const ee = num('d', eff, 0, fr(eff), [{ v: ff, m: 'C’est la fréquence. Multiplie-la par la taille de l’échantillon.' }]);
    xs([items[0], items[1], items[2], ee], { a: `${k} ÷ ${n} = ${fr(f)}`, b: `${fr(f)} × 100 = ${fr(pc)} %`, c: `${k2} ÷ ${n2} = ${fr(f2)}, soit ${fr(pc2)} %`, d: `${fr(ff)} × ${nn} = ${fr(eff)}` });
    return { titre: 'Fréquence d’un échantillon', consigne: `${lieu} deux groupes de ${qui} et note combien ${evt}. Premier groupe : <b>${k}</b> sur <b>${n}</b>. Deuxième groupe : <b>${k2}</b> sur <b>${n2}</b>.`,
      support: rep('a', 'Fréquence du premier groupe (nombre décimal)', '', '') + rep('b', 'Fréquence du premier groupe en pourcentage', '', '%') + rep('c', 'Fréquence du deuxième groupe en pourcentage', '', '%') + `<p class="tr-l">d. Dans un troisième groupe de ${nn} ${qui}, la fréquence est ${fr(ff)}. Combien de personnes ${evt} ? ${tb('d', '', 16)}</p>`, items: [items[0], items[1], items[2], ee],
      hints: ['Fréquence = effectif ÷ taille de l’échantillon (n).', 'Pour passer à un pourcentage, multiplie par 100.', 'Même méthode avec le deuxième groupe.', 'Effectif = fréquence × taille de l’échantillon.'] };
  });

  /* e2 · fluctuation d’échantillonnage : six échantillons simulés */
  lv('c6e2', R => {
    const n = pick(R, NS), p = pick(R, [.3, .4, .5, .6]), K = [1, 2, 3, 4, 5, 6].map(() => sim(R, n, p));
    let guard = 0; while (new Set(K).size < 4 && guard++ < 20) K.splice(0, K.length, ...[1, 2, 3, 4, 5, 6].map(() => sim(R, n, p)));
    const F = K.map(k => rnd(100 * k / n, 6)), lo = Math.min(...F), hi = Math.max(...F), et = hi - lo, ii = F.indexOf(lo), jj = F.indexOf(hi);
    const [ev, nom, un] = pick(R, [['prennent un sac', 'groupes de clients', 'groupe'], ['achètent un article en promotion', 'lots de clients', 'lot'], ['utilisent un bon de réduction', 'séries de clients', 'série']]);
    const ch = shuffle(R, ['plus petite', 'plus grande', 'identique']);
    const items = [num('a', lo, 0, fr(lo) + ' %'), num('b', hi, 0, fr(hi) + ' %'), num('c', et, 0, fr(et) + ' points', [{ v: hi, m: 'C’est la plus grande fréquence. L’étendue est la différence entre la plus grande et la plus petite.' }]), qcm('d', ch, ch.indexOf('plus petite'), 'plus petite')];
    xs(items, { a: `fréquences : ${F.map(x => fr(x) + ' %').join(' ; ')}. La plus petite est ${fr(lo)} %`, b: `la plus grande est ${fr(hi)} %`, c: `${fr(hi)} − ${fr(lo)} = ${fr(et)} points`, d: 'avec des échantillons plus grands, les fréquences sont plus proches les unes des autres : la fluctuation est plus petite' });
    return { titre: 'Fluctuation d’échantillonnage', consigne: `Une boutique (inventée) observe six ${nom} de ${n} clients. Pour chaque ${un}, elle note combien de clients ${ev}. Fréquence = effectif ÷ ${n}, écrite en pourcentage.`,
      support: table(['Échantillon', '1', '2', '3', '4', '5', '6'], [['Effectif', ...K.map(String)], ['Fréquence (%)', ...F.map(x => fr(x))]]) + rep('a', 'Plus petite fréquence', '', '%') + rep('b', 'Plus grande fréquence', '', '%') + rep('c', 'Étendue des fréquences (plus grande − plus petite)', '', 'points') + `<p class="tr-l">d. Avec des échantillons de taille plus grande, la fluctuation des fréquences est en général : ${ch.join(' ; ')}</p>`, items,
      hints: ['Lis la ligne « Fréquence (%) » du tableau.', 'La plus grande fréquence est la valeur la plus élevée de la ligne.', 'Étendue = plus grande valeur − plus petite valeur.', 'Quand la taille de l’échantillon augmente, les fréquences se resserrent autour de la même valeur.'] };
  });

  /* e3 · probabilité dans une situation d’équiprobabilité */
  lv('c6e3', R => {
    const [nom, evt] = pick(R, [['tickets de tombola', 'un ticket gagnant'], ['cartes de fidélité', 'une carte « remise 10 % »'], ['bons de réduction', 'un bon de 5 €'], ['coupons de la boîte du magasin', 'un coupon gagnant']]);
    const N = pick(R, [20, 25, 50, 100]), G = int(R, 2, Math.floor(N * .4)), P = rnd(G / N, 6), pc = rnd(100 * G / N, 6);
    const N2 = pick(R, [10, 20, 50, 100]), p2 = pick(R, [.1, .2, .3, .4, .5].filter(v => Number.isInteger(rnd(v * N2, 6)))), g2 = rnd(p2 * N2, 6);
    const sh = shuffle(R, ['0,4', '0', '1,3', '1']);
    const items = [num('a', rnd(P, 2), 2, fr(rnd(P, 2)), [{ v: G, m: 'C’est le nombre de cas favorables. Divise-le par le nombre total.' }, { v: pc, m: 'C’est un pourcentage. Une probabilité est un nombre décimal entre 0 et 1.' }]), num('b', pc, 0, fr(pc) + ' %'), num('c', g2, 0, fr(g2), [{ v: p2, m: 'C’est la probabilité. Multiplie-la par le nombre total.' }]), qcm('d', sh, sh.indexOf('1,3'), '1,3')];
    xs(items, { a: `${G} ÷ ${N} = ${fr(P)}`, b: `${fr(P)} × 100 = ${fr(pc)} %`, c: `${fr(p2)} × ${N2} = ${fr(g2)}`, d: 'une probabilité est toujours comprise entre 0 et 1 : 1,3 est impossible' });
    return { titre: 'Probabilité d’un événement', consigne: `Une boîte contient <b>${N}</b> ${nom}, dont <b>${G}</b> sont gagnants (${evt}). On en tire un au hasard : tous ont la même chance d’être tirés. On note A l’événement « tirer ${evt} ».`,
      support: rep('a', 'Probabilité de A (nombre décimal)', '', '') + rep('b', 'Probabilité de A en pourcentage', '', '%') + `<p class="tr-l">c. Dans une autre boîte de ${N2} ${nom}, la probabilité de tirer ${evt} est ${fr(p2)}. Combien y a-t-il de ${nom} gagnants ? ${tb('c', '', 16)}</p><p class="tr-l">d. Parmi ces nombres, lequel ne peut pas être une probabilité ? ${sh.join(' ; ')}</p>`, items,
      hints: ['P(A) = nombre de cas favorables ÷ nombre de cas possibles.', 'Multiplie par 100 pour écrire un pourcentage.', 'Nombre de cas favorables = probabilité × nombre total.', 'Une probabilité est un nombre compris entre 0 et 1.'] };
  });

  /* e4 · événement contraire et prévision */
  lv('c6e4', R => {
    const [evt, contr] = pick(R, [['gagner un lot', 'ne pas gagner de lot'], ['payer par carte', 'ne pas payer par carte'], ['reprendre une pochette cadeau', 'ne pas reprendre de pochette cadeau'], ['arriver avant midi', 'ne pas arriver avant midi']]);
    const p = pick(R, [.1, .15, .2, .25, .3, .35, .4, .6]), q = rnd(1 - p, 2);
    const pp = pick(R, [10, 20, 25, 30, 40, 5, 15]), qq = 100 - pp;
    const pr = pick(R, [.1, .2, .25, .4, .5]), n = pick(R, [100, 200, 300, 400]), prev = rnd(pr * n, 6);
    const nn = pick(R, [100, 200, 250, 500]), kk = int(R, 8, Math.floor(nn * .4)), ff = rnd(100 * kk / nn, 6);
    const items = [num('a', q, 2, fr(q), [{ v: p, m: 'C’est P(A). Pour l’événement contraire, calcule 1 − P(A).' }]), num('b', qq, 0, fr(qq) + ' %'), num('c', prev, 0, fr(prev), [{ v: pr, m: 'C’est la probabilité. Multiplie-la par le nombre de clients.' }]), num('d', ff, 1, fr(ff) + ' %', [{ v: kk, m: 'C’est l’effectif. Divise par le nombre de tirages puis multiplie par 100.' }])];
    xs(items, { a: `1 − ${fr(p)} = ${fr(q)}`, b: `100 − ${pp} = ${qq} %`, c: `${fr(pr)} × ${n} = ${fr(prev)}`, d: `${kk} ÷ ${nn} = ${fr(kk / nn)}, soit ${fr(ff)} %` });
    return { titre: 'Événement contraire', consigne: `Un magasin (inventé) fait un jeu en caisse. On note A l’événement « ${evt} ». L’événement contraire de A est « ${contr} ». La probabilité de A est <b>${fr(p)}</b>.`,
      support: rep('a', 'Probabilité de l’événement contraire', '', '') + `<p class="tr-l">b. Un autre jeu a une probabilité de ${pp} % d’être gagné. Quelle est la probabilité, en pourcentage, de ne pas gagner ? ${tb('b', '', 16)} %</p><p class="tr-l">c. La probabilité d’un client de payer par carte est ${fr(pr)}. Sur ${n} clients, combien paieront par carte environ ? ${tb('c', '', 16)}</p><p class="tr-l">d. Sur ${nn} tirages simulés, l’événement A arrive ${kk} fois. Quelle est la fréquence de A, en pourcentage ? ${tb('d', '', 16)} %</p>`, items,
      hints: ['P(contraire) = 1 − P(A).', 'En pourcentage : 100 % − pourcentage de A.', 'Effectif prévu = probabilité × nombre de clients.', 'Fréquence = effectif ÷ nombre de tirages, puis × 100.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
