/* Chapitre 1 · Calculs commerciaux et financiers — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Sonnet 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : l’« Atelier Mia » (bougies). Enseignes, prix et clients sont inventés ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c1', n: 1, col: 'nombre', icone: '💶', dom: 'Algèbre-analyse · calculs commerciaux et financiers', titre: 'Calculs commerciaux et financiers', sous: 'Coûts, résultat et intérêts' };
  c.parties = [{ t: 'Coûts et résultat', n: [1, 2] }, { t: 'Intérêts simples', n: [3, 4] }];
  c.travail = { question: `Mia fabrique des bougies. Chaque mois, elle paie ${H('600 € de charges fixes')}, puis ${H('4 €')} par bougie fabriquée. Elle vend chaque bougie ${H('12 € HT')}. Si elle en vend ${H('100')}, que lui reste-t-il à la fin du mois ? Tu sauras répondre dès la première leçon, et trouver le seuil de rentabilité au chapitre 2.` };
  c.objectifs = ['Je saurai calculer un coût total, une recette et un résultat.', 'Je saurai calculer un coût moyen et un coût marginal.', 'Je saurai calculer des intérêts simples.', 'Je saurai passer d’un taux annuel à un taux mensuel, par quinzaine ou par jour.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème : remplit la page */
  c.mtEnd = true;
  c.depart = 'c1';

  /* ---------- données du fil rouge : Atelier Mia ---------- */
  const cf = 600, cv = 4, p = 12;
  const C = q => cf + cv * q, Rec = q => p * q, B = q => Rec(q) - C(q);
  chk(C(100) === 1000 && Rec(100) === 1200 && B(100) === 200 && C(101) - C(100) === 4 && C(100) / 100 === 10, 'c1 données de Mia');
  chk(C(50) === 800 && Rec(50) === 600 && B(50) === -200, 'c1 notion 1 : q = 50');
  chk(C(25) / 25 === 28 && C(50) / 50 === 16 && C(100) / 100 === 10 && C(200) / 200 === 7 && C(400) / 400 === 5.5, 'c1 notion 2 : coûts moyens');
  chk(2000 * .03 === 60 && 2000 * .03 * .5 === 30 && 2000 + 30 === 2030, 'c1 notion 3');
  chk(rnd(3 / 12, 4) === .25 && rnd(3 / 24, 4) === .125 && rnd(3 / 360, 4) === .0083 && rnd(2000 * .03 * 45 / 360, 2) === 7.5 && rnd(2.4 / 12, 2) === .2, 'c1 notion 4');

  /* ---------- méthodes visuelles ---------- */
  // 1. le mois de Mia : 100 bougies, coûts fixes + variables, recette, résultat (1 € = 0,4 unité de dessin)
  const k = 0.4, x0 = 60;
  const pile = S(600, 252, st(1, SN(1, 24, 58) + T(300, 28, 'q = 100 bougies vendues', { fs: 15, c: 'ts' }) + Rc(x0, 40, cf * k, 40, { c: 'k2', rx: 4 }) + T(x0 + cf * k / 2, 65, 'fixes 600 €', { fs: 15 }))
    + st(2, SN(2, 24, 112) + Rc(x0 + cf * k, 40, 400 * k, 40, { c: 'k', rx: 4 }) + T(x0 + (cf + 200) * k, 65, 'variable 400 €', { fs: 15, c: 'tw' }) + Br(x0, x0 + 1000 * k, 84, 'coût total C(100) = 1 000 €', { fs: 15 }))
    + st(3, SN(3, 24, 152) + Rc(x0, 140, 1200 * k, 40, { c: 'wh', rx: 4 }) + T(x0 + 600 * k, 165, 'recette R(100) = 12 × 100 = 1 200 €', { fs: 15 }))
    + st(4, SN(4, 24, 222) + Rc(x0 + 1000 * k, 140, 200 * k, 40, { c: 'k', rx: 4 }) + Br(x0 + 1000 * k, x0 + 1200 * k, 184, 'résultat 200 €', { fs: 15 }) + T(300, 240, 'résultat = recette − coût total = 1 200 − 1 000 = 200 €', { fs: 16, c: 'kt' })),
  'Cinq barres à la même échelle pour 100 bougies : charges fixes 600 euros, coût variable 400 euros, coût total 1 000 euros, recette 1 200 euros, résultat 200 euros');
  // 2. coût moyen : barres pour 25, 50, 100, 200 et 400 bougies, et coût marginal (trait pointillé)
  const qs = [25, 50, 100, 200, 400], cms = qs.map(q => C(q) / q), base = 196, u = 5.4;
  const bx = i => 44 + i * 78;
  const grid = [0, 10, 20, 30].map(v => `<line x1="40" y1="${base - v * u}" x2="440" y2="${base - v * u}" class="ks" stroke-width="${v ? 0.8 : 2}" opacity="${v ? 0.35 : 1}"/>` + (v ? T(34, base - v * u + 4, String(v), { fs: 11, a: 'end', c: 'ts' }) : T(34, base + 4, '0', { fs: 11, a: 'end', c: 'ts' }))).join('');
  const barres = cms.map((v, i) => Rc(bx(i), base - v * u, 56, v * u, { c: 'k2', rx: 3 }) + T(bx(i) + 28, base - v * u - 6, fr(v) + ' €', { fs: 13 }) + T(bx(i) + 28, base + 17, String(qs[i]), { fs: 13, c: 'ts' })).join('');
  const moyen = S(600, 252, st(1, SN(1, 24, 38) + T(240, 24, 'Coût moyen d’une bougie (en €)', { fs: 14, c: 'ts' }) + grid + T(240, 238, 'nombre de bougies fabriquées', { fs: 12, c: 'ts' }))
    + st(2, SN(2, 24, 92) + barres)
    + st(3, SN(3, 24, 146) + `<line x1="40" y1="${base - 4 * u}" x2="446" y2="${base - 4 * u}" stroke="#C2332A" stroke-width="2.6" stroke-dasharray="8 5"/>` + T(452, base - 4 * u - 2, 'coût marginal', { fs: 13, a: 'start', fill: '#C2332A' }) + T(452, base - 4 * u + 15, '4 € (pointillés)', { fs: 13, a: 'start', fill: '#C2332A' }))
    + st(4, SN(4, 24, 200) + T(520, 80, 'le coût moyen', { fs: 13, c: 'kt' }) + T(520, 98, 'baisse mais reste', { fs: 13, c: 'kt' }) + T(520, 116, 'au-dessus de 4 €', { fs: 13, c: 'kt' })),
  'Cinq barres : le coût moyen d’une bougie vaut 28, 16, 10, 7 puis 5,50 euros quand on en fabrique 25, 50, 100, 200 puis 400 ; le coût marginal reste à 4 euros');
  // 3. intérêts simples : le capital augmente de 60 € par an
  const inter = S(600, 236, st(1, SN(1, 24, 52) + Rc(40, 30, 120, 44, { c: 'k2', rx: 8 }) + T(100, 58, '2 000 €', { fs: 19 }) + T(100, 90, 'capital placé', { fs: 13, c: 'ts' }))
    + st(2, SN(2, 24, 126) + Ar(168, 52, 232, 52, { w: 3 }) + T(200, 42, '+ 60 €', { fs: 15, c: 'kt' }) + Rc(240, 30, 120, 44, { c: 'k2', rx: 8 }) + T(300, 58, '2 060 €', { fs: 19 }) + T(300, 90, 'après 1 an', { fs: 13, c: 'ts' }) + Ar(368, 52, 432, 52, { w: 3 }) + T(400, 42, '+ 60 €', { fs: 15, c: 'kt' }) + Rc(440, 30, 120, 44, { c: 'k2', rx: 8 }) + T(500, 58, '2 120 €', { fs: 19 }) + T(500, 90, 'après 2 ans', { fs: 13, c: 'ts' }))
    + st(3, SN(3, 24, 150) + T(300, 124, 'Chaque année : 2 000 × 0,03 = 60 €, toujours sur les 2 000 € de départ.', { fs: 15, c: 'kt' }) + T(300, 148, '6 mois = 0,5 an : 60 × 0,5 = 30 € d’intérêts, soit 2 030 €.', { fs: 15, c: 'kt' }))
    + st(4, SN(4, 24, 206) + Rc(100, 170, 400, 44, { c: 'k', rx: 10 }) + T(300, 198, 'I = C × t × n', { fs: 21, c: 'tw' })),
  'Un capital de 2 000 euros placé à 3 pour cent : plus 60 euros chaque année, donc 2 060 puis 2 120 euros ; au bout de 6 mois, 30 euros d’intérêts');
  // 4. l’échelle des taux
  const lad = (y, lab, val) => Rc(150, y, 300, 40, { c: 'k2', rx: 8 }) + T(300, y + 26, `${lab} : ${val}`, { fs: 15 });
  const ech = S(600, 300, st(1, SN(1, 24, 34) + lad(14, 'taux annuel', '3 %')) + st(2, SN(2, 24, 108) + Ar(300, 56, 300, 86, { w: 3, lab: '÷ 12', dx: 34, dy: 6 }) + lad(88, 'taux mensuel', '0,25 %'))
    + st(3, SN(3, 24, 182) + Ar(300, 130, 300, 160, { w: 3, lab: '÷ 2', dx: 34, dy: 6 }) + lad(162, 'par quinzaine', '0,125 %'))
    + st(4, SN(4, 24, 256) + `<path d="M456 34H540V260H456" fill="none" class="ks" stroke-width="2.4" stroke-dasharray="6 4"/>` + T(498, 150, '÷ 360', { fs: 15, c: 'kt' }) + lad(236, 'taux par jour', '≈ 0,0083 %') + T(300, 292, '1 an = 12 mois = 24 quinzaines = 360 jours (année commerciale)', { fs: 13, c: 'ts' })),
  'De 3 % par an à 0,25 % par mois, 0,125 % par quinzaine et environ 0,0083 % par jour');

  c.notions = [
    { titre: 'Coût total, recette et résultat', decouvre: { txt: `Mia a ${H('600 € de charges fixes')} par mois. Chaque bougie lui coûte ${H('4 €')} à fabriquer et elle la vend ${H('12 €')}. Combien lui reste-t-il si elle vend ${H('100 bougies')} ?`, img: '' },
      methode: ['Je repère les coûts fixes (600 €), le coût d’une bougie (4 €), le prix de vente (12 €) et le nombre de bougies (100).', 'Je calcule le coût total : coûts fixes + coût d’une bougie × nombre. C(100) = 600 + 4 × 100 = 1 000 €.', 'Je calcule la recette : prix de vente × nombre. R(100) = 12 × 100 = 1 200 €.', 'Je calcule le résultat : recette − coût total = 1 200 − 1 000 = 200 €. Un résultat négatif est une perte.'],
      vois: pile,
      solution: `<p>Pour 100 bougies, le résultat est de <b>200 €</b>.</p><p>Pour 50 bougies : C = 800 €, R = 600 €, donc le résultat est de <b>− 200 €</b> : une perte.</p>`,
      retiens: `<p>${FM(R`C(q)=\text{coûts fixes}+\text{coût par article}\times q`)}</p><p>${FM(R`R(q)=\text{prix}\times q \qquad B(q)=R(q)-C(q)`)}</p><p>Pour Mia : ${FM(R`C(q)=600+4q,\ R(q)=12q,\ B(q)=8q-600`)}</p>`,
      attention: 'Le résultat se calcule toujours « recette − coût total ». Dans l’autre sens, le signe est faux.',
      amoi: [['Charges fixes : 500 €. Coût d’un article : 3 €. Prix de vente : 8 €. Résultat pour 200 articles ?', 'C = 500 + 600 = 1 100 € ; R = 1 600 € ; résultat = 500 €'], ['Pour 40 articles, la recette est de 320 € et le coût total de 380 €. Résultat ?', '320 − 380 = − 60 € : une perte']] },
    { titre: 'Coût moyen et coût marginal', decouvre: { txt: `Pour 100 bougies, le coût total est ${H('1 000 €')}. Pour 101 bougies, il est de ${H('1 004 €')}. Combien coûte une bougie « en moyenne » ? Et la 101e ?`, img: '' },
      methode: ['Je calcule le coût total pour la quantité demandée : C(100) = 1 000 €.', 'Je divise par le nombre d’articles pour le coût moyen : 1 000 ÷ 100 = 10 € par bougie.', 'Pour le coût marginal, je calcule le coût d’un article de plus : C(101) − C(100) = 1 004 − 1 000 = 4 €.', 'Je compare : le coût moyen (10 €) contient les charges fixes, pas le coût marginal (4 €).'],
      vois: moyen,
      solution: `<p>Une bougie coûte <b>10 € en moyenne</b>. La 101e coûte <b>4 €</b> de plus : c’est le coût marginal.</p><p>Plus Mia fabrique, plus les charges fixes se partagent : pour 400 bougies, le coût moyen tombe à 2 200 ÷ 400 = <b>5,50 €</b>.</p>`,
      retiens: `<p>${FM(R`CM(q)=\dfrac{C(q)}{q}`)}</p><p>${FM(R`\text{coût marginal}=C(q+1)-C(q)`)}</p><p>Pour Mia : ${FM(R`CM(q)=\dfrac{600+4q}{q}=4+\dfrac{600}{q}`)}</p>`,
      attention: 'Le coût moyen et le coût marginal ne sont pas le même nombre : le coût moyen partage tout le coût total (charges fixes comprises), le coût marginal ne compte que l’article en plus.',
      amoi: [['Le coût total de 50 articles est de 800 €. Coût moyen ?', '800 ÷ 50 = 16 €'], ['C(50) = 800 € et C(51) = 804 €. Coût marginal ?', '804 − 800 = 4 €']] },
    { titre: 'Les intérêts simples', decouvre: { txt: `Mia place ${H('2 000 €')} à ${H('3 % par an')}. Chaque année, les intérêts sont calculés sur les 2 000 € de départ. Combien reçoit-elle au bout de ${H('6 mois')} ?`, img: '' },
      methode: ['Je repère le capital (2 000 €), le taux annuel (3 %) et la durée (6 mois).', 'J’écris le taux en décimal : 3 % = 0,03. Je convertis la durée en années : 6 ÷ 12 = 0,5 an.', 'Je calcule les intérêts : I = C × t × n = 2 000 × 0,03 × 0,5 = 30 €.', 'Je calcule la valeur acquise : capital + intérêts = 2 000 + 30 = 2 030 €.'],
      vois: inter,
      solution: `<p>Mia reçoit <b>30 €</b> d’intérêts : sa valeur acquise est de <b>2 030 €</b>.</p><p>Avec des intérêts simples, chaque année rapporte le même montant : 60 €.</p>`,
      retiens: `<p>${FM(R`I=C\times t\times n \qquad V=C+I`)}</p><p>C : capital · t : taux annuel (décimal) · n : durée en années · V : valeur acquise.</p>`,
      attention: 'La durée de la formule est en années : 6 mois s’écrit 0,5, pas 6. Et 3 % s’écrit 0,03.',
      amoi: [['1 500 € à 2 % par an pendant 1 an. Intérêts ?', '1 500 × 0,02 × 1 = 30 €'], ['1 800 € à 4 % par an pendant 9 mois. Intérêts ?', '1 800 × 0,04 × 0,75 = 54 €']] },
    { titre: 'Les taux : an, mois, quinzaine, jour', decouvre: { txt: `Un placement de Mia est payé à la quinzaine. Son taux annuel est ${H('3 %')}. Quel est le taux pour une quinzaine ? Et pour un jour ?`, img: '' },
      methode: ['Je repère le taux annuel : 3 %.', 'Une année compte 12 mois : taux mensuel = 3 ÷ 12 = 0,25 %.', 'Un mois compte 2 quinzaines : taux par quinzaine = 3 ÷ 24 = 0,125 %. L’année commerciale compte 360 jours : taux par jour = 3 ÷ 360 ≈ 0,0083 %.', 'Je multiplie ensuite par le nombre de périodes. Pour 45 jours : I = 2 000 × 0,03 × 45 ÷ 360 = 7,50 €.'],
      vois: ech,
      solution: `<p>Le taux est de <b>0,125 %</b> par quinzaine et d’environ <b>0,0083 %</b> par jour.</p><p>2 000 € placés 45 jours à 3 % rapportent <b>7,50 €</b>.</p>`,
      retiens: `<p>${FM(R`t_{\text{mois}}=\dfrac{t}{12}\quad t_{\text{quinzaine}}=\dfrac{t}{24}\quad t_{\text{jour}}=\dfrac{t}{360}`)}</p><p>Intérêts sur j jours : ${FM(R`I=C\times t\times\dfrac{j}{360}`)}</p>`,
      attention: 'Ne mélange pas les unités : un taux mensuel se multiplie par un nombre de mois, un taux annuel par un nombre d’années.',
      amoi: [['Taux annuel de 2,4 %. Taux mensuel ?', '2,4 ÷ 12 = 0,2 %'], ['Taux annuel de 3,6 %. Taux par quinzaine ?', '3,6 ÷ 24 = 0,15 %']] }];

    c.mots = [['coûts fixes', 'dépenses qui ne changent pas avec le nombre d’articles', 'Le loyer fait partie des coûts fixes.'], ['coût variable', 'dépense qui augmente avec le nombre d’articles', 'La cire est un coût variable.'], ['coût total', 'coûts fixes plus coût variable', 'Pour 100 bougies, le coût total est 1 000 €.'], ['recette', 'argent encaissé grâce aux ventes', 'La recette est de 1 200 €.'], ['résultat', 'recette moins coût total : bénéfice ou perte', 'Le résultat du mois est de 200 €.'], ['coût moyen', 'coût total divisé par le nombre d’articles', 'Le coût moyen d’une bougie est de 10 €.'], ['coût marginal', 'coût de l’article supplémentaire', 'Une bougie de plus coûte 4 € : c’est le coût marginal.'], ['intérêts simples', 'intérêts toujours calculés sur le capital de départ', 'Les intérêts simples sont de 30 €.'], ['valeur acquise', 'capital plus intérêts', 'La valeur acquise est de 2 030 €.']];

  /* ---------- exercices résolus ---------- */
  chk(C(250) === 1600 && Rec(250) === 3000 && B(250) === 1400 && 1600 / 250 === 6.4, 'c1 résolu 1');
  chk(rnd(3500 * .024 * .75) === 63 && 3500 + 63 === 3563 && rnd(3500 * .002 * 9) === 63, 'c1 résolu 2');
  c.resolus = [
    { titre: 'Coût, recette, résultat et coût moyen', outil: '🧮 calculatrice', enonce: `Pour la commande de Noël, Mia fabrique ${H('250 bougies')}. Charges fixes : ${H('600 €')}. Fabrication : ${H('4 €')} par bougie. Prix de vente : ${H('12 € HT')}. Calcule le coût total, la recette, le résultat et le coût moyen d’une bougie.`,
      rows: [['C(250) = 600 + 4 × 250 = <b class="nw">1 600 €</b>', 'Charges fixes plus coût variable.'], ['R(250) = 12 × 250 = <b class="nw">3 000 €</b>', 'Prix de vente multiplié par le nombre.'], ['B(250) = 3 000 − 1 600 = <b class="nw">1 400 €</b>', 'Recette moins coût total.'], ['CM(250) = 1 600 ÷ 250 = <b class="nw">6,40 €</b>', 'Le coût total est partagé entre les 250 bougies.']], verif: 'Le coût moyen, 6,40 €, est plus grand que 4 € (une bougie) et plus petit que 12 € (le prix) : c’est plausible.', rep: 'Le résultat est de 1 400 € et le coût moyen de 6,40 € par bougie.', go: ['e1', 'e2'] },
    { titre: 'À toi : intérêts simples', outil: '🧮 calculatrice', enonce: `Mia place ${H('3 500 €')} à ${H('2,4 % par an')} pendant ${H('9 mois')}, en intérêts simples. Calcule les intérêts et la valeur acquise.`, trous: [0, 1, 2, 3],
      rows: [['n = 9 ÷ 12 = ⟦0,75⟧ an', 'Je convertis la durée en années.'], ['I = 3 500 × 0,024 × 0,75 = ⟦63⟧ €', 'Capital × taux (décimal) × durée.'], ['V = 3 500 + ⟦63⟧ = ⟦3 563⟧ €', 'Valeur acquise : capital plus intérêts.'], ['t<sub>mois</sub> = 2,4 ÷ 12 = ⟦0,2⟧ %', 'Taux mensuel, pour contrôler le résultat.']], verif: '3 500 × 0,002 × 9 = 63 € : même résultat avec le taux mensuel ✓.', rep: 'Les intérêts sont de 63 € et la valeur acquise de 3 563 €.', go: ['e3'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c1e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(C(180) === 1320 && Rec(180) === 2160 && B(180) === 840 && rnd(1320 / 180) === 7.33, 'c1 p1');
  chk(rnd(8000 * .024 * 10 / 12) === 160 && rnd(.024 / 12 * 100, 4) === .2 && rnd(8000 * .0021 * 10) === 168 && 168 - 160 === 8, 'c1 p2');
  chk(C(240) - C(180) === 240 && 60 * 5 === 300 && 300 - 240 === 60 && C(240) / 240 === 6.5, 'c1 pd');
    c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Le mois de novembre', intro: `<p>En novembre, Mia a vendu ${H('180 bougies')} à ${H('12 € HT')}. Ses charges fixes sont de ${H('600 €')} et chaque bougie coûte ${H('4 €')} à fabriquer.</p>`,
      qs: [Q('a.', 'Calcule le coût total du mois.', '600 + 4 × 180 = 1 320 €', 1320, { w: 30 }), Q('b.', 'Calcule la recette.', '12 × 180 = 2 160 €', 2160, { w: 30 }), Q('c.', 'Calcule le résultat.', '2 160 − 1 320 = 840 €', 840, { w: 30 }), Q('d.', 'Calcule le coût moyen d’une bougie, au centime près.', '1 320 ÷ 180 ≈ 7,33 €', 7.33, { w: 30 })],
      err: { 0: [{ v: 720, m: 'Tu as oublié les charges fixes de 600 €.' }], 2: [{ v: -840, m: 'Le résultat est « recette − coût total », pas l’inverse.' }], 3: [{ v: 4, m: 'Le coût moyen partage le coût total entre toutes les bougies : ce n’est pas le coût variable.' }] },
      hints: ['Le coût total, c’est les charges fixes plus 180 fois 4 €.', 'La recette, c’est 180 fois le prix de vente.', 'Le coût moyen : coût total divisé par 180.'], pouce: 'Calcule d’abord le coût total, puis la recette : le résultat est leur différence.', det: ['600 + 4 × 180 = 600 + 720 = 1 320 €.', '12 × 180 = 2 160 €.', '2 160 − 1 320 = 840 €.', '1 320 ÷ 180 = 7,333… ≈ 7,33 €.'], corr: 'a. 600 + 720 = 1 320 €. b. 2 160 €. c. 840 €. d. 1 320 ÷ 180 ≈ 7,33 €.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Pour comparer deux offres, ramène-les à la même unité de temps : ici, le mois ou l’année.', autravail: { comp: 'ana', txt: 'comparer deux offres de placement pour faire fructifier la trésorerie d’une boutique.' }, comps: ['ana', 'rea', 'val'], titre: 'Placer la trésorerie',
      intro: `<p>Mia place ${H('8 000 €')} pendant ${H('10 mois')} (intérêts simples). La banque A propose ${H('2,4 % par an')}. La banque B propose ${H('0,21 % par mois')}.</p>`,
      qs: [Q('a.', 'Calcule les intérêts avec la banque A.', '8 000 × 0,024 × 10 ÷ 12 = 160 €', 160, { w: 30 }), Q('b.', 'Donne le taux mensuel équivalent de la banque A (en %).', '2,4 ÷ 12 = 0,2 %', 0.2, { w: 24, tol: .0006 }), Q('c.', 'Calcule les intérêts avec la banque B.', '8 000 × 0,0021 × 10 = 168 €', 168, { w: 30 }), Q('d.', 'De combien d’euros la meilleure offre rapporte-t-elle de plus ?', '168 − 160 = 8 € : la banque B est meilleure', 8, { w: 30 })],
      err: { 0: [{ v: 1920, m: 'La durée est de 10 mois : 10 ÷ 12 d’année, pas 10 ans.' }, { v: 192, m: 'Tu as calculé les intérêts d’une année. Multiplie par 10 ÷ 12.' }], 2: [{ v: 16.8, m: 'Le taux de B est mensuel : multiplie par 10 mois, pas par 1.' }] },
      hints: ['Offre A : taux annuel, durée en années (10 ÷ 12).', 'Offre B : taux mensuel, durée en mois (10).', 'Compare les intérêts obtenus sur la même durée.'], pouce: 'Pour A, la durée est 10 ÷ 12 d’année. Pour B, le taux est par mois : multiplie par 10.', det: ['10 mois = 10 ÷ 12 an : 8 000 × 0,024 × 10 ÷ 12 = 160 €.', '2,4 ÷ 12 = 0,2 % par mois.', '8 000 × 0,0021 × 10 = 168 €.', '168 − 160 = 8 €.'], corr: 'a. 160 €. b. 0,2 % par mois. c. 168 €. d. 8 € de plus avec la banque B.' }),
    PB({ id: 'pd', etape: 4, lc: 2, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. Le cœur du problème : une bougie de plus coûte 4 €, pas 6,50 €. Une question ratée ne fait pas un exercice raté : continue.', autravail: { comp: 'com', txt: 'décider d’accepter ou non une commande spéciale, et expliquer son choix à un client ou à sa tutrice.' }, comps: ['rea', 'ana', 'com'], titre: 'Accepter une commande spéciale',
      intro: `<p>Mia a déjà vendu ${H('180 bougies')} ce mois-ci. Une boutique voisine lui propose une commande de ${H('60 bougies de plus')} à ${H('5 € HT')} l’unité. Les charges fixes de ${H('600 €')} sont déjà payées ; une bougie coûte ${H('4 €')} à fabriquer.</p>`,
      qs: [BQ('1', 'Calculer le coût de fabrication des 60 bougies de la commande.', 'rea', '60 × 4 = 240 €', 240, { w: 28 }), BQ('2', 'Calculer la recette de cette commande.', 'rea', '60 × 5 = 300 €', 300, { w: 28 }), BQ('3', 'Calculer le résultat gagné grâce à cette commande.', 'rea', '300 − 240 = 60 €', 60, { w: 28 }), BQ('4', 'Calculer le coût moyen d’une bougie pour 240 bougies fabriquées (au centime).', 'ana', 'C(240) = 600 + 960 = 1 560 € ; 1 560 ÷ 240 = 6,50 €', 6.5, { w: 28 }), BQ('5', 'Justifier : Mia doit-elle accepter, alors que 5 € est inférieur au coût moyen ?', 'com', 'Oui : chaque bougie de la commande rapporte 5 € et coûte 4 € de plus (coût marginal) : résultat + 60 €.', null, { lines: 3 })],
      err: { 0: [{ v: 1560, m: 'Les charges fixes sont déjà payées : elles ne s’ajoutent pas à la commande.' }], 2: [{ v: 300, m: 'Tu as donné la recette. Le résultat enlève le coût de fabrication.' }], 3: [{ v: 4, m: 'Le coût moyen divise le coût total (charges fixes comprises) par 240.' }] },
      hints: ['Les charges fixes sont déjà payées : seule la fabrication des 60 bougies compte.', 'Le résultat de la commande : recette moins coût de fabrication.', 'Compare 5 € au coût marginal, pas au coût moyen.'], pouce: 'La commande ajoute 60 bougies : seul leur coût variable s’ajoute. Compare le prix de 5 € au coût marginal de 4 €.', det: ['60 × 4 = 240 €.', '60 × 5 = 300 €.', '300 − 240 = 60 €.', 'C(240) = 600 + 4 × 240 = 1 560 € ; 1 560 ÷ 240 = 6,50 €.', 'Le coût marginal est de 4 € : chaque bougie à 5 € rapporte 1 € de plus qu’elle ne coûte.'], corr: '1. 240 €. 2. 300 €. 3. 60 €. 4. 1 560 ÷ 240 = 6,50 €. 5. Elle accepte : 5 € > 4 € de coût marginal, le résultat augmente de 60 €.' })];


  c.bilan = [['Je sais calculer un coût total, une recette et un résultat.', ['e1', 'p1']], ['Je sais calculer un coût moyen et un coût marginal.', ['e2', 'pd']], ['Je sais calculer des intérêts simples.', ['e3', 'p2']], ['Je sais passer d’un taux annuel à un taux mensuel, par quinzaine ou par jour.', ['e4']]];
  c.fiche = {
    essentiel: ['<b>Coût total</b> C(q) = coûts fixes + coût par article × q. <b>Recette</b> R(q) = prix × q. <b>Résultat</b> = recette − coût total (négatif : une perte).', '<b>Coût moyen</b> = C(q) ÷ q. <b>Coût marginal</b> = C(q + 1) − C(q) : le coût de l’article en plus.', '<b>Intérêts simples</b> : I = C × t × n, avec t en décimal et n en années. Valeur acquise = capital + intérêts.', '<b>Taux</b> : mois = taux annuel ÷ 12 ; quinzaine = ÷ 24 ; jour = ÷ 360.'],
    methode: ['Je repère les coûts fixes, le coût par article, le prix et le nombre d’articles.', 'Je calcule dans l’ordre : coût total, recette, puis résultat.', 'Pour un placement, j’écris le taux en décimal et la durée en années.', 'Je vérifie l’ordre de grandeur : un résultat négatif est une perte.'],
    exemple: `<p>Mia : C(100) = 600 + 4 × 100 = 1 000 € ; R(100) = 1 200 € ; résultat 200 € ; coût moyen 10 € ; coût marginal 4 €.</p><p>2 000 € à 3 % pendant 6 mois : I = 2 000 × 0,03 × 0,5 = 30 €.</p>`,
    pieges: ['Oublier les charges fixes dans le coût total.', 'Calculer « coût total − recette » au lieu de « recette − coût total ».', 'Confondre coût moyen et coût marginal.', 'Écrire 6 au lieu de 0,5 pour 6 mois, ou 3 au lieu de 0,03.'],
    flash: [['Charges fixes 100 €, 2 € par article : coût de 10 articles ?', '120 €'], ['Recette 500 €, coût total 650 € : résultat ?', '− 150 €'], ['1 000 € à 2 % pendant 1 an : intérêts ?', '20 €'], ['Taux annuel de 6 % : taux mensuel ?', '0,5 %']]
  };
  chk(100 + 2 * 10 === 120 && 500 - 650 === -150 && 1000 * .02 === 20 && 6 / 12 === .5, 'c1 fiche');
  c.words = require('./gl3')('c1');
  return c;
};
