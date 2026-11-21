/* Chapitre 4 · Réductions, factures et intérêts — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019).
   Les boutiques, les fournisseurs et les taux sont inventés. Les réponses sont calculées par le code (chk). Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ln, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c4', n: 4, col: 'nombre', icone: '🧾', dom: 'Gestion et pourcentages', titre: 'Réductions, factures et intérêts', sous: 'Réductions successives, devis et facture, intérêt simple' };
  c.parties = [{ t: 'Réductions et factures', n: [1, 2] }, { t: 'Placer de l’argent', n: [3] }];
  c.travail = { question: `Deux fournisseurs envoient un ${H('devis')} pour la même commande : l’un fait une remise, l’autre une livraison moins chère. Lequel est le moins cher, TVA comprise ? Tu sauras répondre avec les notions 1 et 2.` };
  c.objectifs = ['Je saurai calculer le prix après deux réductions successives.', 'Je saurai compléter un devis ou une facture : total HT, TVA, total TTC, acompte.', 'Je saurai calculer l’intérêt simple d’un placement.'];
  c.depart = 'c4';

  /* ---------- contrôles ---------- */
  chk(80 * .75 === 60 && 60 * .9 === 54 && rnd(.75 * .9, 6) === .675 && rnd(1 - .675, 6) === .325 && 25 + 10 === 35 && 80 * .65 === 52 && 52 < 54, 'c4 notion 1');
  chk(4 * 18 === 72 && 10 * 2.5 === 25 && 72 + 25 === 97 && rnd(97 * .2, 2) === 19.4 && rnd(97 * 1.2, 2) === 116.4 && rnd(116.4 * .3, 2) === 34.92 && rnd(116.4 - 34.92, 2) === 81.48, 'c4 notion 2');
  chk(1000 * 3 / 100 === 30 && 30 * 4 === 120 && 1000 + 120 === 1120, 'c4 notion 3');

  /* ---------- méthodes visuelles ---------- */
  const P = MCVP;
  const bars = (g, vals) => vals.map(([x, y]) => `<rect x="${g.X(x - .35).toFixed(1)}" y="${g.Y(y).toFixed(1)}" width="${(g.X(x + .35) - g.X(x - .35)).toFixed(1)}" height="${(g.Y(0) - g.Y(y)).toFixed(1)}" class="k2 ks" stroke-width="1.8"/>`).join('');
  const tyF = (x1, fsB = 13) => (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: fsB, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
  // 1. deux réductions : trois barres, quadrillage de 10 €
  const fig1 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 4, 1], y: [0, 100, 20], ml: 40, mr: 10, mt: 14, mb: 40, fs: 11, sy: 2, lx: 1, ly: 1, xl: 'étape', yl: 'prix (€)', lab: 'Le prix de départ, après la première baisse, puis après la deuxième' }), ty = tyF(384);
    const lab = (x, y, s) => g.txt(x, y + 4, s, { fs: 13, a: 'middle' });
    return S(600, 214, st(1, g.base + bars(g, [[1, 80], [2, 60], [3, 54]]) + lab(1, 80, '80') + lab(2, 60, '60') + lab(3, 54, '54') + ty(1, 34, '− 25 % : 80 × 0,75 = 60 €', 'coefficient 1 − 0,25 = 0,75'))
      + st(2, ty(2, 84, '− 10 % : 60 × 0,9 = 54 €', 'sur le prix déjà réduit'))
      + st(3, ty(3, 134, 'coefficient global', '0,75 × 0,9 = 0,675'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'baisse totale : 32,5 %', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'et non 25 + 10 = 35 %', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Trois barres : 80 euros, 60 euros après une baisse de 25 pour cent, 54 euros après une nouvelle baisse de 10 pour cent'); })();
  // 2. facture : tableau et totaux
  const fig2 = (() => { const x0 = 16, ws = [150, 52, 78, 84], xs = [x0]; ws.forEach((w, i) => xs.push(xs[i] + w)); const W = xs[4] - x0, y0 = 12, rh = 30;
    const cell = (c, r, s, o = {}) => T(o.a === 'start' ? xs[c] + 8 : xs[c + 1] - 8, y0 + r * rh + 21, s, { fs: o.fs || 14, a: o.a || 'end', w: o.w || 400, c: o.c || 'tx' });
    const row = r => Rc(x0, y0 + r * rh, W, rh, { c: 'k2', rx: 0 });
    const head = row(0) + cell(0, 0, 'Désignation', { a: 'start', w: 700 }) + cell(1, 0, 'Qté', { w: 700 }) + cell(2, 0, 'PU HT', { w: 700 }) + cell(3, 0, 'Total HT', { w: 700 });
    const l1 = cell(0, 1, 'Présentoirs', { a: 'start' }) + cell(1, 1, '4') + cell(2, 1, '18,00') + cell(3, 1, '72,00', { w: 800, c: 'kt' });
    const l2 = cell(0, 2, 'Étiquettes', { a: 'start' }) + cell(1, 2, '10') + cell(2, 2, '2,50') + cell(3, 2, '25,00', { w: 800, c: 'kt' });
    const grid = [0, 1, 2, 3, 4, 5, 6].map(r => Ln(x0, y0 + r * rh, x0 + W, y0 + r * rh, { w: 1.2 })).join('') + xs.map(x => Ln(x, y0, x, y0 + 6 * rh, { w: 1.2 })).join('');
    const tot = (r, a, b, o = {}) => cell(0, r, a, { a: 'start', w: 700 }) + cell(3, r, b, { w: 800, c: o.c || 'kt' });
    const ty = tyF(396);
    return S(600, 206, st(1, row(0) + grid + head + l1 + l2 + ty(1, 44, 'quantité × prix unitaire', '4 × 18 = 72 ; 10 × 2,50 = 25'))
      + st(2, tot(3, 'Total HT', '97,00') + ty(2, 88, 'total HT = somme des lignes', '72 + 25 = 97 €'))
      + st(3, tot(4, 'TVA 20 %', '19,40') + ty(3, 132, 'TVA = 20 % du total HT', '97 × 0,2 = 19,40 €'))
      + st(4, tot(5, 'Total TTC', '116,40', { c: 'tx' }) + ty(4, 176, 'total TTC = HT + TVA', '97 + 19,40 = 116,40 €')),
      'Une facture : présentoirs 4 fois 18 euros égale 72 euros, étiquettes 10 fois 2,50 égale 25 euros, total hors taxes 97 euros, TVA 19,40 euros, total toutes taxes comprises 116,40 euros'); })();
  // 3. intérêt simple : droite du capital au fil des années
  const fig3 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 5, 1], y: [1000, 1150, 25], ml: 48, mr: 10, mt: 14, mb: 40, fs: 11, sy: 5, lx: 1, ly: 2, xl: 'années', yl: 'capital (€)', lab: 'Le capital placé à 3 pour cent augmente de 30 euros chaque année' }), ty = tyF(384);
    const pts = [0, 1, 2, 3, 4, 5].map(n => [n, 1000 + 30 * n]);
    return S(600, 214, st(1, g.base + g.line(30, 1000, { w: 3 }) + g.pts(pts, { r: 4.5 }) + ty(1, 34, 'intérêt d’un an', '1 000 × 0,03 = 30 €'))
      + st(2, ty(2, 84, 'intérêts sur 4 ans', '30 × 4 = 120 €'))
      + st(3, ty(3, 134, 'somme au bout de 4 ans', '1 000 + 120 = 1 120 €'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'chaque année : + 30 €', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'les points sont alignés', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Six points alignés : le capital de 1 000 euros gagne 30 euros chaque année et atteint 1 150 euros au bout de 5 ans'); })();

  c.notions = [
    { titre: 'Deux réductions successives', decouvre: { txt: `Un manteau coûte ${H('80 €')}. La boutique (inventée) fait ${H('− 25 %')}, puis une deuxième démarque de ${H('− 10 %')} sur le nouveau prix. Est-ce la même chose qu’une baisse de 35 % ?`, img: '' },
      methode: ['Je calcule le coefficient de chaque baisse : 1 − 0,25 = 0,75 puis 1 − 0,10 = 0,9.', 'Je multiplie le prix par le premier coefficient : 80 × 0,75 = 60 €.', 'Je multiplie le nouveau prix par le deuxième : 60 × 0,9 = 54 €.', 'Je multiplie les coefficients : 0,75 × 0,9 = 0,675, donc la baisse totale est 1 − 0,675 = 32,5 %.'],
      vois: fig1,
      solution: `<p>Le prix final est <b>54 €</b>. La baisse totale est de <b>32,5 %</b>, pas de 35 %.</p><p>Une baisse unique de 35 % donnerait 80 × 0,65 = 52 €, soit moins que 54 € : la deuxième remise porte sur un prix déjà réduit.</p>`,
      retiens: `<p>Une baisse de r % : coefficient ${FM(R`1-\dfrac{r}{100}`)}.</p><p>Deux évolutions successives : on <b>multiplie</b> les coefficients.</p><p>${FM(R`\text{baisse totale}=(1-k_1\times k_2)\times 100`)}</p>`,
      attention: 'Les pourcentages de deux baisses successives ne s’additionnent pas : la deuxième baisse s’applique à un prix plus petit.',
      amoi: [['Un article à 100 € baisse de 20 %, puis de 10 %. Prix final ?', '100 × 0,8 × 0,9 = 72 €'], ['Quel est le coefficient d’une baisse de 50 % puis de 20 % ?', '0,5 × 0,8 = 0,4']] },
    { titre: 'Devis et facture', decouvre: { txt: `Une boutique (inventée) établit une facture : ${H('4 présentoirs à 18 € HT')} et ${H('10 rouleaux d’étiquettes à 2,50 € HT')}. La TVA est de 20 %. Quel est le total à payer ?`, img: '' },
      methode: ['Je calcule chaque ligne : quantité × prix unitaire HT.', 'J’additionne les lignes : c’est le total HT.', 'Je calcule la TVA : total HT × 0,2.', 'J’ajoute : total TTC = total HT + TVA. Avec un acompte, je calcule son pourcentage du TTC puis je le retire.'],
      vois: fig2,
      solution: `<p>Le total HT est de <b>97 €</b>, la TVA de <b>19,40 €</b> et le total TTC de <b>116,40 €</b>.</p><p>Avec un acompte de 30 % : 116,40 × 0,3 = 34,92 € à la commande, puis un reste à payer de 116,40 − 34,92 = <b>81,48 €</b>.</p>`,
      retiens: `<p>${FM(R`\text{ligne}=\text{quantité}\times\text{prix unitaire HT}`)}</p><p>${FM(R`\text{TTC}=\text{HT}+\text{TVA}=\text{HT}\times 1{,}2`)} (TVA à 20 %).</p><p>Reste à payer = total TTC − acompte.</p>`,
      attention: 'La TVA se calcule sur le total HT, jamais sur un prix TTC. L’acompte se calcule en général sur le total TTC : relis le devis.',
      amoi: [['3 articles à 15 € HT. Total HT de la ligne ?', '3 × 15 = 45 €'], ['Total HT : 150 €. Total TTC avec 20 % de TVA ?', '150 × 1,2 = 180 €']] },
    { titre: 'L’intérêt simple', decouvre: { txt: `Une boutique (inventée) place ${H('1 000 €')} à ${H('3 % par an')} pendant ${H('4 ans')}. Les intérêts sont ${H('simples')} : ils sont les mêmes chaque année. De quelle somme dispose-t-elle au bout de 4 ans ? (Le taux est inventé.)`, img: '' },
      methode: ['Je calcule l’intérêt d’une année : 1 000 × 0,03 = 30 €.', 'Je multiplie par le nombre d’années : 30 × 4 = 120 €.', 'J’ajoute le capital de départ : 1 000 + 120 = 1 120 €.', 'Je contrôle : la somme augmente de 30 € chaque année, de façon régulière.'],
      vois: fig3,
      solution: `<p>Les intérêts sont de <b>120 €</b> et la boutique dispose de <b>1 120 €</b> au bout de 4 ans.</p><p>Pour trouver la durée qui donne 150 € d’intérêts : 150 ÷ 30 = <b>5 ans</b>.</p>`,
      retiens: `<p>${FM(R`I=C\times\dfrac{t}{100}\times n`)} avec C le capital, t le taux annuel en % et n le nombre d’années.</p><p>Somme finale = capital + intérêts.</p>`,
      attention: 'Avec des intérêts simples, l’intérêt ne change pas d’une année à l’autre. Ne multiplie pas le résultat de l’année précédente par le taux.',
      amoi: [['500 € placés à 4 % par an. Intérêt d’une année ?', '500 × 0,04 = 20 €'], ['Intérêt d’un an : 20 €. Intérêts sur 3 ans ?', '20 × 3 = 60 €']] }];

  c.mots = [['remise', 'baisse du prix, exprimée en pourcentage', '− 25 % sur 80 € : 60 €'], ['coefficient global', 'produit des coefficients de plusieurs évolutions', '0,75 × 0,9 = 0,675'], ['devis', 'document qui annonce le prix avant la commande', 'devis de 116,40 € TTC'], ['facture', 'document qui donne le détail de ce qu’on paie', 'lignes, total HT, TVA, TTC'], ['acompte', 'partie du prix payée à la commande', '30 % de 116,40 € = 34,92 €'], ['intérêt', 'somme que rapporte un placement', '1 000 € à 3 % : 30 € par an']];

  /* ---------- exercices résolus ---------- */
  chk(6 * 12 === 72 && 3 * 8 === 24 && 72 + 24 === 96 && rnd(96 * .2, 2) === 19.2 && rnd(96 * 1.2, 2) === 115.2, 'c4 résolu 1');
  chk(1500 * 2 / 100 === 30 && 30 * 3 === 90 && 1500 + 90 === 1590 && 1590 - 1500 === 90, 'c4 résolu 2');
  c.resolus = [
    { titre: 'Compléter un devis', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) vend <b>6 sacs à 12 € HT</b> et <b>3 cartons à 8 € HT</b>. La TVA est de 20 %. Calcule le total HT, la TVA et le total TTC.`,
      rows: [['6 × 12 = <b>72 €</b> ; 3 × 8 = <b>24 €</b>', 'Chaque ligne : quantité × prix unitaire HT.'], ['total HT : 72 + 24 = <b>96 €</b>', 'J’additionne les lignes.'], ['TVA : 96 × 0,2 = <b>19,20 €</b>', 'La TVA est 20 % du total HT.'], ['total TTC : 96 + 19,20 = <b>115,20 €</b>', 'Total TTC = total HT + TVA.']], verif: '96 × 1,2 = 115,20 ✓', rep: 'Total HT : 96 € ; TVA : 19,20 € ; total TTC : 115,20 €.', go: ['e2'] },
    { titre: 'À toi : un placement à intérêts simples', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) place <b>1 500 €</b> à <b>2 % par an</b> pendant <b>3 ans</b>, avec des intérêts simples. Quelle somme possède-t-elle au bout de 3 ans ?`, trous: [0, 1, 2, 3],
      rows: [['intérêt d’un an : 1 500 × 0,02 = ⟦30⟧ €', 'Capital × taux.'], ['intérêts sur 3 ans : 30 × 3 = ⟦90⟧ €', 'Je multiplie par le nombre d’années.'], ['somme finale : 1 500 + 90 = ⟦1 590⟧ €', 'J’ajoute le capital de départ.'], ['contrôle : 1 590 − 1 500 = ⟦90⟧ €', 'La différence avec le capital donne les intérêts.']], verif: '30 € par an pendant 3 ans : 90 € ✓', rep: 'La boutique possède 1 590 € au bout de 3 ans.', go: ['e3'] }];
  c.entraine = [1, 2, 3].map(i => ({ id: `e${i}`, gen: `c4e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(120 * .7 === 84 && rnd(84 * .8, 2) === 67.2 && rnd(.7 * .8, 4) === .56 && rnd((1 - .56) * 100, 2) === 44 && 30 + 20 === 50, 'c4 p1');
  chk(40 * 18 === 720 && 720 * .9 === 648 && 648 + 25 === 673 && rnd(673 * 1.2, 2) === 807.6 && 40 * 17.5 === 700 && 700 + 40 === 740 && rnd(740 * 1.2, 2) === 888 && rnd(888 - 807.6, 2) === 80.4, 'c4 p2');
  chk(2400 * 2.5 / 100 === 60 && 60 * 3 === 180 && 2400 * 2 / 100 === 48 && 48 * 3 === 144 && 144 + 30 === 174 && 180 - 174 === 6 && 2400 + 180 === 2580, 'c4 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Deux démarques sur les manteaux',
      intro: `<p>Une boutique (inventée) vend un manteau ${H('120 €')}. Pour les soldes, elle applique une première démarque de ${H('30 %')}, puis une deuxième démarque de ${H('20 %')} sur le prix déjà réduit.</p>`,
      qs: [Q('a.', 'Calcule le prix après la première démarque, en euros.', '120 × 0,7 = 84 €', 84, { w: 22, lab: 'prix :' }), Q('b.', 'Calcule le prix final après la deuxième démarque, en euros.', '84 × 0,8 = 67,20 €', 67.2, { w: 22, lab: 'prix final :' }), Q('c.', 'Calcule le coefficient multiplicateur global des deux démarques.', '0,7 × 0,8 = 0,56', .56, { w: 22, lab: 'coefficient :' }), Q('d.', 'Calcule le pourcentage de baisse total.', '1 − 0,56 = 0,44, soit 44 %', 44, { w: 22, lab: 'baisse :' })],
      err: { 1: [{ v: 120 * .5, m: 'Tu as additionné les deux pourcentages (50 %). La deuxième démarque s’applique au prix déjà réduit.' }], 3: [{ v: 50, m: 'Les deux pourcentages ne s’additionnent pas : calcule d’abord le coefficient global.' }] },
      hints: ['Prix après une baisse de 30 % : prix × 0,7.', 'La deuxième démarque s’applique au prix de la question a.', 'Multiplie les deux coefficients.', 'Baisse totale = (1 − coefficient global) × 100.'], pouce: 'Deux baisses : on multiplie 0,7 × 0,8.',
      det: ['120 × (1 − 0,30) = 120 × 0,7 = 84 €.', '84 × (1 − 0,20) = 84 × 0,8 = 67,20 €.', '0,7 × 0,8 = 0,56.', '1 − 0,56 = 0,44, soit 44 % de baisse (et non 30 + 20 = 50 %).'], corr: 'a. 84 €. b. 67,20 €. c. 0,56. d. 44 %.' }),
    PB({ id: 'p2', etape: 3, lc: 2, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Calcule d’abord le total HT chez le fournisseur A, puis chez B : ensuite tu passeras au TTC.', autravail: { comp: 'val', txt: 'comparer deux devis et choisir le fournisseur le moins cher, TVA comprise.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel fournisseur choisir ?',
      intro: `<p>Une boutique (inventée) doit acheter ${H('40 présentoirs')}. Deux fournisseurs (inventés) envoient un devis. TVA : 20 %.</p>${tab(['', 'Prix d’un présentoir HT', 'Remise', 'Livraison HT'], [['Fournisseur A', '18 €', '10 % sur le prix des présentoirs', '25 €'], ['Fournisseur B', '17,50 €', 'aucune', '40 €']])}`,
      qs: [Q('a.', 'Calcule le prix HT des 40 présentoirs chez A, avant la remise, en euros.', '40 × 18 = 720 €', 720, { w: 22, lab: 'HT :' }), Q('b.', 'Calcule le total HT à payer chez A après la remise de 10 %, livraison comprise, en euros.', '720 × 0,9 = 648 ; 648 + 25 = 673 €', 673, { w: 22, lab: 'total HT A :' }), Q('c.', 'Calcule le total TTC chez A, en euros.', '673 × 1,2 = 807,60 €', 807.6, { w: 22, lab: 'TTC A :' }), Q('d.', 'Calcule le total TTC chez B (40 présentoirs, livraison comprise), en euros.', '40 × 17,50 = 700 ; 700 + 40 = 740 ; 740 × 1,2 = 888 €', 888, { w: 22, lab: 'TTC B :' }), BQ('e.', 'Quel fournisseur la boutique doit-elle choisir ? Justifier avec les deux totaux TTC.', 'val', 'A coûte 807,60 € TTC et B coûte 888 € TTC : A est moins cher de 80,40 €, donc on choisit le fournisseur A.', null, { lines: 3 })],
      err: { 1: [{ v: 720 * .9, m: 'Tu as oublié la livraison de 25 € HT.' }, { v: 720 * .9 + 25 * .9, m: 'La remise porte seulement sur le prix des présentoirs, pas sur la livraison.' }], 2: [{ v: 673 * .2, m: 'C’est le montant de la TVA. Le total TTC = total HT + TVA.' }] },
      hints: ['Prix des présentoirs = 40 × prix d’un présentoir.', 'Remise de 10 % : × 0,9 ; puis ajoute la livraison (non remisée).', 'Total TTC = total HT × 1,2.', 'Chez B, il n’y a pas de remise : 40 × 17,50 + 40, puis × 1,2.', 'Compare les deux totaux TTC.'], pouce: 'TTC = (présentoirs remisés + livraison) × 1,2.',
      det: ['40 × 18 = 720 €.', '720 × (1 − 0,10) = 648 € ; 648 + 25 = 673 € HT.', '673 × 1,2 = 807,60 € TTC.', '40 × 17,50 = 700 € ; 700 + 40 = 740 € HT ; 740 × 1,2 = 888 € TTC.', '807,60 € (A) est inférieur à 888 € (B), avec 80,40 € d’écart. La boutique choisit le fournisseur A.'], corr: 'a. 720 €. b. 673 €. c. 807,60 €. d. 888 €. e. Le fournisseur A.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 3, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Calcule les intérêts de chaque offre sur 3 ans (sans oublier la prime de B), puis compare.', autravail: { comp: 'val', txt: 'choisir le placement le plus intéressant pour une trésorerie.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel placement choisir ?',
      intro: `<p>Une enseigne (inventée) veut placer ${H('2 400 €')} pendant ${H('3 ans')}. Deux offres (inventées), à intérêts simples. ${H('Offre A')} : 2,5 % par an. ${H('Offre B')} : 2 % par an, plus une prime de ${H('30 €')} versée à la fin des 3 ans. L’enseigne choisit l’offre qui rapporte le plus d’argent.</p>`,
      qs: [BQ('1', 'Calculer l’intérêt reçu en un an avec l’offre A, en euros.', 'rea', '2 400 × 0,025 = 60 €', 60, { w: 22 }), BQ('2', 'Calculer les intérêts reçus en 3 ans avec l’offre A, en euros.', 'rea', '60 × 3 = 180 €', 180, { w: 22 }), BQ('3', 'Calculer le gain total en 3 ans avec l’offre B (intérêts et prime), en euros.', 'rea', '2 400 × 0,02 = 48 € par an ; 48 × 3 = 144 € ; 144 + 30 = 174 €', 174, { w: 22 }), BQ('4', 'Calculer l’écart de gain entre les deux offres, en euros.', 'ana', '180 − 174 = 6 €', 6, { w: 22 }), BQ('5', 'Quelle offre l’enseigne choisit-elle ? Justifier avec les deux gains.', 'val', 'A rapporte 180 € et B rapporte 174 € : A rapporte 6 € de plus, donc l’enseigne choisit l’offre A.', null, { lines: 3 })],
      err: { 0: [{ v: 2.5, m: 'C’est le taux. L’intérêt d’un an est le capital multiplié par le taux écrit en décimal.' }], 2: [{ v: 144, m: 'Tu as oublié la prime de 30 € versée à la fin.' }, { v: 48, m: '48 € est l’intérêt d’un an. Multiplie par 3, puis ajoute la prime.' }] },
      hints: ['Intérêt d’un an = capital × taux ÷ 100.', 'Multiplie l’intérêt d’un an par 3.', 'Offre B : intérêts de 3 ans, puis ajoute la prime.', 'Écart = gain de A − gain de B.', 'L’offre qui rapporte le plus gagne.'], pouce: 'Gain de B = 3 × (2 400 × 0,02) + 30.',
      det: ['2 400 × 0,025 = 60 €.', '60 × 3 = 180 €.', 'B : 2 400 × 0,02 = 48 € par an ; 48 × 3 = 144 € ; 144 + 30 = 174 €.', '180 − 174 = 6 €.', 'A rapporte 180 € et B rapporte 174 € : A rapporte 6 € de plus. L’enseigne choisit l’offre A.'], corr: '1. 60 €. 2. 180 €. 3. 174 €. 4. 6 €. 5. L’offre A.' })];

  c.bilan = [['Je sais calculer le prix après deux réductions successives.', ['e1', 'p1']], ['Je sais compléter un devis ou une facture : total HT, TVA, total TTC, acompte.', ['e2', 'p2']], ['Je sais calculer l’intérêt simple d’un placement.', ['e3', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Baisse de r %</b> : coefficient 1 − r ÷ 100. Deux baisses successives : on <b>multiplie</b> les coefficients.', '<b>Facture</b> : ligne = quantité × prix unitaire HT ; total HT = somme des lignes ; TVA = 20 % du total HT ; total TTC = HT × 1,2.', '<b>Acompte</b> = pourcentage du total ; <b>reste à payer</b> = total − acompte.', '<b>Intérêt simple</b> : I = capital × taux ÷ 100 × nombre d’années.', 'Somme finale = capital + intérêts.'],
    methode: ['Pour deux évolutions, je calcule chaque coefficient, puis je multiplie.', 'Sur une facture, je calcule les lignes avant de calculer la TVA.', 'Je compare deux offres avec le même type de total (tous deux TTC, par exemple).', 'Je vérifie l’ordre de grandeur : un prix final après baisse est plus petit que le prix de départ.'],
    exemple: `<p>80 € baisse de 25 % puis de 10 % : 80 × 0,75 × 0,9 = 54 €. Coefficient global 0,675 : baisse totale 32,5 %.</p><p>Facture : 4 × 18 + 10 × 2,50 = 97 € HT ; TVA 19,40 € ; TTC 116,40 €.</p>`,
    pieges: ['Additionner deux pourcentages de baisse successifs.', 'Calculer la TVA sur le total TTC.', 'Oublier la livraison ou la prime dans la comparaison d’offres.', 'Multiplier l’intérêt par le nombre d’années sans avoir calculé l’intérêt d’une année.'],
    flash: [['Coefficient d’une baisse de 20 % puis de 10 % ?', '0,72'], ['3 × 15 € HT : total de la ligne ?', '45 €'], ['500 € à 4 % : intérêt d’un an ?', '20 €'], ['HT 150 € : TTC avec 20 % de TVA ?', '180 €']]
  };
  chk(.8 * .9 === .7200000000000001 || rnd(.8 * .9, 2) === .72, 'c4 fiche');
  chk(3 * 15 === 45 && 500 * .04 === 20 && 150 * 1.2 === 180, 'c4 fiche 2');
  c.words = require('./gl3')('c4');
  return c;
};
