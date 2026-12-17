/* Chapitre 3 · Fonctions polynômes de degré 2 — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Opus 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : le stand de Mia sur un marché. Enseignes, prix et clients sont inventés ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, st, MCVP } = K;
const RED = MCVP.RED, BLUE = MCVP.BLUE, GRN = MCVP.GRN, YEL = '#FFC233';

module.exports = function (chk) {
  const c = { id: 'c3', n: 3, col: 'algebre', icone: '🏔️', dom: 'Algèbre-analyse · fonctions polynômes de degré 2', titre: 'Fonctions polynômes de degré 2', sous: 'La parabole et le meilleur bénéfice' };
  c.parties = [{ t: 'La parabole', n: [1] }, { t: 'Résolution de ax² + bx + c = 0', n: [2] }, { t: 'Signe et extremum', n: [3, 4] }];
  c.travail = { question: `Sur un marché, le bénéfice du stand de Mia dépend du prix de vente. Il vaut ${H('B(x) = − x² + 10x − 16')} dizaines d’euros pour un prix de x euros. À quels prix ne gagne-t-elle rien ? À quel prix gagne-t-elle le plus ? Une courbe en forme d’arche et un nombre, le discriminant, te le disent.` };
  c.objectifs = ['Je saurai reconnaître une parabole, son sens, et calculer une image.', 'Je saurai calculer le discriminant et trouver les racines.', 'Je saurai écrire la forme factorisée et étudier le signe.', 'Je saurai trouver le sommet et l’extremum.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème : évite une page presque vide */
  c.mtEnd = true;
  c.depart = 'c3';

  /* ---------- données du fil rouge : le stand de Mia ---------- */
  const B = x => -x * x + 10 * x - 16;
  chk(B(2) === 0 && B(8) === 0 && B(5) === 9 && B(3) === 5 && B(7) === 5 && B(0) === -16 && B(10) === -16 && B(1) === -7 && B(9) === -7, 'c3 fil rouge');
  chk(10 * 10 - 4 * (-1) * (-16) === 36 && (-10 - 6) / (-2) === 8 && (-10 + 6) / (-2) === 2 && -10 / (2 * -1) === 5 && -(5 - 2) * (5 - 8) === 9, 'c3 discriminant et sommet');
  chk(-9 + 30 - 16 === 5 && 2 * 4 - 6 + 1 === 3, 'c3 notion 1');
  chk(64 - 48 === 16 && 4 - 20 === -16 && (8 - 4) / 2 === 2 && (8 + 4) / 2 === 6, 'c3 notion 2 (à moi)');
  chk(2 * (2 - 1) * (2 - 4) === -4 && -(4 - 2) * (4 - 8) === 8 && -(1 - 2) * (1 - 8) === -7, 'c3 notion 3');
  chk(8 / (2 * 2) === 2 && 2 * 4 - 16 + 3 === -5, 'c3 notion 4 (à moi)');
  const rep = (lab, o = {}) => MCVP.plot({ W: 600, H: 300, x: [0, 10, 1], y: [-16, 12, 4], ml: 52, mt: 18, mb: 30, zeroAxes: true, fine: true, lab, ...o });

  /* ---------- méthodes visuelles (tracés exacts, étiquettes hors des courbes) ---------- */
  // 1. le sens de la parabole selon le signe de a ; la légende est à droite du repère
  const f1 = x => x * x / 2, f2 = x => -x * x / 2;
  const g1 = MCVP.plot({ W: 600, H: 290, x: [-4, 4, 1], y: [-8, 8, 2], ml: 44, mr: 214, zeroAxes: true, fine: true });
  const leg = (y, col, l1, l2) => `<line x1="404" y1="${y - 5}" x2="436" y2="${y - 5}" stroke="${col}" stroke-width="3.2" stroke-linecap="round"/>` + T(446, y, l1, { fs: 15, a: 'start', fill: col }) + T(446, y + 22, l2, { fs: 13, a: 'start', c: 'ts' });
  const sens = S(600, 290, T(386, 40, 'f(x) = ax² + bx + c', { fs: 15, a: 'start', c: 'kt' })
    + st(1, g1.base + g1.curve(f1, { stroke: BLUE, w: 3.2 }) + g1.dot(0, 0, { r: 5, fill: YEL }) + leg(100, BLUE, 'a > 0 : vers le haut', 'le sommet est un minimum'))
    + st(2, g1.curve(f2, { stroke: RED, w: 3.2 }) + leg(176, RED, 'a < 0 : vers le bas', 'le sommet est un maximum'))
    + st(3, T(386, 250, 'Ici : y = 0,5x² et y = − 0,5x²', { fs: 13, a: 'start', c: 'ts' })),
  'Deux paraboles : y = 0,5 x² est ouverte vers le haut, y = − 0,5 x² est ouverte vers le bas');
  chk(f1(4) === 8 && f2(4) === -8, 'c3 sens');

  // 2. le discriminant : deux racines, une racine, aucune racine
  const pan = (dx, f, y0, y1, roots, titre, bas) => { const g = MCVP.plot({ W: 190, H: 200, x: [0, 4, 1], y: [y0, y1, 1], ml: 28, mr: 8, mt: 32, mb: 26, fs: 10, zeroAxes: true, fine: true });
    return `<g transform="translate(${dx} 0)">${g.base + g.curve(f, { stroke: BLUE, w: 2.8 }) + roots.map(r => g.dot(r, 0, { r: 4.5, fill: YEL })).join('') + T(99, 18, titre, { fs: 13, c: 'kt' }) + T(99, 222, bas, { fs: 12 })}</g>`; };
  const pa = x => x * x - 4 * x + 3, pb = x => (x - 2) * (x - 2), pc = x => (x - 2) * (x - 2) + 1;
  const rac = S(600, 232, st(1, pan(0, pa, -2, 3, [1, 3], 'Δ > 0 : 2 racines', 'x₁ = 1 et x₂ = 3')) + st(2, pan(205, pb, 0, 4, [2], 'Δ = 0 : 1 racine', 'x₀ = 2')) + st(3, pan(410, pc, 0, 5, [], 'Δ < 0 : aucune racine', 'pas de point sur l’axe')),
  'Selon le signe du discriminant, la parabole coupe l’axe horizontal en 2 points, en 1 point ou en aucun point');
  chk(16 - 4 * 1 * 3 === 4 && 16 - 4 * 4 === 0 && 16 - 4 * 5 === -4 && pa(1) === 0 && pa(3) === 0 && pb(2) === 0 && pc(2) === 1 && pa(0) === 3 && pb(0) === 4 && pc(0) === 5, 'c3 racines');

  // 3. forme factorisée et signe
  const g3 = rep('B(x) = − (x − 2)(x − 8) : positif entre 2 et 8');
  const signe = S(600, 300, st(1, g3.base + g3.curve(B, { stroke: BLUE, w: 3.2 }) + g3.dot(2, 0, { r: 5.5, fill: YEL }) + g3.dot(8, 0, { r: 5.5, fill: YEL }))
    + st(2, g3.band(2, 8, { fill: GRN, op: .15 }) + g3.txt(5, 10.6, 'B(x) > 0 : bénéfice', { fs: 14, fill: GRN, cls: '' }))
    + st(3, g3.band(0, 2, { fill: RED, op: .12 }) + g3.band(8, 10, { fill: RED, op: .12 }) + g3.txt(1, 7, 'B < 0', { fs: 13, fill: RED, cls: '' }) + g3.txt(1, 5.2, 'perte', { fs: 13, fill: RED, cls: '' }) + g3.txt(9, 7, 'B < 0', { fs: 13, fill: RED, cls: '' }) + g3.txt(9, 5.2, 'perte', { fs: 13, fill: RED, cls: '' })),
  'La courbe du bénéfice est au-dessus de l’axe entre 2 et 8, en dessous en dehors');

  // 4. sommet et axe de symétrie
  const g4 = rep('Le sommet de la parabole est le point (5 ; 9)');
  const sommet = S(600, 300, st(1, g4.base + g4.curve(B, { stroke: BLUE, w: 3.2 }) + g4.dot(2, 0, { r: 5, fill: YEL }) + g4.dot(8, 0, { r: 5, fill: YEL }))
    + st(2, `<line x1="${g4.X(5)}" y1="${g4.Y(-16)}" x2="${g4.X(5)}" y2="${g4.Y(12)}" stroke="${RED}" stroke-width="2.2" stroke-dasharray="7 5"/>` + g4.txt(5, -15, 'axe de symétrie : x = 5', { dx: 8, a: 'start', fill: RED, cls: '', fs: 12 }))
    + st(3, g4.guide(5, 9) + g4.dot(5, 9, { r: 6.5, fill: YEL }) + g4.txt(5, 9, 'sommet (5 ; 9)', { dx: 12, dy: -8, a: 'start' }))
    + st(4, g4.pts([[3, 5], [7, 5]], { r: 5, fill: GRN }) + g4.seg(3, 5, 7, 5, { stroke: GRN, dash: '5 4', w: 2 }) + g4.txt(4.8, -11, 'B(3) = B(7) = 5', { a: 'end', fs: 13, fill: GRN, cls: '' })),
  'L’axe de symétrie passe par le sommet (5 ; 9) ; deux points symétriques ont la même ordonnée');

  c.notions = [
    { titre: 'La parabole : ax² + bx + c', decouvre: { txt: `Le stand de Mia gagne ${H('B(x) = − x² + 10x − 16')} dizaines d’euros pour un prix de x euros. Combien gagne-t-elle pour un prix de ${H('3 €')} ? Quelle forme a la courbe ?`, img: '' },
      methode: ['Je repère a, b et c avec leurs signes : a = − 1 (devant x²), b = 10 (devant x), c = − 16 (le nombre seul).', 'Je lis le sens de la courbe : a est négatif, la parabole est ouverte vers le bas, son sommet est un maximum.', 'Je calcule une image en remplaçant x par 3 : le carré d’abord. B(3) = − 3² + 10 × 3 − 16 = − 9 + 30 − 16 = 5.', 'Je contrôle avec f(0) = c : B(0) = − 16. La courbe coupe l’axe vertical en − 16.'],
      vois: sens,
      solution: `<p>Pour un prix de 3 €, Mia gagne <b>5 dizaines d’euros</b>, soit 50 €.</p><p>La courbe de B est une <b>parabole ouverte vers le bas</b>, car a = − 1 est négatif.</p>`,
      retiens: `<p>${FM(R`f(x)=ax^2+bx+c \quad (a\neq 0)`)}</p><p><b>a &gt; 0</b> : vers le haut, le sommet est un minimum. <b>a &lt; 0</b> : vers le bas, le sommet est un maximum.</p><p>${FM(R`f(0)=c`)} : la courbe coupe l’axe vertical en c.</p>`,
      attention: 'Dans − x², seul x est au carré : pour x = 3, − x² vaut − 9, pas + 9. Sur la calculatrice, (− 3)² = 9 mais − 3² = − 9.',
      amoi: [['f(x) = 2x² − 3x + 1. Calcule f(2).', '2 × 4 − 6 + 1 = 3'], ['g(x) = − 3x² + x + 4. Dans quel sens est la parabole ?', 'a = − 3 est négatif : vers le bas']] },
    { titre: 'Le discriminant et les racines', decouvre: { txt: `Pour quels prix le stand ne gagne et ne perd rien ? Il faut résoudre ${H('− x² + 10x − 16 = 0')}. Un nombre, le discriminant ${H('Δ')}, donne la réponse.`, img: '' },
      methode: ['Je repère a, b et c : a = − 1, b = 10, c = − 16.', 'Je calcule le discriminant : Δ = b² − 4ac = 10² − 4 × (− 1) × (− 16) = 100 − 64 = 36.', 'Je regarde son signe : Δ = 36 est positif, il y a deux racines. Si Δ = 0, une seule ; si Δ < 0, aucune.', 'Je calcule les racines avec √Δ = 6 : x₁ = (− 10 + 6) ÷ (− 2) = 2 et x₂ = (− 10 − 6) ÷ (− 2) = 8.'],
      vois: rac,
      solution: `<p>Δ = 36 &gt; 0 : l’équation a <b>deux solutions, 2 et 8</b>.</p><p>Aux prix de 2 € et de 8 €, le stand ne gagne rien et ne perd rien. Contrôle : B(2) = − 4 + 20 − 16 = 0.</p>`,
      retiens: `<p>${FM(R`\Delta=b^2-4ac`)}</p><p><b>Δ &gt; 0</b> : deux racines ${FM(R`x_1=\dfrac{-b-\sqrt{\Delta}}{2a}`)} et ${FM(R`x_2=\dfrac{-b+\sqrt{\Delta}}{2a}`)}.</p><p><b>Δ = 0</b> : une racine ${FM(R`x_0=\dfrac{-b}{2a}`)}. <b>Δ &lt; 0</b> : aucune racine.</p>`,
      attention: 'Écris 4ac avec les signes : 4 × (− 1) × (− 16) = + 64, donc Δ = 100 − 64. Une erreur de signe change le nombre de racines.',
      amoi: [['f(x) = x² − 8x + 12. Calcule Δ, puis les racines.', 'Δ = 64 − 48 = 16 ; racines (8 − 4) ÷ 2 = 2 et (8 + 4) ÷ 2 = 6'], ['g(x) = x² + 2x + 5. Combien de racines ?', 'Δ = 4 − 20 = − 16 &lt; 0 : aucune']] },
    { titre: 'Forme factorisée et signe', decouvre: { txt: `Les racines de B sont 2 et 8. On peut donc écrire ${H('B(x) = − (x − 2)(x − 8)')}. Pour quels prix Mia gagne-t-elle de l’argent ? Pour quels prix en perd-elle ?`, img: '' },
      methode: ['Je trouve les racines avec le discriminant : x₁ = 2 et x₂ = 8.', 'J’écris la forme factorisée a(x − x₁)(x − x₂) : B(x) = − (x − 2)(x − 8).', 'Je lis le signe : B a le signe de a (négatif) à l’extérieur des racines, et le signe contraire (positif) entre les racines.', 'Je contrôle avec un nombre test : B(4) = − (4 − 2)(4 − 8) = − 2 × (− 4) = 8, positif.'],
      vois: signe,
      solution: `<p>Mia gagne de l’argent pour un prix <b>entre 2 € et 8 €</b>. Elle en perd en dessous de 2 € et au-dessus de 8 €.</p>${tab(['x', '0', '', '2', '', '8', '', '10'], [['signe de B(x)', '', '−', '0', '+', '0', '−', '']])}`,
      retiens: `<p>Si f a deux racines x₁ et x₂ : ${FM(R`f(x)=a(x-x_1)(x-x_2)`)}</p><p>f a <b>le signe de a</b> à l’extérieur des racines et <b>le signe contraire</b> entre les racines.</p>`,
      attention: 'Le signe entre les racines est le contraire de celui de a. Contrôle toujours avec un nombre test.',
      amoi: [['f(x) = 2(x − 1)(x − 4). Quelles sont les racines ?', '1 et 4'], ['Pour la même fonction, quel est le signe de f(2) ?', '2 × 1 × (− 2) = − 4 : négatif']] },
    { titre: 'Le sommet et l’extremum', decouvre: { txt: `À quel prix le stand gagne-t-il le plus ? Sur la courbe, deux prix symétriques donnent le même bénéfice, par exemple ${H('3 €')} et ${H('7 €')}.`, img: '' },
      methode: ['Je calcule l’abscisse du sommet : x<sub>S</sub> = − b ÷ (2a) = − 10 ÷ (2 × (− 1)) = 5.', 'Je contrôle : 5 est le milieu des racines 2 et 8, car (2 + 8) ÷ 2 = 5.', 'Je calcule l’ordonnée du sommet : B(5) = − 25 + 50 − 16 = 9.', 'Je conclus avec le signe de a : a = − 1 est négatif, 9 est un maximum.'],
      vois: sommet,
      solution: `<p>Le sommet est le point <b>S(5 ; 9)</b>. Pour un prix de <b>5 €</b>, Mia gagne le plus : <b>9 dizaines d’euros</b>, soit 90 €.</p>`,
      retiens: `<p>${FM(R`x_S=-\dfrac{b}{2a} \qquad y_S=f(x_S)`)}</p><p>L’extremum est y<sub>S</sub> : un <b>maximum</b> si a &lt; 0, un <b>minimum</b> si a &gt; 0. L’axe de symétrie est la droite x = x<sub>S</sub>.</p>`,
      attention: 'L’extremum est l’ordonnée du sommet (9), pas son abscisse (5). Ici, le prix est 5 €, le bénéfice est 9.',
      amoi: [['f(x) = 2x² − 8x + 3. Calcule l’abscisse du sommet.', '8 ÷ (2 × 2) = 2'], ['Pour la même fonction, quel est l’extremum ?', 'f(2) = 8 − 16 + 3 = − 5 : un minimum']] }];

  c.mots = [['fonction polynôme de degré 2', 'fonction de la forme ax² + bx + c avec a ≠ 0', 'B(x) = − x² + 10x − 16 est une fonction polynôme de degré 2.'], ['parabole', 'courbe d’une fonction polynôme de degré 2', 'La courbe du bénéfice est une parabole.'], ['discriminant', 'nombre Δ = b² − 4ac qui donne le nombre de racines', 'Pour B, le discriminant vaut 36.'], ['racine', 'nombre x pour lequel f(x) = 0', '2 et 8 sont les racines de B.'], ['forme factorisée', 'écriture a(x − x₁)(x − x₂)', 'B(x) = − (x − 2)(x − 8) est la forme factorisée.'], ['signe', 'positif, nul ou négatif', 'B(x) est positif entre 2 et 8.'], ['sommet', 'point le plus haut ou le plus bas de la parabole', 'Le sommet de la parabole est (5 ; 9).'], ['axe de symétrie', 'droite verticale qui passe par le sommet', 'L’axe de symétrie a pour équation x = 5.'], ['extremum', 'maximum ou minimum d’une fonction', 'Le bénéfice maximal, 9, est un extremum.']];

  /* ---------- exercices résolus ---------- */
  const J = x => -x * x + 12 * x - 20, F = x => x * x - 6 * x + 5;
  chk(144 - 4 * (-1) * (-20) === 64 && (-12 + 8) / (-2) === 2 && (-12 - 8) / (-2) === 10 && -12 / (2 * -1) === 6 && J(6) === 16 && J(2) === 0 && J(10) === 0 && (2 + 10) / 2 === 6, 'c3 résolu 1');
  chk(36 - 20 === 16 && (6 - 4) / 2 === 1 && (6 + 4) / 2 === 5 && 6 / 2 === 3 && F(3) === -4 && F(1) === 0 && F(5) === 0, 'c3 résolu 2');
  c.resolus = [
    { titre: 'Le meilleur prix d’un stand de jus de fruits', outil: '🧮 calculatrice', enonce: `Le bénéfice d’un stand de jus de fruits vaut ${H('B(x) = − x² + 12x − 20')} dizaines d’euros pour un prix de x euros. Calcule le discriminant, les prix sans bénéfice, le prix qui rapporte le plus et le bénéfice maximal.`,
      rows: [['Δ = 12² − 4 × (− 1) × (− 20) = 144 − 80 = <b class="nw">64</b>', 'a = − 1, b = 12, c = − 20, avec leurs signes.'], ['x₁ = (− 12 + 8) ÷ (− 2) = <b class="nw">2</b> ; x₂ = (− 12 − 8) ÷ (− 2) = <b class="nw">10</b>', 'Δ &gt; 0 : deux racines, avec √64 = 8.'], ['x<sub>S</sub> = − 12 ÷ (2 × (− 1)) = <b class="nw">6</b>', 'Abscisse du sommet : − b ÷ (2a).'], ['B(6) = − 36 + 72 − 20 = <b class="nw">16</b>', 'a est négatif : c’est un maximum.']], verif: '6 est bien le milieu des racines 2 et 10 : (2 + 10) ÷ 2 = 6 ✓.', rep: 'Le stand ne gagne rien à 2 € et à 10 €. À 6 €, il gagne le plus : 16 dizaines d’euros, soit 160 €.', go: ['e2', 'e4'] },
    { titre: 'À toi : un minimum', outil: '🧮 calculatrice', enonce: `Étudie ${H('f(x) = x² − 6x + 5')} : discriminant, racines, sommet et extremum.`, trous: [0, 1, 2, 3],
      rows: [['Δ = (− 6)² − 4 × 1 × 5 = ⟦16⟧', 'a = 1, b = − 6, c = 5.'], ['x₁ = (6 − 4) ÷ 2 = ⟦1⟧ ; x₂ = (6 + 4) ÷ 2 = ⟦5⟧', 'Deux racines, avec √16 = 4.'], ['x<sub>S</sub> = 6 ÷ 2 = ⟦3⟧', 'Abscisse du sommet : − b ÷ (2a).'], ['f(3) = 9 − 18 + 5 = ⟦− 4⟧', 'a = 1 est positif : c’est un minimum.']], verif: 'f(1) = 1 − 6 + 5 = 0 et f(5) = 25 − 30 + 5 = 0 ✓.', rep: 'Racines 1 et 5, sommet (3 ; − 4), minimum égal à − 4.', go: ['e3'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c3e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  const Cr = x => -x * x + 14 * x - 40, A = x => x * (10 - x), Co = x => -2 * x * x + 24 * x - 54;
  chk(Cr(6) === 8 && 36 + 84 - 40 === 80 && 196 - 160 === 36 && (-14 + 6) / (-2) === 4 && (-14 - 6) / (-2) === 10 && Cr(4) === 0 && Cr(10) === 0, 'c3 p1');
  chk(A(2) === 16 && A(10) === 0 && A(5) === 25 && (0 + 10) / 2 === 5, 'c3 p2');
  chk(Co(5) === 16 && Co(3) === 0 && Co(9) === 0 && Co(6) === 18 && Co(10) === -14 && -24 / (2 * -2) === 6 && -2 * (6 - 3) * (6 - 9) === 18, 'c3 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 2, comps: ['app', 'rea'], titre: 'Le stand de crêpes',
      intro: `<p>Au marché de Noël, le bénéfice d’un stand de crêpes vaut ${H('B(x) = − x² + 14x − 40')} dizaines d’euros, quand une formule crêpe et boisson est vendue ${H('x euros')}.</p>`,
      qs: [Q('a.', 'Calcule B(6).', '− 36 + 84 − 40 = 8', 8, { w: 24, lab: 'B(6) =' }), Q('b.', 'Calcule le discriminant Δ.', '14² − 4 × (− 1) × (− 40) = 196 − 160 = 36', 36, { w: 24, lab: 'Δ =' }), Q('c.', 'Calcule le plus petit prix pour lequel le bénéfice est nul.', '(− 14 + 6) ÷ (− 2) = 4 €', 4, { w: 24, lab: 'prix :' }), Q('d.', 'Calcule le plus grand prix pour lequel le bénéfice est nul.', '(− 14 − 6) ÷ (− 2) = 10 €', 10, { w: 24, lab: 'prix :' })],
      err: { 0: [{ v: 80, m: '− x² vaut − 36 pour x = 6 : le carré se calcule avant le signe moins.' }], 1: [{ v: 356, m: 'Attention au signe : 4 × (− 1) × (− 40) = + 160, donc Δ = 196 − 160.' }], 2: [{ v: 10, m: 'C’est le plus grand prix. Compare les deux racines.' }], 3: [{ v: 4, m: 'C’est le plus petit prix.' }] },
      hints: ['Remplace x par 6. Attention : − 6² = − 36.', 'a = − 1, b = 14, c = − 40 : Δ = b² − 4ac.', 'Les racines sont (− b − √Δ) ÷ (2a) et (− b + √Δ) ÷ (2a), avec √36 = 6.'], pouce: 'Calcule d’abord Δ = 36, puis les deux racines avec √Δ = 6 et 2a = − 2.',
      det: ['B(6) = − 6² + 14 × 6 − 40 = − 36 + 84 − 40 = 8.', 'Δ = 14² − 4 × (− 1) × (− 40) = 196 − 160 = 36.', '√36 = 6 ; (− 14 + 6) ÷ (− 2) = − 8 ÷ (− 2) = 4 €.', '(− 14 − 6) ÷ (− 2) = − 20 ÷ (− 2) = 10 €.'], corr: 'a. 8. b. 36. c. 4 €. d. 10 €.' }),
    PB({ id: 'p2', etape: 3, lc: 4, defi: 4, bulle: 'Ce cas se fait en 4 étapes. L’aire dépend d’une longueur x : c’est une fonction polynôme de degré 2.', autravail: { comp: 'ana', txt: 'choisir les dimensions d’un espace d’exposition pour avoir la plus grande surface.' }, comps: ['ana', 'rea', 'val'], titre: 'Un espace pour la vitrine',
      intro: `<p>Pour une exposition, Mia dispose de ${H('20 m')} de cordon : elle forme un rectangle de longueur ${H('x')} et de largeur ${H('10 − x')} (en mètres). L’aire, en m², est ${H('A(x) = x(10 − x)')}.</p>`,
      qs: [Q('a.', 'Calcule l’aire pour x = 2, en m².', '2 × 8 = 16 m²', 16, { w: 24, lab: 'aire :' }), Q('b.', 'Pour quelle valeur de x, non nulle, l’aire est-elle nulle ?', 'x(10 − x) = 0 : x = 0 ou x = 10', 10, { w: 24, lab: 'x =' }), Q('c.', 'Pour quelle valeur de x l’aire est-elle la plus grande ?', '(0 + 10) ÷ 2 = 5 m', 5, { w: 24, lab: 'x =' }), Q('d.', 'Calcule l’aire maximale, en m².', 'A(5) = 5 × 5 = 25 m²', 25, { w: 24, lab: 'aire maximale :' })],
      err: { 0: [{ v: 20, m: 'Tu as additionné. L’aire est le produit : longueur × largeur.' }], 2: [{ v: 25, m: 'Tu as donné une aire. La question demande la longueur x.' }], 3: [{ v: 5, m: 'Tu as donné x. L’aire maximale est la valeur de A en ce point.' }] },
      hints: ['La largeur est 10 − x : pour x = 2, elle vaut 8.', 'Un produit est nul si l’un des facteurs est nul.', 'L’abscisse du sommet est au milieu des racines 0 et 10.'], pouce: 'Les racines sont 0 et 10 : l’aire est la plus grande au milieu.',
      det: ['A(2) = 2 × (10 − 2) = 2 × 8 = 16 m².', 'x(10 − x) = 0 donne x = 0 ou 10 − x = 0, soit x = 10.', 'x<sub>S</sub> = (0 + 10) ÷ 2 = 5 m.', 'A(5) = 5 × 5 = 25 m² : un carré de 5 m de côté.'], corr: 'a. 16 m². b. x = 10. c. x = 5 m. d. 25 m².' }),
    PB({ id: 'pd', etape: 4, lc: 3, cls: 'bac', defi: 5, bulle: 'Voici une question « vers le bac » : 5 étapes. La forme factorisée donne les racines, puis le sommet, puis le signe.', autravail: { comp: 'com', txt: 'conseiller un prix de vente à une commerçante et expliquer pourquoi un prix trop élevé fait perdre de l’argent.' }, comps: ['rea', 'ana', 'com'], titre: 'Le prix des coussins',
      intro: `<p>Une boutique de décoration vend des coussins. Son bénéfice de la journée, en euros, pour un prix de x euros, est ${H('B(x) = − 2x² + 24x − 54')}. Sa forme factorisée est ${H('B(x) = − 2(x − 3)(x − 9)')}.</p>`,
      qs: [BQ('1', 'Calculer B(5).', 'rea', '− 50 + 120 − 54 = 16 €', 16, { w: 24, lab: 'B(5) =' }), BQ('2', 'Donner le plus petit prix pour lequel le bénéfice est nul.', 'ana', '(x − 3)(x − 9) = 0 : x = 3 ou x = 9', 3, { w: 24, lab: 'prix :' }), BQ('3', 'Calculer le prix qui rapporte le plus.', 'ana', 'x<sub>S</sub> = − 24 ÷ (2 × (− 2)) = 6 €', 6, { w: 24, lab: 'prix :' }), BQ('4', 'Calculer le bénéfice maximal.', 'rea', 'B(6) = − 72 + 144 − 54 = 18 €', 18, { w: 24, lab: 'bénéfice :' }), BQ('5', 'Justifier : à 10 €, la boutique gagne-t-elle de l’argent ?', 'com', 'Non : 10 est au-delà de la racine 9 et a = − 2 est négatif, donc B(10) est négatif : B(10) = − 200 + 240 − 54 = − 14 €, une perte.', null, { lines: 3 })],
      err: { 0: [{ v: 116, m: '− 2x² : le carré se calcule d’abord (25), puis on multiplie par − 2.' }], 2: [{ v: 9, m: 'Tu as donné la plus grande racine. Le prix qui rapporte le plus est au milieu des racines.' }], 3: [{ v: 6, m: 'Tu as donné le prix. Le bénéfice maximal est la valeur de B en ce prix.' }] },
      hints: ['Remplace x par 5 : 2 × 25 = 50, avec le signe moins.', 'La forme factorisée donne les racines tout de suite : un produit est nul si un facteur est nul.', 'Pour le signe de B(10), regarde où est 10 par rapport aux racines, ou calcule-le.'], pouce: 'Racines 3 et 9 : le prix qui rapporte le plus est leur milieu.',
      det: ['B(5) = − 2 × 5² + 24 × 5 − 54 = − 50 + 120 − 54 = 16 €.', 'x − 3 = 0 ou x − 9 = 0 : x = 3 ou x = 9 ; le plus petit est 3 €.', 'x<sub>S</sub> = − 24 ÷ (2 × (− 2)) = 6 €, le milieu de 3 et 9.', 'B(6) = − 2 × 36 + 144 − 54 = − 72 + 144 − 54 = 18 €.', 'B(10) = − 200 + 240 − 54 = − 14 € : une perte, car 10 est à l’extérieur des racines et a est négatif.'], corr: '1. 16 €. 2. 3 €. 3. 6 €. 4. 18 €. 5. Non : B(10) = − 14 €, c’est une perte.' })];

  c.bilan = [['Je sais reconnaître une parabole et calculer une image.', ['e1']], ['Je sais calculer le discriminant et trouver les racines.', ['e2', 'p1']], ['Je sais écrire la forme factorisée et étudier le signe.', ['e3', 'pd']], ['Je sais trouver le sommet et l’extremum.', ['e4', 'p2']]];
  c.fiche = {
    essentiel: ['<b>Fonction polynôme de degré 2</b> : f(x) = ax² + bx + c, avec a ≠ 0. Sa courbe est une <b>parabole</b> : vers le haut si a &gt; 0, vers le bas si a &lt; 0.', '<b>Discriminant</b> : Δ = b² − 4ac. Δ &gt; 0 : deux racines (− b ± √Δ) ÷ (2a). Δ = 0 : une racine − b ÷ (2a). Δ &lt; 0 : aucune racine.', '<b>Forme factorisée</b> : f(x) = a(x − x₁)(x − x₂). f a le signe de a à l’extérieur des racines, le signe contraire entre.', '<b>Sommet</b> : x<sub>S</sub> = − b ÷ (2a), y<sub>S</sub> = f(x<sub>S</sub>). C’est un maximum si a &lt; 0, un minimum si a &gt; 0.'],
    methode: ['Je repère a, b et c avec leurs signes.', 'Je calcule Δ et je regarde son signe.', 'Je calcule les racines, puis j’écris la forme factorisée.', 'Je calcule le sommet et je conclus avec le signe de a.'],
    exemple: `<p>B(x) = − x² + 10x − 16 : Δ = 100 − 64 = 36 ; racines 2 et 8 ; B(x) = − (x − 2)(x − 8).</p><p>Sommet : x<sub>S</sub> = 5, B(5) = 9, un maximum. B est positif entre 2 et 8.</p>`,
    pieges: ['Calculer − 3² comme + 9 : seul 3 est au carré.', 'Oublier les signes dans 4ac.', 'Confondre l’abscisse du sommet (le prix) et l’extremum (le bénéfice).', 'Croire que f est positive entre les racines quel que soit a.'],
    flash: [['f(x) = x² − 3x + 2 : f(4) ?', '6'], ['Δ de x² − 4x + 3 ?', '4'], ['Racines de (x − 2)(x + 5) ?', '2 et − 5'], ['Sommet de x² − 6x + 1 : abscisse ?', '3']]
  };
  chk(16 - 12 + 2 === 6 && 16 - 12 === 4 && 6 / 2 === 3, 'c3 fiche');
  c.words = require('./gl3')('c3');
  return c;
};
