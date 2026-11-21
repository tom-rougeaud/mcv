/* Maths et MCV · 2de — « Je m’entraîne à la mécanique » : quatre petits calculs sans contexte pour chaque notion.
   Commun au manuel (tirage fixe) et à l’appli (nouveau tirage au choix).
   MCVT.mech('c4', 1, seed) → { titre, consigne, items:[{ k, t, a, v?, vs?, tol? }] }
     t : énoncé court ; a : réponse affichée ; v : valeur attendue (fractions et décimaux acceptés) ; vs : plusieurs nombres (ordre libre).
   Règle d’exactitude : une réponse exacte n’est acceptée qu’exacte (tol = 1e-9) ; une réponse arrondie n’existe que si l’énoncé demande l’arrondi
   (sinon la construction s’arrête). Toutes les réponses sont calculées, jamais écrites à la main. */
(function (root) {
  'use strict';
  const MCVT = typeof module !== 'undefined' ? require('./train.js').MCVT : root.MCVT;
  const { H, L } = MCVT, { fr, rnd, pick, int, shuffle, MC } = H;
  const M = '−';
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const yn = b => b ? 'oui' : 'non';
  const sg = n => (n < 0 ? M : '') + Math.abs(n);
  const sf = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : n + '/' + d; };
  const ROUND = /arrondi|à l’unité près|au (dixième|centième|millième|centime|degré|entier)|près/i;
  const it = (t, a, v, o) => ({ t, a: String(a), ...(v != null ? (Array.isArray(v) ? { vs: v } : { v }) : {}), ...(o || {}) });
  /* num(t, v, d, u) : réponse numérique à d décimales ; exacte si v n’a pas besoin d’arrondi, sinon l’énoncé doit l’annoncer */
  const num = (t, v, d, u) => {
    const r = rnd(v, d), ex = Math.abs(v - r) < 1e-9;
    if (!ex && !ROUND.test(t)) throw new Error('arrondi non annoncé : ' + t);
    /* standard 2026-11 : un arrondi n’est annoncé que s’il existe */
    if (ex) t = t.replace(/\s*\((arrondie?s? [^)]*|valeur exacte)\)/gi, '').replace(/,\s*arrondie?s? (au|à l’)[^.?]*([.?])/gi, '$2');
    const s = u === '€' ? fr(r, 2) : (d === 0 ? fr(r, 0) : fr(r));
    return it(t, s.replace('-', M) + (u ? ' ' + u : ''), r, { tol: ex ? 1e-9 : 0.5 * Math.pow(10, -d) + 1e-9 });
  };
  const R2 = (R, lo, hi) => int(R, lo, hi);
  const MECH = {};
  const def = (cid, k, titre, consigne, mk) => { MECH[cid + '.' + k] = { titre, consigne, mk }; };
  const eur = x => fr(rnd(x, 2), Number.isInteger(rnd(x, 2)) ? 0 : 2) + ' €';

  /* dans le navigateur, les définitions sont déjà chargées par la balise qui précède (window.MCVMECHDEFS) */
  (typeof module !== 'undefined' ? require('./mechdefs.js') : root.MCVMECHDEFS)({ def, num, it, R2, pick, int, shuffle, fr, rnd, yn, sg, sf, eur, M, gcd });

  const PICK = null;
  const mech = (cid, k, seed) => {
    const m = MECH[cid + '.' + k]; if (!m) throw new Error('mécanique inconnue : ' + cid + '.' + k);
    const R = MC.rng(seed);
    return { titre: m.titre, consigne: m.consigne, items: m.mk.map((g, i) => { const o = g(R); o.k = L[i]; if (o.v != null && /^[−-]?\d+\/\d+$/.test(o.a) && /irréd|simplif/i.test(m.consigne + ' ' + o.t)) o.irr = 1; return o; }) };
  };
  MCVT.MECH = MECH; MCVT.mech = mech;
  MCVT.MECH_REGLE = {}; Object.keys(MECH).forEach(k => { MCVT.MECH_REGLE[k] = MECH[k].consigne; });
})(typeof module !== 'undefined' ? module.exports : window);
