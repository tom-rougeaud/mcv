/* Construit l’appli « Maths et MCV · Tle » en un seul fichier HTML (aucune ressource externe). */
'use strict';
const fs = require('fs'), path = require('path');
const HERE = __dirname, OUT = process.argv[2] || path.join(HERE, '..', 'mcv-repo', 'terminale', 'index.html');
const rd = f => fs.readFileSync(path.join(HERE, f), 'utf8');

let errs = 0;
const chk = (ok, msg) => { if (!ok) { errs++; console.error('✗ contrôle', msg); } };
const CH = require('./contentT')(chk);
const { SC } = require('./lib/scenesT');
if (errs) { console.error(errs + ' erreur(s) de contenu'); process.exit(1); }

/* on n’embarque que ce dont l’appli a besoin */
const slim = c => ({ id: c.id, n: c.n, col: c.col, icone: c.icone, dom: c.dom, titre: c.titre, prepa: !!c.prepa, travail: c.travail, objectifs: c.objectifs, metier: c.metier, pont: c.pont, sous: c.sous, parties: c.parties, plusTr: c.plusTr || [], plusNote: c.plusNote || '', auto: c.auto, scene: SC[c.id](), depart: c.depart,
  notions: c.notions, mots: c.mots, resolus: c.resolus, entraine: c.entraine, bilan: c.bilan, words: c.words,
  probs: c.probs.map(pr), plusloin: { meca: c.plusloin.meca.map(m => ({ id: m.id, lc: m.lc, titre: m.titre, consigne: m.consigne, gen: m.gen, n: m.n })), probs: c.plusloin.probs.map(pr) },
  eval: { lieu: c.eval.lieu, duree: c.eval.duree, grille: c.eval.grille, exos: c.eval.exos.map(x => ({ t: x.t, intro: x.intro, qs: x.qs.map(q => ({ t: q.t, comp: q.comp, pts: q.pts, a: q.a, v: q.v, tol: q.tol, lab: q.lab, appel: q.appel || '' })) })) } });
const pr = p => ({ id: p.id, etape: p.etape, titre: p.titre, lc: p.lc, pouce: p.pouce, corr: p.corr, cls: p.cls, intro: p.intro, outro: p.outro, seq: p.seq, qs: p.qs, defi: p.defi || 0, bulle: p.bulle || '', autravail: p.autravail || null, hints: p.hints || [] });
const PDF = 'pdf/maths-et-mcv-tle.pdf', HASPDF = fs.existsSync(path.join(path.dirname(OUT), PDF));
const PDFCH = 'pdf/chapitres/maths-et-mcv-tle-chapitre-{n}.pdf', HASCH = fs.existsSync(path.join(path.dirname(OUT), PDFCH.replace('{n}', 1)));
/* décor de l’accueil : les motifs dessinés de la couverture */
const { M: MOT } = require('./lib/cover2');
const DECO = `<svg viewBox="0 0 840 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${[['expo', 700, 100, 6, .7, .22], ['qn', 560, 230, -10, .6, .2], ['nuage', 790, 250, -4, .55, .2], ['cubic', 430, 90, -5, .55, .14], ['star', 640, 30, 0, .7, .3], ['tree', 300, 250, 10, .5, .12], ['log', 520, 70, 8, .55, .16]].map(([k, x, y, r, sc, op]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sc})" opacity="${op}">${MOT[k]()}</g>`).join('')}</svg>`;
const CCF = require('./contentT/ccfT')(chk).map(sj => ({ id: sj.id, titre: sj.titre, lieu: sj.lieu, sit: sj.sit, prog: sj.prog, contexte: sj.contexte, grille: sj.grille, exos: sj.exos.map(x => ({ t: x.t, intro: x.intro, qs: x.qs.map(q => ({ t: q.t, comp: q.comp, pts: q.pts, a: q.a, v: q.v, tol: q.tol, lab: q.lab, appel: q.appel || '' })) })) }));
if (errs) { console.error(errs + ' erreur(s) dans les sujets de CCF'); process.exit(1); }
const PDFCCF = 'pdf/chapitres/maths-et-mcv-tle-sujets-ccf.pdf', HASCCF = fs.existsSync(path.join(path.dirname(OUT), PDFCCF));
/* pages du manuel imprimé, relevées sur le PDF publié (python3/node relever-pages.js → content/pages3.json) */
const PAGES = (() => { try { return JSON.parse(rd('content/pages3.json')); } catch (e) { console.error('⚠ content/pages3.json absent : lancer node relever-pages.js'); return {}; } })();
const DATA = { version: '1.0 · octobre 2026', pages: PAGES, pdf: HASPDF ? PDF : '', pdfch: HASCH ? PDFCH : '', pdfccf: HASCCF ? PDFCCF : '', deco: DECO, chapitres: CH.map(slim), ccf: CCF };

/* l’appli n’affiche pas les réponses dans les pointillés : on vide les attributs data-a */
const nb = t => t.replace(/>([^<]*)</g, (m, x) => '>' + x.replace(/(\d) (%|€)/g, '$1\u00A0$2') + '<');
const strip = v => typeof v === 'string' ? nb('>' + v.replace(/ data-a="[^"]*"/g, '') + '<').slice(1, -1) : Array.isArray(v) ? v.map(strip) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, strip(x)])) : v;
/* polices de l’appli publiée : Nunito Sans partout (les sources de style et de dessin du manuel nomment encore Andika et Inter) */
const FONT = (s, inter = true) => s.replace(inter ? /(['"\\]|font-family:)(Andika|Inter)(?=['"\\,;}])/g : /(['"\\])Andika(?=['"\\,;}])/g, '$1Nunito Sans').replace(/'Nunito Sans','Nunito Sans'/g, "'Nunito Sans'");
let json = FONT(JSON.stringify(strip(DATA)), false);
json = json.replace(/<\//g, '<\\/').replace(/<!--/g, '\\u003c!--').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

const FONTS = rd('style/fonts.css');
const CSS = ['print.css', 'n3.css', 'mcv.css'].map(f => rd('style/' + f)).join('\n')
  .replace(/@page\{[^}]*\}/g, '').replace(/html,body\{margin:0;padding:0;background:#fff\}/, 'html,body{margin:0;padding:0}');
const APPCSS = rd('app/app.css') + '\n' + rd('app/app3.css');
const js = s => s.replace(/<\/script/gi, '<\\/script');
const FAV = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#6B74D1"/><text x="32" y="47" font-family="Arial,sans-serif" font-size="44" font-weight="700" fill="#FFFFFF" text-anchor="middle">Σ</text></svg>`);

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Maths et MCV · Tle</title>
<meta name="description" content="Mathématiques de Terminale Bac Pro Métiers de la relation client : un document du métier pour démarrer, des leçons animées, des méthodes pas à pas, de l’entraînement corrigé et expliqué, des problèmes du commerce, de la vente et de l’accueil.">
<meta name="theme-color" content="#F5C827">
<meta name="author" content="Tom Rougeaud">
<link rel="icon" href="${FAV}">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Maths et MCV Tle">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>${FONTS}</style>
<style>${FONT(require('./lib/tex').css())}</style>
<style>${FONT(CSS)}</style>
<style>${APPCSS}</style>
</head>
<body>
<a class="skip" href="#main">Aller au contenu</a>
<header class="top"><div class="top-in"><a class="logo" href="#/"><i>Σ</i><span><b>Maths et MCV · Tle</b><small>Bac Pro Métiers de la relation client</small></span></a><nav><a href="#/glossaire" class="hide-s">Glossaire</a><a href="#/a-propos">À propos</a></nav></div></header>
<main id="main" tabindex="-1"><noscript><p>Cette application a besoin de JavaScript.${HASPDF ? ` Le manuel PDF reste disponible : <a href="${PDF}">télécharger le manuel</a>.` : ''}</p></noscript></main>
<footer class="foot2">Maths et MCV · Tle — Tom Rougeaud · CC BY-NC 4.0 · <a href="#/confidentialite">Confidentialité</a> · <a href="#/donnees">Mes données</a> · <a href="../">Tout le programme</a></footer>
<script>${js(rd('shared/gens.js'))}</script>
<script>${js(rd('shared/answer.js'))}</script>
<script>${js(rd('shared/g1.js'))}</script>
<script>${js(rd('shared/pie.js'))}</script>
<script>${js(rd('shared/train.js'))}</script>
<script>${js(rd('shared/mech.js'))}</script>
<script>${js(rd('shared/autoT.js'))}</script>
${[1, 2, 3, 4, 5, 6, 7].filter(n => fs.existsSync(path.join(HERE, 'shared/t' + n + '.js'))).map(n => `<script>${js(rd('shared/t' + n + '.js'))}</script>`).join('\n')}
<script>${js(rd('app/widgets.js'))}</script>
<script type="application/json" id="mcv-data">${json}</script>
<script>${js(rd('app/app3.js'))}</script>
<script>${js(rd('shared/mathbar.js'))}</script>
<script>${js(rd('lib/svgfit.js'))}</script>
<script>try { MCVfit.watch(document.getElementById('main')); } catch (e) { }</script>
<script>window.MCVPWA={"name": "Maths et MCV · Tle", "short": "Maths et MCV Tle", "key": "mcvtle.v1", "color": "#6B74D1", "ink": "#FFFFFF"};</script>
<script>${js(rd('pwa/pwa.js'))}</script>
</body>
</html>
`;
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
console.log(`✓ ${OUT} · ${(html.length / 1024).toFixed(0)} Ko · ${CH.length} chapitres · ${CH.reduce((s, c) => s + c.entraine.length, 0)} entraînements · ${CH.reduce((s, c) => s + c.probs.length, 0)} problèmes`);
