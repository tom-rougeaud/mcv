/* Auteur : Tom Rougeaud · réalisé avec l’aide de Claude Opus 5.5 (Anthropic) · CC BY-NC 4.0 */
/* Maths et MCV · 1re · chapitre 5 — Suites numériques : notation et sens de variation, suites arithmétiques, suites géométriques,
   somme des premiers termes. Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées.
   Les indices s’écrivent en HTML (<sub>) : pas de caractère indice Unicode dans le texte. */
(function (root) {
  'use strict';
  const { DEP, TR, H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, rnd, tb, T, num, qcm, pick, int, P, xs: XS, lv, Q, table, eur } = H;
  const BLUE = P.BLUE;
  const sg = n => n < 0 ? '− ' + fr(Math.abs(n)) : fr(n);                       // nombre signé avec le vrai signe moins
  const U = (l, k) => `${l}<sub>${k}</sub>`;                                    // terme indicé : U('u', 3) → u₃ en HTML
  /* ligne « n / terme » avec cases */
  const ligne = (lab, n, cells) => `<table class="dt tcx dt-sm dt-c"><thead><tr><th>n</th>${n.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody><tr><th>${lab}</th>${cells.map(c => `<td>${c}</td>`).join('')}</tr></tbody></table>`;

  /* ---------- point de départ : abonnés à une box mensuelle (hausse constante) ---------- */
  DEP.c5 = R => {
    const u0 = pick(R, [80, 100, 120, 150]), r = pick(R, [10, 15, 20, 25]), u = n => u0 + r * n, N = [0, 1, 2, 3, 4, 5];
    const tab = `<table class="dt tcx dt-sm dt-c"><thead><tr><th>Mois n</th>${N.map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody><tr><th>Abonnés</th>${N.map(n => `<td data-cell="${n}">${u(n)}</td>`).join('')}</tr></tbody></table>`;
    const g = P.plot({ W: 600, H: 230, x: [0, 8, 1], y: [0, Math.ceil(u(8) / 50) * 50, 50], ml: 50, mt: 26, mb: 34, xl: 'mois n', yl: 'abonnés', fine: true });
    const k = int(R, 1, 5);
    return { titre: 'Les abonnés de la box « Bougies du mois »', doc: tab + `<div class="wfig">${g.wrap(g.base + g.pts(N.map(n => [n, u(n)]), { r: 5 }))}</div><p class="srcl">Nombre d’abonnés au début de chaque mois (mois 0 : lancement).</p>`,
      qs: [{ t: `Combien y a-t-il d’abonnés au mois ${k} ?`, kind: 'tap', cell: String(k), v: u(k), tol: .01, a: String(u(k)) },
        { t: 'De combien le nombre d’abonnés augmente-t-il chaque mois ?', kind: 'num', v: r, tol: .01, a: `+ ${r}`, x: `${u(1)} − ${u0} = ${r} : + ${r} abonnés chaque mois` },
        { t: 'Combien d’abonnés prévoir au mois 6, si la hausse continue ?', kind: 'num', v: u(6), tol: .01, a: String(u(6)), x: `${u(5)} + ${r} = ${u(6)}` },
        { t: 'Les points du graphique sont…', kind: 'qcm', choices: ['alignés', 'pas alignés'], ok: 0, a: 'alignés : la hausse est la même chaque mois' },
        { t: 'Combien d’abonnés prévoir au mois 10 ?', kind: 'num', v: u(10), tol: .01, a: `${u0} + 10 × ${r} = ${u(10)}` }] };
  };

  /* ---------- e1 · notation indicielle, récurrence, formule et sens de variation ---------- */
  lv('c5e1', R => {
    const u0 = pick(R, [80, 100, 120, 150, 200]), b = pick(R, [15, 20, 25, 30]), s = pick(R, [1, -1]), u = n => u0 + s * b * n, n1 = int(R, 3, 6), k = int(R, 2, 3);
    const tgt = u(k), op = s > 0 ? '+' : '−', txt = s > 0 ? `gagne ${b} adhérents` : `perd ${b} adhérents`;
    return Q('Notation, récurrence et sens de variation', `Chaque mois, une association de commerçants ${txt}. Le nombre d’adhérents au mois n est ${U('u', 'n')} = ${u0} ${op} ${b} × n (n = 0 au départ).`, [
      { lab: `${U('u', 0)}, le premier terme (nombre au départ)`, v: u0, d: 0, w: 12, x: `${U('u', 0)} = ${u0} ${op} ${b} × 0 = ${u0}` },
      { lab: `${U('u', 1)} par la récurrence ${U('u', 'n+1')} = ${U('u', 'n')} ${op} ${b}`, v: u(1), d: 0, w: 12, x: `${U('u', 1)} = ${U('u', 0)} ${op} ${b} = ${u0} ${op} ${b} = ${u(1)}`, err: [{ v: b, m: `Pars du terme précédent ${U('u', 0)} = ${u0}.` }] },
      { lab: `${U('u', n1)}, le terme de rang ${n1}`, v: u(n1), d: 0, w: 12, x: `${U('u', n1)} = ${u0} ${op} ${b} × ${n1} = ${u0} ${op} ${b * n1} = ${u(n1)}`, err: [{ v: u0 + s * (b + n1), m: `On multiplie ${b} par le rang ${n1} avant d’ajouter ou de retrancher.` }] },
      { lab: `Le rang n pour lequel ${U('u', 'n')} = ${tgt}`, v: k, d: 0, w: 12, x: `${u0} ${op} ${b} × n = ${tgt} donne ${b} × n = ${Math.abs(tgt - u0)}, soit n = ${Math.abs(tgt - u0)} ÷ ${b} = ${k}`, err: [{ v: Math.abs(tgt - u0), m: `Divise par ${b} pour trouver le rang.` }] },
      { lab: 'Le sens de variation de la suite', qcm: ['croissante', 'décroissante'], ok: s > 0 ? 0 : 1, x: `${U('u', 'n+1')} − ${U('u', 'n')} = ${sg(s * b)} : ${s > 0 ? 'toujours positif, la suite est croissante' : 'toujours négatif, la suite est décroissante'}.` }],
      ['Remplace n par le rang dans la formule.', `Récurrence : on passe d’un terme au suivant ${s > 0 ? 'en ajoutant' : 'en retranchant'} ${b}.`, `Le signe de ${U('u', 'n+1')} − ${U('u', 'n')} donne le sens de variation.`],
      table(['Suite', 'Formule', 'Récurrence'], [['(u<sub>n</sub>)', `${U('u', 'n')} = ${u0} ${op} ${b}n`, `${U('u', 'n+1')} = ${U('u', 'n')} ${op} ${b}`]]));
  });

  /* ---------- e2 · suite arithmétique : tableau, terme général, sens ---------- */
  lv('c5e2', R => {
    const u0 = pick(R, [12, 20, 35, 50, 64, 80]), r = pick(R, [3, 4, 5, 7, 8, -2, -3]), u = n => u0 + r * n, m = pick(R, [10, 12, 15, 20]);
    const items = [num('a', u(1), 0, sg(u(1))), num('b', u(2), 0, sg(u(2))), num('c', u(3), 0, sg(u(3))), num('d', u(4), 0, sg(u(4))),
      num('e', u(m), 0, sg(u(m)), [{ v: u0 + r * (m - 1), m: `Tu as ajouté la raison ${m - 1} fois. De ${U('u', 0)} à ${U('u', m)}, on l’ajoute ${m} fois.` }, { v: u0 * r * m, m: `La formule est ${U('u', 0)} + n × r : on additionne, on ne multiplie pas ${U('u', 0)}.` }]),
      qcm('f', ['croissante', 'décroissante'], r > 0 ? 0 : 1, r > 0 ? 'croissante : la raison est positive' : 'décroissante : la raison est négative')];
    const pr = r < 0 ? '(' + sg(r) + ')' : String(r);
    XS(items, { a: `${u0} + ${pr} = ${u(1)}`, b: `${u(1)} + ${pr} = ${u(2)}`, c: `${u(2)} + ${pr} = ${u(3)}`, d: `${u(3)} + ${pr} = ${u(4)}`, e: `${U('u', m)} = ${u0} + ${m} × ${pr} = ${u0} + ${sg(m * r)} = ${sg(u(m))}` });
    return { titre: 'Une suite arithmétique', consigne: `La suite (u<sub>n</sub>) est arithmétique, de premier terme ${U('u', 0)} = ${u0} et de raison r = ${sg(r)}. Complète le tableau, puis calcule ${U('u', m)} avec le terme général ${U('u', 'n')} = ${U('u', 0)} + n × r.`,
      support: ligne('u<sub>n</sub>', [0, 1, 2, 3, 4], [String(u0), tb('a', items[0].a, 12), tb('b', items[1].a, 12), tb('c', items[2].a, 12), tb('d', items[3].a, 12)]) + `<p class="tr-l">e. ${U('u', m)} = ${u0} + ${m} × ${pr} = ${tb('e', items[4].a, 14)}</p><p class="tr-l">f. La suite est :</p>`, items,
      hints: ['Pour passer d’un terme au suivant, on ajoute toujours la raison.', `Avec une raison négative, on enlève ${Math.abs(r)} à chaque fois.`, 'Une raison positive donne une suite croissante.'] };
  });

  /* ---------- e3 · suite géométrique : raison, termes, terme général ---------- */
  lv('c5e3', R => {
    const v0 = pick(R, [500, 800, 1000, 2000]), t = pick(R, [2, 3, 5, 10, 20]), q = 1 + t / 100, n = pick(R, [2, 3, 4]), t2 = pick(R, [10, 20, 25, 40]), q2 = 1 - t2 / 100, vn = v0 * q ** n;
    return Q('Une suite géométrique', `Un capital de ${eur(v0)} augmente de ${t} % chaque année. On note ${U('v', 'n')} le capital au bout de n années : ${U('v', 0)} = ${fr(v0, 0)}.`, [
      { lab: 'La raison q de la suite', v: q, d: 2, w: 14, x: `Une hausse de ${t} % multiplie par 1 + ${t} ÷ 100 = ${fr(q)}`, err: [{ v: t / 100, m: 'Une hausse de t % multiplie par 1 + t ÷ 100.' }, { v: t, m: 'q est un coefficient multiplicateur : 1 + t ÷ 100.' }] },
      { lab: `${U('v', 1)} (capital après 1 an), en €`, v: v0 * q, d: 2, w: 16, x: `${U('v', 1)} = ${fr(v0, 0)} × ${fr(q)} = ${fr(v0 * q)}`, err: [{ v: v0 + t, m: 'Une hausse en % se calcule par une multiplication par q.' }] },
      { lab: `${U('v', n)} = ${U('v', 0)} × q<sup>${n}</sup>, en € (arrondi au centime)`, v: rnd(vn, 2), d: 2, w: 16, x: `${U('v', n)} = ${fr(v0, 0)} × ${fr(q)}<sup>${n}</sup> ≈ ${fr(rnd(vn, 2))} €`, err: [{ v: rnd(v0 * q * n, 2), m: `On élève q à la puissance ${n} (q × q × …, ${n} fois) : on ne le multiplie pas par ${n}.` }] },
      { lab: `Pour une baisse de ${t2} % par an, la raison est`, v: q2, d: 2, w: 14, x: `Une baisse de ${t2} % multiplie par 1 − ${t2} ÷ 100 = ${fr(q2)}`, err: [{ v: 1 + t2 / 100, m: 'Pour une baisse, on retranche : 1 − t ÷ 100.' }] },
      { lab: 'Une suite est géométrique quand on passe d’un terme au suivant en…', qcm: ['ajoutant toujours le même nombre', 'multipliant toujours par le même nombre'], ok: 1, x: `Dans une suite géométrique, ${U('v', 'n+1')} = ${U('v', 'n')} × q : on multiplie toujours par la même raison q.` }],
      ['Hausse de t % : q = 1 + t ÷ 100. Baisse de t % : q = 1 − t ÷ 100.', `${U('v', 'n')} = ${U('v', 0)} × q<sup>n</sup> : q est élevé à la puissance n.`, 'Sur la calculatrice, utilise la touche puissance (^).'],
      table(['Suite', 'Premier terme', 'Évolution'], [['(v<sub>n</sub>)', eur(v0), `+ ${t} % par an`]]));
  });

  /* ---------- e4 · somme des premiers termes : arithmétique (barres) puis géométrique ---------- */
  lv('c5e4', R => {
    const u0 = pick(R, [10, 20, 30, 50]), r = pick(R, [2, 4, 5, 10]), N = pick(R, [6, 8, 10, 12]), u = n => u0 + r * n, last = u(N - 1), S = N * (u0 + last) / 2;
    const w0 = pick(R, [2, 3, 5]), q = pick(R, [2, 3]), M = q === 2 ? pick(R, [4, 5, 6]) : 4, SG = w0 * (q ** M - 1) / (q - 1);
    const W = 600, Hh = 250, bw = Math.min(44, 480 / N), x0 = (W - N * bw) / 2, base = 220, k = 190 / last;
    let bars = ''; for (let n = 0; n < N; n++) bars += `<rect x="${(x0 + n * bw + 3).toFixed(1)}" y="${(base - u(n) * k).toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${(u(n) * k).toFixed(1)}" fill="${BLUE}" opacity=".85"/>` + T((x0 + n * bw + bw / 2).toFixed(1), (base - u(n) * k - 5).toFixed(1), String(u(n)), { fs: 11, w: 600 });
    const svg = `<svg viewBox="0 0 ${W} ${Hh}" class="pic vis trs" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les ${N} premiers termes en barres">${bars}<line x1="${x0}" y1="${base}" x2="${x0 + N * bw}" y2="${base}" stroke="${P.INK}" stroke-width="2"/>${T(x0 + bw / 2, base + 18, 'premier', { fs: 12, c: 'ts' })}${T(x0 + (N - 0.5) * bw, base + 18, 'dernier', { fs: 12, c: 'ts' })}</svg>`;
    const items = [num('a', N, 0, String(N), [{ v: N - 1, m: `De ${U('u', 0)} à ${U('u', N - 1)}, il y a ${N} termes : on compte aussi ${U('u', 0)}.` }]), num('b', last, 0, String(last), [{ v: u(N), m: `Le dernier terme est ${U('u', N - 1)} = ${U('u', 0)} + ${N - 1} × r.` }]), num('c', S, 0, String(S), [{ v: N * (u0 + last), m: 'Tu as oublié de diviser par 2.' }]),
      num('d', SG, 0, fr(SG), [{ v: w0 * q ** M, m: `Tu as calculé un seul terme. La somme est ${U('v', 0)} × (1 − q<sup>${M}</sup>) ÷ (1 − q).` }, { v: w0 * (q ** (M - 1) - 1) / (q - 1), m: `Il y a ${M} termes : l’exposant est ${M}.` }])];
    XS(items, { a: `de ${U('u', 0)} à ${U('u', N - 1)} : ${N - 1} + 1 = ${N} termes`, b: `${u0} + ${N - 1} × ${r} = ${last}`, c: `${N} × (${u0} + ${last}) ÷ 2 = ${N} × ${u0 + last} ÷ 2 = ${S}`, d: `${w0} × (1 − ${q}<sup>${M}</sup>) ÷ (1 − ${q}) = ${w0} × (${1 - q ** M}) ÷ (${1 - q}) = ${fr(SG)}` });
    return { titre: 'La somme des premiers termes', consigne: `a, b, c : la suite (u<sub>n</sub>) est arithmétique, ${U('u', 0)} = ${u0} et r = ${r}. On additionne les termes de ${U('u', 0)} à ${U('u', N - 1)}. d : la suite (v<sub>n</sub>) est géométrique, ${U('v', 0)} = ${w0} et q = ${q}.`,
      support: svg + `<p class="tr-l">a. Nombre de termes : ${tb('a', items[0].a, 10)} &nbsp; b. Dernier terme ${U('u', N - 1)} : ${tb('b', items[1].a, 12)}</p><p class="tr-l">c. Somme de ${U('u', 0)} à ${U('u', N - 1)} : ${tb('c', items[2].a, 14)}</p><p class="tr-l">d. Somme des ${M} premiers termes de (v<sub>n</sub>) : ${tb('d', items[3].a, 14)}</p>`, items,
      hints: [`Compte ${U('u', 0)} : de ${U('u', 0)} à ${U('u', 9)}, il y a 10 termes.`, 'Arithmétique : somme = nombre de termes × (premier + dernier) ÷ 2.', `Géométrique : somme = premier terme × (1 − q<sup>N</sup>) ÷ (1 − q), N étant le nombre de termes.`] };
  });
  if (typeof module !== 'undefined') module.exports = {};
})(typeof module !== 'undefined' ? module.exports : window);
