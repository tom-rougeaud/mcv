/* Maths et MCV · 2de · chapitre 4 — Réductions, factures et intérêts : réductions successives, devis et facture (HT, TVA, TTC, acompte), intérêt simple.
   Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées. Les boutiques et les taux sont inventés. Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd } = H;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const e2 = v => fr(rnd(v, 2), 2), pr = v => { const r = rnd(v, 2); return Number.isInteger(r) ? fr(r, 0) : fr(r, 2); };
  const fk = v => fr(rnd(v, 4), 4).replace(/0+$/, '').replace(/,$/, ''), cap = s => s[0].toUpperCase() + s.slice(1);

  /* e1 · deux réductions successives */
  lv('c4e1', R => {
    const [art, P] = pick(R, [['un manteau', 200], ['des baskets', 80], ['un blouson', 120], ['un sac', 50], ['une veste', 150], ['un jean', 100], ['un pull', 60]]);
    const r1 = pick(R, [10, 20, 25, 30, 40, 50]), r2 = pick(R, [10, 20, 25, 50]), k1 = (100 - r1) / 100, k2 = (100 - r2) / 100;
    const p1 = rnd(P * k1, 4), p2 = rnd(p1 * k2, 4), k = rnd(k1 * k2, 6), tot = rnd((1 - k) * 100, 4);
    const chs = shuffle(R, ['plus bas', 'identique', 'plus haut']);
    const items = [num('a', p1, 2, pr(p1), [{ v: P * r1 / 100, m: 'C’est le montant de la remise. On demande le prix après la remise : retire-le du prix de départ.' }]), num('b', p2, 2, pr(p2), [{ v: P * (1 - (r1 + r2) / 100), m: 'La deuxième remise s’applique au prix déjà réduit, pas au prix de départ.' }]), num('c', k, 4, fk(k), [{ v: k1 + k2, m: 'Pour deux évolutions successives, on multiplie les coefficients (on ne les additionne pas).' }]), num('d', tot, 2, fr(tot), [{ v: r1 + r2, m: 'Les remises ne s’additionnent pas : la deuxième porte sur un prix plus petit.' }]), qcm('e', chs, chs.indexOf('plus bas'), 'plus bas')];
    xs(items, { a: `${P} × ${fr(k1)} = ${pr(p1)} €`, b: `${pr(p1)} × ${fr(k2)} = ${pr(p2)} €`, c: `${fr(k1)} × ${fr(k2)} = ${fr(k)}`, d: `1 − ${fr(k)} = ${fr(rnd(1 - k, 6))}, soit ${fr(tot)} % de baisse`, e: `une remise unique de ${r1 + r2} % donnerait ${pr(P * (1 - (r1 + r2) / 100))} €, ce qui est moins que ${pr(p2)} €` });
    return { titre: 'Deux remises à la suite', consigne: `Une boutique (inventée) vend ${art} ${P} €. Elle applique une première remise de ${r1} %, puis une deuxième remise de ${r2} % sur le prix déjà réduit.`, support: rep('a', 'Prix après la première remise', pr(p1), '€') + rep('b', 'Prix après la deuxième remise', pr(p2), '€') + rep('c', 'Coefficient multiplicateur global', fk(k), '', 12) + rep('d', 'Pourcentage de baisse total', fr(tot), '%', 12) + `<p class="tr-l">e. Une remise unique de ${r1 + r2} % donnerait un prix … que les deux remises successives :</p>`, items,
      hints: ['Prix après une remise de r % : prix × (1 − r ÷ 100).', 'La deuxième remise s’applique au prix obtenu en a.', 'Deux évolutions successives : on multiplie les coefficients.', 'Baisse totale = (1 − coefficient global) × 100.', 'Compare avec ce que donnerait une remise de r₁ + r₂ en une fois.'] };
  });

  /* e2 · facture : quantité × prix, total HT, TVA, TTC, acompte */
  lv('c4e2', R => {
    const L = shuffle(R, [['présentoirs', [12, 15, 18, 20, 25]], ['sacs en papier (lot)', [8, 10, 12, 15]], ['étiquettes (rouleau)', [4, 5, 6, 8]], ['cintres (lot)', [6, 9, 10, 12]], ['affiches', [3, 4, 5, 6]], ['paniers', [10, 14, 16, 20]]]).slice(0, 3);
    const rows = L.map(([n, ps]) => ({ n, q: int(R, 2, 8), pu: pick(R, ps) })), tot = rows.map(r => r.q * r.pu), ht = tot.reduce((a, b) => a + b, 0), tva = ht * .2, ttc = ht + tva, ac = pick(R, [20, 30, 40]), acm = ttc * ac / 100, reste = ttc - acm;
    const items = [num('a', ht, 2, pr(ht), [{ v: rows.reduce((a, r) => a + r.pu, 0), m: 'Chaque ligne se calcule avec quantité × prix unitaire, avant d’additionner.' }]), num('b', tva, 2, e2(tva), [{ v: ttc, m: 'C’est le total TTC. La TVA vaut 20 % du total HT.' }]), num('c', ttc, 2, e2(ttc)), num('d', reste, 2, e2(reste), [{ v: acm, m: 'C’est le montant de l’acompte. Le reste à payer est le total TTC moins l’acompte.' }])];
    xs(items, { a: rows.map((r, i) => `${r.q} × ${pr(r.pu)} = ${pr(tot[i])}`).join(' ; ') + ` ; total HT : ${tot.map(pr).join(' + ')} = ${pr(ht)} €`, b: `${pr(ht)} × 0,2 = ${e2(tva)} €`, c: `${pr(ht)} + ${e2(tva)} = ${e2(ttc)} €`, d: `acompte : ${e2(ttc)} × ${fr(ac / 100)} = ${e2(acm)} € ; reste : ${e2(ttc)} − ${e2(acm)} = ${e2(reste)} €` });
    const tb2 = table(['Désignation', 'Quantité', 'Prix unitaire HT'], rows.map(r => [cap(r.n), String(r.q), `${pr(r.pu)} €`]));
    return { titre: 'Une facture à compléter', consigne: `Une boutique (inventée) établit un devis. La TVA est de 20 %. Le client verse un acompte de ${ac} % du total TTC à la commande.`, support: tb2 + rep('a', 'Total HT', pr(ht), '€') + rep('b', 'Montant de la TVA', e2(tva), '€') + rep('c', 'Total TTC', e2(ttc), '€') + rep('d', 'Reste à payer après l’acompte', e2(reste), '€'), items,
      hints: ['Pour chaque ligne : quantité × prix unitaire HT. Puis additionne les lignes.', 'TVA = total HT × 0,2.', 'Total TTC = total HT + TVA (ou total HT × 1,2).', 'Acompte = total TTC × pourcentage ; reste = total TTC − acompte.'] };
  });

  /* e3 · intérêt simple */
  lv('c4e3', R => {
    const C = pick(R, [500, 800, 1000, 1200, 1500, 2000, 2500, 3000]), t = pick(R, [1, 2, 3, 4, 5]), n = int(R, 2, 6), ia = C * t / 100, it = ia * n, fin = C + it, cible = ia * int(R, 2, 6), nn = cible / ia;
    const items = [num('a', ia, 2, pr(ia), [{ v: t, m: 'C’est le taux. L’intérêt d’un an est le capital multiplié par le taux écrit en décimal.' }]), num('b', it, 2, pr(it), [{ v: ia, m: 'C’est l’intérêt d’une seule année. Multiplie-le par le nombre d’années.' }]), num('c', fin, 2, pr(fin), [{ v: it, m: 'C’est seulement la somme des intérêts. Ajoute le capital de départ.' }]), num('d', nn, 0, fr(nn), [{ v: cible, m: 'C’est la somme voulue. Divise-la par l’intérêt d’une année.' }])];
    xs(items, { a: `${pr(C)} × ${fr(t / 100)} = ${pr(ia)} €`, b: `${pr(ia)} × ${n} = ${pr(it)} €`, c: `${pr(C)} + ${pr(it)} = ${pr(fin)} €`, d: `${pr(cible)} ÷ ${pr(ia)} = ${fr(nn)} ans` });
    return { titre: 'Un placement à intérêts simples', consigne: `Une boutique (inventée) place ${pr(C)} € à ${fr(t)} % par an, avec des intérêts simples (le taux est inventé). Les intérêts sont les mêmes chaque année : on ne place pas les intérêts à nouveau.`, support: rep('a', 'Intérêt reçu en 1 an', pr(ia), '€') + rep('b', `Intérêts reçus en ${n} ans`, pr(it), '€') + rep('c', `Somme disponible au bout de ${n} ans`, pr(fin), '€') + rep('d', `Nombre d’années pour obtenir ${pr(cible)} € d’intérêts`, fr(nn), 'ans'), items,
      hints: ['Intérêt d’un an = capital × taux ÷ 100.', 'Intérêts de n années = intérêt d’un an × n.', 'Somme disponible = capital + intérêts.', 'Nombre d’années = intérêts voulus ÷ intérêt d’un an.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
