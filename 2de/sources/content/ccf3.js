/* Maths et MCV 2de — trois devoirs bilan sur 20 points (1 heure) : A (chapitres 1 à 3), B (chapitres 4 à 6), C (chapitres 7 et 8 + rappels).
   Partie 1 : 6 automatismes sans calculatrice (6 points) · Partie 2 : trois situations professionnelles, calculatrice autorisée (12 points) · Rédaction : 2 points.
   Les boutiques sont inventées. Toutes les réponses sont vérifiées par le code (chk) avant l’impression.
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). */
'use strict';
const K = require('./kit3e');
const { H } = K;
const TOL = require('./tolfix');

module.exports = chk => {
  const r2 = x => Math.round(x * 100) / 100;
  /* grille d’évaluation commune aux trois devoirs */
  const GR = { app: 'Je repère les données utiles dans l’énoncé (valeurs, unités, tableau).', ana: 'Je choisis le bon calcul ou la bonne formule.', rea: 'Je calcule correctement, avec la bonne unité.', val: 'Je contrôle que le résultat est vraisemblable et je réponds à la question posée.', com: 'Je rédige une réponse claire et je présente mes calculs.' };
  /* raccourcis : numérique (num), choix (qcm), justification (txt) */
  const num = (t, comp, a, v, o = {}) => ({ t, comp, pts: 1, a, v, w: 20, ...o });
  const qcm = (t, comp, choices, ok, a) => ({ t, comp, pts: 1, choices, ok, a, v: null });
  const txt = (t, comp, a, lines = 2) => ({ t, comp, pts: 1, a, v: null, lines });

  /* ================= devoir A · chapitres 1 à 3 ================= */
  chk(r2(85 * .2) === 17 && 60 * .7 === 42 && 50 * 1.2 === 60 && (8 + 12 + 10 + 14) / 4 === 11 && (21 - 6) / 3 === 5 && 12 >= 10 && 12 < 20, 'devoir A · partie 1');
  chk(80 * .25 === 20 && 80 - 20 === 60 && 60 / 1.2 === 50 && 50 > 45 && 50 - 45 === 5, 'devoir A · ex. 1');
  const T = [2, 3, 5, 5, 6, 7, 7, 8, 8, 9], sT = T.reduce((a, b) => a + b, 0);
  chk(sT === 60 && sT / 10 === 6 && (T[4] + T[5]) / 2 === 6.5 && T.filter(x => x >= 8).length === 3 && 100 * 3 / 10 === 30 && 3 < 5, 'devoir A · ex. 2');
  chk(15 * 6 === 90 && 40 + 5 * 6 === 70 && 15 * 4 === 40 + 5 * 4 && (40) / (15 - 5) === 4 && 15 * 10 === 150 && 40 + 5 * 10 === 90 && 90 < 150, 'devoir A · ex. 3');
  const A = { id: 'A', titre: 'Chapitres 1 à 3', grille: GR, redac: 2,
    auto: [
      num('Calcule 20 % de 85 €.', 'rea', '85 × 0,20 = 17 €', 17),
      num('Un prix de 60 € baisse de 30 %. Quel est le nouveau prix, en euros ?', 'rea', '60 × 0,70 = 42 €', 42),
      num('Un article coûte 50 € hors taxes (HT). La TVA est de 20 %. Quel est son prix TTC, en euros ?', 'rea', '50 × 1,20 = 60 €', 60),
      num('Calcule la moyenne de 8 ; 12 ; 10 ; 14.', 'rea', '(8 + 12 + 10 + 14) ÷ 4 = 44 ÷ 4 = 11', 11),
      num('Résous 3x + 6 = 21.', 'rea', '3x = 21 − 6 = 15, donc x = 15 ÷ 3 = 5', 5),
      qcm('Le nombre 12 appartient-il à l’intervalle [10 ; 20[ ?', 'ana', ['oui', 'non'], 0, 'oui : 10 ≤ 12 et 12 < 20')],
    exos: [
      { t: 'Les soldes d’une boutique', intro: `<p>Une boutique de vêtements (inventée) solde un manteau affiché ${H('80 € TTC')} avec une remise de ${H('25 %')}. La TVA est de ${H('20 %')}. Le magasin a acheté ce manteau ${H('45 € HT')}.</p>`, qs: [
        num('Calculer le montant de la remise, en euros.', 'app', '80 × 0,25 = 20 €', 20),
        num('Calculer le prix soldé TTC, en euros.', 'rea', '80 − 20 = 60 €', 60),
        num('Calculer le prix soldé hors taxes (HT), en euros.', 'ana', '60 ÷ 1,20 = 50 € HT', 50),
        txt('Le magasin vend-il encore ce manteau plus cher que son prix d’achat ? Justifier avec les prix HT.', 'val', 'Oui : le prix de vente HT est 50 € et le prix d’achat HT est 45 €. Le magasin garde 5 € de marge.')] },
      { t: 'Le temps d’attente en caisse', intro: `<p>Un magasin (inventé) a relevé le temps d’attente, en minutes, de ${H('10 clients')} en caisse : ${H('2 ; 3 ; 5 ; 5 ; 6 ; 7 ; 7 ; 8 ; 8 ; 9')}.</p>`, qs: [
        num('Calculer le temps d’attente moyen, en minutes.', 'rea', '(2 + 3 + 5 + 5 + 6 + 7 + 7 + 8 + 8 + 9) ÷ 10 = 60 ÷ 10 = 6 minutes', 6),
        num('Calculer la médiane de cette série, en minutes.', 'rea', 'Les valeurs centrales sont 6 et 7 : (6 + 7) ÷ 2 = 6,5 minutes', 6.5),
        num('Calculer le pourcentage de clients qui ont attendu 8 minutes ou plus.', 'ana', '8, 8 et 9 : 3 clients sur 10, soit 30 %', 30, { lab: 'pourcentage :' }),
        txt('Un client affirme : « Plus de la moitié des clients attendent 8 minutes ou plus. » A-t-il raison ? Justifier.', 'val', 'Non : seulement 30 % des clients attendent 8 minutes ou plus, ce qui est moins de la moitié.')] },
      { t: 'La location d’un stand', intro: `<p>Un salon (inventé) propose deux formules pour louer un stand. Formule A : ${H('15 € par jour')}. Formule B : ${H('40 € de forfait')} puis ${H('5 € par jour')}.</p>`, qs: [
        num('Calculer le prix de la formule A pour 6 jours, en euros.', 'rea', '15 × 6 = 90 €', 90),
        num('Calculer le prix de la formule B pour 6 jours, en euros.', 'rea', '40 + 5 × 6 = 70 €', 70),
        num('Pour combien de jours les deux formules coûtent-elles le même prix ? On résout 15x = 40 + 5x.', 'ana', '15x − 5x = 40, donc 10x = 40 et x = 4 jours', 4, { lab: 'nombre de jours :' }),
        txt('Pour 10 jours, quelle formule est la moins chère ? Justifier avec les deux prix.', 'val', 'Formule A : 15 × 10 = 150 €. Formule B : 40 + 5 × 10 = 90 €. La formule B est la moins chère.')] }] };

  /* ================= devoir B · chapitres 4 à 6 ================= */
  chk(80 * 1.25 === 100 && 3 * 4 + 2 === 14 && r2(1 - .2) === .8 && 8 / 40 === .2 && 1000 * .03 * 2 === 60 && -2 < 0, 'devoir B · partie 1');
  chk(12 * 15 === 180 && 180 * .9 === 162 && r2(162 * 1.2) === 194.4 && 194.4 <= 200, 'devoir B · ex. 1');
  chk(5 * 3 + 8 === 23 && (48 - 8) / 5 === 8 && r2((31 - 8) / 5) === 4.6 && !Number.isInteger(4.6), 'devoir B · ex. 2');
  chk(10 / 50 === .2 && r2(1 - .2) === .8 && .2 * 600 === 120 && 6 / 20 === .3, 'devoir B · ex. 3');
  const B = { id: 'B', titre: 'Chapitres 4 à 6', grille: GR, redac: 2,
    auto: [
      num('Un prix de 80 € augmente de 25 %. Quel est le nouveau prix, en euros ?', 'rea', '80 × 1,25 = 100 €', 100),
      num('Une baisse de 20 % correspond à un coefficient multiplicateur de combien ?', 'ana', '1 − 0,20 = 0,8', 0.8, { w: 16 }),
      num('On donne f(x) = 3x + 2. Calcule f(4).', 'rea', 'f(4) = 3 × 4 + 2 = 14', 14),
      num('Une boîte contient 40 tickets dont 8 gagnants. Quelle est la probabilité de tirer un ticket gagnant ? (nombre décimal)', 'rea', '8 ÷ 40 = 0,2', 0.2, { w: 16 }),
      num('Calcule l’intérêt simple de 1 000 € placés à 3 % pendant 2 ans, en euros.', 'rea', '1 000 × 0,03 × 2 = 60 €', 60),
      qcm('La fonction affine f(x) = −2x + 5 est :', 'ana', ['croissante', 'décroissante'], 1, 'décroissante : le coefficient directeur −2 est négatif')],
    exos: [
      { t: 'Le devis d’une commande', intro: `<p>Une boutique (inventée) établit un devis pour ${H('12 articles')} à ${H('15 € HT')} l’unité. Elle accorde une remise de ${H('10 %')} sur le total HT, puis ajoute une TVA de ${H('20 %')}. Le client dispose de ${H('200 €')}.</p>`, qs: [
        num('Calculer le montant HT avant remise, en euros.', 'app', '12 × 15 = 180 € HT', 180),
        num('Calculer le montant HT après la remise de 10 %, en euros.', 'rea', '180 × 0,90 = 162 € HT', 162),
        num('Calculer le montant TTC de la commande, en euros.', 'rea', '162 × 1,20 = 194,40 € TTC', 194.4),
        txt('Le client peut-il payer avec ses 200 € ? Justifier.', 'val', 'Oui : le montant TTC est 194,40 €, inférieur à 200 €.')] },
      { t: 'La location de vélos', intro: `<p>Une boutique de location (inventée) calcule le prix à payer avec la fonction ${H('P(x) = 5x + 8')}, où x est le nombre d’heures de location et P(x) le prix en euros.</p>`, qs: [
        num('Calculer le prix de 3 heures de location, en euros.', 'rea', 'P(3) = 5 × 3 + 8 = 23 €', 23),
        num('Un client a payé 48 €. Combien d’heures a-t-il loué ? On résout 5x + 8 = 48.', 'ana', '5x = 48 − 8 = 40, donc x = 40 ÷ 5 = 8 heures', 8, { lab: 'durée (en h) :' }),
        qcm('Dans P(x) = 5x + 8, que représente le coefficient directeur 5 ?', 'app', ['le prix d’une heure de location', 'le prix payé au départ', 'le nombre d’heures'], 0, 'le prix d’une heure de location (5 € par heure ; 8 € est le prix de départ)'),
        txt('Un client dit avoir payé 31 € pour un nombre entier d’heures. Est-ce possible ? Justifier.', 'val', 'On résout 5x + 8 = 31 : x = 23 ÷ 5 = 4,6. Ce n’est pas un nombre entier d’heures : ce n’est pas possible.')] },
      { t: 'Le jeu de la caisse', intro: `<p>Une boutique (inventée) organise un jeu : une urne contient ${H('50 tickets')} dont ${H('10 gagnants')}. Chaque client tire un ticket au hasard. ${H('600 clients')} vont jouer une fois chacun.</p>`, qs: [
        num('Calculer la probabilité de gagner (nombre décimal).', 'rea', '10 ÷ 50 = 0,2', 0.2, { w: 16 }),
        num('Calculer la probabilité de ne pas gagner (nombre décimal).', 'rea', '1 − 0,2 = 0,8', 0.8, { w: 16 }),
        num('Prévoir le nombre de gagnants parmi les 600 clients.', 'ana', '0,2 × 600 = 120 gagnants', 120, { lab: 'gagnants prévus :' }),
        txt('Un test sur 20 clients donne 6 gagnants, soit 30 %. Le jeu est-il truqué ? Justifier.', 'val', 'Non, on ne peut pas conclure : sur un petit échantillon de 20 clients, la fréquence fluctue autour de 20 %. 30 % reste possible avec le hasard.')] }] };

  /* ================= devoir C · chapitres 7 et 8 + rappels ================= */
  chk(9 * 5 === 45 && 3 ** 3 === 27 && 6 * 6 + 8 * 8 === 100 && 50 - 30 === 20 && r2(60 * .15) === 9 && 3 * 3 === 9, 'devoir C · partie 1');
  chk(7 * 4 === 28 && 28 * 9 === 252 && 2 * (7 + 4) === 22 && 22 * 4 === 88 && 252 + 88 === 340 && 340 <= 350, 'devoir C · ex. 1');
  chk(50 * 50 + 120 * 120 === 16900 && 130 * 130 === 16900 && 125 < 130 && 50 * 120 === 6000 && 6000 * 1.5 * 1.5 === 13500, 'devoir C · ex. 2');
  chk(90 + 40 === 130 && 130 / 200 === .65 && 100 * 90 / 120 === 75 && 100 * 40 / 80 === 50 && 50 < 75 && 120 + 80 === 200, 'devoir C · ex. 3');
  const C = { id: 'C', titre: 'Chapitres 7 et 8 et rappels', grille: GR, redac: 2,
    auto: [
      num('Un rectangle mesure 9 m sur 5 m. Calcule son aire, en m².', 'rea', '9 × 5 = 45 m²', 45),
      num('Un cube a une arête de 3 cm. Calcule son volume, en cm³.', 'rea', '3 × 3 × 3 = 27 cm³', 27),
      num('Un triangle rectangle a des côtés de l’angle droit de 6 cm et 8 cm. Calcule son hypoténuse, en cm.', 'rea', '6² + 8² = 36 + 64 = 100 ; c = 10 cm', 10),
      num('Dans un tableau à double entrée, le total d’une ligne est 50 et une case de cette ligne vaut 30. Que vaut l’autre case ?', 'rea', '50 − 30 = 20', 20),
      num('Calcule 15 % de 60 €.', 'rea', '60 × 0,15 = 9 €', 9),
      qcm('Un agrandissement de coefficient 3 multiplie les aires par :', 'ana', ['3', '6', '9'], 2, '9 : les aires sont multipliées par k² = 3 × 3')],
    exos: [
      { t: 'Le stand à aménager', intro: `<p>Un salon (inventé) loue un stand rectangulaire de ${H('7 m de long')} sur ${H('4 m de large')}. La moquette coûte ${H('9 € le m²')} et la guirlande qui fait le tour du stand coûte ${H('4 € le mètre')}. Le budget est de ${H('350 €')}.</p>`, qs: [
        num('Calculer l’aire du stand, en m².', 'app', '7 × 4 = 28 m²', 28),
        num('Calculer le prix de la moquette qui recouvre tout le stand, en euros.', 'rea', '28 × 9 = 252 €', 252),
        num('Calculer le prix de la guirlande qui fait le tour du stand, en euros.', 'rea', 'Périmètre : 2 × (7 + 4) = 22 m ; 22 × 4 = 88 €', 88),
        txt('Le budget de 350 € est-il suffisant pour la moquette et la guirlande ? Justifier.', 'val', '252 + 88 = 340 €, inférieur à 350 € : le budget est suffisant.')] },
      { t: 'Le tube dans la caisse', intro: `<p>Une boutique (inventée) range des tubes d’affiches dans une caisse dont le fond est un rectangle de ${H('50 cm sur 120 cm')}. Un tube peut être posé en diagonale sur le fond. Un tube mesure ${H('125 cm')}.</p>`, qs: [
        num('Calculer 50² + 120².', 'app', '50² + 120² = 2 500 + 14 400 = 16 900', 16900),
        num('Calculer la longueur de la diagonale du fond, en cm.', 'rea', 'c = √16 900 = 130 cm', 130),
        txt('Le tube de 125 cm peut-il être posé sur le fond de la caisse ? Justifier avec la diagonale.', 'val', 'La diagonale mesure 130 cm. Le tube de 125 cm est plus court : il peut être posé.'),
        num('Le fond est agrandi avec un coefficient k = 1,5. Son aire de départ est 6 000 cm². Calculer la nouvelle aire, en cm².', 'ana', 'Les aires sont multipliées par k² = 1,5 × 1,5 = 2,25 : 6 000 × 2,25 = 13 500 cm²', 13500)] },
      { t: 'Le sondage de satisfaction', intro: `<p>Une boutique (inventée) a interrogé ${H('200 clients')} : ${H('120')} sortaient du rayon vêtements et ${H('80')} du rayon chaussures. Parmi les clients du rayon vêtements, ${H('90')} sont satisfaits. Parmi ceux du rayon chaussures, ${H('40')} sont satisfaits.</p>`, qs: [
        num('On choisit un client au hasard parmi les 200. Calculer la probabilité qu’il soit satisfait (nombre décimal).', 'rea', '(90 + 40) ÷ 200 = 130 ÷ 200 = 0,65', 0.65, { w: 16 }),
        num('Parmi les clients du rayon vêtements, calculer le pourcentage de clients satisfaits.', 'rea', '90 ÷ 120 = 0,75, soit 75 %', 75, { lab: 'vêtements :' }),
        num('Parmi les clients du rayon chaussures, calculer le pourcentage de clients satisfaits.', 'rea', '40 ÷ 80 = 0,50, soit 50 %', 50, { lab: 'chaussures :' }),
        txt('Quel rayon a le plus besoin d’améliorer l’accueil ? Justifier avec les pourcentages.', 'val', 'Le rayon chaussures : 50 % de clients satisfaits contre 75 % pour le rayon vêtements.')] }] };

  const L = [A, B, C];
  L.forEach(sj => { const tot = [...sj.auto, ...sj.exos.flatMap(x => x.qs)].reduce((a, q) => a + q.pts, 0) + sj.redac;
    chk(tot === 20, `devoir ${sj.id} : le barème doit faire 20 points (${tot})`);
    chk(sj.auto.reduce((a, q) => a + q.pts, 0) === 6 && sj.exos.length === 3 && sj.exos.every(x => x.qs.length === 4), `devoir ${sj.id} : 6 automatismes et 3 exercices de 4 questions`);
    TOL.all(sj, chk, `devoir ${sj.id}`); });
  return L;
};
