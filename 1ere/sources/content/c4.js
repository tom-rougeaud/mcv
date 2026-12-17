/* Chapitre 4 · Fonction dérivée et étude des variations — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Sonnet 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : le stand « Les Délices de Noa » (bénéfice selon le prix). Enseignes, prix et clients sont inventés ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, st } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;
const RED = MCVP.RED, BLUE = MCVP.BLUE, GRN = MCVP.GRN, INK = MCVP.INK, VIO = MCVP.VIO, ORG = MCVP.ORG;

module.exports = function (chk) {
  const c = { id: 'c4', n: 4, col: 'fonction', icone: '📐', dom: 'Algèbre-analyse · fonction dérivée', titre: 'Fonction dérivée et étude des variations', sous: 'Nombre dérivé, tangente, variations' };
  c.parties = [{ t: 'Nombre dérivé et tangente', n: [1] }, { t: 'Fonction dérivée et variations', n: [2, 3] }, { t: 'Application : coût marginal', n: [4] }];
  c.travail = { question: `Le bénéfice du stand « Les Délices de Noa » est ${H('B(x) = − x² + 10x − 16')} (en euros) pour un prix de vente de ${H('x euros')}. Si Noa augmente son prix de 1 €, son bénéfice monte-t-il ou descend-il ? Quel prix lui donne le plus grand bénéfice ? La dérivée répond à ces deux questions.` };
  c.objectifs = ['Je saurai lire et calculer un nombre dérivé : la pente de la tangente.', 'Je saurai calculer une fonction dérivée avec les règles.', 'Je saurai étudier les variations d’une fonction avec le signe de sa dérivée et trouver un maximum ou un minimum.', 'Je saurai utiliser la dérivée pour estimer un coût marginal.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème : remplit la page */
  c.mtEnd = true;
  c.depart = 'c4';

  /* ---------- données du fil rouge : le bénéfice du stand ---------- */
  const B = x => -x * x + 10 * x - 16, Bp = x => -2 * x + 10;
  chk(B(3) === 5 && B(4) === 8 && B(3.5) === 6.75 && (B(4) - B(3)) === 3 && (B(3.5) - B(3)) / .5 === 3.5 && Bp(3) === 4 && Bp(5) === 0 && B(5) === 9, 'c4 fil rouge');
  chk([1, .5, .1, .01].map(h => rnd((B(3 + h) - B(3)) / h, 2)).join() === '3,3.5,3.9,3.99', 'c4 taux qui se rapprochent de 4');
  chk(B(2) === 0 && B(8) === 0 && Bp(4) === 2 && Bp(6) === -2 && B(0) === -16 && B(10) === -16, 'c4 variations');
  const Ct = q => .5 * q * q + 2 * q + 20, Ctp = q => q + 2;
  chk(Ct(10) === 90 && Ct(11) === 102.5 && Ct(11) - Ct(10) === 12.5 && Ctp(10) === 12 && Ct(100) === 5220 && Ct(101) - Ct(100) === 102.5 && Ctp(100) === 102, 'c4 coût marginal');
  chk(3 * 2 * 2 - 6 === 6 && 4 * (3 - 3) + 5 === 5, 'c4 exemples');

  /* ---------- méthodes visuelles (quadrillage, étiquettes à l’écart des courbes) ---------- */
  // 1. des sécantes à la tangente, zoom sur [1 ; 6]
  const g1 = MCVP.plot({ W: 600, H: 300, x: [1, 7, 1], y: [0, 14, 2], ml: 52, mr: 16, mt: 18, mb: 30, fine: true, lab: 'Des sécantes qui se rapprochent de la tangente en A (3 ; 5)' });
  const tang = S(600, 300, st(1, g1.base + g1.curve(B, { stroke: BLUE, w: 3.2 }) + g1.dot(3, 5, { r: 6, fill: '#FFC233' }) + g1.txt(3, 5, 'A (3 ; 5)', { dx: 14, dy: 22, a: 'start' }))
    + st(2, g1.seg(1.6, 0.8, 4.4, 9.2, { stroke: VIO, w: 2.2 }) + g1.dot(4, 8, { r: 4.5, fill: '#fff', stroke: VIO }) + g1.txt(6.9, 13, 'sécante vers x = 4 : pente 3', { a: 'end', fill: VIO, cls: '', fs: 13 }))
    + st(3, g1.seg(1.8, 0.8, 4.2, 9.2, { stroke: ORG, w: 2.2 }) + g1.dot(3.5, 6.75, { r: 4.5, fill: '#fff', stroke: ORG }) + g1.txt(6.9, 11.8, 'sécante vers x = 3,5 : pente 3,5', { a: 'end', fill: ORG, cls: '', fs: 13 }))
    + st(4, g1.seg(1.9, 0.6, 4.1, 9.4, { stroke: RED, w: 3.2 }) + g1.txt(6.9, 10.6, 'tangente en A : pente 4 = B′(3)', { a: 'end', fill: RED, cls: '', fs: 13 })),
  'Les droites qui passent par A et par un point de plus en plus proche ont une pente qui se rapproche de 4, la pente de la tangente');

  // 2. la fonction dérivée B′(x) = − 2x + 10
  const g2 = MCVP.plot({ W: 600, H: 280, x: [0, 10, 1], y: [-10, 10, 2], ml: 52, mr: 16, mt: 18, mb: 30, zeroAxes: true, fine: true, lab: 'La fonction dérivée B′(x) = − 2x + 10' });
  const deriv = S(600, 280, st(1, g2.base + g2.line(-2, 10, { stroke: RED, w: 3.2 }) + g2.txt(9.8, 8.4, 'B′(x) = − 2x + 10', { a: 'end', fill: RED, cls: '', fs: 14 }))
    + st(2, g2.guide(3, 4) + g2.dot(3, 4, { r: 5.5, fill: '#FFC233' }) + g2.txt(3, 4, 'B′(3) = 4', { dx: 12, dy: -12, a: 'start' }))
    + st(3, g2.dot(5, 0, { r: 5.5, fill: '#FFC233' }) + g2.txt(5, 0, 'B′(5) = 0', { dx: 12, dy: -12, a: 'start' }))
    + st(4, g2.txt(0.3, -5, 'avant 5 : B′(x) > 0', { a: 'start', fs: 13 }) + g2.txt(0.3, -7.4, 'après 5 : B′(x) < 0', { a: 'start', fs: 13 })),
  'La droite B′(x) = − 2x + 10 vaut 4 en x = 3, 0 en x = 5, puis devient négative');

  // 3. variations : courbe et tableau alignés
  const gv = MCVP.plot({ W: 600, H: 240, x: [0, 10, 1], y: [-16, 12, 4], ml: 140, mr: 20, mt: 14, mb: 28, zeroAxes: true, fine: true });
  const X0 = gv.X(0), X5 = gv.X(5), X10 = gv.X(10);
  const arrow = (x1, y1, x2, y2, col) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 11; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3"/><polygon points="${x2},${y2} ${(x2 - L * Math.cos(a - .45)).toFixed(1)},${(y2 - L * Math.sin(a - .45)).toFixed(1)} ${(x2 - L * Math.cos(a + .45)).toFixed(1)},${(y2 - L * Math.sin(a + .45)).toFixed(1)}" fill="${col}"/>`; };
  const tv = y => `<rect x="14" y="${y}" width="572" height="150" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/><line x1="14" y1="${y + 46}" x2="586" y2="${y + 46}" stroke="${INK}" stroke-width="1.6"/><line x1="14" y1="${y + 94}" x2="586" y2="${y + 94}" stroke="${INK}" stroke-width="1.6"/><line x1="124" y1="${y}" x2="124" y2="${y + 150}" stroke="${INK}" stroke-width="1.6"/>`
    + T(69, y + 30, 'x', { fs: 15 }) + T(69, y + 76, 'signe de B′(x)', { fs: 13 }) + T(69, y + 116, 'variations', { fs: 13 }) + T(69, y + 134, 'de B', { fs: 13 }) + T(X0 + 8, y + 30, '0', { fs: 15 }) + T(X5, y + 30, '5', { fs: 15 }) + T(X10 - 8, y + 30, '10', { fs: 15 })
    + T((X0 + X5) / 2, y + 76, '+', { fs: 20, c: 'kt' }) + T(X5, y + 76, '0', { fs: 15 }) + T((X5 + X10) / 2, y + 76, '−', { fs: 22, c: 'kt' })
    + arrow(X0 + 44, y + 136, X5 - 24, y + 108, GRN) + arrow(X5 + 24, y + 108, X10 - 44, y + 136, RED) + T(X0 + 18, y + 142, '− 16', { fs: 13 }) + T(X5, y + 112, '9', { fs: 15 }) + T(X10 - 18, y + 142, '− 16', { fs: 13 });
  const varia = S(600, 410, st(1, gv.base + gv.curve(B, { stroke: BLUE, w: 3 }))
    + st(2, gv.curve(B, { stroke: GRN, w: 4.4, a: 0, b: 5 }) + gv.curve(B, { stroke: RED, w: 4.4, a: 5, b: 10 }))
    + st(3, gv.seg(3.6, 9, 6.4, 9, { stroke: INK, dash: '5 4', w: 2 }) + gv.dot(5, 9, { r: 5.5, fill: '#FFC233' }) + gv.txt(5, 9, 'maximum : 9', { dy: -14, fs: 13 }))
    + st(4, tv(250)),
  'La courbe monte jusqu’à x = 5, puis descend ; le tableau de variations résume la même information');

  // 4. coût marginal et dérivée
  const g4 = MCVP.plot({ W: 600, H: 300, x: [6, 14, 1], y: [60, 160, 20], ml: 56, mr: 16, mt: 18, mb: 30, fine: true, lab: 'Coût C(q) = 0,5 q² + 2q + 20 et tangente en q = 10' });
  const marg = S(600, 300, st(1, g4.base + g4.curve(Ct, { stroke: BLUE, w: 3.2 }) + g4.dot(10, 90, { r: 6, fill: '#FFC233' }) + g4.txt(10, 90, 'C(10) = 90', { dx: -10, dy: -10, a: 'end' }))
    + st(2, g4.seg(7.5, 12 * 7.5 - 30, 12.6, 12 * 12.6 - 30, { stroke: RED, w: 2.8 }) + g4.txt(6.2, 152, 'tangente en 10 : pente C′(10) = 12', { a: 'start', fill: RED, cls: '', fs: 13 }))
    + st(3, g4.seg(10, 90, 11, 90, { stroke: INK, dash: '4 3', w: 1.8 }) + g4.seg(11, 90, 11, 102.5, { stroke: GRN, w: 3 }) + g4.dot(11, 102.5, { r: 4.5, fill: '#fff', stroke: GRN }) + g4.txt(11.3, 82, 'C(11) − C(10) = 12,5', { a: 'start', fs: 13, fill: GRN, cls: '' }))
    + st(4, g4.txt(6.2, 138, 'coût marginal : 12,5 ≈ C′(10) = 12', { a: 'start', fill: GRN, cls: '', fs: 13 })),
  'Une pièce de plus à partir de 10 coûte 12,50 euros ; la dérivée en 10 vaut 12');

  c.notions = [
    { titre: 'Nombre dérivé et tangente', decouvre: { txt: `Au prix de ${H('3 €')}, le bénéfice de Noa est ${H('B(3) = 5')}. Si le prix passe à ${H('4 €')}, de combien le bénéfice augmente-t-il ? Et pour une toute petite hausse ?`, img: '' },
      methode: ['Je calcule le taux de variation entre 3 et 4 : (B(4) − B(3)) ÷ (4 − 3) = (8 − 5) ÷ 1 = 3. C’est la pente de la sécante.', 'Je recommence avec un point plus proche : entre 3 et 3,5, (6,75 − 5) ÷ 0,5 = 3,5.', 'Avec des écarts h de plus en plus petits (0,1 puis 0,01), les taux 3,9 puis 3,99 se rapprochent de 4.', 'Ce nombre 4 est le nombre dérivé B′(3) : c’est la pente de la tangente à la courbe au point A (3 ; 5).'],
      vois: tang,
      solution: `<p>À 3 €, une petite hausse du prix fait monter le bénéfice d’environ <b>4 € par euro</b> : <b>B′(3) = 4</b>.</p><p>La tangente en A a pour équation y = 4(x − 3) + 5, soit <b>y = 4x − 7</b>.</p>`,
      retiens: `<p>${FM(R`\text{taux entre } a \text{ et } a+h=\dfrac{f(a+h)-f(a)}{h}`)}</p><p>${FM(R`f'(a)=\text{pente de la tangente au point } A\,(a\,;\,f(a))`)}</p><p>Tangente en A : ${FM(R`y=f'(a)(x-a)+f(a)`)}</p>`,
      attention: 'Le nombre dérivé est une pente, pas une valeur de la fonction : B′(3) = 4 alors que B(3) = 5.',
      amoi: [['f(1) = 2 et f(3) = 10. Taux de variation entre 1 et 3 ?', '(10 − 2) ÷ (3 − 1) = 4'], ['La tangente en A passe par (2 ; 5) et (3 ; 3). Nombre dérivé en 2 ?', '(3 − 5) ÷ (3 − 2) = − 2']] },
    { titre: 'La fonction dérivée', decouvre: { txt: `Noa veut connaître la pente de la tangente à chaque prix, pas seulement à 3 €. Existe-t-il une formule qui donne ${H('B′(x)')} pour tout x ?`, img: '' },
      methode: ['Je sépare la fonction en termes : B(x) = − x² + 10x − 16.', 'Je dérive chaque terme avec le tableau : (− x²)′ = − 2x ; (10x)′ = 10 ; (− 16)′ = 0.', 'J’additionne les dérivées : B′(x) = − 2x + 10.', 'Je contrôle avec le nombre dérivé déjà trouvé : B′(3) = − 6 + 10 = 4.'],
      vois: deriv,
      solution: `<p>La fonction dérivée est <b>B′(x) = − 2x + 10</b>. Elle donne la pente de la tangente pour chaque prix x.</p>${tab(['f(x)', 'k', 'ax + b', 'x²', 'x³', '1 ÷ x'], [['f′(x)', '0', 'a', '2x', '3x²', '− 1 ÷ x²']], 'dt-c')}`,
      retiens: `<p>${FM(R`(ax^2+bx+c)'=2ax+b \qquad (ax+b)'=a \qquad (k)'=0`)}</p><p>${FM(R`(k\,f)'=k\,f' \qquad (f+g)'=f'+g'`)}</p><p>${FM(R`(x^3)'=3x^2 \qquad \left(\dfrac1x\right)'=-\dfrac1{x^2}\ (x\neq0)`)}</p>`,
      attention: 'La dérivée de ax² est 2ax : on multiplie a par 2. Un nombre seul a pour dérivée 0 : il disparaît.',
      amoi: [['f(x) = 3x² − 6x + 1. f′(x) ?', 'f′(x) = 6x − 6'], ['g(x) = 5x − 4. g′(7) ?', 'g′(x) = 5, donc g′(7) = 5']] },
    { titre: 'Signe de la dérivée et variations', decouvre: { txt: `B′(x) = − 2x + 10. Pour quels prix le bénéfice augmente-t-il quand le prix monte ? Pour quel prix est-il le plus grand ?`, img: '' },
      methode: ['Je cherche où la dérivée s’annule : − 2x + 10 = 0, donc x = 5.', 'J’étudie le signe : avant 5, B′(4) = 2 est positif ; après 5, B′(6) = − 2 est négatif.', 'J’en déduis les variations : B est croissante sur [0 ; 5], puis décroissante sur [5 ; 10].', 'Je calcule l’extremum : B(5) = − 25 + 50 − 16 = 9. C’est un maximum, et la tangente y est horizontale.'],
      vois: varia,
      solution: `<p>Le bénéfice est le plus grand pour un prix de <b>5 €</b> : il vaut alors <b>9 €</b>.</p><p>Le tableau de variations résume : signe de B′(x), puis flèches de B.</p>`,
      retiens: `<p>${FM(R`f'(x)>0 \Rightarrow f \text{ croissante} \qquad f'(x)<0 \Rightarrow f \text{ décroissante}`)}</p><p>Si f′ s’annule en changeant de signe, f a un <b>extremum</b> : un maximum (+ puis −) ou un minimum (− puis +).</p>`,
      attention: 'Une dérivée nulle ne suffit pas : il faut que son signe change. Et l’extremum est la valeur f(5), pas le nombre 5.',
      amoi: [['f′(x) = 2x − 8. Pour quelle valeur de x s’annule-t-elle ?', '2x = 8, donc x = 4'], ['f′(x) = 2x − 8 et f(4) = − 3. Maximum ou minimum ?', 'f′ passe de − à + : un minimum, − 3']] },
    { titre: 'Dérivée et coût marginal', decouvre: { txt: `Fabriquer q coffrets coûte ${H('C(q) = 0,5 q² + 2q + 20')} euros. Combien coûte le 11ᵉ coffret ? Et combien vaut la dérivée en ${H('q = 10')} ?`, img: '' },
      methode: ['Je calcule le coût marginal exact en 10 : C(11) − C(10) = 102,5 − 90 = 12,5 €.', 'Je dérive : C′(q) = 0,5 × 2q + 2 = q + 2.', 'Je calcule le nombre dérivé : C′(10) = 10 + 2 = 12.', 'Je compare : 12 ≈ 12,5. La dérivée donne une bonne estimation du coût marginal.'],
      vois: marg,
      solution: `<p>Le 11ᵉ coffret coûte <b>12,50 €</b> ; la dérivée donne <b>12</b>, une estimation très proche.</p><p>Pour 100 coffrets : C(101) − C(100) = 102,5 et C′(100) = 102. L’écart reste de 0,50 €, mais il est petit devant 102.</p>`,
      retiens: `<p>${FM(R`\text{coût marginal}=C(q+1)-C(q)\approx C'(q)`)}</p><p>Plus on fabrique d’articles, plus l’estimation est bonne.</p>`,
      attention: 'La dérivée donne une estimation du coût marginal, pas sa valeur exacte : on écrit ≈, pas =.',
      amoi: [['C′(q) = q + 4. Estime le coût marginal en q = 30.', 'C′(30) = 34 €'], ['C(20) = 530 € et C(21) = 575 €. Coût marginal en 20 ?', '575 − 530 = 45 €']] }];

  c.mots = [['taux de variation', 'variation de f divisée par la variation de x', 'Le taux entre 3 et 4 est 3.'], ['sécante', 'droite qui passe par deux points de la courbe', 'La sécante passe par A et par le point d’abscisse 4.'], ['tangente', 'droite qui touche la courbe en un point et en suit la direction', 'La tangente en A a pour pente 4.'], ['nombre dérivé', 'pente de la tangente en un point, noté f′(a)', 'Le nombre dérivé B′(3) vaut 4.'], ['fonction dérivée', 'fonction qui donne le nombre dérivé pour chaque x', 'B′(x) = − 2x + 10 est la fonction dérivée de B.'], ['fonction croissante', 'fonction dont la courbe monte', 'B est croissante avant 5.'], ['fonction décroissante', 'fonction dont la courbe descend', 'B est décroissante après 5.'], ['tableau de variations', 'tableau qui résume le signe de f′ et le sens de variation de f', 'Le tableau de variations de B montre un maximum de 9.'], ['coût marginal', 'coût d’un article supplémentaire', 'Le coût marginal en 10 est environ 12.']];

  /* ---------- exercices résolus ---------- */
  const f6 = x => x * x - 6 * x + 5;
  chk(Bp(3) === 4 && B(3) === 5 && 4 * 3 - 7 === 5 && f6(4) === -3 && 2 * 4 - 6 === 2 && f6(3) === -4 && 2 * 3 - 6 === 0, 'c4 résolus');
  c.resolus = [
    { titre: 'Dériver, tangente et variations', outil: '🧮 calculatrice', enonce: `Pour B(x) = − x² + 10x − 16, calcule B′(x), le nombre dérivé en 3, l’équation de la tangente en 3, puis étudie les variations de B sur [0 ; 10].`,
      rows: [['B′(x) = <b class="nw">− 2x + 10</b>', 'Je dérive terme à terme : (− x²)′ = − 2x, (10x)′ = 10, (− 16)′ = 0.'], ['B′(3) = − 2 × 3 + 10 = <b class="nw">4</b>', 'Je remplace x par 3.'], ['y = 4(x − 3) + 5 = <b class="nw">4x − 7</b>', 'Tangente en A (3 ; 5) : y = B′(3)(x − 3) + B(3).'], ['B′(x) = 0 pour x = 5 : maximum <b class="nw">B(5) = 9</b>', 'B′ est positive avant 5, négative après.']], verif: 'La tangente passe bien par A : 4 × 3 − 7 = 5 = B(3).', rep: 'B′(x) = − 2x + 10 ; B′(3) = 4 ; tangente y = 4x − 7 ; maximum 9 pour x = 5.', go: ['e1', 'e2'] },
    { titre: 'À toi : variations d’une fonction', outil: '🧮 calculatrice', enonce: `Étudie f(x) = x² − 6x + 5 : sa dérivée, f′(4), la valeur de x où f′ s’annule et l’extremum.`, trous: [0, 1, 2, 3],
      rows: [['f′(x) = ⟦2⟧x − ⟦6⟧', 'Dérivée de x², de − 6x et de 5.'], ['f′(4) = 2 × 4 − 6 = ⟦2⟧', 'Pente de la tangente en 4.'], ['f′(x) = 0 : 2x = 6, donc x = ⟦3⟧', 'Là où la tangente est horizontale.'], ['f(3) = 9 − 18 + 5 = ⟦− 4⟧ : un ⟦minimum⟧', 'f′ passe de négative à positive.']], verif: 'f(2) = − 3 et f(4) = − 3 sont plus grands que − 4 : c’est bien un minimum.', rep: 'f′(x) = 2x − 6 ; f′(4) = 2 ; minimum − 4 pour x = 3.', go: ['e3'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c4e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  const Cf = q => .5 * q * q + 3 * q + 10;
  chk(Cf(20) === 270 && Cf(21) === 293.5 && 293.5 - 270 === 23.5 && 20 + 3 === 23, 'c4 p1');
  const Rv = x => -2 * x * x + 40 * x;
  chk(Rv(8) === 192 && -4 * 5 + 40 === 20 && -4 * 10 + 40 === 0 && Rv(10) === 200, 'c4 p2');
  const B3 = x => -x * x + 12 * x - 20;
  chk(-2 * 4 + 12 === 4 && -2 * 6 + 12 === 0 && B3(6) === 16 && -2 * 8 + 12 === -4 && B3(8) === 12 && B3(9) === 7, 'c4 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 4, comps: ['app', 'rea'], titre: 'Le coût du coffret de plus', intro: `<p>L’atelier « Papier Plume » fabrique des coffrets cadeaux. Le coût de fabrication de q coffrets est ${H('C(q) = 0,5 q² + 3q + 10')} euros. Sa dérivée est ${H('C′(q) = q + 3')}.</p>`,
      qs: [Q('a.', 'Calcule le coût de fabrication de 20 coffrets.', '0,5 × 400 + 60 + 10 = 270 €', 270, { w: 30, lab: 'C(20) :' }), Q('b.', 'Calcule le coût de fabrication de 21 coffrets.', '0,5 × 441 + 63 + 10 = 293,50 €', 293.5, { w: 30, lab: 'C(21) :' }), Q('c.', 'Calcule le coût marginal exact du 21ᵉ coffret.', '293,5 − 270 = 23,50 €', 23.5, { w: 30, lab: 'coût marginal :' }), Q('d.', 'Calcule C′(20), l’estimation du coût marginal par la dérivée.', '20 + 3 = 23', 23, { w: 30, lab: 'C′(20) :' })],
      err: { 0: [{ v: 210, m: 'Le carré se calcule avant la multiplication par 0,5 : 20² = 400.' }], 2: [{ v: 23, m: 'Tu as donné la dérivée. Ici on soustrait les deux coûts : C(21) − C(20).' }], 3: [{ v: 23.5, m: 'Tu as donné le coût marginal exact. Pour la dérivée, remplace q par 20 dans C′(q) = q + 3.' }] },
      hints: ['Remplace q par 20 dans la formule, en calculant le carré d’abord.', 'Le coût marginal est la différence C(21) − C(20).', 'Dans C′(q) = q + 3, remplace q par 20.'], pouce: 'Calcule C(20) et C(21) avec la formule ; leur différence est le coût marginal.',
      det: ['C(20) = 0,5 × 20² + 3 × 20 + 10 = 200 + 60 + 10 = 270 €.', 'C(21) = 0,5 × 21² + 3 × 21 + 10 = 220,5 + 63 + 10 = 293,50 €.', 'C(21) − C(20) = 293,5 − 270 = 23,50 €.', 'C′(20) = 20 + 3 = 23 : proche de 23,50 €.'], corr: 'a. 270 €. b. 293,50 €. c. 23,50 €. d. 23.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. La dérivée sert à repérer le prix où la recette est la plus grande.', autravail: { comp: 'ana', txt: 'choisir le prix d’un produit pour que la recette soit la plus grande.' }, comps: ['ana', 'rea', 'val'], titre: 'La recette selon le prix',
      intro: `<p>La boutique en ligne « Toile & Fil » vend des tote bags. Pour un prix de x euros, la recette de la semaine est ${H('R(x) = − 2x² + 40x')} (en euros).</p>`,
      qs: [Q('a.', 'Calcule la recette pour un prix de 8 €.', '− 2 × 64 + 320 = 192 €', 192, { w: 30, lab: 'R(8) :' }), Q('b.', 'La dérivée est R′(x) = − 4x + 40. Calcule R′(5).', '− 20 + 40 = 20', 20, { w: 30, lab: 'R′(5) :' }), Q('c.', 'Pour quel prix la dérivée s’annule-t-elle ?', '− 4x + 40 = 0 donc x = 10 €', 10, { w: 30, lab: 'prix :' }), Q('d.', 'Quelle est la recette maximale de la semaine ?', 'R(10) = − 200 + 400 = 200 €', 200, { w: 30, lab: 'recette maximale :' })],
      err: { 0: [{ v: -128, m: 'N’oublie pas le terme 40x : R(8) = − 128 + 320.' }], 2: [{ v: 40, m: 'Tu as donné un coefficient. Résous − 4x + 40 = 0 pour trouver x.' }], 3: [{ v: 10, m: 'Tu as donné le prix. La recette maximale est la valeur de R pour ce prix.' }] },
      hints: ['Calcule d’abord − 2 × 8².', 'Remplace x par 5 dans − 4x + 40.', 'Résous − 4x + 40 = 0 comme une équation.', 'La recette est maximale là où R′ passe de + à −.'], pouce: 'R′(5) = 20 est positive : la recette augmente encore à 5 €.',
      det: ['R(8) = − 2 × 8² + 40 × 8 = − 128 + 320 = 192 €.', 'R′(5) = − 4 × 5 + 40 = − 20 + 40 = 20.', '− 4x + 40 = 0 ; 4x = 40 ; x = 10 €.', 'R(10) = − 2 × 100 + 400 = 200 € : R′ passe de + à − en 10, c’est un maximum.'], corr: 'a. 192 €. b. 20. c. 10 €. d. 200 €.' }),
    PB({ id: 'pd', etape: 4, lc: 3, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. Le signe de la dérivée dit si le bénéfice monte ou descend ; ne le confonds pas avec la valeur du bénéfice.', autravail: { comp: 'com', txt: 'conseiller à un commerçant de ne pas augmenter son prix au-delà d’une certaine valeur.' }, comps: ['rea', 'ana', 'com'], titre: 'Faut-il augmenter le prix ?',
      intro: `<p>Sami tient un stand de crêpes. Son bénéfice, en euros, pour un prix de x euros, est ${H('B(x) = − x² + 12x − 20')}. Sa dérivée est ${H('B′(x) = − 2x + 12')}.</p>`,
      qs: [BQ('1', 'Calculer le nombre dérivé B′(4).', 'rea', '− 8 + 12 = 4', 4, { w: 28 }), BQ('2', 'Déterminer le prix pour lequel B′(x) = 0.', 'ana', '− 2x + 12 = 0 donc x = 6', 6, { w: 28, lab: 'prix :' }), BQ('3', 'Calculer le bénéfice maximal.', 'rea', 'B(6) = − 36 + 72 − 20 = 16 €', 16, { w: 28, lab: 'bénéfice maximal :' }), BQ('4', 'Calculer B′(8).', 'rea', '− 16 + 12 = − 4', -4, { w: 28 }), BQ('5', 'Justifier : à 8 €, Sami doit-il monter son prix à 9 € ?', 'com', 'Non : B′(8) = − 4 est négative, B décroît après 6 : B(8) = 12 € et B(9) = 7 €.', null, { lines: 3 })],
      err: { 0: [{ v: 20, m: 'Tu as calculé 12 + 8. Le terme est − 2x : pour x = 4, il vaut − 8.' }], 1: [{ v: 12, m: 'Tu as donné un coefficient. Résous − 2x + 12 = 0.' }], 2: [{ v: 6, m: 'Tu as donné le prix. Le bénéfice maximal est B(6).' }], 3: [{ v: 4, m: 'Le signe est faux : − 2 × 8 = − 16, puis + 12 donne − 4.' }] },
      hints: ['Remplace x par 4 dans − 2x + 12.', 'Résous − 2x + 12 = 0 comme une équation.', 'Le bénéfice maximal est la valeur de B au prix trouvé.', 'Une dérivée négative veut dire que la fonction décroît.'], pouce: 'Après le maximum, la dérivée est négative : le bénéfice baisse quand le prix monte.',
      det: ['B′(4) = − 2 × 4 + 12 = − 8 + 12 = 4.', '− 2x + 12 = 0 ; 2x = 12 ; x = 6 €.', 'B(6) = − 6² + 12 × 6 − 20 = − 36 + 72 − 20 = 16 €.', 'B′(8) = − 2 × 8 + 12 = − 4.', 'B′(8) < 0 : B décroît après 6. B(8) = − 64 + 96 − 20 = 12 € et B(9) = − 81 + 108 − 20 = 7 € : il ne faut pas monter le prix.'], corr: '1. 4. 2. 6 €. 3. 16 €. 4. − 4. 5. Non : B′(8) < 0 et B(9) = 7 € < B(8) = 12 €.' })];

  c.bilan = [['Je sais lire et calculer un nombre dérivé : la pente de la tangente.', ['e1']], ['Je sais calculer une fonction dérivée avec les règles.', ['e2', 'pd']], ['Je sais étudier les variations avec le signe de la dérivée et trouver un extremum.', ['e3', 'p2', 'pd']], ['Je sais estimer un coût marginal avec la dérivée.', ['e4', 'p1']]];
  c.fiche = {
    essentiel: ['<b>Nombre dérivé</b> f′(a) : pente de la tangente au point d’abscisse a. Tangente : y = f′(a)(x − a) + f(a).', '<b>Dérivées</b> : (k)′ = 0 ; (ax + b)′ = a ; (x²)′ = 2x ; (x³)′ = 3x² ; (1 ÷ x)′ = − 1 ÷ x². On dérive terme à terme.', '<b>Variations</b> : f′(x) > 0 → f croissante ; f′(x) < 0 → f décroissante. Si f′ s’annule en changeant de signe : extremum.', '<b>Coût marginal</b> : C(q + 1) − C(q) ≈ C′(q).'],
    methode: ['Je dérive chaque terme, puis j’additionne.', 'Je résous f′(x) = 0.', 'Je cherche le signe de f′ avant et après, en calculant f′ en un point de chaque côté.', 'Je fais le tableau de variations et je calcule l’extremum f(x).'],
    exemple: `<p>B(x) = − x² + 10x − 16 : B′(x) = − 2x + 10 ; B′(x) = 0 pour x = 5.</p><p>B croît sur [0 ; 5], décroît sur [5 ; 10] : maximum B(5) = 9.</p>`,
    pieges: ['Oublier le facteur 2 : (3x²)′ = 6x, pas 3x.', 'Garder la constante : (− 16)′ = 0.', 'Donner x = 5 au lieu de la valeur maximale B(5) = 9.', 'Écrire « = » au lieu de « ≈ » entre C′(q) et le coût marginal.'],
    flash: [['Dérivée de 4x² ?', '8x'], ['f′(x) = − 2x + 6 : f′ s’annule pour x = ?', '3'], ['f′(x) < 0 sur un intervalle : f est…', 'décroissante'], ['C′(q) = q + 5 : estimation du coût marginal en 20 ?', '25 €']]
  };
  chk(2 * 4 === 8 && -2 * 3 + 6 === 0 && 20 + 5 === 25, 'c4 fiche');
  c.words = require('./gl3')('c4');
  return c;
};
