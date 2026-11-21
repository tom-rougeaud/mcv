/* Chapitre 7 · Géométrie — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019 :
   aires du triangle, du carré, du rectangle et du disque ; volumes du cube, du pavé droit et du cylindre ; théorème de Pythagore ;
   effets d’un agrandissement ou d’une réduction ; formules de la pyramide, du cône et de la boule fournies).
   Les boutiques sont inventées. Les réponses sont calculées par le code (chk). Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c7', n: 7, col: 'geometrie', icone: '📐', dom: 'Géométrie', titre: 'Géométrie', sous: 'Périmètres, aires, volumes, Pythagore, agrandissement et réduction' };
  c.parties = [{ t: 'Mesurer des figures et des solides', n: [1, 2] }, { t: 'Pythagore et changement d’échelle', n: [3, 4] }];
  c.travail = { question: `Une boutique veut poser de la moquette dans sa vitrine, envoyer un colis et fabriquer une maquette de son présentoir. Quelle ${H('formule')} faut-il pour chaque cas ? Tu sauras répondre avec les notions 1 à 4.` };
  c.objectifs = ['Je saurai calculer des périmètres et des aires (rectangle, triangle, disque).', 'Je saurai calculer des volumes (pavé droit, cylindre) et convertir en litres.', 'Je saurai utiliser le théorème de Pythagore.', 'Je saurai calculer l’effet d’un agrandissement ou d’une réduction sur les longueurs, les aires et les volumes.'];
  c.depart = 'c7';
  c.saisMid = true;
  c.mtEnd = true; /* bloc « contexte professionnel » en fin de chapitre : p1 + p2 sur une page, pd + métier sur la suivante */

  /* ---------- contrôles des nombres du cours ---------- */
  const pi2 = x => rnd(x, 2);
  chk(2 * (6 + 4) === 20 && 6 * 4 === 24 && 10 * 6 / 2 === 30 && pi2(Math.PI * 3 * 3) === 28.27 && pi2(2 * Math.PI * 3) === 18.85, 'c7 notion 1');
  chk(6 * 4 * 3 === 72 && pi2(Math.PI * 3 * 3 * 10) === 282.74 && 2 * 1 === 2, 'c7 notion 2');
  chk(12 * 12 + 9 * 9 === 225 && 15 * 15 === 225 && 5 * 5 + 12 * 12 === 169 && 13 * 13 === 169, 'c7 notion 3');
  chk(5 * 2 === 10 && 25 * 4 === 100 && 125 * 8 === 1000 && 25 * .25 === 6.25, 'c7 notion 4');

  /* ---------- méthodes visuelles (schémas en SVG, texte ≥ 12) ---------- */
  const ty = (x1 = 384) => (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
  const poly = (pts, cls = 'k2') => `<polygon points="${pts.map(p => p.join(',')).join(' ')}" class="${cls} ks" stroke-width="2.4" stroke-linejoin="round"/>`;
  const seg = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${o.stroke ? `stroke="${o.stroke}"` : 'class="ks"'} stroke-width="${o.w || 2.2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''} stroke-linecap="round"/>`;
  const RED = '#C2332A';
  // 1. rectangle (périmètre, aire), triangle, disque
  const fig1 = (() => { const t = ty(384);
    const rect = Rc(46, 26, 130, 100, { c: 'k2', rx: 0 }) + T(111, 146, '6 m', { fs: 14, c: 'kt' }) + T(36, 82, '4 m', { fs: 14, c: 'kt', a: 'end' });
    return S(600, 214, st(1, rect + `<rect x="40" y="20" width="142" height="112" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="7 5"/>` + t(1, 34, 'périmètre du rectangle', '2 × (6 + 4) = 20 m (le tour)'))
      + st(2, T(111, 84, '24 m²', { fs: 20, c: 'kt' }) + t(2, 84, 'aire du rectangle', '6 × 4 = 24 m² (la surface)'))
      + st(3, poly([[200, 126], [290, 126], [236, 66]]) + seg(236, 66, 236, 126, { stroke: RED, w: 2, d: '5 4' }) + T(245, 100, 'h = 6', { fs: 12, a: 'start', c: 'kt' }) + T(245, 144, 'base 10', { fs: 12, a: 'middle', c: 'kt' }) + t(3, 134, 'aire du triangle', '10 × 6 ÷ 2 = 30 cm²'))
      + st(4, `<circle cx="338" cy="96" r="30" class="k2 ks" stroke-width="2.4"/>` + seg(338, 96, 368, 96, { stroke: RED, w: 2.4 }) + T(353, 88, 'r = 3', { fs: 12, c: 'kt' }) + SN(4, 384, 184) + T(402, 181, 'aire du disque : π × 3 × 3', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'soit 28,27 cm² environ', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Un rectangle de 6 mètres sur 4 mètres, un triangle de base 10 et de hauteur 6, et un disque de rayon 3 : périmètre 20 mètres, aire 24 mètres carrés, 30 et 28,27 centimètres carrés'); })();
  // 2. pavé droit et cylindre
  const fig2 = (() => { const t = ty(384), dx = 34, dy = -26;
    const pave = poly([[24, 86], [144, 86], [144, 146], [24, 146]]) + poly([[24, 86], [58, 60], [178, 60], [144, 86]]) + poly([[144, 86], [178, 60], [178, 120], [144, 146]]) + T(84, 164, '6 cm', { fs: 13, c: 'kt' }) + T(190, 130, '3 cm', { fs: 13, a: 'start', c: 'kt' }) + T(118, 52, '4 cm', { fs: 13, c: 'kt' });
    const cyl = `<ellipse cx="274" cy="152" rx="40" ry="12" class="k2 ks" stroke-width="2.4"/><rect x="234" y="56" width="80" height="96" class="k2" stroke="none"/>` + seg(234, 56, 234, 152, {}) + seg(314, 56, 314, 152, {}) + `<ellipse cx="274" cy="56" rx="40" ry="12" class="k ks" stroke-width="2.4"/>` + T(274, 58, 'r = 3', { fs: 12, c: 'tw' }) + T(330, 108, 'h = 10', { fs: 12, a: 'start', c: 'kt' });
    return S(600, 214, st(1, pave + t(1, 34, 'pavé droit : 6 × 4 × 3', '= 72 cm³'))
      + st(2, cyl + t(2, 84, 'cylindre : π × 3 × 3 × 10', '≈ 282,74 cm³'))
      + st(3, t(3, 134, 'capacité : 1 dm³ = 1 L', '2 dm³ = 2 L ; 1 m³ = 1 000 L'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'pyramide, cône, boule :', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'la formule est donnée', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Un pavé droit de 6 sur 4 sur 3 centimètres, de volume 72 centimètres cubes, et un cylindre de rayon 3 et de hauteur 10 centimètres, de volume environ 282,74 centimètres cubes'); })();
  // 3. Pythagore : cadre de 12 dm sur 9 dm
  const fig3 = (() => { const t = ty(384);
    const tri = poly([[30, 160], [250, 160], [30, 20]]) + `<path d="M30 142H48V160" fill="none" class="ks" stroke-width="2"/>` + T(140, 182, '12 dm', { fs: 14, c: 'kt' }) + T(38, 96, '9 dm', { fs: 14, c: 'kt', a: 'start' }) + T(176, 62, 'c ?', { fs: 16, c: 'kt', a: 'start' });
    return S(600, 214, st(1, tri + t(1, 34, 'l’hypoténuse c est en face', 'de l’angle droit : le plus long côté'))
      + st(2, t(2, 84, 'c² = 12² + 9²', '= 144 + 81 = 225'))
      + st(3, T(190, 100, 'c = 15 dm', { fs: 16, c: 'kt', a: 'start' }) + t(3, 134, 'c = racine carrée de 225', '= 15 dm (touche √ de la calculatrice)'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'réciproque : si c² = a² + b²', { fs: 12, a: 'start', c: 'kt' }) + T(402, 198, 'alors le triangle est rectangle', { fs: 12, a: 'start', c: 'kt' })),
      'Un triangle rectangle de côtés 9 décimètres et 12 décimètres : l’hypoténuse vaut la racine carrée de 144 plus 81, soit 15 décimètres'); })();
  // 4. agrandissement de coefficient 2 : carré de côté 5 cm → 10 cm
  const fig4 = (() => { const t = ty(384);
    return S(600, 214, st(1, Rc(24, 90, 50, 50, { c: 'k2', rx: 0 }) + Rc(110, 40, 100, 100, { c: 'k2', rx: 0 }) + T(49, 156, '5 cm', { fs: 13, c: 'kt' }) + T(160, 156, '10 cm', { fs: 13, c: 'kt' }) + `<path d="M80 115H104" stroke="#C2332A" stroke-width="3" fill="none"/><path d="M98 108L106 115L98 122" stroke="#C2332A" stroke-width="3" fill="none"/>` + T(92, 106, '× 2', { fs: 13, c: 'kt' }) + t(1, 34, 'longueurs × k : 5 × 2 = 10 cm', 'k = 2 (agrandissement)'))
      + st(2, T(49, 120, '25', { fs: 14, c: 'kt' }) + T(160, 96, '100', { fs: 22, c: 'kt' }) + t(2, 84, 'aires × k² : 25 × 4 = 100 cm²', 'k² = 2 × 2 = 4'))
      + st(3, T(240, 130, 'volumes : 125 → 1 000', { fs: 12, a: 'start', c: 'kt' }) + t(3, 134, 'volumes × k³ : 125 × 8 = 1 000 cm³', 'k³ = 2 × 2 × 2 = 8 (cube d’arête 5)'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'réduction : k est plus petit que 1', { fs: 12, a: 'start', c: 'kt' }) + T(402, 198, 'k = 0,5 : les aires × 0,25', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Un carré de 5 centimètres de côté et son agrandissement de coefficient 2, de côté 10 centimètres : l’aire passe de 25 à 100 et le volume du cube de 125 à 1000'); })();

  c.notions = [
    { titre: 'Périmètres et aires', decouvre: { txt: `Une boutique (inventée) a une vitrine rectangulaire de ${H('6 m sur 4 m')}. Elle pose une guirlande ${H('tout autour')} et de la moquette ${H('sur le sol')}. Quelle longueur de guirlande ? Quelle surface de moquette ?`, img: '' },
      methode: ['Je repère la figure : un rectangle de 6 m sur 4 m.', 'Pour le tour, je calcule le périmètre : 2 × (6 + 4) = 20 m.', 'Pour la surface, je calcule l’aire : 6 × 4 = 24 m².', 'Pour un triangle : base × hauteur ÷ 2 ; pour un disque : π × r × r.'],
      vois: fig1,
      solution: `<p>Il faut <b>20 m</b> de guirlande (périmètre) et <b>24 m²</b> de moquette (aire).</p><p>Un triangle de base 10 cm et de hauteur 6 cm a une aire de 10 × 6 ÷ 2 = <b>30 cm²</b>. Un disque de rayon 3 cm a une aire de π × 3 × 3 ≈ <b>28,27 cm²</b> et un périmètre de 2 × π × 3 ≈ <b>18,85 cm</b>.</p>`,
      retiens: `<p>Rectangle : ${FM(R`P=2\times(L+l)`)} et ${FM(R`A=L\times l`)}. Triangle : ${FM(R`A=\dfrac{b\times h}{2}`)}.</p><p>Disque : ${FM(R`A=\pi\times r\times r`)} ; cercle : ${FM(R`P=2\times\pi\times r`)}.</p>`,
      attention: 'Le périmètre se mesure en mètres (une longueur), l’aire en mètres carrés (une surface). Dans un triangle, n’oublie pas de diviser par 2.',
      amoi: [['Un rectangle mesure 9 m sur 5 m. Calcule son aire.', '9 × 5 = 45 m²'], ['Un triangle a une base de 8 cm et une hauteur de 5 cm. Calcule son aire.', '8 × 5 ÷ 2 = 20 cm²']] },
    { titre: 'Volumes et capacités', decouvre: { txt: `Une boutique (inventée) range ses produits dans une boîte en forme de ${H('pavé droit')} de 6 cm sur 4 cm sur 3 cm, et vend de la crème dans un pot ${H('cylindrique')} de rayon 3 cm et de hauteur 10 cm. Quel est le volume de chacun ?`, img: '' },
      methode: ['Je repère le solide : un pavé droit, puis un cylindre.', 'Pavé droit : V = L × l × h = 6 × 4 × 3 = 72 cm³.', 'Cylindre : V = π × 3 × 3 × 10 ≈ 282,74 cm³.', 'Pour une capacité : 1 dm³ = 1 L, donc 2 dm³ = 2 L.'],
      vois: fig2,
      solution: `<p>La boîte a un volume de <b>72 cm³</b>. Le pot a un volume d’environ <b>282,74 cm³</b>.</p><p>Un aquarium de 60 cm sur 30 cm sur 40 cm a un volume de 72 000 cm³, soit 72 dm³ : sa capacité est <b>72 L</b>. Pour la pyramide, le cône et la boule, la formule est donnée dans l’énoncé.</p>`,
      retiens: `<p>Pavé droit : ${FM(R`V=L\times l\times h`)}. Cube : ${FM(R`V=c\times c\times c`)}. Cylindre : ${FM(R`V=\pi\times r\times r\times h`)}.</p><p>1 dm³ = 1 L ; 1 m³ = 1 000 L ; 1 000 cm³ = 1 L.</p>`,
      attention: 'Toutes les longueurs doivent être dans la même unité avant de calculer. Un volume se mesure en unités cubes (cm³, dm³, m³).',
      amoi: [['Un cube a une arête de 4 cm. Calcule son volume.', '4 × 4 × 4 = 64 cm³'], ['Un bidon a un volume de 12 dm³. Quelle est sa capacité ?', '12 L']] },
    { titre: 'Le théorème de Pythagore', decouvre: { txt: `Une boutique (inventée) fixe une barre ${H('en diagonale')} dans un cadre rectangulaire de ${H('12 dm sur 9 dm')}. Quelle longueur de barre faut-il ? On calcule la diagonale du rectangle.`, img: '' },
      methode: ['Je repère le triangle rectangle : deux côtés de l’angle droit (12 dm et 9 dm) et l’hypoténuse c.', 'J’écris : c² = 12² + 9² = 144 + 81 = 225.', 'Je calcule la racine carrée : c = √225 = 15 dm.', 'Pour savoir si un triangle est rectangle, je compare c² avec a² + b² (réciproque).'],
      vois: fig3,
      solution: `<p>La barre mesure <b>15 dm</b>.</p><p>Un triangle de côtés 5 cm, 12 cm et 13 cm est rectangle : 5² + 12² = 25 + 144 = 169 et 13² = <b>169</b>. Les deux nombres sont égaux, donc le triangle est rectangle (réciproque).</p>`,
      retiens: `<p>Dans un triangle rectangle d’hypoténuse c : ${FM(R`c^2=a^2+b^2`)}. L’hypoténuse est le côté le plus long, en face de l’angle droit.</p><p>Pour un côté de l’angle droit : ${FM(R`b^2=c^2-a^2`)}. Réciproque : si ${FM(R`c^2=a^2+b^2`)}, le triangle est rectangle.</p>`,
      attention: 'L’hypoténuse est toujours le plus long côté. Pour la chercher, on additionne les carrés ; pour un autre côté, on soustrait.',
      amoi: [['Un triangle rectangle a des côtés de l’angle droit de 6 cm et 8 cm. Calcule l’hypoténuse.', '36 + 64 = 100 ; c = 10 cm'], ['Calcule 7² + 24².', '49 + 576 = 625']] },
    { titre: 'Agrandissement et réduction', decouvre: { txt: `Une boutique (inventée) fait agrandir une affiche ${H('carrée')} de 5 cm de côté avec un coefficient ${H('k = 2')}. Quel est le nouveau côté ? Et la nouvelle aire ? (L’aire de départ est 25 cm².)`, img: '' },
      methode: ['Je repère le coefficient k : k = 2 est un agrandissement (k > 1), k < 1 est une réduction.', 'Les longueurs sont multipliées par k : 5 × 2 = 10 cm.', 'Les aires sont multipliées par k² : 25 × 4 = 100 cm².', 'Les volumes sont multipliés par k³ : 125 × 8 = 1 000 cm³.'],
      vois: fig4,
      solution: `<p>Le nouveau côté est <b>10 cm</b> et la nouvelle aire <b>100 cm²</b> (25 × 2² = 100).</p><p>Un cube de 5 cm d’arête a un volume de 125 cm³. Agrandi avec k = 2, son volume est 125 × 2³ = <b>1 000 cm³</b>. Pour une réduction avec k = 0,5, les aires sont multipliées par 0,5² = 0,25.</p>`,
      retiens: `<p>Agrandissement ou réduction de coefficient k : longueurs ${FM(R`\times k`)}, aires ${FM(R`\times k^2`)}, volumes ${FM(R`\times k^3`)}.</p><p>Si k > 1 on agrandit ; si k < 1 on réduit.</p>`,
      attention: 'Si les longueurs sont doublées, l’aire n’est pas doublée : elle est multipliée par 4, et le volume par 8.',
      amoi: [['Une aire de 6 cm² est agrandie avec k = 3. Calcule la nouvelle aire.', '6 × 9 = 54 cm²'], ['Une longueur de 4 cm devient 12 cm. Quel est k ?', '12 ÷ 4 = 3']] }];

  c.mots = [['périmètre', 'longueur du tour d’une figure', 'rectangle 6 m sur 4 m : 20 m'], ['aire', 'mesure de la surface d’une figure', 'rectangle 6 × 4 = 24 m²'], ['volume', 'mesure de la place occupée par un solide', 'pavé 6 × 4 × 3 = 72 cm³'], ['hypoténuse', 'côté le plus long d’un triangle rectangle, en face de l’angle droit', 'c dans c² = a² + b²'], ['théorème de Pythagore', 'dans un triangle rectangle, c² = a² + b²', '9² + 12² = 15²'], ['coefficient d’agrandissement', 'nombre k qui multiplie les longueurs', 'k = 2 : longueurs × 2, aires × 4']];

  /* ---------- exercices résolus ---------- */
  chk(60 * 30 * 40 === 72000 && 72000 / 1000 === 72, 'c7 résolu 1');
  chk(24 * 24 + 7 * 7 === 625 && 25 * 25 === 625, 'c7 résolu 2');
  c.resolus = [
    { titre: 'La capacité d’un aquarium', outil: '🧮 calculatrice', enonce: `Une animalerie (inventée) vend un aquarium en forme de pavé droit de <b>60 cm de long</b>, <b>30 cm de large</b> et <b>40 cm de haut</b>. Calcule son volume en cm³, puis sa capacité en litres.`,
      rows: [['V = 60 × 30 × 40 = <b>72 000 cm³</b>', 'Volume du pavé droit : longueur × largeur × hauteur.'], ['72 000 cm³ ÷ 1 000 = <b>72 dm³</b>', '1 dm³ = 1 000 cm³ : je passe de cm³ à dm³.'], ['1 dm³ = 1 L donc <b>72 L</b>', 'Une capacité en litres est le volume en dm³.']], verif: '72 L × 1 000 = 72 000 cm³ ✓', rep: 'L’aquarium a un volume de 72 000 cm³ et une capacité de 72 L.', go: ['e2'] },
    { titre: 'À toi : la diagonale d’un cadre', outil: '🧮 calculatrice', enonce: `Un cadre rectangulaire (d’une boutique inventée) mesure <b>24 dm</b> sur <b>7 dm</b>. Calcule la longueur de sa diagonale.`, trous: [0, 1, 2],
      rows: [['c² = 24² + 7² = 576 + 49 = ⟦625⟧', 'Théorème de Pythagore : l’hypoténuse est la diagonale.'], ['c = √625 = ⟦25⟧', 'Racine carrée de 625.'], ['la diagonale mesure ⟦25⟧ dm', 'J’écris l’unité.']], verif: '24² + 7² = 625 et 25² = 625 ✓', rep: 'La diagonale du cadre mesure 25 dm.', go: ['e3'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c7e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(2 * (8 + 5) === 26 && 8 * 5 === 40 && 40 * 12 === 480 && 26 * 3 === 78, 'c7 p1');
  chk(60 * 60 + 80 * 80 === 10000 && 100 * 100 === 10000 && 100 - 95 === 5 && 108 - 100 === 8 && 95 < 100 && 108 > 100, 'c7 p2');
  chk(10 * 1.5 === 15 && 15 * 15 === 225 && 15 * 15 * 15 === 3375 && 6 * 225 === 1350 && rnd(1350 * .01, 2) === 13.5 && 13.5 <= 15, 'c7 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'La vitrine à décorer',
      intro: `<p>Une boutique (inventée) décore une vitrine rectangulaire de ${H('8 m de long')} et ${H('5 m de large')}. Une guirlande lumineuse coûte ${H('3 € le mètre')} et la moquette ${H('12 € le m²')}.</p>`,
      qs: [Q('a.', 'Calcule le périmètre de la vitrine, en mètres.', 'P = 2 × (8 + 5) = 26 m', 26, { w: 22, lab: 'périmètre :', lines: 1 }), Q('b.', 'Calcule l’aire de la vitrine, en m².', 'A = 8 × 5 = 40 m²', 40, { w: 22, lab: 'aire :', lines: 1 }), Q('c.', 'Calcule le prix de la moquette qui recouvre toute la vitrine, en euros.', '40 × 12 = 480 €', 480, { w: 22, lab: 'moquette :', lines: 1 }), Q('d.', 'Calcule le prix de la guirlande qui fait tout le tour de la vitrine, en euros.', '26 × 3 = 78 €', 78, { w: 22, lab: 'guirlande :', lines: 1 })],
      err: { 0: [{ v: 40, m: '40 est l’aire. Le périmètre est la longueur du tour : 2 × (8 + 5).' }, { v: 13, m: 'Tu as additionné la longueur et la largeur sans doubler.' }], 1: [{ v: 26, m: '26 est le périmètre. L’aire est longueur × largeur.' }], 3: [{ v: 40 * 3, m: 'La guirlande fait le tour de la vitrine : utilise le périmètre, pas l’aire.' }] },
      hints: ['Le périmètre est la longueur du tour : 2 × (longueur + largeur).', 'Aire du rectangle = longueur × largeur.', 'Prix de la moquette = aire × 12 €.', 'Prix de la guirlande = périmètre × 3 €.'], pouce: 'Tour = périmètre. Surface = aire.',
      det: ['2 × (8 + 5) = 2 × 13 = 26 m.', '8 × 5 = 40 m².', '40 × 12 = 480 €.', '26 × 3 = 78 €.'], corr: 'a. 26 m. b. 40 m². c. 480 €. d. 78 €.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Calcule la diagonale de la base de la boîte avec Pythagore, puis compare avec la longueur des tubes.', autravail: { comp: 'val', txt: 'vérifier qu’un objet long rentre dans un colis avant l’expédition.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Le tube rentre-t-il dans la boîte ?',
      intro: `<p>Une boutique (inventée) expédie des tubes d’affiches dans une boîte dont le fond est un rectangle de ${H('60 cm sur 80 cm')}. Un tube peut se poser en diagonale sur le fond. Deux tubes sont proposés : un tube de ${H('95 cm')} et un tube de ${H('108 cm')}.</p>`,
      qs: [Q('a.', 'Calcule 60² + 80².', '60² + 80² = 3 600 + 6 400 = 10 000', 10000, { w: 22, lab: 'somme :', lines: 1 }), Q('b.', 'Calcule la longueur de la diagonale du fond, en cm.', 'La racine carrée de 10 000 est 100 : la diagonale mesure 100 cm', 100, { w: 22, lab: 'diagonale :', lines: 1 }), Q('c.', 'De combien de centimètres la diagonale est-elle plus longue que le tube de 95 cm ?', '100 − 95 = 5 cm', 5, { w: 22, lab: 'marge :', lines: 1 }), Q('d.', 'De combien de centimètres le tube de 108 cm dépasse-t-il la diagonale ?', '108 − 100 = 8 cm', 8, { w: 22, lab: 'dépassement :', lines: 1 }), BQ('e.', 'Quel(s) tube(s) peut-on poser à plat sur le fond ? Justifier avec les longueurs.', 'val', 'La diagonale mesure 100 cm. Le tube de 95 cm est plus court : il rentre. Le tube de 108 cm est plus long : il ne rentre pas.', null, { lines: 3 })],
      err: { 1: [{ v: 140, m: '140 cm est la somme 60 + 80. La diagonale se calcule avec la racine carrée de 60² + 80².' }, { v: 10000, m: '10 000 est le carré de la diagonale. Calcule la racine carrée.' }] },
      hints: ['Calcule 60 × 60 puis 80 × 80, puis additionne.', 'La diagonale est l’hypoténuse : c’est la racine carrée du résultat précédent.', 'Soustrais la longueur du tube à la diagonale.', 'Soustrais la diagonale à la longueur du tube.', 'Compare chaque longueur de tube avec la diagonale.'], pouce: 'Diagonale = racine carrée de (60² + 80²). Un tube rentre s’il est plus court que la diagonale.',
      det: ['60² + 80² = 3 600 + 6 400 = 10 000.', 'c = √10 000 = 100 cm.', '100 − 95 = 5 cm.', '108 − 100 = 8 cm.', '95 cm < 100 cm : le tube de 95 cm rentre. 108 cm > 100 cm : le tube de 108 cm ne rentre pas.'], corr: 'a. 10 000. b. 100 cm. c. 5 cm. d. 8 cm. e. Seul le tube de 95 cm rentre.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Pour un coffret agrandi, calcule l’arête, l’aire d’une face, le volume, puis le coût du papier.', autravail: { comp: 'val', txt: 'estimer le coût d’un emballage pour un produit agrandi.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Le coffret maxi, dans le budget ?',
      intro: `<p>Une boutique (inventée) vend un coffret cadeau en forme de cube de ${H('10 cm d’arête')}. Elle crée une version « maxi » : c’est un agrandissement du coffret de coefficient ${H('k = 1,5')}. Le papier cadeau coûte ${H('0,01 € le cm²')} et le budget d’emballage est de ${H('15 €')} par coffret (6 faces à recouvrir).</p>`,
      qs: [BQ('1', 'Calculer l’arête du coffret maxi, en cm.', 'rea', '10 × 1,5 = 15 cm', 15, { w: 22, lines: 1 }), BQ('2', 'Calculer l’aire d’une face du coffret maxi, en cm².', 'rea', '15 × 15 = 225 cm²', 225, { w: 22, lines: 1 }), BQ('3', 'Calculer le volume du coffret maxi, en cm³.', 'rea', '15 × 15 × 15 = 3 375 cm³', 3375, { w: 22, lines: 1 }), BQ('4', 'Calculer le coût du papier pour les 6 faces du coffret maxi, en euros.', 'rea', '6 × 225 = 1 350 cm² ; 1 350 × 0,01 = 13,50 €', 13.5, { w: 22, lines: 1 }), BQ('5', 'Le budget de 15 € est-il respecté ? Justifier avec le coût calculé.', 'val', 'Le papier coûte 13,50 €, ce qui est inférieur à 15 € : le budget est respecté.', null, { lines: 3 })],
      err: { 3: [{ v: 225 * .01, m: 'Tu as calculé le papier pour une seule face. Il y a 6 faces à recouvrir.' }, { v: 1350, m: '1 350 est l’aire totale en cm². Multiplie-la par 0,01 € le cm².' }] },
      hints: ['Les longueurs sont multipliées par k = 1,5.', 'Aire d’un carré = côté × côté.', 'Volume du cube = arête × arête × arête.', 'Aire totale = 6 × aire d’une face ; puis × 0,01 €.', 'Compare le coût avec 15 €.'], pouce: 'Arête = 10 × 1,5. Papier : 6 faces × aire d’une face × 0,01 €.',
      det: ['10 × 1,5 = 15 cm.', '15 × 15 = 225 cm².', '15 × 15 × 15 = 3 375 cm³.', '6 × 225 = 1 350 cm² ; 1 350 × 0,01 = 13,50 €.', '13,50 € est inférieur à 15 € : le budget d’emballage est respecté.'], corr: '1. 15 cm. 2. 225 cm². 3. 3 375 cm³. 4. 13,50 €. 5. Oui, budget respecté.' })];

  c.bilan = [['Je sais calculer des périmètres et des aires (rectangle, triangle, disque).', ['e1', 'p1']], ['Je sais calculer des volumes (pavé droit, cylindre) et convertir en litres.', ['e2', 'p1']], ['Je sais utiliser le théorème de Pythagore.', ['e3', 'p2']], ['Je sais calculer l’effet d’un agrandissement ou d’une réduction.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Rectangle</b> : P = 2 × (L + l), A = L × l. <b>Triangle</b> : A = base × hauteur ÷ 2. <b>Disque</b> : A = π × r × r ; <b>cercle</b> : P = 2 × π × r.', '<b>Volumes</b> : pavé droit L × l × h ; cube c × c × c ; cylindre π × r × r × h. 1 dm³ = 1 L.', '<b>Pythagore</b> : dans un triangle rectangle, c² = a² + b² (c = hypoténuse). Réciproque : si c² = a² + b², le triangle est rectangle.', '<b>Agrandissement ou réduction de coefficient k</b> : longueurs × k, aires × k², volumes × k³.', 'Pyramide, cône, boule : la formule est donnée dans l’énoncé.'],
    methode: ['Je dessine la figure et je note les données.', 'Je choisis la formule, j’écris le calcul avec les nombres, puis j’écris l’unité.', 'Avec π, j’arrondis seulement à la fin, comme l’énoncé le demande.', 'Je vérifie que le résultat est plausible (taille, unité).'],
    exemple: `<p>Pavé 6 × 4 × 3 : V = 72 cm³. Diagonale d’un cadre 12 dm sur 9 dm : c² = 144 + 81 = 225, c = 15 dm. Agrandissement k = 2 : aire × 4, volume × 8.</p>`,
    pieges: ['Confondre périmètre et aire.', 'Oublier de diviser par 2 pour l’aire d’un triangle.', 'Additionner au lieu de prendre la racine carrée dans Pythagore.', 'Multiplier l’aire par k au lieu de k².'],
    flash: [['Rectangle 9 m sur 5 m : aire ?', '45 m²'], ['Triangle de côtés 6, 8 et 10 : rectangle ?', 'oui (36 + 64 = 100)'], ['Cube de 4 cm d’arête : volume ?', '64 cm³'], ['Longueurs × 3 : aires × ?', '9']]
  };
  chk(9 * 5 === 45 && 36 + 64 === 100 && 4 ** 3 === 64 && 3 * 3 === 9, 'c7 fiche');
  c.words = require('./gl3')('c7');
  return c;
};
