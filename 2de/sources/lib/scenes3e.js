/* Maths et MCV 2de — scènes d’ouverture (une par chapitre) : objets de pop culture au trait, jamais de personnage ni de logo.
   viewBox 600 × 230. Et les 5 compétences du CAP, illustrées par un geste. */
'use strict';
const { Sketch, esc } = require('./visu');
const SV = (w, h, body, lab) => `<svg viewBox="0 0 ${w} ${h}" class="pic scene" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(lab)}">${body}</svg>`;
const tint = (x, y, w, h, op = .9, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="k2" opacity="${op}"/>`;
const acc = (x, y, w, h, op = .85, rx = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="k" opacity="${op}"/>`;
const SC = {};

const CNC = [13.83, 14.30, 12.72, 11.83, 11.23, 11.37, 14.29, 9.94, 9.46, 12.84, 14.12, 20.73];
/* 1 · prix, marges et TVA : une étiquette de soldes, un ticket de caisse, une calculatrice */
SC.c1 = () => { const K = Sketch(511); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  s += tint(40, 52, 170, 130, .9, 10) + K.P(K.rect(40, 52, 170, 130)) + K.P(K.circ(62, 72, 7), { w: 2 }) + K.P(K.line(62, 72, 100, 22), { w: 1.8, op: .8 }) + K.tx(125, 92, 'SOLDES', 14) + K.tx(125, 134, '− 30 %', 36) + K.tx(125, 164, '60 € → 42 €', 16);
  s += tint(250, 20, 150, 176, .55, 4) + K.P(K.poly([[250, 20], [400, 20], [400, 196], [388, 188], [376, 196], [364, 188], [352, 196], [340, 188], [328, 196], [316, 188], [304, 196], [292, 188], [280, 196], [268, 188], [250, 196]], true)) + K.tx(325, 46, 'TICKET DE CAISSE', 14) + K.P(K.line(262, 56, 388, 56), { w: 1.4, op: .7 }) + K.tx(262, 82, 'Prix HT', 14, { a: 'start' }) + K.tx(388, 82, '100,00 €', 14, { a: 'end' }) + K.tx(262, 108, 'TVA 20 %', 14, { a: 'start' }) + K.tx(388, 108, '20,00 €', 14, { a: 'end' }) + K.P(K.line(262, 122, 388, 122), { w: 1.4, op: .7 }) + K.tx(262, 148, 'Prix TTC', 14, { a: 'start' }) + K.tx(388, 148, '120,00 €', 14, { a: 'end' });
  s += tint(450, 40, 120, 156, .9, 12) + K.P(K.rect(450, 40, 120, 156)) + acc(462, 54, 96, 32, .85, 6) + K.tx(552, 77, '30,00', 18, { c: '#fff', a: 'end' });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) s += K.P(K.rect(463 + c * 33, 98 + r * 24, 26, 18, 1), { w: 1.6 });
  return SV(600, 230, s, 'Une étiquette de soldes à moins 30 %, un ticket de caisse avec le prix hors taxes, la TVA et le prix toutes taxes comprises, et une calculatrice'); };
/* 2 · statistique : un diagramme en bâtons avec sa moyenne, deux caisses et une boîte à moustaches */
SC.c2 = () => { const K = Sketch(512); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  const hs = [70, 104, 86, 128, 96, 60], x0 = 50;
  hs.forEach((h, i) => { const x = x0 + i * 46; s += tint(x, 208 - h, 34, h, .9, 3) + K.P(K.rect(x, 208 - h, 34, h)); });
  s += K.P(K.line(36, 208 - 92, 336, 208 - 92), { w: 2.2, c: '#C2332A' }) + K.tx(186, 30, 'ventes par jour', 15) + K.tx(318, 106, 'moyenne', 14, { c: '#C2332A', a: 'end' });
  /* boîte à moustaches */
  s += K.P(K.line(380, 190, 560, 190), { w: 2.4 }) + K.P(K.line(396, 120, 396, 150) + K.line(396, 135, 436, 135) + K.line(500, 135, 540, 135) + K.line(540, 120, 540, 150), { w: 2.4 }) + tint(436, 112, 64, 46, .9, 4) + K.P(K.rect(436, 112, 64, 46)) + K.P(K.line(468, 112, 468, 158), { w: 4.2 }) + K.tx(468, 100, 'médiane', 14) + K.tx(470, 28, 'boîte à moustaches', 14);
  [396, 436, 468, 500, 540].forEach(x => { s += K.P(K.line(x, 186, x, 194), { w: 2 }); });
  return SV(600, 230, s, 'Un diagramme en bâtons de six jours de ventes avec une ligne pour la moyenne, et une boîte à moustaches avec sa médiane'); };
/* 3 · premier degré : une balance à deux plateaux, une étiquette de tarif et une droite graduée avec un intervalle */
SC.c3 = () => { const K = Sketch(513); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  /* balance : pied, fléau, deux plateaux */
  s += K.P(K.line(160, 196, 160, 66), { w: 3 }) + K.P(K.line(120, 200, 200, 200), { w: 3.2 }) + K.P(K.line(60, 66, 260, 66), { w: 3.2 });
  s += K.P(K.line(60, 66, 40, 138) + K.line(60, 66, 90, 138) + K.line(260, 66, 232, 138) + K.line(260, 66, 282, 138), { w: 1.8, op: .8 });
  s += tint(30, 138, 70, 14, .9, 6) + K.P(K.rect(30, 138, 70, 14, 3)) + tint(222, 138, 70, 14, .9, 6) + K.P(K.rect(222, 138, 70, 14, 3));
  s += acc(38, 100, 54, 34, .85, 6) + K.tx(65, 124, '8x + 12', 14, { c: '#fff' }) + acc(232, 100, 50, 34, .85, 6) + K.tx(257, 124, '68', 18, { c: '#fff' });
  s += K.tx(160, 40, 'x = 7', 22);
  /* étiquette de tarif */
  s += tint(330, 38, 112, 92, .9, 8) + K.P(K.rect(330, 38, 112, 92)) + K.P(K.circ(346, 54, 6), { w: 2 }) + K.tx(386, 82, '5x + 10', 16) + K.tx(386, 108, '= 7x', 16);
  /* droite graduée et intervalle */
  s += K.P(K.line(330, 190, 570, 190), { w: 2.4 }) + K.P(K.line(380, 172, 380, 190) + K.line(520, 172, 520, 190), { w: 2 }) + K.P(K.line(380, 164, 520, 164), { w: 5, c: '#3B7399' });
  s += K.P(K.line(388, 150, 380, 150) + K.line(380, 150, 380, 178) + K.line(380, 178, 388, 178), { w: 3 }) + K.P(K.line(528, 150, 520, 150) + K.line(520, 150, 520, 178) + K.line(520, 178, 528, 178), { w: 3 });
  s += K.tx(380, 206, '50', 14) + K.tx(520, 206, '100', 14) + K.tx(450, 144, '[ 50 ; 100 [', 16);
  return SV(600, 230, s, 'Une balance à deux plateaux avec 8x plus 12 d’un côté et 68 de l’autre, une étiquette de tarif 5x plus 10 égale 7x, et une droite graduée avec un intervalle de 50 à 100'); };

/* 4 · réductions, factures, intérêts : deux étiquettes de démarque, une facture, une pile de pièces */
SC.c4 = () => { const K = Sketch(514); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  s += tint(36, 44, 118, 100, .9, 8) + K.P(K.rect(36, 44, 118, 100)) + K.P(K.circ(52, 60, 6), { w: 2 }) + K.tx(95, 100, '− 25 %', 26) + K.tx(95, 128, '80 € → 60 €', 14);
  s += tint(166, 74, 100, 84, .6, 8) + K.P(K.rect(166, 74, 100, 84)) + K.P(K.circ(180, 88, 5), { w: 2 }) + K.tx(216, 124, '− 10 %', 22) + K.tx(216, 148, '→ 54 €', 14);
  s += tint(296, 18, 150, 182, .55, 4) + K.P(K.poly([[296, 18], [446, 18], [446, 200], [434, 192], [422, 200], [410, 192], [398, 200], [386, 192], [374, 200], [362, 192], [350, 200], [338, 192], [326, 200], [314, 192], [296, 200]], true)) + K.tx(371, 44, 'FACTURE', 14) + K.P(K.line(308, 54, 434, 54), { w: 1.4, op: .7 }) + K.tx(308, 80, 'Total HT', 14, { a: 'start' }) + K.tx(434, 80, '97 €', 14, { a: 'end' }) + K.tx(308, 106, 'TVA 20 %', 14, { a: 'start' }) + K.tx(434, 106, '19,40 €', 14, { a: 'end' }) + K.P(K.line(308, 120, 434, 120), { w: 1.4, op: .7 }) + K.tx(308, 146, 'Total TTC', 14, { a: 'start' }) + K.tx(434, 146, '116,40 €', 14, { a: 'end' });
  [[500, 196, 0], [500, 180, 0], [500, 164, 0], [546, 196, 0], [546, 180, 0]].forEach(([x, y]) => { s += tint(x - 24, y - 12, 48, 12, .9, 6) + K.P(K.rect(x - 24, y - 12, 48, 12, 1.4), { w: 2 }); });
  s += K.tx(523, 128, '+ 3 %', 20, { c: '#C2332A' }) + K.tx(523, 150, 'par an', 14);
  return SV(600, 230, s, 'Deux étiquettes de démarque à moins 25 pour cent et moins 10 pour cent, une facture avec le total hors taxes, la TVA et le total toutes taxes comprises, et des piles de pièces avec un intérêt de 3 pour cent par an'); };

/* 5 · fonctions : un repère avec une droite, une étiquette de tarif, une parabole */
SC.c5 = () => { const K = Sketch(515); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  s += K.P(K.line(50, 190, 50, 30) + K.line(50, 190, 250, 190), { w: 2.8 }) + K.P(K.line(50, 160, 230, 52), { w: 4, c: '#3B7399' });
  s += K.P(K.circ(50, 160, 5), { w: 2 }) + K.P(K.circ(140, 106, 5), { w: 2 }) + K.P(K.circ(230, 52, 5), { w: 2 }) + K.tx(150, 40, 'f(x) = 4x + 6', 16) + K.tx(100, 138, '+ 4', 14, { c: '#C2332A' });
  s += tint(290, 38, 120, 92, .9, 8) + K.P(K.rect(290, 38, 120, 92)) + K.P(K.circ(306, 54, 6), { w: 2 }) + K.tx(350, 84, '4 € par jour', 15) + K.tx(350, 110, '+ 6 € de frais', 14);
  s += K.P(K.line(450, 60, 450, 190) + K.line(450, 190, 570, 190), { w: 2.6 }) + K.P(K.poly([[460, 190], [470, 160], [480, 126], [490, 100], [500, 82], [510, 100], [520, 126], [530, 160], [540, 190]], false), { w: 3.4, c: '#3B7399' }) + K.tx(510, 66, 'x²', 20);
  return SV(600, 230, s, 'Un repère avec une droite qui monte, une étiquette de tarif de 4 euros par jour plus 6 euros de frais, et une parabole de la fonction carré'); };

/* 6 · fluctuation et probabilités : une urne de tickets, des points qui fluctuent, une échelle de probabilité */
SC.c6 = () => { const K = Sketch(516); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  s += tint(40, 70, 130, 124, .75, 10) + K.P(K.rect(40, 70, 130, 124)) + K.P(K.line(40, 70, 56, 52) + K.line(170, 70, 154, 52) + K.line(56, 52, 154, 52), { w: 2.4 });
  [[70, 110], [105, 100], [140, 112], [78, 150], [114, 144], [148, 152], [90, 178], [128, 180]].forEach(([x, y], i) => { s += (i % 4 === 1 ? acc(x - 13, y - 9, 26, 18, .85, 3) : tint(x - 13, y - 9, 26, 18, .9, 3)) + K.P(K.rect(x - 13, y - 9, 26, 18, 1.2), { w: 1.8 }); });
  s += K.tx(105, 38, '8 sur 40', 18);
  s += K.P(K.line(220, 190, 220, 40) + K.line(220, 190, 400, 190), { w: 2.6 }) + K.P(K.line(220, 110, 400, 110), { w: 2, op: .6 });
  [[245, 76], [275, 140], [305, 96], [335, 128], [365, 92]].forEach(([x, y]) => { s += K.P(K.circ(x, y, 6), { w: 2.4 }); });
  s += K.tx(310, 60, 'les fréquences fluctuent', 15) + K.tx(410, 106, '0,4', 13);
  s += K.P(K.line(440, 150, 570, 150), { w: 3 }) + K.P(K.line(440, 138, 440, 162) + K.line(570, 138, 570, 162), { w: 2.4 }) + K.P(K.line(466, 134, 466, 166), { w: 4, c: '#C2332A' }) + K.tx(440, 186, '0', 14) + K.tx(570, 186, '1', 14) + K.tx(466, 124, '0,2', 15) + K.tx(505, 100, 'probabilité', 15);
  return SV(600, 230, s, 'Une urne de tickets dont huit sont gagnants, des points de fréquences qui varient autour de 0,4, et une échelle de probabilité de 0 à 1'); };

/* 7 · géométrie : un pavé (colis), un triangle rectangle avec sa diagonale, un carré et son agrandissement */
SC.c7 = () => { const K = Sketch(517); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  s += tint(40, 100, 120, 86, .8, 4) + K.P(K.rect(40, 100, 120, 86)) + tint(40, 70, 150, 30, .55, 4) + K.P(K.poly([[40, 100], [70, 70], [190, 70], [160, 100]], true)) + tint(160, 70, 30, 116, .45, 4) + K.P(K.poly([[160, 100], [190, 70], [190, 156], [160, 186]], true)) + K.tx(100, 150, '60 × 80', 16);
  s += K.P(K.poly([[250, 190], [400, 190], [250, 70]], true), { w: 3 }) + K.P(K.line(250, 172, 268, 172) + K.line(268, 172, 268, 190), { w: 2.2 }) + K.tx(325, 210 - 4, '80', 14) + K.tx(236, 134, '60', 14) + K.tx(340, 118, 'c = 100', 18, { c: '#C2332A' });
  s += tint(450, 130, 50, 56, .7, 2) + K.P(K.rect(450, 130, 50, 56)) + tint(515, 60, 56, 126, .45, 2) + K.P(K.rect(515, 60, 56, 126)) + K.tx(475, 118, '× 2', 16) + K.tx(543, 50, 'aire × 4', 14);
  return SV(600, 230, s, 'Un colis rectangulaire de 60 sur 80 centimètres, un triangle rectangle dont l’hypoténuse vaut 100, et deux rectangles dont l’un est un agrandissement de coefficient 2'); };


/* 8 · tableaux à double entrée : un tableau avec une case en évidence, des barres « parmi », une probabilité */
SC.c8 = () => { const K = Sketch(518); let s = K.P(K.line(30, 208, 570, 208), { w: 2.6 });
  [0, 1, 2].forEach(i => [0, 1, 2].forEach(j => { const hot = i === 0 && j === 0; s += (hot ? acc(60 + j * 56, 60 + i * 44, 56, 44, .85, 3) : tint(60 + j * 56, 60 + i * 44, 56, 44, .7, 3)) + K.P(K.rect(60 + j * 56, 60 + i * 44, 56, 44, 1.2), { w: 2 }); }));
  s += K.tx(88, 90, '30', 18, { c: '#fff' }) + K.tx(116, 44, 'carte', 14) + K.tx(172, 44, 'espèces', 14) + K.tx(228, 44, 'total', 14);
  s += tint(300, 70, 120, 24, .6, 3) + K.P(K.rect(300, 70, 120, 24), { w: 2 }) + acc(300, 70, 72, 24, .85, 3) + K.tx(360, 62, 'parmi 50 : 60 %', 14);
  s += tint(300, 126, 120, 24, .6, 3) + K.P(K.rect(300, 126, 120, 24), { w: 2 }) + acc(300, 126, 84, 24, .85, 3) + K.tx(360, 118, 'parmi 50 : 70 %', 14);
  s += K.P(K.line(460, 150, 570, 150), { w: 3 }) + K.P(K.line(460, 138, 460, 162) + K.line(570, 138, 570, 162), { w: 2.4 }) + K.P(K.line(493, 134, 493, 166), { w: 4, c: '#C2332A' }) + K.tx(460, 186, '0', 14) + K.tx(570, 186, '1', 14) + K.tx(493, 124, '0,3', 15) + K.tx(515, 100, 'probabilité', 15);
  return SV(600, 230, s, 'Un tableau de trois lignes et trois colonnes dont une case est en évidence, deux barres de 60 et 70 pour cent, et une échelle de probabilité avec 0,3'); };

/* les 5 compétences du CAP, illustrées par un geste */
const CP = {
  app: () => { const K = Sketch(601); return SV(200, 130, tint(28, 18, 112, 96, .6) + K.P(K.rect(28, 18, 112, 96)) + K.P(K.line(40, 40, 128, 40) + K.line(40, 60, 128, 60) + K.line(40, 80, 110, 80) + K.line(40, 100, 120, 100), { w: 1.4 }) + acc(104, 52, 40, 16, .5) + K.P(K.circ(128, 62, 24) + K.line(145, 79, 175, 112), { w: 3 }), 'Une loupe sur un document'); },
  ana: () => { const K = Sketch(602); return SV(200, 130, tint(14, 14, 80, 40, .9, 8) + K.tx(54, 40, 'Pourcentage ?', 11) + tint(14, 76, 80, 40, .9, 8) + K.tx(54, 102, 'Règle de 3 ?', 11) + K.P(K.line(98, 34, 122, 62) + K.line(98, 96, 122, 68), { w: 2.4 }) + acc(124, 42, 62, 44, .85, 10) + K.tx(155, 70, 'Je choisis', 12, { c: '#fff' }), 'Choisir une méthode parmi plusieurs'); },
  rea: () => { const K = Sketch(605); let s = K.P(K.rect(56, 10, 88, 112)) + tint(64, 18, 72, 24, .95) + K.tx(100, 36, '7,99 × 12', 12); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += K.P(K.rect(66 + c * 24, 52 + r * 22, 18, 16), { w: 1.4 }); s += acc(66, 52, 18, 16, .6, 2); return SV(200, 130, s, 'Une calculatrice'); },
  val: () => { const K = Sketch(604); return SV(200, 130, tint(14, 16, 172, 30, .9, 6) + K.tx(100, 37, 'Résultat : 250 °C', 13) + tint(14, 56, 172, 30, .7, 6) + K.tx(100, 77, 'Possible pour un four ?', 12) + acc(14, 94, 172, 28, .85, 6) + K.tx(100, 113, 'Oui, c’est plausible ✓', 13, { c: '#fff' }), 'Contrôler qu’un résultat est vraisemblable'); },
  com: () => { const K = Sketch(606); return SV(200, 130, tint(14, 14, 122, 54, .9, 14) + K.P(K.poly([[14, 14], [136, 14], [136, 68], [64, 68], [44, 88], [48, 68], [14, 68]], true)) + K.tx(75, 46, 'Donc l’offre B…', 12) + acc(76, 72, 110, 44, .85, 14) + K.tx(131, 99, 'coûte 12 € de moins', 11, { c: '#fff' }), 'Deux bulles : une explication et sa conclusion'); }
};
/* les scènes des chapitres 4 à 8 sont définies ci-dessus (les anciennes scènes du CAP ne sont plus utilisées) */
module.exports = { SC, CP };
