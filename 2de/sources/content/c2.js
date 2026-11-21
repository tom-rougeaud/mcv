/* Chapitre 2 · Statistique à une variable — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019).
   Les magasins, les clients et les relevés sont inventés. Les réponses sont calculées par le code (chk) à partir des séries. Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, Ln, Ar, Br, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const SX = require('../lib/stat2.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;
const sum = a => a.reduce((x, y) => x + y, 0);
const tally = a => { const m = {}; a.forEach(v => { m[v] = (m[v] || 0) + 1; }); return Object.keys(m).map(Number).sort((x, y) => x - y).map(v => [v, m[v]]); };
const stats = v => { const s = v.slice().sort((a, b) => a - b), n = s.length, md = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; return { s, n, md, q1: s[Math.ceil(n / 4 - 1e-9) - 1], q3: s[Math.ceil(3 * n / 4 - 1e-9) - 1] }; };

module.exports = function (chk) {
  const c = { id: 'c2', n: 2, col: 'donnees', icone: '📊', dom: 'Statistique et probabilités', titre: 'Statistique à une variable', sous: 'Effectifs, fréquences, moyenne, médiane, quartiles' };
  c.parties = [{ t: 'Organiser et résumer', n: [1, 2] }, { t: 'Médiane, quartiles et dispersion', n: [3, 4] }];
  c.travail = { question: `Un magasin veut comparer le temps d’attente de ses deux caisses. Les deux ont la même ${H('médiane')}, mais l’une paraît plus régulière. Comment le montrer avec des nombres ? Tu sauras répondre avec les notions 3 et 4.` };
  c.objectifs = ['Je saurai calculer un effectif total et une fréquence en pourcentage.', 'Je saurai calculer une moyenne, avec ou sans effectifs.', 'Je saurai trouver la médiane et les quartiles d’une série.', 'Je saurai calculer une étendue et un écart interquartile, et lire une boîte à moustaches.'];
  c.mtEnd = true; /* contexte pro et « je fais le point » en fin de chapitre : le premier problème occupe déjà une page */
  c.depart = 'c2';

  /* ---------- séries et contrôles ---------- */
  const TK = [1, 2, 1, 3, 2, 1, 4, 2, 2, 1, 3, 1, 2, 5, 2, 1, 2, 3, 1, 2];       // 20 tickets : articles par ticket
  const tk = tally(TK), N1 = TK.length, S1 = sum(TK);
  chk(N1 === 20 && tk.map(x => x.join(':')).join() === '1:7,2:8,3:3,4:1,5:1' && 8 / 20 === .4 && rnd(7 / 20 * 100, 1) === 35 && S1 === 41 && 41 / 20 === 2.05 && tk.reduce((a, [v, e]) => a + e * 100 / 20, 0) === 100, 'c2 notion 1 : tickets');
  const CA = [420, 380, 450, 500, 350];
  chk(sum(CA) === 2100 && sum(CA) / 5 === 420 && 12 + 15 + 18 + 15 === 60 && 60 / 4 === 15 && (3 * 4 + 2 * 5) / 5 === 4.4, 'c2 notion 2 : moyenne');
  const WA = [5, 2, 8, 3, 7, 4, 9, 3, 6, 4, 5], sA = stats(WA);
  chk(sA.n === 11 && sA.s.join() === '2,3,3,4,4,5,5,6,7,8,9' && sA.md === 5 && sA.q1 === 3 && sA.q3 === 7 && Math.ceil(11 / 4) === 3 && Math.ceil(3 * 11 / 4) === 9, 'c2 notion 3 : série de 11 valeurs');
  const W6 = stats([7, 2, 10, 4, 8, 5]);
  chk(W6.s.join() === '2,4,5,7,8,10' && W6.md === 6 && W6.q1 === 4 && W6.q3 === 8 && stats([3, 9, 4, 7, 5]).md === 5 && stats([2, 8, 4, 6]).md === 5, 'c2 notion 3 : série de 6 valeurs');
  chk(sA.s[10] - sA.s[0] === 7 && sA.q3 - sA.q1 === 4 && 7 - 2 === 5 && 6 - 5 === 1 && 7 - 4 === 3, 'c2 notion 4');

  /* ---------- méthodes visuelles ---------- */
  const P = MCVP;
  const bars = (g, vals, o = {}) => vals.map(([x, y]) => `<rect x="${g.X(x - .3).toFixed(1)}" y="${g.Y(y).toFixed(1)}" width="${(g.X(x + .3) - g.X(x - .3)).toFixed(1)}" height="${(g.Y(0) - g.Y(y)).toFixed(1)}" class="${o.c || 'k2'} ks" stroke-width="1.8"/>`).join('');
  // 1. effectifs et fréquences : diagramme en bâtons des 20 tickets
  const fig1 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 6, 1], y: [0, 10, 2], ml: 34, mr: 10, mt: 14, mb: 40, fs: 11, sy: 2, lx: 1, ly: 1, xl: 'articles par ticket', yl: 'effectif', lab: 'Diagramme en bâtons des articles par ticket' });
    const x1 = 384, ty = (n, y, a, b, col) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: col || 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    return S(600, 214, st(1, g.base + bars(g, tk) + ty(1, 34, 'effectifs', '7 ; 8 ; 3 ; 1 ; 1'))
      + st(2, ty(2, 84, 'effectif total', '7 + 8 + 3 + 1 + 1 = 20'))
      + st(3, ty(3, 134, 'fréquence de 2 articles', '8 ÷ 20 = 0,4') + T(x1 + 18, 166, 'soit 40 %', { fs: 13, a: 'start', c: 'kt' }))
      + st(4, SN(4, x1, 196) + T(x1 + 18, 201, 'somme des fréquences : 100 %', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Diagramme en bâtons : 7 tickets de 1 article, 8 de 2, 3 de 3, 1 de 4 et 1 de 5, soit 20 tickets ; fréquence de 2 articles : 8 sur 20, soit 40 pour cent'); })();
  // 2. moyenne : cinq jours de ventes et la ligne de la moyenne
  const fig2 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 6, 1], y: [0, 600, 100], ml: 40, mr: 10, mt: 14, mb: 40, fs: 11, sy: 2, lx: 1, ly: 1, xl: 'jour', yl: 'ventes (€)', lab: 'Ventes de cinq jours et leur moyenne' });
    const x1 = 384, ty = (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    const line = `<line x1="${g.X(0)}" y1="${g.Y(420).toFixed(1)}" x2="${g.X(6)}" y2="${g.Y(420).toFixed(1)}" stroke="#C2332A" stroke-width="2.6" stroke-dasharray="7 5"/>`;
    return S(600, 214, st(1, g.base + bars(g, CA.map((v, i) => [i + 1, v])) + ty(1, 34, 'je additionne', '420 + 380 + 450 + 500 + 350 = 2 100'))
      + st(2, ty(2, 84, 'je divise par 5 valeurs', '2 100 ÷ 5 = 420'))
      + st(3, line + SN(3, x1, 134) + T(x1 + 18, 131, 'la moyenne : 420 €', { fs: 13, a: 'start', c: 'kt' }) + T(x1 + 18, 148, 'ligne en pointillés rouges', { fs: 12, a: 'start', w: 600, c: 'tx' }))
      + st(4, SN(4, x1, 190) + T(x1 + 18, 187, 'avec des effectifs :', { fs: 12, a: 'start', w: 700, c: 'kt' }) + T(x1 + 18, 203, '(valeur × effectif) ÷ total', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Cinq barres de ventes quotidiennes et une ligne en pointillés à 420 euros, la moyenne'); })();
  // 3. médiane et quartiles : onze valeurs rangées
  const fig3 = (() => { const w = 48, x0 = 36, y = 70, marks = { 3: 'Q1', 6: 'médiane', 9: 'Q3' };
    const cells = sA.s.map((v, i) => { const r = i + 1, hot = marks[r], x = x0 + i * (w + 2); return Rc(x, y, w, 40, { c: hot ? 'k' : 'k2', rx: 5 }) + T(x + w / 2, y + 26, String(v), { fs: 18, c: hot ? 'tw' : 'tx' }) + T(x + w / 2, y + 58, String(r), { fs: 11, w: 400, c: 'ts' }) + (hot ? T(x + w / 2, y - 8, marks[r], { fs: 13, c: 'kt' }) : ''); }).join('');
    return S(600, 250, st(1, SN(1, 18, 20) + T(36, 25, 'je range les 11 temps dans l’ordre croissant', { fs: 14, a: 'start' }) + cells + T(18, y + 58, 'rang', { fs: 11, w: 400, c: 'ts', a: 'end' }))
      + st(2, SN(2, 18, 160) + T(36, 165, 'médiane : rang (11 + 1) ÷ 2 = 6 → 5 min', { fs: 15, a: 'start', c: 'kt' }))
      + st(3, SN(3, 18, 192) + T(36, 197, 'Q1 : 11 ÷ 4 = 2,75, rang 3 → 3 min     Q3 : 3 × 11 ÷ 4 = 8,25, rang 9 → 7 min', { fs: 15, a: 'start', c: 'kt' }))
      + st(4, SN(4, 18, 226) + T(36, 231, 'au moins la moitié des temps sont ≤ 5 min et au moins la moitié sont ≥ 5 min', { fs: 13, a: 'start', w: 600 })),
      'Onze temps rangés : 2, 3, 3, 4, 4, 5, 5, 6, 7, 8, 9. Le premier quartile est la 3e valeur, 3. La médiane est la 6e valeur, 5. Le troisième quartile est la 9e valeur, 7'); })();
  // 4. boîte à moustaches de deux caisses, quadrillage d’une minute
  const fig4 = (() => { const L = 30, Rr = 372, top = 14, bot = 134, ax = SX.axeX(L, Rr, top, bot, 0, 10, 1, 'minutes'), X = ax.X;
    const box = (y, [mn, q1, md, q3, mx], nom) => SX.tx(L + 2, y - 22, nom, { a: 'start', fs: 12, w: 700, c: 'tx' }) + Ln(X(mn), y, X(q1), y, { w: 2.4 }) + Ln(X(q3), y, X(mx), y, { w: 2.4 }) + Ln(X(mn), y - 8, X(mn), y + 8, { w: 2.4 }) + Ln(X(mx), y - 8, X(mx), y + 8, { w: 2.4 }) + `<rect x="${X(q1).toFixed(1)}" y="${y - 14}" width="${(X(q3) - X(q1)).toFixed(1)}" height="28" rx="3" class="k2 ks" stroke-width="2.4"/>` + Ln(X(md), y - 14, X(md), y + 14, { w: 4 });
    const x1 = 396, ty = (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
    return S(600, 182, st(1, ax.s + box(52, [2, 3, 5, 7, 9], 'Caisse 1') + box(106, [4, 5, 5, 6, 7], 'Caisse 2') + ty(1, 30, 'étendue = max − min', 'caisse 1 : 9 − 2 = 7 ; caisse 2 : 7 − 4 = 3'))
      + st(2, ty(2, 84, 'écart interquartile = Q3 − Q1', 'caisse 1 : 7 − 3 = 4 ; caisse 2 : 6 − 5 = 1'))
      + st(3, ty(3, 138, 'la boîte est la plus étroite', 'pour la caisse 2 : elle est plus régulière')),
      'Deux boîtes à moustaches sur un quadrillage : la caisse 1 va de 2 à 9 minutes avec une boîte de 3 à 7 ; la caisse 2 va de 4 à 7 minutes avec une boîte de 5 à 6'); })();

  c.notions = [
    { titre: 'Effectifs et fréquences', decouvre: { txt: `Une supérette relève le nombre d’articles de ${H('20 tickets de caisse')} : <b>${TK.join(' ; ')}</b>. Quelle part des tickets compte ${H('2 articles')} ?`, img: '' },
      methode: ['Je compte combien de fois chaque valeur apparaît : c’est son effectif (la valeur 2 apparaît 8 fois).', 'J’additionne les effectifs : l’effectif total est 20.', 'Je divise l’effectif par l’effectif total : 8 ÷ 20 = 0,4. C’est la fréquence.', 'J’écris en pourcentage (0,4 = 40 %) et je contrôle : la somme des fréquences fait 100 %.'],
      vois: fig1,
      solution: `<p>Il y a <b>20 tickets</b>. Les tickets de 2 articles ont une fréquence de 8 ÷ 20 = 0,4, soit <b>40 %</b>.</p>${tab(['Articles', '1', '2', '3', '4', '5'], [['Effectif', '7', '8', '3', '1', '1'], ['Fréquence', '35 %', '40 %', '15 %', '5 %', '5 %']])}`,
      retiens: `<p>Effectif total = somme des effectifs.</p><p>${FM(R`\text{fréquence}=\dfrac{\text{effectif}}{\text{effectif total}}`)}</p><p>La somme de toutes les fréquences vaut 1, soit 100 %.</p>`,
      attention: 'Une fréquence est un rapport entre l’effectif et l’effectif total : elle n’est jamais plus grande que 100 %. Ne confonds pas effectif (8 tickets) et fréquence (40 %).',
      amoi: [['Une valeur apparaît 6 fois dans une série de 25 valeurs. Sa fréquence, en pourcentage ?', '6 ÷ 25 = 0,24 = 24 %'], ['Effectifs : 4 ; 7 ; 9. Quel est l’effectif total ?', '4 + 7 + 9 = 20']] },
    { titre: 'La moyenne', decouvre: { txt: `Un magasin note ses ventes de 5 jours : <b>420 € ; 380 € ; 450 € ; 500 € ; 350 €</b>. Quelle somme vend-il ${H('en moyenne')} par jour ?`, img: '' },
      methode: ['J’additionne toutes les valeurs : 420 + 380 + 450 + 500 + 350 = 2 100.', 'Je compte les valeurs : il y en a 5.', 'Je divise la somme par le nombre de valeurs : 2 100 ÷ 5 = 420 €.', 'Avec des effectifs, je multiplie d’abord chaque valeur par son effectif. Je vérifie : la moyenne est entre la plus petite et la plus grande valeur.'],
      vois: fig2,
      solution: `<p>La moyenne est de <b>420 € par jour</b>.</p><p>Avec les 20 tickets : (1 × 7 + 2 × 8 + 3 × 3 + 4 × 1 + 5 × 1) ÷ 20 = 41 ÷ 20 = <b>2,05 articles</b> par ticket. La moyenne n’est pas forcément une valeur de la série.</p>`,
      retiens: `<p>${FM(R`\text{moyenne}=\dfrac{\text{somme des valeurs}}{\text{nombre de valeurs}}`)}</p><p>${FM(R`\text{moyenne}=\dfrac{n_1x_1+n_2x_2+\dots}{N}`)} avec ${FM(R`n_i`)} l’effectif de la valeur ${FM(R`x_i`)} et N l’effectif total.</p>`,
      attention: 'Avec un tableau d’effectifs, on ne divise pas par le nombre de valeurs différentes (5), mais par l’effectif total (20).',
      amoi: [['Calcule la moyenne de 12 ; 15 ; 18 ; 15.', '(12 + 15 + 18 + 15) ÷ 4 = 60 ÷ 4 = 15'], ['Note 4 donnée 3 fois, note 5 donnée 2 fois. Moyenne ?', '(3 × 4 + 2 × 5) ÷ 5 = 22 ÷ 5 = 4,4']] },
    { titre: 'Médiane et quartiles', decouvre: { txt: `Un magasin relève le temps d’attente en caisse de 11 clients, en minutes : <b>${WA.join(' ; ')}</b>. Quel temps partage les clients en deux groupes de même effectif ?`, img: '' },
      methode: ['Je range les valeurs dans l’ordre croissant : 2 ; 3 ; 3 ; 4 ; 4 ; 5 ; 5 ; 6 ; 7 ; 8 ; 9.', 'Médiane : l’effectif est 11 (impair), je prends la valeur du milieu, la 6e : 5 min.', 'Q1 : 11 ÷ 4 = 2,75, j’arrondis au rang supérieur, 3 : c’est la 3e valeur. Q3 : 3 × 11 ÷ 4 = 8,25, rang 9.', 'Je vérifie : au moins la moitié des valeurs sont inférieures ou égales à la médiane, et au moins la moitié lui sont supérieures ou égales.'],
      vois: fig3,
      solution: `<p>La médiane est de <b>5 min</b>, Q1 = <b>3 min</b> et Q3 = <b>7 min</b>.</p><p>Si l’effectif est pair, la médiane est la moyenne des deux valeurs du milieu : pour 2 ; 4 ; 5 ; 7 ; 8 ; 10, c’est (5 + 7) ÷ 2 = 6. Ici, Q1 est la 2e valeur (4) et Q3 la 5e (8).</p>`,
      retiens: `<p><b>Médiane</b> : partage la série rangée en deux groupes de même effectif.</p><p><b>Q1</b> : plus petite valeur telle qu’au moins 25 % des valeurs lui soient inférieures ou égales.</p><p><b>Q3</b> : plus petite valeur telle qu’au moins 75 % des valeurs lui soient inférieures ou égales.</p>`,
      attention: 'Il faut ranger la série avant de chercher la médiane et les quartiles. La médiane n’est pas la moyenne : ici la moyenne est 5,1 min, la médiane 5 min.',
      amoi: [['Médiane de 3 ; 9 ; 4 ; 7 ; 5 ?', 'rangées : 3 ; 4 ; 5 ; 7 ; 9 → 5'], ['Médiane de 2 ; 8 ; 4 ; 6 ?', 'rangées : 2 ; 4 ; 6 ; 8 → (4 + 6) ÷ 2 = 5']] },
    { titre: 'Étendue, écart interquartile et boîte à moustaches', decouvre: { txt: `Caisse 1 : les attentes vont de ${H('2 à 9 min')}, avec Q1 = 3, médiane 5 et Q3 = 7. Caisse 2 : de ${H('4 à 7 min')}, avec Q1 = 5, médiane 5 et Q3 = 6. Quelle caisse est la plus régulière ?`, img: '' },
      methode: ['Je repère le minimum, Q1, la médiane, Q3 et le maximum de chaque série.', 'Étendue = maximum − minimum : 9 − 2 = 7 pour la caisse 1, 7 − 4 = 3 pour la caisse 2.', 'Écart interquartile = Q3 − Q1 : 7 − 3 = 4 pour la caisse 1, 6 − 5 = 1 pour la caisse 2.', 'Je compare : plus l’écart est petit, plus les valeurs sont regroupées autour de la médiane.'],
      vois: fig4,
      solution: `<p>Les deux caisses ont la même médiane (5 min), mais la <b>caisse 2 est plus régulière</b> : son étendue (3) et son écart interquartile (1) sont plus petits.</p><p>Sur une boîte à moustaches, la boîte va de Q1 à Q3, le trait épais marque la médiane et les moustaches vont jusqu’au minimum et au maximum.</p>`,
      retiens: `<p>${FM(R`\text{étendue}=\text{maximum}-\text{minimum}`)}</p><p>${FM(R`\text{écart interquartile}=Q_3-Q_1`)}</p><p>Le petit écart interquartile indique des valeurs regroupées autour de la médiane.</p>`,
      attention: 'L’étendue dépend des deux valeurs extrêmes, qui peuvent être exceptionnelles. L’écart interquartile ne regarde que la moitié centrale des valeurs.',
      amoi: [['Minimum 3 et maximum 11 : quelle est l’étendue ?', '11 − 3 = 8'], ['Q1 = 12 et Q3 = 20 : quel est l’écart interquartile ?', '20 − 12 = 8']] }];

  c.mots = [['effectif', 'nombre de fois où une valeur apparaît', '8 tickets de 2 articles'], ['fréquence', 'effectif divisé par l’effectif total', '8 ÷ 20 = 0,4 = 40 %'], ['moyenne', 'somme des valeurs divisée par leur nombre', '2 100 ÷ 5 = 420'], ['médiane', 'valeur qui partage la série rangée en deux groupes de même effectif', '2 ; 4 ; 5 ; 7 ; 8 → 5'], ['quartiles', 'valeurs Q1 et Q3 qui partagent la série en quatre', 'Q1 = 3 ; Q3 = 7'], ['étendue', 'maximum moins minimum', '9 − 2 = 7']];

  /* ---------- exercices résolus ---------- */
  const L8 = [4, 2, 5, 3, 2, 6, 3, 4], s8 = stats(L8);
  chk(s8.s.join() === '2,2,3,3,4,4,5,6' && s8.md === 3.5 && s8.q1 === 2 && s8.q3 === 4 && s8.q3 - s8.q1 === 2 && 6 - 2 === 4, 'c2 résolu 1');
  const E3 = [2, 3, 5, 6, 4], S3 = sum(E3.map((n, i) => n * (i + 1)));
  chk(sum(E3) === 20 && S3 === 67 && 67 / 20 === 3.35 && 3.35 > 1 && 3.35 < 5, 'c2 résolu 2');
  c.resolus = [
    { titre: 'Médiane, quartiles et écart interquartile', outil: '✏️ à la main', enonce: `Un magasin note les délais de livraison (en jours) de 8 colis : <b>${L8.join(' ; ')}</b>. Donne la médiane, les quartiles, l’écart interquartile et l’étendue.`,
      rows: [['2 ; 2 ; 3 ; 3 ; 4 ; 4 ; 5 ; 6', 'Je range d’abord les 8 valeurs dans l’ordre croissant.'], ['médiane : (3 + 4) ÷ 2 = <b>3,5 jours</b>', 'L’effectif 8 est pair : je fais la moyenne des 4e et 5e valeurs.'], ['Q1 : 8 ÷ 4 = 2, 2e valeur : <b>2 jours</b> ; Q3 : 3 × 8 ÷ 4 = 6, 6e valeur : <b>4 jours</b>', 'Je prends le rang indiqué (arrondi au rang supérieur si besoin).'], ['écart interquartile : 4 − 2 = <b>2 jours</b> ; étendue : 6 − 2 = <b>4 jours</b>', 'Écart interquartile = Q3 − Q1 ; étendue = maximum − minimum.']], verif: 'Au moins la moitié des délais sont ≤ 3,5 (5 sur 8) et au moins la moitié sont ≥ 3,5 (4 sur 8 ou plus) ✓', rep: 'La médiane est 3,5 jours, Q1 = 2, Q3 = 4, l’écart interquartile 2 jours et l’étendue 4 jours.', go: ['e3'] },
    { titre: 'À toi : la moyenne avec des effectifs', outil: '🧮 calculatrice', enonce: `Des clients ont noté un produit de 1 à 5 : note 1 : 2 clients ; note 2 : 3 ; note 3 : 5 ; note 4 : 6 ; note 5 : 4. Calcule la note moyenne.`, trous: [0, 1, 2, 3],
      rows: [['effectif total : 2 + 3 + 5 + 6 + 4 = ⟦20⟧', 'J’additionne les effectifs.'], ['somme : 1 × 2 + 2 × 3 + 3 × 5 + 4 × 6 + 5 × 4 = ⟦67⟧', 'Je multiplie chaque note par son effectif, puis j’additionne.'], ['moyenne : 67 ÷ 20 = ⟦3,35⟧', 'Je divise la somme par l’effectif total.'], ['contrôle : 3,35 est entre ⟦1⟧ et 5', 'Une moyenne est toujours comprise entre la plus petite et la plus grande valeur.']], verif: '3,35 × 20 = 67 ✓', rep: 'La note moyenne est de 3,35.', go: ['e2'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c2e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  // p1 : les commandes d’un café, effectifs sur 25 commandes
  const E1 = [10, 7, 5, 2, 1], N25 = sum(E1), S25 = sum(E1.map((n, i) => n * (i + 1)));
  chk(N25 === 25 && E1[1] * 100 / 25 === 28 && (E1[2] + E1[3] + E1[4]) * 100 / 25 === 32 && S25 === 52 && 52 / 25 === 2.08, 'c2 p1');
  // p2 : deux caisses
  const WB = [6, 3, 9, 4, 8, 5, 2, 7, 5, 4, 10], sB = stats(WB), BV = [3, 4, 5, 6, 8];
  chk(sB.s.join() === '2,3,4,4,5,5,6,7,8,9,10' && sB.md === 5 && sB.q1 === 4 && sB.q3 === 8 && sB.q3 - sB.q1 === 4 && sB.s[10] - sB.s[0] === 8 && BV[4] - BV[0] === 5 && BV[3] - BV[1] === 2 && 2 < 4, 'c2 p2');
  // pd : deux produits notés de 1 à 5 par 40 clients
  const PA = [2, 4, 4, 20, 10], PB2 = [8, 2, 2, 8, 20], mA = sum(PA.map((n, i) => n * (i + 1))) / 40, mB = sum(PB2.map((n, i) => n * (i + 1))) / 40;
  chk(sum(PA) === 40 && sum(PB2) === 40 && mA === 3.8 && mB === 3.75 && (PA[3] + PA[4]) / 40 === .75 && (PB2[3] + PB2[4]) / 40 === .7 && mA > mB && (PA[3] + PA[4]) / 40 >= .75 && (PB2[3] + PB2[4]) / 40 < .75, 'c2 pd');
  const tabE = (e, lab) => tab([lab, '1', '2', '3', '4', '5'], [['Effectif', ...e.map(String)]]);
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 1, comps: ['app', 'rea'], titre: 'Les commandes du café',
      intro: `<p>Un café (inventé) a relevé, sur ${H('25 commandes')}, le nombre de boissons par commande.</p>${tabE(E1, 'Boissons par commande')}`,
      qs: [Q('a.', 'Vérifie que l’effectif total est 25.', '10 + 7 + 5 + 2 + 1 = 25', 25, { w: 22, lab: 'effectif total :', lines: 1 }), Q('b.', 'Calcule la fréquence des commandes de 2 boissons, en pourcentage.', '7 ÷ 25 = 0,28 = 28 %', 28, { w: 22, lab: 'fréquence :', lines: 1 }), Q('c.', 'Calcule le pourcentage de commandes d’au moins 3 boissons.', '(5 + 2 + 1) ÷ 25 = 8 ÷ 25 = 0,32 = 32 %', 32, { w: 22, lab: 'pourcentage :', lines: 1 }), Q('d.', 'Calcule le nombre moyen de boissons par commande.', '(10 × 1 + 7 × 2 + 5 × 3 + 2 × 4 + 1 × 5) ÷ 25 = 52 ÷ 25 = 2,08', 2.08, { w: 22, lab: 'moyenne :', lines: 1 })],
      err: { 1: [{ v: .28, m: '0,28 est la fréquence en nombre décimal. On demande un pourcentage : multiplie par 100.' }, { v: 7, m: '7 est l’effectif. Divise-le par l’effectif total, puis passe en pourcentage.' }], 3: [{ v: 52 / 5, m: 'Tu as divisé par 5, le nombre de valeurs différentes. Divise par l’effectif total, 25.' }] },
      hints: ['Additionne les cinq effectifs.', 'Fréquence = effectif ÷ effectif total, puis × 100 pour un pourcentage.', '« Au moins 3 boissons » : additionne les effectifs de 3, 4 et 5 boissons.', 'Multiplie chaque nombre de boissons par son effectif, additionne, puis divise par 25.'], pouce: 'Fréquence : 7 ÷ 25. Moyenne : (somme des valeur × effectif) ÷ 25.',
      det: ['10 + 7 + 5 + 2 + 1 = 25 commandes.', '7 ÷ 25 = 0,28, soit 28 %.', '5 + 2 + 1 = 8 commandes ; 8 ÷ 25 = 0,32, soit 32 %.', '10 + 14 + 15 + 8 + 5 = 52 ; 52 ÷ 25 = 2,08 boissons.'], corr: 'a. 25. b. 28 %. c. 32 %. d. 2,08.' }),
    PB({ id: 'p2', etape: 3, lc: 4, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Commence par ranger les 11 temps de la caisse A dans l’ordre croissant : tout le reste en dépend.', autravail: { comp: 'val', txt: 'comparer deux caisses avec des indicateurs, pour décider où mettre un(e) employé(e) de renfort.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Les deux caisses',
      intro: `<p>Un magasin (inventé) compare le temps d’attente de ses deux caisses. Pour la ${H('caisse A')}, on a relevé 11 temps, en minutes : <b>${WB.join(' ; ')}</b>. Pour la ${H('caisse B')}, on connaît : minimum 3, Q1 = 4, médiane 5, Q3 = 6, maximum 8. Règle du magasin : on renforce la caisse dont la ${H('médiane est la plus grande')} ; en cas d’égalité, celle dont l’${H('écart interquartile est le plus grand')}.</p>`,
      qs: [Q('a.', 'Range les temps de la caisse A dans l’ordre croissant et donne la médiane.', '2 ; 3 ; 4 ; 4 ; 5 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10 : la 6e valeur est 5', 5, { w: 22, lab: 'médiane A :' }), Q('b.', 'Donne Q1 et Q3 de la caisse A (réponse Q1 puis Q3).', 'Q1 : rang 3 → 4 ; Q3 : rang 9 → 8', null, { lines: 2 }), Q('c.', 'Calcule l’écart interquartile de la caisse A, puis celui de la caisse B.', 'A : 8 − 4 = 4 ; B : 6 − 4 = 2', null, { lines: 2 }), Q('d.', 'Calcule l’étendue de la caisse A, puis celle de la caisse B.', 'A : 10 − 2 = 8 ; B : 8 − 3 = 5', null, { lines: 2 }), BQ('e.', 'Quelle caisse le magasin doit-il renforcer ? Justifier avec la règle.', 'val', 'Les deux médianes sont égales (5 min). L’écart interquartile de A (4) est plus grand que celui de B (2) : on renforce la caisse A.', null, { lines: 3 })],
      err: { 0: [{ v: rnd(sum(WB) / 11, 1), m: 'C’est la moyenne. La médiane est la valeur du milieu de la série rangée.' }] },
      hints: ['Range les valeurs : la plus petite est 2, la plus grande est 10.', 'Q1 : rang 11 ÷ 4 = 2,75, donc le 3e. Q3 : 3 × 11 ÷ 4 = 8,25, donc le 9e.', 'Écart interquartile = Q3 − Q1.', 'Étendue = maximum − minimum.', 'Compare d’abord les médianes, puis les écarts interquartiles si elles sont égales.'], pouce: 'Médiane A : 6e valeur rangée. Écart A : Q3 − Q1.',
      det: ['Rangée : 2 ; 3 ; 4 ; 4 ; 5 ; 5 ; 6 ; 7 ; 8 ; 9 ; 10. L’effectif est 11 : la médiane est la 6e valeur, 5 min.', 'Q1 : 11 ÷ 4 = 2,75, rang 3 : 4 min. Q3 : 3 × 11 ÷ 4 = 8,25, rang 9 : 8 min.', 'Caisse A : 8 − 4 = 4 min. Caisse B : 6 − 4 = 2 min.', 'Caisse A : 10 − 2 = 8 min. Caisse B : 8 − 3 = 5 min.', 'Médianes égales (5 min). Écart interquartile : 4 pour A, 2 pour B. A est la moins régulière : on renforce la caisse A.'], corr: 'a. 5 min. b. Q1 = 4 ; Q3 = 8. c. 4 et 2. d. 8 et 5. e. La caisse A.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 2, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Calcule les deux moyennes, puis les deux pourcentages, puis décide avec la règle de l’enseigne.', autravail: { comp: 'val', txt: 'choisir le produit à mettre en avant à partir des avis des clients.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel produit mettre en tête de gondole ?',
      intro: `<p>Une enseigne (inventée) hésite entre deux produits, ${H('A')} et ${H('B')}, notés de 1 à 5 par 40 clients chacun.</p>${tabE(PA, 'Note du produit A')}${tabE(PB2, 'Note du produit B')}<p>Règle de l’enseigne : on garde le produit qui a la ${H('moyenne la plus élevée')}, à condition qu’${H('au moins 75 % des notes soient 4 ou 5')}.</p>`,
      qs: [BQ('1', 'Calculer la note moyenne du produit A.', 'rea', '(2 × 1 + 4 × 2 + 4 × 3 + 20 × 4 + 10 × 5) ÷ 40 = 152 ÷ 40 = 3,8', 3.8, { w: 22 }), BQ('2', 'Calculer la note moyenne du produit B.', 'rea', '(8 × 1 + 2 × 2 + 2 × 3 + 8 × 4 + 20 × 5) ÷ 40 = 150 ÷ 40 = 3,75', 3.75, { w: 22 }), BQ('3', 'Calculer le pourcentage de notes 4 ou 5 pour le produit A.', 'rea', '(20 + 10) ÷ 40 = 0,75 = 75 %', 75, { w: 22 }), BQ('4', 'Calculer le pourcentage de notes 4 ou 5 pour le produit B.', 'rea', '(8 + 20) ÷ 40 = 0,70 = 70 %', 70, { w: 22 }), BQ('5', 'Quel produit l’enseigne garde-t-elle ? Justifier avec les deux conditions de la règle.', 'val', 'A : moyenne 3,8 > 3,75 et 75 % ≥ 75 %. B ne respecte pas la condition des 75 % (70 %). L’enseigne garde A.', null, { lines: 3 })],
      err: { 0: [{ v: 152 / 5, m: 'Tu as divisé par 5. Divise la somme par l’effectif total, 40.' }], 2: [{ v: 30, m: '30 est l’effectif. Divise-le par 40, puis passe en pourcentage.' }] },
      hints: ['Multiplie chaque note par son effectif, additionne, puis divise par 40.', 'Fais de même pour le produit B.', 'Notes 4 ou 5 : additionne les deux effectifs, puis divise par 40.', 'Même calcul pour B.', 'Vérifie les deux conditions pour chaque produit.'], pouce: 'Moyenne = (somme note × effectif) ÷ 40. Part des 4 ou 5 : (effectif 4 + effectif 5) ÷ 40.',
      det: ['2 + 8 + 12 + 80 + 50 = 152 ; 152 ÷ 40 = 3,8.', '8 + 4 + 6 + 32 + 100 = 150 ; 150 ÷ 40 = 3,75.', '20 + 10 = 30 ; 30 ÷ 40 = 0,75 = 75 %.', '8 + 20 = 28 ; 28 ÷ 40 = 0,70 = 70 %.', 'A : moyenne 3,8 supérieure à celle de B (3,75) et 75 % de notes 4 ou 5 (condition respectée). B : seulement 70 %, donc B est écarté. L’enseigne garde A.'], corr: '1. 3,8. 2. 3,75. 3. 75 %. 4. 70 %. 5. Le produit A.' })];

  c.bilan = [['Je sais calculer un effectif total et une fréquence en pourcentage.', ['e1', 'p1']], ['Je sais calculer une moyenne, avec ou sans effectifs.', ['e2', 'pd']], ['Je sais trouver la médiane et les quartiles d’une série.', ['e3', 'p2']], ['Je sais calculer une étendue et un écart interquartile, et lire une boîte à moustaches.', ['e4', 'p2']]];
  c.fiche = {
    essentiel: ['<b>Effectif</b> : nombre de fois où une valeur apparaît. <b>Fréquence</b> = effectif ÷ effectif total (× 100 pour un pourcentage).', '<b>Moyenne</b> = somme des valeurs ÷ nombre de valeurs. Avec effectifs : (n₁x₁ + n₂x₂ + …) ÷ N.', '<b>Médiane</b> : valeur du milieu de la série rangée (moyenne des deux valeurs du milieu si N est pair).', '<b>Q1</b> : rang N ÷ 4 arrondi au rang supérieur. <b>Q3</b> : rang 3N ÷ 4 arrondi au rang supérieur.', '<b>Étendue</b> = max − min. <b>Écart interquartile</b> = Q3 − Q1. Boîte : de Q1 à Q3, trait épais à la médiane.'],
    methode: ['Je range toujours la série dans l’ordre croissant avant la médiane et les quartiles.', 'Avec des effectifs : je multiplie chaque valeur par son effectif, j’additionne, je divise par l’effectif total.', 'Je compare deux séries avec la médiane (le centre) et l’écart interquartile (la régularité).', 'Je vérifie : une moyenne est entre le minimum et le maximum ; la somme des fréquences fait 100 %.'],
    exemple: `<p>Temps rangés : 2 ; 3 ; 3 ; 4 ; 4 ; 5 ; 5 ; 6 ; 7 ; 8 ; 9 (N = 11). Médiane : 6e valeur = 5. Q1 : rang 3 = 3. Q3 : rang 9 = 7.</p><p>Écart interquartile : 7 − 3 = 4. Étendue : 9 − 2 = 7.</p>`,
    pieges: ['Chercher la médiane sans avoir rangé la série.', 'Diviser par le nombre de valeurs différentes au lieu de l’effectif total.', 'Confondre moyenne et médiane.', 'Confondre étendue (max − min) et écart interquartile (Q3 − Q1).'],
    flash: [['Effectif total ? 4 ; 7 ; 9', '20'], ['Moyenne de 12 ; 15 ; 18 ; 15 ?', '15'], ['Médiane de 3 ; 9 ; 4 ; 7 ; 5 ?', '5'], ['Q1 = 12 ; Q3 = 20 : écart interquartile ?', '8']]
  };
  chk(rnd(sum(WA) / 11, 1) === 5.1 && Math.ceil(11 / 4) === 3 && 20 - 12 === 8 && 4 + 7 + 9 === 20, 'c2 fiche');
  c.words = require('./gl3')('c2');
  return c;
};
