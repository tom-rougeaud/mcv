/* Chapitre 8 · Tableaux à double entrée — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019 :
   croisement de deux variables ; effectifs, fréquences « sur le total » et « parmi » un groupe ; probabilité à partir d’un tableau).
   Les boutiques, les sondages et les transporteurs sont inventés. Les réponses sont calculées par le code (chk).
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c8', n: 8, col: 'pop', icone: '🧮', dom: 'Statistique et probabilités', titre: 'Tableaux à double entrée', sous: 'Lire, compléter, calculer des fréquences « parmi » un groupe, probabilité' };
  c.parties = [{ t: 'Lire et compléter un tableau', n: [1, 2] }, { t: 'Fréquences et probabilités', n: [3, 4] }];
  c.travail = { question: `Une boutique note, pour ${H('100 clients')}, le moment de la journée et le mode de paiement. ${H('30 clients du matin')} paient par carte. Comment ranger ces données pour répondre à des questions ? Tu sauras répondre avec les notions 1 à 4.` };
  c.objectifs = ['Je saurai lire un effectif au croisement d’une ligne et d’une colonne.', 'Je saurai compléter un tableau à double entrée avec les totaux.', 'Je saurai calculer une fréquence sur le total ou parmi un groupe.', 'Je saurai calculer une probabilité à partir d’un tableau.'];
  c.depart = 'c8';
  c.saisMid = true; /* « Je fais le point » après le problème p2 */
  c.mtEnd = true; /* le bloc « contexte professionnel » reste en fin de chapitre : p2 et pd tiennent chacun sur une page */

  /* ---------- contrôles des nombres du cours (tableau fil rouge : matin 30 + 20, après-midi 35 + 15) ---------- */
  chk(30 + 20 === 50 && 35 + 15 === 50 && 30 + 35 === 65 && 20 + 15 === 35 && 50 + 50 === 100 && 65 + 35 === 100, 'c8 notion 1');
  chk(50 - 30 === 20 && 65 - 30 === 35 && 50 - 35 === 15 && 20 + 15 === 35, 'c8 notion 2');
  chk(100 * 30 / 100 === 30 && 100 * 30 / 50 === 60 && 100 * 35 / 50 === 70 && 70 - 60 === 10, 'c8 notion 3');
  chk(rnd(30 / 100, 2) === .3 && rnd(65 / 100, 2) === .65 && rnd(1 - .65, 2) === .35 && rnd(30 / 50, 2) === .6, 'c8 notion 4');

  /* ---------- méthodes visuelles : un tableau en SVG (texte ≥ 12) ---------- */
  const RED = '#C2332A';
  const ty = (x1 = 384) => (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
  // tableau 2 lignes × 2 colonnes avec totaux : x0 = 14, colonne des libellés 92, cellules 58 × 36
  const X0 = 14, Y0 = 20, LW = 92, CW = 58, RH = 36;
  const cx = j => X0 + LW + j * CW, ry = i => Y0 + i * RH;
  const rt = (x, y, s, fs = 17) => `<text x="${x}" y="${y}" font-size="${fs}" font-weight="800" font-style="italic" text-anchor="middle" fill="${RED}">${s}</text>`;
  const grille = (vals, o = {}) => {
    const { hot = [], red = [] } = o, cols = ['carte', 'espèces', 'total'], rows = ['', 'Matin', 'Après-midi', 'Total'];
    let s = cols.map((h, j) => T(cx(j) + CW / 2, ry(0) + 24, h, { fs: 14, w: 800, c: 'kt' })).join('');
    for (let i = 1; i <= 3; i++) {
      s += T(cx(0) - 8, ry(i) + 24, rows[i], { fs: 14, a: 'end', w: 800, c: 'kt' });
      for (let j = 0; j < 3; j++) {
        const h = hot.some(([a, b]) => a === i - 1 && b === j), r = red.some(([a, b]) => a === i - 1 && b === j), tot = i === 3 || j === 2;
        s += Rc(cx(j), ry(i), CW, RH, { c: h ? 'k' : 'k2', rx: 0 }) + (r ? rt(cx(j) + CW / 2, ry(i) + 24, vals[i - 1][j]) : T(cx(j) + CW / 2, ry(i) + 24, String(vals[i - 1][j]), { fs: 17, c: h ? 'tw' : 'tx', w: tot ? 800 : 500 }));
      }
    }
    return s;
  };
  const cadre = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${RED}" stroke-width="3" stroke-dasharray="7 5" rx="2"/>`;
  const V = [[30, 20, 50], [35, 15, 50], [65, 35, 100]];
  // 1. lire : ligne « Matin », colonne « carte », croisement, total général
  const fig1 = (() => { const t = ty(384);
    return S(600, 214, st(1, grille(V) + cadre(X0 - 2, ry(1) - 2, LW + 3 * CW + 4, RH + 4) + t(1, 34, 'la ligne : « Matin »', 'je lis vers la droite'))
      + st(2, cadre(cx(0) - 2, ry(0) - 2, CW + 4, 4 * RH + 4) + t(2, 84, 'la colonne : « carte »', 'je descends dans la colonne'))
      + st(3, `<rect x="${cx(0)}" y="${ry(1)}" width="${CW}" height="${RH}" fill="none" stroke="${RED}" stroke-width="3.4"/>` + t(3, 134, 'le croisement : 30 clients', 'matin ET paie par carte'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'total général : 100', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, '50 + 50 = 100 et 65 + 35 = 100', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Un tableau à double entrée : le matin, 30 clients paient par carte et 20 en espèces, soit 50 ; l’après-midi, 35 par carte et 15 en espèces, soit 50 ; au total 65 par carte, 35 en espèces et 100 clients'); })();
  // 2. compléter : cases en rouge calculées avec les totaux
  const fig2 = (() => { const t = ty(384);
    return S(600, 214, st(1, grille(V, { red: [[0, 1], [1, 0], [1, 1]] }) + t(1, 34, 'matin : 50 − 30 = 20', 'total de la ligne − case connue'))
      + st(2, t(2, 84, 'carte : 65 − 30 = 35', 'total de la colonne − case connue'))
      + st(3, t(3, 134, 'après-midi : 50 − 35 = 15', 'ou colonne espèces : 35 − 20'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'contrôle : 20 + 15 = 35', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'total de la colonne « espèces »', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Le même tableau avec trois cases calculées en rouge : 20 clients du matin paient en espèces, 35 de l’après-midi paient par carte et 15 de l’après-midi paient en espèces'); })();
  // 3. fréquences : sur le total, parmi le matin, parmi l’après-midi
  const fig3 = (() => { const t = ty(384);
    return S(600, 214, st(1, grille(V, { hot: [[0, 0]] }) + t(1, 34, 'sur tous : 30 ÷ 100 = 30 %', 'total général = 100'))
      + st(2, cadre(X0 - 2, ry(1) - 2, LW + 3 * CW + 4, RH + 4) + t(2, 84, 'parmi le matin : 30 ÷ 50', '= 0,60, soit 60 %'))
      + st(3, t(3, 134, 'parmi l’après-midi : 35 ÷ 50', '= 0,70, soit 70 %'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'écart : 70 − 60 = 10 points', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'des pourcentages, en points', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Le tableau avec la case matin carte en foncé : 30 sur 100 donne 30 pour cent ; parmi le matin 30 sur 50 donne 60 pour cent ; parmi l’après-midi 35 sur 50 donne 70 pour cent ; l’écart est de 10 points'); })();
  // 4. probabilité : cas favorables ÷ cas possibles
  const fig4 = (() => { const t = ty(384);
    return S(600, 214, st(1, grille(V, { hot: [[0, 0]] }) + t(1, 34, 'P(matin et carte) = 30 ÷ 100', '= 0,3 : favorables ÷ possibles'))
      + st(2, cadre(cx(0) - 2, ry(0) - 2, CW + 4, 4 * RH + 4) + t(2, 84, 'P(carte) = 65 ÷ 100 = 0,65', 'total de la colonne ÷ total général'))
      + st(3, t(3, 134, 'P(espèces) = 1 − 0,65 = 0,35', 'événement contraire'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'on sait « matin » : 30 ÷ 50', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'cas possibles : 50, soit 0,6', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Le tableau avec la case matin carte en foncé : la probabilité de choisir un client du matin qui paie par carte est 30 sur 100, soit 0,3 ; celle de choisir un client qui paie par carte est 0,65 et celle de payer en espèces est 0,35'); })();

  c.notions = [
    { titre: 'Lire un tableau à double entrée', decouvre: { txt: `Une boutique (inventée) note, pour ${H('100 clients')} : ${H('30 clients du matin')} paient par carte, ${H('20 clients du matin')} paient en espèces, ${H('35 clients de l’après-midi')} paient par carte et ${H('15 clients de l’après-midi')} paient en espèces. On range ces données dans un tableau. Combien de clients sont venus le matin ? Combien paient par carte ?`, img: '' },
      methode: ['Je repère la ligne (le moment) et la colonne (le mode de paiement).', 'L’effectif se lit à leur croisement : matin et carte, c’est 30.', 'Le total d’une ligne est la somme de ses cases : 30 + 20 = 50 clients le matin.', 'Le total général est la somme des totaux des lignes : 50 + 50 = 100.'],
      vois: fig1,
      solution: `<p>Il y a <b>50 clients</b> le matin (30 + 20) et <b>65 clients</b> qui paient par carte (30 + 35).</p>${tab(['', 'carte', 'espèces', 'total'], [['Matin', '30', '20', '<b>50</b>'], ['Après-midi', '35', '15', '<b>50</b>'], ['Total', '<b>65</b>', '<b>35</b>', '<b>100</b>']])}<p>Contrôle : 50 + 50 = 100 et 65 + 35 = 100. Les deux totaux généraux sont égaux.</p>`,
      retiens: `<p>Un <b>tableau à double entrée</b> croise deux caractères : chaque case est un effectif.</p><p>Total d’une ligne ou d’une colonne : on additionne ses cases. Total général : ${FM(R`\text{somme des totaux des lignes}=\text{somme des totaux des colonnes}`)}.</p>`,
      attention: 'Ne confonds pas la case « matin et carte » (30) avec le total de la colonne « carte » (65). La case est le croisement, le total regroupe toute la colonne.',
      amoi: [['Le matin, 18 clients paient par carte et 12 paient en espèces. Combien de clients le matin ?', '18 + 12 = 30'], ['Les totaux des deux lignes sont 30 et 20. Quel est le total général ?', '30 + 20 = 50']] },
    { titre: 'Compléter un tableau', decouvre: { txt: `La boutique (inventée) a interrogé ${H('100 clients')}. ${H('50 clients')} sont venus le matin, dont ${H('30')} paient par carte. Au total, ${H('65 clients')} paient par carte. Quels effectifs manquent dans le tableau ? Combien de clients de l’après-midi paient en espèces ?`, img: '' },
      methode: ['Je repère les totaux et les cases déjà connues.', 'Pour une case d’une ligne : total de la ligne − case connue (50 − 30 = 20).', 'Pour une case d’une colonne : total de la colonne − case connue (65 − 30 = 35).', 'Je vérifie : 20 + 15 = 35, c’est le total de la colonne « espèces ».'],
      vois: fig2,
      solution: `<p>Le matin, <b>20 clients</b> paient en espèces (50 − 30). L’après-midi, <b>35 clients</b> paient par carte (65 − 30) et <b>15 clients</b> paient en espèces (50 − 35).</p><p>Contrôle : le total de la colonne « espèces » est 20 + 15 = 35, et 65 + 35 = 100 clients.</p>`,
      retiens: `<p>Case manquante : ${FM(R`\text{total de la ligne (ou de la colonne)}-\text{cases connues}`)}.</p><p>On contrôle toujours avec l’autre total : lignes et colonnes doivent donner le même total général.</p>`,
      attention: 'Pour une case, utilise le total de sa ligne ou de sa colonne, pas le total général. Vérifie ensuite avec l’autre sens.',
      amoi: [['Le total d’une ligne est 50 et une case vaut 30. Que vaut l’autre case ?', '50 − 30 = 20'], ['Le total d’une colonne est 65 et une case vaut 30. Que vaut l’autre case ?', '65 − 30 = 35']] },
    { titre: 'Fréquences dans un tableau', decouvre: { txt: `Dans le tableau de la boutique (inventée), ${H('30 des 100 clients')} sont venus le matin et paient par carte. ${H('Parmi les 50 clients du matin')}, 30 paient par carte. ${H('Parmi les 50 clients de l’après-midi')}, 35 paient par carte. Quel pourcentage pour chacun de ces cas ? Les pourcentages sont-ils les mêmes ?`, img: '' },
      methode: ['Je choisis la référence : le total général ou le total d’un groupe.', 'Sur tous les clients : 30 ÷ 100 = 0,30, soit 30 %.', 'Parmi les clients du matin : 30 ÷ 50 = 0,60, soit 60 %.', 'Parmi les clients de l’après-midi : 35 ÷ 50 = 0,70, soit 70 % ; l’écart est de 10 points.'],
      vois: fig3,
      solution: `<p>Sur tous les clients : <b>30 %</b>. Parmi ceux du matin : <b>60 %</b>. Parmi ceux de l’après-midi : <b>70 %</b>. Les pourcentages sont différents car les références (100 ou 50) sont différentes.</p><p>L’écart entre le matin et l’après-midi est 70 − 60 = <b>10 points</b>.</p>`,
      retiens: `<p>Fréquence sur le total : ${FM(R`f=\dfrac{\text{effectif de la case}}{\text{total général}}`)}. Fréquence parmi un groupe : ${FM(R`f=\dfrac{\text{effectif de la case}}{\text{total du groupe}}`)}.</p><p>Pour un pourcentage, on multiplie par 100. L’écart entre deux pourcentages se donne en points.</p>`,
      attention: 'Le mot « parmi » change le total par lequel tu divises : parmi les clients du matin, on divise par 50 et non par 100.',
      amoi: [['Parmi 40 clients du matin, 20 paient par carte. Quel pourcentage ?', '20 ÷ 40 = 0,5, soit 50 %'], ['Deux groupes ont des pourcentages de 60 % et 70 %. Quel est l’écart ?', '70 − 60 = 10 points']] },
    { titre: 'Probabilité avec un tableau', decouvre: { txt: `On choisit ${H('un client au hasard')} parmi les 100 clients de la boutique (inventée). ${H('30')} sont du matin et paient par carte, ${H('65')} paient par carte au total. Quelle est la probabilité que le client choisi soit du matin et paie par carte ? Qu’il paie par carte ? Qu’il paie en espèces ?`, img: '' },
      methode: ['Je compte les cas possibles (le total général : 100) et les cas favorables (la case ou le total qui convient).', 'Matin et carte : P = 30 ÷ 100 = 0,3.', 'Carte : P = 65 ÷ 100 = 0,65. Espèces (contraire) : 1 − 0,65 = 0,35.', 'Si on sait déjà « matin », les cas possibles sont 50 : 30 ÷ 50 = 0,6.'],
      vois: fig4,
      solution: `<p>La probabilité de choisir un client du matin qui paie par carte est <b>0,3</b>. Celle de choisir un client qui paie par carte est <b>0,65</b> et celle de choisir un client qui paie en espèces est <b>0,35</b> (1 − 0,65).</p><p>Si on sait que le client est venu le matin, la probabilité qu’il paie par carte est 30 ÷ 50 = <b>0,6</b>.</p>`,
      retiens: `<p>${FM(R`P=\dfrac{\text{cas favorables}}{\text{cas possibles}}`)} avec des clients choisis au hasard. Événement contraire : ${FM(R`1-P`)}.</p><p>Quand le groupe est connu, les cas possibles sont le total de ce groupe.</p>`,
      attention: 'Une probabilité est un nombre entre 0 et 1. Vérifie que le total des cas possibles correspond bien à la question posée (100 ou le total du groupe).',
      amoi: [['Sur 20 clients, 14 paient par carte. On en choisit un au hasard. Quelle est la probabilité qu’il paie par carte ?', '14 ÷ 20 = 0,7'], ['La probabilité de payer par carte est 0,65. Quelle est celle de ne pas payer par carte ?', '1 − 0,65 = 0,35']] }];

  c.mots = [['tableau à double entrée', 'tableau qui croise deux caractères : une ligne × une colonne', 'moment de la journée × mode de paiement'], ['effectif', 'nombre d’individus d’une case ou d’un groupe', 'matin et carte : 30 clients'], ['total d’une ligne', 'somme de toutes les cases de la ligne', 'matin : 30 + 20 = 50'], ['fréquence « parmi »', 'effectif de la case ÷ total du groupe', '30 ÷ 50 = 60 % des clients du matin'], ['écart en points', 'différence entre deux pourcentages', '70 % − 60 % = 10 points'], ['probabilité', 'cas favorables ÷ cas possibles', '30 ÷ 100 = 0,3']];

  /* ---------- exercices résolus ---------- */
  chk(80 - 48 === 32 && 48 - 30 === 18 && 50 - 30 === 20 && 32 - 20 === 12 && 18 + 12 === 30 && 30 + 50 === 80 && 100 * 30 / 48 === 62.5, 'c8 résolu 1');
  chk(54 + 56 === 110 && 110 / 200 === .55 && rnd(54 / 200, 2) === .27 && rnd(1 - .55, 2) === .45 && 120 + 80 === 200, 'c8 résolu 2');
  c.resolus = [
    { titre: 'Compléter un tableau et calculer un pourcentage', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) a interrogé <b>80 clients</b>. <b>48 clients</b> sont venus le matin et, parmi eux, <b>30</b> paient en espèces. Au total, <b>50 clients</b> paient en espèces. Complète le tableau, puis calcule le pourcentage de clients du matin qui paient en espèces.`,
      rows: [['après-midi : 80 − 48 = <b>32 clients</b>', 'Total général − total du matin.'], ['matin, carte : 48 − 30 = <b>18 clients</b>', 'Total de la ligne « matin » − case « espèces ».'], ['après-midi, espèces : 50 − 30 = <b>20 clients</b>', 'Total de la colonne « espèces » − case du matin.'], ['après-midi, carte : 32 − 20 = <b>12 clients</b>', 'Total de la ligne « après-midi » − case « espèces ».'], ['parmi le matin : 30 ÷ 48 = 0,625, soit <b>62,5 %</b>', 'Je divise par le total du groupe, 48, et non par 80.']], verif: 'Colonne carte : 18 + 12 = 30 et 30 + 50 = 80 ✓', rep: 'Il manque 18, 20 et 12 clients ; 62,5 % des clients du matin paient en espèces.', go: ['e2'] },
    { titre: 'À toi : des probabilités avec un tableau', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) a noté si <b>200 clients</b> sont venus seuls ou accompagnés, et s’ils ont acheté. <b>120 clients</b> sont venus seuls, dont <b>54</b> ont acheté. <b>80 clients</b> sont venus accompagnés, dont <b>56</b> ont acheté. On choisit un client au hasard. Calcule la probabilité qu’il soit venu seul et ait acheté, puis qu’il ait acheté, puis qu’il n’ait pas acheté.`, trous: [0, 1, 2],
      rows: [['P(seul et achète) = 54 ÷ 200 = ⟦0,27⟧', 'Cas favorables ÷ cas possibles (200 clients).'], ['P(achète) = (54 + 56) ÷ 200 = ⟦0,55⟧', 'J’additionne les deux cases « achète », puis je divise par 200.'], ['P(n’achète pas) = 1 − 0,55 = ⟦0,45⟧', 'Événement contraire : 1 − P.']], verif: '0,55 + 0,45 = 1 ✓', rep: 'Les probabilités sont 0,27 ; 0,55 et 0,45.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c8e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(20 + 35 === 55 && 100 * 55 / 100 === 55 && 100 * 20 / 50 === 40 && 100 * 35 / 50 === 70 && 70 - 40 === 30 && 50 + 50 === 100, 'c8 p1');
  chk(35 + 25 === 60 && 100 + 50 === 150 && 100 * 60 / 150 === 40 && 100 * 35 / 100 === 35 && 100 * 25 / 50 === 50 && 50 > 35 && 25 < 35, 'c8 p2');
  chk(6 + 12 === 18 && 120 + 80 === 200 && rnd(18 / 200, 2) === .09 && 100 * 6 / 120 === 5 && 100 * 12 / 80 === 15 && 5 < 15 && rnd(.05 * 2000, 6) === 100, 'c8 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 3, comps: ['app', 'rea'], titre: 'Le sondage en caisse',
      intro: `<p>Une boutique (inventée) interroge ${H('100 clients')} à la caisse : ${H('50 clients de moins de 30 ans')} et ${H('50 clients de 30 ans et plus')}. Parmi les moins de 30 ans, ${H('20')} paient par carte. Parmi les 30 ans et plus, ${H('35')} paient par carte.</p>`,
      qs: [Q('a.', 'Calcule le pourcentage de tous les clients interrogés qui paient par carte.', '(20 + 35) ÷ 100 = 0,55, soit 55 %', 55, { w: 22, lab: 'pourcentage :', lines: 1 }), Q('b.', 'Parmi les clients de moins de 30 ans, calcule le pourcentage qui paient par carte.', '20 ÷ 50 = 0,40, soit 40 %', 40, { w: 22, lab: 'moins de 30 ans :', lines: 1 }), Q('c.', 'Parmi les clients de 30 ans et plus, calcule le pourcentage qui paient par carte.', '35 ÷ 50 = 0,70, soit 70 %', 70, { w: 22, lab: '30 ans et plus :', lines: 1 }), Q('d.', 'Calcule l’écart, en points, entre les deux pourcentages des questions b et c.', '70 − 40 = 30 points', 30, { w: 22, lab: 'écart :', lines: 1 })],
      err: { 1: [{ v: 20, m: '20 % serait la fréquence sur les 100 clients. « Parmi les moins de 30 ans », on divise par 50.' }], 2: [{ v: 35, m: '35 % serait la fréquence sur les 100 clients. « Parmi les 30 ans et plus », on divise par 50.' }] },
      hints: ['Additionne les clients qui paient par carte, puis divise par le total général, 100.', 'Parmi les moins de 30 ans, on divise par 50.', 'Parmi les 30 ans et plus, on divise par 50.', 'Soustrais le plus petit pourcentage au plus grand.'], pouce: '« Parmi » : on divise par le total du groupe.',
      det: ['(20 + 35) ÷ 100 = 0,55, soit 55 %.', '20 ÷ 50 = 0,40, soit 40 %.', '35 ÷ 50 = 0,70, soit 70 %.', '70 − 40 = 30 points.'], corr: 'a. 55 %. b. 40 %. c. 70 %. d. 30 points.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Calcule les pourcentages sur le total, puis dans chaque jour, puis compare.', autravail: { comp: 'val', txt: 'choisir le jour où une offre est la plus suivie, en comparant des pourcentages.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel jour relancer le bon de réduction ?',
      intro: `<p>Une boutique (inventée) a testé un bon de réduction pendant deux jours. Le ${H('samedi')}, ${H('100 clients')} sont venus et ${H('35')} ont utilisé le bon. Le ${H('mardi')}, ${H('50 clients')} sont venus et ${H('25')} ont utilisé le bon. La boutique relancera le bon le jour où la ${H('proportion')} de clients qui l’utilisent est la plus grande.</p>`,
      qs: [Q('a.', 'Calcule le nombre total de clients qui ont utilisé le bon pendant les deux jours.', '35 + 25 = 60 clients', 60, { w: 22, lab: 'utilisateurs :', lines: 1 }), Q('b.', 'Calcule le pourcentage de tous les clients des deux jours qui ont utilisé le bon.', '60 ÷ 150 = 0,40, soit 40 %', 40, { w: 22, lab: 'pourcentage :', lines: 1 }), Q('c.', 'Parmi les clients du samedi, calcule le pourcentage qui ont utilisé le bon.', '35 ÷ 100 = 0,35, soit 35 %', 35, { w: 22, lab: 'samedi :', lines: 1 }), Q('d.', 'Parmi les clients du mardi, calcule le pourcentage qui ont utilisé le bon.', '25 ÷ 50 = 0,50, soit 50 %', 50, { w: 22, lab: 'mardi :', lines: 1 }), BQ('e.', 'Quel jour la boutique doit-elle relancer le bon ? Justifier avec les pourcentages.', 'val', 'Le mardi : 50 % des clients utilisent le bon contre 35 % le samedi. Le samedi, il y a plus d’utilisateurs (35 contre 25) mais aussi plus de clients.', null, { lines: 3 })],
      err: { 1: [{ v: 100 * 60 / 100, m: '60 est le nombre d’utilisateurs. Pour le pourcentage, divise par 150 clients et non par 100.' }], 2: [{ v: 35 / 150 * 100, m: 'Parmi les clients du samedi, on divise par 100, le total du samedi.' }] },
      hints: ['Additionne les utilisateurs du samedi et du mardi.', 'Divise le nombre d’utilisateurs par le nombre total de clients des deux jours (100 + 50).', 'Parmi le samedi, divise par 100.', 'Parmi le mardi, divise par 50.', 'Compare les deux pourcentages, pas les nombres d’utilisateurs.'], pouce: 'Pour comparer deux jours de tailles différentes, compare des pourcentages.',
      det: ['35 + 25 = 60 clients.', '100 + 50 = 150 clients ; 60 ÷ 150 = 0,40, soit 40 %.', '35 ÷ 100 = 0,35, soit 35 %.', '25 ÷ 50 = 0,50, soit 50 %.', '50 % est supérieur à 35 % : la boutique relance le bon le mardi.'], corr: 'a. 60. b. 40 %. c. 35 %. d. 50 %. e. Le mardi.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Calcule une probabilité, deux pourcentages, choisis, puis prévois le nombre de retards.', autravail: { comp: 'val', txt: 'comparer deux prestataires avec des pourcentages avant de choisir.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel transporteur choisir ?',
      intro: `<p>Une boutique en ligne (inventée) teste deux transporteurs (inventés) pendant un mois. Le transporteur A a livré ${H('120 colis')} dont ${H('6')} en retard. Le transporteur B a livré ${H('80 colis')} dont ${H('12')} en retard.</p>`,
      qs: [BQ('1', 'On choisit un colis au hasard parmi les 200 colis du test. Calculer la probabilité qu’il soit en retard (nombre décimal).', 'rea', '(6 + 12) ÷ 200 = 18 ÷ 200 = 0,09', 0.09, { w: 22, lines: 1 }), BQ('2', 'Parmi les colis du transporteur A, calculer le pourcentage en retard.', 'rea', '6 ÷ 120 = 0,05, soit 5 %', 5, { w: 22, lines: 1 }), BQ('3', 'Parmi les colis du transporteur B, calculer le pourcentage en retard.', 'rea', '12 ÷ 80 = 0,15, soit 15 %', 15, { w: 22, lines: 1 }), BQ('4', 'Quel transporteur la boutique doit-elle choisir ? Justifier avec les pourcentages.', 'val', 'Le transporteur A : 5 % de ses colis sont en retard contre 15 % pour le transporteur B.', null, { lines: 3 }), BQ('5', 'On suppose que la proportion de retards du transporteur A reste la même. Combien de colis en retard faut-il prévoir pour 2 000 colis envoyés avec A ?', 'rea', '0,05 × 2 000 = 100 colis', 100, { w: 22, lines: 1 })],
      err: { 0: [{ v: 0.15, m: '0,15 est la proportion de retards de B. Ici, on divise les 18 colis en retard par les 200 colis du test.' }], 1: [{ v: 6 / 200 * 100, m: 'Parmi les colis de A, on divise par 120, le total de A, et non par 200.' }], 4: [{ v: 180, m: '180 vient de la probabilité 0,09 de tout le test. Avec A seul, la proportion est 5 %.' }] },
      hints: ['Additionne les colis en retard des deux transporteurs, puis divise par 200.', 'Parmi les colis de A, divise par 120.', 'Parmi les colis de B, divise par 80.', 'Compare les deux pourcentages : le plus petit est le meilleur.', 'Multiplie la proportion de retards de A par 2 000.'], pouce: 'Pour comparer deux groupes de tailles différentes, calcule un pourcentage dans chaque groupe.',
      det: ['(6 + 12) ÷ 200 = 18 ÷ 200 = 0,09.', '6 ÷ 120 = 0,05, soit 5 %.', '12 ÷ 80 = 0,15, soit 15 %.', '5 % est inférieur à 15 % : le transporteur A est en retard moins souvent.', '0,05 × 2 000 = 100 colis en retard.'], corr: '1. 0,09. 2. 5 %. 3. 15 %. 4. Le transporteur A. 5. 100 colis.' })];

  c.bilan = [['Je sais lire un effectif et un total dans un tableau à double entrée.', ['e1', 'p1']], ['Je sais compléter un tableau avec les totaux.', ['e2', 'p1']], ['Je sais calculer une fréquence sur le total ou parmi un groupe.', ['e3', 'p2']], ['Je sais calculer une probabilité à partir d’un tableau.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Tableau à double entrée</b> : une ligne × une colonne = un effectif. Total de ligne ou de colonne = somme de ses cases ; total général = somme des totaux des lignes = somme des totaux des colonnes.', '<b>Case manquante</b> : total de la ligne (ou de la colonne) − cases connues.', '<b>Fréquence sur le total</b> : effectif ÷ total général. <b>Fréquence « parmi » un groupe</b> : effectif ÷ total du groupe. Pourcentage = fréquence × 100.', '<b>Écart</b> entre deux pourcentages : en points.', '<b>Probabilité</b> d’un client choisi au hasard : cas favorables ÷ cas possibles. Contraire : 1 − P.'],
    methode: ['Je repère la ligne, la colonne et les totaux.', 'Je complète avec « total − cases connues » et je contrôle avec l’autre sens.', 'Je lis la question : « parmi » ou « sur tous » ? Je choisis le bon total pour diviser.', 'Je vérifie qu’un pourcentage est entre 0 et 100 et qu’une probabilité est entre 0 et 1.'],
    exemple: `<p>Matin : 30 par carte et 20 en espèces, total 50. Parmi le matin, 30 ÷ 50 = 60 % paient par carte. Sur 100 clients, P(matin et carte) = 30 ÷ 100 = 0,3.</p>`,
    pieges: ['Confondre une case et un total.', 'Diviser par le total général quand la question dit « parmi ».', 'Donner l’écart de deux pourcentages en % au lieu de « points ».', 'Oublier de contrôler avec l’autre total.'],
    flash: [['Total de ligne 50, une case 30 : l’autre ?', '20'], ['Parmi 40 clients, 20 paient par carte : quel pourcentage ?', '50 %'], ['P = 0,65 : probabilité du contraire ?', '0,35'], ['Écart entre 60 % et 70 % ?', '10 points']]
  };
  chk(50 - 30 === 20 && 100 * 20 / 40 === 50 && rnd(1 - .65, 2) === .35 && 70 - 60 === 10, 'c8 fiche');
  c.words = require('./gl3')('c8');
  return c;
};
