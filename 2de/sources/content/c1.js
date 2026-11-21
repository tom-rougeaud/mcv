/* Chapitre 1 · Prix, marges et TVA — Maths et MCV 2de Bac Pro (programme de mathématiques de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019).
   Les enseignes, boutiques et prix sont inventés ; les règles (taux de TVA, calculs de marge) sont celles du commerce. Tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd, e2 = x => fr(rnd(x, 2), 2), f1 = x => fr(rnd(x, 1), 1);

module.exports = function (chk) {
  const c = { id: 'c1', n: 1, col: 'nombre', icone: '🏷️', dom: 'Calculs commerciaux', titre: 'Prix, marges et TVA', sous: 'Pourcentages, évolutions, TVA, marge' };
  c.parties = [{ t: 'Les pourcentages', n: [1, 2, 3] }, { t: 'Les prix et la marge', n: [4, 5] }];
  c.travail = { question: `Une boutique prépare une promotion de ${H('− 30 %')} sur une doudoune à ${H('144 € TTC')}. Le magasin gagne-t-il encore assez d’argent ? Tu sauras répondre avec les notions 2, 4 et 5.` };
  c.objectifs = ['Je saurai calculer un pourcentage d’une quantité et écrire une proportion en pourcentage.', 'Je saurai appliquer une hausse ou une baisse avec un coefficient multiplicateur.', 'Je saurai calculer un taux d’évolution et enchaîner deux évolutions.', 'Je saurai passer du prix HT au prix TTC, et retrouver le prix HT.', 'Je saurai calculer une marge, un taux de marge et un taux de marque.'];
  c.mtEnd = true; /* contexte pro et « je fais le point » en fin de chapitre : le premier problème occupe déjà une page */
  c.depart = 'c1';

  /* ---------- contrôles des nombres du chapitre ---------- */
  chk(80 * .15 === 12 && 80 / 10 === 8 && 8 / 2 === 4 && 8 + 4 === 12 && 12 / 80 === .15, 'c1 notion 1');
  chk(rnd(60 * .65, 2) === 39 && 1 - .35 === .65 && rnd(50 * 1.2, 2) === 60, 'c1 notion 2');
  chk((92 - 80) / 80 === .15 && rnd(80 * 1.15, 2) === 92 && rnd(.8 * .9, 2) === .72 && rnd(100 * .72, 2) === 72 && rnd(1 - .72, 2) === .28, 'c1 notion 3');
  chk(250 * 1.2 === 300 && 300 - 250 === 50 && 300 / 1.2 === 250 && 250 * .2 === 50, 'c1 notion 4');
  chk(80 - 50 === 30 && 30 / 50 === .6 && 30 / 80 === .375, 'c1 notion 5');

  /* ---------- méthodes visuelles ---------- */
  // 1. pourcentage d’une quantité : une bande de 80 € partagée en dix parts
  const cut = Array.from({ length: 9 }, (_, i) => `<line x1="${108 + i * 48}" y1="44" x2="${108 + i * 48}" y2="74" class="ks" stroke-width="1.6"/>`).join('');
  const pct = S(600, 236, st(1, SN(1, 24, 58) + T(300, 34, 'Prix du pantalon : 80 €  =  100 %', { fs: 16 }) + Rc(60, 44, 480, 30, { c: 'k2', rx: 4 }) + cut)
    + st(2, SN(2, 24, 112) + Rc(60, 98, 48, 28, { c: 'k', rx: 4 }) + T(84, 117, '10 %', { fs: 14, c: 'tw' }) + T(124, 118, '= 80 ÷ 10 = 8 €', { fs: 16, a: 'start', c: 'kt' }))
    + st(3, SN(3, 24, 156) + Rc(60, 142, 24, 28, { c: 'k', rx: 4 }) + Rc(84, 142, 24, 28, { c: 'k2', rx: 4 }) + T(124, 162, '5 %  = 8 ÷ 2 = 4 €', { fs: 16, a: 'start', c: 'kt' }))
    + st(4, SN(4, 24, 210) + Rc(60, 186, 480, 44, { c: 'k', rx: 10 }) + T(300, 214, '15 % = 10 % + 5 % = 8 € + 4 € = 12 €', { fs: 18, c: 'tw' })),
  'Une bande de 80 euros partagée en dix parts : 10 pour cent valent 8 euros, 5 pour cent valent 4 euros, donc 15 pour cent valent 12 euros');
  // 2. coefficient multiplicateur : baisse de 35 %, puis hausse de 20 %
  const coef = S(600, 244, st(1, SN(1, 24, 38) + Rc(40, 22, 120, 44, { c: 'k2', rx: 8 }) + T(100, 52, '60 €', { fs: 20 }) + Ar(168, 44, 432, 44, { w: 3 }) + T(300, 36, '× 0,65', { fs: 18, c: 'kt' }) + Rc(440, 22, 120, 44, { c: 'k', rx: 8 }) + T(500, 52, '39 €', { fs: 20, c: 'tw' }) + T(100, 84, 'départ', { fs: 13, c: 'ts' }) + T(500, 84, 'arrivée', { fs: 13, c: 'ts' }))
    + st(2, SN(2, 24, 112) + T(60, 117, 'Baisse de 35 % : 100 % − 35 % = 65 % = 0,65', { fs: 17, a: 'start', c: 'kt' }))
    + st(3, SN(3, 24, 156) + Rc(40, 140, 120, 36, { c: 'k2', rx: 8 }) + T(100, 165, '50 €', { fs: 18 }) + Ar(168, 158, 432, 158, { w: 3 }) + T(300, 150, '× 1,20', { fs: 18, c: 'kt' }) + Rc(440, 140, 120, 36, { c: 'k', rx: 8 }) + T(500, 165, '60 €', { fs: 18, c: 'tw' }) + T(300, 194, 'Hausse de 20 % : 100 % + 20 % = 120 % = 1,20', { fs: 17, c: 'kt' }))
    + st(4, SN(4, 24, 228) + T(300, 233, 'valeur d’arrivée = valeur de départ × coefficient', { fs: 17 })),
  'Une flèche de 60 euros à 39 euros avec le coefficient 0,65, puis une flèche de 50 euros à 60 euros avec le coefficient 1,20');
  // 3. taux d’évolution et évolutions successives
  const taux = S(600, 256, st(1, SN(1, 24, 38) + Rc(40, 22, 120, 44, { c: 'k2', rx: 8 }) + T(100, 52, '80 €', { fs: 20 }) + Ar(168, 44, 432, 44, { w: 3 }) + T(300, 34, '+ 12 €', { fs: 18, c: 'kt' }) + Rc(440, 22, 120, 44, { c: 'k', rx: 8 }) + T(500, 52, '92 €', { fs: 20, c: 'tw' }) + T(300, 66, 'variation : 92 − 80 = 12', { fs: 13, c: 'ts' }))
    + st(2, SN(2, 24, 100) + T(60, 105, 'On divise par la valeur de départ : 12 ÷ 80 = 0,15', { fs: 17, a: 'start', c: 'kt' }))
    + st(3, SN(3, 24, 140) + Rc(60, 120, 480, 36, { c: 'k', rx: 10 }) + T(300, 145, '0,15 × 100 = 15 : le taux d’évolution est + 15 %', { fs: 17, c: 'tw' }))
    + st(4, SN(4, 24, 196) + Rc(40, 176, 80, 36, { c: 'k2', rx: 8 }) + T(80, 200, '100', { fs: 17 }) + Ar(124, 194, 236, 194, { w: 3 }) + T(180, 186, '× 0,8', { fs: 15, c: 'kt' }) + Rc(240, 176, 80, 36, { c: 'k2', rx: 8 }) + T(280, 200, '80', { fs: 17 }) + Ar(324, 194, 436, 194, { w: 3 }) + T(380, 186, '× 0,9', { fs: 15, c: 'kt' }) + Rc(440, 176, 80, 36, { c: 'k', rx: 8 }) + T(480, 200, '72', { fs: 17, c: 'tw' }) + T(300, 238, '− 20 % puis − 10 % : 0,8 × 0,9 = 0,72, donc − 28 % (et non − 30 %)', { fs: 15, c: 'kt' })),
  'Un prix qui passe de 80 euros à 92 euros : plus 15 pour cent ; puis deux baisses de suite, moins 20 pour cent et moins 10 pour cent, qui donnent moins 28 pour cent');
  // 4. prix HT, TVA, TTC
  const ttc = S(600, 236, st(1, SN(1, 24, 70) + Rc(60, 54, 400, 36, { c: 'k2', rx: 4 }) + T(260, 78, 'prix HT : 250 €', { fs: 17 }) + Rc(460, 54, 80, 36, { c: 'k', rx: 4 }) + T(500, 78, 'TVA', { fs: 16, c: 'tw' }) + Br(60, 540, 48, 'prix TTC : 300 €', { up: true, fs: 17 }))
    + st(2, SN(2, 24, 130) + Ar(260, 100, 260, 140, { w: 3 }) + T(180, 126, '× 1,20', { fs: 17, c: 'kt' }) + T(330, 126, 'TVA de 20 % : 100 % + 20 % = 120 %', { fs: 14, a: 'start', c: 'ts' }))
    + st(3, SN(3, 24, 170) + T(60, 176, 'La TVA : 300 − 250 = 50 €  (ou 250 × 0,20)', { fs: 17, a: 'start', c: 'kt' }))
    + st(4, SN(4, 24, 214) + Rc(60, 194, 480, 34, { c: 'k', rx: 10 }) + T(300, 217, 'Pour retrouver le HT : 300 ÷ 1,20 = 250 €', { fs: 17, c: 'tw' })),
  'Une barre : prix HT de 250 euros plus TVA de 50 euros égalent prix TTC de 300 euros');
  // 5. marge, taux de marge, taux de marque
  const marge = S(600, 252, st(1, SN(1, 24, 70) + Rc(60, 54, 300, 36, { c: 'k2', rx: 4 }) + T(210, 78, 'coût d’achat HT : 50 €', { fs: 16 }) + Rc(360, 54, 180, 36, { c: 'k', rx: 4 }) + T(450, 78, 'marge : 30 €', { fs: 16, c: 'tw' }) + Br(60, 540, 48, 'prix de vente HT : 80 €', { up: true, fs: 17 }))
    + st(2, SN(2, 24, 126) + T(60, 132, 'Marge = 80 − 50 = 30 €', { fs: 17, a: 'start', c: 'kt' }))
    + st(3, SN(3, 24, 168) + Br(60, 360, 148, '', {}) + T(60, 176, 'Taux de marge : 30 ÷ 50 = 0,60 = 60 %', { fs: 17, a: 'start', c: 'kt' }) + T(60, 196, 'on divise par le coût d’achat', { fs: 13, a: 'start', c: 'ts' }))
    + st(4, SN(4, 24, 228) + T(60, 224, 'Taux de marque : 30 ÷ 80 = 0,375 = 37,5 %', { fs: 17, a: 'start', c: 'kt' }) + T(60, 244, 'on divise par le prix de vente HT', { fs: 13, a: 'start', c: 'ts' })),
  'Un prix de vente de 80 euros partagé en coût d’achat de 50 euros et marge de 30 euros ; taux de marge de 60 pour cent, taux de marque de 37,5 pour cent');

  c.notions = [
    { titre: 'Prendre un pourcentage', decouvre: { txt: `Une carte de fidélité donne ${H('15 % de réduction')} sur un pantalon à ${H('80 €')}. Quelle somme est retirée du prix ?`, img: '' },
      methode: ['Je repère la quantité (le prix : 80 €) et le pourcentage (15 %).', 'Je coupe 15 % en morceaux faciles : 10 % + 5 %.', 'Je calcule : 10 % de 80 = 8 € et 5 % de 80 = 4 €.', 'J’additionne : 8 + 4 = 12 €. Je contrôle avec 15 % = 0,15 : 80 × 0,15 = 12.'],
      vois: pct,
      solution: `<p>La réduction est de <b>12 €</b>. Le client paie 80 − 12 = 68 €.</p><p>Pour une proportion, on fait l’inverse : 12 € sur 80 €, c’est ${FM(R`\dfrac{12}{80}=0{,}15`)}, soit 15 %.</p>`,
      retiens: `<p>${FM(R`t\,\%\ \text{d’une quantité}=\text{quantité}\times\dfrac{t}{100}`)}</p><p>Proportion : ${FM(R`\text{pourcentage}=\dfrac{\text{partie}}{\text{total}}\times100`)}</p><p>Quelques repères : 10 % = un dixième, 25 % = un quart, 50 % = la moitié.</p>`,
      attention: '15 % de 80 n’est pas 80 ÷ 15. On multiplie par 0,15 (ou on coupe 15 % en 10 % + 5 %).',
      amoi: [['Calcule 25 % de 60 €.', '60 ÷ 4 = 15 €'], ['21 clients sur 60 paient sans contact. Quel pourcentage ?', '21 ÷ 60 = 0,35 = 35 %']] },
    { titre: 'Le coefficient multiplicateur', decouvre: { txt: `Un sac à dos coûte ${H('60 €')}. Il est soldé à ${H('− 35 %')}. Quel est son nouveau prix ?`, img: '' },
      methode: ['Je repère le sens : une baisse de 35 %. On garde 100 % − 35 % = 65 % du prix.', 'J’écris le coefficient multiplicateur : 65 % = 0,65.', 'Je multiplie le prix de départ par le coefficient : 60 × 0,65 = 39.', 'Je vérifie : une baisse donne un prix plus petit (39 € < 60 €), et le coefficient est plus petit que 1.'],
      vois: coef,
      solution: `<p>Le nouveau prix est <b>39 €</b>. La baisse est de 60 − 39 = 21 €.</p><p>Pour une hausse de 20 % sur 50 €, le coefficient est 1,20 : 50 × 1,20 = 60 €. Pour retrouver un prix de départ, on divise par le coefficient : 39 ÷ 0,65 = 60 €.</p>`,
      retiens: `<p>${FM(R`\text{hausse de } t\,\% : \ 1+\dfrac{t}{100}\qquad \text{baisse de } t\,\% : \ 1-\dfrac{t}{100}`)}</p><p>${FM(R`\text{valeur d’arrivée}=\text{valeur de départ}\times\text{coefficient}`)}</p><p>Valeur de départ = valeur d’arrivée ÷ coefficient.</p>`,
      attention: 'Après une baisse de 35 %, on ne multiplie pas par 0,35 : 0,35 est la part retirée. On garde 65 % du prix, donc on multiplie par 0,65.',
      amoi: [['Quel est le coefficient d’une hausse de 8 % ?', '1 + 0,08 = 1,08'], ['Un article à 120 € baisse de 25 %. Nouveau prix ?', '120 × 0,75 = 90 €']] },
    { titre: 'Taux d’évolution et évolutions successives', decouvre: { txt: `Un casque audio passe de ${H('80 €')} à ${H('92 €')}. De combien de pour cent le prix a-t-il augmenté ?`, img: '' },
      methode: ['Je calcule la variation : valeur d’arrivée − valeur de départ = 92 − 80 = 12 €.', 'Je divise la variation par la valeur de départ : 12 ÷ 80 = 0,15.', 'Je multiplie par 100 et je garde le signe : + 15 %.', 'Je vérifie avec le coefficient : 80 × 1,15 = 92.'],
      vois: taux,
      solution: `<p>Le taux d’évolution est de <b>+ 15 %</b>.</p><p>Deux évolutions de suite : une baisse de 20 % puis une baisse de 10 % donnent 0,8 × 0,9 = 0,72, soit <b>− 28 %</b> au total, et non − 30 %.</p>`,
      retiens: `<p>${FM(R`t=\dfrac{\text{valeur d’arrivée}-\text{valeur de départ}}{\text{valeur de départ}}`)}</p><p>${FM(R`\text{coefficient global}=\text{coefficient 1}\times\text{coefficient 2}`)}</p><p>Taux global = coefficient global − 1, en pourcentage.</p>`,
      attention: 'Les taux de deux évolutions successives ne s’additionnent pas : − 20 % puis − 10 % ne font pas − 30 %. On multiplie les coefficients.',
      amoi: [['Un prix passe de 50 € à 60 €. Taux d’évolution ?', '10 ÷ 50 = 0,2 = + 20 %'], ['Hausse de 10 % puis hausse de 10 % : coefficient global ?', '1,1 × 1,1 = 1,21']] },
    { titre: 'Prix HT, TVA et prix TTC', decouvre: { txt: `Une trottinette est vendue ${H('250 € HT')}. Le taux de TVA est de ${H('20 %')}. Quel prix paie le client en magasin ?`, img: '' },
      methode: ['Je repère le prix HT (hors taxes) : 250 €, et le taux de TVA : 20 %.', 'J’écris le coefficient : 100 % + 20 % = 120 % = 1,20.', 'Je calcule le prix TTC (toutes taxes comprises) : 250 × 1,20 = 300 €.', 'Je trouve la TVA : 300 − 250 = 50 €. Pour revenir au HT, je divise : 300 ÷ 1,20 = 250 €.'],
      vois: ttc,
      solution: `<p>Le client paie <b>300 € TTC</b>, dont 50 € de TVA.</p><p>En France, les taux de TVA courants sont 20 % (taux normal), 10 % (par exemple la restauration sur place) et 5,5 % (par exemple l’alimentation et les livres).</p><p class="srcl">Source : economie.gouv.fr, « Tout savoir sur la TVA » (taux en vigueur en 2026), consulté en novembre 2026.</p>`,
      retiens: `<p>${FM(R`\text{TTC}=\text{HT}\times\left(1+\dfrac{\text{taux}}{100}\right)`)}</p><p>${FM(R`\text{HT}=\dfrac{\text{TTC}}{1+\frac{\text{taux}}{100}}`)}</p><p>TVA = prix TTC − prix HT.</p>`,
      attention: 'Pour retrouver le prix HT, on ne retire pas 20 % du prix TTC : on divise par 1,20. Retirer 20 % de 300 € donnerait 240 € au lieu de 250 €.',
      amoi: [['Un article coûte 40 € HT, TVA 10 %. Prix TTC ?', '40 × 1,10 = 44 €'], ['Un article coûte 60 € TTC, TVA 20 %. Prix HT ?', '60 ÷ 1,2 = 50 €']] },
    { titre: 'La marge, le taux de marge, le taux de marque', decouvre: { txt: `Une boutique achète une veste ${H('50 € HT')} et la revend ${H('80 € HT')}. Combien gagne-t-elle sur chaque veste ? Quel pourcentage cela représente-t-il ?`, img: '' },
      methode: ['Je repère le coût d’achat HT (50 €) et le prix de vente HT (80 €). Je compare toujours des prix HT.', 'Je calcule la marge : prix de vente HT − coût d’achat HT = 80 − 50 = 30 €.', 'Taux de marge : je divise la marge par le coût d’achat : 30 ÷ 50 = 0,60, soit 60 %.', 'Taux de marque : je divise la marge par le prix de vente HT : 30 ÷ 80 = 0,375, soit 37,5 %.'],
      vois: marge,
      solution: `<p>La marge est de <b>30 €</b> par veste. Le taux de marge est de <b>60 %</b> et le taux de marque de <b>37,5 %</b>.</p><p>Le taux de marque est toujours inférieur à 100 %, car la marge est une partie du prix de vente.</p>`,
      retiens: `<p>${FM(R`\text{marge}=\text{prix de vente HT}-\text{coût d’achat HT}`)}</p><p>${FM(R`\text{taux de marge}=\dfrac{\text{marge}}{\text{coût d’achat HT}}\qquad \text{taux de marque}=\dfrac{\text{marge}}{\text{prix de vente HT}}`)}</p>`,
      attention: 'Taux de marge et taux de marque ont la même marge au numérateur, mais pas le même dénominateur : coût d’achat pour l’un, prix de vente HT pour l’autre.',
      amoi: [['Acheté 20 € HT, vendu 25 € HT. Marge ?', '25 − 20 = 5 €'], ['Marge de 5 € pour un prix de vente de 25 € HT. Taux de marque ?', '5 ÷ 25 = 0,2 = 20 %']] }];

  c.mots = [['pourcentage', 'nombre de parts sur 100', '15 % = 0,15'], ['coefficient multiplicateur', 'nombre par lequel on multiplie pour appliquer une évolution', 'baisse de 35 % : 0,65'], ['taux d’évolution', 'variation divisée par la valeur de départ', '80 € → 92 € : + 15 %'], ['HT, TVA, TTC', 'hors taxes, taxe sur la valeur ajoutée, toutes taxes comprises', '250 € HT → 300 € TTC'], ['marge', 'prix de vente HT moins coût d’achat HT', '80 − 50 = 30 €'], ['taux de marque', 'marge divisée par le prix de vente HT', '30 ÷ 80 = 37,5 %']];

  /* ---------- exercices résolus ---------- */
  chk(rnd(30 / 1.2, 2) === 25 && 30 - 25 === 5 && 5 / 20 === .25 && 5 / 25 === .2 && rnd(144 / 1.2, 2) === 120 && 144 - 120 === 24, 'c1 résolus');
  c.resolus = [
    { titre: 'Calculer une marge et ses deux taux', outil: '🧮 calculatrice', enonce: `Une gourde est achetée ${H('20 € HT')} et vendue ${H('30 € TTC')} (${H('TVA 20 %')}). Calcule la marge, le taux de marge et le taux de marque.`,
      rows: [['30 ÷ 1,20 = <b>25</b>', 'Le prix de vente est TTC : je le passe en HT en divisant par 1,20.'], ['marge = 25 − 20 = <b>5 €</b>', 'Marge = prix de vente HT − coût d’achat HT.'], ['taux de marge = 5 ÷ 20 = 0,25 = <b>25 %</b>', 'Je divise la marge par le coût d’achat.'], ['taux de marque = 5 ÷ 25 = 0,20 = <b>20 %</b>', 'Je divise la marge par le prix de vente HT.']], verif: '20 + 5 = 25 € HT, et 25 × 1,20 = 30 € TTC ✓', rep: 'La marge est de 5 €, le taux de marge de 25 % et le taux de marque de 20 %.', go: ['e5'] },
    { titre: 'À toi : retrouver le prix HT et la TVA', outil: '🧮 calculatrice', enonce: `Un casque audio coûte ${H('144 € TTC')} (${H('TVA 20 %')}). Calcule son prix HT, puis le montant de la TVA.`, trous: [0, 1, 2, 3],
      rows: [['coefficient : 1 + 0,20 = ⟦1,20⟧', 'Je passe le taux de TVA en coefficient multiplicateur.'], ['prix HT = 144 ÷ 1,20 = ⟦120⟧ €', 'Pour retrouver le HT, je divise le prix TTC par le coefficient.'], ['TVA = 144 − 120 = ⟦24⟧ €', 'La TVA est la différence entre le prix TTC et le prix HT.'], ['contrôle : 120 × 0,20 = ⟦24⟧ €', 'Je retrouve la TVA avec le taux : c’est bien 20 % du prix HT.']], verif: '120 × 1,20 = 144 ✓', rep: 'Le prix HT est de 120 € et la TVA de 24 €.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4, 5].map(i => ({ id: `e${i}`, gen: `c1e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(60 * .1 === 6 && 60 - 6 === 54 && 1 - .1 === .9 && 63 / .9 === 70 && rnd(70 - 63, 2) === 7, 'c1 p1');
  const tk = [['Pain de campagne', '3,20', 'A'], ['Jus de pomme', '4,15', 'A'], ['Yaourts (lot)', '3,20', 'A'], ['Piles (lot de 8)', '9,50', 'B'], ['Lampe de poche', '14,50', 'B']];
  chk(Math.round((3.2 + 4.15 + 3.2) * 100) === 1055 && Math.round(10.55 / 1.055 * 100) === 1000 && Math.round((10.55 - 10) * 100) === 55 && 9.5 + 14.5 === 24 && 24 / 1.2 === 20 && 24 - 20 === 4 && Math.round((.55 + 4) * 100) === 455 && Math.round((10.55 + 24) * 100) === 3455 && rnd(.2 * 34.55, 2) === 6.91 && rnd(4.55 / 34.55 * 100, 1) === 13.2, 'c1 p2 ticket');
  const tkTab = tab(['Article', 'Prix TTC', 'Code'], tk.map(([a, p, k]) => [a, p + ' €', k]));
  chk(144 / 1.2 === 120 && 120 - 60 === 60 && 60 / 120 === .5 && rnd(144 * .7, 2) === 100.8 && rnd(100.8 / 1.2, 2) === 84 && 84 - 60 === 24 && rnd(24 / 84 * 100, 1) === 28.6 && rnd(24 / 84 * 100, 1) < 35 && 60 / .65 > 92.3 && 120 * .65 === 78, 'c1 pd doudoune');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 2, comps: ['app', 'rea'], titre: 'La carte de fidélité',
      intro: `<p>Une boutique de vêtements offre une carte de fidélité. Elle donne ${H('10 % de réduction')} sur chaque achat. Une cliente achète un pantalon affiché ${H('60 €')}.</p>`,
      qs: [Q('a.', 'Calcule le montant de la réduction, en euros.', '60 × 0,10 = 6 €', 6, { w: 24, lab: 'réduction :' }), Q('b.', 'Calcule le prix payé par la cliente avec sa carte.', '60 − 6 = 54 €', 54, { w: 24, lab: 'prix payé :' }), Q('c.', 'Écris le coefficient multiplicateur d’une baisse de 10 %.', '1 − 0,10 = 0,9', .9, { w: 22, lab: 'coefficient :', lines: 1 }), Q('d.', 'Un autre client paie une veste 63 € après la réduction de 10 %. Quel était le prix de la veste avant la réduction ?', '63 ÷ 0,9 = 70 €', 70, { w: 24, lab: 'prix avant :' })],
      err: { 0: [{ v: 54, m: 'C’est le prix payé. La réduction est la somme retirée : 10 % de 60 €.' }], 2: [{ v: .1, m: '0,1 est la part retirée. On garde 90 % du prix : le coefficient est 0,9.' }], 3: [{ v: 69.3, m: 'Tu as retiré 10 % de 63 €. Pour retrouver le prix avant la réduction, divise 63 par 0,9.' }] },
      hints: ['10 % de 60 €, c’est un dixième de 60.', 'Prix payé = prix affiché − réduction.', 'Une baisse de 10 % : 1 − 0,10.', 'Prix avant × 0,9 = 63. Pour retrouver le prix avant, divise par 0,9.'], pouce: 'Réduction : 60 × 0,10. Prix avant : 63 ÷ 0,9.',
      det: ['10 % de 60 : 60 × 0,10 = 6 €.', '60 − 6 = 54 €.', '1 − 0,10 = 0,9.', '63 ÷ 0,9 = 70 €. Contrôle : 70 × 0,9 = 63.'], corr: 'a. 6 €. b. 54 €. c. 0,9. d. 70 €.' }),
    PB({ id: 'p2', etape: 3, lc: 4, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Commence par calculer le total des articles du code A : c’est avec lui que tu trouves la TVA à 5,5 %.', autravail: { comp: 'val', txt: 'contrôler un ticket de caisse et expliquer une ligne de TVA à un client.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Le ticket de caisse',
      intro: `<p>Une supérette (enseigne inventée) a imprimé ce ticket. Les articles du ${H('code A')} ont une ${H('TVA à 5,5 %')} (alimentation). Ceux du ${H('code B')} ont une ${H('TVA à 20 %')}. Les prix sont ${H('TTC')}.</p>${tkTab}<p class="srcl">Taux de TVA : 5,5 % pour l’alimentation, 20 % pour les autres produits. Enseigne et prix inventés.</p>`,
      qs: [Q('a.', 'Calcule le total TTC des articles du code A.', '3,20 + 4,15 + 3,20 = 10,55 €', 10.55, { w: 26, lab: 'total A :' }), Q('b.', 'Calcule le prix HT de ces articles du code A (TVA 5,5 %).', '10,55 ÷ 1,055 = 10 €', 10, { w: 26, lab: 'HT :' }), Q('c.', 'Calcule le montant de la TVA du code A.', '10,55 − 10 = 0,55 €', .55, { w: 26, lab: 'TVA A :' }), Q('d.', 'Calcule le montant de la TVA du code B (total TTC des articles B : 24 €, TVA 20 %).', '24 ÷ 1,2 = 20 € HT ; 24 − 20 = 4 €', 4, { w: 26, lab: 'TVA B :' }), Q('e.', 'Un client dit : « La TVA de ce ticket est 20 % de 34,55 €, donc 6,91 €. » A-t-il raison ? Justifie avec un calcul.', 'Non : la TVA réelle est 0,55 + 4 = 4,55 €, car les deux codes n’ont pas le même taux.', null, { lines: 3 })],
      err: { 0: [{ v: 3.2 + 4.15, m: 'Il manque un article : les trois articles du code A sont le pain, le jus et les yaourts.' }], 1: [{ v: rnd(10.55 * .945, 2), m: 'On ne retire pas 5,5 % du prix TTC. Divise le prix TTC par 1,055.' }], 3: [{ v: 24 * .2, m: 'C’est 20 % du prix TTC. La TVA est 20 % du prix HT : divise d’abord 24 par 1,2.' }] },
      hints: ['Additionne les trois prix des articles A.', 'Coefficient de 5,5 % : 1,055. HT = TTC ÷ 1,055.', 'TVA = TTC − HT.', 'Pour le code B : 24 ÷ 1,2 donne le prix HT.', 'Calcule la TVA totale en additionnant celle du code A et celle du code B.'], pouce: 'HT A : 10,55 ÷ 1,055. TVA B : 24 − (24 ÷ 1,2).',
      det: ['3,20 + 4,15 + 3,20 = 10,55 €.', '10,55 ÷ 1,055 = 10 € HT.', '10,55 − 10 = 0,55 € de TVA.', '24 ÷ 1,2 = 20 € HT ; 24 − 20 = 4 € de TVA.', 'La TVA totale du ticket est 0,55 + 4 = 4,55 €. Le client a tort : 20 % de 34,55 € vaut 6,91 €, mais seuls les articles B sont à 20 %.'], corr: 'a. 10,55 €. b. 10 €. c. 0,55 €. d. 4 €. e. Non, la TVA est de 4,55 €.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 5, cls: 'bac', defi: 5, bulle: 'Voici la question du début du chapitre ! Elle se fait en 5 étapes : passe le prix en HT, calcule la marge avant la promotion, puis après. Une question ratée ne fait pas un exercice raté : continue.', autravail: { comp: 'val', txt: 'vérifier qu’une promotion laisse assez de marge au magasin avant de l’afficher.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'La promotion « − 30 % » sur les doudounes',
      intro: `<p>Une boutique (inventée) prépare une promotion sur une doudoune. Le prix affiché est de ${H('144 € TTC')} (${H('TVA 20 %')}). La boutique achète cette doudoune ${H('60 € HT')}. Règle de l’enseigne : pendant une promotion, le ${H('taux de marque doit rester supérieur ou égal à 35 %')}.</p>`,
      qs: [BQ('1', 'Calculer le prix de vente HT de la doudoune avant la promotion.', 'rea', '144 ÷ 1,2 = 120 €', 120, { w: 26 }), BQ('2', 'En déduire la marge avant la promotion, puis le taux de marque.', 'rea', 'marge : 120 − 60 = 60 € ; taux de marque : 60 ÷ 120 = 0,5, soit 50 %', null, { lines: 2 }), BQ('3', 'La promotion est de 30 % sur le prix TTC. Calculer le nouveau prix TTC.', 'rea', '144 × 0,7 = 100,80 €', 100.8, { w: 26 }), BQ('4', 'Calculer le nouveau prix HT, puis la nouvelle marge, puis le taux de marque, arrondi au dixième.', 'rea', 'HT : 100,80 ÷ 1,2 = 84 € ; marge : 84 − 60 = 24 € ; taux de marque : 24 ÷ 84 ≈ 28,6 %', null, { lines: 3 }), BQ('5', 'La règle de l’enseigne est-elle respectée ? Justifier la réponse.', 'val', 'Non : 28,6 % est inférieur à 35 %, la promotion de 30 % est trop forte.', null, { lines: 3 })],
      err: {}, hints: ['Pour passer du TTC au HT, divise par 1,2.', 'Marge = prix de vente HT − coût d’achat HT. Taux de marque = marge ÷ prix de vente HT.', 'Une baisse de 30 % : coefficient 0,7.', 'Refais le passage HT, la marge et le taux de marque avec le nouveau prix.'], pouce: 'Avant : HT 120 €. Après : TTC 100,80 €, HT 84 €, marge 24 €.',
      det: ['144 ÷ 1,2 = 120 € HT.', 'Marge : 120 − 60 = 60 €. Taux de marque : 60 ÷ 120 = 0,5, soit 50 %.', '144 × 0,7 = 100,80 € TTC.', '100,80 ÷ 1,2 = 84 € HT ; 84 − 60 = 24 € ; 24 ÷ 84 ≈ 0,2857, soit 28,6 %.', '28,6 % < 35 % : la règle n’est pas respectée. Avec une baisse de 30 %, la marge ne couvre plus assez le prix de vente.'], corr: '1. 120 €. 2. 60 € et 50 %. 3. 100,80 €. 4. 28,6 %. 5. Non (28,6 % < 35 %).' })];

  c.bilan = [['Je sais calculer un pourcentage d’une quantité.', ['e1', 'p1']], ['Je sais appliquer une hausse ou une baisse avec un coefficient.', ['e2', 'p1']], ['Je sais calculer un taux d’évolution et enchaîner deux évolutions.', ['e3']], ['Je sais passer du prix HT au prix TTC, et retrouver le HT.', ['e4', 'p2']], ['Je sais calculer une marge et ses deux taux.', ['e5', 'pd']]];
  c.fiche = {
    essentiel: ['<b>t % d’une quantité</b> = quantité × t ÷ 100. <b>Proportion</b> = partie ÷ total, × 100.', '<b>Coefficient</b> : hausse de t % → 1 + t ÷ 100 ; baisse de t % → 1 − t ÷ 100. Arrivée = départ × coefficient.', '<b>Taux d’évolution</b> = (arrivée − départ) ÷ départ. Deux évolutions : on multiplie les coefficients.', '<b>TTC</b> = HT × (1 + taux de TVA). <b>HT</b> = TTC ÷ (1 + taux). Taux courants : 20 %, 10 %, 5,5 %.', '<b>Marge</b> = vente HT − achat HT. <b>Taux de marge</b> = marge ÷ achat. <b>Taux de marque</b> = marge ÷ vente HT.'],
    methode: ['Je repère si le prix est HT ou TTC, et le sens de l’évolution (hausse ou baisse).', 'J’écris le coefficient multiplicateur correspondant.', 'Je multiplie pour aller de la valeur de départ à la valeur d’arrivée, je divise pour revenir en arrière.', 'Je compare toujours des prix HT pour la marge.', 'Je vérifie : un prix qui baisse doit être plus petit, un taux de marque doit être inférieur à 100 %.'],
    exemple: `<p>Doudoune à 144 € TTC, TVA 20 % : prix HT = 144 ÷ 1,2 = 120 €. Achat 60 € HT : marge = 60 €, taux de marge = 100 %, taux de marque = 50 %.</p><p>Baisse de 30 % : 144 × 0,7 = 100,80 € TTC, soit 84 € HT : marge de 24 €, taux de marque ≈ 28,6 %.</p>`,
    pieges: ['Retirer 20 % du TTC au lieu de diviser par 1,2 pour retrouver le HT.', 'Multiplier par 0,35 au lieu de 0,65 pour une baisse de 35 %.', 'Additionner deux taux d’évolution successifs.', 'Confondre taux de marge (sur le coût d’achat) et taux de marque (sur le prix de vente HT).'],
    flash: [['Coefficient d’une baisse de 20 % ?', '0,8'], ['TTC d’un article à 50 € HT, TVA 20 % ?', '60 €'], ['Prix passé de 50 € à 60 € : taux ?', '+ 20 %'], ['Marge de 10 € pour 40 € de coût d’achat : taux de marge ?', '25 %']]
  };
  chk(.8 === 1 - .2 && 50 * 1.2 === 60 && (60 - 50) / 50 === .2 && 10 / 40 === .25, 'c1 fiche');
  c.words = require('./gl3')('c1');
  return c;
};
