/* Auteur : Tom Rougeaud · réalisé avec l’aide de Claude Opus 5.5 (Anthropic) · CC BY-NC 4.0 */
/* 1re · chapitre 7 — Probabilités : évènement et contraire, réunion et intersection, tableau croisé, arbre pondéré.
   Une probabilité saisie peut s’écrire en fraction, en décimal ou en pourcentage (drapeau pc des réponses). */
(function (root) {
  'use strict';
  const { DEP, TR, H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, rnd, tb, T, num, qcm, pick, int, shuffle, P, xs: XS, lv, sb, svg } = H;
  const PC = items => { items.forEach(it => { if (it.v != null && it.v >= 0 && it.v <= 1) it.pc = 1; }); return items; };   // réponses « probabilité » : 3/8, 0,375 ou 37,5 %
  const PIE = typeof module !== 'undefined' ? require('./pie.js') : root.MCVPIE;
  const WC = { '#C2332A': PIE.col(2), '#FFC233': PIE.col(0), '#DCE2F2': PIE.col(5) };
  const C1 = '#C2332A', C2 = '#FFC233', C3 = '#DCE2F2', INK = P.INK;
  const pr = (k, n) => rnd(k / n, 4);
  /* grille de n cases colorées (exact : une case = une issue) */
  const grille = (n, groups, lab) => { const cols = n <= 20 ? 10 : n <= 25 ? 5 : 10, rows = Math.ceil(n / cols), s = 34, W = 600, x0 = (W - cols * s) / 2; let k = 0, out = '';
    groups.forEach(([cnt, fill]) => { for (let i = 0; i < cnt; i++, k++) { const r = Math.floor(k / cols), c = k % cols; out += `<rect x="${x0 + c * s + 2}" y="${10 + r * s + 2}" width="${s - 4}" height="${s - 4}" rx="5" fill="${fill}" stroke="${INK}" stroke-width="1.4"/>`; } });
    const H2 = 20 + rows * s; return `<svg viewBox="0 0 ${W} ${H2 + 30}" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${lab}">${out}${groups.map(([cnt, fill, t], i) => `<rect x="${60 + i * 180}" y="${H2 + 6}" width="16" height="16" rx="3" fill="${fill}" stroke="${INK}" stroke-width="1.2"/>` + T(82 + i * 180, H2 + 19, `${t} : ${cnt}`, { fs: 13, a: 'start', w: 600 })).join('')}</svg>`; };
  /* diagramme de Venn exact : deux disques, effectifs placés au centre de chaque zone */
  const venn = (N, nA, nB, nAB, la, lb, blanks = {}) => { const W = 600, Hh = 250; let s = `<rect x="20" y="10" width="560" height="${Hh - 20}" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>` + T(44, 34, `${N} clients`, { fs: 13, a: 'start', c: 'ts' });
    s += `<circle cx="235" cy="132" r="92" fill="${C1}" fill-opacity=".16" stroke="${C1}" stroke-width="2.6"/><circle cx="365" cy="132" r="92" fill="#1D5FC2" fill-opacity=".16" stroke="#1D5FC2" stroke-width="2.6"/>`;
    s += T(180, 36, la, { fs: 14, fill: C1 }).replace('class="tx"', `fill="${C1}"`) + T(420, 36, lb, { fs: 14 }).replace('class="tx"', 'fill="#1D5FC2"');
    const val = (x, y, v, k) => blanks[k] ? H.sb(x - 26, y - 18, 52, blanks[k][0], blanks[k][1]) : T(x, y + 6, String(v), { fs: 18 });
    s += val(185, 132, nA - nAB, 'A') + val(300, 132, nAB, 'AB') + val(415, 132, nB - nAB, 'B') + val(530, 214, N - nA - nB + nAB, 'N');
    return `<svg viewBox="0 0 ${W} ${Hh}" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme de deux ensembles qui se chevauchent">${s}</svg>`; };

  /* point de départ : une roue de jeu-concours */
  DEP.c7 = R => {
    const n = pick(R, [8, 10]), g = 1, p = pick(R, [2, 3]), l = n - g - p, cols = shuffle(R, [...Array(g).fill(C1), ...Array(p).fill(C2), ...Array(l).fill(C3)]);
    let s = ''; const cx = 300, cy = 140, r = 118;
    cols.forEach((c, i) => { const a0 = -Math.PI / 2 + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n; s += `<path d="M${cx} ${cy}L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}Z" fill="${WC[c]}" stroke="#111111" stroke-width="2.2" stroke-linejoin="round"/>`; });
    s += `<polygon points="${cx - 10},8 ${cx + 10},8 ${cx},28" fill="${INK}"/>` + `<circle cx="${cx}" cy="${cy}" r="9" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    const leg = [[C1, 'bon de 50 €'], [C2, 'bon de 5 €'], [C3, 'perdu']].map(([c, t], i) => `<rect x="450" y="${70 + i * 30}" width="18" height="18" rx="3" fill="${WC[c]}" stroke="#111111" stroke-width="1.6"/>` + T(476, 84 + i * 30, t, { fs: 14, a: 'start', w: 600 })).join('');
    const svg = `<svg viewBox="0 0 600 270" class="pic vis" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Roue partagée en ${n} secteurs égaux">${s}${leg}</svg>`;
    return { titre: 'La roue du jeu-concours', doc: `<div class="wfig">${svg}</div><p class="srcl">Roue de ${n} secteurs égaux, lancée une fois par client.</p>`,
      qs: [{ t: 'Combien la roue a-t-elle de secteurs ?', kind: 'num', v: n, tol: .01, a: String(n) },
        { t: 'Combien de secteurs donnent un bon de 5 € ?', kind: 'num', v: p, tol: .01, a: String(p) },
        { t: 'Quelle est la probabilité de gagner le bon de 50 € ? (en fraction ou en décimal)', kind: 'num', pc: 1, v: pr(g, n), tol: .0006, a: `1 ÷ ${n} = ${fr(pr(g, n))}` },
        { t: 'Quel résultat est le plus probable ?', kind: 'qcm', choices: ['bon de 50 €', 'bon de 5 €', 'perdu'], ok: 2, a: `perdu : ${l} secteurs sur ${n}` },
        { t: 'Quelle est la probabilité de gagner un bon (50 € ou 5 €) ? (en fraction ou en décimal)', kind: 'num', pc: 1, v: pr(g + p, n), tol: .0006, a: `${g + p} ÷ ${n} = ${fr(pr(g + p, n))}` }] };
  };

  /* e1 · une loi de probabilité sans équiprobabilité (roue à secteurs inégaux) */
  lv('c7e1', (R) => {
    const p1 = pick(R, [.05, .1]), p2 = pick(R, [.15, .2, .25]), p3 = pick(R, [.1, .2, .3]), p4 = rnd(1 - p1 - p2 - p3, 2);
    const parts = [[p1, C1, 'gros lot'], [p2, C2, 'petit lot'], [p3, '#9DB9EA', 'bon de réduction'], [p4, C3, 'perdu']];
    let x = 40, s = ''; parts.forEach(([p, f, t], i) => { const w = p * 520; s += `<rect x="${x.toFixed(1)}" y="40" width="${w.toFixed(1)}" height="46" fill="${f}" stroke="${INK}" stroke-width="1.6"/>` + (w > 40 ? T((x + w / 2).toFixed(1), 69, i === 3 ? '?' : fr(p), { fs: 14 }) : '') + T((x + w / 2).toFixed(1), 110 + (i % 2) * 16, t, { fs: 12, c: 'ts' }); x += w; });
    const svg = `<svg viewBox="0 0 600 140" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Probabilités des secteurs d’une roue">${s}${T(40, 28, '0', { fs: 12, a: 'start', c: 'ts' })}${T(560, 28, '1', { fs: 12, a: 'end', c: 'ts' })}</svg>`;
    const tabl = `<table class="dt tcx dt-sm dt-c"><thead><tr><th>Issue</th><th>gros lot</th><th>petit lot</th><th>bon de réduction</th><th>perdu</th></tr></thead><tbody><tr><th>Probabilité</th><td>${fr(p1)}</td><td>${fr(p2)}</td><td>${fr(p3)}</td><td>${tb('a', fr(p4), 12)}</td></tr></tbody></table>`;
    const items = [num('a', p4, 2, fr(p4), [{ v: rnd(p1 + p2 + p3, 2), m: 'C’est la somme des trois autres. La probabilité de « perdu » est 1 moins cette somme.' }]), num('b', rnd(p1 + p2, 2), 2, fr(rnd(p1 + p2, 2))), num('c', rnd(1 - p1 - p2, 2), 2, fr(rnd(1 - p1 - p2, 2)), [{ v: rnd(p1 + p2, 2), m: 'C’est P(gagner un lot). On demande l’évènement contraire : 1 − P(gagner un lot).' }]), qcm('d', ['oui', 'non'], 1, 'non : les issues n’ont pas toutes la même probabilité')];
    XS(PC(items), { a: `1 − (${fr(p1)} + ${fr(p2)} + ${fr(p3)}) = 1 − ${fr(rnd(p1 + p2 + p3, 2))} = ${fr(p4)}`, b: `${fr(p1)} + ${fr(p2)} = ${fr(rnd(p1 + p2, 2))}`, c: `1 − ${fr(rnd(p1 + p2, 2))} = ${fr(rnd(1 - p1 - p2, 2))}` });
    return { titre: 'Une roue sans équiprobabilité', consigne: 'Les secteurs de la roue n’ont pas la même taille. Le tableau donne la probabilité de chaque issue.', support: svg + tabl + `<p class="tr-l">a. P(perdu) dans le tableau &nbsp; b. P(gagner un lot) = P(gros lot) + P(petit lot) = ${tb('b', items[1].a, 12)}</p><p class="tr-l">c. P(ne pas gagner de lot) = ${tb('c', items[2].a, 12)} &nbsp; d. Les issues sont-elles équiprobables ?</p>`, items,
      hints: ['La somme des probabilités de toutes les issues vaut 1.', '« Gros lot » et « petit lot » sont incompatibles : on additionne.', 'Ne pas gagner de lot est le contraire de gagner un lot.'] };
  });

  /* e2 · réunion et intersection avec un diagramme */
  lv('c7e2', (R) => {
    const N = pick(R, [100, 200]), nA = pick(R, [40, 50, 60, 70]), nB = pick(R, [30, 40, 50]), nAB = pick(R, [10, 15, 20]), u = nA + nB - nAB;
    const items = [num('a', nA - nAB, 0, String(nA - nAB), [{ v: nA, m: 'Dans la zone « seulement A », on enlève ceux qui sont aussi dans B.' }]), num('b', u, 0, String(u), [{ v: nA + nB, m: 'Tu as compté deux fois la partie commune : enlève-la une fois.' }]), num('c', pr(nAB, N), 3, fr(pr(nAB, N))), num('d', pr(u, N), 3, fr(pr(u, N)), [{ v: pr(nA + nB, N), m: 'P(A ou B) = P(A) + P(B) − P(A et B) : n’oublie pas d’enlever la partie commune.' }]), num('e', pr(N - u, N), 3, fr(pr(N - u, N)))];
    XS(PC(items), { a: `${nA} − ${nAB} = ${nA - nAB}`, b: `${nA} + ${nB} − ${nAB} = ${u}`, c: `${nAB} ÷ ${N} = ${fr(pr(nAB, N))}`, d: `${u} ÷ ${N} = ${fr(pr(u, N))}`, e: `(${N} − ${u}) ÷ ${N} = ${N - u} ÷ ${N} = ${fr(pr(N - u, N))}` });
    return { titre: 'Et, ou', consigne: `Sur ${N} clients, ${nA} ont la carte de fidélité (A), ${nB} ont acheté en ligne (B) et ${nAB} ont les deux. Complète le diagramme et calcule les probabilités pour un client pris au hasard (en fraction ou en décimal).`, support: venn(N, nA, nB, nAB, 'A : carte', 'B : en ligne', { A: ['a', String(nA - nAB)] }) + `<p class="tr-l">a. Clients avec la carte seulement : case a du diagramme &nbsp; b. Clients dans A ou B : ${tb('b', items[1].a, 12)}</p><p class="tr-l">c. P(A et B) = ${tb('c', items[2].a, 14)} &nbsp; d. P(A ou B) = ${tb('d', items[3].a, 14)} &nbsp; e. P(ni A ni B) = ${tb('e', items[4].a, 14)}</p>`, items,
      hints: ['Le centre du diagramme compte les clients qui sont dans A et dans B.', 'A ou B : on additionne les trois zones colorées.', 'Ni A ni B : ce qui reste en dehors des deux disques.'] };
  });

  /* e3 · tableau croisé */
  lv('c7e3', (R) => {
    const a = pick(R, [40, 45, 52, 60]), b = pick(R, [8, 10, 12, 15]), c = pick(R, [60, 66, 70, 75]), d = pick(R, [20, 24, 25, 30]), N = a + b + c + d;
    const L = a + b, M = c + d, S = a + c;
    const items = [num('a', L, 0, String(L)), num('b', S, 0, String(S)), num('c', N, 0, String(N)), num('d', rnd(a / N, 3), 3, fr(rnd(a / N, 3)), [{ v: rnd(a / L, 3), m: 'Ici on prend un client parmi tous les clients : divise par le total général.' }]), num('e', rnd(a / L, 3), 3, fr(rnd(a / L, 3)), [{ v: rnd(a / N, 3), m: '« Parmi les clients en ligne » : divise par le total de la ligne « en ligne ».' }, { v: rnd(a / S, 3), m: 'Divise par le total des clients en ligne, pas par celui des satisfaits.' }])];
    const tabl = `<table class="dt tcx dt-sm dt-c"><thead><tr><th></th><th>satisfait</th><th>pas satisfait</th><th>total</th></tr></thead><tbody><tr><th>en ligne</th><td>${a}</td><td>${b}</td><td>${tb('a', String(L), 12)}</td></tr><tr><th>en magasin</th><td>${c}</td><td>${d}</td><td>${M}</td></tr><tr><th>total</th><td>${tb('b', String(S), 12)}</td><td>${b + d}</td><td>${tb('c', String(N), 12)}</td></tr></tbody></table>`;
    XS(PC(items), { a: `${a} + ${b} = ${L}`, b: `${a} + ${c} = ${S}`, c: `${L} + ${M} = ${N}`, d: `${a} ÷ ${N} ≈ ${fr(rnd(a / N, 3))}`, e: `${a} ÷ ${L} ≈ ${fr(rnd(a / L, 3))}` });
    return { titre: 'Un tableau croisé', consigne: 'Une enquête classe les clients selon leur mode d’achat et leur satisfaction. Complète les totaux (a, b, c), puis calcule les probabilités en décimal, arrondies au millième.', support: tabl + `<p class="tr-l">d. P(en ligne et satisfait) = ${tb('d', items[3].a, 14)}</p><p class="tr-l">e. Sachant qu’un client achète en ligne, probabilité qu’il soit satisfait (au millième) : ${tb('e', items[4].a, 14)}</p>`, items,
      hints: ['Additionne chaque ligne et chaque colonne.', 'Pour un client pris parmi tous : divise par le total général.', '« Parmi les clients en ligne » : divise par le total de cette ligne.'] };
  });

  /* ===== exercices ajoutés : notions 1 (expérience aléatoire) et 5 (probabilité conditionnelle) ===== */

  /* arbre pondéré à deux niveaux : nœuds (textes), poids des branches (texte ou case à compléter [k, réponse]) ; aucune étiquette ne touche une branche */
  const arbre = (n1, w1, n2, w2, res) => {
    const W = (x, y, v) => Array.isArray(v) ? sb(x - 26, y - 12, 52, v[0], v[1], 24) : T(x, y + 5, v, { fs: 14, c: 'kt' });
    let s = `<circle cx="32" cy="130" r="4" class="k"/>`;
    s += `<path d="M36 130L150 70M36 130L150 190" fill="none" class="ks" stroke-width="2"/>` + W(75, 78, w1[0]) + W(75, 188, w1[1]);
    s += T(200, 75, n1[0], { fs: 14 }) + T(200, 195, n1[1], { fs: 14 });
    s += `<path d="M250 70L362 40M250 70L362 100M250 190L362 160M250 190L362 220" fill="none" class="ks" stroke-width="2"/>`;
    s += W(300, 34, w2[0][0]) + W(300, 112, w2[0][1]) + W(300, 150, w2[1][0]) + W(300, 232, w2[1][1]);
    [[44, n2[0]], [104, n2[1]], [164, n2[0]], [224, n2[1]]].forEach(([y, t]) => { s += T(392, y + 5, t, { fs: 14 }); });
    (res || []).forEach((r, i) => { s += Array.isArray(r) ? sb(436, [44, 104, 164, 224][i] - 12, 96, r[0], r[1], 24) : T(436, [44, 104, 164, 224][i] + 5, r, { fs: 13, a: 'start', c: 'ts' }); });
    return svg(600, 252, s, 'Arbre pondéré à deux niveaux');
  };

  /* e4 · arbre pondéré : compléter les branches, probabilité d’un chemin, somme des chemins */
  lv('c7e4', (R) => {
    const [l1, l2, ev] = pick(R, [['semaine', 'week-end', 'le client achète un accessoire'], ['carte', 'espèces', 'le client demande un ticket cadeau'], ['en ligne', 'en magasin', 'le client retourne l’article'], ['abonné', 'non abonné', 'le client utilise un bon de réduction']]);
    const p = pick(R, [.6, .7, .8, .4, .3, .65, .75]), qa = pick(R, [.2, .3, .4, .25, .15, .1]), qb = pick(R, [.5, .4, .1, .35, .05, .2]);
    const pb = rnd(1 - p, 2), qa2 = rnd(1 - qa, 2), qb2 = rnd(1 - qb, 2), c1 = rnd(p * qa, 4), c2 = rnd(pb * qb, 4), pA = rnd(c1 + c2, 4);
    const items = PC([num('a', pb, 2, fr(pb), [{ v: p, m: 'Les deux branches qui partent du même point ont une somme égale à 1 : 1 − ' + fr(p) + '.' }]), num('b', qa2, 2, fr(qa2)),
      num('c', c1, 4, fr(c1), [{ v: rnd(p + qa, 4), m: 'Le long d’un chemin, on multiplie les probabilités ; on n’additionne pas.' }]),
      num('d', c2, 4, fr(c2), [{ v: rnd(pb + qb, 4), m: 'Le long d’un chemin, on multiplie les probabilités.' }]),
      num('e', pA, 4, fr(pA), [{ v: rnd(qa + qb, 4), m: 'On additionne les probabilités des chemins qui mènent à A, pas les probabilités des branches.' }])]);
    XS(items, { a: `1 − ${fr(p)} = ${fr(pb)}`, b: `1 − ${fr(qa)} = ${fr(qa2)}`, c: `${fr(p)} × ${fr(qa)} = ${fr(c1)}`, d: `${fr(pb)} × ${fr(qb)} = ${fr(c2)}`, e: `${fr(c1)} + ${fr(c2)} = ${fr(pA)}` });
    const sup = arbre([l1, l2], [fr(p), ['a', fr(pb)]], ['A', 'non A'], [[fr(qa), ['b', fr(qa2)]], [fr(qb), fr(qb2)]], null);
    return { titre: 'Un arbre pondéré', consigne: `On choisit un client au hasard. Premier niveau : ${l1} ou ${l2}. Second niveau, A : « ${ev} ». Complète l’arbre, puis calcule les probabilités.`, support: sup + `<p class="tr-l">c. P(${l1} et A) = ${tb('c', items[2].a, 16)} &nbsp; d. P(${l2} et A) = ${tb('d', items[3].a, 16)}</p><p class="tr-l">e. P(A) = ${tb('e', items[4].a, 16)}</p>`, items,
      hints: ['Les branches qui partent d’un même point ont une somme égale à 1.', 'La probabilité d’un chemin est le produit des probabilités de ses branches.', 'P(A) est la somme des probabilités des chemins qui mènent à A.'] };
  });
  if (typeof module !== 'undefined') module.exports = { grille, venn, arbre };
  else root.MCVT7 = { grille, venn, arbre };
})(typeof module !== 'undefined' ? module.exports : window);
