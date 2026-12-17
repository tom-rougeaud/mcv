/* Chapitre 5 · Suites numériques — Maths et MCV 1re Bac Pro (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020).
   Auteur : Tom Rougeaud · code écrit avec l’aide de Claude Opus 5.5 (Anthropic) · licence CC BY-NC 4.0.
   Fil rouge : la box « Bougies du mois » de l’Atelier Mia. Enseignes, prix et clients sont inventés ; tous les nombres sont vérifiés par chk.
   Les indices et puissances sont écrits en KaTeX (\( … \)) dans les textes ; dans les dessins SVG, avec <tspan>. */
'use strict';
const K = require('./kit3e');
const { H, FM, M, R, Q, BQ, PB, S, T, Rc, st, SN, MCVP } = K;
const { MCVG } = require('../shared/gens.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;
const BLUE = MCVP.BLUE, RED = MCVP.RED, GRN = MCVP.GRN, ORG = MCVP.ORG, INK = MCVP.INK;
const u_ = k => M(`u_{${k}}`), v_ = k => M(`v_{${k}}`);                                  // terme indicé en KaTeX
const sb = k => `<tspan baseline-shift="sub" font-size="72%">${k}</tspan>`;               // indice dans un dessin
const sp = k => `<tspan baseline-shift="super" font-size="72%">${k}</tspan>`;             // exposant dans un dessin

module.exports = function (chk) {
  const c = { id: 'c5', n: 5, col: 'algo', icone: '🪜', dom: 'Algèbre-analyse · suites numériques', titre: 'Suites numériques', sous: 'Prévoir mois après mois' };
  c.parties = [{ t: 'Générer une suite, sens de variation', n: [1] }, { t: 'Suites arithmétiques et géométriques', n: [2, 3] }, { t: 'Somme des premiers termes', n: [4] }];
  c.travail = { question: `La box « Bougies du mois » de l’Atelier Mia compte ${H('120 abonnés')} au lancement et en gagne ${H('15 par mois')}. Combien d’abonnés au bout d’un an ? Et combien de box l’atelier aura-t-il envoyées en tout pendant ces 12 mois ? Une suite range ces nombres mois après mois ; leur somme répond à la deuxième question.` };
  c.objectifs = ['Je saurai calculer les termes d’une suite et étudier son sens de variation.', 'Je saurai reconnaître et utiliser une suite arithmétique.', 'Je saurai reconnaître et utiliser une suite géométrique.', 'Je saurai calculer la somme des premiers termes d’une suite arithmétique ou géométrique.'];
  c.saisMid = true; /* « Je fais le point » juste après le 2e problème : évite une page presque vide */
  c.mtEnd = true;
  c.depart = 'c5';

  /* ---------- données du fil rouge ---------- */
  const u = n => 120 + 15 * n, v = n => 500 * Math.pow(1.1, n);
  chk(u(1) === 135 && u(4) === 180 && u(8) === 240 && u(10) === 270 && u(12) === 300 && u(11) === 285, 'c5 fil rouge');
  chk(rnd(v(1), 2) === 550 && rnd(v(2), 2) === 605 && rnd(v(3), 2) === 665.5 && rnd(v(8), 2) === 1071.79, 'c5 suite géométrique');
  chk(rnd(v(1) - v(0), 2) === 50 && rnd(v(4) - v(3), 2) === 66.55 && rnd(v(8) - v(7), 2) === 97.44, 'c5 écarts géométriques');
  const us = [...Array(12).keys()].map(u), Ssum = us.reduce((a, b) => a + b, 0);
  chk(Ssum === 2430 && u(0) + u(11) === 405 && 12 * 405 / 2 === 2430, 'c5 somme arithmétique');
  chk([0, 1, 2, 3, 4, 5].reduce((a, k) => a + 100 * 2 ** k, 0) === 6300 && 100 * (1 - 2 ** 6) / (1 - 2) === 6300, 'c5 somme géométrique');
  chk(50 + 4 * 5 === 70 && 30 + 10 * 4 === 70 && 82 - 90 === -8 && 200 * 3 ** 2 === 1800 && rnd(1 - .05, 2) === .95 && 10 * (5 + 50) / 2 === 275 && 3 * (1 - 2 ** 4) / (1 - 2) === 45, 'c5 à moi');

  /* ---------- méthodes visuelles ---------- */
  // 1. générer une suite : cases et flèches + 15, puis le signe de la différence
  const bxX = i => 60 + i * 106;
  const bx = (i, val) => Rc(bxX(i), 64, 88, 46, { c: i ? 'k2' : 'k', rx: 8 }) + T(bxX(i) + 44, 94, val, { fs: 17, c: i ? 'tx' : 'tw' }) + T(bxX(i) + 44, 54, `u${sb(i)}`, { fs: 15, c: 'ts' });
  const arc = i => `<path d="M${bxX(i) + 60} 114 Q${bxX(i) + 97} 146 ${bxX(i) + 134} 114" fill="none" stroke="${GRN}" stroke-width="2.4"/><polygon points="${bxX(i) + 134},114 ${bxX(i) + 125},118 ${bxX(i) + 131},125" fill="${GRN}"/>` + T(bxX(i) + 97, 156, '+ 15', { fs: 14, fill: GRN, c: '' });
  const gen = S(600, 262, st(1, SN(1, 24, 88) + [0, 1, 2, 3, 4].map(i => bx(i, String(u(i)))).join('') + T(320, 24, `n : le rang (le mois) · u${sb('n')} : le terme (les abonnés)`, { fs: 14, c: 'ts' }))
    + st(2, SN(2, 24, 150) + [0, 1, 2, 3].map(arc).join('') + T(320, 180, `de proche en proche : u${sb('n+1')} = u${sb('n')} + 15`, { fs: 15, c: 'kt' }))
    + st(3, SN(3, 24, 212) + T(320, 216, `par une formule : u${sb('n')} = 120 + 15n, donc u${sb(10)} = 270`, { fs: 15, c: 'kt' }))
    + st(4, SN(4, 24, 246) + T(320, 250, `u${sb('n+1')} − u${sb('n')} = 15 > 0 : la suite est croissante`, { fs: 15, c: 'kt' })),
  'Les termes 120, 135, 150, 165, 180 : on ajoute 15 chaque mois ; la différence est positive, la suite est croissante');

  // 2. suite arithmétique : points alignés, marches de + 15
  const g2 = MCVP.plot({ W: 600, H: 290, x: [0, 8, 1], y: [100, 260, 20], ml: 52, mt: 18, mb: 34, xl: 'mois n', yl: 'abonnés', fine: true, lab: 'Suite arithmétique : u de rang n = 120 + 15n' });
  let stairs = ''; for (let n = 0; n < 8; n++) stairs += g2.seg(n, u(n), n + 1, u(n), { stroke: '#545B7A', dash: '4 3', w: 1.6 }) + g2.seg(n + 1, u(n), n + 1, u(n + 1), { stroke: GRN, w: 2.6 });
  const ari = S(600, 290, st(1, g2.base + g2.pts([0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, u(n)]), { r: 5.5, fill: BLUE }))
    + st(2, stairs + g2.txt(1, 126, '+ 15', { dx: 8, a: 'start', fill: GRN, cls: '', fs: 13 }))
    + st(3, g2.line(15, 120, { stroke: RED, w: 1.8, dash: '8 5' }) + g2.txt(0.2, 250, 'points alignés : même hausse chaque mois', { fs: 13, a: 'start' }))
    + st(4, g2.dot(8, 240, { r: 6.5, fill: '#F2D27A' }) + g2.txt(8, 240, `u${sb(8)} = 120 + 8 × 15 = 240`, { dx: -14, dy: -12, a: 'end' })),
  'Les points de la suite arithmétique sont alignés ; chaque marche monte de 15');

  // 3. suite géométrique : × 1,1, écarts qui grandissent
  const gG = MCVP.plot({ W: 600, H: 300, x: [0, 8, 1], y: [400, 1100, 100], ml: 56, mt: 18, mb: 34, xl: 'mois n', yl: 'abonnés', fine: true, lab: 'Suite géométrique : v de rang n = 500 × 1,1 puissance n' });
  let gaps = ''; for (const n of [0, 3, 7]) gaps += gG.seg(n + 1, v(n), n + 1, v(n + 1), { stroke: GRN, w: 2.8 }) + gG.seg(n, v(n), n + 1, v(n), { stroke: '#545B7A', dash: '4 3', w: 1.6 }) + gG.txt(n + 1, (v(n) + v(n + 1)) / 2, '+ ' + fr(rnd(v(n + 1) - v(n), 2)), n === 7 ? { dx: -8, dy: 22, a: 'end', fs: 12, fill: GRN, cls: '' } : { dx: 8, dy: 4, a: 'start', fs: 12, fill: GRN, cls: '' });
  const geo = S(600, 300, st(1, gG.base + gG.pts([0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => [n, v(n)]), { r: 5.5, fill: ORG }) + gG.txt(0.2, 1060, '× 1,1 chaque mois (+ 10 %)', { a: 'start', fs: 13 }))
    + st(2, gaps)
    + st(3, gG.seg(0, 500, 8, v(8), { stroke: RED, dash: '8 5', w: 1.8 }) + gG.txt(0.2, 1000, 'les points ne sont pas alignés :', { a: 'start', fs: 13 }) + gG.txt(0.2, 950, 'la hausse grandit chaque mois', { a: 'start', fs: 13 }))
    + st(4, gG.dot(8, v(8), { r: 6.5, fill: '#F2D27A' }) + gG.txt(0.2, 890, `v${sb(8)} = 500 × 1,1${sp(8)} ≈ 1 071,79`, { a: 'start', fs: 13 })),
  'Les points de la suite géométrique ne sont pas alignés : les écarts passent de 50 à 66,55 puis 97,44');

  // 4. somme des premiers termes : 12 mois de box, la liste et la même retournée forment un rectangle
  const bw = 38, x0s = 78, base = 262, ks = 190 / 405;
  let bars = '', rev = '';
  us.forEach((val, i) => { bars += `<rect x="${x0s + i * bw + 3}" y="${(base - val * ks).toFixed(1)}" width="${bw - 6}" height="${(val * ks).toFixed(1)}" fill="${BLUE}" opacity=".85"/>`; const w = us[11 - i]; rev += `<rect x="${x0s + i * bw + 3}" y="${(base - 405 * ks).toFixed(1)}" width="${bw - 6}" height="${(w * ks).toFixed(1)}" fill="${ORG}" opacity=".7"/>`; });
  const somme = S(600, 312, st(1, SN(1, 24, 240) + bars + `<line x1="${x0s}" y1="${base}" x2="${x0s + 12 * bw}" y2="${base}" stroke="${INK}" stroke-width="2"/>` + T(x0s + 3 + (bw - 6) / 2, base + 18, `u${sb(0)}`, { fs: 12, c: 'ts' }) + T(x0s + 11 * bw + 3 + (bw - 6) / 2, base + 18, `u${sb(11)}`, { fs: 12, c: 'ts' }) + T(300, 304, '12 termes : 120, 135, …, 285', { fs: 13, c: 'ts' }))
    + st(2, SN(2, 24, 120) + rev + T(300, 34, 'la même liste, retournée, posée au-dessus', { fs: 13, c: 'ts' }))
    + st(3, SN(3, 24, 64) + `<rect x="${x0s}" y="${(base - 405 * ks).toFixed(1)}" width="${12 * bw}" height="${(405 * ks).toFixed(1)}" fill="none" stroke="${RED}" stroke-width="3"/>` + T(x0s + 12 * bw + 8, (base - 202 * ks).toFixed(1), '405', { fs: 14, a: 'start', c: 'kt' }) + T(300, 56, '12 colonnes de 120 + 285 = 405 : 12 × 405 = 4 860, deux fois la somme', { fs: 13, c: 'kt' })),
  'Deux escaliers identiques, l’un retourné, forment un rectangle : la somme vaut la moitié de 12 fois 405, soit 2 430');

  c.notions = [
    { titre: 'Générer une suite, sens de variation', decouvre: { txt: `La box compte ${H('120 abonnés')} au mois 0, puis ${H('15 de plus')} chaque mois. Écris le nombre d’abonnés des mois 0 à 4. Comment trouver directement le mois 10 ? Le nombre d’abonnés monte-t-il toujours ?`, img: '' },
      methode: [`Je repère le rang n (le mois) et le terme ${u_('n')} (les abonnés) : ${u_(0)} = 120.`, `De proche en proche, j’ajoute 15 au terme précédent : ${u_(1)} = 135, ${u_(2)} = 150, ${u_(3)} = 165, ${u_(4)} = 180.`, `Par une formule, je calcule directement : ${M('u_n=120+15n')}, donc ${u_(10)} = 120 + 15 × 10 = 270.`, `Pour le sens de variation, j’étudie le signe de ${M('u_{n+1}-u_n')} = 15 : il est positif, la suite est croissante.`],
      vois: gen,
      solution: `<p>Les abonnés des mois 0 à 4 sont <b>120, 135, 150, 165 et 180</b>. Au mois 10, il y en a <b>270</b>.</p><p>La différence entre deux mois qui se suivent vaut toujours 15 : la suite est <b>croissante</b>.</p>`,
      retiens: `<p>Récurrence : ${FM(R`u_{n+1}=u_n+15`)} · Formule : ${FM(R`u_n=f(n)`)}</p><p>${FM(R`u_{n+1}-u_n\ge 0`)} pour tout n : suite <b>croissante</b>.</p><p>${FM(R`u_{n+1}-u_n\le 0`)} pour tout n : suite <b>décroissante</b>.</p>`,
      attention: `${M('u_{n+1}')} est le terme qui suit ${u_('n')} ; ${M('u_n+1')} est ${u_('n')} augmenté de 1. Ce ne sont pas les mêmes nombres.`,
      amoi: [[`${M('u_n=50+4n')}. Calcule ${u_(5)}.`, `${u_(5)} = 50 + 4 × 5 = 70`], [`${M('v_n=200-3n')}. Quel est le sens de variation ?`, `${M('v_{n+1}-v_n')} = − 3 < 0 : décroissante`]] },
    { titre: 'Les suites arithmétiques', decouvre: { txt: `Les abonnés augmentent toujours de ${H('15')} chaque mois. Que remarques-tu quand tu places les points (n ; ${u_('n')}) dans un repère ?`, img: '' },
      methode: ['Je vérifie que l’écart entre deux termes est toujours le même : 135 − 120 = 15, 150 − 135 = 15. La raison est r = 15.', `J’écris le terme général : ${M('u_n=u_0+n\\times r')} = 120 + 15n.`, `Je calcule un terme éloigné : ${u_(8)} = 120 + 8 × 15 = 240.`, 'Je lis le sens de variation sur le signe de r : r = 15 est positive, la suite est croissante. Les points sont alignés.'],
      vois: ari,
      solution: `<p>Les points sont <b>alignés</b> : chaque mois ajoute la même hausse de 15. Au mois 8, il y a <b>240 abonnés</b>.</p><p>Un stock de 480 cartons qui baisse de 35 par semaine a pour raison r = − 35 : ${u_(4)} = 480 − 4 × 35 = <b>340</b>. Cette suite est décroissante.</p>`,
      retiens: `<p>${FM(R`u_{n+1}=u_n+r \qquad u_n=u_0+n\times r`)}</p><p>Raison : ${FM(R`r=u_{n+1}-u_n`)}. r &gt; 0 : croissante ; r &lt; 0 : décroissante.</p>`,
      attention: `Dans ${M('u_0+n\\times r')}, on multiplie n par r avant d’ajouter ${u_(0)}. On ne calcule pas (${u_(0)} + n) × r.`,
      amoi: [[`${u_(0)} = 30 et r = 4. Calcule ${u_(10)}.`, '30 + 10 × 4 = 70'], ['Les termes 90 ; 82 ; 74 forment une suite arithmétique. Quelle est la raison ?', 'r = 82 − 90 = − 8']] },
    { titre: 'Les suites géométriques', decouvre: { txt: `Le compte de la boutique compte ${H('500 abonnés')} et en gagne ${H('10 %')} chaque mois. Les hausses sont-elles toujours les mêmes ? Que deviennent les points dans un repère ?`, img: '' },
      methode: ['Je transforme le pourcentage en multiplicateur : + 10 %, c’est × (1 + 10 ÷ 100) = × 1,1. La raison est q = 1,1.', `De proche en proche, je multiplie par q : ${v_(1)} = 500 × 1,1 = 550 ; ${v_(2)} = 550 × 1,1 = 605.`, `J’écris le terme général : ${M('v_n=v_0\\times q^n')} = 500 × 1,1ⁿ. Donc ${v_(8)} = 500 × 1,1⁸ ≈ 1 071,79.`, 'Je lis le sens de variation : q = 1,1 est plus grand que 1 et le premier terme est positif, la suite est croissante. Les hausses grandissent : les points ne sont pas alignés.'],
      vois: geo,
      solution: `<p>Les hausses ne sont pas les mêmes : + 50, puis + 55, puis + 60,50… Les points <b>ne sont pas alignés</b>. Au mois 8, le compte a environ <b>1 072 abonnés</b>.</p><p>Une baisse de 20 % par mois correspond à q = 1 − 0,20 = <b>0,8</b> : la suite est décroissante.</p>`,
      retiens: `<p>${FM(R`v_{n+1}=v_n\times q \qquad v_n=v_0\times q^n`)}</p><p>Raison : ${FM(R`q=\dfrac{v_{n+1}}{v_n}`)}. Hausse de t % : ${FM(R`q=1+\dfrac{t}{100}`)}</p><p>Premier terme positif : q &gt; 1, croissante ; 0 &lt; q &lt; 1, décroissante.</p>`,
      attention: 'Une hausse de 10 % donne q = 1,1, pas q = 10 ni q = 0,1. Et on élève q à la puissance n : on ne multiplie pas q par n.',
      amoi: [[`${v_(0)} = 200 et q = 3. Calcule ${v_(2)}.`, '200 × 3² = 1 800'], ['Une valeur baisse de 5 % par an. Quelle est la raison q ?', 'q = 1 − 0,05 = 0,95']] },
    { titre: 'La somme des premiers termes', decouvre: { txt: `La box envoie ${H('120 colis')} le mois 0, puis ${H('15 de plus')} chaque mois. Combien de colis en tout pendant ${H('12 mois')} ?`, img: '' },
      methode: [`Je compte les termes : de ${u_(0)} à ${u_(11)}, il y en a 12. Le dernier est ${u_(11)} = 120 + 11 × 15 = 285.`, 'J’écris la liste à l’endroit, puis à l’envers : chaque colonne vaut 120 + 285 = 405.', 'Suite arithmétique : somme = nombre de termes × (premier + dernier) ÷ 2 = 12 × 405 ÷ 2 = 2 430.', `Suite géométrique de raison q : somme = premier terme × ${M('\\dfrac{1-q^N}{1-q}')}, N étant le nombre de termes. Je contrôle avec un tableur (=SOMME).`],
      vois: somme,
      solution: `<p>En 12 mois, la box envoie <b>2 430 colis</b>.</p><p>Pour une suite géométrique : 100 ; 200 ; 400 ; 800 ; 1 600 ; 3 200 (q = 2, 6 termes). Somme = ${M('100\\times\\dfrac{1-2^6}{1-2}')} = <b>6 300</b>, comme en les additionnant un par un.</p>`,
      retiens: `<p>Arithmétique : ${FM(R`S=\dfrac{N\times(\text{premier}+\text{dernier})}{2}`)}</p><p>Géométrique (q ≠ 1) : ${FM(R`S=\text{premier}\times\dfrac{1-q^N}{1-q}`)}</p><p>N : le nombre de termes additionnés.</p>`,
      attention: `Compte bien les termes : de ${u_(0)} à ${u_(11)}, il y en a 12, pas 11. Dans la formule géométrique, l’exposant N est ce nombre de termes.`,
      amoi: [['10 termes ; premier 5 ; dernier 50. Somme ?', '10 × 55 ÷ 2 = 275'], ['Suite géométrique : premier terme 3, q = 2, 4 termes. Somme ?', `${M('3\\times\\dfrac{1-2^4}{1-2}')} = 45`]] }];

  c.mots = [['suite', `liste de nombres numérotés ${u_(0)}, ${u_(1)}, ${u_(2)}…`, 'Le nombre d’abonnés forme une suite.'], ['rang', 'numéro n d’un terme', `Le terme de rang 3 est ${u_(3)}.`], ['terme', `nombre ${u_('n')} de la suite`, `Le terme ${u_(3)} vaut 165.`], ['récurrence', 'calcul d’un terme à partir du précédent', `Par récurrence, ${M('u_{n+1}=u_n+15')}.`], ['sens de variation', 'la suite monte (croissante) ou descend (décroissante)', 'Le stock de cartons est une suite décroissante.'], ['suite arithmétique', 'on ajoute toujours la même raison r', 'Les abonnés de la box suivent une suite arithmétique.'], ['suite géométrique', 'on multiplie toujours par la même raison q', 'Une hausse de 10 % par mois donne une suite géométrique.'], ['raison', 'nombre ajouté (r) ou multiplicateur (q) à chaque étape', 'La raison de la suite est 15.'], ['somme des termes', 'total des premiers termes d’une suite', 'La somme des 12 premiers termes est 2 430.']];

  /* ---------- exercices résolus ---------- */
  const g = n => 200 * Math.pow(1.1, n);
  chk(u(10) === 270 && (300 - 120) / 15 === 12, 'c5 résolu 1');
  chk(rnd(g(3), 2) === 266.2 && rnd(200 * (1 - Math.pow(1.1, 4)) / (1 - 1.1), 2) === 928.2 && rnd(g(0) + g(1) + g(2) + g(3), 2) === 928.2, 'c5 résolu 2');
  c.resolus = [
    { titre: 'Une suite arithmétique : prévoir les abonnés', outil: '🧮 calculatrice', enonce: `La box a ${H('120 abonnés')} au mois 0 et en gagne ${H('15 par mois')}. Calcule ${u_(1)}, écris le terme de rang n, calcule ${u_(10)}, donne le sens de variation puis trouve le mois où la box atteint 300 abonnés.`,
      rows: [[`${u_(1)} = 120 + 15 = <b class="nw">135</b>`, 'J’ajoute la raison r = 15.'], [`${M('u_n=120+15n')} ; ${u_(10)} = <b class="nw">270</b>`, `Suite arithmétique : ${M('u_0+n\\times r')}.`], ['r = 15 &gt; 0 : suite <b class="nw">croissante</b>', 'Le signe de la raison donne le sens.'], ['120 + 15n = 300 ⇔ 15n = 180 ⇔ <b class="nw">n = 12</b>', 'Je résous une équation du premier degré.']], verif: `${u_(12)} = 120 + 12 × 15 = 300 ✓.`, rep: `${u_(10)} = 270 abonnés ; la suite est croissante ; la box atteint 300 abonnés au mois 12.`, go: ['e1', 'e2'] },
    { titre: 'À toi : une suite géométrique et sa somme', outil: '🧮 calculatrice', enonce: `La boutique en ligne de Mia vend ${H('200 bougies')} au mois 0. Ses ventes augmentent de ${H('10 % par mois')}. On note ${v_('n')} les ventes du mois n. Calcule ${v_(3)} et le total des ventes des mois 0 à 3.`, trous: [0, 1, 2, 3],
      rows: [['q = 1 + 10 ÷ 100 = ⟦1,1⟧', 'Une hausse de 10 % multiplie par 1,1.'], [`${v_(3)} = 200 × 1,1³ = ⟦266,2⟧`, `Terme général : ${M('v_0\\times q^n')}.`], [`Somme = ${M('200\\times\\dfrac{1-1{,}1^4}{1-1{,}1}')} = ⟦928,2⟧`, `Quatre termes : de ${v_(0)} à ${v_(3)}.`], ['q = 1,1 &gt; 1 : la suite est ⟦croissante⟧', 'Sens de variation d’une suite géométrique.']], verif: '200 + 220 + 242 + 266,2 = 928,2 ✓.', rep: `Au mois 3, Mia prévoit ${v_(3)} = 266,2, soit environ 266 bougies ; sur les mois 0 à 3, environ 928 bougies au total.`, go: ['e3', 'e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c5e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  const s = n => 480 - 35 * n;
  chk(s(1) === 445 && s(4) === 340 && s(10) === 130 && s(11) === 95, 'c5 p1');
  const ab = n => 2500 * Math.pow(1.08, n);
  chk(rnd(ab(1), 2) === 2700 && rnd(ab(2), 2) === 2916 && Math.round(ab(6)) === 3967, 'c5 p2');
  const loy = n => 400 + 15 * (n - 1), SB = 380 * (1 - Math.pow(1.04, 12)) / (1 - 1.04);
  chk(loy(12) === 565 && [...Array(12).keys()].reduce((a, k) => a + loy(k + 1), 0) === 5790 && 12 * (400 + 565) / 2 === 5790 && rnd(SB, 2) === 5709.81 && 5790 - rnd(SB, 2) > 80, 'c5 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 2, comps: ['app', 'rea'], titre: 'Le stock de cartons', intro: `<p>La boutique a un stock de ${H('480 cartons')} d’expédition. Elle en utilise ${H('35 par semaine')}. On note ${u_('n')} le stock au bout de n semaines (${u_(0)} = 480).</p>`,
      qs: [Q('a.', `Calcule ${u_(1)}.`, '480 − 35 = 445', 445, { w: 24 }), Q('b.', 'Donne la raison r de cette suite arithmétique (avec son signe).', 'r = − 35 : la suite est décroissante', -35, { w: 24 }), Q('c.', `Calcule ${u_(4)} avec le terme de rang n.`, '480 + 4 × (− 35) = 340', 340, { w: 24 }), Q('d.', 'Au bout de combien de semaines le stock passe-t-il sous 100 cartons ?', 'au rang 10 : 130 cartons ; au rang 11 : 95 cartons : au bout de 11 semaines', 11, { w: 24 })],
      err: { 1: [{ v: 35, m: 'Le stock diminue : la raison est négative.' }], 2: [{ v: 620, m: 'Le stock baisse : on enlève 35 à chaque semaine.' }], 3: [{ v: 10, m: 'Au bout de 10 semaines, il reste 130 cartons : encore plus de 100.' }] },
      hints: ['Chaque semaine, on enlève 35 cartons.', `${M('u_n=480-35n')}.`, `Calcule ${u_(10)} et ${u_(11)}, puis compare à 100.`], pouce: 'Le stock baisse de 35 par semaine : la raison vaut − 35.',
      det: ['480 − 35 = 445 cartons.', 'r = − 35 (on retire 35 chaque semaine).', `${u_(4)} = 480 + 4 × (− 35) = 480 − 140 = 340.`, `${u_(10)} = 480 − 350 = 130 ; ${u_(11)} = 480 − 385 = 95 &lt; 100 : 11 semaines.`], corr: 'a. 445. b. − 35 (suite décroissante). c. 340. d. 11 semaines.' }),
    PB({ id: 'p2', etape: 3, lc: 3, defi: 4, bulle: 'Ce cas se fait en 4 étapes. Transforme d’abord le pourcentage en multiplicateur : c’est la raison.', autravail: { comp: 'ana', txt: 'prévoir le nombre d’abonnés du compte d’une boutique sur un réseau social.' }, comps: ['ana', 'rea', 'val'], titre: 'Les abonnés du compte de la boutique',
      intro: `<p>Le compte de la boutique compte ${H('2 500 abonnés')} et gagne ${H('8 % d’abonnés par mois')}. On note ${v_('n')} le nombre d’abonnés au bout de n mois (${v_(0)} = 2 500).</p>`,
      qs: [Q('a.', 'Donne la raison q de cette suite géométrique.', '1 + 8 ÷ 100 = 1,08', 1.08, { w: 24, tol: .0006 }), Q('b.', `Calcule ${v_(1)}.`, '2 500 × 1,08 = 2 700', 2700, { w: 24 }), Q('c.', `Calcule ${v_(2)}.`, '2 700 × 1,08 = 2 916', 2916, { w: 24 }), Q('d.', `Calcule ${v_(6)}, arrondi à l’unité.`, '2 500 × 1,08⁶ ≈ 3 967', 3967, { w: 24, tol: .6 })],
      err: { 0: [{ v: 8, m: 'Une hausse de 8 % multiplie par 1,08.' }, { v: .08, m: 'Multiplier par 0,08 donnerait les 8 % seulement. Ajoute 1 : q = 1,08.' }], 2: [{ v: 2900, m: 'Tu as ajouté 200 comme le premier mois. La hausse est de 8 % du nouveau nombre.' }], 3: [{ v: 3700, m: 'Tu as ajouté 200 par mois (suite arithmétique). Ici, on multiplie par 1,08.' }] },
      hints: ['+ 8 % : on multiplie par 1 + 0,08.', `${M('v_2=v_1\\times q')}.`, `${M('v_6=2\\,500\\times1{,}08^6')} (touche ^ de la calculatrice).`], pouce: 'q = 1,08. Sur la calculatrice : 2500 × 1,08 ^ 6.',
      det: ['q = 1 + 8 ÷ 100 = 1,08.', '2 500 × 1,08 = 2 700.', '2 700 × 1,08 = 2 916.', '2 500 × 1,08⁶ = 2 500 × 1,586 874… ≈ 3 967,19, soit 3 967 abonnés.'], corr: 'a. 1,08. b. 2 700. c. 2 916. d. ≈ 3 967 abonnés.' }),
    PB({ id: 'pd', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une question de « vers le bac » : 5 étapes. Le contrat A est arithmétique, le contrat B géométrique : additionne les 12 loyers de chacun avant de conclure.', autravail: { comp: 'com', txt: 'comparer deux contrats de location sur une année et conseiller sa responsable.' }, comps: ['rea', 'ana', 'com'], titre: 'Louer une vitrine',
      intro: `<p>Pour louer une vitrine pendant 12 mois, deux contrats sont proposés.</p><p>Contrat A : ${H('400 € le 1er mois')}, puis ${H('15 € de plus chaque mois')}. On note ${u_('n')} le loyer A du mois n (${u_(1)} = 400).</p><p>Contrat B : ${H('380 € le 1er mois')}, puis ${H('+ 4 % chaque mois')}.</p>`,
      qs: [BQ('1', `Calculer le loyer A du 12e mois, ${u_(12)}.`, 'rea', '400 + 11 × 15 = 565 €', 565, { w: 26 }), BQ('2', 'Calculer le total des 12 loyers du contrat A.', 'rea', '12 × (400 + 565) ÷ 2 = 5 790 €', 5790, { w: 26 }), BQ('3', 'Donner la raison q de la suite des loyers B.', 'ana', 'q = 1 + 4 ÷ 100 = 1,04', 1.04, { w: 26, tol: .0006 }), BQ('4', 'Calculer le total des 12 loyers du contrat B, arrondi au centime.', 'rea', '380 × (1 − 1,04¹²) ÷ (1 − 1,04) ≈ 5 709,81 €', 5709.81, { w: 26 }), BQ('5', 'Justifier : quel contrat conseiller pour un an ?', 'com', 'Le contrat B : 5 709,81 € contre 5 790 € pour A, soit environ 80 € d’économie sur l’année.', null, { lines: 3 })],
      err: { 0: [{ v: 580, m: 'Du mois 1 au mois 12, on ajoute 15 € onze fois, pas douze.' }], 1: [{ v: 5880, m: 'Le dernier loyer est 565 € : 12 × (400 + 565) ÷ 2.' }], 2: [{ v: 4, m: 'Une hausse de 4 % multiplie par 1,04.' }], 3: [{ v: rnd(380 * Math.pow(1.04, 12), 2), m: 'Tu as calculé un seul loyer. Il faut la somme des 12 loyers.' }] },
      hints: ['Du mois 1 au mois 12, il y a 11 hausses de 15 €.', 'Somme arithmétique : nombre de termes × (premier + dernier) ÷ 2.', 'Somme géométrique : premier × (1 − q¹²) ÷ (1 − q).'], pouce: 'Contrat A : 12 loyers de 400 € à 565 €. Contrat B : premier terme 380, q = 1,04, 12 termes.',
      det: ['400 + 11 × 15 = 400 + 165 = 565 €.', '12 × (400 + 565) ÷ 2 = 12 × 965 ÷ 2 = 5 790 €.', 'q = 1 + 4 ÷ 100 = 1,04.', '380 × (1 − 1,04¹²) ÷ (1 − 1,04) = 380 × (− 0,601 032…) ÷ (− 0,04) ≈ 5 709,81 €.', '5 790 − 5 709,81 = 80,19 € : le contrat B coûte moins cher sur un an.'], corr: '1. 565 €. 2. 5 790 €. 3. 1,04. 4. ≈ 5 709,81 €. 5. Le contrat B, environ 80 € moins cher sur un an.' })];

  c.bilan = [['Je sais calculer les termes d’une suite et étudier son sens de variation.', ['e1']], ['Je sais reconnaître et utiliser une suite arithmétique.', ['e2', 'p1']], ['Je sais reconnaître et utiliser une suite géométrique.', ['e3', 'p2']], ['Je sais calculer la somme des premiers termes d’une suite.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: [`<b>Suite</b> : liste numérotée ${u_(0)}, ${u_(1)}, ${u_(2)}… On calcule un terme par récurrence (à partir du précédent) ou par une formule ${M('u_n=f(n)')}.`, `<b>Sens de variation</b> : ${M('u_{n+1}-u_n\\ge 0')} pour tout n, croissante ; ${M('u_{n+1}-u_n\\le 0')}, décroissante.`, `<b>Arithmétique</b> : on ajoute la raison r. ${M('u_n=u_0+n\\times r')}. r &gt; 0 : croissante.`, `<b>Géométrique</b> : on multiplie par la raison q. ${M('v_n=v_0\\times q^n')}. Hausse de t % : q = 1 + t ÷ 100.`, `<b>Somme</b> : arithmétique ${M('N\\times(\\text{premier}+\\text{dernier})\\div 2')} ; géométrique ${M('\\text{premier}\\times\\dfrac{1-q^N}{1-q}')}.`],
    methode: ['Je repère le premier terme et ce qui se passe à chaque étape : on ajoute (arithmétique) ou on multiplie (géométrique).', 'J’écris la raison : r = différence, q = quotient ou 1 + t ÷ 100.', 'J’écris le terme général et je remplace n par le rang demandé.', 'Pour un total, je compte les termes, puis j’applique la formule de la somme.'],
    exemple: `<p>Box : ${u_(0)} = 120, r = 15 : ${u_(10)} = 270 ; somme des 12 premiers termes = 2 430.</p><p>Compte : ${v_(0)} = 500, q = 1,1 : ${v_(8)} ≈ 1 071,79.</p>`,
    pieges: [`Confondre ${M('u_{n+1}')} et ${M('u_n+1')}.`, 'Écrire q = 0,1 ou q = 10 pour une hausse de 10 % (la raison est 1,1).', 'Multiplier q par n au lieu de l’élever à la puissance n.', 'Oublier de compter le terme de rang 0 dans le nombre de termes.'],
    flash: [[`${u_(0)} = 5, r = 3 : ${u_(2)} ?`, '11'], ['Hausse de 20 % : raison q ?', '1,2'], [`${v_(0)} = 10, q = 2 : ${v_(3)} ?`, '80'], ['6 termes, premier 1, dernier 11 : somme ?', '36']]
  };
  chk(5 + 2 * 3 === 11 && 1 + 20 / 100 === 1.2 && 10 * 2 ** 3 === 80 && 6 * (1 + 11) / 2 === 36, 'c5 fiche');
  c.words = require('./gl3')('c5');
  return c;
};
