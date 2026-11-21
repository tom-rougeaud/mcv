/* Maths et MCV · 2de · chapitre 5 — Fonctions : image et antécédent, tableau de valeurs et courbe, fonction affine (coefficient directeur), fonction carré.
   Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées. Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd } = H;
  const P = typeof module !== 'undefined' ? require('./g1.js').MCVP : root.MCVP;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const sg = v => (v < 0 ? '− ' + fr(-v) : fr(v));
  const aff = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : sg(a)}x${b === 0 ? '' : b < 0 ? ' − ' + fr(-b) : ' + ' + fr(b)}`;

  /* e1 · image et antécédent à partir d’un tableau de valeurs */
  lv('c5e1', R => {
    const [nom, un] = pick(R, [['le prix d’impression de x photos', '€'], ['le prix de location pendant x jours', '€'], ['le prix de x articles avec une carte', '€'], ['le prix de x affiches imprimées', '€']]);
    const a = pick(R, [2, 3, 4, 5]), b = pick(R, [5, 8, 10, 12, 15]), X = [0, 2, 4, 6, 8], Y = X.map(x => a * x + b);
    const i = int(R, 1, 4), j = pick(R, [1, 2, 3, 4].filter(k => k !== i)), x3 = pick(R, [10, 12, 15]), v3 = a * x3 + b, x4 = pick(R, [20, 25]);
    const items = [num('a', Y[i], 0, fr(Y[i]), [{ v: X[i], m: 'C’est le nombre de la ligne x. L’image est le nombre de la ligne f(x).' }]), num('b', X[j], 0, fr(X[j]), [{ v: Y[j], m: 'C’est l’image. L’antécédent se lit sur la ligne x, au-dessus de la valeur donnée.' }]), num('c', a * x4 + b, 0, fr(a * x4 + b), [{ v: a * x4, m: 'Tu as oublié d’ajouter ' + b + '.' }]), num('d', x3, 0, fr(x3), [{ v: v3 - b, m: 'Tu as retiré ' + b + ' mais pas divisé par ' + a + '.' }])];
    xs(items, { a: `dans le tableau, sous x = ${X[i]} on lit f(${X[i]}) = ${Y[i]}`, b: `${Y[j]} est sous x = ${X[j]} : l’antécédent est ${X[j]}`, c: `f(${x4}) = ${a} × ${x4} + ${b} = ${a * x4 + b}`, d: `${a}x + ${b} = ${v3} ; ${a}x = ${v3 - b} ; x = ${v3 - b} ÷ ${a} = ${x3}` });
    return { titre: 'Image et antécédent', consigne: `Une boutique (inventée) calcule ${nom}. La fonction f vérifie f(x) = ${a}x + ${b} (en ${un}). Voici un tableau de valeurs.`, support: table(['x', ...X.map(String)], [['f(x)', ...Y.map(String)]]) + rep('a', `Quelle est l’image de ${X[i]} par f (soit f(${X[i]})) ?`, fr(Y[i])) + rep('b', `Quel est l’antécédent de ${Y[j]} par f ?`, fr(X[j])) + rep('c', `Calcule f(${x4}) avec la formule`, fr(a * x4 + b)) + rep('d', `Quel nombre a pour image ${v3} par f ? (Résous ${a}x + ${b} = ${v3}.)`, fr(x3)), items,
      hints: ['L’image de x est le nombre f(x) : on le lit sur la ligne du bas.', 'L’antécédent de y est le nombre x tel que f(x) = y : on le lit sur la ligne du haut.', 'Remplace x par la valeur dans la formule.', 'Retire ' + b + ', puis divise par ' + a + '.'] };
  });

  /* e2 · lire une courbe (droite) sur un quadrillage */
  lv('c5e2', R => {
    const a = pick(R, [1, 2, 3]), b = pick(R, [0, 2, 4, 5]), ymax = a * 8 + b, st = ymax <= 12 ? 1 : ymax <= 20 ? 2 : 5, Ym = Math.ceil(ymax / st) * st;
    const x1 = int(R, 1, 3), x2 = int(R, 4, 7), x3 = int(R, 2, 6), v3 = a * x3 + b, x4 = pick(R, [10, 12]);
    const g = P.plot({ W: 360, H: 214, x: [0, 8, 1], y: [0, Ym, st], ml: 40, mr: 10, mt: 14, mb: 40, fs: 11, sy: st === 1 ? 1 : 2, lx: 1, ly: st === 1 ? 1 : 1, xl: 'x', yl: 'f(x)', lab: 'La courbe de la fonction f sur un quadrillage' });
    const fig = g.wrap(g.base + g.line(a, b, { w: 3.4 }) + g.pts([0, 1, 2, 3, 4, 5, 6, 7, 8].map(x => [x, a * x + b]), { r: 4.2 }));
    const items = [num('a', a * x1 + b, 0, fr(a * x1 + b), [{ v: x1, m: 'C’est x. Lis la hauteur du point, c’est-à-dire f(x).' }]), num('b', a * x2 + b, 0, fr(a * x2 + b)), num('c', x3, 0, fr(x3), [{ v: v3, m: 'C’est la hauteur. L’antécédent est la valeur de x du point qui a cette hauteur.' }]), num('d', a * x4 + b, 0, fr(a * x4 + b), [{ v: a * x4, m: 'Tu as oublié d’ajouter ' + b + '.' }])];
    xs(items, { a: `on lit la hauteur du point d’abscisse ${x1} : f(${x1}) = ${a * x1 + b}`, b: `on lit la hauteur du point d’abscisse ${x2} : f(${x2}) = ${a * x2 + b}`, c: `le point de hauteur ${v3} a pour abscisse ${x3} : l’antécédent est ${x3}`, d: `f(${x4}) = ${a} × ${x4} + ${b} = ${a * x4 + b}` });
    return { titre: 'Lire une courbe', consigne: `La droite représente la fonction f définie par f(x) = ${aff(a, b)}. Les points marqués sont sur la droite.`, support: fig + rep('a', `Lis f(${x1}) sur la courbe`, fr(a * x1 + b)) + rep('b', `Lis f(${x2}) sur la courbe`, fr(a * x2 + b)) + rep('c', `Lis l’antécédent de ${v3} sur la courbe`, fr(x3)) + rep('d', `Le quadrillage s’arrête à x = 8 : calcule f(${x4}) avec la formule`, fr(a * x4 + b)), items,
      hints: ['Pour f(x), pars de x sur l’axe horizontal, monte jusqu’à la droite, lis la hauteur.', 'Pour l’antécédent, pars de la hauteur sur l’axe vertical et rejoins la droite.', 'Au-delà du quadrillage, on utilise la formule : remplace x.'] };
  });

  /* e3 · fonction affine : coefficient directeur, ordonnée à l’origine, sens */
  lv('c5e3', R => {
    const up = R() < .6, mag = pick(R, [2, 3, 4, 5]), a = up ? mag : -mag, b = up ? pick(R, [5, 10, 15, 20]) : 10 * mag + pick(R, [10, 20, 30]);
    const [nom, un] = up ? pick(R, [['le prix d’une location après x jours', '€'], ['le prix de x photos', '€']]) : pick(R, [['le stock de bouteilles restant après x jours de vente', 'bouteilles'], ['le nombre de places restantes après x ventes de lots', 'places']]);
    const x1 = int(R, 1, 3), x2 = x1 + int(R, 2, 4), y1 = a * x1 + b, y2 = a * x2 + b, x3 = pick(R, [5, 8, 10]), ch = shuffle(R, ['croissante', 'décroissante', 'constante']);
    const items = [num('a', a, 0, sg(a), [{ v: -a, m: 'Attention au signe : (f(x₂) − f(x₁)) ÷ (x₂ − x₁), dans cet ordre.' }, { v: y2 - y1, m: 'C’est la variation de f. Divise-la par la variation de x : ' + (x2 - x1) + '.' }]), num('b', b, 0, fr(b), [{ v: y1, m: 'C’est f(' + x1 + '). L’ordonnée à l’origine est f(0) : retire a × ' + x1 + '.' }]), num('c', a * x3 + b, 0, fr(a * x3 + b), [{ v: a * x3, m: 'Tu as oublié d’ajouter b.' }]), qcm('d', ch, ch.indexOf(up ? 'croissante' : 'décroissante'), up ? 'croissante' : 'décroissante')];
    xs(items, { a: `a = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${x2 - x1} = ${sg(a)}`, b: `f(${x1}) = ${a < 0 ? '−' + (-a) : a} × ${x1} + b = ${y1}, donc b = ${y1} − ${a * x1} = ${b}`, c: `f(${x3}) = ${sg(a)} × ${x3} + ${b} = ${a * x3 + b}`, d: `a = ${sg(a)} ${a > 0 ? 'est positif' : 'est négatif'} : la fonction est ${up ? 'croissante' : 'décroissante'}` });
    return { titre: 'Une fonction affine', consigne: `Une fonction affine f(x) = ax + b donne ${nom} (en ${un}). On connaît deux valeurs : f(${x1}) = ${y1} et f(${x2}) = ${y2}.`, support: rep('a', 'Coefficient directeur a', sg(a)) + rep('b', 'Ordonnée à l’origine b', fr(b)) + rep('c', `Calcule f(${x3})`, fr(a * x3 + b)) + '<p class="tr-l">d. La fonction f est :</p>', items,
      hints: ['a = (f(x₂) − f(x₁)) ÷ (x₂ − x₁).', 'f(x₁) = a × x₁ + b : remplace et retire a × x₁.', 'f(x) = ax + b : remplace x.', 'Si a est positif, la fonction est croissante ; s’il est négatif, elle est décroissante.'] };
  });

  /* e4 · fonction carré */
  lv('c5e4', R => {
    const x0 = int(R, 6, 12), k = int(R, 3, 9), p = pick(R, [12, 15, 18, 20, 25]), c0 = int(R, 2, 6), n = pick(R, [5, 6, 7, 8, 9]);
    const ch = shuffle(R, ['croissante', 'décroissante', 'constante']), ch2 = shuffle(R, [`${n} et −${n}`, `${n} seulement`, `${n * n}`, 'aucun nombre']);
    const items = [num('a', x0 * x0, 0, fr(x0 * x0), [{ v: 2 * x0, m: 'Tu as calculé ' + x0 + ' × 2. Le carré, c’est ' + x0 + ' × ' + x0 + '.' }]), num('b', k * k, 0, fr(k * k), [{ v: -k * k, m: 'Un carré est toujours positif : (−' + k + ') × (−' + k + ') = ' + k * k + '.' }]), num('c', p * c0 * c0, 0, fr(p * c0 * c0), [{ v: p * c0 * 2, m: 'L’aire est le côté multiplié par lui-même (côté²), pas le côté × 2.' }]), qcm('d', ch, ch.indexOf('croissante'), 'croissante'), qcm('e', ch2, ch2.indexOf(`${n} et −${n}`), `${n} et −${n}`)];
    xs(items, { a: `f(${x0}) = ${x0}² = ${x0} × ${x0} = ${x0 * x0}`, b: `f(−${k}) = (−${k})² = (−${k}) × (−${k}) = ${k * k}`, c: `aire : ${c0}² = ${c0 * c0} m² ; prix : ${p} × ${c0 * c0} = ${p * c0 * c0} €`, d: 'pour x ≥ 0, plus x est grand, plus x² est grand : la fonction carré est croissante', e: `${n}² = ${n * n} et (−${n})² = ${n * n} : l’image ${n * n} a deux antécédents, ${n} et −${n}` });
    return { titre: 'La fonction carré', consigne: 'La fonction carré est définie par f(x) = x². Une boutique (inventée) recouvre le sol d’une vitrine carrée de côté x mètres avec de la moquette.', support: rep('a', `Calcule f(${x0}) = ${x0}²`, fr(x0 * x0)) + rep('b', `Calcule f(−${k}) = (−${k})²`, fr(k * k)) + rep('c', `La moquette coûte ${p} € le m². Quel est le prix pour une vitrine carrée de côté ${c0} m ?`, fr(p * c0 * c0), '€') + '<p class="tr-l">d. Pour x ≥ 0, la fonction carré est :</p>' + `<p class="tr-l">e. Quels nombres ont pour image ${n * n} par la fonction carré ?</p>`, items,
      hints: ['x² signifie x × x.', 'Un nombre négatif multiplié par un nombre négatif donne un nombre positif.', 'Aire du carré = côté × côté ; puis prix = prix au m² × aire.', 'Compare x² pour x = 1, 2, 3 : les valeurs augmentent.', 'Un nombre et son opposé ont le même carré.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
