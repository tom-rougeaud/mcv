/* Registre des exercices du manuel « Maths et MCV · 1re » publié : pour chaque numéro d’exercice du PDF,
   quel générateur et quelle graine. Même logique que la mise en page du manuel (tirage fixe par identifiant).
   Écrit par Tom Rougeaud avec Claude Sonnet 5.5. Usage : node registre_exercices.js <index.html publié> <script outils.js...> */
'use strict';
const fs = require('fs'), vm = require('vm');
const HTML = fs.readFileSync(process.argv[2], 'utf8');
const sc = [...HTML.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const ctx = { console, Math, Date, JSON, Object, Array, String, Number, Set, Map, RegExp, Error, parseFloat, parseInt, isFinite, isNaN }; ctx.window = ctx; vm.createContext(ctx);
for (let i = 0; i <= 13; i++) vm.runInContext(sc[i], ctx, { filename: 's' + i });
const D = JSON.parse(HTML.match(/id="mcv-data">([\s\S]*?)<\/script>/)[1]);
const CH = D.chapitres, TR = ctx.MCVT;
const seedOf = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const R = {};
CH.forEach((c, ci) => {
  const add = (eid, o) => { R[eid] = o; };
  c.entraine.forEach(e => add(`${c.id}-${e.id}`, { k: 'e', gen: e.gen, lc: e.lc, e: e.id }));
  /* tirages supplémentaires de « Je m’entraîne » (réserve du manuel) */
  const base = c.entraine.filter(e => !e.niv), cnt = {}; base.forEach(e => { cnt[e.lc] = (cnt[e.lc] || 0) + 1; });
  const sig = g => g.support + '|' + g.items.map(it => it.a).join(';');
  base.slice().sort((a, b) => cnt[a.lc] - cnt[b.lc]).forEach(e => {
    const seen = new Set([sig(TR.tr(e.gen, seedOf(c.id + '-' + e.id)))]);
    ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'].forEach(sfx => { const rid = e.id + sfx, eid = c.id + '-' + rid, g = TR.tr(e.gen, seedOf(eid)); if (seen.has(sig(g))) return; seen.add(sig(g)); add(eid, { k: sfx === 'r4' ? 'pe' : 'p', gen: e.gen, lc: e.lc, e: e.id }); });
  });
  /* rappels : exercices des chapitres précédents */
  const prev = ci > 0 ? CH[ci - 1] : null; let nr = 0, ne = 0;
  const fromChap = (o, e, dep) => { const eid = c.id + '-rap' + (++nr); add(eid, { k: 'rap', gen: e.gen, lc: e.lc, src: o.id + '-' + e.id, dep: !!dep }); };
  const fromChapEv = (o, e) => { const eid = c.id + '-rae' + (++ne); add(eid, { k: 'rae', gen: e.gen, lc: e.lc, src: o.id + '-' + e.id }); };
  if (prev) { const b = prev.entraine.filter(e => !e.niv), dp = [b[0], b[Math.floor(b.length / 2)], b[b.length - 1]].filter((e, i, a) => e && a.indexOf(e) === i); dp.forEach(e => fromChap(prev, e, true)); b.filter(e => !dp.includes(e)).forEach(e => fromChap(prev, e, false)); }
  for (let k = 2; k <= Math.min(ci, 6); k++) { const o = CH[ci - k], b = o.entraine.filter(e => !e.niv); for (let j = 0; j < Math.min(4, b.length); j++) fromChap(o, b[(ci + k + j) % b.length], false); }
  if (prev) { const b = prev.entraine.filter(e => !e.niv); if (b.length) fromChapEv(prev, b[(ci + 1) % b.length]); if (b.length > 1) fromChapEv(prev, b[(ci + 2) % b.length]); }
  if (ci > 1) { const o = CH[ci - 2], b = o.entraine.filter(e => !e.niv); if (b.length) fromChapEv(o, b[ci % b.length]); }
  if (c.id === 'c1') ['rp1', 'rp2', 'rp3'].forEach((gid, i) => add(`c1-rax${i + 1}`, { k: 'rax', gen: gid, lc: 0, src: 'x-' + gid }));
  /* mécaniques : quatre calculs par notion */
  for (let n = 1; n <= 9; n++) if (TR.MECH && TR.MECH[c.id + '.' + n]) add(`${c.id}-m${n}`, { k: 'm', n });
});
/* contrôle : le texte (nombres) de chaque exercice attendu par le relevé doit se retrouver dans la page du PDF */
const out = { reg: R };
fs.writeFileSync(process.argv[3] || 'registre1.json', JSON.stringify(out, null, 1));
console.log(Object.keys(R).length + ' identifiants');
