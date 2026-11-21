'use strict';
/* Glossaire · chapitre 8 · tableaux à double entrée — Tom Rougeaud, code écrit avec Claude (Anthropic) */
module.exports = ({ sv, t, box, W }) => {
  const RED = '#C2332A';
  /* petit tableau 2 × 2 avec libellés ; hot = case en foncé */
  const mini = (vals, hot) => {
    let s = t(115, 22, 'carte', { fs: 12, c: 'kt' }) + t(175, 22, 'espèces', { fs: 12, c: 'kt' }) + t(52, 50, 'matin', { fs: 12, c: 'kt', a: 'end' }) + t(52, 84, 'après-midi', { fs: 12, c: 'kt', a: 'end' });
    vals.forEach((r, i) => r.forEach((v, j) => { const h = hot && hot[0] === i && hot[1] === j; s += box(86 + j * 60, 30 + i * 34, 58, 30, h ? 'k' : 'k2') + t(115 + j * 60, 51 + i * 34, String(v), { fs: 15, c: h ? 'tw' : 'tx' }); }));
    return s;
  };
  return [
    W('double', 'le tableau à double entrée', sv(mini([[30, 20], [35, 15]], [0, 0]) + t(144, 112, 'ligne × colonne = effectif', { fs: 12, c: 'tx' }), 'Un tableau avec deux lignes et deux colonnes dont une case est en foncé'), 'tableau qui croise deux caractères : une ligne × une colonne', 'Le tableau croise le moment de la journée et le mode de paiement.', { formule: 'ligne × colonne = effectif' }),
    W('effectifcase', 'l’effectif d’une case', sv(mini([[30, 20], [35, 15]], [0, 0]) + t(144, 112, 'matin et carte : 30 clients', { fs: 12, c: 'kt' }), 'Un tableau où la case matin carte vaut 30'), 'nombre d’individus qui ont les deux caractères de la case', 'Dans la case « matin et carte », il y a 30 clients.', { formule: 'effectif = nombre de clients de la case' }),
    W('totalligne', 'le total d’une ligne', sv(mini([[30, 20], [35, 15]]) + `<rect x="82" y="26" width="124" height="38" fill="none" stroke="${RED}" stroke-width="2.4" stroke-dasharray="6 4"/>` + t(144, 112, '30 + 20 = 50 le matin', { fs: 13, c: 'kt' }), 'Un tableau où la ligne du matin est entourée en pointillés rouges'), 'somme de toutes les cases d’une ligne (ou d’une colonne)', 'Le total de la ligne du matin est 30 + 20 = 50.', { formule: 'total = somme des cases' }),
    W('parmi', 'le mot « parmi »', sv(mini([[30, 20], [35, 15]]) + `<rect x="82" y="26" width="124" height="38" fill="none" stroke="${RED}" stroke-width="2.4" stroke-dasharray="6 4"/>` + t(144, 112, 'parmi le matin : 30 ÷ 50 = 60 %', { fs: 13, c: 'kt' }), 'Un tableau où la ligne du matin est entourée : on divise par le total de cette ligne'), 'on se limite à un groupe et on divise par le total du groupe', 'Parmi les clients du matin, 60 % paient par carte.', { formule: 'effectif ÷ total du groupe' }),
    W('ecartpoints', 'l’écart en points', sv(box(40, 34, 120, 22) + box(40, 64, 168, 22, 'k') + t(176, 51, '60 %', { fs: 13, c: 'tx' }) + t(224, 81, '70 %', { fs: 13, c: 'tx' }) + t(144, 112, '70 − 60 = 10 points', { fs: 13, c: 'kt' }), 'Deux barres de 60 pour cent et 70 pour cent : l’écart est de 10 points'), 'différence entre deux pourcentages', 'Entre 60 % et 70 %, l’écart est de 10 points.', { formule: 'écart = grand % − petit %' }),
    W('probatab', 'la probabilité avec un tableau', sv(mini([[30, 20], [35, 15]], [0, 0]) + t(144, 112, 'P = 30 ÷ 100 = 0,3', { fs: 13, c: 'kt' }), 'Un tableau de 100 clients : la probabilité de la case matin carte est 30 sur 100'), 'cas favorables ÷ cas possibles, pour un client choisi au hasard', 'La probabilité de choisir un client du matin qui paie par carte est 0,3.', { formule: 'P = cas favorables ÷ cas possibles' })
  ];
};
