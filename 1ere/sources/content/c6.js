/* Chapitre 6 · Statistique à deux variables quantitatives — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Opus 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : la boutique en ligne « Lila Créations » (budget publicitaire et chiffre d’affaires). Boutiques et données inventées ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, M, R, Q, BQ, PB, tab, S, T, st, SN, MCVP } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;
const RED = MCVP.RED, BLUE = MCVP.BLUE, GRN = MCVP.GRN, ORG = MCVP.ORG;

module.exports = function (chk) {
  const c = { id: 'c6', n: 6, col: 'donnees', icone: '📊', dom: 'Statistique et probabilités · statistique à deux variables', titre: 'Statistique à deux variables quantitatives', sous: 'Nuage de points, ajustement affine, prévisions' };
  c.parties = [{ t: 'Nuage de points et ajustement affine', n: [1, 2] }, { t: 'Qualité de l’ajustement et prévisions', n: [3, 4] }];
  c.travail = { question: `La boutique en ligne « Lila Créations » a noté, pendant 8 mois, son ${H('budget publicitaire')} et son ${H('chiffre d’affaires')}. Plus elle dépense en publicité, plus elle vend… à peu près. Combien peut-elle espérer vendre avec ${H('1 000 € de publicité')} ? Une droite bien choisie aide à le prévoir, avec prudence.` };
  c.objectifs = ['Je saurai représenter un nuage de points et calculer le point moyen.', 'Je saurai obtenir une droite d’ajustement avec le tableur ou GeoGebra.', 'Je saurai interpréter le coefficient de détermination R².', 'Je saurai faire une estimation et dire si elle est fiable.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème : remplit la page */
  c.mtEnd = true;
  c.depart = 'c6';

  /* ---------- données du fil rouge : budget x en centaines d’euros, chiffre d’affaires y en milliers d’euros ---------- */
  const X = [1, 2, 3, 4, 5, 6, 7, 8], Y = [21, 24, 28, 31, 34, 38, 41, 43], PTS = X.map((x, i) => [x, Y[i]]), F = MCVP.fit(PTS);
  const a = 3.24, b = 17.93, f = x => rnd(a * x + b, 2);
  chk(X.reduce((s, v) => s + v, 0) === 36 && Y.reduce((s, v) => s + v, 0) === 260, 'c6 sommes du fil rouge');
  chk(F.mx === 4.5 && F.my === 32.5 && rnd(F.a, 2) === a && rnd(F.b, 2) === b && rnd(F.r2, 3) === .996 && f(10) === 50.33 && f(4.5) === 32.51 && f(6) === 37.37, 'c6 fil rouge');
  const rep = (lab, o = {}) => MCVP.plot({ W: 600, H: 290, x: [0, 9, 1], y: [10, 50, 5], ml: 78, mt: 26, mb: 36, xl: 'budget (centaines d’€)', yl: 'CA (k€)', fine: true, lab, ...o });

  /* ---------- méthodes visuelles ---------- */
  // 1. nuage et point moyen
  const g1 = rep('Nuage de points du budget publicitaire et du chiffre d’affaires');
  const nuage = S(600, 290, st(1, SN(1, 24, 40) + g1.base + g1.pts(PTS, { r: 5.5, fill: BLUE }))
    + st(2, SN(2, 24, 90) + g1.txt(0.3, 47, 'moyenne des x : 36 ÷ 8 = 4,5', { a: 'start', fs: 13 }) + g1.txt(0.3, 44, 'moyenne des y : 260 ÷ 8 = 32,5', { a: 'start', fs: 13 }))
    + st(3, SN(3, 24, 140) + g1.guide(4.5, 32.5, { stroke: RED }) + g1.dot(4.5, 32.5, { r: 7, fill: '#E9C46A', stroke: RED }) + g1.txt(4.5, 32.5, 'G (4,5 ; 32,5)', { dx: 14, dy: 24, a: 'start' })),
  'Huit points qui montent presque en ligne droite ; le point moyen G, de coordonnées 4,5 et 32,5, est au centre du nuage');
  // 2. droite des moindres carrés et écarts verticaux
  const g2 = rep('Droite d’ajustement par les moindres carrés');
  const resid = PTS.map(([x, y]) => g2.seg(x, y, x, F.a * x + F.b, { stroke: GRN, w: 2.4 })).join('');
  const ajust = S(600, 290, st(1, SN(1, 24, 40) + g2.base + g2.pts(PTS, { r: 5.5, fill: BLUE }))
    + st(2, SN(2, 24, 90) + g2.line(F.a, F.b, { stroke: RED, w: 2.8 }) + g2.txt(0.3, 47, 'droite : y = 3,24x + 17,93', { a: 'start', fill: RED, cls: '' }))
    + st(3, SN(3, 24, 140) + resid + g2.txt(0.3, 44, 'écarts verticaux (en vert) : les plus petits possible', { a: 'start', fs: 12, fill: GRN, cls: '' }))
    + st(4, SN(4, 24, 190) + g2.dot(4.5, 32.5, { r: 6, fill: '#E9C46A', stroke: RED }) + g2.txt(4.5, 32.5, 'la droite passe par G', { dx: 14, dy: 24, a: 'start', fs: 13 })),
  'La droite rouge passe au plus près des points et par le point moyen G ; les écarts verticaux sont en vert');
  // 3. R² : deux nuages comparés
  const Y2 = [30, 22, 35, 26, 38, 24, 33, 29], P2 = X.map((x, i) => [x, Y2[i]]), F2 = MCVP.fit(P2);
  chk(rnd(F2.r2, 2) === .02, 'c6 R² faible');
  const pan = (dx, pts, Fx, tt, r2) => { const g = MCVP.plot({ W: 290, H: 240, x: [0, 9, 1], y: [10, 50, 10], ml: 34, mr: 8, mt: 40, mb: 26, fs: 10, fine: true }); return `<g transform="translate(${dx} 0)">${g.base + g.line(Fx.a, Fx.b, { stroke: RED, w: 2.4 }) + g.pts(pts, { r: 4.5, fill: BLUE }) + T(150, 16, tt, { fs: 13, c: 'kt' }) + T(150, 32, r2, { fs: 12 })}</g>`; };
  const r2v = S(600, 240, st(1, pan(0, PTS, F, 'points proches de la droite', 'R² ≈ 0,996 : pertinent'))
    + st(2, pan(305, P2, F2, 'points dispersés', 'R² ≈ 0,02 : pas pertinent')),
  'À gauche, R² proche de 1 : la droite résume bien le nuage. À droite, R² proche de 0 : elle ne le résume pas');
  // 4. prévoir : interpolation et extrapolation
  const g4 = MCVP.plot({ W: 600, H: 290, x: [0, 12, 1], y: [10, 60, 10], ml: 78, mt: 26, mb: 36, xl: 'budget (centaines d’€)', yl: 'CA (k€)', fine: true, lab: 'Prévoir avec la droite : interpolation et extrapolation' });
  const prev = S(600, 290, st(1, SN(1, 24, 40) + g4.base + g4.band(1, 8, { fill: '#1E7F45', op: .12 }) + g4.band(8, 12, { fill: '#E9C46A', op: .22 }) + g4.pts(PTS, { r: 5, fill: BLUE }) + g4.txt(4.5, 56, 'interpolation (de 1 à 8)', { fs: 13, fill: GRN, cls: '' }) + g4.txt(10, 57, 'extrapolation', { fs: 13, fill: ORG, cls: '' }))
    + st(2, SN(2, 24, 90) + g4.line(a, b, { stroke: RED, w: 2.6 }))
    + st(3, SN(3, 24, 140) + g4.guide(10, f(10)) + g4.dot(10, f(10), { r: 6.5, fill: '#E9C46A' }) + g4.txt(10, f(10), '≈ 50,33', { dx: 12, dy: 22, a: 'start' }))
    + st(4, SN(4, 24, 190) + g4.txt(0.3, 44, 'x = 10 : y ≈ 3,24 × 10 + 17,93', { a: 'start', fs: 13 })),
  'Entre 1 et 8, on interpole ; au-delà de 8, on extrapole : pour x = 10, on estime 50,33 milliers d’euros');

  const xb = M(R`\bar x`), yb = M(R`\bar y`);
  c.notions = [
    { titre: 'Nuage de points et point moyen', decouvre: { txt: `Chaque mois, Lila note son ${H('budget publicitaire x')} (en centaines d’euros) et son ${H('chiffre d’affaires y')} (en milliers d’euros). Comment voir si les deux sont liés ?`, img: '' },
      methode: [`Je repère les deux variables : x (budget) et y (chiffre d’affaires). Chaque mois donne un couple (x ; y).${tab(['budget x', '1', '2', '3', '4', '5', '6', '7', '8'], [['CA y', '21', '24', '28', '31', '34', '38', '41', '43']], 'dt-c')}`, 'Je place chaque couple dans un repère : x en abscisse, y en ordonnée. L’ensemble des points forme le nuage.', `Je calcule les moyennes : ${xb} = 36 ÷ 8 = 4,5 et ${yb} = 260 ÷ 8 = 32,5.`, 'Je place le point moyen G (4,5 ; 32,5) : il est au centre du nuage. Je décris la tendance : le nuage monte.'],
      vois: nuage,
      solution: `<p>Le nuage <b>monte</b> et ses points sont presque alignés : plus le budget augmente, plus le chiffre d’affaires augmente.</p><p>Le point moyen est <b>G (4,5 ; 32,5)</b>. Ce n’est pas un mois réel : c’est le centre du nuage.</p>`,
      retiens: `<p>${FM(R`\bar x=\dfrac{x_1+x_2+\dots+x_n}{n} \qquad \bar y=\dfrac{y_1+y_2+\dots+y_n}{n}`)}</p><p>Point moyen : ${FM(R`G\,(\bar x\,;\,\bar y)`)}</p>`,
      attention: 'Dans un point, x vient toujours en premier : G (4,5 ; 32,5), pas G (32,5 ; 4,5).',
      amoi: [['x : 2 ; 4 ; 6 ; 8. Calcule la moyenne des x.', '20 ÷ 4 = 5'], ['y : 10 ; 14 ; 15 ; 21. Calcule la moyenne des y.', '60 ÷ 4 = 15']] },
    { titre: 'La droite d’ajustement', decouvre: { txt: `Les points de Lila sont presque alignés. Quelle droite les résume le mieux ? Peut-on la trouver sans tracer « à peu près » à la règle ?`, img: '' },
      methode: ['J’écris les données dans le tableur : les x en colonne A (A2 à A9), les y en colonne B (B2 à B9).', 'J’obtiens la pente a avec =PENTE(B2:B9;A2:A9) : a ≈ 3,24 (arrondi au centième).', 'J’obtiens b avec =ORDONNEE.ORIGINE(B2:B9;A2:A9) : b ≈ 17,93. La droite est y = 3,24x + 17,93.', 'Je contrôle avec G : 3,24 × 4,5 + 17,93 = 32,51 ≈ 32,5. La droite passe bien par le point moyen.'],
      vois: ajust,
      solution: `<p>La droite d’ajustement par la <b>méthode des moindres carrés</b> est <b>y = 3,24x + 17,93</b>.</p><p>C’est la droite qui rend la somme des carrés des écarts verticaux (en vert) la plus petite possible. Dans GeoGebra, l’outil « Régression à deux variables » donne la même droite.</p>`,
      retiens: `<p>Droite des moindres carrés : ${FM(R`y=ax+b`)}, obtenue avec le tableur ou GeoGebra.</p><p>Elle passe par le point moyen ${FM(R`G\,(\bar x\,;\,\bar y)`)} : ${FM(R`a\times\bar x+b\approx\bar y`)}</p>`,
      attention: 'Arrondis a et b seulement à la fin, et dis à quelle précision (ici, au centième).',
      amoi: [['Le tableur affiche PENTE = 2,4567 et ORDONNEE.ORIGINE = 5,1234. Écris l’équation, avec a et b au centième.', 'y = 2,46x + 5,12'], ['G (5 ; 20) et y = 3x + 5. La droite passe-t-elle par G ?', '3 × 5 + 5 = 20 : oui']] },
    { titre: 'Le coefficient de détermination R²', decouvre: { txt: `Deux nuages : l’un presque aligné, l’autre très dispersé. Une droite d’ajustement a-t-elle le même intérêt dans les deux cas ?`, img: '' },
      methode: ['J’obtiens R² avec le tableur : =COEFFICIENT.DETERMINATION(B2:B9;A2:A9). Pour Lila : R² ≈ 0,996.', 'Je sais que R² est toujours compris entre 0 et 1.', 'Je compare à 1 : plus R² est proche de 1, plus les points sont proches de la droite.', 'Je conclus : R² ≈ 0,996 est très proche de 1, l’ajustement affine est pertinent. Pour le nuage dispersé, R² ≈ 0,02 : il ne l’est pas.'],
      vois: r2v,
      solution: `<p>Pour Lila, <b>R² ≈ 0,996</b> : la droite résume très bien le nuage, on peut s’en servir pour estimer.</p><p>Pour le nuage dispersé, <b>R² ≈ 0,02</b> : une droite ne sert à rien pour prévoir.</p>`,
      retiens: `<p>${FM(R`0\le R^2\le 1`)}</p><p>R² proche de 1 : ajustement affine <b>pertinent</b>. R² proche de 0 : ajustement <b>pas pertinent</b>.</p>`,
      attention: 'R² ne dit pas si la droite monte ou descend : il dit seulement si les points en sont proches.',
      amoi: [['R² = 0,97. L’ajustement affine est-il pertinent ?', 'oui : 0,97 est proche de 1'], ['R² = 0,31. L’ajustement affine est-il pertinent ?', 'non : 0,31 est loin de 1']] },
    { titre: 'Estimer et rester prudent', decouvre: { txt: `Avec la droite y = 3,24x + 17,93, quel chiffre d’affaires prévoir pour ${H('1 000 € de publicité')} (x = 10) ? Peut-on faire confiance à cette estimation ?`, img: '' },
      methode: ['Je repère la valeur connue : x = 10 (10 centaines d’euros = 1 000 €).', 'Je remplace x dans l’équation : y ≈ 3,24 × 10 + 17,93 = 50,33.', 'Je regarde où se trouve x : les données vont de 1 à 8. 10 est en dehors : c’est une extrapolation.', 'Je conclus avec prudence : environ 50,33 milliers d’euros, sans garantie que la tendance continue.'],
      vois: prev,
      solution: `<p>Pour 1 000 € de publicité, on estime un chiffre d’affaires d’environ <b>50,33 k€</b> : c’est une <b>extrapolation</b>.</p><p>Pour x = 6 (dans les données), y ≈ 3,24 × 6 + 17,93 = 37,37 : c’est une <b>interpolation</b>, plus fiable.</p><p>Un bon ajustement montre un <b>lien statistique</b> entre x et y, pas forcément une cause.</p>`,
      retiens: `<p>Estimer y : ${FM(R`y\approx ax+b`)}</p><p>Retrouver x : ${FM(R`x=\dfrac{y-b}{a}`)}</p><p>Dans les données : <b>interpolation</b>. Hors des données : <b>extrapolation</b>, à prendre avec prudence.</p>`,
      attention: 'Une estimation n’est pas un résultat certain : écris « environ » ou le signe ≈.',
      amoi: [['y = 2x + 7. Estime y pour x = 6.', '2 × 6 + 7 = 19'], ['y = 4x + 3. Pour quelle valeur de x a-t-on y = 23 ?', '(23 − 3) ÷ 4 = 5']] }];

  c.mots = [['série à deux variables', 'liste de couples (x ; y) mesurés sur les mêmes individus', 'Budget et chiffre d’affaires forment une série à deux variables.'], ['nuage de points', 'ensemble des points (x ; y) dans un repère', 'Le nuage de points monte de gauche à droite.'], ['point moyen', 'point G dont les coordonnées sont la moyenne des x et la moyenne des y', 'Le point moyen est G (4,5 ; 32,5).'], ['ajustement affine', 'remplacer le nuage par une droite', 'Un ajustement affine permet de prévoir.'], ['moindres carrés', 'méthode qui rend minimale la somme des carrés des écarts', 'La droite des moindres carrés est donnée par le tableur.'], ['coefficient de détermination', 'nombre R² entre 0 et 1 qui mesure la qualité de l’ajustement', 'Le coefficient de détermination vaut 0,996.'], ['interpolation', 'estimation à l’intérieur des données', 'Pour x = 4,5, c’est une interpolation.'], ['extrapolation', 'estimation en dehors des données', 'Pour x = 10, c’est une extrapolation.'], ['corrélation', 'lien statistique entre deux variables', 'Une corrélation forte ne prouve pas une cause.']];

  /* ---------- exercices résolus ---------- */
  chk(rnd(45 - 17.93, 2) === 27.07 && rnd(27.07 / 3.24, 1) === 8.4 && rnd(3.24 * 8.4 + 17.93, 3) === 45.146, 'c6 résolus');
  c.resolus = [
    { titre: 'Ajuster et estimer', outil: '💻 tableur', enonce: `Avec les données de Lila (budget x, chiffre d’affaires y), calcule le point moyen, donne la droite d’ajustement du tableur et estime le chiffre d’affaires pour ${H('x = 10')}.`,
      rows: [['moyenne des x = 36 ÷ 8 = <b class="nw">4,5</b> ; moyenne des y = 260 ÷ 8 = <b class="nw">32,5</b>', 'Les moyennes des x et des y donnent G.'], ['Tableur : a ≈ 3,24 ; b ≈ 17,93 ; R² ≈ 0,996', '=PENTE, =ORDONNEE.ORIGINE, =COEFFICIENT.DETERMINATION.'], ['<b class="nw">y = 3,24x + 17,93</b> : ajustement pertinent', 'R² est très proche de 1.'], ['x = 10 : y ≈ 3,24 × 10 + 17,93 = <b class="nw">50,33 k€</b>', 'Une extrapolation : 10 est hors des données.']], verif: '3,24 × 4,5 + 17,93 = 32,51 ≈ 32,5 : la droite passe bien par G ✓.', rep: 'G (4,5 ; 32,5) et y = 3,24x + 17,93 ; pour 1 000 € de publicité, environ 50,33 k€ de chiffre d’affaires.', go: ['e1', 'e3'] },
    { titre: 'À toi : un objectif de chiffre d’affaires', outil: '🧮 calculatrice', enonce: `Lila vise ${H('45 k€')} de chiffre d’affaires. Avec y = 3,24x + 17,93, quel budget publicitaire prévoir ?`, trous: [0, 1, 2, 3],
      rows: [['3,24x + 17,93 = 45', 'Je remplace y par 45.'], ['3,24x = 45 − 17,93 = ⟦27,07⟧', 'J’enlève 17,93 des deux côtés.'], ['x = 27,07 ÷ 3,24 ≈ ⟦8,4⟧ (au dixième)', 'Je divise par 3,24.'], ['x est en centaines d’euros : budget ≈ ⟦840⟧ €', 'x = 8,4 est plus grand que 8 : c’est une extrapolation.']], verif: '3,24 × 8,4 + 17,93 = 45,146 ≈ 45 ✓.', rep: 'Il faut prévoir environ 840 € de publicité, avec prudence (extrapolation).', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c6e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  const F1 = MCVP.fit([[2, 15], [4, 27], [5, 30], [7, 42], [8, 48], [10, 57]]);
  chk(F1.mx === 6 && F1.my === 36.5 && rnd(F1.a, 2) === 5.29 && rnd(F1.b, 2) === 4.79 && rnd(5.29 * 9 + 4.79, 2) === 52.4 && rnd((70 - 4.79) / 5.29, 1) === 12.3, 'c6 p1');
  const F2b = MCVP.fit([[14, 62], [17, 80], [20, 101], [23, 118], [26, 140], [29, 157]]);
  chk(rnd(F2b.a, 2) === 6.4 && rnd(F2b.b, 2) === -27.93 && rnd(F2b.r2, 5) === .99905 && rnd(6.4 * 32 - 27.93, 2) === 176.87 && rnd((120 + 27.93) / 6.4, 1) === 23.1, 'c6 p2');
  const F3 = MCVP.fit([[2, 35], [4, 48], [6, 62], [8, 70], [10, 86], [12, 95]]);
  chk(F3.mx === 7 && F3.my === 66 && rnd(F3.a, 2) === 6.03 && rnd(F3.b, 2) === 23.8 && rnd(6.03 * 7 + 23.8, 2) === 66.01 && rnd(6.03 * 15 + 23.8, 2) === 114.25 && rnd(F3.r2, 3) === .995, 'c6 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Visites et commandes', intro: `<p>Le site de vente « Boréal Sport » note ses visites x (en centaines) et ses commandes y pendant 6 jours.</p>${tab(['visites x', '2', '4', '5', '7', '8', '10'], [['commandes y', '15', '27', '30', '42', '48', '57']], 'dt-c')}<p>Le tableur donne la droite d’ajustement ${H('y = 5,29x + 4,79')}.</p>`,
      qs: [Q('a.', 'Calcule la moyenne des x.', '36 ÷ 6 = 6', 6, { w: 30, lines: 1 }), Q('b.', 'Calcule la moyenne des y.', '219 ÷ 6 = 36,5', 36.5, { w: 30, lines: 1 }), Q('c.', 'Estime le nombre de commandes pour 900 visites, au dixième.', '5,29 × 9 + 4,79 = 52,4', 52.4, { w: 30, tol: .06, lines: 1 }), Q('d.', 'Combien de visites (en centaines, au dixième) faut-il pour 70 commandes ?', '(70 − 4,79) ÷ 5,29 ≈ 12,3', 12.3, { w: 30, tol: .06, lines: 1 })],
      err: { 0: [{ v: 36, m: 'Tu as fait la somme. Divise-la par le nombre de jours, 6.' }], 2: [{ v: 4765.79, m: 'x est en centaines : 900 visites, c’est x = 9.' }], 3: [{ v: 375.09, m: 'Ici on connaît y : résous 5,29x + 4,79 = 70.' }] },
      hints: ['Additionne les 6 valeurs, puis divise par 6.', 'Remplace x par 9 dans l’équation.', 'Pour trouver x : (y − b) ÷ a.'], pouce: 'x est exprimé en centaines de visites : 900 visites, c’est x = 9.',
      det: ['2 + 4 + 5 + 7 + 8 + 10 = 36 ; 36 ÷ 6 = 6.', '15 + 27 + 30 + 42 + 48 + 57 = 219 ; 219 ÷ 6 = 36,5.', '5,29 × 9 + 4,79 = 47,61 + 4,79 = 52,4 commandes environ.', '5,29x + 4,79 = 70 ; 5,29x = 65,21 ; x = 65,21 ÷ 5,29 ≈ 12,3, soit environ 1 230 visites.'], corr: 'a. 6. b. 36,5. c. ≈ 52,4 commandes. d. ≈ 12,3, soit environ 1 230 visites.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Lis les valeurs du tableur, arrondis-les, puis utilise l’équation dans les deux sens.', autravail: { comp: 'ana', txt: 'prévoir un stock de glaces selon la météo annoncée.' }, comps: ['ana', 'rea', 'val'], titre: 'Les glaces et la météo',
      intro: `<p>Le glacier « Givre &amp; Co » relève la température t (en °C) et ses ventes v (glaces par jour) pendant 6 jours.</p>${tab(['t (°C)', '14', '17', '20', '23', '26', '29'], [['v', '62', '80', '101', '118', '140', '157']], 'dt-c')}<p>Le tableur affiche : PENTE = 6,4 ; ORDONNEE.ORIGINE = − 27,933 333 ; R² = 0,999 05.</p>`,
      qs: [Q('a.', 'Arrondis b au centième.', '− 27,93', -27.93, { w: 30 }), Q('b.', 'Donne R² arrondi au millième.', 'R² ≈ 0,999 : très proche de 1, l’ajustement est pertinent', .999, { w: 30, tol: .0006 }), Q('c.', 'Estime les ventes pour 32 °C, au dixième.', '6,4 × 32 − 27,93 = 176,87 ≈ 176,9', 176.9, { w: 30, tol: .06 }), Q('d.', 'Pour quelle température prévoir 120 glaces ? Donne le résultat au dixième.', '(120 + 27,93) ÷ 6,4 ≈ 23,1 °C', 23.1, { w: 30, tol: .06 })],
      err: { 0: [{ v: 27.93, m: 'L’ordonnée à l’origine est négative : garde le signe moins.' }], 2: [{ v: 232.73, m: 'Le signe de b est faux : 6,4 × 32 − 27,93.' }], 3: [{ v: 14.39, m: 'Pour isoler t, on ajoute 27,93 : (120 + 27,93) ÷ 6,4.' }] },
      hints: ['L’équation est v = 6,4t − 27,93.', 'Remplace t par 32.', 'Résous 6,4t − 27,93 = 120.'], pouce: 'b est négatif : v = 6,4t − 27,93. Pour isoler t, ajoute 27,93, puis divise par 6,4.',
      det: ['− 27,933 333 arrondi au centième : − 27,93.', '0,999 05 arrondi au millième : 0,999, très proche de 1.', '6,4 × 32 − 27,93 = 204,8 − 27,93 = 176,87 ≈ 176,9 glaces (extrapolation : 32 °C est hors des données).', '6,4t − 27,93 = 120 ; 6,4t = 147,93 ; t = 147,93 ÷ 6,4 ≈ 23,1 °C.'], corr: 'a. − 27,93. b. 0,999 : pertinent. c. ≈ 176,9 glaces (extrapolation). d. ≈ 23,1 °C.' }),
    PB({ id: 'pd', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. La dernière demande de discuter : une estimation n’est pas une certitude.', autravail: { comp: 'com', txt: 'présenter une prévision chiffrée à un ou une responsable en expliquant ses limites.' }, comps: ['rea', 'val', 'com'], titre: 'Flyers et clients',
      intro: `<p>Le magasin « Maison Opale » a distribué x centaines de flyers et compté y nouveaux clients.</p>${tab(['flyers x', '2', '4', '6', '8', '10', '12'], [['clients y', '35', '48', '62', '70', '86', '95']], 'dt-c')}<p>Le tableur donne ${H('y = 6,03x + 23,8')} et R² ≈ 0,995.</p>`,
      qs: [BQ('1', 'Calculer la moyenne des x.', 'rea', '42 ÷ 6 = 7', 7, { w: 30 }), BQ('2', 'Calculer la moyenne des y.', 'rea', '396 ÷ 6 = 66', 66, { w: 30 }), BQ('3', 'Calculer 6,03 × 7 + 23,8 pour vérifier que G est presque sur la droite.', 'val', '6,03 × 7 + 23,8 = 66,01 ≈ 66 ✓', 66.01, { w: 30 }), BQ('4', 'Estimer le nombre de nouveaux clients pour 1 500 flyers.', 'rea', '6,03 × 15 + 23,8 = 114,25 ≈ 114 clients', 114.25, { w: 30, tol: .6 }), BQ('5', 'Justifier : cette estimation est-elle sûre ?', 'com', 'Non : R² ≈ 0,995 montre un bon ajustement, mais x = 15 est hors des données (extrapolation) ; c’est une estimation.', null, { lines: 3 })],
      err: { 0: [{ v: 42, m: 'Tu as fait la somme. Divise-la par 6.' }], 3: [{ v: 9068.8, m: 'x est en centaines : 1 500 flyers, c’est x = 15.' }] },
      hints: ['Additionne les x, puis divise par 6.', 'Le point moyen doit vérifier à peu près l’équation.', 'Regarde si x = 15 est dans le tableau.'], pouce: '1 500 flyers, c’est x = 15 : plus grand que 12, c’est une extrapolation.',
      det: ['2 + 4 + 6 + 8 + 10 + 12 = 42 ; 42 ÷ 6 = 7.', '35 + 48 + 62 + 70 + 86 + 95 = 396 ; 396 ÷ 6 = 66.', '6,03 × 7 + 23,8 = 42,21 + 23,8 = 66,01 ≈ 66 : G est presque sur la droite.', '6,03 × 15 + 23,8 = 90,45 + 23,8 = 114,25 ≈ 114 clients.', 'R² ≈ 0,995 est proche de 1, mais 15 est en dehors des données (de 2 à 12) : extrapolation, estimation à prendre avec prudence.'], corr: '1. 7. 2. 66. 3. 66,01 ≈ 66. 4. ≈ 114 clients. 5. Estimation : extrapolation, donc prudence, même si R² est proche de 1.' })];

  c.bilan = [['Je sais représenter un nuage et calculer le point moyen.', ['e1', 'p1']], ['Je sais obtenir une droite d’ajustement avec le tableur.', ['e2']], ['Je sais interpréter le coefficient de détermination R².', ['e3', 'p2']], ['Je sais faire une estimation et dire si elle est fiable.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Nuage de points</b> : chaque couple (x ; y) est un point du repère.', `<b>Point moyen</b> G (${xb} ; ${yb}) : moyenne des x et moyenne des y.`, '<b>Droite d’ajustement</b> y = ax + b (moindres carrés), obtenue avec le tableur ou GeoGebra ; elle passe par G.', '<b>R²</b> entre 0 et 1 : proche de 1, ajustement pertinent ; proche de 0, pas pertinent.', '<b>Estimer</b> : y ≈ ax + b. Dans les données : interpolation ; en dehors : extrapolation, moins fiable.'],
    methode: ['Je place les points et je décris la tendance du nuage.', 'Je calcule les deux moyennes pour obtenir G.', 'Je lis a, b et R² dans le tableur ; j’arrondis à la fin.', 'Je remplace x dans y = ax + b ; pour retrouver x, je calcule (y − b) ÷ a.', 'Je dis si l’estimation est une interpolation ou une extrapolation.'],
    exemple: `<p>Lila : G (4,5 ; 32,5) ; y = 3,24x + 17,93 ; R² ≈ 0,996.</p><p>x = 10 : y ≈ 50,33 k€ (extrapolation).</p>`,
    pieges: [`Écrire le point moyen à l’envers : (${yb} ; ${xb}).`, 'Oublier le signe moins de b.', 'Oublier que x est en centaines (ou en milliers).', 'Présenter une extrapolation comme une certitude.'],
    flash: [['Moyenne de 2 ; 4 ; 9 ?', '5'], ['y = 3x + 2 pour x = 4 ?', '14'], ['y = 2x + 1 = 15 : x ?', '7'], ['R² = 0,98 : ajustement pertinent ?', 'oui']]
  };
  chk((2 + 4 + 9) / 3 === 5 && 3 * 4 + 2 === 14 && (15 - 1) / 2 === 7, 'c6 fiche');
  c.words = require('./gl3')('c6');
  return c;
};
