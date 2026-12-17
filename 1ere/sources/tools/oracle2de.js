/* Oracle indépendant : recalcule chaque réponse des mécaniques c5 à c8 à partir de l’ÉNONCÉ affiché (pas du générateur).
   Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic). Usage : node tools/oracle2de.js */
'use strict';
const { MCVT } = require('../shared/train.js'); require('../shared/mech.js');
const N = s => +String(s).replace(/[−–]\s*/g, '-').replace(/[\s  ]/g, '').replace(',', '.');
const nums = t => (String(t).replace(/<[^>]*>/g, '').replace(/[−–]\s*/g, '-').replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').match(/-?\d+(?:,\d+)?/g) || []).map(N);
const F = [ /* [clé série.indice, calcul à partir des nombres de l’énoncé] */
  ['c5.10', n => n[0] * n[2] + n[1]], ['c5.11', n => (n[2] - n[1]) / n[0]], ['c5.12', n => n[0] * n[2] + n[1]], ['c5.13', n => n[0] * n[2] + n[1]],
  ['c5.20', n => n[0] * n[2] + n[1]], ['c5.21', n => n[0] * n[2] + n[1]], ['c5.22', n => n[1] * n[0] + n[2]], ['c5.23', n => (n[0] - n[2]) / n[1]],
  ['c5.30', n => (n[3] - n[1]) / (n[2] - n[0])],
  ['c5.40', n => n[0] ** 2], ['c5.41', n => n[0] ** 2], ['c5.42', n => n[0] * n[1] ** 2], ['c5.43', n => Math.sqrt(n[0])],
  ['c6.10', n => n[1] / n[0]], ['c6.11', n => 100 * n[1] / n[0]], ['c6.12', n => n[1] * n[0]], ['c6.13', n => Math.abs(n[0] - n[1])],
  ['c6.22', n => Math.max(...n) - Math.min(...n)], ['c6.23', n => 100 * n[1] / n[0]],
  ['c6.30', n => n[1] / n[0]], ['c6.31', n => 100 * n[1] / n[0]], ['c6.32', n => n[1] * n[0]],
  ['c6.40', n => 1 - n[0]], ['c6.41', n => 100 - n[0]], ['c6.42', n => n[0] * n[1]], ['c6.43', n => 100 * n[1] / n[0]],
  ['c7.10', n => 2 * (n[0] + n[1])], ['c7.11', n => n[0] * n[1]], ['c7.12', n => n[0] * n[1] / 2], ['c7.13', n => Math.PI * n[0] ** 2],
  ['c7.20', n => n[0] * n[1] * n[2]], ['c7.21', n => n[0] ** 3], ['c7.22', n => n[0]], ['c7.23', n => Math.PI * n[0] ** 2 * n[1]],
  ['c7.30', n => Math.hypot(n[0], n[1])], ['c7.31', n => Math.sqrt(n[0] ** 2 - n[1] ** 2)], ['c7.32', n => n[0] ** 2 + n[1] ** 2], ['c7.33', n => Math.hypot(n[0], n[1])],
  ['c7.40', n => n[0] * n[1]], ['c7.41', n => n[0] * n[1] ** 2], ['c7.42', n => n[0] * n[1] ** 3], ['c7.43', n => n[1] / n[0]],
  ['c8.10', n => n[0] + n[1]], ['c8.11', n => n[0] + n[1]], ['c8.12', n => n[0] + n[1] + n[2] + n[3]], ['c8.13', n => n[0] - n[1]],
  ['c8.20', n => n[0] - n[1]], ['c8.21', n => n[0] - n[1]], ['c8.22', n => n[0] + n[1]], ['c8.23', n => n[0] - n[1] - n[2]],
  ['c8.30', n => 100 * n[0] / n[1]], ['c8.31', n => 100 * n[1] / n[0]], ['c8.32', n => 100 * n[1] / n[0]], ['c8.33', n => Math.abs(n[0] - n[1])]
];
let n = 0, bad = 0, skipped = 0; const seen = {};
for (const [key, f] of F) {
  const [c, rest] = key.split('.'), k = +rest[0], j = +rest[1];
  for (let s = 1; s <= 2000; s++) {
    const e = MCVT.mech(c, k, s), it = e.items[j]; if (!it) { console.log('item manquant', key); break; }
    /* énoncé : ne garder que les nombres du texte, hors « k = » traités comme nombre */
    const exp = f(nums(it.t)); n++;
    const d = it.tol > 1e-6 ? Math.round(-Math.log10(2 * (it.tol - 1e-9))) : null;
    const ok = it.v != null && Math.abs(exp - it.v) <= (it.tol > 1e-6 ? it.tol : 1e-6) + 1e-9;
    if (!ok) { bad++; seen[key] = (seen[key] || 0) + 1; if (seen[key] <= 2) console.log('✗', key, it.t, 'attendu', exp, 'obtenu', it.v); }
  }
}
console.log(`oracle indépendant : ${F.length} gabarits · ${n} items · ${bad} écarts`);
process.exit(bad ? 1 : 0);
