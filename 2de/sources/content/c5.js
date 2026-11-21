/* Chapitre 5 · Fonctions — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019).
   Les boutiques, les loueurs et les tarifs sont inventés. Les réponses sont calculées par le code (chk). Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ln, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c5', n: 5, col: 'fonction', icone: '📈', dom: 'Fonctions', titre: 'Fonctions', sous: 'Image, antécédent, courbe, fonction affine, fonction carré' };
  c.parties = [{ t: 'Lire et calculer', n: [1, 2] }, { t: 'Deux fonctions de référence', n: [3, 4] }];
  c.travail = { question: `Un loueur annonce un prix qui dépend du nombre de jours. Comment ${H('calculer')} le prix pour 10 jours, et comment le ${H('lire')} sur un graphique ? Tu sauras répondre avec les notions 1 et 2.` };
  c.objectifs = ['Je saurai calculer une image et trouver un antécédent.', 'Je saurai compléter un tableau de valeurs et lire une courbe.', 'Je saurai trouver le coefficient directeur et l’ordonnée à l’origine d’une fonction affine.', 'Je saurai utiliser la fonction carré et reconnaître son sens de variation.'];
  c.depart = 'c5';

  /* ---------- contrôles ---------- */
  const f = x => 4 * x + 6;
  chk([0, 1, 2, 3, 4, 5].map(f).join() === '6,10,14,18,22,26' && f(3) === 18 && f(4) === 22 && f(10) === 46 && (50 - 6) / 4 === 11 && f(11) === 50, 'c5 notion 1');
  chk(f(6) === 30 && f(1) === 10 && f(0) === 6, 'c5 notion 2');
  chk((f(3) - f(1)) / (3 - 1) === 4 && f(0) === 6 && 60 - 5 * 4 === 40 && -5 < 0, 'c5 notion 3');
  chk([-3, -2, -1, 0, 1, 2, 3].map(x => x * x).join() === '9,4,1,0,1,4,9' && 7 * 7 === 49 && (-7) * (-7) === 49 && [1, 2, 3, 4].map(x => x * x).join() === '1,4,9,16', 'c5 notion 4');

  /* ---------- méthodes visuelles ---------- */
  const P = MCVP, ty = (x1 = 384) => (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
  const mk = (o, body) => { const g = P.plot({ W: 360, H: 214, ml: 38, mr: 10, mt: 14, mb: 40, fs: 11, lx: 1, ly: 1, ...o }); return [g, body(g)]; };
  // 1. tableau de valeurs avec flèches : image et antécédent
  const fig1 = (() => { const x0 = 56, w = 44, y1 = 28, y2 = 92, X = [0, 1, 2, 3, 4, 5], t = ty(350), RED = '#C2332A';
    const cells = X.map((x, i) => Rc(x0 + i * w, y1, w, 36, { c: i === 3 ? 'k' : 'k2', rx: 0 }) + T(x0 + i * w + w / 2, y1 + 24, String(x), { fs: 17, c: i === 3 ? 'tw' : 'tx' }) + Rc(x0 + i * w, y2, w, 36, { c: i === 4 ? 'k' : 'k2', rx: 0 }) + T(x0 + i * w + w / 2, y2 + 24, String(f(x)), { fs: 17, c: i === 4 ? 'tw' : 'tx' })).join('');
    const lab = T(x0 - 8, y1 + 24, 'x', { fs: 15, a: 'end', w: 800 }) + T(x0 - 8, y2 + 24, 'f(x)', { fs: 15, a: 'end', w: 800 });
    const cx3 = x0 + 3 * w + w / 2 - 8, cx4 = x0 + 4 * w + w / 2 + 8;
    const a1 = `<path d="M${cx3} ${y1 + 38}V${y2 - 8}" fill="none" class="ks" stroke-width="3.2"/><path d="M${cx3 - 7} ${y2 - 16}L${cx3} ${y2 - 5}L${cx3 + 7} ${y2 - 16}" fill="none" class="ks" stroke-width="3.2" stroke-linejoin="round"/>`;
    const a2 = `<path d="M${cx4} ${y2 - 3}V${y1 + 42}" fill="none" stroke="${RED}" stroke-width="3.2" stroke-dasharray="6 4"/><path d="M${cx4 - 7} ${y1 + 50}L${cx4} ${y1 + 39}L${cx4 + 7} ${y1 + 50}" fill="none" stroke="${RED}" stroke-width="3.2" stroke-linejoin="round"/>`;
    return S(600, 214, st(1, cells + lab + a1 + t(1, 34, 'image de 3 : f(3) = 18', 'je lis sous le 3 (flèche pleine)'))
      + st(2, a2 + t(2, 96, 'antécédent de 22 : 4', 'je lis au-dessus du 22 (pointillés)'))
      + st(3, SN(3, 18, 160) + T(36, 165, 'avec la formule : f(10) = 4 × 10 + 6 = 46', { fs: 14, a: 'start', c: 'kt' }))
      + st(4, SN(4, 18, 192) + T(36, 197, 'pour trouver x quand f(x) = 50 : 4x + 6 = 50, donc x = 44 ÷ 4 = 11', { fs: 14, a: 'start', c: 'kt' })),
      'Un tableau : x vaut 0, 1, 2, 3, 4, 5 et f(x) vaut 6, 10, 14, 18, 22, 26. L’image de 3 est 18. L’antécédent de 22 est 4'); })();
  // 2. courbe : points et lecture de f(3)
  const fig2 = (() => { const [g, body] = mk({ x: [0, 6, 1], y: [0, 30, 5], sy: 5, xl: 'x', yl: 'f(x)', lab: 'La courbe de f : points (0 ; 6), (1 ; 10), (2 ; 14), (3 ; 18), (4 ; 22), (5 ; 26)' }, g => g.base + g.line(4, 6, { w: 3 }) + g.pts([0, 1, 2, 3, 4, 5].map(x => [x, f(x)]), { r: 4.5 })), t = ty(384);
    return S(600, 214, st(1, body + t(1, 34, 'je calcule f(x) pour chaque x', 'puis j’écris les couples (x ; f(x))'))
      + st(2, t(2, 84, 'je place les points', '(0 ; 6) ; (1 ; 10) ; (3 ; 18)…'))
      + st(3, g.guide(3, 18, { stroke: '#C2332A' }) + t(3, 134, 'je trace la droite', 'les points sont alignés'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'lecture : f(3) = 18', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'en pointillés rouges', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Une droite sur un quadrillage passant par les points de coordonnées 0 et 6, 1 et 10, 2 et 14, 3 et 18, 4 et 22, 5 et 26'); })();
  // 3. coefficient directeur : triangle sur la droite
  const fig3 = (() => { const [g, body] = mk({ x: [0, 6, 1], y: [0, 30, 5], sy: 5, xl: 'x', yl: 'f(x)', lab: 'La droite de f(x) = 4x + 6 avec un triangle qui montre une montée de 8 pour 2 vers la droite' }, g => g.base + g.line(4, 6, { w: 3 }) + g.seg(1, 10, 3, 10, { stroke: '#C2332A', w: 2.8 }) + g.seg(3, 10, 3, 18, { stroke: '#C2332A', w: 2.8 }) + g.pts([[1, 10], [3, 18], [0, 6]], { r: 5 }) + g.txt(2, 10, '+ 2', { fs: 13, dy: 16, a: 'middle', fill: '#C2332A' }) + g.txt(3, 14, '+ 8', { fs: 13, dx: 8, a: 'start', fill: '#C2332A' })), t = ty(384);
    return S(600, 214, st(1, body + t(1, 34, 'deux points : (1 ; 10) et (3 ; 18)', 'je lis f(1) = 10 et f(3) = 18'))
      + st(2, t(2, 84, 'a = (18 − 10) ÷ (3 − 1)', 'a = 8 ÷ 2 = 4 : la droite monte de 4 par jour'))
      + st(3, t(3, 134, 'b = f(0) = 6', 'la droite coupe l’axe vertical en 6'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'f(x) = 4x + 6 : croissante', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'a = 4 est positif', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'La droite de f(x) = 4x + 6 : de x égal 1 à x égal 3, la droite monte de 10 à 18, soit 8 pour 2'); })();
  // 4. fonction carré : parabole sur quadrillage
  const fig4 = (() => { const [g, body] = mk({ x: [-3, 3, 1], y: [0, 10, 1], sy: 1, zeroAxes: true, xl: 'x', yl: 'f(x)', lab: 'La courbe de la fonction carré entre moins 3 et 3 : f(x) = x²' }, g => g.base + g.curve(x => x * x, { w: 3.2 }) + g.pts([-3, -2, -1, 0, 1, 2, 3].map(x => [x, x * x]), { r: 4.5 })), t = ty(384);
    return S(600, 214, st(1, body + t(1, 34, 'f(x) = x² = x × x', 'f(2) = 4 ; f(3) = 9 ; f(−3) = 9'))
      + st(2, t(2, 84, 'x et − x ont la même image', 'la courbe est symétrique'))
      + st(3, t(3, 134, 'toujours positive ou nulle', 'le point le plus bas est (0 ; 0)'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'pour x ≥ 0 : croissante', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'pour x ≤ 0 : décroissante', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'La parabole de la fonction carré : elle descend jusqu’au point (0 ; 0) puis remonte, symétrique par rapport à l’axe vertical'); })();

  c.notions = [
    { titre: 'Image et antécédent', decouvre: { txt: `Un loueur de vélos (inventé) fait payer ${H('4 € par jour')} plus ${H('6 € de frais')}. Le prix de x jours est f(x) = 4x + 6. Quel est le prix pour 3 jours ? Pour combien de jours paie-t-on 22 € ?`, img: '' },
      methode: ['Je construis un tableau de valeurs : x = 0, 1, 2… et f(x) = 4x + 6.', 'L’image de 3 est f(3) : je la lis sous le 3, ou je calcule 4 × 3 + 6 = 18.', 'L’antécédent de 22 est le x tel que f(x) = 22 : je le lis au-dessus du 22 (x = 4).', 'En dehors du tableau, je calcule f(x) avec la formule, ou je résous l’équation f(x) = valeur.'],
      vois: fig1,
      solution: `<p>Pour 3 jours, on paie <b>18 €</b> (image de 3). On paie 22 € pour <b>4 jours</b> (antécédent de 22).</p><p>Pour 10 jours : f(10) = 4 × 10 + 6 = 46 €. Pour payer 50 €, on résout 4x + 6 = 50, donc x = 44 ÷ 4 = <b>11 jours</b>.</p>`,
      retiens: `<p>L’<b>image</b> de x est le nombre f(x) : on remplace x dans la formule.</p><p>Un <b>antécédent</b> de y est un nombre x tel que f(x) = y : on résout l’équation f(x) = y.</p><p>${FM(R`f(3)=18\;\Longleftrightarrow\;3\text{ est un antécédent de }18`)}</p>`,
      attention: 'Ne confonds pas image et antécédent : f(3) = 18 veut dire que 18 est l’image de 3, et que 3 est un antécédent de 18.',
      amoi: [['f(x) = 5x + 2. Calcule f(4).', '5 × 4 + 2 = 22'], ['f(x) = 5x + 2. Quel est l’antécédent de 37 ?', '5x + 2 = 37 ; 5x = 35 ; x = 7']] },
    { titre: 'Tableau de valeurs et courbe', decouvre: { txt: `Avec f(x) = 4x + 6, comment représenter le prix de 0 à 6 jours sur un ${H('graphique')} pour le lire sans calcul ?`, img: '' },
      methode: ['Je calcule f(x) pour plusieurs valeurs de x : 6 ; 10 ; 14 ; 18 ; 22 ; 26.', 'Je place chaque point (x ; f(x)) sur le quadrillage : (1 ; 10), (3 ; 18)…', 'Je vérifie que les points sont alignés, puis je trace la droite.', 'Pour lire f(3), je pars de 3 sur l’axe horizontal, je monte jusqu’à la droite, puis je lis la hauteur : 18.'],
      vois: fig2,
      solution: `<p>Les points <b>(0 ; 6)</b>, <b>(1 ; 10)</b>, <b>(2 ; 14)</b>, <b>(3 ; 18)</b>, <b>(4 ; 22)</b> et <b>(5 ; 26)</b> sont alignés : la courbe est une droite.</p><p>Un point appartient à la courbe quand ses coordonnées vérifient la formule : (4 ; 22) est sur la courbe car f(4) = 22, mais (4 ; 20) n’y est pas.</p>`,
      retiens: `<p>Le point ${FM(R`M(x\,;\,f(x))`)} est sur la courbe de f.</p><p>Pour lire une <b>image</b> : on part de x sur l’axe horizontal. Pour lire un <b>antécédent</b> : on part de la hauteur sur l’axe vertical.</p>`,
      attention: 'Une lecture graphique donne une valeur approchée si le point n’est pas sur une croisée du quadrillage : vérifie avec la formule quand elle est donnée.',
      amoi: [['f(x) = 2x + 1. Complète : f(3) = ?', '2 × 3 + 1 = 7'], ['Le point (4 ; 9) est-il sur la courbe de f(x) = 2x + 1 ?', 'f(4) = 9 : oui']] },
    { titre: 'Fonction affine : le coefficient directeur', decouvre: { txt: `Le prix de location est f(x) = 4x + 6. Sur le graphique, la droite monte régulièrement. De combien monte-t-elle quand on ajoute ${H('1 jour')} ? Où coupe-t-elle l’axe vertical ?`, img: '' },
      methode: ['Je choisis deux points de la droite : (1 ; 10) et (3 ; 18).', 'Je calcule a = (18 − 10) ÷ (3 − 1) = 8 ÷ 2 = 4 : c’est le coefficient directeur.', 'Je lis b = f(0) = 6 : c’est l’ordonnée à l’origine.', 'J’écris f(x) = 4x + 6 et je regarde le signe de a : positif, donc f est croissante.'],
      vois: fig3,
      solution: `<p>La droite monte de <b>4</b> à chaque jour ajouté (a = 4) et coupe l’axe vertical en <b>6</b> (b = 6).</p><p>Si a est négatif, la droite descend. Exemple : un stock f(x) = 60 − 5x diminue de 5 bouteilles par jour : a = −5 et f est <b>décroissante</b>.</p>`,
      retiens: `<p>Une fonction <b>affine</b> s’écrit ${FM(R`f(x)=ax+b`)}. Sa courbe est une droite.</p><p>${FM(R`a=\dfrac{f(x_2)-f(x_1)}{x_2-x_1}`)} : c’est le <b>coefficient directeur</b>. ${FM(R`b=f(0)`)} : c’est l’<b>ordonnée à l’origine</b>.</p><p>a > 0 : f croissante. a < 0 : f décroissante.</p>`,
      attention: 'Dans le calcul de a, garde le même ordre en haut et en bas : (f(x₂) − f(x₁)) ÷ (x₂ − x₁). Une erreur de signe change le sens de variation.',
      amoi: [['f(1) = 5 et f(3) = 11. Calcule a.', 'a = (11 − 5) ÷ (3 − 1) = 3'], ['f(x) = −2x + 10 : croissante ou décroissante ?', 'a = −2 < 0 : décroissante']] },
    { titre: 'La fonction carré', decouvre: { txt: `Une boutique (inventée) recouvre le sol d’une vitrine ${H('carrée')} de côté x mètres avec de la moquette. L’aire est x × x. Quelle est l’aire pour x = 3 ? Que se passe-t-il pour des nombres négatifs ?`, img: '' },
      methode: ['J’écris la fonction f(x) = x² = x × x.', 'Je calcule des images : f(1) = 1 ; f(2) = 4 ; f(3) = 9 ; f(−3) = (−3) × (−3) = 9.', 'Je place les points et je trace la courbe : une parabole symétrique.', 'Je lis le sens de variation : elle descend pour x ≤ 0, elle monte pour x ≥ 0.'],
      vois: fig4,
      solution: `<p>L’aire pour x = 3 est <b>9 m²</b>. Les nombres 3 et −3 ont la même image, 9.</p><p>Si la moquette coûte 15 € le m², une vitrine de côté 3 m coûte 15 × 3² = <b>135 €</b>. Pour g(x) = 15x², on multiplie le carré par 15.</p>`,
      retiens: `<p>${FM(R`f(x)=x^2=x\times x`)} : l’image est toujours positive ou nulle.</p><p>x et −x ont la <b>même image</b>. Sur ${FM(R`[\,0\,;\,+\infty\,[`)}, la fonction carré est <b>croissante</b>.</p>`,
      attention: 'Écris (−3)² avec des parenthèses : (−3)² = 9, alors que −3² = −9. Le carré d’un nombre négatif est positif.',
      amoi: [['Calcule 8².', '8 × 8 = 64'], ['Quels nombres ont pour carré 25 ?', '5 et −5']] }];

  c.mots = [['image', 'nombre f(x) obtenu quand on remplace x dans la fonction', 'f(3) = 18 : 18 est l’image de 3'], ['antécédent', 'nombre x dont l’image est une valeur donnée', '4 est un antécédent de 22'], ['courbe', 'ensemble des points (x ; f(x))', 'une droite pour f(x) = 4x + 6'], ['coefficient directeur', 'nombre a d’une fonction affine ax + b : la montée pour 1 de plus en x', 'f(x) = 4x + 6 : a = 4'], ['ordonnée à l’origine', 'nombre b de ax + b : la valeur de f(0)', 'f(0) = 6'], ['fonction carré', 'fonction f(x) = x²', 'f(−3) = 9']];

  /* ---------- exercices résolus ---------- */
  chk((20 - 11) / (5 - 2) === 3 && 11 - 3 * 2 === 5 && 3 * 5 + 5 === 20 && 3 * 10 + 5 === 35, 'c5 résolu 1');
  chk(4 * 4 === 16 && 15 * 16 === 240 && 6 * 6 === 36 && 15 * 36 === 540, 'c5 résolu 2');
  c.resolus = [
    { titre: 'Trouver une fonction affine', outil: '✏️ à la main', enonce: `Une fonction affine f vérifie <b>f(2) = 11</b> et <b>f(5) = 20</b>. Détermine f(x), puis calcule f(10).`,
      rows: [['a = (20 − 11) ÷ (5 − 2) = 9 ÷ 3 = <b>3</b>', 'Je calcule le coefficient directeur avec les deux valeurs.'], ['f(2) = 3 × 2 + b = 11, donc b = 11 − 6 = <b>5</b>', 'Je remplace x et f(x) pour trouver b.'], ['f(x) = <b>3x + 5</b>', 'J’écris la formule avec a et b.'], ['f(10) = 3 × 10 + 5 = <b>35</b>', 'Je remplace x par 10.']], verif: 'f(5) = 3 × 5 + 5 = 20 ✓', rep: 'f(x) = 3x + 5 et f(10) = 35.', go: ['e3'] },
    { titre: 'À toi : la fonction carré et un prix', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) recouvre une vitrine carrée de côté x mètres avec de la moquette à <b>15 € le m²</b>. Calcule le prix pour x = 4 m, puis pour x = 6 m.`, trous: [0, 1, 2, 3],
      rows: [['aire pour x = 4 : 4² = ⟦16⟧ m²', 'L’aire d’un carré est côté × côté.'], ['prix : 15 × 16 = ⟦240⟧ €', 'Prix au m² × aire.'], ['aire pour x = 6 : 6² = ⟦36⟧ m²', 'Même méthode avec x = 6.'], ['prix : 15 × 36 = ⟦540⟧ €', 'Prix au m² × aire.']], verif: 'Le côté est multiplié par 1,5 mais le prix est multiplié par 540 ÷ 240 = 2,25 ✓ (1,5² = 2,25)', rep: 'La moquette coûte 240 € pour 4 m de côté et 540 € pour 6 m.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c5e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(3 * 5 + 12 === 27 && 3 * 12 + 12 === 48 && (60 - 12) / 3 === 16 && 3 * 0 + 12 === 12, 'c5 p1');
  const PA = x => 6 * x, PBf = x => 4 * x + 12;
  chk(PA(4) === 24 && PBf(4) === 28 && PA(6) === 36 && PBf(6) === 36 && PA(10) === 60 && PBf(10) === 52 && 12 / 2 === 6 && PBf(10) < PA(10), 'c5 p2');
  chk(4 * 4 === 16 && 18 * 16 === 288 && 18 * 25 === 450 && 18 * 36 === 648 && 648 > 600 && 450 <= 600, 'c5 pd');
  const gAB = (() => { const [g] = mk({ x: [0, 8, 1], y: [0, 50, 5], sy: 5, xl: 'jours', yl: 'prix (€)', lab: 'Les prix des formules A et B selon le nombre de jours, sur un quadrillage' }, g => ''); const RED = '#C2332A';
    return g.wrap(g.base + g.line(6, 0, { w: 3 }) + g.line(4, 12, { stroke: RED, w: 3 }) + g.txt(7.3, 40, 'A', { fs: 14, dy: -6 }) + g.txt(7.3, 41.5, 'B', { fs: 14, fill: RED, dy: 12 })).replace('<svg ', '<svg style="max-width:88mm;height:auto" '); })();
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Le tarif d’une boutique de photos',
      intro: `<p>Une boutique de photos (inventée) calcule le prix de ${H('x tirages')} avec la fonction f(x) = ${H('3x + 12')} (en euros).</p>`,
      qs: [Q('a.', 'Calcule le prix de 5 tirages, c’est-à-dire f(5), en euros.', 'f(5) = 3 × 5 + 12 = 27 €', 27, { w: 22, lab: 'f(5) :' }), Q('b.', 'Calcule le prix de 12 tirages, c’est-à-dire f(12), en euros.', 'f(12) = 3 × 12 + 12 = 48 €', 48, { w: 22, lab: 'f(12) :' }), Q('c.', 'Un client a payé 60 €. Combien de tirages a-t-il commandés ? (Résous 3x + 12 = 60.)', '3x = 60 − 12 = 48 ; x = 48 ÷ 3 = 16', 16, { w: 22, lab: 'tirages :' }), Q('d.', 'Calcule f(0) : que représente ce prix ?', 'f(0) = 12 € : c’est le prix fixe, même sans tirage', 12, { w: 22, lab: 'f(0) :' })],
      err: { 2: [{ v: 48, m: '48 est le prix sans les frais. Divise-le par 3, le prix d’un tirage.' }, { v: 20, m: 'Tu as divisé 60 par 3 sans retirer les 12 € de frais.' }], 0: [{ v: 15, m: 'Tu as oublié d’ajouter les 12 €.' }] },
      hints: ['Remplace x par 5 dans 3x + 12.', 'Remplace x par 12.', 'Résous 3x + 12 = 60 : retire 12, puis divise par 3.', 'Calcule f(0) : x = 0 signifie qu’on ne commande aucun tirage.'], pouce: 'f(x) = 3x + 12 : on remplace x. Antécédent : on résout 3x + 12 = valeur.',
      det: ['f(5) = 3 × 5 + 12 = 15 + 12 = 27 €.', 'f(12) = 3 × 12 + 12 = 36 + 12 = 48 €.', '3x + 12 = 60 ; 3x = 48 ; x = 48 ÷ 3 = 16 tirages.', 'f(0) = 3 × 0 + 12 = 12 € : ce sont les frais fixes.'], corr: 'a. 27 €. b. 48 €. c. 16 tirages. d. 12 € (frais fixes).' }),
    PB({ id: 'p2', etape: 3, lc: 2, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Lis d’abord les deux prix pour 4 jours sur le graphique, puis cherche le croisement des droites.', autravail: { comp: 'val', txt: 'conseiller la formule de location la plus avantageuse selon la durée.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quelle formule pour 10 jours ?',
      intro: `<p>Un loueur de sono (inventé) propose deux formules. ${H('Formule A')} : 6 € par jour, soit A(x) = 6x. ${H('Formule B')} : 4 € par jour plus 12 € de frais, soit B(x) = 4x + 12. Le graphique donne les prix de 0 à 8 jours.</p>${gAB}`,
      qs: [Q('a.', 'Lis sur le graphique le prix de la formule A pour 4 jours, en euros.', 'On lit 24 € sur la droite de A, au-dessus de 4 jours', 24, { w: 22, lab: 'prix A :' }), Q('b.', 'Lis sur le graphique le prix de la formule B pour 4 jours, en euros.', 'On lit 28 € sur la droite de B, au-dessus de 4 jours', 28, { w: 22, lab: 'prix B :' }), Q('c.', 'Lis le nombre de jours pour lequel les deux droites se croisent.', 'Les droites se croisent au point (6 ; 36) : 6 jours', 6, { w: 22, lab: 'jours :' }), Q('d.', 'Calcule avec les formules les prix A(10) puis B(10) pour 10 jours (réponse A puis B).', 'A(10) = 6 × 10 = 60 € ; B(10) = 4 × 10 + 12 = 52 €', null, { lines: 2 }), BQ('e.', 'Un client loue la sono 10 jours. Quelle formule lui conseilles-tu ? Justifier.', 'val', 'Pour 10 jours, A coûte 60 € et B coûte 52 € : B est la moins chère, donc je conseille B (elle est plus avantageuse au-delà de 6 jours).', null, { lines: 3 })],
      err: { 2: [{ v: 36, m: '36 est le prix au croisement. On demande le nombre de jours : la valeur de x du point.' }] },
      hints: ['Pour 4 jours : pars de 4 sur l’axe horizontal, monte jusqu’à chaque droite, lis la hauteur.', 'La droite de A est celle qui part de 0.', 'Le croisement est le point commun aux deux droites : lis son abscisse.', 'Remplace x par 10 dans A(x) = 6x puis dans B(x) = 4x + 12.', 'Compare les deux prix : le plus petit est le plus avantageux.'], pouce: 'Lecture : on part de x, on monte jusqu’à la droite. Calcul : on remplace x par 10.',
      det: ['Au-dessus de 4 jours, la droite de A est à 24 €.', 'Au-dessus de 4 jours, la droite de B est à 28 €.', 'Les droites se coupent au point (6 ; 36) : pour 6 jours, les deux formules coûtent 36 €.', 'A(10) = 6 × 10 = 60 € ; B(10) = 4 × 10 + 12 = 40 + 12 = 52 €.', '52 € < 60 € : pour 10 jours, la formule B est moins chère. Elle est avantageuse dès que la durée dépasse 6 jours.'], corr: 'a. 24 €. b. 28 €. c. 6 jours. d. A : 60 € ; B : 52 €. e. La formule B.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Calcule le coût de stands carrés de plus en plus grands, puis compare avec le budget.', autravail: { comp: 'val', txt: 'choisir la taille d’un stand en respectant un budget de moquette.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel stand carré pour 600 € ?',
      intro: `<p>Une enseigne (inventée) installe un stand carré de côté x mètres, recouvert de moquette à ${H('18 € le m²')}. Le coût est donné par la fonction ${H('C(x) = 18x²')}. Le budget est de ${H('600 €')} et le côté doit être un nombre entier de mètres.</p>`,
      qs: [BQ('1', 'Calculer l’aire d’un stand de côté 4 m, en m².', 'rea', '4² = 16 m²', 16, { w: 22 }), BQ('2', 'Calculer le coût C(4) d’un stand de côté 4 m, en euros.', 'rea', 'C(4) = 18 × 4² = 18 × 16 = 288 €', 288, { w: 22 }), BQ('3', 'Calculer le coût C(5) d’un stand de côté 5 m, en euros.', 'rea', 'C(5) = 18 × 25 = 450 €', 450, { w: 22 }), BQ('4', 'Calculer le coût C(6) d’un stand de côté 6 m, en euros.', 'rea', 'C(6) = 18 × 36 = 648 €', 648, { w: 22 }), BQ('5', 'Quel est le plus grand côté entier possible avec 600 € ? Justifier avec les coûts calculés.', 'val', 'C(5) = 450 € ≤ 600 € mais C(6) = 648 € > 600 € : le plus grand côté entier possible est 5 m.', null, { lines: 3 })],
      err: { 1: [{ v: 18 * 8, m: 'Tu as calculé 18 × 4 × 2. Le carré de 4 est 4 × 4 = 16.' }, { v: 16, m: '16 est l’aire. Multiplie-la par 18 € le m².' }] },
      hints: ['L’aire d’un carré est côté × côté.', 'Coût = 18 × aire.', 'Même méthode avec x = 5.', 'Même méthode avec x = 6.', 'Compare chaque coût avec 600 € : on garde le plus grand côté dont le coût ne dépasse pas le budget.'], pouce: 'C(x) = 18 × x × x. Le coût augmente quand x augmente (x ≥ 0).',
      det: ['4² = 4 × 4 = 16 m².', 'C(4) = 18 × 16 = 288 €.', 'C(5) = 18 × 5² = 18 × 25 = 450 €.', 'C(6) = 18 × 6² = 18 × 36 = 648 €.', '450 € est inférieur à 600 € mais 648 € est supérieur : avec 600 €, le plus grand côté entier est 5 m.'], corr: '1. 16 m². 2. 288 €. 3. 450 €. 4. 648 €. 5. 5 m.' })];

  c.bilan = [['Je sais calculer une image et trouver un antécédent.', ['e1', 'p1']], ['Je sais compléter un tableau de valeurs et lire une courbe.', ['e2', 'p2']], ['Je sais trouver le coefficient directeur et l’ordonnée à l’origine d’une fonction affine.', ['e3', 'p2']], ['Je sais utiliser la fonction carré et reconnaître son sens de variation.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Image</b> de x : f(x) (on remplace x). <b>Antécédent</b> de y : x tel que f(x) = y (on résout une équation).', '<b>Courbe</b> : points (x ; f(x)). On lit une image en partant de x, un antécédent en partant de la hauteur.', '<b>Fonction affine</b> f(x) = ax + b : a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁), b = f(0). a > 0 croissante, a < 0 décroissante.', '<b>Fonction carré</b> f(x) = x² : image positive ou nulle ; x et −x ont la même image ; croissante pour x ≥ 0.', 'Un point appartient à la courbe si ses coordonnées vérifient la formule.'],
    methode: ['Pour une image, je remplace x par la valeur dans la formule.', 'Pour un antécédent, j’écris f(x) = valeur et je résous.', 'Pour a, je prends deux points et je garde le même ordre en haut et en bas.', 'Je contrôle avec la courbe ou avec un deuxième calcul.'],
    exemple: `<p>f(x) = 4x + 6 : f(3) = 18. Antécédent de 50 : 4x + 6 = 50 ; x = 11. Deux points (1 ; 10) et (3 ; 18) donnent a = 8 ÷ 2 = 4, et b = f(0) = 6.</p>`,
    pieges: ['Confondre image et antécédent.', 'Oublier d’ajouter b après avoir multiplié par a.', 'Inverser l’ordre dans le calcul de a (erreur de signe).', 'Écrire −3² = 9 alors que (−3)² = 9 et −3² = −9.'],
    flash: [['f(x) = 5x + 2 : f(4) ?', '22'], ['f(1) = 5 et f(3) = 11 : a ?', '3'], ['Calcule (−6)²', '36'], ['f(x) = −2x + 10 : sens ?', 'décroissante']]
  };
  chk(5 * 4 + 2 === 22 && (11 - 5) / (3 - 1) === 3 && (-6) * (-6) === 36, 'c5 fiche');
  c.words = require('./gl3')('c5');
  return c;
};
