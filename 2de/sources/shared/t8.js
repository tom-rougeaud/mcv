/* Maths et MCV · 2de · chapitre 8 — Tableaux à double entrée : lire, compléter, fréquences (sur le total ou parmi un groupe), probabilités.
   Programme de seconde professionnelle : dénombrement à l’aide de tableaux à double entrée. Toutes les réponses sont calculées.
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd } = H;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const R6 = v => rnd(v, 6);
  /* effectifs des deux groupes (lignes) : leurs totaux et le total général donnent des pourcentages et des probabilités exacts */
  const GROUPES = [[20, 80], [80, 20], [50, 50], [25, 25], [10, 40], [40, 10]];
  const CTX = [
    { t: 'Une boutique (inventée) note le moment de la journée et le mode de paiement de ses clients.', g1: 'venus le matin', g2: 'venus l’après-midi', gs1: 'venu le matin', gs2: 'venu l’après-midi', v1: 'paient par carte', v2: 'paient en espèces', s1: 'paie par carte', s2: 'paie en espèces', R1: 'Matin', R2: 'Après-midi', C1: 'Carte', C2: 'Espèces' },
    { t: 'Une boutique (inventée) note le jour de passage et l’achat d’un article en promotion.', g1: 'venus le samedi', g2: 'venus le mardi', gs1: 'venu le samedi', gs2: 'venu le mardi', v1: 'achètent un article en promotion', v2: 'n’achètent pas d’article en promotion', s1: 'achète un article en promotion', s2: 'n’achète pas d’article en promotion', R1: 'Samedi', R2: 'Mardi', C1: 'Promo', C2: 'Pas de promo' },
    { t: 'Une boutique (inventée) note le rayon visité et si le client prend un sac.', g1: 'passés au rayon A', g2: 'passés au rayon B', gs1: 'passé au rayon A', gs2: 'passé au rayon B', v1: 'prennent un sac', v2: 'ne prennent pas de sac', s1: 'prend un sac', s2: 'ne prend pas de sac', R1: 'Rayon A', R2: 'Rayon B', C1: 'Avec sac', C2: 'Sans sac' }
  ];
  const mkTab = R => {
    const ctx = pick(R, CTX), [r1, r2] = pick(R, GROUPES), k11 = int(R, 2, r1 - 2), k21 = int(R, 2, r2 - 2);
    return { ctx, r1, r2, N: r1 + r2, k11, k12: r1 - k11, k21, k22: r2 - k21, cC: k11 + k21, cE: r1 - k11 + r2 - k21 };
  };
  const tabFull = (T) => table(['', T.ctx.C1, T.ctx.C2, 'Total'], [[T.ctx.R1, String(T.k11), String(T.k12), String(T.r1)], [T.ctx.R2, String(T.k21), String(T.k22), String(T.r2)], ['Total', String(T.cC), String(T.cE), String(T.N)]]);

  /* e1 · lire un tableau à double entrée (totaux donnés) */
  lv('c8e1', R => {
    const T = mkTab(R), c = T.ctx;
    const items = [num('a', T.k21, 0, fr(T.k21), [{ v: T.r2, m: 'C’est le total de la ligne. L’effectif demandé est au croisement de la ligne et de la colonne.' }]), num('b', T.r1, 0, fr(T.r1), [{ v: T.k11, m: 'C’est un seul effectif. Le total de la ligne est dans la colonne « Total ».' }]), num('c', T.cE, 0, fr(T.cE), [{ v: T.k12, m: 'C’est un seul effectif. Le total de la colonne est dans la ligne « Total ».' }]), num('d', T.N, 0, fr(T.N))];
    xs(items, { a: `ligne « ${c.R2} », colonne « ${c.C1} » : ${T.k21}`, b: `ligne « ${c.R1} », colonne « Total » : ${T.r1}`, c: `colonne « ${c.C2} », ligne « Total » : ${T.cE}`, d: `case en bas à droite : ${T.N}` });
    return { titre: 'Lire un tableau à double entrée', consigne: `${c.t} Voici le tableau des effectifs.`,
      support: tabFull(T) + rep('a', `Nombre de clients ${c.g2} qui ${c.v1}`, '', '') + rep('b', `Nombre total de clients ${c.g1}`, '', '') + rep('c', `Nombre total de clients qui ${c.v2}`, '', '') + rep('d', 'Nombre total de clients', '', ''), items,
      hints: ['Cherche la ligne puis la colonne : l’effectif est au croisement.', 'Le total d’une ligne est dans la dernière colonne.', 'Le total d’une colonne est dans la dernière ligne.', 'Le total général est dans la case en bas à droite.'] };
  });

  /* e2 · compléter un tableau (cases manquantes) */
  lv('c8e2', R => {
    const T = mkTab(R), c = T.ctx;
    const mq = table(['', T.ctx.C1, T.ctx.C2, 'Total'], [[c.R1, String(T.k11), 'a', String(T.r1)], [c.R2, 'b', 'c', String(T.r2)], ['Total', String(T.cC), 'd', 'e']]);
    const items = [num('a', T.k12, 0, fr(T.k12), [{ v: T.r1, m: 'C’est le total de la ligne. Retire l’effectif connu de la ligne.' }]), num('b', T.k21, 0, fr(T.k21), [{ v: T.cC, m: 'C’est le total de la colonne. Retire l’effectif connu de la colonne.' }]), num('c', T.k22, 0, fr(T.k22)), num('e', T.N, 0, fr(T.N), [])];
    xs(items, { a: `${T.r1} − ${T.k11} = ${T.k12}`, b: `${T.cC} − ${T.k11} = ${T.k21}`, c: `${T.r2} − ${T.k21} = ${T.k22}`, e: `${T.r1} + ${T.r2} = ${T.N}` });
    return { titre: 'Compléter un tableau', consigne: `${c.t} Certaines cases du tableau sont à compléter : les totaux des lignes et de la colonne « ${c.C1} » sont donnés.`,
      support: mq + rep('a', 'Case a', '', '') + rep('b', 'Case b', '', '') + rep('c', 'Case c', '', '') + rep('e', 'Total général (case e)', '', ''), items,
      hints: ['Case a : total de la ligne − effectif connu de la ligne.', 'Case b : total de la colonne − effectif connu de la colonne.', 'Case c : total de la ligne − case b.', 'Le total général est la somme des deux totaux de lignes.'] };
  });

  /* e3 · fréquences : sur le total ou parmi un groupe */
  lv('c8e3', R => {
    const T = mkTab(R), c = T.ctx;
    const f1 = R6(100 * T.k11 / T.N), f2 = R6(100 * T.k11 / T.r1), f3 = R6(100 * T.k21 / T.r2), ec = R6(Math.abs(f2 - f3));
    const items = [num('a', f1, 2, fr(f1) + ' %', [{ v: f2, m: 'Tu as divisé par le total de la ligne. Pour « parmi tous les clients », divise par le total général.' }]), num('b', f2, 2, fr(f2) + ' %', [{ v: f1, m: 'Tu as divisé par le total général. Pour « parmi les clients de cette ligne », divise par le total de la ligne.' }]), num('c', f3, 2, fr(f3) + ' %'), num('d', ec, 2, fr(ec) + ' points')];
    xs(items, { a: `${T.k11} ÷ ${T.N} = ${fr(R6(T.k11 / T.N))}, soit ${fr(f1)} %`, b: `${T.k11} ÷ ${T.r1} = ${fr(R6(T.k11 / T.r1))}, soit ${fr(f2)} %`, c: `${T.k21} ÷ ${T.r2} = ${fr(R6(T.k21 / T.r2))}, soit ${fr(f3)} %`, d: `${fr(Math.max(f2, f3))} − ${fr(Math.min(f2, f3))} = ${fr(ec)} points` });
    return { titre: 'Fréquences dans un tableau', consigne: `${c.t} Voici le tableau des effectifs.`,
      support: tabFull(T) + rep('a', `Pourcentage de tous les clients qui sont ${c.gs1.replace('venu', 'venus').replace('passé', 'passés')} et qui ${c.v1}`, '', '%') + rep('b', `Parmi les clients ${c.g1}, pourcentage qui ${c.v1}`, '', '%') + rep('c', `Parmi les clients ${c.g2}, pourcentage qui ${c.v1}`, '', '%') + rep('d', 'Écart entre les deux pourcentages b et c', '', 'points'), items,
      hints: ['Sur l’ensemble : effectif de la case ÷ total général, puis × 100.', '« Parmi » un groupe : effectif de la case ÷ total de ce groupe, puis × 100.', 'Même méthode avec l’autre groupe.', 'Écart = plus grand pourcentage − plus petit pourcentage.'] };
  });

  /* e4 · probabilité avec un tableau et comparaison de deux groupes */
  lv('c8e4', R => {
    let T = mkTab(R); while (Math.abs(100 * T.k11 / T.r1 - 100 * T.k21 / T.r2) < 1e-9) T = mkTab(R);
    const c = T.ctx, P1 = R6(T.k11 / T.N), P2 = R6(T.cC / T.N), P3 = R6(1 - P2), g1 = R6(100 * T.k11 / T.r1), g2 = R6(100 * T.k21 / T.r2);
    const ch = shuffle(R, [c.R1, c.R2]), best = g1 > g2 ? c.R1 : c.R2;
    const items = [num('a', P1, 2, fr(P1), [{ v: R6(100 * P1), m: 'C’est un pourcentage. Une probabilité est un nombre décimal entre 0 et 1.' }]), num('b', P2, 2, fr(P2)), num('c', P3, 2, fr(P3), [{ v: P2, m: 'C’est la probabilité de l’événement. Pour le contraire, calcule 1 − P.' }]), qcm('d', ch, ch.indexOf(best), best)];
    xs(items, { a: `${T.k11} ÷ ${T.N} = ${fr(P1)}`, b: `${T.cC} ÷ ${T.N} = ${fr(P2)}`, c: `1 − ${fr(P2)} = ${fr(P3)}`, d: `${T.k11} ÷ ${T.r1} = ${fr(g1)} % et ${T.k21} ÷ ${T.r2} = ${fr(g2)} % : le plus grand pourcentage est pour « ${best} »` });
    return { titre: 'Probabilité avec un tableau', consigne: `${c.t} On choisit un client au hasard parmi tous les clients du tableau : chaque client a la même chance d’être choisi.`,
      support: tabFull(T) + rep('a', `Probabilité de choisir un client ${c.gs1} qui ${c.s1} (nombre décimal)`, '', '') + rep('b', `Probabilité de choisir un client qui ${c.s1} (nombre décimal)`, '', '') + rep('c', `Probabilité de choisir un client qui ${c.s2} (nombre décimal)`, '', '') + `<p class="tr-l">d. Quel groupe a le plus grand pourcentage de clients qui ${c.v1} : « ${ch[0]} » ou « ${ch[1]} » ? ${ch.join(' ; ')}</p>`, items,
      hints: ['Probabilité = cas favorables ÷ total général.', 'Pour toute la colonne : total de la colonne ÷ total général.', 'Probabilité du contraire = 1 − P.', 'Calcule le pourcentage de chaque groupe (case ÷ total de la ligne) puis compare.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
