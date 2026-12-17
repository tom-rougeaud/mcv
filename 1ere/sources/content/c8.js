/* Chapitre 8 · Géométrie dans l’espace — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Sonnet 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : l’« Atelier Mia » (bougies) et ses emballages. Enseignes et prix inventés ; tous les nombres sont vérifiés par chk. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, S, T, Ar, st, SN, MCVP } = K;
const { MCVG } = require('../shared/gens.js');
const G = require('../shared/t8.js');                                         // outils de dessin des solides (perspective cavalière)
const rnd = MCVG.rnd;
const RED = MCVP.RED, INK = MCVP.INK, BLUE = MCVP.BLUE;
const PI = Math.PI;
/* texte coloré (cotes, légendes) */
const Tf = (x, y, s, fill, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 14}" text-anchor="${o.a || 'middle'}" font-weight="700" fill="${fill}">${s}</text>`;

module.exports = function (chk) {
  const c = { id: 'c8', n: 8, col: 'geometrie', icone: '📦', dom: 'Géométrie · géométrie dans l’espace', titre: 'Géométrie dans l’espace', sous: 'Solides, sections et volumes' };
  c.parties = [{ t: 'Représenter un solide', n: [1, 2] }, { t: 'Calculer un volume', n: [3, 4] }];
  c.travail = { question: `L’Atelier Mia lance des bougies en forme de ${H('cylindre')}, de ${H('cône')} et de ${H('boule')}. Combien de cire faut-il pour chacune ? Dans quelle boîte les ranger pour perdre le moins de place ? Pour répondre, il faut savoir dessiner un solide, imaginer ce qu’on voit quand on le coupe et calculer son volume.` };
  c.objectifs = ['Je saurai lire et compléter un solide en perspective cavalière.', 'Je saurai reconnaître la section d’un solide par un plan.', 'Je saurai calculer le volume d’un prisme, d’un cylindre, d’une pyramide et d’un cône.', 'Je saurai calculer le volume d’une boule.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème ; le métier finit le chapitre avec le dernier problème */
  c.mtEnd = true;
  c.depart = 'c8';

  /* ---------- méthodes visuelles ---------- */
  // 1. perspective cavalière d’un carton 30 × 20 × 15 cm (fuyantes à 45°, coefficient 0,5)
  const s1 = 6.4, ox = 150, oy = 240, p = G.cav(ox, oy, s1), Wd = 30, Hd = 20, Dd = 15, v = (x, y, z) => p(x * Wd, y * Hd, z * Dd);
  const A = v(0, 0, 0), B = v(1, 0, 0), C = v(1, 1, 0), D = v(0, 1, 0), E = v(0, 0, 1), F = v(1, 0, 1), Gg = v(1, 1, 1), Hh = v(0, 1, 1);
  chk(Math.abs((F[0] - B[0]) - 15 * s1 * .5 * Math.SQRT1_2) < 1e-9 && Math.abs((B[1] - F[1]) - (F[0] - B[0])) < 1e-9 && 15 * .5 === 7.5, 'c8 perspective : fuyante à 45°, coefficient 0,5');
  const arc = `<path d="M${(B[0] + 34).toFixed(1)} ${B[1]} A34 34 0 0 0 ${(B[0] + 34 * Math.SQRT1_2).toFixed(1)} ${(B[1] - 34 * Math.SQRT1_2).toFixed(1)}" fill="none" stroke="${RED}" stroke-width="2"/>`;
  const persp = S(600, 290, st(1, SN(1, 24, 160) + G.poly([A, B, C, D], { fill: '#F3E1C7', op: .7 }) + [[A, B], [B, C], [C, D], [D, A]].map(([a, b]) => G.L(a, b)).join('') + G.cote([A[0], A[1] + 14], [B[0], B[1] + 14], '30 cm', { dy: 18 }) + G.cote([A[0] - 14, A[1]], [D[0] - 14, D[1]], '20 cm', { dx: -30 }) + T(300, 24, 'face avant : en vraie grandeur', { fs: 14, c: 'ts' }))
    + st(2, SN(2, 24, 200) + [[B, F], [C, Gg], [D, Hh]].map(([a, b]) => G.L(a, b, { stroke: RED, w: 2.6 })).join('') + arc + Tf(B[0] + 44, B[1] - 8, '45°', RED, { a: 'start' }) + Tf(Gg[0] + 14, Gg[1] + 30, 'fuyante : 15 cm,', RED, { a: 'start', fs: 13 }) + Tf(Gg[0] + 14, Gg[1] + 48, 'dessinée 7,5 cm', RED, { a: 'start', fs: 13 }))
    + st(3, SN(3, 24, 240) + [[F, Gg], [Gg, Hh]].map(([a, b]) => G.L(a, b)).join('') + [[A, E], [E, F], [E, Hh]].map(([a, b]) => G.L(a, b, { dash: 1, w: 1.8 })).join('') + Tf(Gg[0] + 14, Gg[1] + 84, 'arêtes cachées :', BLUE, { a: 'start', fs: 13 }) + Tf(Gg[0] + 14, Gg[1] + 102, 'en pointillés', BLUE, { a: 'start', fs: 13 })),
  'Un carton dessiné en perspective cavalière : face avant en vraie grandeur, fuyantes à 45 degrés réduites de moitié, arêtes cachées en pointillés');

  // 2. sections planes : quatre solides
  const SEC = G.SECTIONS, pick4 = ['pave', 'cylH', 'cone', 'pyr'].map(k => SEC.find(x => x.k === k));
  const secs = S(600, 300, pick4.map((sx, i) => st(i + 1, SN(i + 1, (i % 2) * 300 + 22, Math.floor(i / 2) * 150 + 22) + `<g transform="translate(${(i % 2) * 300 + 10} ${Math.floor(i / 2) * 150 - 34}) scale(.75)">${sx.draw(200, 200)}</g>` + T((i % 2) * 300 + 160, Math.floor(i / 2) * 150 + 140, `${['pavé', 'cylindre', 'cône', 'pyramide'][i]} → ${sx.rep}`, { fs: 14, c: 'kt' }))).join(''),
  'Sections par un plan parallèle à une face ou à la base : rectangle, disque, disque plus petit, carré plus petit');
  chk(4 * .5 === 2 && 12 * .5 === 6, 'c8 notion 2 : cône coupé à mi-hauteur');

  // 3. cylindre et cône de même base et même hauteur : r = 4 cm, h = 9 cm
  const Vcy = 144 * PI, Vco = 48 * PI;
  chk(rnd(Vcy, 2) === 452.39 && rnd(Vco, 2) === 150.8 && rnd(16 * PI, 2) === 50.27 && 36 * 9 / 3 === 108 && rnd(Vco / 1000, 2) === .15, 'c8 notion 3 : volumes cylindre et cône');
  const s2 = 18, by = 230;
  const vol = S(600, 290, st(1, SN(1, 24, 120) + G.cyl(160, by, s2, 4, 9, { fill: '#E0EBFD' }) + G.L([160, by], [160 + 72, by], { stroke: RED, w: 1.6 }) + T(240, by + 5, 'r = 4 cm', { fs: 13, a: 'start', c: 'kt' }) + T(160, 30, 'cylindre : V = aire de base × h', { fs: 14 }) + T(160, 282, '≈ 452,39 cm³', { fs: 15, c: 'kt' }))
    + st(2, SN(2, 24, 170) + G.cone(440, by, s2, 4, 9, { fill: '#FDE3E0' }) + T(440, 30, 'cône : V = aire de base × h ÷ 3', { fs: 14 }) + T(440, 282, '≈ 150,80 cm³', { fs: 15, c: 'kt' }) + G.L([440, by], [440, by - 162], { stroke: RED, w: 1.4, dash: 1 }) + T(520, by - 81, 'h = 9 cm', { fs: 13, a: 'start', c: 'kt' }))
    + st(3, SN(3, 24, 220) + Ar(255, 150, 340, 150, { w: 3 }) + T(298, 138, '÷ 3', { fs: 16, c: 'kt' })),
  'Un cylindre et un cône de même base et de même hauteur : le cône a un volume trois fois plus petit');

  // 4. la boule dans sa boîte : vue de face, r = 3 cm, cube de 6 cm
  const Vb = 36 * PI;
  chk(rnd(Vb, 2) === 113.1 && 6 * 6 * 6 === 216 && Math.round(Vb / 216 * 100) === 52 && rnd(256 * PI / 3, 2) === 268.08, 'c8 notion 4 : boule');
  const k3 = 30, bx = 120, byy = 40;
  const boule = S(600, 260, st(1, SN(1, 24, 70) + `<rect x="${bx}" y="${byy}" width="${6 * k3}" height="${6 * k3}" rx="3" fill="#F3E1C7" stroke="${INK}" stroke-width="2.4"/>` + T(bx + 3 * k3, byy + 6 * k3 + 24, 'boîte cubique : 6 cm de côté (vue de face)', { fs: 13, c: 'ts' }))
    + st(2, SN(2, 24, 130) + `<circle cx="${bx + 3 * k3}" cy="${byy + 3 * k3}" r="${3 * k3}" fill="#D6F2F2" stroke="${INK}" stroke-width="2.4"/>` + G.L([bx + 3 * k3, byy + 3 * k3], [bx + 6 * k3, byy + 3 * k3], { stroke: RED, w: 2 }) + T(bx + 4.5 * k3, byy + 3 * k3 - 8, 'r = 3 cm', { fs: 13, c: 'kt' }) + `<circle cx="${bx + 3 * k3}" cy="${byy + 3 * k3}" r="3" fill="${INK}"/>`)
    + st(3, SN(3, 24, 190) + T(450, 90, 'boule : 4/3 × π × 3³', { fs: 14 }) + T(450, 114, '≈ 113,10 cm³', { fs: 16, c: 'kt' }) + T(450, 150, 'cube : 6³ = 216 cm³', { fs: 14 }) + T(450, 186, 'la boule remplit', { fs: 14 }) + T(450, 208, 'environ 52 % de la boîte', { fs: 15, c: 'kt' })),
  'Une boule de rayon 3 centimètres dans une boîte cubique de 6 centimètres');

  c.notions = [
    { titre: 'Représenter un solide en perspective', decouvre: { txt: `Pour une fiche produit, il faut dessiner un carton de ${H('30 × 20 × 15 cm')} sur une feuille plate. Comment montrer qu’il a une profondeur ?`, img: '' },
      methode: ['Je dessine la face avant en vraie grandeur (ou à l’échelle) : un rectangle de 30 sur 20.', 'Je trace les fuyantes, les arêtes qui partent vers l’arrière : parallèles, inclinées à 45°.', 'Je réduis leur longueur avec le coefficient 0,5 : la profondeur de 15 cm est dessinée 7,5 cm.', 'Je trace la face arrière ; les arêtes cachées sont en pointillés.'],
      vois: persp,
      solution: `<p>Le carton est dessiné en <b>perspective cavalière</b> : on voit sa profondeur grâce aux fuyantes.</p><p>Un pavé a <b>12 arêtes</b> ; sur le dessin, <b>3</b> sont cachées et tracées en pointillés.</p>`,
      retiens: `<p>Face avant : <b>vraie grandeur</b>. Fuyantes : <b>parallèles</b>, à <b>45°</b>, longueur × <b>0,5</b>.</p><p>Arêtes cachées : <b>pointillés</b>. Les solides usuels : cube, pavé droit, prisme droit, cylindre, pyramide, cône, boule.</p>`,
      attention: 'Ne mesure pas une fuyante sur le dessin pour connaître une longueur : elle est réduite. On calcule toujours avec les vraies dimensions.',
      amoi: [['Une profondeur réelle de 24 cm est dessinée avec le coefficient 0,5. Longueur dessinée ?', '24 × 0,5 = 12 cm'], ['Combien de faces a un pavé droit ?', '6 faces (et 12 arêtes, 8 sommets)']] },
    { titre: 'Les sections planes', decouvre: { txt: `Mia coupe ses bougies avant de les emballer. Quelle forme voit-on sur la face coupée d’un ${H('pavé')}, d’un ${H('cylindre')} ou d’un ${H('cône')} ?`, img: '' },
      methode: ['Je repère le solide et la position du plan de coupe : parallèle à une face, à la base, ou contenant l’axe.', 'Pavé coupé parallèlement à une face : un rectangle identique à cette face.', 'Cylindre coupé parallèlement à la base : un disque de même rayon ; coupé par un plan qui contient l’axe : un rectangle.', 'Cône ou pyramide coupés parallèlement à la base : une réduction de la base, plus petite.'],
      vois: secs,
      solution: `<p>Le pavé donne un <b>rectangle</b>, le cylindre un <b>disque</b> de même rayon, le cône un <b>disque plus petit</b>.</p><p>Un cône de rayon 4 cm coupé à mi-hauteur donne un disque de rayon 4 × 0,5 = <b>2 cm</b>. Une boule coupée par un plan donne toujours un disque.</p>`,
      retiens: `<p>Plan parallèle à la base d’un cône ou d’une pyramide : section = <b>réduction</b> de la base, de coefficient ${FM(R`k=\dfrac{\text{distance au sommet}}{\text{hauteur}}`)}.</p>`,
      attention: 'La section d’un cylindre parallèle à la base a le même rayon que la base ; celle d’un cône est plus petite.',
      amoi: [['Un cylindre de rayon 5 cm est coupé parallèlement à sa base. Rayon de la section ?', '5 cm : la section est identique à la base'], ['Un cône de rayon 6 cm est coupé à mi-hauteur, parallèlement à sa base. Rayon de la section ?', '6 × 0,5 = 3 cm']] },
    { titre: 'Volumes : prismes, cylindres, pyramides, cônes', decouvre: { txt: `Une bougie cylindrique et une bougie conique ont la même base (${H('rayon 4 cm')}) et la même hauteur (${H('9 cm')}). Faut-il la même quantité de cire ?`, img: '' },
      methode: ['Je calcule l’aire de la base : B = π × 4² ≈ 50,27 cm².', 'Prisme ou cylindre : V = B × h. Cylindre : 50,27 × 9 ≈ 452,39 cm³.', 'Pyramide ou cône (ils se terminent en pointe) : V = B × h ÷ 3. Cône : 452,39 ÷ 3 ≈ 150,80 cm³.', 'Je convertis si besoin : 1 L = 1 dm³ = 1 000 cm³, donc 150,80 cm³ ≈ 0,15 L.'],
      vois: vol,
      solution: `<p>Non : la bougie conique demande <b>trois fois moins</b> de cire, environ <b>150,80 cm³</b> contre 452,39 cm³.</p><p>Pyramide à base carrée de 6 cm, hauteur 9 cm : V = 36 × 9 ÷ 3 = <b>108 cm³</b>.</p>`,
      retiens: `<p>Prisme, cylindre : ${FM(R`V=B\times h`)} · Pyramide, cône : ${FM(R`V=\dfrac{B\times h}{3}`)}</p><p>Disque : ${FM(R`B=\pi r^2`)} · ${FM(R`1\ \text{L}=1\ \text{dm}^3=1\,000\ \text{cm}^3`)}</p>`,
      attention: 'Dans π × r², c’est le rayon qui est au carré, pas le diamètre. Divise d’abord le diamètre par 2.',
      amoi: [['Pavé droit de 10 cm × 5 cm × 4 cm. Volume ?', '10 × 5 × 4 = 200 cm³'], ['Pyramide de base 30 cm² et de hauteur 6 cm. Volume ?', '30 × 6 ÷ 3 = 60 cm³']] },
    { titre: 'Le volume de la boule', decouvre: { txt: `Une bougie en forme de ${H('boule')} a un rayon de ${H('3 cm')}. On la vend dans une boîte cubique de ${H('6 cm')} de côté. Quelle part de la boîte la bougie occupe-t-elle ?`, img: '' },
      methode: ['Je repère le rayon : r = 3 cm (si on donne le diamètre, je le divise par 2).', 'Je calcule le volume de la boule : V = 4/3 × π × r³ = 4/3 × π × 27 = 36π ≈ 113,10 cm³.', 'Je calcule le volume de la boîte : 6 × 6 × 6 = 216 cm³.', 'Je compare : 113,10 ÷ 216 ≈ 0,52, soit environ 52 %.'],
      vois: boule,
      solution: `<p>La bougie occupe environ <b>52 %</b> de la boîte : près de la moitié de la boîte est vide.</p><p>Pour une boule de rayon 4 cm : V = 4/3 × π × 64 ≈ <b>268,08 cm³</b>.</p>`,
      retiens: `<p>${FM(R`V_{\text{boule}}=\dfrac43\times\pi\times r^3`)}</p><p>La <b>sphère</b> est la surface ; la <b>boule</b> est le solide plein. Diamètre = 2r.</p>`,
      attention: 'Dans la formule, r est au cube (r × r × r), et on multiplie par 4/3, pas par 4.',
      amoi: [['Une boule a un diamètre de 10 cm. Son rayon ?', '10 ÷ 2 = 5 cm'], ['Volume d’une boule de rayon 3 cm, écrit avec π ?', '4/3 × π × 27 = 36π cm³']] }];
  chk(24 * .5 === 12 && 6 * .5 === 3 && 10 * 5 * 4 === 200 && 30 * 6 / 3 === 60 && 4 / 3 * 27 === 36, 'c8 à moi');

  c.mots = [['solide', 'objet de l’espace qui a un volume', 'Le cône est un solide.'], ['perspective cavalière', 'façon de dessiner un solide sur une feuille', 'Le carton est dessiné en perspective cavalière.'], ['fuyante', 'arête dessinée vers l’arrière, inclinée et réduite', 'Les fuyantes sont parallèles.'], ['arête cachée', 'arête qu’on ne voit pas, dessinée en pointillés', 'Le pavé a trois arêtes cachées.'], ['cylindre', 'solide à deux bases en disques identiques', 'La bougie A est un cylindre.'], ['cône', 'solide à base en disque qui se termine en pointe', 'Le volume du cône est le tiers de celui du cylindre.'], ['pyramide', 'solide à base polygonale qui se termine en pointe', 'La pyramide a une base carrée.'], ['boule', 'solide plein entouré par une sphère', 'La bougie boule a un rayon de 3 cm.'], ['section plane', 'face obtenue en coupant un solide par un plan', 'La section du cylindre est un disque.']];

  /* ---------- exercices résolus ---------- */
  chk(rnd(16 * PI, 2) === 50.27 && rnd(50.27 * 9 / 3, 2) === 150.81 && rnd(Vco, 2) === 150.8 && rnd(Vco * .9, 1) === 135.7, 'c8 résolu 1');
  chk(rnd(Vb, 2) === 113.1 && rnd(113.1 / 216, 2) === .52, 'c8 résolu 2');
  c.resolus = [
    { titre: 'Le volume d’une bougie conique', outil: '🧮 calculatrice', enonce: `Une bougie conique a un rayon de ${H('4 cm')} et une hauteur de ${H('9 cm')}. Calcule son volume, convertis-le en litres, puis calcule la masse de cire (la cire pèse environ ${H('0,9 g par cm³')}).`,
      rows: [['B = π × 4² ≈ <b class="nw">50,27 cm²</b>', 'Aire du disque de base.'], ['V = π × 4² × 9 ÷ 3 = 48π ≈ <b class="nw">150,80 cm³</b>', 'Cône : aire de base × hauteur ÷ 3 (calcul fait avec la touche π).'], ['150,80 cm³ ≈ <b class="nw">0,15 L</b>', '1 L = 1 000 cm³ : je divise par 1 000.'], ['m ≈ 150,80 × 0,9 ≈ <b class="nw">135,7 g</b>', 'Masse = volume × masse d’un cm³.']], verif: 'Avec π ≈ 3 : 3 × 16 × 9 ÷ 3 = 144 cm³, proche de 150,80 ✓.', rep: 'La bougie a un volume d’environ 150,80 cm³ (0,15 L) et contient environ 136 g de cire.', go: ['e3'] },
    { titre: 'À toi : la boule dans sa boîte', outil: '🧮 calculatrice', enonce: `Une bougie boule de ${H('rayon 3 cm')} est vendue dans une boîte cubique de ${H('6 cm')} de côté. Quelle part de la boîte occupe-t-elle ?`, trous: [0, 1, 2, 3],
      rows: [['V = 4/3 × π × 3³ = ⟦36⟧ π', 'Formule du volume de la boule.'], ['V ≈ ⟦113,10⟧ cm³', 'Arrondi au centième.'], ['Boîte : 6 × 6 × 6 = ⟦216⟧ cm³', 'Volume du cube.'], ['113,10 ÷ 216 ≈ ⟦0,52⟧, soit 52 %', 'Part de la boîte occupée.']], verif: 'La boule est plus petite que la boîte : 113,10 < 216 ✓.', rep: 'La bougie occupe environ 52 % de la boîte.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c8e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(40 * 30 * 20 === 24000 && 24000 / 1000 === 24 && (40 / 10) * (30 / 10) * (20 / 10) === 24 && 10 * 10 * 10 === 1000, 'c8 p1');
  chk(36 * 10 / 3 === 120 && rnd(PI * 9 * 10 / 3, 2) === 94.25 && rnd(120 - 94.25, 2) === 25.75 && rnd(120 * .02, 2) === 2.4 && rnd(PI * 36 * 10 / 3, 2) === 376.99 && rnd(PI * 9 * 10, 2) === 282.74, 'c8 p2');
  chk(rnd(256 * PI / 3, 2) === 268.08 && rnd(128 * PI, 2) === 402.12 && rnd(402.12 - 268.08, 2) === 134.04 && 8 * 8 * 8 === 512 && rnd(512 - 268.08, 2) === 243.92 && rnd(64 * PI, 2) === 201.06 && rnd(PI * 64 * 8, 2) === 1608.5, 'c8 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 3, comps: ['app', 'rea'], titre: 'Le carton d’expédition', intro: `<p>La boutique en ligne de l’Atelier Mia expédie ses commandes dans un carton en forme de pavé droit de ${H('40 cm × 30 cm × 20 cm')}. On y range des boîtes cubiques de ${H('10 cm')} de côté.</p>`,
      qs: [Q('a.', 'Calcule le volume du carton, en cm³.', '40 × 30 × 20 = 24 000 cm³', 24000, { w: 30, lab: 'volume :' }), Q('b.', 'Convertis ce volume en litres.', '24 000 ÷ 1 000 = 24 L', 24, { w: 26, lab: 'volume :' }), Q('c.', 'Combien de boîtes cubiques peut-on ranger dans le carton ?', '4 × 3 × 2 = 24 boîtes', 24, { w: 26, lab: 'nombre de boîtes :' }), Q('d.', 'Quel est le volume d’une boîte cubique, en litres ?', '10 × 10 × 10 = 1 000 cm³ = 1 L', 1, { w: 26, lab: 'volume :' })],
      err: { 0: [{ v: 90, m: 'Le volume est un produit, pas une somme.' }], 1: [{ v: 240, m: '1 L = 1 000 cm³ : divise par 1 000.' }], 2: [{ v: 2400, m: 'Compte les boîtes dans chaque direction : 40 ÷ 10, 30 ÷ 10, 20 ÷ 10.' }] },
      hints: ['V = longueur × largeur × hauteur.', '1 L = 1 000 cm³.', 'Dans la longueur, 4 boîtes ; dans la largeur, 3 ; dans la hauteur, 2.', 'Une boîte : 10 × 10 × 10 cm³.'], pouce: 'Pour le nombre de boîtes, raisonne direction par direction : 4 × 3 × 2.',
      det: ['V = 40 × 30 × 20 = 24 000 cm³.', '24 000 ÷ 1 000 = 24 L.', '40 ÷ 10 = 4 ; 30 ÷ 10 = 3 ; 20 ÷ 10 = 2 ; 4 × 3 × 2 = 24 boîtes.', '10 × 10 × 10 = 1 000 cm³ = 1 L.'], corr: 'a. 24 000 cm³. b. 24 L. c. 24 boîtes. d. 1 L.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Les deux bougies se terminent en pointe : n’oublie pas de diviser par 3.', autravail: { comp: 'ana', txt: 'comparer la quantité de matière de deux produits pour fixer un prix.' }, comps: ['ana', 'rea', 'val'], titre: 'Pyramide ou cône ?',
      intro: `<p>Mia hésite entre deux bougies de ${H('10 cm')} de haut : une pyramide à base carrée de ${H('6 cm')} de côté et un cône de ${H('6 cm')} de diamètre. La cire coûte ${H('0,02 € par cm³')}.</p>`,
      qs: [Q('a.', 'Calcule le volume de la pyramide, en cm³.', '6 × 6 × 10 ÷ 3 = 120 cm³', 120, { w: 26, lab: 'pyramide :' }), Q('b.', 'Calcule le volume du cône, en cm³, arrondi au centième.', 'π × 3² × 10 ÷ 3 ≈ 94,25 cm³', 94.25, { w: 26, lab: 'cône :' }), Q('c.', 'Calcule la différence entre les deux volumes, en cm³.', '120 − 94,25 = 25,75 cm³', 25.75, { w: 26, lab: 'différence :' }), Q('d.', 'Calcule le coût de la cire de la pyramide.', '120 × 0,02 = 2,40 €', 2.4, { w: 26, lab: 'coût :' })],
      err: { 0: [{ v: 360, m: 'La pyramide se termine en pointe : divise par 3.' }], 1: [{ v: 376.99, m: 'Le rayon est 3 cm (diamètre ÷ 2), pas 6 cm.' }, { v: 282.74, m: 'Le cône se termine en pointe : divise par 3.' }] },
      hints: ['Pyramide : aire du carré × hauteur ÷ 3.', 'Cône : rayon = 6 ÷ 2 = 3 cm.', 'Différence : le plus grand volume moins le plus petit.', 'Coût = volume × 0,02.'], pouce: 'Le diamètre du cône est 6 cm : son rayon est 3 cm.',
      det: ['B = 6 × 6 = 36 cm² ; V = 36 × 10 ÷ 3 = 120 cm³.', 'r = 6 ÷ 2 = 3 cm ; V = π × 9 × 10 ÷ 3 = 30π ≈ 94,25 cm³.', '120 − 94,25 = 25,75 cm³.', '120 × 0,02 = 2,40 €.'], corr: 'a. 120 cm³. b. ≈ 94,25 cm³. c. 25,75 cm³. d. 2,40 €.' }),
    PB({ id: 'pd', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. Compare les volumes vides des deux boîtes avant de conclure. Une question ratée ne fait pas un exercice raté : continue.', autravail: { comp: 'com', txt: 'choisir un emballage qui protège le produit et limite le carton et le calage.' }, comps: ['rea', 'ana', 'com'], titre: 'Quelle boîte pour la bougie boule ?',
      intro: `<p>Une bougie boule a un rayon de ${H('4 cm')}. Deux boîtes sont possibles : un ${H('cylindre de rayon 4 cm et de hauteur 8 cm')} ou un ${H('cube de 8 cm de côté')}. L’espace vide doit être rempli de papier de calage.</p>`,
      qs: [BQ('1', 'Calculer le volume de la bougie, en cm³, arrondi au centième.', 'rea', '4/3 × π × 4³ ≈ 268,08 cm³', 268.08, { w: 28 }), BQ('2', 'Calculer le volume de la boîte cylindrique, en cm³, arrondi au centième.', 'rea', 'π × 4² × 8 ≈ 402,12 cm³', 402.12, { w: 28 }), BQ('3', 'Calculer le volume vide dans la boîte cylindrique, en cm³.', 'rea', '402,12 − 268,08 = 134,04 cm³', 134.04, { w: 28 }), BQ('4', 'Calculer le volume vide dans la boîte cubique, en cm³.', 'ana', '8³ = 512 cm³ ; 512 − 268,08 = 243,92 cm³', 243.92, { w: 28 }), BQ('5', 'Justifier le choix de la boîte qui demande le moins de calage.', 'com', 'La boîte cylindrique : elle laisse environ 134 cm³ de vide, contre 244 cm³ pour le cube.', null, { lines: 3 })],
      err: { 0: [{ v: 201.06, m: 'N’oublie pas le facteur 4/3 de la formule.' }], 1: [{ v: 1608.5, m: 'Le rayon est 4 cm : π × 4² × 8.' }], 3: [{ v: 512, m: 'C’est le volume du cube. Enlève le volume de la bougie.' }] },
      hints: ['Boule : 4/3 × π × r³.', 'Cylindre : π × r² × h.', 'Volume vide = volume de la boîte − volume de la bougie.', 'Cube : 8 × 8 × 8.'], pouce: 'Calcule les deux volumes vides : le plus petit indique la boîte la plus ajustée.',
      det: ['V = 4/3 × π × 64 = 256π ÷ 3 ≈ 268,08 cm³.', 'V = π × 16 × 8 = 128π ≈ 402,12 cm³.', '402,12 − 268,08 = 134,04 cm³.', '8 × 8 × 8 = 512 cm³ ; 512 − 268,08 = 243,92 cm³.', '134,04 cm³ < 243,92 cm³ : la boîte cylindrique demande le moins de calage.'], corr: '1. ≈ 268,08 cm³. 2. ≈ 402,12 cm³. 3. ≈ 134,04 cm³. 4. ≈ 243,92 cm³. 5. La boîte cylindrique.' })];

  c.bilan = [['Je sais lire et compléter un solide en perspective cavalière.', ['e1']], ['Je sais reconnaître la section d’un solide par un plan.', ['e2']], ['Je sais calculer le volume d’un prisme, d’un cylindre, d’une pyramide et d’un cône.', ['e3', 'p1', 'p2']], ['Je sais calculer le volume d’une boule.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Perspective cavalière</b> : face avant en vraie grandeur ; fuyantes parallèles, à 45°, longueur × 0,5 ; arêtes cachées en pointillés.', '<b>Sections</b> : pavé → rectangle ; cylindre parallèle à la base → disque de même rayon ; cône ou pyramide parallèle à la base → réduction de la base ; boule → disque.', '<b>Prisme, cylindre</b> : V = B × h. <b>Pyramide, cône</b> : V = B × h ÷ 3. Disque : B = π × r².', '<b>Boule</b> : V = 4/3 × π × r³. 1 L = 1 dm³ = 1 000 cm³.'],
    methode: ['Je nomme le solide et je repère ses dimensions (rayon, hauteur, côté).', 'Je calcule l’aire de la base.', 'Je multiplie par la hauteur, et je divise par 3 si le solide a une pointe.', 'J’écris l’unité en cm³, puis je convertis en litres si besoin.'],
    exemple: `<p>Cône r = 4 cm, h = 9 cm : V = π × 16 × 9 ÷ 3 = 48π ≈ 150,80 cm³ ≈ 0,15 L.</p><p>Boule r = 3 cm : V = 36π ≈ 113,10 cm³.</p>`,
    pieges: ['Utiliser le diamètre au lieu du rayon.', 'Oublier de diviser par 3 pour un cône ou une pyramide.', 'Oublier le facteur 4/3 ou le cube dans la formule de la boule.', 'Mesurer une fuyante sur le dessin : elle est réduite.'],
    flash: [['Volume d’un cube de 3 cm de côté ?', '27 cm³'], ['Combien de cm³ dans 2 L ?', '2 000 cm³'], ['Pyramide : base 12 cm², hauteur 5 cm. Volume ?', '20 cm³'], ['Section d’une boule par un plan ?', 'un disque']]
  };
  chk(3 * 3 * 3 === 27 && 2 * 1000 === 2000 && 12 * 5 / 3 === 20, 'c8 fiche');
  c.words = require('./gl3')('c8');
  return c;
};
