/* Chapitre 2 · Résolution graphique d’équations et d’inéquations — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Opus 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : le salon des créateurs (deux offres de stand) et le seuil de rentabilité de l’« Atelier Mia » (chapitre 1).
   Enseignes, salons et prix sont inventés ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, S, st, SN, MCVP } = K;
const RED = MCVP.RED, BLUE = MCVP.BLUE;

module.exports = function (chk) {
  const c = { id: 'c2', n: 2, col: 'fonction', icone: '📈', dom: 'Algèbre-analyse · résolution graphique', titre: 'Résolution graphique d’équations et d’inéquations', sous: 'Lire et résoudre avec un graphique' };
  c.parties = [{ t: 'Lire une fonction sur son graphique', n: [1] }, { t: 'Résoudre graphiquement f(x) = g(x) et f(x) ≥ g(x)', n: [2, 3] }, { t: 'Application : le seuil de rentabilité', n: [4] }];
  c.travail = { question: `Au salon des créateurs, l’offre A coûte ${H('25 € par jour')}. L’offre B demande ${H('60 € de forfait')} puis ${H('15 € par jour')}. Pour combien de jours les deux offres coûtent-elles pareil ? Et ensuite, laquelle choisir ? Un graphique te répond en un coup d’œil. Tu retrouveras aussi le seuil de rentabilité de Mia (chapitre 1).` };
  c.objectifs = ['Je saurai lire une image et un antécédent sur un graphique.', 'Je saurai résoudre f(x) = g(x) avec deux courbes.', 'Je saurai résoudre f(x) ≥ g(x) pour comparer deux offres.', 'Je saurai trouver un seuil de rentabilité.'];
  c.mtEnd = true;
  c.depart = 'c2';

  /* ---------- données : les offres du salon ---------- */
  const A = j => 25 * j, B = j => 60 + 15 * j;
  chk(A(6) === 150 && B(6) === 150 && A(4) === 100 && B(4) === 120 && B(9) === 195 && A(8) === 200 && B(8) === 180 && A(3) === 75 && B(3) === 105, 'c2 offres du salon');

  /* ---------- méthodes visuelles (quadrillage, étiquettes hors des droites) ---------- */
  const gO = lab => MCVP.plot({ W: 600, H: 290, x: [0, 10, 1], y: [0, 300, 50], ml: 56, mt: 20, xl: 'jours', yl: 'coût (€)', fine: true, lab });
  const lignes = g => g.line(25, 0, { stroke: RED, w: 3 }) + g.line(15, 60, { stroke: BLUE, w: 3 });
  const noms = g => g.txt(9.6, A(9.6), 'offre A', { dx: -6, dy: -10, a: 'end', fill: RED, cls: '' }) + g.txt(9.6, B(9.6), 'offre B', { dx: -6, dy: 22, a: 'end', fill: BLUE, cls: '' });
  // 1. image et antécédent
  const g1 = gO('Offre B : 60 € de forfait puis 15 € par jour');
  const lecture = S(600, 290, st(1, g1.base + g1.line(15, 60, { stroke: BLUE, w: 3 }) + g1.txt(0.2, 270, 'offre B : 60 + 15 × j', { a: 'start', fill: BLUE, cls: '' }))
    + st(2, g1.guide(4, B(4)) + g1.dot(4, B(4), { fill: '#FFC233', r: 6 }) + g1.txt(4, B(4), 'image de 4 : 120 €', { dx: 12, dy: 22, a: 'start' }))
    + st(3, g1.guide(9, B(9)) + g1.dot(9, B(9), { fill: '#FFC233', r: 6 }) + g1.txt(9, B(9), 'antécédent de 195 : 9', { dx: -14, dy: -16, a: 'end' })),
  'Pour 4 jours, l’offre B coûte 120 euros ; pour 195 euros, on loue 9 jours');
  // 2. f(x) = g(x) : le point d’intersection
  const g2 = gO('Les offres A et B se croisent au point (6 ; 150)');
  const croise = S(600, 290, st(1, g2.base + lignes(g2) + noms(g2))
    + st(2, g2.guide(6, 150) + g2.dot(6, 150, { r: 6.5, fill: '#FFC233' }) + g2.txt(6, 150, '(6 ; 150)', { dx: 12, dy: 28, a: 'start' }))
    + st(3, g2.txt(0.25, 285, 'même coût : 150 € pour 6 jours', { a: 'start' }) + g2.txt(0.25, 262, 'solution de 25 j = 60 + 15 j', { a: 'start' })),
  'Les deux droites se croisent pour 6 jours et 150 euros');
  // 3. f(x) ≥ g(x) : la droite la plus haute
  const g3 = gO('Avant 6 jours l’offre A est la moins chère, après c’est l’offre B');
  const compare = S(600, 290, st(1, g3.base + lignes(g3) + noms(g3) + g3.dot(6, 150, { r: 5.5, fill: '#FFC233' }))
    + st(2, g3.band(0, 6, { fill: '#FFC233', op: .2 }) + g3.txt(3, 285, 'j < 6 : A moins chère', { fs: 13, a: 'middle' }))
    + st(3, g3.band(6, 10, { fill: '#1E7F45', op: .16 }) + g3.txt(8, 285, 'j > 6 : B moins chère', { fs: 13, a: 'middle' }))
    + st(4, g3.txt(8, 30, 'A ≥ B pour j ≥ 6', { a: 'middle', fs: 13 })),
  'Zone de gauche : l’offre A est la moins chère ; zone de droite : l’offre B est la moins chère');
  // 4. le seuil de rentabilité de Mia (chapitre 1)
  const Ct = q => 600 + 4 * q, Re = q => 12 * q;
  chk(Ct(75) === Re(75) && Re(75) === 900 && Re(50) - Ct(50) === -200 && Re(100) - Ct(100) === 200, 'c2 seuil de Mia');
  const g4 = MCVP.plot({ W: 600, H: 300, x: [0, 150, 25], y: [0, 1800, 300], ml: 58, mt: 20, xl: 'bougies', yl: 'euros', fine: true, lab: 'Seuil de rentabilité de Mia : 75 bougies, 900 euros' });
  const seuilG = S(600, 300, st(1, g4.base + g4.line(12, 0, { stroke: BLUE, w: 3 }) + g4.line(4, 600, { stroke: RED, w: 3 }) + g4.txt(112, 1560, 'recette R(q)', { a: 'middle', fill: BLUE, cls: '' }) + g4.txt(125, 850, 'coût total C(q)', { a: 'middle', fill: RED, cls: '' }))
    + st(2, g4.guide(75, 900) + g4.dot(75, 900, { r: 6.5, fill: '#FFC233' }) + g4.txt(75, 900, 'seuil : 75 bougies', { dx: -12, dy: -16, a: 'end' }))
    + st(3, g4.band(0, 75, { fill: '#C2332A', op: .1 }) + g4.txt(30, 1600, 'perte', { fs: 15 }) + g4.txt(30, 1480, 'R(q) < C(q)', { fs: 12 }))
    + st(4, g4.band(75, 150, { fill: '#1E7F45', op: .12 }) + g4.txt(112, 450, 'bénéfice', { fs: 15 }) + g4.txt(112, 330, 'R(q) > C(q)', { fs: 12 })),
  'La recette dépasse le coût total à partir de 75 bougies');

  chk(3 * 4 + 2 === 14 && 3 * 6 + 2 === 20 && 2 * 5 + 10 === 4 * 5 && 20 * 4 === 40 + 10 * 4 && 20 * 6 === 120 && 40 + 10 * 6 === 100 && 5 * 100 === 300 + 2 * 100 && 5 * 150 - (300 + 2 * 150) === 150, 'c2 à moi');
  c.notions = [
    { titre: 'Lire une image et un antécédent', decouvre: { txt: `L’offre B coûte ${H('60 + 15 × j')} euros pour j jours. Combien coûtent ${H('4 jours')} ? Et combien de jours peut-on louer avec ${H('195 €')} ?`, img: '' },
      methode: ['Je repère ce que représente chaque axe : les jours sur l’axe horizontal (abscisses), le coût sur l’axe vertical (ordonnées).', 'Pour une image : je pars de 4 sur l’axe horizontal, je monte jusqu’à la droite, puis je lis le coût : 120 €.', 'Pour un antécédent : je pars de 195 sur l’axe vertical, je vais jusqu’à la droite, puis je descends lire : 9 jours.', 'Je contrôle par le calcul : 60 + 15 × 4 = 120 et 60 + 15 × 9 = 195.'],
      vois: lecture,
      solution: `<p>4 jours coûtent <b>120 €</b> : l’image de 4 est 120.</p><p>Avec 195 €, on loue <b>9 jours</b> : un antécédent de 195 est 9.</p>`,
      retiens: `<p>${FM(R`f(a)=b \iff \text{le point }(a\,;\,b)\text{ est sur la courbe}`)}</p><p>b est l’<b>image</b> de a ; a est un <b>antécédent</b> de b.</p>`,
      attention: 'Ne mélange pas les axes : l’image se lit sur l’axe vertical, l’antécédent sur l’axe horizontal.',
      amoi: [['f(x) = 3x + 2. Quelle est l’image de 4 ?', '3 × 4 + 2 = 14'], ['f(x) = 3x + 2. Quel est l’antécédent de 20 ?', '3x + 2 = 20, donc x = 6']] },
    { titre: 'Résoudre f(x) = g(x)', decouvre: { txt: `L’offre A coûte ${H('25 € par jour')}. L’offre B coûte ${H('60 € + 15 € par jour')}. Pour quel nombre de jours le prix est-il le même ?`, img: '' },
      methode: ['Je trace (ou je lis) les deux courbes dans le même repère.', 'Je repère le point d’intersection des deux courbes : (6 ; 150).', 'Son abscisse est la solution de f(x) = g(x) : 6 jours. Son ordonnée est la valeur commune : 150 €.', 'Je contrôle par le calcul : 25 × 6 = 150 et 60 + 15 × 6 = 150.'],
      vois: croise,
      solution: `<p>Les deux offres coûtent le même prix pour <b>6 jours</b> : <b>150 €</b>.</p><p>Par le calcul : 25j = 60 + 15j donne 10j = 60, donc j = 6.</p>`,
      retiens: `<p>${FM(R`f(x)=g(x) \iff x \text{ est l’abscisse d’un point d’intersection}`)}</p><p>Si les courbes ne se coupent pas, l’équation n’a pas de solution.</p>`,
      attention: 'La solution est l’abscisse du point (le nombre de jours), pas son ordonnée (le coût).',
      amoi: [['f(x) = 2x + 10 et g(x) = 4x. Résous f(x) = g(x).', '2x + 10 = 4x, donc 2x = 10 et x = 5'], ['Deux courbes se coupent au point (3 ; 45). Quelle est la solution de f(x) = g(x) ?', 'x = 3 (l’abscisse du point)']] },
    { titre: 'Résoudre f(x) ≥ g(x)', decouvre: { txt: `Pour ${H('3 jours')}, puis pour ${H('8 jours')}, quelle offre est la moins chère ? Comment le voir sur le graphique, sans calcul ?`, img: '' },
      methode: ['Je repère le point d’intersection : il partage le graphique en deux zones (ici, j = 6).', 'Dans chaque zone, je regarde quelle courbe est au-dessus de l’autre.', 'f(x) ≥ g(x) quand la courbe de f est au-dessus de celle de g (ou la touche) : ici A ≥ B pour j ≥ 6.', 'Je réponds par un intervalle et je contrôle avec une valeur : pour 8 jours, A = 200 € et B = 180 €.'],
      vois: compare,
      solution: `<p>Pour 3 jours, l’offre A est la moins chère : 75 € contre 105 €.</p><p>Pour 8 jours, c’est l’offre B : 180 € contre 200 €. Les solutions de A ≥ B sont les durées de l’intervalle <b>[6 ; 10]</b> du graphique.</p>`,
      retiens: `<p>${FM(R`f(x)\ge g(x) \iff \text{la courbe de } f \text{ est au-dessus de celle de } g`)}</p><p>On répond par un <b>intervalle</b> de valeurs de x. Pour un prix, la moins chère est la courbe la plus <b>basse</b>.</p>`,
      attention: 'Un seul exemple ne prouve pas une règle : « A est moins chère pour 3 jours » ne veut pas dire « A est toujours moins chère ».',
      amoi: [['A = 20j et B = 40 + 10j se croisent pour j = 4. Pour 6 jours, quelle offre est la moins chère ?', 'A = 120 €, B = 100 € : l’offre B'], ['Avec ces offres, pour quelles durées a-t-on A ≤ B ?', 'pour j ≤ 4 (j entre 0 et 4)']] },
    { titre: 'Le seuil de rentabilité', decouvre: { txt: `Au chapitre 1, Mia vend ses bougies ${H('12 €')}. Son coût total est ${H('600 + 4q')}. À partir de combien de bougies gagne-t-elle de l’argent ?`, img: '' },
      methode: ['Je trace la droite de la recette R(q) = 12q et celle du coût total C(q) = 600 + 4q.', 'Je lis le point d’intersection : (75 ; 900). Le seuil de rentabilité est son abscisse : 75 bougies.', 'À gauche du seuil, la recette est sous le coût : perte. À droite, elle est au-dessus : bénéfice.', 'Je contrôle par le calcul : 12q = 600 + 4q donne 8q = 600, donc q = 75.'],
      vois: seuilG,
      solution: `<p>Le seuil de rentabilité de Mia est de <b>75 bougies</b> (recette et coût total valent 900 €).</p><p>Pour 50 bougies : perte de 200 €. Pour 100 bougies : bénéfice de 200 €.</p>`,
      retiens: `<p>${FM(R`\text{seuil de rentabilité} : R(q)=C(q)`)}</p><p>Pour Mia : ${FM(R`12q=600+4q \iff 8q=600 \iff q=75`)}</p>`,
      attention: 'Au seuil, le résultat est nul : ni bénéfice ni perte. Le bénéfice commence après le seuil.',
      amoi: [['Coût total : 300 + 2q. Recette : 5q. Quel est le seuil de rentabilité ?', '5q = 300 + 2q, donc 3q = 300 et q = 100'], ['Avec ces données, quel est le résultat pour 150 articles ?', '750 − 600 = 150 €']] }];

    c.mots = [['image', 'valeur f(x) associée à un nombre x', 'L’image de 4 jours est 120 €.'], ['antécédent', 'nombre x dont l’image est donnée', 'Un antécédent de 195 € est 9 jours.'], ['abscisse', 'position sur l’axe horizontal', 'L’abscisse du point est 6.'], ['ordonnée', 'position sur l’axe vertical', 'L’ordonnée du point est 150.'], ['courbe représentative', 'ensemble des points (x ; f(x))', 'La courbe de l’offre B est une droite.'], ['point d’intersection', 'point commun à deux courbes', 'Les droites se coupent au point (6 ; 150).'], ['équation', 'égalité à résoudre, comme f(x) = g(x)', 'L’équation 25j = 60 + 15j a pour solution 6.'], ['contre-exemple', 'un cas qui montre qu’une affirmation est fausse', 'Pour 8 jours, B est moins chère : c’est un contre-exemple.'], ['seuil de rentabilité', 'quantité pour laquelle recette et coût total sont égaux', 'Le seuil de rentabilité est de 75 bougies.']];

  /* ---------- exercices résolus ---------- */
  chk(25 * 6 === 150 && 60 + 15 * 6 === 150 && 25 * 8 === 200 && 60 + 15 * 8 === 180, 'c2 résolu 1');
  chk(35 * 45 === 900 + 15 * 45 && 35 * 45 === 1575 && 900 / 20 === 45, 'c2 résolu 2');
  c.resolus = [
    { titre: 'Deux offres : égalité et comparaison', outil: '🧮 calculatrice', enonce: `L’offre A coûte ${H('25j')} euros et l’offre B ${H('60 + 15j')} euros pour j jours. Leurs droites se coupent en un point. Trouve ce point, puis l’offre la moins chère pour ${H('8 jours')}.`,
      rows: [['25j = 60 + 15j, donc 10j = 60 et <b class="nw">j = 6</b>', 'L’abscisse du point d’intersection est la solution de A = B.'], ['A(6) = 25 × 6 = <b class="nw">150 €</b> : le point est (6 ; 150)', 'Je calcule l’ordonnée commune.'], ['Pour 8 jours : A = 25 × 8 = <b class="nw">200 €</b> ; B = 60 + 15 × 8 = <b class="nw">180 €</b>', 'Je calcule les deux prix.'], ['8 > 6 : la droite de B est la plus basse, <b class="nw">B est moins chère</b>', 'Je compare avec le graphique.']], verif: 'Pour 6 jours : 25 × 6 = 150 et 60 + 15 × 6 = 150 ✓.', rep: 'Les prix sont égaux pour 6 jours (150 €). Pour 8 jours, l’offre B (180 €) est moins chère que l’offre A (200 €).', go: ['e2', 'e3'] },
    { titre: 'À toi : un seuil de rentabilité', outil: '🧮 calculatrice', enonce: `Léa vend un coffret ${H('35 €')}. Son coût total est ${H('900 + 15q')}. Résous 35q = 900 + 15q pour trouver son seuil de rentabilité.`, trous: [0, 1, 2, 3],
      rows: [['35q − 15q = ⟦900⟧', 'Je regroupe les q d’un côté.'], ['20q = 900, donc q = 900 ÷ ⟦20⟧', 'Je divise par le nombre devant q.'], ['q = ⟦45⟧ coffrets', 'C’est le seuil de rentabilité.'], ['R(45) = 35 × 45 = ⟦1 575⟧ €', 'Je contrôle : C(45) = 900 + 15 × 45 = 1 575 €.']], verif: 'Pour 50 coffrets : 35 × 50 = 1 750 € > 900 + 750 = 1 650 € : bénéfice ✓.', rep: 'Le seuil de rentabilité est de 45 coffrets.', go: ['e4'] }];
  /* un exercice par notion, dans l’ordre des notions (le générateur c2e4 porte sur la notion 3, c2e3 sur la notion 4) */
  c.entraine = [{ id: 'e1', gen: 'c2e1', lc: 1, niv: 0 }, { id: 'e2', gen: 'c2e2', lc: 2, niv: 0 }, { id: 'e3', gen: 'c2e4', lc: 3, niv: 0 }, { id: 'e4', gen: 'c2e3', lc: 4, niv: 0 }];

  /* ---------- je résous ---------- */
  chk(4 + .5 * 3 === 5.5 && 1.5 * 3 === 4.5 && 4 + .5 * 4 === 1.5 * 4 && 4 + .5 * 10 === 9 && 1.5 * 10 === 15 && 15 - 9 === 6, 'c2 p1');
  chk(30 * 5 === 150 && 90 + 20 * 5 === 190 && 30 * 9 === 90 + 20 * 9 && 30 * 10 === 300 && 90 + 20 * 10 === 290 && 30 * 8 < 90 + 20 * 8, 'c2 p2');
  chk(1200 + 5 * 200 === 2200 && 13 * 200 === 2600 && 2600 - 2200 === 400 && 13 * 150 === 1200 + 5 * 150 && 13 * 120 === 1560 && 1200 + 5 * 120 === 1800, 'c2 pd');
  const gp = MCVP.plot({ W: 600, H: 250, x: [0, 14, 1], y: [0, 400, 50], ml: 56, mt: 16, xl: 'jours', yl: 'prix (€)', fine: true, lab: 'Prix des stands des salons A et B' });
  const figP2 = `<div class="wfig">${S(600, 250, gp.base + gp.line(30, 0, { stroke: RED, w: 3 }) + gp.line(20, 90, { stroke: BLUE, w: 3 }) + gp.txt(11, 380, 'salon A', { a: 'end', fill: RED, cls: '', dx: -12 }) + gp.txt(13.6, 362, 'salon B', { a: 'end', fill: BLUE, cls: '', dy: 26 }), 'Droite du salon A, partant de 0 ; droite du salon B, partant de 90 euros')}</div>`;
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 2, comps: ['app', 'rea'], titre: 'Choisir un transporteur', intro: `<p>Pour envoyer un colis de x kg, le transporteur Express facture ${H('4 € + 0,50 € par kg')}. Le transporteur Éco facture ${H('1,50 € par kg')}.</p>`,
      qs: [Q('a.', 'Calcule le prix Express pour 3 kg.', '4 + 0,5 × 3 = 5,50 €', 5.5, { w: 24 }), Q('b.', 'Calcule le prix Éco pour 3 kg.', '1,5 × 3 = 4,50 €', 4.5, { w: 24 }), Q('c.', 'Pour quel poids, en kg, les deux prix sont-ils égaux ? Résous 4 + 0,5x = 1,5x.', '4 = 1,5x − 0,5x = x, donc x = 4 kg', 4, { w: 24 }), Q('d.', 'Pour 10 kg, combien d’euros économise-t-on avec le transporteur le moins cher ?', 'Express : 9 € ; Éco : 15 € ; économie : 6 €', 6, { w: 24 })],
      err: { 0: [{ v: 1.5, m: 'Tu as oublié les 4 € fixes : 4 + 0,5 × 3.' }], 2: [{ v: 6, m: 'Tu as donné le prix. Le poids est le nombre x de kilogrammes.' }], 3: [{ v: 9, m: 'Tu as donné le prix Express. L’économie est la différence des deux prix.' }, { v: 15, m: 'Tu as donné le prix Éco. L’économie est la différence des deux prix.' }] },
      hints: ['Remplace x par 3 dans chaque formule.', 'Égalité : 4 + 0,5x = 1,5x. Enlève 0,5x des deux côtés.', 'Pour 10 kg, calcule les deux prix puis fais la différence.'], pouce: 'Pour l’égalité, enlève 0,5x des deux côtés : il reste 4 = x.',
      det: ['4 + 0,5 × 3 = 4 + 1,5 = 5,50 €.', '1,5 × 3 = 4,50 €.', '4 + 0,5x = 1,5x ⟺ 4 = 1,5x − 0,5x ⟺ 4 = x : 4 kg. Contrôle : 4 + 2 = 6 et 1,5 × 4 = 6.', 'Express : 4 + 0,5 × 10 = 9 € ; Éco : 1,5 × 10 = 15 € ; 15 − 9 = 6 €.'], corr: 'a. 5,50 €. b. 4,50 €. c. x = 4 kg. d. 6 €.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Lis le point de croisement sur le graphique, puis compare les deux droites de chaque côté.', autravail: { comp: 'ana', txt: 'comparer deux tarifs de location de stand et conseiller un client.' }, comps: ['ana', 'rea', 'val'], titre: 'Louer un stand de salon',
      intro: `<p>Pour un stand, le salon A demande ${H('30 € par jour')}. Le salon B demande ${H('90 € de forfait + 20 € par jour')}. Le graphique donne le prix de chaque salon.</p>${figP2}`,
      qs: [Q('a.', 'Calcule le prix du salon A pour 5 jours.', '30 × 5 = 150 €', 150, { w: 24 }), Q('b.', 'Calcule le prix du salon B pour 5 jours.', '90 + 20 × 5 = 190 €', 190, { w: 24 }), Q('c.', 'Lis sur le graphique le nombre de jours pour lequel les prix sont égaux. Vérifie par le calcul.', 'croisement en j = 9 : 30 × 9 = 270 et 90 + 20 × 9 = 270', 9, { w: 24 }), Q('d.', 'Quel est le plus petit nombre entier de jours pour lequel le salon B est strictement moins cher ?', 'B est sous A pour j > 9 : 10 jours (B : 290 €, A : 300 €)', 10, { w: 24 })],
      err: { 0: [{ v: 120, m: 'Tu as additionné. Le prix de A est 30 multiplié par le nombre de jours.' }], 2: [{ v: 270, m: 'Tu as donné le prix commun. La question demande le nombre de jours.' }], 3: [{ v: 9, m: 'Pour 9 jours, les prix sont égaux. B est strictement moins cher juste après.' }] },
      hints: ['Dans B, le forfait de 90 € se paie une seule fois.', 'Le point de croisement des deux droites donne le nombre de jours où les prix sont égaux.', 'À droite du croisement, quelle droite est la plus basse ?'], pouce: 'Au-delà du croisement, c’est l’offre au forfait qui devient la moins chère.',
      det: ['30 × 5 = 150 €.', '90 + 20 × 5 = 90 + 100 = 190 €.', 'Les droites se coupent en (9 ; 270). Calcul : 30j = 90 + 20j ⟺ 10j = 90 ⟺ j = 9.', 'Pour j > 9, la droite de B est sous celle de A. Plus petit entier : 10 jours (A : 300 € ; B : 290 €).'], corr: 'a. 150 €. b. 190 €. c. 9 jours. d. 10 jours.' }),
    PB({ id: 'pd', etape: 4, lc: 4, cls: 'bac', defi: 4, bulle: 'Voici une question de « vers le bac » : 4 étapes. Calcule le coût et la recette, trouve le seuil, puis justifie. Une question ratée ne fait pas un exercice raté : continue.', comps: ['rea', 'ana', 'com'], titre: 'Une nouvelle gamme de bougies',
      intro: `<p>Mia lance une gamme de bougies de luxe. Pour q bougies, son coût total est ${H('C(q) = 1 200 + 5q')} et sa recette est ${H('R(q) = 13q')}, en euros.</p>`,
      qs: [BQ('1', 'Calculer le coût total pour 200 bougies.', 'rea', '1 200 + 5 × 200 = 2 200 €', 2200, { w: 28 }), BQ('2', 'Calculer la recette, puis le résultat pour 200 bougies.', 'rea', 'R(200) = 13 × 200 = 2 600 € ; résultat : 2 600 − 2 200 = 400 €', 400, { w: 28 }), BQ('3', 'Résoudre R(q) = C(q) pour trouver le seuil de rentabilité.', 'ana', '13q = 1 200 + 5q ; 8q = 1 200 ; q = 150 bougies', 150, { w: 28 }), BQ('4', 'Justifier : avec 120 bougies vendues, Mia gagne-t-elle de l’argent ?', 'com', 'Non : 120 est sous le seuil de 150. R(120) = 1 560 € et C(120) = 1 800 € : une perte de 240 €.', null, { lines: 3 })],
      err: { 0: [{ v: 1000, m: 'Tu as oublié les charges fixes de 1 200 €.' }], 1: [{ v: -400, m: 'Le résultat est « recette − coût total ».' }, { v: 2600, m: 'Tu as donné la recette. Le résultat enlève le coût total.' }], 2: [{ v: 1950, m: 'Tu as donné la recette au seuil. La question demande le nombre de bougies.' }] },
      hints: ['Le coût total comprend les 1 200 € fixes.', 'Le seuil : recette égale coût total ; on regroupe les q.', 'Compare 120 au seuil.'], pouce: 'Pour trouver le seuil, enlève 5q des deux côtés : 8q = 1 200.',
      det: ['C(200) = 1 200 + 5 × 200 = 1 200 + 1 000 = 2 200 €.', 'R(200) = 13 × 200 = 2 600 € ; 2 600 − 2 200 = 400 € (bénéfice).', '13q = 1 200 + 5q ⟺ 8q = 1 200 ⟺ q = 150. Contrôle : 13 × 150 = 1 950 = 1 200 + 750.', 'R(120) = 1 560 € ; C(120) = 1 200 + 600 = 1 800 € ; 1 560 − 1 800 = − 240 € : perte, car 120 < 150.'], corr: '1. 2 200 €. 2. 400 €. 3. q = 150. 4. Non : sous le seuil, c’est une perte de 240 €.' })];

  c.bilan = [['Je sais lire une image et un antécédent sur un graphique.', ['e1']], ['Je sais résoudre f(x) = g(x) avec deux courbes.', ['e2', 'p1']], ['Je sais résoudre f(x) ≥ g(x) pour comparer deux offres.', ['e3', 'p2']], ['Je sais trouver un seuil de rentabilité.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Image</b> de a : f(a), lue sur l’axe vertical. <b>Antécédent</b> de b : un x tel que f(x) = b, lu sur l’axe horizontal.', '<b>f(x) = g(x)</b> : les solutions sont les abscisses des points d’intersection des deux courbes.', '<b>f(x) ≥ g(x)</b> : les x pour lesquels la courbe de f est au-dessus de celle de g ; on répond par un intervalle.', '<b>Seuil de rentabilité</b> : la quantité q telle que R(q) = C(q). Avant : perte ; après : bénéfice.'],
    methode: ['Je repère ce que représente chaque axe et ses graduations.', 'Je repère le point d’intersection des courbes.', 'Je lis son abscisse : c’est la solution.', 'Je regarde quelle courbe est au-dessus de chaque côté.', 'Je contrôle par le calcul.'],
    exemple: `<p>Offres A = 25j et B = 60 + 15j : intersection (6 ; 150). A ≤ B pour j ≤ 6 ; B ≤ A pour j ≥ 6.</p><p>Mia : 12q = 600 + 4q donne q = 75 bougies.</p>`,
    pieges: ['Lire l’image sur l’axe horizontal (et l’antécédent sur l’axe vertical).', 'Donner l’ordonnée du point d’intersection au lieu de son abscisse.', 'Croire que la moins chère est la droite la plus haute.', 'Conclure une règle à partir d’un seul exemple.'],
    flash: [['f(x) = 2x + 1 : image de 5 ?', '11'], ['Deux droites se coupent en (4 ; 80) : solution de f(x) = g(x) ?', 'x = 4'], ['R(q) = 10q et C(q) = 200 + 6q : seuil ?', '50'], ['f(x) = 3x : antécédent de 21 ?', '7']]
  };
  chk(2 * 5 + 1 === 11 && 10 * 50 === 200 + 6 * 50 && 3 * 7 === 21, 'c2 fiche');
  c.words = require('./gl3')('c2');
  return c;
};
