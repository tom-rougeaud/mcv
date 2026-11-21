/* Chapitre 3 · Problèmes du premier degré — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019).
   Les magasins, les services et les tarifs sont inventés. Les réponses sont calculées par le code (chk). Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ln, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const SX = require('../lib/stat2.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c3', n: 3, col: 'algebre', icone: '⚖️', dom: 'Algèbre', titre: 'Problèmes du premier degré', sous: 'Équations, mise en équation, intervalles, inéquations' };
  c.parties = [{ t: 'Équations', n: [1, 2] }, { t: 'Intervalles et inéquations', n: [3, 4] }];
  c.travail = { question: `Un magasin de location propose deux tarifs. À partir de combien de jours le deuxième tarif devient-il ${H('plus avantageux')} ? Tu sauras répondre avec les notions 1 et 2.` };
  c.objectifs = ['Je saurai résoudre une équation du type ax + b = c.', 'Je saurai mettre en équation deux tarifs et trouver quand ils sont égaux.', 'Je saurai écrire et lire un intervalle, borne comprise ou non.', 'Je saurai résoudre une inéquation et choisir la solution entière qui convient.'];
  c.depart = 'c3';

  /* ---------- contrôles : tous les nombres du chapitre sont recalculés ---------- */
  chk(8 * 7 + 12 === 68 && 68 - 12 === 56 && 56 / 8 === 7, 'c3 notion 1');
  chk(5 * 5 + 10 === 35 && 7 * 5 === 35 && 7 - 5 === 2 && 10 / 2 === 5 && [4, 5, 6].map(x => [5 * x + 10, 7 * x].join()).join(';') === '30,28;35,35;40,42', 'c3 notion 2');
  const inI = (v, a, b, lc, rc) => (v > a || (v === a && lc)) && (v < b || (v === b && rc));
  const nbEnt = (a, b, lc, rc) => { let n = 0; for (let v = a; v <= b; v++) if (inI(v, a, b, lc, rc)) n++; return n; };
  chk(inI(75, 50, 100, true, false) && inI(50, 50, 100, true, false) && !inI(100, 50, 100, true, false) && nbEnt(50, 100, true, false) === 50 && nbEnt(50, 100, true, true) === 51 && nbEnt(3, 9, true, true) === 7, 'c3 notion 3');
  chk(6 * 12.5 + 5 === 80 && 75 / 6 === 12.5 && Math.floor(12.5) === 12 && 6 * 12 + 5 === 77 && 6 * 13 + 5 === 83 && 83 > 80, 'c3 notion 4');

  /* ---------- méthodes visuelles ---------- */
  const P = MCVP;
  const lg = (x, y, a, fs = 17, cl = 'tx', w = 700) => T(x, y, a, { fs, a: 'start', w, c: cl });
  // 1. équation 8x + 12 = 68 : quatre lignes
  const fig1 = S(600, 214, st(1, SN(1, 26, 34) + lg(54, 40, '8x + 12 = 68', 22, 'kt', 800) + lg(250, 40, '8 € par course + 12 € d’abonnement = 68 € payés', 13, 'tx', 600))
    + st(2, SN(2, 26, 90) + lg(54, 96, '8x = 68 − 12 = 56', 20, 'kt', 800) + lg(250, 96, 'je retire 12 des deux côtés', 13, 'tx', 600))
    + st(3, SN(3, 26, 146) + lg(54, 152, 'x = 56 ÷ 8 = 7', 20, 'kt', 800) + lg(250, 152, 'je divise les deux côtés par 8', 13, 'tx', 600))
    + st(4, SN(4, 26, 198) + lg(54, 203, 'je vérifie : 8 × 7 + 12 = 56 + 12 = 68 ✓', 15, 'tx', 700)),
    'Quatre lignes : 8x + 12 = 68 ; 8x = 68 − 12 = 56 ; x = 56 ÷ 8 = 7 ; vérification 8 × 7 + 12 = 68');
  // 2. deux tarifs : deux droites, quadrillage
  const fig2 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 8, 1], y: [0, 60, 10], ml: 40, mr: 10, mt: 14, mb: 40, fs: 11, sy: 2, lx: 1, ly: 1, xl: 'nombre d’articles x', yl: 'prix (€)', lab: 'Les prix des deux boutiques selon le nombre d’articles' });
    const x1 = 384, ty = (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    const RED = '#C2332A';
    return S(600, 214, st(1, g.base + g.line(5, 10, { w: 3 }) + g.line(7, 0, { stroke: RED, w: 3 }) + g.txt(7.2, 40, 'A', { fs: 15 }) + g.txt(6.0, 54, 'B', { fs: 15, fill: RED }) + ty(1, 34, 'A : 5x + 10 (droite bleue)', '5 € l’article + 10 € de carte') + T(x1 + 18, 70, 'B : 7x (droite rouge)', { fs: 13, a: 'start', c: 'kt' }) + T(x1 + 18, 86, '7 € l’article, sans carte', { fs: 12, a: 'start', w: 600, c: 'tx' }))
      + st(2, g.guide(5, 35) + g.dot(5, 35, { fill: '#fff' }) + ty(2, 120, 'les droites se croisent', 'au point (5 ; 35)'))
      + st(3, ty(3, 160, '5x + 10 = 7x', '10 = 2x, donc x = 5') )
      + st(4, SN(4, x1, 196) + T(x1 + 18, 193, 'prix commun : 7 × 5 = 35 €', { fs: 13, a: 'start', c: 'kt' })),
      'Deux droites sur un quadrillage : la boutique A part de 10 euros et monte de 5 par article, la boutique B part de 0 et monte de 7 par article ; elles se croisent au point (5 ; 35)'); })();
  // 3. intervalle [ 50 ; 100 [ sur une droite graduée
  const fig3 = (() => { const L = 14, Rr = 372, top = 14, bot = 60, ax = SX.axeX(L, Rr, top, bot, 40, 110, 10, '€'), X = ax.X, y = 38;
    const bk = (x, d) => `<path d="M${(x + d * 10).toFixed(1)} ${y - 15}H${x.toFixed(1)}V${y + 15}H${(x + d * 10).toFixed(1)}" fill="none" class="ks" stroke-width="3.2"/>`;
    const x1 = 396, ty = (n, yy, a, b) => SN(n, x1, yy) + T(x1 + 18, yy - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, yy + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    return S(600, 112, st(1, ax.s + `<line x1="${X(50).toFixed(1)}" y1="${y}" x2="${X(100).toFixed(1)}" y2="${y}" class="ks" stroke-width="5.5"/>` + bk(X(50), 1) + bk(X(100), 1) + ty(1, 24, 'zone coloriée : [ 50 ; 100 [', '50 € compris, 100 € exclu'))
      + st(2, ty(2, 62, 'crochet vers l’intérieur', 'la borne est comprise (50)'))
      + st(3, ty(3, 98, 'crochet vers l’extérieur', 'la borne n’est pas comprise (100)')),
      'Une droite graduée de 40 à 110 euros : le segment va de 50 à 100, avec un crochet tourné vers l’intérieur en 50 et vers l’extérieur en 100'); })();
  // 4. inéquation 6x + 5 ≤ 80 : droite graduée jusqu’à 12,5
  const fig4 = (() => { const L = 14, Rr = 372, top = 14, bot = 60, ax = SX.axeX(L, Rr, top, bot, 0, 20, 5, 'x'), X = ax.X, y = 38;
    const bk = (x, d) => `<path d="M${(x + d * 10).toFixed(1)} ${y - 15}H${x.toFixed(1)}V${y + 15}H${(x + d * 10).toFixed(1)}" fill="none" class="ks" stroke-width="3.2"/>`;
    const x1 = 396, ty = (n, yy, a, b) => SN(n, x1, yy) + T(x1 + 18, yy - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, yy + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    return S(600, 130, st(1, ax.s + ty(1, 22, '6x + 5 ≤ 80', 'je retire 5 : 6x ≤ 75'))
      + st(2, `<line x1="${X(0).toFixed(1)}" y1="${y}" x2="${X(12.5).toFixed(1)}" y2="${y}" class="ks" stroke-width="5.5"/>` + bk(X(12.5), -1) + `<path d="M${(X(0) + 12).toFixed(1)} ${y - 10}L${X(0).toFixed(1)} ${y}L${(X(0) + 12).toFixed(1)} ${y + 10}" fill="none" class="ks" stroke-width="3.2"/>` + ty(2, 62, 'x ≤ 75 ÷ 6 = 12,5', 'solutions : ] −∞ ; 12,5 ]'))
      + st(3, ty(3, 98, 'x est un nombre entier', 'le plus grand est 12')),
      'Une droite graduée de 0 à 20 : le segment va de 0 jusqu’à 12,5 avec un crochet tourné vers l’intérieur en 12,5'); })();

  c.notions = [
    { titre: 'Résoudre une équation ax + b = c', decouvre: { txt: `Un service de livraison (inventé) fait payer ${H('8 € par course')} plus ${H('12 € d’abonnement')}. Une cliente a payé ${H('68 €')} en tout. Combien de courses a-t-elle commandées ?`, img: '' },
      methode: ['J’appelle x le nombre de courses et j’écris l’équation : 8x + 12 = 68.', 'Je retire 12 des deux côtés : 8x = 68 − 12 = 56.', 'Je divise les deux côtés par 8 : x = 56 ÷ 8 = 7.', 'Je vérifie en remplaçant x par 7 : 8 × 7 + 12 = 68.'],
      vois: fig1,
      solution: `<p>La cliente a commandé <b>7 courses</b>.</p><p>Si l’équation est ax − b = c, on <b>ajoute</b> b des deux côtés : pour 5x − 8 = 17, on obtient 5x = 17 + 8 = 25, donc x = 5.</p>`,
      retiens: `<p>On <b>isole x</b> en défaisant les opérations dans l’ordre inverse : d’abord le nombre seul (+ ou −), puis la multiplication par a (on divise).</p><p>${FM(R`ax+b=c\;\Rightarrow\;ax=c-b\;\Rightarrow\;x=\dfrac{c-b}{a}`)}</p><p>Ce qu’on fait d’un côté de l’égalité, on le fait de l’autre.</p>`,
      attention: 'Avant de diviser par a, on retire (ou on ajoute) le nombre seul. Tu ne peux pas écrire x = 68 ÷ 8 + 12.',
      amoi: [['Résous 3x + 4 = 25.', '3x = 25 − 4 = 21 ; x = 21 ÷ 3 = 7'], ['Résous 6x − 5 = 19.', '6x = 19 + 5 = 24 ; x = 24 ÷ 6 = 4']] },
    { titre: 'Mettre en équation : deux tarifs', decouvre: { txt: `La boutique A fait payer ${H('5 € l’article')} plus ${H('10 € de carte')}. La boutique B fait payer ${H('7 € l’article')}, sans carte. Pour combien d’articles les deux boutiques font-elles payer le même prix ?`, img: '' },
      methode: ['J’appelle x le nombre d’articles. Boutique A : 5x + 10. Boutique B : 7x.', 'J’écris que les deux prix sont égaux : 5x + 10 = 7x.', 'Je regroupe les x d’un côté : 10 = 7x − 5x = 2x, donc x = 10 ÷ 2 = 5.', 'Je calcule le prix commun : 7 × 5 = 35 €, et je vérifie avec A : 5 × 5 + 10 = 35.'],
      vois: fig2,
      solution: `<p>Pour <b>5 articles</b>, les deux boutiques font payer <b>35 €</b>.</p><p>Avant 5 articles, la boutique A est plus chère (par exemple pour 4 articles : 30 € contre 28 €). Au-delà, elle est moins chère (6 articles : 40 € contre 42 €).</p>`,
      retiens: `<p>Quand x est des deux côtés, on <b>regroupe les termes en x</b> d’un côté et les nombres de l’autre.</p><p>${FM(R`5x+10=7x\;\Rightarrow\;10=7x-5x\;\Rightarrow\;10=2x\;\Rightarrow\;x=5`)}</p><p>Sur le graphique, la solution est l’abscisse du point où les deux droites se croisent.</p>`,
      attention: 'Écris toujours ce que représente x avant de poser l’équation. Si tu regroupes mal (7x + 5x), tu trouves un nombre qui ne vérifie pas l’égalité : vérifie toujours.',
      amoi: [['Résous 4x + 6 = 6x.', '6 = 6x − 4x = 2x ; x = 3'], ['Pour x = 5, calcule 3x + 12.', '3 × 5 + 12 = 27']] },
    { titre: 'Intervalles', decouvre: { txt: `Une offre vaut pour les articles dont le prix va de ${H('50 € (compris)')} à ${H('100 € (exclu)')}. Comment écrire cet ensemble de prix, et un article à 75 € est-il concerné ?`, img: '' },
      methode: ['Je repère les deux bornes : 50 et 100.', 'J’écris les bornes dans l’ordre croissant : [ 50 ; 100 [.', 'Borne comprise : le crochet est tourné vers l’intérieur. Borne exclue : il est tourné vers l’extérieur.', 'Pour tester un nombre, je regarde s’il est entre les bornes : 75 est dans [ 50 ; 100 [.'],
      vois: fig3,
      solution: `<p>L’intervalle est <b>[ 50 ; 100 [</b>. Un article à <b>75 €</b> est concerné ; un article à 100 € ne l’est pas.</p><p>Les entiers de [ 50 ; 100 [ vont de 50 à 99 : il y en a 100 − 50 = <b>50</b>. Pour [ 50 ; 100 ] (100 compris), il y en aurait 51.</p>`,
      retiens: `<p>${FM(R`[\,a\,;\,b\,]`)} : a et b sont <b>compris</b>. ${FM(R`]\,a\,;\,b\,[`)} : a et b sont <b>exclus</b>.</p><p>Avec l’infini, le crochet est toujours tourné vers l’extérieur : ${FM(R`]\,-\infty\,;\,12{,}5\,]`)} ou ${FM(R`]\,50\,;\,+\infty\,[`)}.</p>`,
      attention: 'On ne peut jamais « atteindre » l’infini : le crochet de +∞ ou de −∞ est tourné vers l’extérieur. Une borne exclue ne compte pas dans les entiers de l’intervalle.',
      amoi: [['Combien d’entiers dans [ 3 ; 9 ] ?', '9 − 3 + 1 = 7'], ['5 appartient-il à ] 5 ; 8 ] ?', 'Non : la borne 5 est exclue']] },
    { titre: 'Résoudre une inéquation', decouvre: { txt: `Un magasin a ${H('80 €')} pour acheter des sachets à ${H('6 € pièce')}, avec ${H('5 € de livraison')}. Pour x sachets, la dépense est 6x + 5. Quels nombres de sachets respectent le budget ?`, img: '' },
      methode: ['J’écris que la dépense ne dépasse pas le budget : 6x + 5 ≤ 80.', 'Je résous comme une équation : 6x ≤ 80 − 5 = 75, puis x ≤ 75 ÷ 6 = 12,5.', 'J’écris l’ensemble des solutions : ] −∞ ; 12,5 ].', 'Le nombre de sachets est entier : je prends le plus grand entier ≤ 12,5, soit 12.'],
      vois: fig4,
      solution: `<p>Les solutions sont <b>] −∞ ; 12,5 ]</b>. Le magasin peut acheter au plus <b>12 sachets</b>.</p><p>Contrôle : 6 × 12 + 5 = 77 € (≤ 80) ; avec 13 sachets, 6 × 13 + 5 = 83 € (> 80).</p>`,
      retiens: `<p>On résout une inéquation <b>comme une équation</b>, en gardant le même sens.</p><p>${FM(R`6x+5\le 80\;\Rightarrow\;6x\le 75\;\Rightarrow\;x\le 12{,}5`)}</p><p>Si on multiplie ou divise par un nombre <b>négatif</b>, le sens de l’inégalité <b>s’inverse</b> : −2x ≥ 6 donne x ≤ −3.</p>`,
      attention: 'La solution d’un problème doit être cohérente avec la situation : 12,5 sachets n’existe pas, on arrondit vers le bas (12), jamais vers le haut (13).',
      amoi: [['Résous x + 7 ≤ 20.', 'x ≤ 20 − 7 = 13'], ['Quel est le plus grand entier x tel que 5x ≤ 33 ?', 'x ≤ 6,6 donc 6']] }];

  c.mots = [['équation', 'égalité qui contient un nombre inconnu', '8x + 12 = 68'], ['inconnue', 'nombre cherché, représenté par une lettre', 'x = nombre de courses'], ['résoudre', 'trouver la valeur de x qui rend l’égalité vraie', 'x = 7'], ['intervalle', 'ensemble de tous les nombres compris entre deux bornes', '[ 50 ; 100 ['], ['borne', 'extrémité d’un intervalle, comprise ou exclue', '50 est comprise, 100 est exclue'], ['inéquation', 'inégalité qui contient un nombre inconnu', '6x + 5 ≤ 80']];

  /* ---------- exercices résolus ---------- */
  chk(7 * 9 + 25 === 88 && 88 - 25 === 63 && 63 / 7 === 9, 'c3 résolu 1');
  chk(4 * 30 + 30 === 150 && 150 - 30 === 120 && 120 / 4 === 30 && 4 * 31 + 30 === 154 && 154 > 150, 'c3 résolu 2');
  c.resolus = [
    { titre: 'Une équation pour un prix de location', outil: '✏️ à la main', enonce: `Une boutique de location de matériel (inventée) fait payer <b>7 € par jour</b> plus <b>25 € de frais de dossier</b>. Un client a payé <b>88 €</b>. Combien de jours a-t-il loué ?`,
      rows: [['x = nombre de jours : <b>7x + 25 = 88</b>', 'Je définis x, puis je traduis la phrase : 7 € par jour et 25 € une seule fois.'], ['7x = 88 − 25 = <b>63</b>', 'Je retire 25 des deux côtés.'], ['x = 63 ÷ 7 = <b>9</b>', 'Je divise les deux côtés par 7.']], verif: '7 × 9 + 25 = 63 + 25 = 88 ✓', rep: 'Le client a loué le matériel pendant 9 jours.', go: ['e1'] },
    { titre: 'À toi : un budget et une inéquation', outil: '🧮 calculatrice', enonce: `Un magasin a <b>150 €</b> pour acheter des cintres à <b>4 € pièce</b>, avec <b>30 € de livraison</b>. Combien de cintres peut-il commander au maximum ?`, trous: [0, 1, 2, 3],
      rows: [['x = nombre de cintres : 4x + 30 ≤ 150, donc 4x ≤ 150 − 30 = ⟦120⟧', 'Je retire les frais de livraison du budget.'], ['x ≤ 120 ÷ 4 = ⟦30⟧', 'Je divise par le prix d’un cintre.'], ['30 est un entier et il est compris : le maximum est ⟦30⟧ cintres', 'La valeur limite est atteinte : le crochet est tourné vers l’intérieur.'], ['dépense : 4 × 30 + 30 = ⟦150⟧ €', 'Je calcule la dépense avec ce maximum.']], verif: 'Avec 31 cintres : 4 × 31 + 30 = 154 € > 150 € ✓', rep: 'Le magasin peut commander au maximum 30 cintres, pour 150 €.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c3e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(9 * 9 + 15 === 96 && 96 - 15 === 81 && 81 / 9 === 9 && 105 - 15 === 90 && 90 / 9 === 10 && 9 * 6 + 15 === 69, 'c3 p1');
  chk(18 * 4 === 72 && 10 * 4 + 40 === 80 && 18 * 5 === 90 && 10 * 5 + 40 === 90 && 40 / 8 === 5 && 18 * 7 === 126 && 10 * 7 + 40 === 110 && 110 < 126 && 18 * 3 === 54 && 10 * 3 + 40 === 70 && 54 < 70, 'c3 p2');
  chk((600 - 75) / 4 === 131.25 && Math.floor(131.25) === 131 && 4 * 131 + 75 === 599 && 600 - 599 === 1 && 4 * 132 + 75 === 603 && 603 > 600 && 4 * 140 + 75 === 635 && 635 > 600 && 635 - 600 === 35, 'c3 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Le pack soins de la boutique',
      intro: `<p>Une boutique de cosmétiques (inventée) propose une carte à ${H('15 €')}, puis ${H('9 € par soin')}. Soit x le nombre de soins.</p>`,
      qs: [Q('a.', 'Écris l’équation qui traduit : « une cliente a payé 96 € en tout ».', '9x + 15 = 96', null, { lines: 1 }), Q('b.', 'Résous l’équation 9x + 15 = 96.', '9x = 96 − 15 = 81 ; x = 81 ÷ 9 = 9', 9, { w: 22, lab: 'x =', lines: 1 }), Q('c.', 'Un autre client a payé 105 € en tout. Combien de soins a-t-il pris ?', '9x + 15 = 105 ; 9x = 90 ; x = 10', 10, { w: 22, lab: 'soins :', lines: 1 }), Q('d.', 'Combien paie-t-on en tout pour 6 soins avec la carte, en euros ?', '9 × 6 + 15 = 54 + 15 = 69 €', 69, { w: 22, lab: 'prix :', lines: 1 })],
      err: { 1: [{ v: 96 - 15, m: '81 est le total sans la carte. Divise-le par 9, le prix d’un soin.' }, { v: (96 + 15) / 9, m: 'Pour supprimer + 15, on retire 15 des deux côtés (on ne l’ajoute pas).' }], 3: [{ v: 54, m: 'Tu as oublié les 15 € de la carte.' }] },
      hints: ['Prix total = 9 × (nombre de soins) + 15.', 'Retire 15 des deux côtés, puis divise par 9.', 'Même méthode avec 105.', 'Remplace x par 6 dans 9x + 15.'], pouce: '9x + 15 = total ; x = (total − 15) ÷ 9.',
      det: ['La carte (15 €) se paie une fois, les soins 9 € chacun : 9x + 15 = 96.', '9x = 96 − 15 = 81 ; x = 81 ÷ 9 = 9 soins.', '9x + 15 = 105 ; 9x = 90 ; x = 90 ÷ 9 = 10 soins.', '9 × 6 = 54 ; 54 + 15 = 69 €.'], corr: 'a. 9x + 15 = 96. b. 9. c. 10. d. 69 €.' }),
    PB({ id: 'p2', etape: 3, lc: 2, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Calcule d’abord les deux prix pour 4 jours : tu comprendras ce que compare l’équation.', autravail: { comp: 'val', txt: 'conseiller la formule de location la plus avantageuse à un client.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quelle formule de location ?',
      intro: `<p>Une boutique de location de trottinettes (inventée) propose deux formules. ${H('Formule A')} : 18 € par jour. ${H('Formule B')} : 10 € par jour plus 40 € de frais de dossier. Soit x le nombre de jours.</p>${tab(['Formule', 'Prix pour x jours'], [['A', '18x'], ['B', '10x + 40']])}`,
      qs: [Q('a.', 'Calcule le prix de la formule A pour 4 jours, en euros.', '18 × 4 = 72 €', 72, { w: 22, lab: 'prix A :' }), Q('b.', 'Calcule le prix de la formule B pour 4 jours, en euros.', '10 × 4 + 40 = 80 €', 80, { w: 22, lab: 'prix B :' }), Q('c.', 'Résous l’équation 18x = 10x + 40 pour trouver le nombre de jours où les deux prix sont égaux.', '18x − 10x = 40 ; 8x = 40 ; x = 5', 5, { w: 22, lab: 'x =' }), Q('d.', 'Calcule les prix des formules A puis B pour 7 jours (réponse A puis B).', 'A : 18 × 7 = 126 € ; B : 10 × 7 + 40 = 110 €', null, { lines: 2 }), BQ('e.', 'Un client veut louer une trottinette 7 jours. Quelle formule lui conseilles-tu ? Justifier.', 'val', 'Pour 7 jours, A coûte 126 € et B coûte 110 € : la formule B est la moins chère, donc je conseille B.', null, { lines: 3 })],
      err: { 2: [{ v: 40 / 18, m: 'Tu as divisé par 18. Regroupe d’abord les x : 18x − 10x = 8x.' }, { v: 40 / 28, m: 'Pour regrouper, on soustrait 10x de 18x (on ne les additionne pas).' }] },
      hints: ['Prix A = 18 × nombre de jours. Prix B = 10 × nombre de jours + 40.', 'Remplace x par 4 dans 10x + 40.', 'Retire 10x des deux côtés : 8x = 40.', 'Remplace x par 7 dans chaque formule.', 'Compare les deux prix pour 7 jours : le plus petit gagne.'], pouce: 'Égalité : 18x = 10x + 40, donc 8x = 40.',
      det: ['18 × 4 = 72 €.', '10 × 4 = 40 ; 40 + 40 = 80 €.', '18x − 10x = 40 ; 8x = 40 ; x = 40 ÷ 8 = 5 jours.', 'A : 18 × 7 = 126 €. B : 10 × 7 = 70 ; 70 + 40 = 110 €.', 'Pour 7 jours (plus de 5 jours), B est moins chère : 110 € contre 126 €. Je conseille la formule B.'], corr: 'a. 72 €. b. 80 €. c. 5 jours. d. A : 126 € ; B : 110 €. e. La formule B.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Écris l’inéquation, résous-la, puis retiens seulement les nombres entiers.', autravail: { comp: 'val', txt: 'vérifier qu’une commande respecte le budget d’achat.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Combien de cadeaux clients commander ?',
      intro: `<p>Une enseigne (inventée) dispose de ${H('600 €')} pour commander des cadeaux clients. Chaque cadeau coûte ${H('4 €')} et la livraison coûte ${H('75 €')} en tout. Pour x cadeaux, la dépense est 4x + 75 et doit vérifier ${H('4x + 75 ≤ 600')}.</p>`,
      qs: [BQ('1', 'Résoudre l’inéquation 4x + 75 ≤ 600 : donner la valeur limite de x (x ≤ …).', 'rea', '4x ≤ 600 − 75 = 525 ; x ≤ 525 ÷ 4 = 131,25', 131.25, { w: 22 }), BQ('2', 'Quel est le plus grand nombre entier de cadeaux que l’enseigne peut commander ?', 'ana', 'Le nombre est entier et inférieur ou égal à 131,25 : 131', 131, { w: 22 }), BQ('3', 'Calculer la dépense totale pour ce nombre de cadeaux, en euros.', 'rea', '4 × 131 + 75 = 524 + 75 = 599 €', 599, { w: 22 }), BQ('4', 'Calculer la somme qui reste sur le budget de 600 €, en euros.', 'rea', '600 − 599 = 1 €', 1, { w: 22 }), BQ('5', 'Le responsable voudrait commander 140 cadeaux. Est-ce possible avec 600 € ? Justifier par un calcul.', 'val', '4 × 140 + 75 = 635 € : c’est plus que 600 € (35 € de trop), donc ce n’est pas possible.', null, { lines: 3 })],
      err: { 0: [{ v: 600 / 4, m: 'Tu as oublié la livraison : retire d’abord 75 € du budget avant de diviser par 4.' }, { v: 525, m: '525 est le budget restant pour les cadeaux. Divise-le par 4, le prix d’un cadeau.' }], 1: [{ v: 132, m: 'Avec 132 cadeaux, la dépense est de 603 € : elle dépasse le budget. Arrondis vers le bas.' }] },
      hints: ['Retire 75 des deux côtés, puis divise par 4.', 'Le nombre de cadeaux est entier : prends le plus grand entier inférieur ou égal à la valeur limite.', 'Dépense = 4 × nombre de cadeaux + 75.', 'Reste = budget − dépense.', 'Calcule la dépense pour 140 cadeaux et compare-la à 600 €.'], pouce: 'Valeur limite : (600 − 75) ÷ 4. Puis arrondis vers le bas.',
      det: ['4x ≤ 600 − 75 = 525 ; x ≤ 525 ÷ 4 = 131,25.', 'x est entier et x ≤ 131,25 : le maximum est 131 cadeaux.', '4 × 131 = 524 ; 524 + 75 = 599 €.', '600 − 599 = 1 €.', 'Pour 140 cadeaux : 4 × 140 + 75 = 635 €. 635 > 600, donc la commande dépasse le budget de 35 € : ce n’est pas possible.'], corr: '1. 131,25. 2. 131 cadeaux. 3. 599 €. 4. 1 €. 5. Non : 635 € > 600 €.' })];

  c.bilan = [['Je sais résoudre une équation du type ax + b = c.', ['e1', 'p1']], ['Je sais mettre en équation deux tarifs et trouver quand ils sont égaux.', ['e2', 'p2']], ['Je sais écrire et lire un intervalle, borne comprise ou non.', ['e3', 'pd']], ['Je sais résoudre une inéquation et choisir la solution entière qui convient.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Équation</b> ax + b = c : on retire b, puis on divise par a : x = (c − b) ÷ a.', '<b>Deux tarifs</b> : on écrit l’égalité des deux prix, on regroupe les x d’un côté, on résout.', '<b>Intervalle</b> : [ a ; b ] bornes comprises ; ] a ; b [ bornes exclues. L’infini a toujours le crochet vers l’extérieur.', '<b>Inéquation</b> : on résout comme une équation. Si on divise par un nombre négatif, le sens s’inverse.', '<b>Nombre entier</b> d’articles : on arrondit la valeur limite vers le bas.'],
    methode: ['J’écris ce que représente x avant de poser l’équation.', 'Je traduis la phrase : prix à l’unité × x + frais fixes.', 'J’isole x : j’enlève d’abord le nombre seul, ensuite je divise.', 'Je vérifie en remplaçant x par ma réponse dans l’énoncé.'],
    exemple: `<p>6x + 5 ≤ 80 : 6x ≤ 75 ; x ≤ 12,5. Solutions : ] −∞ ; 12,5 ]. Nombre entier maximal : 12 (6 × 12 + 5 = 77 ≤ 80, mais 6 × 13 + 5 = 83 &gt; 80).</p>`,
    pieges: ['Diviser par a avant d’avoir retiré le nombre seul.', 'Oublier de changer le signe en déplaçant un nombre (− b devient + b).', 'Arrondir 12,5 à 13 alors que 13 articles dépassent le budget.', 'Mal tourner le crochet d’un intervalle.'],
    flash: [['Résous x + 7 = 20', '13'], ['Résous 3x + 4 = 25', '7'], ['Entiers de [ 3 ; 9 ] ?', '7'], ['Résous 5x ≤ 33 : plus grand entier ?', '6']]
  };
  chk(Math.floor(33 / 5) === 6 && 3 * 7 + 4 === 25 && 20 - 7 === 13 && 9 - 3 + 1 === 7, 'c3 fiche');
  c.words = require('./gl3')('c3');
  return c;
};
