/* Relevé des pages du manuel imprimé « Maths et MCV · Tle » → content/pages3.json
   Les sources du manuel (gen3.js, make3.py) de la version publiée ne sont plus dans ce dépôt : on lit donc le PDF publié (pdf/maths-et-mcv-tle.pdf).
   - exercices, mécaniques, problèmes, rappels : pages et numéros de content/ref3.json (relevés à la fabrication du PDF publié) ;
   - ouverture, lien avec la 1re, automatismes, point de départ, leçon (je découvre / je vois / je retiens), mots, méthodes, « Je sais faire », évaluation : lus dans le texte de chaque page du PDF ;
   - exercices « autres nombres » et rappels : on retrouve l’exercice d’origine et la graine comme à la fabrication du manuel (shared/train.js).
   Usage : node relever-pages.js   (nécessite pdftotext)
   Crédit : Tom Rougeaud · code écrit avec Claude Sonnet 5.5 */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const HERE = __dirname, PDF = path.join(HERE, '..', 'pdf', 'maths-et-mcv-tle.pdf');
const REF = JSON.parse(fs.readFileSync(path.join(HERE, 'content', 'ref3.json'), 'utf8'));
const errs = []; const DATA = require('./contentT')((ok, m) => { if (!ok) errs.push(m); });
const { MCVT } = require('./shared/train.js');
const seedOf = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const S = REF.secs, total = +/Pages:\s+(\d+)/.exec(execFileSync('pdfinfo', [PDF], { encoding: 'utf8' }))[1];
const txtCache = {};
const txt = p => txtCache[p] || (txtCache[p] = execFileSync('pdftotext', ['-f', p, '-l', p, '-layout', PDF, '-'], { encoding: 'utf8' }));

/* exercices « autres nombres » et rappels : d’où vient chaque identifiant (même logique qu’à la fabrication du manuel) */
const EXTRA = {};      // eid → { gen, src, lab }
DATA.forEach((c, ci) => {
  const base = c.entraine.filter(e => !e.niv), cnt = {}; base.forEach(e => { cnt[e.lc] = (cnt[e.lc] || 0) + 1; });
  const sig = g => g.support + '|' + g.items.map(it => it.a).join(';');
  base.slice().sort((a, b) => cnt[a.lc] - cnt[b.lc]).forEach(e => {
    const seen = new Set([sig(MCVT.tr(e.gen, seedOf(c.id + '-' + e.id)))]);
    ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'].forEach(sfx => { const eid = c.id + '-' + e.id + sfx, g = MCVT.tr(e.gen, seedOf(eid)); if (seen.has(sig(g))) return; seen.add(sig(g)); EXTRA[eid] = { gen: e.gen, src: c.id + '-' + e.id, lab: 'var' }; });
  });
  const prev = ci > 0 ? DATA[ci - 1] : null; let nr = 0, ne = 0;
  const rap = (o, e) => { const eid = c.id + '-rap' + (++nr); EXTRA[eid] = { gen: e.gen, src: o.id + '-' + e.id, lab: o.titre }; };
  const rae = (o, e) => { const eid = c.id + '-rae' + (++ne); EXTRA[eid] = { gen: e.gen, src: o.id + '-' + e.id, lab: o.titre }; };
  if (prev) { const b = prev.entraine.filter(e => !e.niv), dp = [b[0], b[Math.floor(b.length / 2)], b[b.length - 1]].filter((e, i, a) => e && a.indexOf(e) === i); dp.forEach(e => rap(prev, e)); b.filter(e => !dp.includes(e)).forEach(e => rap(prev, e)); }
  for (let k = 2; k <= Math.min(ci, 6); k++) { const o = DATA[ci - k], b = o.entraine.filter(e => !e.niv); for (let j = 0; j < Math.min(4, b.length); j++) rap(o, b[(ci + k + j) % b.length]); }
  if (prev) { const b = prev.entraine.filter(e => !e.niv); if (b.length) rae(prev, b[(ci + 1) % b.length]); if (b.length > 1) rae(prev, b[(ci + 2) % b.length]); }
  if (ci > 1) { const o = DATA[ci - 2], b = o.entraine.filter(e => !e.niv); if (b.length) rae(o, b[ci % b.length]); }
  if (c.id === 'c1') ['rt1', 'rt2', 'rt3'].forEach((g, i) => { EXTRA[c.id + '-rax' + (i + 1)] = { gen: g, src: 'x-' + g, lab: 'la classe de première' }; });
});

const out = { total, pont: S.pont, ccf: S.ccf, rep: S.rep, glo: S.glo, extra: {}, ch: {} }, warn = [];
DATA.forEach((c, ci) => {
  const a = S[c.id], b = (ci + 1 < DATA.length ? S[DATA[ci + 1].id] : S.ccf) - 1, ev = S[c.id + '-ev'], P = {};
  const add = (p, it) => { (P[p] = P[p] || []).push(it); };
  add(a, ['op', '']);
  const pp = []; for (let p = a; p <= b; p++) if (/De la 1re à la terminale : ce qui reste/.test(txt(p))) pp.push(p);
  if (pp.length !== 1) warn.push(`${c.id} : lien avec la 1re trouvé sur ${pp.length} pages`); else add(pp[0], ['pont', '']);
  add(S[c.id + '-auto'], ['auto', '']); add(S[c.id + '-dep'], ['dep', '']);
  /* leçon : on lit les repères dans l’ordre d’apparition (je découvre → je vois → je retiens, notion après notion) */
  let i = 1, want = 'd'; const NEXT = { d: 'v', v: 'r', r: 'd' };
  let methP = 0, rs1 = 0, rs2 = 0, motsP = 0;
  for (let p = S[c.id + '-cours']; p <= S[c.id + '-x']; p++) {
    const t = txt(p), toks = [];
    [['d', /🔎 JE DÉCOUVRE/g], ['v', /👀 JE VOIS/g], ['r', /📌 JE RETIENS/g], ['mots', /Les mots à connaître/g], ['meth', /🧭 MÉTHODES/g], ['rs1', /Exercice résolu/g], ['rs2', /À toi\b|À TOI\b/g]].forEach(([k, re]) => { let m; while ((m = re.exec(t))) toks.push([m.index, k]); });
    toks.sort((x, y) => x[0] - y[0]);
    toks.forEach(([, k]) => {
      if (k === 'd' || k === 'v' || k === 'r') { if (k !== want) warn.push(`${c.id} p.${p} : repère « ${k} » au lieu de « ${want} » (notion ${i})`); add(p, ['n', String(i), k]); want = NEXT[k]; if (k === 'r') i++; }
      else if (k === 'mots') { add(p, ['mots', '']); motsP = p; } else if (k === 'meth') methP = p;
      else if (k === 'rs1' && !rs1) { rs1 = p; add(p, ['rs', '1']); } else if (k === 'rs2' && !rs2 && rs1) { rs2 = p; add(p, ['rs', '2']); }
    });
  }
  if (i - 1 !== c.notions.length) warn.push(`${c.id} : ${i - 1} notions trouvées pour ${c.notions.length}`);
  if (!rs1 || !rs2) warn.push(`${c.id} : exercice résolu ${rs1}, à compléter ${rs2}`);
  if (rs1 && !rs2) add(rs1, ['rs', '2']);
  /* exercices numérotés (mécaniques, exercices, problèmes, rappels) puis évaluation */
  const xs = Object.keys(REF.pages).filter(k => k.startsWith(c.id + '-')).map(k => ({ k, p: REF.pages[k], n: REF.num[k] }));
  xs.filter(x => x.p < ev).sort((x, y) => x.p - y.p || x.n - y.n).forEach(x => { add(x.p, ['x', x.k, x.n]); if (EXTRA[x.k]) out.extra[x.k] = EXTRA[x.k]; });
  let js = 0; for (let p = S[c.id + '-x']; p < ev; p++) if (/JE SAIS FAIRE/.test(txt(p))) js = p;
  if (!js) warn.push(`${c.id} : « Je sais faire » introuvable`); else add(js, ['point', '']);
  add(ev, ['ev', '']);
  xs.filter(x => x.p >= ev).sort((x, y) => x.p - y.p || x.n - y.n).forEach(x => { add(x.p, ['evx', x.k, x.n]); if (EXTRA[x.k]) out.extra[x.k] = EXTRA[x.k]; });
  for (let p = ev; p <= b; p++) if (!P[p]) P[p] = [];
  /* aucune page vide dans le déroulé (hors 2e page de l’évaluation) */
  for (let p = a; p < ev; p++) if (!P[p] || !P[p].length) warn.push(`${c.id} : page ${p} sans contenu relevé`);
  out.ch[c.id] = { debut: a, fin: b, pages: Object.fromEntries(Object.keys(P).sort((x, y) => x - y).map(p => [p, P[p]])) };
});
Object.keys(out.extra).forEach(k => { if (!REF.pages[k]) delete out.extra[k]; });
fs.writeFileSync(path.join(HERE, 'content', 'pages3.json'), JSON.stringify(out));
console.log(`✓ content/pages3.json · ${total} pages · ${Object.keys(REF.pages).length} exercices numérotés`);
warn.forEach(w => console.log('⚠', w)); if (errs.length) console.log('⚠ contrôles de contenu :', errs.slice(0, 3));
if (warn.length) process.exitCode = 1;
