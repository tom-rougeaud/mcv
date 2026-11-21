/* Chapitre 6 · Fluctuation et probabilités — Maths et MCV 2de Bac Pro (programme de seconde professionnelle, BOEN spécial n° 5 du 11 avril 2019 :
   fluctuation d’une fréquence sur des échantillons de taille fixée ; probabilité d’un événement en situation d’équiprobabilité).
   Les boutiques et les jeux sont inventés. Les échantillons des schémas sont simulés (graine fixe) et le texte est calculé sur ces tirages.
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H, FM, R, Q, BQ, PB, tab, S, T, Rc, st, SN } = K;
const { MCVG } = require('../shared/gens.js');
const { MCVP } = require('../shared/g1.js');
const fr = (x, d) => MCVG.fr(x, d), rnd = MCVG.rnd;

module.exports = function (chk) {
  const c = { id: 'c6', n: 6, col: 'donnees', icone: '🎲', dom: 'Statistique et probabilités', titre: 'Fluctuation et probabilités', sous: 'Fréquence, fluctuation d’échantillonnage, probabilité, événement contraire' };
  c.parties = [{ t: 'Fréquences et échantillons', n: [1, 2] }, { t: 'Probabilités', n: [3, 4] }];
  c.travail = { question: `Une boutique organise un jeu : ${H('1 client sur 5')} gagne un lot. Sur 50 clients, y aura-t-il toujours exactement 10 gagnants ? Tu sauras répondre avec les notions 2 et 3.` };
  c.objectifs = ['Je saurai calculer la fréquence d’un caractère dans un échantillon.', 'Je saurai expliquer que les fréquences changent d’un échantillon à l’autre.', 'Je saurai calculer la probabilité d’un événement quand toutes les issues ont la même chance.', 'Je saurai utiliser l’événement contraire et prévoir un nombre de cas.'];
  c.depart = 'c6';

  /* ---------- tirages simulés pour les schémas (graine fixe, résultats contrôlés) ---------- */
  const sim = (rg, n, p) => { let k = 0; for (let i = 0; i < n; i++) if (rg() < p) k++; return k; };
  const rangeOf = a => Math.max(...a) - Math.min(...a);
  let S2 = null;
  for (let seed = 1; seed < 4000 && !S2; seed++) {
    const rg = MCVG.rng(seed), A = Array.from({ length: 10 }, () => sim(rg, 20, .4)), B = Array.from({ length: 10 }, () => sim(rg, 100, .4));
    const fa = A.map(k => 5 * k), fb = B.map(k => k);
    if (rangeOf(fa) >= 30 && rangeOf(fa) <= 40 && rangeOf(fb) >= 8 && rangeOf(fb) <= 14 && Math.min(...fa) >= 15 && Math.max(...fa) <= 65 && Math.min(...fb) >= 30 && Math.max(...fb) <= 50) S2 = { seed, fa, fb };
  }
  let S4 = null;
  for (let seed = 1; seed < 8000 && !S4; seed++) {
    const rg = MCVG.rng(seed), k20 = sim(rg, 20, .2), k100 = sim(rg, 100, .2), k1000 = sim(rg, 1000, .2);
    const f20 = 100 * k20 / 20, f100 = k100, f1000 = k1000 / 10;
    if (Math.abs(f20 - 20) >= 8 && Math.abs(f100 - 20) >= 3 && Math.abs(f100 - 20) <= 6 && Math.abs(f1000 - 20) <= 1.5 && Number.isInteger(f1000 * 10)) S4 = { seed, f20, f100, f1000, k1000 };
  }
  chk(!!S2 && !!S4, 'c6 : graines de simulation introuvables');
  chk(rangeOf(S2.fb) < rangeOf(S2.fa), 'c6 notion 2 : la fluctuation doit diminuer avec n');
  chk(Math.abs(S4.f1000 - 20) < Math.abs(S4.f20 - 20), 'c6 notion 4 : la fréquence se rapproche de 0,2');

  /* ---------- contrôles des nombres du cours ---------- */
  chk(18 / 50 === .36 && 100 * 18 / 50 === 36 && 23 / 50 === .46 && 100 * 23 / 50 === 46 && 46 - 36 === 10, 'c6 notion 1');
  chk(rnd(8 / 40, 2) === .2 && 100 * 8 / 40 === 20 && 1 - .2 === .8 && rnd(.2 * 150, 6) === 30, 'c6 notion 3');
  chk(rnd(1 - .2, 2) === .8 && 100 - 20 === 80, 'c6 notion 4');

  /* ---------- méthodes visuelles ---------- */
  const P = MCVP, ty = (x1 = 384) => (n, y, a, b) => SN(n, x1, y) + T(x1 + 18, y - 3, a, { fs: 13, a: 'start', c: 'kt' }) + (b ? T(x1 + 18, y + 14, b, { fs: 12, a: 'start', w: 600, c: 'tx' }) : '');
  const grid = (cols, rows, cell, gap, x0, y0, hot) => { let s = ''; for (let i = 0; i < cols * rows; i++) { const cx = x0 + (i % cols) * (cell + gap), cy = y0 + Math.floor(i / cols) * (cell + gap); s += Rc(cx, cy, cell, cell, { c: i < hot ? 'k' : 'k2', rx: 3 }); } return s; };
  // 1. cinquante clients : dix-huit prennent un sac
  const fig1 = (() => { const t = ty(384);
    return S(600, 214, st(1, grid(10, 5, 28, 4, 18, 18, 18) + t(1, 34, 'effectif : 18 clients', 'les cases foncées prennent un sac'))
      + st(2, t(2, 84, 'taille de l’échantillon : 50', '50 clients interrogés au total'))
      + st(3, t(3, 134, 'f = 18 ÷ 50 = 0,36', 'effectif ÷ taille de l’échantillon'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'en pourcentage : 36 %', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, '0,36 × 100 = 36', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Cinquante cases en cinq lignes de dix, dont dix-huit foncées : la fréquence est 18 sur 50, soit 0,36 ou 36 pour cent'); })();
  // 2. fluctuation : dix échantillons de 20 clients et dix de 100 clients
  const fig2 = (() => { const g = P.plot({ W: 360, H: 214, x: [0, 11, 1], y: [0, 70, 10], ml: 38, mr: 10, mt: 14, mb: 40, fs: 11, lx: 1, ly: 1, sy: 2, xl: 'échantillon', yl: 'fréquence (%)', lab: 'Fréquences de dix échantillons de 20 clients et de dix échantillons de 100 clients' }), t = ty(384), RED = '#C2332A';
    const ref = `<line x1="${g.X(0)}" y1="${g.Y(40).toFixed(1)}" x2="${g.X(11)}" y2="${g.Y(40).toFixed(1)}" stroke="#7A8A96" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    const dots = g.pts(S2.fa.map((v, i) => [i + 1, v]), { r: 4.6 }) + g.pts(S2.fb.map((v, i) => [i + 1, v]), { r: 4.6, fill: RED });
    return S(600, 214, st(1, g.base + ref + dots + t(1, 34, '10 échantillons de 20 clients', 'points bleus : fréquences de ' + Math.min(...S2.fa) + ' % à ' + Math.max(...S2.fa) + ' %'))
      + st(2, t(2, 84, '10 échantillons de 100 clients', 'points rouges : de ' + Math.min(...S2.fb) + ' % à ' + Math.max(...S2.fb) + ' %'))
      + st(3, t(3, 134, 'étendue : ' + rangeOf(S2.fa) + ' points contre ' + rangeOf(S2.fb), 'plus grand − plus petit'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'plus n est grand, moins', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, 'les fréquences fluctuent', { fs: 13, a: 'start', c: 'kt' })),
      `Dix points bleus entre ${Math.min(...S2.fa)} et ${Math.max(...S2.fa)} pour cent et dix points rouges entre ${Math.min(...S2.fb)} et ${Math.max(...S2.fb)} pour cent autour de 40 pour cent : les rouges sont plus resserrés`); })();
  // 3. quarante tickets dont huit gagnants, et l’échelle des probabilités
  const fig3 = (() => { const t = ty(384), x0 = 28, w = 300;
    const scale = `<line x1="${x0}" y1="186" x2="${x0 + w}" y2="186" stroke="#1F2A33" stroke-width="2.4"/>` + [0, 1].map(v => `<line x1="${x0 + v * w}" y1="178" x2="${x0 + v * w}" y2="194" stroke="#1F2A33" stroke-width="2"/>` + T(x0 + v * w, 210, String(v), { fs: 13, w: 700, c: 'ts' })).join('') + `<line x1="${x0 + .2 * w}" y1="176" x2="${x0 + .2 * w}" y2="196" stroke="#C2332A" stroke-width="3"/>` + T(x0 + .2 * w, 170, '0,2', { fs: 14, c: 'kt' });
    return S(600, 214, st(1, grid(10, 4, 28, 4, 18, 14, 8) + t(1, 34, 'cas favorables : 8', 'les 8 tickets gagnants (foncés)'))
      + st(2, t(2, 84, 'cas possibles : 40', 'les 40 tickets de la boîte'))
      + st(3, scale + t(3, 134, 'P(A) = 8 ÷ 40 = 0,2', 'repère rouge sur l’échelle de 0 à 1'))
      + st(4, SN(4, 384, 184) + T(402, 181, 'toujours entre 0 et 1', { fs: 13, a: 'start', c: 'kt' }) + T(402, 198, '0 = impossible ; 1 = certain', { fs: 12, a: 'start', w: 600, c: 'tx' })),
      'Quarante tickets dont huit gagnants : la probabilité de gagner est 8 sur 40, soit 0,2, placée sur une échelle de 0 à 1'); })();
  // 4. événement contraire (barre) et fréquence qui se stabilise
  const fig4 = (() => { const t = ty(384), x0 = 20, w = 320, y0 = 26, h = 40;
    const bar = Rc(x0, y0, w * .2, h, { c: 'k', rx: 4 }) + Rc(x0 + w * .2, y0, w * .8, h, { c: 'k2', rx: 4 }) + T(x0 + w * .1, y0 + 26, '0,2', { fs: 15, c: 'tw' }) + T(x0 + w * .6, y0 + 26, '0,8', { fs: 15, c: 'tx' }) + T(x0 + w * .1, y0 + 58, 'A', { fs: 13, c: 'kt' }) + T(x0 + w * .6, y0 + 58, 'contraire de A', { fs: 13, c: 'ts' });
    const rows = [[20, S4.f20], [100, S4.f100], [1000, S4.f1000]].map(([n, f], i) => T(x0, 126 + i * 26, 'n = ' + n + ' tirages :', { fs: 13, a: 'start', c: 'tx' }) + T(x0 + 150, 126 + i * 26, fr(f) + ' %', { fs: 14, a: 'start', c: 'kt' }) + T(x0 + 220, 126 + i * 26, '(écart ' + fr(Math.abs(f - 20)) + ')', { fs: 12, a: 'start', w: 400, c: 'ts' })).join('');
    return S(600, 214, st(1, bar + t(1, 34, 'P(A) = 0,2', 'A : « gagner un lot »'))
      + st(2, t(2, 84, 'contraire : 1 − 0,2 = 0,8', 'A ou son contraire : total 1'))
      + st(3, t(3, 134, 'sur 150 clients : 0,2 × 150 = 30', 'environ 30 gagnants') + T(x0, 106, 'fréquences simulées de A :', { fs: 12, a: 'start', w: 700, c: 'ts' }) + rows)
      + st(4, SN(4, 384, 184) + T(402, 181, 'plus on tire, plus la fréquence', { fs: 12, a: 'start', c: 'kt' }) + T(402, 198, 'se rapproche de 0,2', { fs: 12, a: 'start', c: 'kt' })),
      `Une barre partagée en 0,2 pour l’événement A et 0,8 pour son contraire, et trois fréquences simulées : ${fr(S4.f20)} pour cent sur 20 tirages, ${fr(S4.f100)} pour cent sur 100 tirages, ${fr(S4.f1000)} pour cent sur 1000 tirages`); })();

  c.notions = [
    { titre: 'Fréquence d’un échantillon', decouvre: { txt: `Une boutique (inventée) interroge ${H('50 clients')} : ${H('18')} prennent un sac en papier. Quelle part des clients interrogés cela représente-t-il ? Comment l’écrire en pourcentage ?`, img: '' },
      methode: ['Je repère l’effectif du caractère : 18 clients prennent un sac.', 'Je repère la taille de l’échantillon : 50 clients au total.', 'Je calcule la fréquence : f = 18 ÷ 50 = 0,36.', 'Pour l’écrire en pourcentage, je multiplie par 100 : 0,36 × 100 = 36 %.'],
      vois: fig1,
      solution: `<p>La fréquence des clients qui prennent un sac est <b>0,36</b>, soit <b>36 %</b>.</p><p>On peut aussi retrouver l’effectif : avec une fréquence 0,36 sur 50 clients, 0,36 × 50 = <b>18</b> clients.</p>`,
      retiens: `<p>Un <b>échantillon</b> est un groupe de n individus choisis (ici 50 clients).</p><p>${FM(R`f=\dfrac{\text{effectif}}{n}`)} où n est la taille de l’échantillon. La fréquence est comprise entre 0 et 1.</p>`,
      attention: 'La fréquence se calcule avec la taille de l’échantillon, pas avec le nombre de clients de la boutique. Une fréquence de 36 % s’écrit aussi 0,36.',
      amoi: [['Sur 20 clients, 7 paient par carte. Calcule la fréquence.', '7 ÷ 20 = 0,35, soit 35 %'], ['La fréquence est 0,4 sur 50 clients. Quel est l’effectif ?', '0,4 × 50 = 20']] },
    { titre: 'Fluctuation d’échantillonnage', decouvre: { txt: `Le lendemain, la même boutique interroge ${H('50 autres clients')} : ${H('23')} prennent un sac. La fréquence est ${H('46 %')} au lieu de 36 %. Le magasin a-t-il changé ?`, img: '' },
      methode: ['Je calcule la fréquence de chaque échantillon : 18 ÷ 50 = 36 % puis 23 ÷ 50 = 46 %.', 'Je compare : l’écart est de 10 points, alors que les clients se ressemblent.', `Je regarde plusieurs échantillons de même taille : de ${Math.min(...S2.fa)} % à ${Math.max(...S2.fa)} % pour n = 20, de ${Math.min(...S2.fb)} % à ${Math.max(...S2.fb)} % pour n = 100.`, 'J’en conclus : la fréquence change d’un échantillon à l’autre, et elle change moins quand n est grand.'],
      vois: fig2,
      solution: `<p>Le magasin n’a pas forcément changé : c’est la <b>fluctuation d’échantillonnage</b>. Deux échantillons de même taille donnent rarement la même fréquence.</p><p>Avec des échantillons de 20 clients, l’étendue des fréquences est de <b>${rangeOf(S2.fa)} points</b>. Avec des échantillons de 100 clients, elle est de <b>${rangeOf(S2.fb)} points</b> : plus l’échantillon est grand, moins les fréquences fluctuent.</p>`,
      retiens: `<p>La fréquence d’un caractère <b>varie d’un échantillon à l’autre</b> : c’est la <b>fluctuation d’échantillonnage</b>.</p><p>Plus la taille n de l’échantillon est grande, plus les fréquences sont proches les unes des autres.</p>`,
      attention: 'Une fréquence différente de la fois précédente ne prouve pas qu’il y a une erreur ou un changement : il faut regarder la taille de l’échantillon.',
      amoi: [['Deux échantillons donnent 30 % et 42 %. Calcule l’écart en points.', '42 − 30 = 12 points'], ['Avec des échantillons plus grands, les fréquences varient plus ou moins ?', 'Moins : elles sont plus proches les unes des autres']] },
    { titre: 'Probabilité d’un événement', decouvre: { txt: `Une boîte contient ${H('40 tickets')} de tombola, dont ${H('8 gagnants')}. On tire un ticket au hasard : tous ont la même chance d’être tirés. Quelle est la probabilité de tirer un ticket gagnant ?`, img: '' },
      methode: ['Je définis l’événement A : « tirer un ticket gagnant ».', 'Je compte les cas favorables : 8 tickets gagnants.', 'Je compte les cas possibles : 40 tickets au total.', 'Je calcule P(A) = 8 ÷ 40 = 0,2, soit 20 %.'],
      vois: fig3,
      solution: `<p>La probabilité de tirer un ticket gagnant est <b>0,2</b>, soit <b>20 %</b> : environ 1 chance sur 5.</p><p>Un événement impossible a pour probabilité 0, un événement certain a pour probabilité 1. Une probabilité ne peut pas valoir 1,3 ou −0,2.</p>`,
      retiens: `<p>Quand toutes les issues ont la même chance : ${FM(R`P(A)=\dfrac{\text{cas favorables}}{\text{cas possibles}}`)}</p><p>Une probabilité est un nombre compris <b>entre 0 et 1</b>. On peut l’écrire en pourcentage.</p>`,
      attention: 'Divise par le nombre de cas possibles (le total), pas par le nombre de cas non favorables. Une probabilité n’est jamais supérieure à 1.',
      amoi: [['Une urne contient 25 boules dont 10 rouges. Calcule la probabilité de tirer une rouge.', '10 ÷ 25 = 0,4'], ['Peut-on avoir une probabilité de 1,2 ?', 'Non : une probabilité est entre 0 et 1']] },
    { titre: 'Événement contraire et prévision', decouvre: { txt: `Le jeu de la boutique donne une probabilité ${H('0,2')} de gagner un lot. Quelle est la probabilité de ${H('ne pas gagner')} ? Sur 150 clients qui jouent, combien de gagnants peut-on prévoir ?`, img: '' },
      methode: ['J’appelle A l’événement « gagner un lot » : P(A) = 0,2.', 'Je calcule la probabilité du contraire : 1 − 0,2 = 0,8.', 'Je prévois le nombre de gagnants : 0,2 × 150 = 30 clients environ.', 'Je sais que la fréquence se rapproche de la probabilité quand on répète beaucoup de fois.'],
      vois: fig4,
      solution: `<p>La probabilité de ne pas gagner est <b>0,8</b>. Sur 150 clients, on peut prévoir <b>30 gagnants environ</b> (pas exactement : c’est une prévision).</p><p>Sur des tirages simulés, la fréquence de A est ${fr(S4.f20)} % pour 20 tirages, ${fr(S4.f100)} % pour 100 tirages et <b>${fr(S4.f1000)} %</b> pour 1 000 tirages : elle se rapproche de 20 %.</p>`,
      retiens: `<p>${FM(R`P(\text{contraire de }A)=1-P(A)`)}</p><p>Prévision : nombre prévu ≈ ${FM(R`P(A)\times n`)}. Quand on répète beaucoup une expérience, la <b>fréquence</b> se rapproche de la <b>probabilité</b>.</p>`,
      attention: 'Une prévision n’est pas une certitude : sur 150 clients, il peut y avoir 27 ou 33 gagnants. L’événement contraire se calcule avec 1 − P(A), pas avec 100 − P(A) si P est un nombre décimal.',
      amoi: [['P(A) = 0,35. Calcule la probabilité du contraire.', '1 − 0,35 = 0,65'], ['P(A) = 0,25 et 200 clients. Combien de cas A prévoit-on ?', '0,25 × 200 = 50']] }];

  c.mots = [['échantillon', 'groupe de n individus observés', '50 clients interrogés'], ['fréquence', 'effectif ÷ taille de l’échantillon', '18 ÷ 50 = 0,36'], ['fluctuation d’échantillonnage', 'variation de la fréquence d’un échantillon à l’autre', '36 % puis 46 %'], ['probabilité', 'nombre entre 0 et 1 qui mesure la chance d’un événement', 'P(A) = 0,2'], ['événement contraire', 'événement qui se réalise quand A ne se réalise pas', 'P = 1 − P(A) = 0,8'], ['équiprobabilité', 'toutes les issues ont la même chance', 'un ticket tiré au hasard']];

  /* ---------- exercices résolus ---------- */
  chk(21 / 50 === .42 && 35 / 100 === .35 && 42 - 35 === 7 && 100 * 21 / 50 === 42, 'c6 résolu 1');
  chk(30 / 200 === .15 && rnd(1 - .15, 2) === .85 && rnd(.15 * 800, 6) === 120, 'c6 résolu 2');
  c.resolus = [
    { titre: 'Comparer deux échantillons', outil: '🧮 calculatrice', enonce: `Une boutique (inventée) interroge deux groupes de clients. Premier groupe : <b>21 clients sur 50</b> utilisent un bon de réduction. Deuxième groupe : <b>35 clients sur 100</b>. Calcule les deux fréquences en pourcentage et leur écart.`,
      rows: [['f₁ = 21 ÷ 50 = 0,42, soit <b>42 %</b>', 'Je divise l’effectif par la taille du premier échantillon.'], ['f₂ = 35 ÷ 100 = 0,35, soit <b>35 %</b>', 'Même méthode pour le deuxième échantillon.'], ['écart : 42 − 35 = <b>7 points</b>', 'Je soustrais les deux pourcentages.'], ['Les groupes ne sont pas de même taille et les clients se ressemblent : cet écart peut venir de la fluctuation.', 'J’interprète sans conclure trop vite.']], verif: '0,42 × 50 = 21 ✓ et 0,35 × 100 = 35 ✓', rep: 'Les fréquences sont 42 % et 35 %, soit un écart de 7 points.', go: ['e2'] },
    { titre: 'À toi : une probabilité et une prévision', outil: '🧮 calculatrice', enonce: `Une boîte contient <b>200 tickets</b>, dont <b>30 gagnants</b>. On tire un ticket au hasard. Calcule la probabilité de gagner, celle de ne pas gagner, puis le nombre de gagnants prévus pour 800 clients qui jouent chacun une fois.`, trous: [0, 1, 2],
      rows: [['P(A) = 30 ÷ 200 = ⟦0,15⟧', 'Cas favorables ÷ cas possibles.'], ['P(contraire) = 1 − 0,15 = ⟦0,85⟧', 'Je calcule 1 − P(A).'], ['gagnants prévus : 0,15 × 800 = ⟦120⟧', 'Probabilité × nombre de clients.']], verif: '0,15 + 0,85 = 1 ✓', rep: 'La probabilité de gagner est 0,15, celle de perdre 0,85, et on prévoit environ 120 gagnants.', go: ['e4'] }];
  c.entraine = [1, 2, 3, 4].map(i => ({ id: `e${i}`, gen: `c6e${i}`, lc: i, niv: 0 }));

  /* ---------- je résous ---------- */
  chk(10 / 50 === .2 && 100 * 10 / 50 === 20 && rnd(1 - .2, 2) === .8 && rnd(.2 * 400, 6) === 80, 'c6 p1');
  const E = [4, 7, 3, 6, 5], FE = E.map(k => 100 * k / 20), TOT = E.reduce((a, b) => a + b, 0);
  chk(FE.join() === '20,35,15,30,25' && rangeOf(FE) === 20 && TOT === 25 && 100 * TOT / 100 === 25 && FE[1] === 35, 'c6 p2');
  chk(8 / 20 === .4 && 9 / 30 === .3 && rnd(.4 * 600, 6) === 240 && 240 * 5 === 1200 && rnd(.3 * 600, 6) === 180 && 180 * 5 === 900 && 1200 > 1000 && 900 <= 1000, 'c6 pd');
  c.probs = [
    PB({ id: 'p1', etape: 2, lc: 3, comps: ['app', 'rea'], titre: 'La tombola de la boutique',
      intro: `<p>Une boutique (inventée) organise une tombola avec ${H('50 tickets')}, dont ${H('10 gagnants')}. Un client tire un ticket au hasard : tous les tickets ont la même chance d’être tirés.</p>`,
      qs: [Q('a.', 'Calcule la probabilité de tirer un ticket gagnant (nombre décimal).', 'P = 10 ÷ 50 = 0,2', .2, { w: 22, lab: 'P(gagner) :', lines: 1 }), Q('b.', 'Écris cette probabilité en pourcentage.', '0,2 × 100 = 20 %', 20, { w: 22, lab: 'pourcentage :', lines: 1 }), Q('c.', 'Calcule la probabilité de ne pas tirer un ticket gagnant.', '1 − 0,2 = 0,8', .8, { w: 22, lab: 'P(perdre) :', lines: 1 }), Q('d.', 'Sur 400 clients qui jouent une fois chacun, combien de gagnants peut-on prévoir ?', '0,2 × 400 = 80 gagnants environ', 80, { w: 22, lab: 'gagnants :', lines: 1 })],
      err: { 0: [{ v: 5, m: '5 est le rapport 50 ÷ 10. Divise le nombre de tickets gagnants par le nombre total.' }, { v: 20, m: '20 est le pourcentage. Ici on demande un nombre décimal entre 0 et 1.' }], 2: [{ v: .2, m: '0,2 est la probabilité de gagner. Pour ne pas gagner, calcule 1 − 0,2.' }] },
      hints: ['P(A) = cas favorables ÷ cas possibles : 10 ÷ 50.', 'Multiplie la probabilité par 100.', 'Probabilité du contraire = 1 − P(A).', 'Nombre prévu = probabilité × nombre de clients.'], pouce: 'P = gagnants ÷ tickets. Contraire : 1 − P. Prévision : P × nombre de clients.',
      det: ['10 ÷ 50 = 0,2.', '0,2 × 100 = 20 %.', '1 − 0,2 = 0,8.', '0,2 × 400 = 80 gagnants environ (une prévision, pas une certitude).'], corr: 'a. 0,2. b. 20 %. c. 0,8. d. 80 gagnants environ.' }),
    PB({ id: 'p2', etape: 3, lc: 2, defi: 5, bulle: 'Ce cas se fait en 5 étapes. Calcule d’abord les fréquences des échantillons avec le tableau, puis compare avec la probabilité annoncée.', autravail: { comp: 'val', txt: 'vérifier si une annonce de probabilité est compatible avec des observations.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Le jeu annoncé est-il crédible ?',
      intro: `<p>Une boutique (inventée) annonce : « ${H('1 client sur 4')} gagne un lot ». La probabilité de gagner est donc ${H('0,25')}. Pour vérifier, on observe cinq échantillons de ${H('20 clients')} et on note le nombre de gagnants.</p>${tab(['Échantillon', '1', '2', '3', '4', '5'], [['Gagnants sur 20', '4', '7', '3', '6', '5']])}`,
      qs: [Q('a.', 'Calcule la fréquence de gagnants de l’échantillon 2, en pourcentage.', '7 ÷ 20 = 0,35, soit 35 %', 35, { w: 22, lab: 'fréquence :' }), Q('b.', 'Calcule l’étendue des fréquences des cinq échantillons, en points.', 'plus grande 35 % ; plus petite 15 % ; 35 − 15 = 20 points', 20, { w: 22, lab: 'étendue :' }), Q('c.', 'Calcule le nombre total de gagnants sur les 100 clients observés.', '4 + 7 + 3 + 6 + 5 = 25 gagnants', 25, { w: 22, lab: 'gagnants :' }), Q('d.', 'Calcule la fréquence de gagnants sur l’ensemble des 100 clients, en pourcentage.', '25 ÷ 100 = 0,25, soit 25 %', 25, { w: 22, lab: 'fréquence :' }), BQ('e.', 'L’annonce « probabilité 0,25 » est-elle crédible ? Justifier avec les résultats.', 'val', 'La fréquence sur les 100 clients est 25 %, comme la probabilité annoncée 0,25. Les fréquences des petits échantillons vont de 15 % à 35 % : c’est de la fluctuation d’échantillonnage. L’annonce est crédible.', null, { lines: 3 })],
      err: { 1: [{ v: 35, m: '35 % est la plus grande fréquence. L’étendue est la plus grande moins la plus petite.' }], 3: [{ v: 25 / 20 * 100, m: 'Tu as divisé par 20. Sur l’ensemble des clients, la taille de l’échantillon est 100.' }] },
      hints: ['Fréquence = nombre de gagnants ÷ 20, puis × 100.', 'Plus grande fréquence − plus petite fréquence.', 'Additionne les nombres de gagnants du tableau.', 'Divise le total des gagnants par 100 clients.', 'Compare 25 % avec la probabilité 0,25, puis regarde l’écart des petits échantillons.'], pouce: 'Les petits échantillons fluctuent. Sur 100 clients, la fréquence est proche de la probabilité.',
      det: ['7 ÷ 20 = 0,35, soit 35 %.', 'Fréquences : 20 %, 35 %, 15 %, 30 %, 25 %. 35 − 15 = 20 points.', '4 + 7 + 3 + 6 + 5 = 25 gagnants.', '25 ÷ 100 = 0,25, soit 25 %.', '25 % = 0,25 : cela correspond à l’annonce. Les écarts des petits échantillons (15 % à 35 %) sont de la fluctuation : l’annonce est crédible.'], corr: 'a. 35 %. b. 20 points. c. 25 gagnants. d. 25 %. e. Oui, crédible.' }),
    PB({ id: 'pd', niv: 1, base: 'p2', etape: 4, lc: 4, cls: 'bac', defi: 5, bulle: 'Voici une situation du métier : 5 étapes. Calcule la probabilité de chaque jeu, puis le coût prévu pour les 600 clients.', autravail: { comp: 'val', txt: 'choisir le jeu de fidélité qui respecte un budget de lots.' }, comps: ['app', 'ana', 'rea', 'val', 'com'], titre: 'Quel jeu choisir pour 1 000 € de lots ?',
      intro: `<p>Une enseigne (inventée) veut lancer un jeu en caisse pour ${H('600 clients')}. Chaque client joue une fois. Chaque lot coûte ${H('5 €')} et le budget est de ${H('1 000 €')}. ${H('Jeu A')} : une roue de 20 secteurs identiques, dont 8 gagnants. ${H('Jeu B')} : une urne de 30 boules identiques, dont 9 gagnantes.</p>`,
      qs: [BQ('1', 'Calculer la probabilité de gagner au jeu A (nombre décimal).', 'rea', 'P(A) = 8 ÷ 20 = 0,4', .4, { w: 22 }), BQ('2', 'Calculer la probabilité de gagner au jeu B (nombre décimal).', 'rea', 'P(B) = 9 ÷ 30 = 0,3', .3, { w: 22 }), BQ('3', 'Calculer le nombre de lots prévus pour 600 clients au jeu A.', 'rea', '0,4 × 600 = 240 lots', 240, { w: 22 }), BQ('4', 'Calculer le coût prévu des lots pour 600 clients au jeu B, en euros.', 'rea', '0,3 × 600 = 180 lots ; 180 × 5 = 900 €', 900, { w: 22 }), BQ('5', 'Quel jeu l’enseigne choisit-elle pour rester dans le budget de 1 000 € ? Justifier avec les coûts.', 'val', 'Le jeu A coûterait 240 × 5 = 1 200 €, au-dessus de 1 000 €. Le jeu B coûte 900 €, dans le budget : l’enseigne choisit le jeu B.', null, { lines: 3 })],
      err: { 3: [{ v: 180, m: '180 est le nombre de lots. Multiplie-le par le prix d’un lot, 5 €.' }, { v: 1200, m: '1 200 € est le coût du jeu A. Calcule celui du jeu B.' }] },
      hints: ['P = cas favorables ÷ cas possibles : 8 ÷ 20.', 'Même méthode pour le jeu B : 9 ÷ 30.', 'Nombre de lots = probabilité × 600.', 'Coût = nombre de lots × 5 €.', 'Calcule aussi le coût du jeu A (240 × 5) et compare chaque coût avec 1 000 €.'], pouce: 'Lots prévus = P × 600. Coût = lots × 5 €.',
      det: ['8 ÷ 20 = 0,4.', '9 ÷ 30 = 0,3.', '0,4 × 600 = 240 lots.', '0,3 × 600 = 180 lots ; 180 × 5 = 900 €.', 'Jeu A : 240 × 5 = 1 200 €, supérieur à 1 000 €. Jeu B : 900 €, inférieur à 1 000 €. L’enseigne choisit le jeu B.'], corr: '1. 0,4. 2. 0,3. 3. 240 lots. 4. 900 €. 5. Le jeu B.' })];

  c.bilan = [['Je sais calculer la fréquence d’un caractère dans un échantillon.', ['e1', 'p2']], ['Je sais expliquer que les fréquences changent d’un échantillon à l’autre.', ['e2', 'p2']], ['Je sais calculer la probabilité d’un événement quand toutes les issues ont la même chance.', ['e3', 'p1']], ['Je sais utiliser l’événement contraire et prévoir un nombre de cas.', ['e4', 'pd']]];
  c.fiche = {
    essentiel: ['<b>Fréquence</b> d’un caractère dans un échantillon de taille n : effectif ÷ n (entre 0 et 1, ou en %).', '<b>Fluctuation d’échantillonnage</b> : la fréquence change d’un échantillon à l’autre ; elle change moins quand n est grand.', '<b>Probabilité</b> (issues de même chance) : P(A) = cas favorables ÷ cas possibles, entre 0 et 1.', '<b>Événement contraire</b> : P(contraire de A) = 1 − P(A).', '<b>Prévision</b> : nombre prévu ≈ P(A) × n ; la fréquence se rapproche de la probabilité quand on répète beaucoup.'],
    methode: ['Je repère l’effectif (ou les cas favorables) et le total.', 'Je divise, puis j’écris en pourcentage si on le demande.', 'Pour le contraire, je calcule 1 − P(A).', 'Je prévois avec P(A) × nombre d’essais et je dis « environ ».'],
    exemple: `<p>40 tickets dont 8 gagnants : P(A) = 8 ÷ 40 = 0,2. Contraire : 1 − 0,2 = 0,8. Sur 150 clients : 0,2 × 150 = 30 gagnants environ.</p>`,
    pieges: ['Diviser par le nombre de cas non favorables.', 'Écrire une probabilité supérieure à 1.', 'Croire qu’une prévision est une certitude.', 'Conclure à un changement parce que deux petits échantillons diffèrent.'],
    flash: [['18 clients sur 50 : fréquence ?', '0,36'], ['P(A) = 0,35 : P(contraire) ?', '0,65'], ['8 gagnants sur 40 tickets : P ?', '0,2'], ['Plus n est grand, la fluctuation est… ?', 'plus petite']]
  };
  chk(rnd(1 - .35, 2) === .65 && 8 / 40 === .2, 'c6 fiche');
  c.words = require('./gl3')('c6');
  return c;
};
