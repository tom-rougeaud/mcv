/* Maths et MCV · 2de · chapitre 7 — Géométrie : périmètres et aires, volumes, théorème de Pythagore, agrandissement et réduction.
   Un exercice « Je m’entraîne » par notion ; toutes les réponses sont calculées (π : valeur de la calculatrice, arrondi annoncé dans l’énoncé).
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
(function (root) {
  'use strict';
  const { H } = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { fr, tb, table, num, qcm, pick, int, xs, lv, shuffle, rnd } = H;
  const rep = (k, lab, a, un = '', w = 16) => `<p class="tr-l">${k}. ${lab} : ${tb(k, a, w)}${un ? ' ' + un : ''}</p>`;
  const R6 = v => rnd(v, 6);

  /* e1 · périmètres et aires : rectangle, triangle, disque */
  lv('c7e1', R => {
    const L = int(R, 6, 14), l = int(R, 3, L - 1), b = pick(R, [6, 8, 10, 12]), h = int(R, 3, 9), r = int(R, 2, 9);
    const aD = rnd(Math.PI * r * r, 2), pD = rnd(2 * Math.PI * r, 2);
    const ask = pick(R, ['aire', 'périmètre']);
    const items = [num('a', 2 * (L + l), 0, fr(2 * (L + l)) + ' m', [{ v: L * l, m: 'C’est l’aire. Le périmètre est la longueur du tour : 2 × (L + l).' }]), num('b', L * l, 0, fr(L * l) + ' m²', [{ v: 2 * (L + l), m: 'C’est le périmètre. L’aire est L × l.' }]), num('c', R6(b * h / 2), 0, fr(R6(b * h / 2)) + ' cm²', [{ v: b * h, m: 'Tu as oublié de diviser par 2.' }]), ask === 'aire' ? num('d', Math.PI * r * r, 2, fr(aD) + ' cm²', [{ v: pD, m: 'C’est le périmètre du cercle. L’aire du disque est π × r × r.' }]) : num('d', 2 * Math.PI * r, 2, fr(pD) + ' cm', [{ v: aD, m: 'C’est l’aire du disque. Le périmètre du cercle est 2 × π × r.' }])];
    xs(items, { a: `2 × (${L} + ${l}) = 2 × ${L + l} = ${2 * (L + l)} m`, b: `${L} × ${l} = ${L * l} m²`, c: `${b} × ${h} ÷ 2 = ${b * h} ÷ 2 = ${fr(R6(b * h / 2))} cm²`, d: ask === 'aire' ? `π × ${r} × ${r} = π × ${r * r} ≈ ${fr(aD)} cm²` : `2 × π × ${r} ≈ ${fr(pD)} cm` });
    return { titre: 'Périmètres et aires', consigne: `Une boutique (inventée) a une vitrine rectangulaire de longueur <b>${L} m</b> et de largeur <b>${l} m</b>. Elle fabrique aussi une enseigne triangulaire de base <b>${b} cm</b> et de hauteur <b>${h} cm</b>, et un badge rond de rayon <b>${r} cm</b>.`,
      support: rep('a', 'Périmètre de la vitrine', '', 'm') + rep('b', 'Aire de la vitrine', '', 'm²') + rep('c', 'Aire de l’enseigne triangulaire', '', 'cm²') + rep('d', ask === 'aire' ? 'Aire du badge rond (arrondie au centième)' : 'Périmètre du badge rond (arrondi au centième)', '', ask === 'aire' ? 'cm²' : 'cm'), items,
      hints: ['Le périmètre est la longueur du tour : 2 × (longueur + largeur).', 'Aire du rectangle = longueur × largeur.', 'Aire du triangle = base × hauteur ÷ 2.', ask === 'aire' ? 'Aire du disque = π × rayon × rayon (touche π de la calculatrice).' : 'Périmètre du cercle = 2 × π × rayon (touche π de la calculatrice).'] };
  });

  /* e2 · volumes : pavé droit, cylindre, capacité */
  lv('c7e2', R => {
    const L = int(R, 3, 9), l = int(R, 2, 6), h = int(R, 2, 8);
    const Vp = L * l * h, dm = pick(R, [2, 4, 5, 8, 10, 12]), cap = dm * 1; /* capacité en litres = volume en dm³ */
    const r = int(R, 2, 6), hc = int(R, 4, 12), Vc = rnd(Math.PI * r * r * hc, 1);
    const N = pick(R, [4, 6, 8, 10]), cartonL = int(R, 3, 6), tot = N * cartonL;
    const items = [num('a', Vp, 0, fr(Vp) + ' cm³', [{ v: 2 * (L * l + l * h + L * h), m: 'C’est l’aire totale des faces. Le volume est L × l × h.' }]), num('b', cap, 0, fr(cap) + ' L', [{ v: cap * 1000, m: '1 dm³ = 1 L. Tu as converti en cm³ : ne multiplie pas par 1 000.' }]), num('c', Math.PI * r * r * hc, 1, fr(Vc) + ' cm³', [{ v: rnd(2 * Math.PI * r * hc, 1), m: 'C’est le périmètre du cercle multiplié par la hauteur. Le volume est π × r × r × h.' }]), num('d', tot, 0, fr(tot) + ' L')];
    xs(items, { a: `${L} × ${l} × ${h} = ${Vp} cm³`, b: `1 dm³ = 1 L donc ${dm} dm³ = ${dm} L`, c: `π × ${r} × ${r} × ${hc} ≈ ${fr(Vc)} cm³`, d: `${N} × ${cartonL} = ${tot} L` });
    return { titre: 'Volumes', consigne: `Une boutique (inventée) range des produits dans une boîte en forme de pavé droit de <b>${L} cm</b> sur <b>${l} cm</b> sur <b>${h} cm</b>. Elle utilise aussi un bidon de <b>${dm} dm³</b>, un pot cylindrique de rayon <b>${r} cm</b> et de hauteur <b>${hc} cm</b>, et des cartons de <b>${cartonL} L</b>.`,
      support: rep('a', 'Volume de la boîte', '', 'cm³') + rep('b', 'Capacité du bidon (1 dm³ = 1 L)', '', 'L') + rep('c', 'Volume du pot cylindrique (arrondi au dixième)', '', 'cm³') + `<p class="tr-l">d. Un carton contient ${cartonL} L. Quelle est la capacité totale de ${N} cartons ? ${tb('d', '', 16)} L</p>`, items,
      hints: ['Volume du pavé droit = longueur × largeur × hauteur.', '1 dm³ est égal à 1 litre.', 'Volume du cylindre = π × rayon × rayon × hauteur.', 'Capacité totale = nombre de cartons × capacité d’un carton.'] };
  });

  /* e3 · théorème de Pythagore */
  lv('c7e3', R => {
    const [a, b, c] = pick(R, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [15, 20, 25], [7, 24, 25], [20, 21, 29]]);
    const [a2, b2, c2] = pick(R, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]].filter(t => t[2] !== c));
    const [a3, b3, c3] = pick(R, [[5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]]);
    const [x, y, z] = pick(R, [[6, 7, 10], [5, 8, 10], [9, 11, 14], [4, 6, 8]]), okT = R() < .5, T3 = okT ? [a3, b3, c3] : [x, y, z];
    const ch = ['oui', 'non'], sh = shuffle(R, ch);
    const items = [num('a', c, 0, fr(c) + ' cm', [{ v: a + b, m: 'Tu as additionné les côtés. Utilise c² = a² + b², puis la racine carrée.' }]), num('b', b2, 0, fr(b2) + ' cm', [{ v: R6(Math.sqrt(a2 * a2 + c2 * c2)), m: 'Le côté c2 est l’hypoténuse : retire a² de c², puis la racine carrée.' }]), qcm('c', sh, sh.indexOf(okT ? 'oui' : 'non'), okT ? 'oui' : 'non'), num('d', c3, 0, fr(c3) + ' cm')];
    items[2] = qcm('c', sh, sh.indexOf(okT ? 'oui' : 'non'), okT ? 'oui' : 'non');
    xs(items, { a: `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c} ; la racine carrée de ${c * c} est ${c} cm`, b: `${c2}² − ${a2}² = ${c2 * c2} − ${a2 * a2} = ${b2 * b2} ; la racine carrée de ${b2 * b2} est ${b2} cm`, c: okT ? `${T3[0]}² + ${T3[1]}² = ${T3[0] ** 2 + T3[1] ** 2} et ${T3[2]}² = ${T3[2] ** 2} : égaux, donc le triangle est rectangle` : `${T3[0]}² + ${T3[1]}² = ${T3[0] ** 2 + T3[1] ** 2} et ${T3[2]}² = ${T3[2] ** 2} : différents, donc le triangle n’est pas rectangle`, d: `la diagonale est l’hypoténuse : ${a3}² + ${b3}² = ${a3 * a3 + b3 * b3} ; la racine carrée est ${c3} cm` });
    return { titre: 'Théorème de Pythagore', consigne: `Dans un triangle rectangle, le carré de l’hypoténuse (le côté le plus long, en face de l’angle droit) est égal à la somme des carrés des deux autres côtés : c² = a² + b².`,
      support: `<p class="tr-l">a. Un triangle rectangle a pour côtés de l’angle droit ${a} cm et ${b} cm. Calcule l’hypoténuse. ${tb('a', '', 16)} cm</p><p class="tr-l">b. Un triangle rectangle a une hypoténuse de ${c2} cm et un côté de l’angle droit de ${a2} cm. Calcule l’autre côté de l’angle droit. ${tb('b', '', 16)} cm</p><p class="tr-l">c. Un triangle a pour côtés ${T3[0]} cm, ${T3[1]} cm et ${T3[2]} cm. Est-il rectangle ? ${sh.join(' ; ')}</p><p class="tr-l">d. Une vitrine rectangulaire mesure ${a3} dm sur ${b3} dm. Calcule la longueur de sa diagonale, en dm. ${tb('d', '', 16)} dm</p>`, items,
      hints: ['Hypoténuse : c² = a² + b², puis la racine carrée.', 'Autre côté : b² = c² − a², puis la racine carrée.', 'Calcule le carré du plus grand côté, puis la somme des carrés des deux autres, et compare.', 'La diagonale d’un rectangle est l’hypoténuse du triangle rectangle formé par deux côtés.'] };
  });

  /* e4 · agrandissement et réduction */
  lv('c7e4', R => {
    const k = pick(R, [2, 3, 4, .5, 1.5, 2.5]), Lx = pick(R, [4, 6, 8, 10, 12]), A = pick(R, [5, 8, 10, 12, 20]), V = pick(R, [3, 5, 6, 10]);
    const Lk = R6(k * Lx), Ak = R6(k * k * A), Vk = R6(k * k * k * V);
    const k2 = pick(R, [2, 3, 4, 5]), Lb = pick(R, [3, 4, 5, 6]), La = k2 * Lb;
    const kind = k >= 1 ? 'agrandissement' : 'réduction';
    const items = [num('a', Lk, 1, fr(Lk) + ' cm', [{ v: R6(k * k * Lx), m: 'Tu as multiplié par k². Les longueurs sont multipliées par k seulement.' }]), num('b', Ak, 3, fr(Ak) + ' cm²', [{ v: R6(k * A), m: 'Tu as multiplié par k. Les aires sont multipliées par k².' }]), num('c', Vk, 3, fr(Vk) + ' cm³', [{ v: R6(k * k * V), m: 'Tu as multiplié par k². Les volumes sont multipliés par k³.' }]), num('d', k2, 0, fr(k2), [])];
    xs(items, { a: `${fr(k)} × ${Lx} = ${fr(Lk)} cm`, b: `k² = ${fr(R6(k * k))} ; ${fr(R6(k * k))} × ${A} = ${fr(Ak)} cm²`, c: `k³ = ${fr(R6(k * k * k))} ; ${fr(R6(k * k * k))} × ${V} = ${fr(Vk)} cm³`, d: `${La} ÷ ${Lb} = ${k2}` });
    return { titre: 'Agrandissement et réduction', consigne: `Une boutique (inventée) fabrique une maquette d’un présentoir en ${kind} de coefficient <b>k = ${fr(k)}</b>. Le présentoir réel a une longueur de <b>${Lx} cm</b>, une aire de façade de <b>${A} cm²</b> et un volume de <b>${V} cm³</b> (valeurs de la figure de départ).`,
      support: rep('a', `Longueur de la figure après ${kind}`, '', 'cm') + rep('b', `Aire de la figure après ${kind}`, '', 'cm²') + rep('c', `Volume du solide après ${kind}`, '', 'cm³') + `<p class="tr-l">d. Une figure a une longueur de ${Lb} cm. Après agrandissement, cette longueur est ${La} cm. Quel est le coefficient k ? ${tb('d', '', 16)}</p>`, items,
      hints: ['Les longueurs sont multipliées par k.', 'Les aires sont multipliées par k × k.', 'Les volumes sont multipliés par k × k × k.', 'k = longueur après ÷ longueur avant.'] };
  });
})(typeof module !== 'undefined' ? module.exports : window);
