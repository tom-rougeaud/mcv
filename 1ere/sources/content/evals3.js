/* Maths et MCV 1re — « S’évaluer au format du CCF » : un sujet par chapitre, 2 pages, 10 points.
   Partie 1 : 3 automatismes sans calculatrice (3 points) · partie 2 : situations professionnelles avec calculatrice (5 points) · rédaction : 2 points.
   Les prénoms, boutiques et prix sont inventés ; chaque réponse est vérifiée par chk.
   Auteur : Tom Rougeaud · réalisé avec l’aide de Claude Sonnet 5.5 (Anthropic) · CC BY-NC 4.0. */
'use strict';
const { H, S, MCVP } = require('./kit3e');

const rnd = (x, d = 2) => Math.round(x * Math.pow(10, d)) / Math.pow(10, d);   /* arrondi à d décimales */

const GR = {
  c1: { app: 'Je repère les charges fixes, le coût par article, le prix et la durée.', ana: 'Je choisis la bonne formule : coût total, résultat ou intérêts simples.', rea: 'Je calcule sans erreur et j’indique l’unité.', val: 'Je contrôle que mes résultats sont plausibles.', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c2: { app: 'Je lis un point, un prix ou une quantité sur le graphique.', ana: 'Je repère le point d’intersection et je pose l’équation R(q) = C(q).', rea: 'Je calcule une image, un prix ou un résultat sans erreur.', val: 'Je compare deux offres et je contrôle par le calcul.', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c3: { app: 'Je repère a, b et c et je lis la fonction dans l’énoncé.', ana: 'Je choisis la bonne méthode : discriminant, sommet ou signe.', rea: 'Je calcule une image et le discriminant sans erreur de signe.', val: 'Je contrôle qu’un résultat est plausible (un maximum, une racine).', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c4: { app: 'Je repère la fonction, sa dérivée et l’intervalle étudié.', ana: 'Je résous f′(x) = 0 pour trouver où la fonction change de sens.', rea: 'Je calcule une dérivée, un nombre dérivé et un maximum sans erreur.', val: 'Je compare la dérivée et le coût marginal exact.', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c5: { app: 'Je repère le premier terme et ce qui se passe à chaque étape.', ana: 'Je reconnais une suite arithmétique ou géométrique et sa raison.', rea: 'Je calcule un terme ou une somme sans erreur.', val: 'Je contrôle que mes résultats sont plausibles.', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c6: { app: 'Je relève les données du tableau et les résultats du tableur.', ana: 'Je reconnais une interpolation ou une extrapolation.', rea: 'Je calcule une moyenne et une estimation avec l’équation de la droite.', val: 'Je juge la qualité de l’ajustement avec R².', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' },
  c7: { app: 'Je repère les effectifs, les totaux et les probabilités dans un tableau ou un énoncé.', ana: 'Je choisis le bon total : parmi tous, ou sachant un évènement.', rea: 'Je calcule une probabilité et je la donne en décimal ou en fraction.', val: 'Je contrôle qu’une probabilité est entre 0 et 1 et que les chemins font 1.', com: 'Je rédige une réponse claire, avec une phrase.' },
  c8: { app: 'Je repère le solide, ses dimensions et la position du plan de coupe.', ana: 'Je choisis la bonne formule de volume.', rea: 'Je calcule un volume et je convertis en litres.', val: 'Je contrôle que mon résultat est plausible et je conclus.', com: 'Je rédige une réponse claire, avec une phrase et l’unité.' }
};

module.exports = chk => {
  const E = {};
  /* ---------- chapitre 1 · calculs commerciaux et financiers ---------- */
  const C = q => 450 + 5 * q;
  chk(20 + 3 * 10 === 50 && 6 / 12 === .5 && 1000 * .02 * 1 === 20, 'éval c1 automatismes');
  chk(C(150) === 1200 && 14 * 150 === 2100 && 2100 - 1200 === 900 && 1200 / 150 === 8, 'éval c1 exercice 1 : coffrets de Léa');
  chk(Math.abs(2000 * .03 * 9 / 12 - 45) < 1e-9 && 2000 + 45 === 2045, 'éval c1 exercice 2 : placement');
  E.c1 = { lieu: 'Une boutique de coffrets de thé', duree: '45 min', grille: GR.c1, redac: 2,
    auto: [
      { t: 'Charges fixes : 20 €. Coût d’un article : 3 €. Quel est le coût total de 10 articles ?', comp: 'rea', pts: 1, a: '20 + 3 × 10 = 50 €', v: 50, tol: .006, w: 20, lab: 'coût total :' },
      { t: 'Le taux annuel d’un placement est de 6 %. Quel est son taux mensuel, en % ?', comp: 'ana', pts: 1, a: '6 ÷ 12 = 0,5 %', v: .5, tol: .006, w: 20, lab: 'taux mensuel :' },
      { t: '1 000 € sont placés 1 an à 2 % (intérêts simples). Quels sont les intérêts ?', comp: 'rea', pts: 1, a: '1 000 × 0,02 = 20 €', v: 20, tol: .006, w: 20, lab: 'intérêts :' }],
    exos: [
      { t: 'Les coffrets de Léa', intro: `<p>Léa vend des coffrets de thé. Chaque mois, elle paie ${H('450 € de charges fixes')}. Un coffret lui coûte ${H('5 €')} à fabriquer et elle le vend ${H('14 € HT')}. Ce mois-ci, elle vend ${H('150 coffrets')}.</p>`, qs: [
        { t: 'Calculer le coût total de la fabrication.', comp: 'rea', pts: 1, a: '450 + 5 × 150 = 1 200 €', v: 1200, tol: .006, w: 24, lab: 'coût total :' },
        { t: 'Calculer le résultat du mois.', comp: 'ana', pts: 1, a: 'recette : 14 × 150 = 2 100 € ; résultat : 2 100 − 1 200 = 900 €', v: 900, tol: .006, w: 24, lab: 'résultat :' },
        { t: 'Calculer le coût moyen d’un coffret.', comp: 'val', pts: 1, a: '1 200 ÷ 150 = 8 €', v: 8, tol: .006, w: 24, lab: 'coût moyen :' }] },
      { t: 'Le placement de Léa', intro: `<p>Léa place ${H('2 000 €')} à ${H('3 % par an')} pendant ${H('9 mois')}, en intérêts simples.</p>`, qs: [
        { t: 'Calculer les intérêts.', comp: 'app', pts: 1.5, a: 'n = 9 ÷ 12 = 0,75 an ; I = 2 000 × 0,03 × 0,75 = 45 €', v: 45, tol: .006, w: 24, lab: 'intérêts :' },
        { t: 'Calculer la valeur acquise.', comp: 'rea', pts: .5, a: '2 000 + 45 = 2 045 €', v: 2045, tol: .006, w: 24, lab: 'valeur acquise :' }] }] };
  /* ---------- chapitre 2 · résolution graphique ---------- */
  {
    const A = x => .2 * x, B = x => 30 + .05 * x, Cc = q => 800 + 6 * q, Rc = q => 16 * q;
    chk(2 * 4 + 3 === 11 && 10 * 50 === 300 + 4 * 50, 'éval c2 automatismes');
    chk(Math.abs(A(200) - B(200)) < 1e-9 && Math.abs(B(600) - 60) < 1e-9 && Math.abs(A(600) - 120) < 1e-9 && B(600) < A(600), 'éval c2 exercice 1 : imprimeurs');
    chk(Rc(80) === Cc(80) && Rc(100) - Cc(100) === 200, 'éval c2 exercice 2 : seuil');
    const g = MCVP.plot({ W: 600, H: 250, x: [0, 600, 100], y: [0, 140, 20], ml: 56, mt: 16, xl: 'flyers', yl: 'prix (€)', fine: true, lab: 'Prix des imprimeurs A et B selon le nombre de flyers' });
    const fig = `<div class="wfig">${S(600, 250, g.base + g.line(.2, 0, { stroke: MCVP.RED, w: 3 }) + g.line(.05, 30, { stroke: MCVP.BLUE, w: 3 }) + g.txt(560, A(560), 'imprimeur A', { a: 'end', fill: MCVP.RED, cls: '', dx: -10, dy: -4 }) + g.txt(560, B(560), 'imprimeur B', { a: 'end', fill: MCVP.BLUE, cls: '', dy: 22 }), 'Droite de l’imprimeur A partant de 0 ; droite de l’imprimeur B partant de 30 euros')}</div>`;
    E.c2 = { lieu: 'Une boutique de créations', duree: '45 min', grille: GR.c2, redac: 2,
      auto: [
        { t: 'f(x) = 2x + 3. Quelle est l’image de 4 ?', comp: 'rea', pts: 1, a: '2 × 4 + 3 = 11', v: 11, tol: .006, w: 20, lab: 'image :' },
        { t: 'Deux courbes se coupent au point (5 ; 40). Quelle est la solution de f(x) = g(x) ?', comp: 'ana', pts: 1, a: 'x = 5 (abscisse du point)', v: 5, tol: .006, w: 20, lab: 'x =' },
        { t: 'R(q) = 10q et C(q) = 300 + 4q. Quel est le seuil de rentabilité ?', comp: 'rea', pts: 1, a: '6q = 300, donc q = 50', v: 50, tol: .006, w: 20, lab: 'q =' }],
      exos: [
        { t: 'Deux imprimeurs', intro: `<p>Léa compare deux imprimeurs pour ses flyers : l’imprimeur A demande ${H('0,20 € par flyer')}, l’imprimeur B ${H('30 € de forfait + 0,05 € par flyer')}.</p>${fig}`, qs: [
          { t: 'Lire sur le graphique le nombre de flyers pour lequel les deux prix sont égaux.', comp: 'app', pts: 1, a: '200 flyers (croisement des droites)', v: 200, tol: .006, w: 24, lab: 'flyers :' },
          { t: 'Calculer le prix de l’imprimeur B pour 600 flyers.', comp: 'rea', pts: 1, a: '30 + 0,05 × 600 = 60 €', v: 60, tol: .006, w: 24, lab: 'prix :' },
          { t: 'Pour 600 flyers, quel imprimeur est le moins cher ?', comp: 'val', pts: 1, choices: ['l’imprimeur A', 'l’imprimeur B'], ok: 1, a: 'l’imprimeur B : 60 € contre 0,2 × 600 = 120 € ; sa droite est en dessous', v: null }] },
        { t: 'Le seuil de rentabilité', intro: `<p>Léa vend des cartes de vœux. Pour q cartes, son coût total est ${H('C(q) = 800 + 6q')} et sa recette ${H('R(q) = 16q')}, en euros.</p>`, qs: [
          { t: 'Résoudre R(q) = C(q) pour trouver le seuil de rentabilité.', comp: 'ana', pts: 1, a: '16q = 800 + 6q ; 10q = 800 ; q = 80 cartes', v: 80, tol: .006, w: 24, lab: 'q =' },
          { t: 'Calculer le résultat pour 100 cartes vendues.', comp: 'rea', pts: 1, a: '16 × 100 − (800 + 6 × 100) = 1 600 − 1 400 = 200 €', v: 200, tol: .006, w: 24, lab: 'résultat :' }] }] };
  }
  /* ---------- chapitre 3 · fonctions polynômes de degré 2 ---------- */
  {
    const B = x => -x * x + 16 * x - 48, A = x => x * (12 - x);
    chk(4 + 6 - 4 === 6 && (-4) ** 2 - 4 * 1 * 3 === 4, 'éval c3 automatismes');
    chk(B(10) === 12 && 16 * 16 - 4 * (-1) * (-48) === 64 && (-16 - 8) / (-2) === 12 && (-16 + 8) / (-2) === 4 && B(12) === 0 && B(4) === 0, 'éval c3 exercice 1 : gourdes');
    chk(A(6) === 36 && (0 + 12) / 2 === 6 && A(5) === 35 && A(7) === 35, 'éval c3 exercice 2 : coin dégustation');
    E.c3 = { lieu: 'Une boutique d’équipements de randonnée', duree: '45 min', grille: GR.c3, redac: 2,
      auto: [
        { t: 'f(x) = x² + 3x − 4. Calculer f(2).', comp: 'rea', pts: 1, a: '2² + 3 × 2 − 4 = 6', v: 6, tol: .006, w: 20, lab: 'f(2) =' },
        { t: 'La parabole de f(x) = − 3x² + x + 7 est ouverte…', comp: 'ana', pts: 1, choices: ['vers le haut', 'vers le bas'], ok: 1, a: 'vers le bas : a = − 3 est négatif', v: null },
        { t: 'Calculer le discriminant de x² − 4x + 3.', comp: 'rea', pts: 1, a: 'Δ = (− 4)² − 4 × 1 × 3 = 16 − 12 = 4', v: 4, tol: .006, w: 20, lab: 'Δ =' }],
      exos: [
        { t: 'Le prix des gourdes', intro: `<p>Une boutique vend des gourdes isothermes. Quand une gourde est vendue ${H('x euros')}, le bénéfice de la journée, en euros, est ${H('B(x) = − x² + 16x − 48')}, pour x compris entre 4 et 14.</p>`, qs: [
          { t: 'Calculer le bénéfice de la journée pour un prix de 10 €.', comp: 'app', pts: 1, a: 'B(10) = − 100 + 160 − 48 = 12 €', v: 12, tol: .006, w: 24, lab: 'bénéfice :' },
          { t: 'Calculer le discriminant Δ de B(x).', comp: 'rea', pts: 1, a: 'a = − 1, b = 16, c = − 48 : Δ = 16² − 4 × (− 1) × (− 48) = 256 − 192 = 64', v: 64, tol: .006, w: 24, lab: 'Δ =' },
          { t: 'Calculer le plus grand prix pour lequel le bénéfice est nul.', comp: 'ana', pts: 1, a: '√Δ = 8 ; x = (− 16 − 8) ÷ (− 2) = 12 € (l’autre racine est 4 €)', v: 12, tol: .006, w: 24, lab: 'prix :' }] },
        { t: 'Le coin dégustation', intro: `<p>Pour un salon, la boutique délimite un coin dégustation rectangulaire avec ${H('24 m')} de barrières. Si une longueur mesure ${H('x mètres')}, l’aire, en m², est ${H('A(x) = x(12 − x)')}.</p>`, qs: [
          { t: 'Déterminer la longueur x qui donne l’aire la plus grande.', comp: 'ana', pts: 1, a: 'les racines sont 0 et 12 ; le sommet est au milieu : x = 6 m', v: 6, tol: .006, w: 24, lab: 'x =' },
          { t: 'Calculer l’aire maximale et vérifier qu’elle est plus grande que A(5).', comp: 'val', pts: 1, a: 'A(6) = 6 × 6 = 36 m² ; A(5) = 35 m² < 36 m²', v: 36, tol: .006, w: 24, lab: 'aire maximale :' }] }] };
  }
  /* ---------- chapitre 4 · fonction dérivée et variations ---------- */
  {
    const B = x => -2 * x * x + 48 * x - 160, C = q => q * q + 4 * q + 50;
    chk(2 * 4 * 3 === 24 && 12 / 3 === 4, 'éval c4 automatismes');
    chk(-4 * 12 + 48 === 0 && B(12) === 128 && B(11) < 128 && B(13) < 128, 'éval c4 exercice 1 : paniers gourmands');
    chk(C(21) - C(20) === 45 && 2 * 20 + 4 === 44, 'éval c4 exercice 2 : coût marginal');
    E.c4 = { lieu: 'Une épicerie fine qui vend des paniers gourmands', duree: '45 min', grille: GR.c4, redac: 2,
      auto: [
        { t: 'f(x) = 4x². Calcule f′(3).', comp: 'rea', pts: 1, a: 'f′(x) = 8x, donc f′(3) = 24', v: 24, tol: .006, w: 20, lab: 'f′(3) :' },
        { t: 'f′(x) = − 3x + 12. Pour quelle valeur de x la dérivée s’annule-t-elle ?', comp: 'ana', pts: 1, a: '− 3x + 12 = 0, donc x = 4', v: 4, tol: .006, w: 20, lab: 'x =' },
        { t: 'Sur l’intervalle [2 ; 6], f′(x) est négative. Sur cet intervalle, la fonction f est…', comp: 'app', pts: 1, choices: ['croissante', 'décroissante', 'constante'], ok: 1, a: 'décroissante', v: null }],
      exos: [
        { t: 'Le prix des paniers', intro: `<p>Une épicerie fine vend des paniers gourmands. Pour un prix de vente de x euros (x entre 5 et 20), son bénéfice de la semaine est ${H('B(x) = − 2x² + 48x − 160')} (en euros).</p>`, qs: [
          { t: 'Choisir la fonction dérivée B′(x).', comp: 'rea', pts: 1, choices: ['− 4x + 48', '− 2x + 48', '− 4x − 160', '− 2x² + 48'], ok: 0, a: 'B′(x) = − 4x + 48', v: null },
          { t: 'Déterminer le prix pour lequel B′(x) = 0.', comp: 'ana', pts: 1, a: '− 4x + 48 = 0, donc x = 12 €', v: 12, tol: .006, w: 24, lab: 'prix :' },
          { t: 'Calculer le bénéfice maximal de la semaine.', comp: 'rea', pts: 1, a: 'B(12) = − 288 + 576 − 160 = 128 €', v: 128, tol: .006, w: 24, lab: 'bénéfice maximal :' }] },
        { t: 'Le panier de plus', intro: `<p>Le coût de fabrication de q paniers est ${H('C(q) = q² + 4q + 50')} euros.</p>`, qs: [
          { t: 'Calculer le coût marginal exact du 21ᵉ panier : C(21) − C(20).', comp: 'app', pts: 1, a: 'C(21) = 575 € ; C(20) = 530 € ; 575 − 530 = 45 €', v: 45, tol: .006, w: 24, lab: 'coût marginal :' },
          { t: 'La dérivée est C′(q) = 2q + 4. Calculer C′(20) et comparer au coût marginal exact.', comp: 'val', pts: 1, a: 'C′(20) = 44 € : très proche de 45 €', v: 44, tol: .006, w: 24, lab: 'C′(20) :' }] }] };
  }
  /* ---------- chapitre 5 · suites numériques ---------- */
  {
    const U = (l, k) => `${l}<sub>${k}</sub>`;
    chk(7 + 2 * 3 === 13 && 1 + 4 / 100 === 1.04 && 240 + 18 * 12 === 456 && (420 - 240) / 18 === 10, 'éval c5 automatismes et exercice 1');
    chk(Math.round(1500 * 1.06) === 1590 && Math.round(1500 * Math.pow(1.06, 12)) === 3018, 'éval c5 exercice 2');
    E.c5 = { lieu: 'Le club client d’une boutique de prêt-à-porter', duree: '45 min', grille: GR.c5, redac: 2,
      auto: [
        { t: `Suite arithmétique : ${U('u', 0)} = 7 et r = 3. Combien vaut ${U('u', 2)} ?`, comp: 'rea', pts: 1, a: '7 + 2 × 3 = 13', v: 13, tol: .006, w: 20, lab: `${U('u', 2)} =` },
        { t: 'Un prix augmente de 4 % chaque mois. Quelle est la raison q de la suite géométrique ?', comp: 'ana', pts: 1, a: '1 + 4 ÷ 100 = 1,04', v: 1.04, tol: .0006, w: 20, lab: 'q =' },
        { t: `${U('u', 'n')} = 50 − 2n. La suite (${U('u', 'n')}) est…`, comp: 'ana', pts: 1, choices: ['croissante', 'décroissante'], ok: 1, a: `décroissante : ${U('u', 'n+1')} − ${U('u', 'n')} = − 2`, v: null }],
      exos: [
        { t: 'Les adhérents du club', intro: `<p>Le club client de la boutique compte ${H('240 adhérents')} à son ouverture (mois 0). Il gagne ${H('18 adhérents par mois')}. On note ${U('u', 'n')} le nombre d’adhérents au mois n.</p>`, qs: [
          { t: 'Donner la raison r de la suite (u<sub>n</sub>).', comp: 'app', pts: 1, a: 'r = 18 (suite arithmétique)', v: 18, tol: .006, w: 24, lab: 'r =' },
          { t: `Calculer ${U('u', 12)}, le nombre d’adhérents au mois 12.`, comp: 'rea', pts: 1, a: '240 + 12 × 18 = 456 adhérents', v: 456, tol: .006, w: 24, lab: `${U('u', 12)} =` },
          { t: 'Au bout de combien de mois le club compte-t-il 420 adhérents ?', comp: 'rea', pts: 1, a: '240 + 18n = 420 donne 18n = 180, n = 10 mois', v: 10, tol: .006, w: 24, lab: 'nombre de mois :' }] },
        { t: 'La lettre d’information', intro: `<p>La lettre d’information de la boutique a ${H('1 500 abonnés')} au mois 0. Le nombre d’abonnés augmente de ${H('6 % par mois')}. On note ${U('v', 'n')} le nombre d’abonnés au mois n.</p>`, qs: [
          { t: `Calculer ${U('v', 1)}.`, comp: 'rea', pts: 1, a: '1 500 × 1,06 = 1 590 abonnés', v: 1590, tol: .006, w: 24, lab: `${U('v', 1)} =` },
          { t: `Calculer ${U('v', 12)}, arrondi à l’unité.`, comp: 'val', pts: 1, a: '1 500 × 1,06<sup>12</sup> ≈ 3 018 abonnés', v: 3018, tol: .6, w: 24, lab: `${U('v', 12)} ≈` }] }] };
  }
  /* ---------- chapitre 6 · statistique à deux variables ---------- */
  {
    const { tab, MCVP } = require('./kit3e');
    const P = [[2, 14], [3, 19], [4, 23], [5, 30], [6, 34], [7, 36]], F = MCVP.fit(P), r = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
    chk((4 + 6 + 11) / 3 === 7 && 3 * 5 + 4 === 19, 'éval c6 automatismes');
    chk(F.mx === 4.5 && F.my === 26 && r(F.a, 2) === 4.63 && r(F.b, 2) === 5.17 && r(F.r2, 3) === .981 && r(4.63 * 8 + 5.17, 2) === 42.21, 'éval c6 exercices');
    E.c6 = { lieu: 'Le magasin de décoration « Atelier Nacre »', duree: '45 min', grille: GR.c6, redac: 2,
      auto: [
        { t: 'Calculer la moyenne de 4 ; 6 et 11.', comp: 'rea', pts: 1, a: '21 ÷ 3 = 7', v: 7, tol: .006, w: 20, lab: 'moyenne :' },
        { t: 'Une droite d’ajustement a pour équation y = 3x + 4. Calculer y pour x = 5.', comp: 'rea', pts: 1, a: '3 × 5 + 4 = 19', v: 19, tol: .006, w: 20, lab: 'y =' },
        { t: 'Le tableur donne R² = 0,97. L’ajustement affine est-il pertinent ?', comp: 'val', pts: 1, choices: ['oui', 'non'], ok: 0, a: 'oui : 0,97 est proche de 1', v: null }],
      exos: [
        { t: 'Les ventes du samedi', intro: `<p>Le samedi, le magasin note le nombre de vendeurs x et les ventes y (en centaines d’euros).</p>${tab(['vendeurs x', '2', '3', '4', '5', '6', '7'], [['ventes y', '14', '19', '23', '30', '34', '36']], 'dt-c')}`, qs: [
          { t: 'Calculer l’abscisse du point moyen G (moyenne des x).', comp: 'app', pts: 1, a: '27 ÷ 6 = 4,5', v: 4.5, tol: .006, w: 24, lab: 'moyenne des x :' },
          { t: 'Calculer l’ordonnée du point moyen G (moyenne des y).', comp: 'rea', pts: 1, a: '156 ÷ 6 = 26', v: 26, tol: .006, w: 24, lab: 'moyenne des y :' }] },
        { t: 'Estimer les ventes', intro: `<p>Le tableur donne la droite d’ajustement ${H('y = 4,63x + 5,17')} et ${H('R² ≈ 0,981')}.</p>`, qs: [
          { t: 'L’ajustement affine est-il pertinent ?', comp: 'val', pts: 1, choices: ['oui, car R² est proche de 1', 'non, car R² est loin de 1'], ok: 0, a: 'oui : R² ≈ 0,981 est proche de 1', v: null },
          { t: 'Estimer les ventes avec 8 vendeurs, en centaines d’euros.', comp: 'rea', pts: 1, a: '4,63 × 8 + 5,17 = 42,21', v: 42.21, tol: .006, w: 24, lab: 'ventes :' },
          { t: 'Cette estimation pour 8 vendeurs est…', comp: 'ana', pts: 1, choices: ['une interpolation', 'une extrapolation'], ok: 1, a: 'une extrapolation : 8 est en dehors des données (de 2 à 7)', v: null }] }] };
  }
  /* ---------- chapitre 7 · probabilités ---------- */
  {
    chk(3 / 6 === .5 && rnd(1 - .35, 2) === .65, 'éval c7 automatismes');
    chk(64 + 16 === 80 && 66 + 54 === 120 && 64 + 66 === 130 && 16 + 54 === 70 && 80 / 200 === .4 && 16 / 200 === .08 && 64 / 80 === .8, 'éval c7 exercice 1 : salon');
    chk(rnd(.25 * .4, 4) === .1 && rnd(.75 * .2, 4) === .15 && rnd(.1 + .15, 4) === .25, 'éval c7 exercice 2 : agence');
    const T7 = `<table class="dt tcx dt-sm dt-c"><thead><tr><th></th><th>femme</th><th>homme</th><th>total</th></tr></thead><tbody><tr><th>rendez-vous en ligne</th><td>64</td><td>16</td><td>80</td></tr><tr><th>rendez-vous par téléphone</th><td>66</td><td>54</td><td>120</td></tr><tr><th>total</th><td>130</td><td>70</td><td>200</td></tr></tbody></table>`;
    E.c7 = { lieu: 'Un salon de coiffure et une agence de voyages', duree: '45 min', grille: GR.c7, redac: 2,
      auto: [
        { t: 'On lance un dé équilibré à 6 faces. Quelle est la probabilité d’obtenir un nombre pair ?', comp: 'rea', pts: 1, a: '3 ÷ 6 = 0,5', v: .5, tol: .006, pc: 1, w: 20, lab: 'probabilité :' },
        { t: 'P(A) = 0,35. Quelle est la probabilité de l’évènement contraire « non A » ?', comp: 'rea', pts: 1, a: '1 − 0,35 = 0,65', v: .65, tol: .006, pc: 1, w: 20, lab: 'probabilité :' },
        { t: 'Comment se lit « A ∩ B » ?', comp: 'app', pts: 1, choices: ['A et B', 'A ou B', 'non A'], ok: 0, a: 'A et B (l’intersection)', v: null }],
      exos: [
        { t: 'Le salon Studio Mèche', intro: `<p>Le salon de coiffure Studio Mèche classe ${H('200 clients')} selon leur façon de prendre rendez-vous. On choisit un client au hasard.</p>${T7}`, qs: [
          { t: 'Calculer la probabilité que le client ait pris rendez-vous en ligne.', comp: 'app', pts: 1, a: '80 ÷ 200 = 0,4', v: .4, tol: .006, pc: 1, w: 24, lab: 'probabilité :' },
          { t: 'Calculer la probabilité que le client soit un homme ayant pris rendez-vous en ligne.', comp: 'rea', pts: 1, a: '16 ÷ 200 = 0,08', v: .08, tol: .006, pc: 1, w: 24, lab: 'probabilité :' },
          { t: 'Sachant que le client a pris rendez-vous en ligne, calculer la probabilité que ce soit une femme.', comp: 'ana', pts: 1, a: '64 ÷ 80 = 0,8', v: .8, tol: .006, pc: 1, w: 24, lab: 'probabilité :' }] },
        { t: 'L’agence Horizons', intro: `<p>Dans l’agence de voyages Horizons, ${H('25 %')} des clients réservent un séjour à l’étranger (E). Parmi eux, ${H('40 %')} prennent une assurance annulation (A) ; parmi les autres clients, ${H('20 %')}. On choisit un client au hasard.</p>`, qs: [
          { t: 'Calculer la probabilité que le client réserve à l’étranger et prenne l’assurance.', comp: 'rea', pts: 1, a: '0,25 × 0,4 = 0,1', v: .1, tol: .006, pc: 1, w: 24, lab: 'probabilité :' },
          { t: 'Calculer la probabilité que le client prenne l’assurance.', comp: 'val', pts: 1, a: '0,1 + 0,75 × 0,2 = 0,1 + 0,15 = 0,25', v: .25, tol: .006, pc: 1, w: 24, lab: 'probabilité :' }] }] };
  }
  /* ---------- chapitre 8 · géométrie dans l’espace ---------- */
  {
    chk(5 * 4 * 3 === 60 && 2 * 1000 === 2000 && 60 * 40 * 90 === 216000 && 216000 / 1000 === 216, 'éval c8 automatismes et exercice 1 : présentoir');
    const Vc = Math.PI * 9 * 8 / 3;
    chk(Math.abs(Vc - 24 * Math.PI) < 1e-9 && Math.round(Vc * 100) / 100 === 75.4 && Math.floor(1000 / Vc) === 13, 'éval c8 exercice 2 : boîtes de dragées');
    E.c8 = { lieu: 'La vitrine d’une boutique de confiseries', duree: '45 min', grille: GR.c8, redac: 2,
      auto: [
        { t: 'Quel est le volume d’un pavé droit de 5 cm × 4 cm × 3 cm, en cm³ ?', comp: 'rea', pts: 1, a: '5 × 4 × 3 = 60 cm³', v: 60, tol: .006, w: 20, lab: 'volume :' },
        { t: 'Combien de cm³ y a-t-il dans 2 L ?', comp: 'rea', pts: 1, a: '2 × 1 000 = 2 000 cm³', v: 2000, tol: .006, w: 20, lab: 'volume :' },
        { t: 'Un cylindre est coupé par un plan parallèle à sa base. Quelle est la forme de la section ?', comp: 'app', pts: 1, choices: ['un rectangle', 'un disque', 'un triangle'], ok: 1, a: 'un disque, de même rayon que la base', v: null }],
      exos: [
        { t: 'Le présentoir de la vitrine', intro: `<p>Dans la vitrine, un présentoir est un pavé droit de ${H('60 cm de long')}, ${H('40 cm de profondeur')} et ${H('90 cm de haut')}.</p>`, qs: [
          { t: 'Calculer le volume du présentoir, en cm³.', comp: 'rea', pts: 1, a: '60 × 40 × 90 = 216 000 cm³', v: 216000, tol: .006, w: 28, lab: 'volume :' },
          { t: 'Convertir ce volume en litres.', comp: 'rea', pts: 1, a: '216 000 ÷ 1 000 = 216 L', v: 216, tol: .006, w: 24, lab: 'volume :' },
          { t: 'On coupe le présentoir par un plan parallèle à sa face avant (60 cm × 90 cm). Quelle est la forme de la section ?', comp: 'app', pts: 1, choices: ['un rectangle de 60 cm sur 90 cm', 'un carré de 40 cm de côté', 'un disque'], ok: 0, a: 'un rectangle de 60 cm sur 90 cm, identique à la face avant', v: null }] },
        { t: 'Les boîtes de dragées', intro: `<p>La boutique vend des dragées dans des boîtes en forme de ${H('cône')} : ${H('rayon 3 cm')}, ${H('hauteur 8 cm')}. Elle a ${H('1 L de dragées')} à répartir.</p>`, qs: [
          { t: 'Calculer le volume d’une boîte, en cm³, arrondi au centième.', comp: 'ana', pts: 1.5, a: 'π × 3² × 8 ÷ 3 = 24π ≈ 75,40 cm³', v: 75.4, tol: .006, w: 24, lab: 'volume :' },
          { t: 'Combien de boîtes peut-on remplir complètement avec 1 L de dragées ?', comp: 'val', pts: .5, a: '1 000 ÷ 75,40 ≈ 13,26 : 13 boîtes', v: 13, tol: .006, w: 24, lab: 'nombre de boîtes :' }] }] };
  }
  return E;
};
