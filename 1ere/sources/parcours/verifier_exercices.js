/* Vérifie que chaque exercice du relevé (pages1.json) s’affiche avec les nombres du manuel :
   les nombres du tirage (support + questions) doivent se retrouver sur la page du PDF.
   Usage : node verifier_exercices.js <index.html> <manuel.pdf> <pages1.json> <registre1.json> */
'use strict';
const fs = require('fs'), vm = require('vm'), cp = require('child_process');
const [, , HTMLF, PDF, PAGES, REG] = process.argv;
const HTML = fs.readFileSync(HTMLF, 'utf8');
const sc = [...HTML.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const ctx = { console, Math, Date, JSON, Object, Array, String, Number, Set, Map, RegExp, Error, parseFloat, parseInt, isFinite, isNaN }; ctx.window = ctx; vm.createContext(ctx);
for (let i = 0; i <= 13; i++) vm.runInContext(sc[i], ctx, { filename: 's' + i });
const TR = ctx.MCVT, reg = JSON.parse(fs.readFileSync(REG)).reg, P = JSON.parse(fs.readFileSync(PAGES));
const seedOf = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const txt = p => cp.execFileSync('pdftotext', ['-f', String(p), '-l', String(p), PDF, '-'], { encoding: 'utf8' });
const nums = s => (String(s).replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/[  ]/g, ' ').replace(/(\d) (\d{3})\b/g, '$1$2').replace(/−/g, '-').match(/\d+(?:,\d+)?/g) || []);
let tot = 0, bad = 0;
for (const [cid, ch] of Object.entries(P.ch)) for (const [p, v] of Object.entries(ch.pages)) {
  const page = txt(p).replace(/[  ]/g, ' ').replace(/(\d) (\d{3})\b/g, '$1$2').replace(/−/g, '-'), have = new Set(page.match(/\d+(?:,\d+)?/g) || []);
  for (const m of v) if (m[0] === 'x' && reg[m[1]]) {
    const r = reg[m[1]], eid = m[1]; let g, want;
    if (r.k === 'm') { const mm = TR.mech(cid, r.n, seedOf(eid.replace(/-m(\d)/, '-m$1'))); want = nums(mm.items.map(i => i.q || i.t).join(' ') + (mm.regle || '')); }
    else { g = TR.tr(r.gen, seedOf(eid)); want = nums(g.support + ' ' + (g.consigne || '')); }
    const miss = want.filter(x => !have.has(x)); tot++;
    if (miss.length > Math.max(1, want.length * 0.15)) { bad++; console.log('✗', eid, 'p' + p, 'absents :', [...new Set(miss)].slice(0, 8).join(' ')); }
  }
}
console.log(`${tot} exercices comparés, ${bad} écarts`);
