/* Vérification automatique des exercices générés du manuel 2de (tirages simulés).
   Pour chaque exercice visuel (TR), chaque mécanique (MECH) et chaque automatisme (ALL) :
   1. la bonne réponse saisie telle quelle est acceptée ; une réponse fausse est refusée ;
   2. la correction affichée contient la valeur contrôlée ;
   3. valeur exacte ⇒ tolérance ≤ 1e-6 ; valeur arrondie ⇒ l’énoncé annonce l’arrondi ;
   4. aucun « undefined », « NaN » ou « [object » dans les textes ; QCM : choix distincts et bon indice.
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). Usage : node tools/verif2de.js */
'use strict';
const P = __dirname + '/../shared/';
const { MCVT } = require(P + 'train.js'); require(P + 'mech.js');
const MC = require(P + 'gens.js').MCVG, AUTO = require(P + 'auto3.js');
const strip = t => String(t || '').replace(/<[^>]*>/g, ' ');
const ROUND = /arrondi|à l[’']unité près|au (dixième|centième|millième)|près/i;
const fmt = (x, d) => { let s = d != null ? x.toFixed(d) : String(Math.round(x * 1e9) / 1e9); if (/e/.test(s)) s = x.toFixed(10).replace(/0+$/, '').replace(/\.$/, ''); if (d == null && s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, ''); return s.replace('.', ','); };
const readA = a => { const t = strip(a).replace(/[−–]\s*/g, '-').replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').replace(/,/g, '.'); return (t.match(/-?\d+(?:\.\d+)?/g) || []).map(Number); };
let n = 0, bad = 0; const shown = {};
const rep = (k, msg, it) => { bad++; shown[k] = (shown[k] || 0) + 1; if (shown[k] <= 2) console.log('✗', k, msg, JSON.stringify({ t: it.t, a: it.a, v: it.v, tol: it.tol }).slice(0, 260)); };
function chk(where, it, ctx) {
  n++;
  const all = JSON.stringify(it) + ctx;
  if (/undefined|NaN|\[object/.test(all)) rep(where, 'texte invalide', it);
  if (it.qcm || it.choices) { const ch = (it.qcm || it).choices, ok = (it.qcm || it).ok; if (!(ok >= 0 && ok < ch.length) || new Set(ch).size !== ch.length) rep(where, 'QCM invalide', it); return; }
  if (it.v == null || !Number.isFinite(it.v)) { if (it.v !== null) rep(where, 'v non fini', it); return; }
  const dec = Math.abs(it.v * 1e6 - Math.round(it.v * 1e6)) < 1e-3, txt = strip(it.t) + ' ' + strip(ctx);
  if (it.tol > 1e-6 && !ROUND.test(txt) && !it.irr) rep(where, 'tolérance large sans arrondi annoncé', it);
  if (!dec && !ROUND.test(txt) && !it.irr) rep(where, 'valeur non décimale sans arrondi annoncé', it);
  const d = MC.dmaxOf ? MC.dmaxOf(it.tol) : null;
  const typed = fmt(it.v, d);
  const v = MCVT.verdict(it, typed); if (!v.ok) rep(where, 'bonne réponse refusée (' + typed + ')', it);
  const nums = readA(it.a); if (nums.length && !nums.some(x => Math.abs(x - it.v) <= Math.max(it.tol || 0, 1e-6) + 1e-9)) rep(where, 'correction affichée ≠ valeur contrôlée', it);
  const wrong = fmt(it.v + (Math.abs(it.v) < 1 ? 0.5 : Math.max(1, Math.abs(it.v) * 0.1)), d); if (MCVT.verdict(it, wrong).ok) rep(where, 'réponse fausse acceptée (' + wrong + ')', it);
}
const SEEDS = +process.argv[2] || 1500;
let id0 = 0;
for (const id of Object.keys(MCVT.TR)) { id0++; for (let s = 1; s <= SEEDS; s++) { let e; try { e = MCVT.tr(id, s); } catch (x) { rep(id, 'exception ' + x.message, {}); break; } e.items.forEach(it => chk('TR ' + id, it, e.support + e.consigne)); } }
console.log('exercices visuels :', id0, 'générateurs ·', n, 'items ·', bad, 'anomalies'); let n1 = n, b1 = bad;
for (const k of Object.keys(MCVT.MECH)) { const [c, i] = k.split('.'); for (let s = 1; s <= SEEDS; s++) { let e; try { e = MCVT.mech(c, +i, s); } catch (x) { rep('MECH ' + k, 'exception ' + x.message, {}); break; } e.items.forEach(it => chk('MECH ' + k, it, e.consigne)); } }
console.log('mécaniques :', Object.keys(MCVT.MECH).length, 'séries ·', n - n1, 'items ·', bad - b1, 'anomalies'); n1 = n; b1 = bad;
for (const [name, f] of Object.entries(AUTO.ALL)) { for (let s = 1; s <= SEEDS; s++) { let it; try { it = f(MC.rng(s)); } catch (x) { rep('AUTO ' + name, 'exception ' + x.message, {}); break; } chk('AUTO ' + name, it, ''); } }
console.log('automatismes :', Object.keys(AUTO.ALL).length, 'générateurs ·', n - n1, 'items ·', bad - b1, 'anomalies');
process.exit(bad ? 1 : 0);
