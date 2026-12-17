/* Chapitre 7 · Probabilités — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Opus 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : le jeu-concours et l’enquête clients d’une boutique (inventée). Tous les nombres sont vérifiés par chk.
   Une réponse « probabilité » porte le drapeau pc : elle peut s’écrire en fraction, en décimal ou en pourcentage. */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const rnd = MCVG.rnd;

/* couleurs sobres (pas de néon) : rouge brique, bleu acier, ocre, gris clair */
const RED = '#B23A30', BLUE = '#2F5E9E', OCR = '#D9A441', GRY = '#E3E7EE', INK = '#1D2240', GRN = '#1F7A3A';
const Tf = (x, y, s, fill, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 15}" text-anchor="${o.a || 'middle'}" font-weight="700" fill="${fill}">${s}</text>`;
/* drapeau « probabilité » sur les questions d’un problème */
const PCQ = q => { if (q.app && q.app.v != null && q.app.v >= 0 && q.app.v <= 1) q.app.pc = 1; return q; };

module.exports = function (chk) {
  const c = { id: 'c7', n: 7, col: 'donnees', icone: '🎲', dom: 'Statistique et probabilités · probabilités', titre: 'Probabilités', sous: 'Évènements, tableaux croisés et arbres pondérés' };
  c.parties = [{ t: 'Évènements et probabilités', n: [1, 2] }, { t: 'Tableaux croisés et arbres pondérés', n: [3, 4] }];
  c.travail = { question: `Pour ses 10 ans, une boutique organise un jeu : ${H('50 tickets')} dans une urne, dont ${H('5 bons de 20 €')} et ${H('10 bons de 5 €')}. Un client a-t-il plus de chances de gagner ou de perdre ? Et si 60 % des clients viennent en semaine, quelle part achète un accessoire ? Les probabilités mettent des nombres sur le hasard.` };
  c.objectifs = ['Je saurai calculer la probabilité d’un évènement et de son contraire.', 'Je saurai utiliser « et », « ou », « non » : intersection, réunion, contraire.', 'Je saurai lire un tableau croisé et calculer une probabilité « sachant ».', 'Je saurai utiliser un arbre pondéré.'];
  /* (pas de saisMid : « Je fais le point » rejoint le bloc métier en fin de chapitre) */
  c.mtEnd = true;   /* le métier avec le dernier problème */
  c.depart = 'c7';

  /* ---------- 1. cinquante tickets ---------- */
  chk(5 / 50 === .1 && 15 / 50 === .3 && 35 / 50 === .7 && rnd(1 - .3, 2) === .7, 'c7 notion 1 : tickets');
  const cell = (k, fill) => { const r = Math.floor(k / 10), cc = k % 10, s = 40, x0 = 100; return `<rect x="${x0 + cc * s + 3}" y="${16 + r * s + 3}" width="${s - 6}" height="${s - 6}" rx="6" fill="${fill}" stroke="${INK}" stroke-width="1.4"/>`; };
  let base1 = '', red = '', ocr = ''; for (let k = 0; k < 50; k++) base1 += cell(k, GRY); for (let k = 0; k < 5; k++) red += cell(k, RED); for (let k = 5; k < 15; k++) ocr += cell(k, OCR);
  const tickets = S(600, 322, st(1, SN(1, 24, 40) + base1 + T(300, 238, '50 tickets : chacun a la même chance d’être tiré', { fs: 14, c: 'ts' }))
    + st(2, SN(2, 24, 257) + red + Tf(300, 262, 'P(bon de 20 €) = 5 ÷ 50 = 0,1', RED))
    + st(3, SN(3, 24, 281) + ocr + T(300, 286, 'P(gagner) = (5 + 10) ÷ 50 = 15 ÷ 50 = 0,3', { fs: 15, c: 'kt' }))
    + st(4, SN(4, 24, 305) + T(300, 310, 'P(perdre) = 1 − 0,3 = 0,7 (35 tickets gris sur 50)', { fs: 15 })),
  'Cinquante cases : 5 rouges (bons de 20 euros), 10 ocre (bons de 5 euros), 35 grises (perdu)');

  /* ---------- 2. réunion et intersection : 200 clients, A carte (90), B en ligne (80), A et B (30) ---------- */
  const N = 200, nA = 90, nB = 80, nAB = 30, nU = nA + nB - nAB;
  chk(nU === 140 && nU / N === .7 && rnd(nA / N + nB / N - nAB / N, 4) === .7 && (N - nU) / N === .3 && nA - nAB === 60 && nB - nAB === 50 && N - nU === 60 && nAB / N === .15, 'c7 notion 2 : réunion');
  const venn = S(600, 278, st(1, SN(1, 40, 60) + `<rect x="20" y="10" width="560" height="258" rx="10" fill="#fff" stroke="${INK}" stroke-width="2"/>` + T(70, 34, '200 clients', { fs: 13, a: 'start', c: 'ts' }) + `<circle cx="235" cy="140" r="94" fill="${RED}" fill-opacity=".12" stroke="${RED}" stroke-width="2.6"/><circle cx="365" cy="140" r="94" fill="${BLUE}" fill-opacity=".12" stroke="${BLUE}" stroke-width="2.6"/>` + Tf(205, 34, 'A : carte (90)', RED, { fs: 14 }) + Tf(400, 34, 'B : en ligne (80)', BLUE, { fs: 14 }))
    + st(2, SN(2, 300, 98) + T(300, 146, '30', { fs: 22 }) + T(300, 168, 'A ∩ B', { fs: 13, c: 'ts' }))
    + st(3, SN(3, 40, 230) + T(185, 146, '60', { fs: 20 }) + T(415, 146, '50', { fs: 20 }) + T(525, 236, '60', { fs: 18 }) + T(525, 216, 'ni A ni B', { fs: 12, c: 'ts' }))
    + st(4, T(300, 258, 'A ∪ B (A ou B) : 60 + 30 + 50 = 140 clients', { fs: 14, c: 'kt' })),
  'Deux disques qui se chevauchent : 60 seulement A, 30 A et B, 50 seulement B, 60 en dehors');

  /* ---------- 3. tableau croisé : 200 clients, en ligne 80 (68 satisfaits), magasin 120 (90 satisfaits) ---------- */
  const tc = [[68, 12, 80], [90, 30, 120], [158, 42, 200]];
  chk(68 + 12 === 80 && 90 + 30 === 120 && 68 + 90 === 158 && 12 + 30 === 42 && 80 + 120 === 200 && 68 / 200 === .34 && 68 / 80 === .85 && 90 / 120 === .75 && 158 / 200 === .79, 'c7 notion 3 : tableau croisé');
  const cx = [240, 380, 520], rowY = [68, 116, 164], head = ['satisfait', 'pas satisfait', 'total'], rows = ['en ligne', 'en magasin', 'total'];
  let tg = `<rect x="40" y="20" width="550" height="192" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  rowY.forEach((y, i) => { tg += `<line x1="40" y1="${y}" x2="590" y2="${y}" stroke="${INK}" stroke-width="${i === 2 ? 2 : 1.2}"/>`; });
  [170, 310, 450].forEach(x => { tg += `<line x1="${x}" y1="20" x2="${x}" y2="212" stroke="${INK}" stroke-width="${x === 450 ? 2 : 1.2}"/>`; });
  head.forEach((h, j) => { tg += T(cx[j], 50, h, { fs: 14 }); }); rows.forEach((r, i) => { tg += T(105, rowY[i] + 30, r, { fs: 14 }); });
  let vals = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) vals += T(cx[j], rowY[i] + 31, String(tc[i][j]), { fs: 17, w: 600 });
  const hl = (x, y, w, h, col) => `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="4" fill="${col}" opacity=".35"/>`;
  const croise = S(600, 300, st(1, SN(1, 20, 44) + tg + vals)
    + st(2, SN(2, 20, 234) + hl(170, 68, 140, 48, OCR) + hl(450, 164, 140, 48, OCR) + T(300, 240, 'parmi tous les clients : P(en ligne et satisfait) = 68 ÷ 200 = 0,34', { fs: 14, c: 'kt' }))
    + st(3, SN(3, 20, 264) + hl(170, 68, 140, 48, GRN) + hl(450, 68, 140, 48, GRN) + Tf(300, 270, 'sachant « en ligne » : 68 ÷ 80 = 0,85', GRN, { fs: 14 }))
    + st(4, SN(4, 20, 290) + T(300, 294, 'sachant « en magasin » : 90 ÷ 120 = 0,75', { fs: 14 })),
  'Tableau croisé de 200 clients : en ligne 68 satisfaits sur 80, en magasin 90 sur 120');

  /* ---------- 4. arbre pondéré : 60 % semaine (S), 40 % week-end (W) ; accessoire (A) : 30 % en semaine, 50 % le week-end ---------- */
  chk(rnd(.6 * .3, 4) === .18 && rnd(.6 * .7, 4) === .42 && rnd(.4 * .5, 4) === .2 && rnd(.18 + .2, 4) === .38 && rnd(.18 + .42 + .2 + .2, 4) === 1, 'c7 notion 4 : arbre');
  const wl = (x, y, s, o = {}) => T(x, y + 5, s, { fs: 15, c: 'kt', ...o });
  const arbre = S(600, 290, st(1, SN(1, 20, 24) + `<circle cx="32" cy="130" r="4" class="k"/><path d="M36 130L165 70M36 130L165 190" fill="none" class="ks" stroke-width="2.2"/>` + wl(80, 78, '0,6') + wl(80, 188, '0,4') + T(200, 75, 'S', { fs: 16 }) + T(200, 195, 'W', { fs: 16 }))
    + st(2, SN(2, 236, 24) + `<path d="M235 70L362 40M235 70L362 100M235 190L362 160M235 190L362 220" fill="none" class="ks" stroke-width="2.2"/>` + wl(290, 34, '0,3') + wl(290, 112, '0,7') + wl(290, 150, '0,5') + wl(290, 232, '0,5') + [[44, 'A'], [104, 'non A'], [164, 'A'], [224, 'non A']].map(([y, t]) => T(392, y + 5, t, { fs: 15 })).join(''))
    + st(3, SN(3, 560, 24) + T(436, 49, '0,6 × 0,3 = 0,18', { fs: 14, a: 'start' }) + T(436, 109, '0,6 × 0,7 = 0,42', { fs: 13, a: 'start', c: 'ts' }) + T(436, 169, '0,4 × 0,5 = 0,2', { fs: 14, a: 'start' }) + T(436, 229, '0,4 × 0,5 = 0,2', { fs: 13, a: 'start', c: 'ts' }))
    + st(4, SN(4, 20, 266) + T(310, 272, 'P(A) = 0,18 + 0,2 = 0,38 (somme des chemins qui mènent à A)', { fs: 15, c: 'kt' })),
  'Arbre : semaine 0,6 puis accessoire 0,3 ; week-end 0,4 puis accessoire 0,5 ; probabilité d’un accessoire 0,38');

  c.notions = [
    { titre: 'Probabilité d’un évènement et évènement contraire', decouvre: { txt: `L’urne contient ${H('50 tickets')} : ${H('5 bons de 20 €')}, ${H('10 bons de 5 €')}, les autres sont perdants. Un client tire un ticket au hasard. A-t-il plus de chances de gagner ou de perdre ?`, img: '' },
      methode: ['Je compte les issues possibles : 50 tickets, chacun a la même chance d’être tiré.', 'Je compte les issues favorables à l’évènement « gagner » : 5 + 10 = 15 tickets.', 'Je divise : P(gagner) = 15 ÷ 50 = 0,3.', 'Pour « perdre », l’évènement contraire, je calcule 1 − 0,3 = 0,7. Je contrôle : 35 ÷ 50 = 0,7.'],
      vois: tickets,
      solution: `<p>P(gagner) = <b>0,3</b> et P(perdre) = <b>0,7</b> : le client a plus de chances de perdre.</p><p>0,3 = 30 % = ${FM(R`\dfrac{3}{10}`)} : sur un grand nombre de tirages, environ 3 clients sur 10 gagnent.</p>`,
      retiens: `<p>${FM(R`P(A)=\dfrac{\text{nombre d’issues favorables à }A}{\text{nombre d’issues possibles}}`)}</p><p>${FM(R`0\le P(A)\le 1`)} · contraire « non A » : ${FM(R`P(\overline{A})=1-P(A)`)}</p>`,
      attention: 'Une probabilité ne dépasse jamais 1. Si tu trouves 15 ou 1,5, tu as oublié de diviser par le nombre d’issues possibles.',
      amoi: [['On lance un dé équilibré à 6 faces. Probabilité d’obtenir 5 ou 6 ?', '2 ÷ 6 = 1/3 ≈ 0,33'], ['P(A) = 0,15. Probabilité de l’évènement contraire « non A » ?', '1 − 0,15 = 0,85']] },
    { titre: 'Réunion et intersection : « et », « ou », « non »', decouvre: { txt: `Sur ${H('200 clients')}, ${H('90')} ont la carte de fidélité (A), ${H('80')} achètent en ligne (B) et ${H('30')} font les deux. Combien de clients ont la carte ou achètent en ligne ? Est-ce 90 + 80 ?`, img: '' },
      methode: ['Je place l’intersection A ∩ B (A et B) au centre : 30 clients.', 'Je complète : carte seulement 90 − 30 = 60 ; en ligne seulement 80 − 30 = 50.', 'J’additionne les trois zones pour la réunion A ∪ B (A ou B) : 60 + 30 + 50 = 140, donc P(A ∪ B) = 140 ÷ 200 = 0,7.', 'Ni A ni B est le contraire de A ∪ B : 1 − 0,7 = 0,3, soit 60 clients.'],
      vois: venn,
      solution: `<p>140 clients ont la carte ou achètent en ligne, pas 170 : 90 + 80 compte deux fois les 30 clients communs.</p><p>Avec les probabilités : P(A ∪ B) = 0,45 + 0,4 − 0,15 = <b>0,7</b>.</p>`,
      retiens: `<p>${FM(R`A\cap B`)} : « A et B » · ${FM(R`A\cup B`)} : « A ou B » (ou les deux) · ${FM(R`\overline{A}`)} : « non A »</p><p>${FM(R`P(A\cup B)=P(A)+P(B)-P(A\cap B)`)}</p><p>A et B incompatibles (aucune issue commune) : ${FM(R`P(A\cup B)=P(A)+P(B)`)}</p>`,
      attention: 'N’additionne pas P(A) + P(B) sans enlever P(A ∩ B) : la zone commune serait comptée deux fois. En mathématiques, « ou » comprend aussi « les deux ».',
      amoi: [['P(A) = 0,5 ; P(B) = 0,4 ; P(A ∩ B) = 0,2. Calcule P(A ∪ B).', '0,5 + 0,4 − 0,2 = 0,7'], ['A et B sont incompatibles, P(A) = 0,25 et P(B) = 0,1. Calcule P(A ∪ B).', '0,25 + 0,1 = 0,35']] },
    { titre: 'Tableau croisé et probabilité « sachant »', decouvre: { txt: `Une enquête classe ${H('200 clients')} selon leur mode d’achat (en ligne ou en magasin) et leur satisfaction. Les clients en ligne sont-ils plus souvent satisfaits que ceux du magasin ?`, img: '' },
      methode: ['Je contrôle les totaux de chaque ligne et de chaque colonne : 68 + 12 = 80, 80 + 120 = 200.', 'Pour un client pris parmi tous : je divise une case par le total général. P(en ligne et satisfait) = 68 ÷ 200 = 0,34.', 'Sachant que le client achète en ligne, je me limite à cette ligne : 68 ÷ 80 = 0,85.', 'Je compare avec le magasin : 90 ÷ 120 = 0,75. Les clients en ligne sont plus souvent satisfaits.'],
      vois: croise,
      solution: `<p>Sachant qu’un client achète en ligne, la probabilité qu’il soit satisfait est <b>0,85</b> ; en magasin, <b>0,75</b>.</p><p>On note ${FM(R`P_L(S)=\dfrac{68}{80}=0{,}85`)} : probabilité de S sachant L.</p>`,
      retiens: `<p>Un client parmi tous : ${FM(R`P(A\cap B)=\dfrac{\text{case}}{\text{total général}}`)}</p><p>Sachant A (« parmi les A ») : ${FM(R`P_A(B)=\dfrac{n(A\cap B)}{n(A)}`)}</p>`,
      attention: 'Le mot « sachant » (ou « parmi ») change le total par lequel on divise : on divise par l’effectif de A, pas par le total général.',
      amoi: [['Avec le tableau ci-dessus, quelle est la probabilité qu’un client soit satisfait ?', '158 ÷ 200 = 0,79'], ['Parmi 40 clients venus le samedi, 10 achètent un accessoire. Probabilité qu’un client achète un accessoire sachant qu’il vient le samedi ?', '10 ÷ 40 = 0,25']] },
    { titre: 'L’arbre pondéré', decouvre: { txt: `${H('60 %')} des clients viennent en semaine (S), les autres le week-end (W). En semaine, ${H('30 %')} achètent un accessoire (A) ; le week-end, ${H('50 %')}. Quelle est la probabilité qu’un client pris au hasard achète un accessoire ?`, img: '' },
      methode: ['Je trace le premier niveau : S (0,6) et W (1 − 0,6 = 0,4). Les branches qui partent d’un même point ont une somme égale à 1.', 'Je trace le second niveau : après S, A (0,3) et non A (0,7) ; après W, A (0,5) et non A (0,5).', 'Probabilité d’un chemin : je multiplie le long des branches. P(S ∩ A) = 0,6 × 0,3 = 0,18.', 'J’additionne les chemins qui mènent à A : P(A) = 0,18 + 0,4 × 0,5 = 0,18 + 0,2 = 0,38.'],
      vois: arbre,
      solution: `<p>La probabilité qu’un client achète un accessoire est <b>0,38</b>, soit 38 %.</p><p>Contrôle : les quatre chemins font 0,18 + 0,42 + 0,2 + 0,2 = 1.</p>`,
      retiens: `<p>Sur le second niveau, les branches portent des probabilités « sachant » : ${FM(R`P_S(A)=0{,}3`)}.</p><p>${FM(R`P(S\cap A)=P(S)\times P_S(A)`)} · ${FM(R`P(A)=P(S\cap A)+P(W\cap A)`)}</p>`,
      attention: 'On multiplie le long d’un chemin et on additionne les chemins. Additionner 0,3 + 0,5 n’a pas de sens : ces deux nombres ne concernent pas les mêmes clients.',
      amoi: [['P(S) = 0,7 et, sachant S, la probabilité de A est 0,2. Calcule P(S ∩ A).', '0,7 × 0,2 = 0,14'], ['Deux chemins mènent à A : 0,14 et 0,09. Calcule P(A).', '0,14 + 0,09 = 0,23']] }];
  chk(rnd(2 / 6, 2) === .33 && rnd(1 - .15, 2) === .85 && rnd(.5 + .4 - .2, 2) === .7 && rnd(.25 + .1, 2) === .35 && 158 / 200 === .79 && 10 / 40 === .25 && rnd(.7 * .2, 2) === .14 && rnd(.14 + .09, 2) === .23, 'c7 à moi de jouer');

  c.mots = [['expérience aléatoire', 'expérience dont on connaît les résultats possibles mais pas celui qui sortira', 'Tirer un ticket est une expérience aléatoire.'], ['issue', 'résultat possible d’une expérience', 'Il y a 50 issues : les 50 tickets.'], ['évènement', 'ensemble d’issues', '« Gagner » est un évènement.'], ['probabilité', 'nombre entre 0 et 1 qui mesure la chance d’un évènement', 'La probabilité de gagner est 0,3.'], ['évènement contraire', 'ensemble des issues qui ne sont pas dans l’évènement : « non A »', 'Perdre est l’évènement contraire de gagner.'], ['intersection', 'issues dans A et dans B : A ∩ B', 'L’intersection compte 30 clients.'], ['réunion', 'issues dans A ou dans B, ou dans les deux : A ∪ B', 'La réunion compte 140 clients.'], ['incompatibles', 'qui ne peuvent pas se produire en même temps', 'Bon de 20 € et bon de 5 € sont incompatibles.'], ['probabilité « sachant »', 'probabilité calculée parmi les issues d’un évènement A : P<sub>A</sub>(B)', 'Sachant qu’il achète en ligne, le client est satisfait avec la probabilité 0,85.'], ['arbre pondéré', 'schéma en branches qui porte des probabilités', 'Sur l’arbre, on multiplie le long d’un chemin.']];

  /* ---------- exercices résolus ---------- */
  chk(.45 === 90 / 200 && .4 === 80 / 200 && .15 === 30 / 200 && rnd(.45 + .4 - .15, 4) === .7 && 60 + 30 + 50 === 140 && rnd(1 - .7, 2) === .3, 'c7 résolu 1');
  chk(rnd(.7 * .2, 4) === .14 && rnd(.3 * .1, 4) === .03 && rnd(.14 + .03, 4) === .17 && rnd(1 - .17, 4) === .83 && rnd(.7 * .8 + .3 * .9, 4) === .83, 'c7 résolu 2');
  c.resolus = [
    { titre: 'Probabilité d’une réunion', outil: '🧮 calculatrice', enonce: `Sur ${H('200 clients')}, ${H('90')} ont la carte (A), ${H('80')} achètent en ligne (B), ${H('30')} font les deux. On choisit un client au hasard. Calcule P(A), P(B), P(A ∩ B), P(A ∪ B), puis la probabilité qu’il ne soit ni dans A ni dans B.`,
      rows: [['P(A) = 90 ÷ 200 = <b class="nw">0,45</b> ; P(B) = 80 ÷ 200 = <b class="nw">0,4</b>', 'Issues favorables ÷ issues possibles.'], ['P(A ∩ B) = 30 ÷ 200 = <b class="nw">0,15</b>', 'Les clients des deux groupes à la fois.'], ['P(A ∪ B) = 0,45 + 0,4 − 0,15 = <b class="nw">0,7</b>', 'J’enlève l’intersection, comptée deux fois.'], ['P(ni A ni B) = 1 − 0,7 = <b class="nw">0,3</b>', 'Évènement contraire de « A ou B ».']], verif: 'Avec les effectifs : 60 + 30 + 50 = 140 et 140 ÷ 200 = 0,7 ✓.', rep: 'P(A ∪ B) = 0,7 et la probabilité de n’être ni dans A ni dans B est 0,3.', go: ['e2'] },
    { titre: 'À toi : un arbre pondéré', outil: '🧮 calculatrice', enonce: `Dans un magasin, ${H('70 %')} des clients paient par carte (C), les autres en espèces (E). Parmi ceux qui paient par carte, ${H('20 %')} demandent un ticket cadeau (T) ; parmi ceux qui paient en espèces, ${H('10 %')}. Calcule la probabilité qu’un client demande un ticket cadeau.`, trous: [0, 1, 2, 3],
      rows: [['P(C ∩ T) = 0,7 × 0,2 = ⟦0,14⟧', 'Je multiplie le long du chemin C puis T.'], ['P(E ∩ T) = 0,3 × 0,1 = ⟦0,03⟧', 'P(E) = 1 − 0,7 = 0,3.'], ['P(T) = 0,14 + 0,03 = ⟦0,17⟧', 'J’additionne les chemins qui mènent à T.'], ['P(non T) = 1 − 0,17 = ⟦0,83⟧', 'Évènement contraire.']], verif: '0,7 × 0,8 + 0,3 × 0,9 = 0,56 + 0,27 = 0,83 : même résultat par les autres chemins ✓.', rep: 'La probabilité qu’un client demande un ticket cadeau est 0,17, soit 17 %.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c7e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(2 / 40 === .05 && 8 / 40 === .2 && rnd(1 - .2, 2) === .8 && rnd(400 * .2, 2) === 80, 'c7 p1');
  chk(rnd(1 - .3, 2) === .7 && rnd(.3 * .6, 4) === .18 && rnd(.7 * .25, 4) === .175 && rnd(.18 + .175, 4) === .355 && rnd(1000 * .355, 2) === 355, 'c7 p2');
  chk(40 / 250 === .16 && 30 / 250 === .12 && 30 / 150 === .2 && 10 / 100 === .1, 'c7 pd');
  /* arbre de p2 : fidélité (F) puis promotion (Pm), deux poids à trouver */
  const wq = (x, y, s) => T(x, y + 5, s, { fs: 15, c: 'kt' });
  const arbreP2 = S(480, 252, `<circle cx="32" cy="130" r="4" class="k"/><path d="M36 130L150 70M36 130L150 190M250 70L362 40M250 70L362 100M250 190L362 160M250 190L362 220" fill="none" class="ks" stroke-width="2"/>`
    + wq(75, 78, '0,3') + wq(75, 188, '?') + T(200, 75, 'F', { fs: 16 }) + T(200, 195, 'non F', { fs: 15 }) + wq(300, 34, '0,6') + wq(300, 112, '0,4') + wq(300, 150, '0,25') + wq(300, 232, '?')
    + [[44, 'Pm'], [104, 'non Pm'], [164, 'Pm'], [224, 'non Pm']].map(([y, t]) => T(400, y + 5, t, { fs: 15 })).join(''),
  'Arbre : carte 0,3 puis promotion 0,6 ; sans carte, promotion 0,25');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Les cartes à gratter', intro: `<p>Un magasin distribue des cartes à gratter. Dans un paquet de ${H('40 cartes')} : ${H('2 bons de 30 €')}, ${H('6 bons de 10 €')}, les autres sont perdantes. Un client reçoit une carte au hasard.</p>`,
      qs: [Q('a.', 'Calcule la probabilité de recevoir un bon de 30 €.', '2 ÷ 40 = 0,05', .05, { w: 24, tol: .0006 }), Q('b.', 'Calcule la probabilité de gagner un bon (30 € ou 10 €).', '(2 + 6) ÷ 40 = 0,2', .2, { w: 24, tol: .0006 }), Q('c.', 'Calcule la probabilité de perdre.', '1 − 0,2 = 0,8', .8, { w: 24, tol: .0006 }), Q('d.', 'Sur 400 clients, combien de gagnants peut-on attendre ?', '400 × 0,2 = 80 gagnants environ', 80, { w: 24 })].map(PCQ),
      err: { 0: [{ v: 2, m: 'Une probabilité est un quotient : 2 ÷ 40.' }], 1: [{ v: .15, m: 'Tu as pris seulement les bons de 10 €. Gagner, c’est 30 € ou 10 €.' }], 2: [{ v: .2, m: 'C’est la probabilité de gagner. Perdre est le contraire : 1 − 0,2.' }] },
      hints: ['Compte les cartes favorables, divise par 40.', 'Les évènements « 30 € » et « 10 € » sont incompatibles : additionne.', 'Perdre est le contraire de gagner.', 'Le nombre attendu est 400 × P(gagner).'], pouce: 'Perdre est l’évènement contraire de gagner : 1 − P(gagner).',
      det: ['2 ÷ 40 = 0,05.', '2 + 6 = 8 cartes gagnantes ; 8 ÷ 40 = 0,2.', '1 − 0,2 = 0,8 (contrôle : 32 ÷ 40 = 0,8).', '400 × 0,2 = 80 gagnants environ.'], corr: 'a. 0,05. b. 0,2. c. 0,8. d. Environ 80 gagnants.' }),
    PB({ id: 'p2', etape: 3, lc: 4, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Complète d’abord les deux « ? » de l’arbre : les branches qui partent d’un même point font 1.', autravail: { comp: 'ana', txt: 'estimer la part de clients concernés par une promotion pour prévoir le stock.' }, comps: ['app', 'rea', 'ana'], titre: 'La carte et les promotions',
      intro: `<p>Dans la boutique Atelier Brise, ${H('30 %')} des clients ont la carte de fidélité (F). Parmi eux, ${H('60 %')} achètent un article en promotion (Pm) ; parmi les clients sans carte, ${H('25 %')}. On choisit un client au hasard.</p><div class="wfig" style="max-width:118mm;margin:0 auto">${arbreP2}</div>`,
      qs: [Q('a.', 'Calcule la probabilité que le client n’ait pas la carte.', '1 − 0,3 = 0,7', .7, { w: 24, tol: .0006 }), Q('b.', 'Calcule la probabilité que le client ait la carte et achète en promotion.', '0,3 × 0,6 = 0,18', .18, { w: 24, tol: .0006 }), Q('c.', 'Calcule la probabilité que le client n’ait pas la carte et achète en promotion.', '0,7 × 0,25 = 0,175', .175, { w: 24, tol: .0006 }), Q('d.', 'Calcule la probabilité que le client achète en promotion.', '0,18 + 0,175 = 0,355', .355, { w: 24, tol: .0006 })].map(PCQ),
      err: { 1: [{ v: .9, m: 'Le long d’un chemin, on multiplie : 0,3 × 0,6.' }], 2: [{ v: .075, m: 'Sans carte, la probabilité est 0,7, pas 0,3.' }], 3: [{ v: .85, m: 'On additionne les probabilités des chemins (0,18 et 0,175), pas celles des branches.' }] },
      hints: ['Les deux branches du premier niveau font 1.', 'Chemin F puis Pm : multiplie 0,3 par 0,6.', 'Chemin « non F » puis Pm : multiplie la réponse a par 0,25.', 'P(Pm) est la somme des deux chemins qui mènent à Pm.'], pouce: 'Multiplie le long de chaque chemin qui mène à Pm, puis additionne les deux résultats.',
      det: ['1 − 0,3 = 0,7.', '0,3 × 0,6 = 0,18.', '0,7 × 0,25 = 0,175.', '0,18 + 0,175 = 0,355, soit 35,5 % des clients.'], corr: 'a. 0,7. b. 0,18. c. 0,175. d. 0,355.' }),
    PB({ id: 'pd', etape: 4, lc: 3, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. Attention au mot « parmi » : il change le nombre par lequel tu divises.', autravail: { comp: 'com', txt: 'conseiller un client sur un mode de livraison en s’appuyant sur des chiffres.' }, comps: ['rea', 'ana', 'com'], titre: 'Domicile ou point relais ?',
      intro: `<p>La boutique en ligne Maison Pivoine a étudié ${H('250 commandes')}.</p>${tab(['', 'en retard', 'à l’heure', 'total'], [['livraison à domicile', '30', '120', '150'], ['point relais', '10', '90', '100'], ['total', '40', '210', '250']], 'dt-c')}`,
      qs: [BQ('1', 'Calculer la probabilité qu’une commande soit en retard.', 'rea', '40 ÷ 250 = 0,16', .16, { w: 24, tol: .0006 }), BQ('2', 'Calculer la probabilité qu’une commande soit livrée à domicile et en retard.', 'rea', '30 ÷ 250 = 0,12', .12, { w: 24, tol: .0006 }), BQ('3', 'Sachant qu’une commande est livrée à domicile, calculer la probabilité qu’elle soit en retard.', 'ana', '30 ÷ 150 = 0,2', .2, { w: 24, tol: .0006 }), BQ('4', 'Sachant qu’une commande est livrée en point relais, calculer la probabilité qu’elle soit en retard.', 'ana', '10 ÷ 100 = 0,1', .1, { w: 24, tol: .0006 }), BQ('5', 'Un client veut éviter un retard. Quel mode de livraison lui conseiller ? Justifier.', 'com', 'Le point relais : 0,1 contre 0,2 à domicile, deux fois moins de retards en proportion.', null, { lines: 3 })].map(PCQ),
      err: { 2: [{ v: .12, m: '« Sachant qu’elle est livrée à domicile » : divise par 150, le total de la ligne.' }], 3: [{ v: .04, m: '« Sachant qu’elle est livrée en point relais » : divise par 100.' }] },
      hints: ['Pour une commande parmi toutes : divise par 250.', 'Domicile et en retard : une seule case, divisée par 250.', '« Sachant domicile » : divise par 150.', '« Sachant point relais » : divise par 100.', 'Compare les deux proportions de retard.'], pouce: 'Pour comparer les deux modes, divise chaque case « en retard » par le total de sa ligne.',
      det: ['40 ÷ 250 = 0,16.', '30 ÷ 250 = 0,12.', '30 ÷ 150 = 0,2.', '10 ÷ 100 = 0,1.', '0,1 < 0,2 : le point relais a deux fois moins de retards, en proportion. On lui conseille le point relais.'], corr: '1. 0,16. 2. 0,12. 3. 0,2. 4. 0,1. 5. Le point relais : deux fois moins de retards en proportion.' })];

  c.bilan = [['Je sais calculer la probabilité d’un évènement et de son contraire.', ['e1', 'p1']], ['Je sais utiliser « et », « ou », « non » : intersection, réunion, contraire.', ['e2']], ['Je sais lire un tableau croisé et calculer une probabilité « sachant ».', ['e3', 'pd']], ['Je sais utiliser un arbre pondéré.', ['e4', 'p2']]];
  c.fiche = {
    essentiel: ['<b>Probabilité</b> : P(A) = issues favorables ÷ issues possibles, toujours entre 0 et 1. <b>Contraire</b> : P(non A) = 1 − P(A).', '<b>A ∩ B</b> « A et B » ; <b>A ∪ B</b> « A ou B » (ou les deux) : P(A ∪ B) = P(A) + P(B) − P(A ∩ B). <b>Incompatibles</b> : on additionne.', '<b>Tableau croisé</b> : parmi tous, case ÷ total général ; <b>sachant A</b>, case ÷ effectif de A : P<sub>A</sub>(B).', '<b>Arbre pondéré</b> : on multiplie le long d’un chemin, on additionne les chemins ; les branches d’un même point font 1.'],
    methode: ['Je repère l’expérience aléatoire et je compte les issues possibles.', 'Je traduis la question : « et », « ou », « non », « sachant ».', 'Je choisis l’outil : diagramme, tableau croisé ou arbre.', 'Je vérifie : une probabilité est entre 0 et 1, les totaux tombent juste.'],
    exemple: `<p>50 tickets dont 15 gagnants : P(gagner) = 0,3 ; P(perdre) = 0,7.</p><p>Arbre : 0,6 × 0,3 + 0,4 × 0,5 = 0,18 + 0,2 = 0,38.</p>`,
    pieges: ['Oublier de diviser : une probabilité ne dépasse jamais 1.', 'Additionner P(A) + P(B) sans enlever P(A ∩ B).', 'Diviser par le total général au lieu du total de la ligne pour « sachant ».', 'Additionner les branches d’un arbre au lieu de multiplier le long d’un chemin.'],
    flash: [['P(A) = 0,4 : P(non A) ?', '0,6'], ['10 issues, 3 favorables : P ?', '0,3'], ['Chemin 0,5 puis 0,2 : probabilité ?', '0,1'], ['P(A) = 0,3 ; P(B) = 0,5 ; incompatibles : P(A ∪ B) ?', '0,8']]
  };
  chk(rnd(1 - .4, 2) === .6 && 3 / 10 === .3 && .5 * .2 === .1 && .3 + .5 === .8, 'c7 fiche');
  c.words = require('./gl3')('c7');
  return c;
};
