/* Maths et MCV · Tle — application, version 3 (aucune donnée envoyée : tout reste sur l’appareil).
   6 onglets par chapitre : Départ · Leçon · Méthodes · S’entraîner · Problèmes · S’évaluer. */
(function () {
  'use strict';
  const DATA = JSON.parse(document.getElementById('mcv-data').textContent);
  const M = window.MCVG, TR = window.MCVT;
  const APP = 'mcvtle', VER = 'v1', KEY = k => `${APP}.${VER}.${k}`;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const CH = DATA.chapitres, byId = Object.fromEntries(CH.map(c => [c.id, c]));
  const rnd9 = () => Math.floor(Math.random() * 1e9);
  /* ---------- pages du manuel imprimé (content/pages3.json, relevées sur le PDF publié) ----------
     pages[p] = liste d’éléments dans l’ordre de la page : ['op'], ['pont'], ['auto'], ['dep'], ['n', notion, 'd|v|r'], ['mots'], ['rs', 1|2],
     ['x', identifiant, numéro] (mécanique, exercice, problème, rappel), ['point'], ['ev'], ['evx', identifiant, numéro] */
  const PX = DATA.pages || {}, PCH = PX.ch || {}, XTRA = PX.extra || {};
  const pagesOf = c => (PCH[c.id] || { pages: {} }).pages;
  const pageNums = c => Object.keys(pagesOf(c)).map(Number).sort((a, b) => a - b);
  const findPg = (c, kind, id) => { const P = pagesOf(c); for (const p of pageNums(c)) if (P[p].some(it => it[0] === kind && (id == null || String(it[1]) === String(id)))) return p; return 0; };
  const rawOf = (c, eid) => eid.slice(c.id.length + 1);                      // 'c1-m2' → 'm2'
  /* numéros et pages des exercices dans le manuel (même structure qu’avant : REFD.num[id], REFD.pages[id], REFD.secs['c1-dep']) */
  const REFD = { pages: {}, secs: {}, num: {} };
  CH.forEach(c => { const P = pagesOf(c); pageNums(c).forEach(p => P[p].forEach(it => { if (it[0] === 'x' || it[0] === 'evx') { REFD.pages[it[1]] = p; REFD.num[it[1]] = it[2]; } else if (it[0] === 'dep') REFD.secs[c.id + '-dep'] = p; })); });

  /* ---------- stockage local, avec repli en mémoire ---------- */
  const MEM = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(KEY(k)); return v == null ? (k in MEM ? MEM[k] : d) : JSON.parse(v); } catch (e) { return k in MEM ? MEM[k] : d; } },
    set(k, v) { MEM[k] = v; try { localStorage.setItem(KEY(k), JSON.stringify(v)); } catch (e) { /* stockage indisponible : on garde en mémoire */ } },
    clear() { Object.keys(MEM).forEach(k => delete MEM[k]); try { Object.keys(localStorage).filter(k => k.startsWith(`${APP}.`)).forEach(k => localStorage.removeItem(k)); } catch (e) { } }
  };
  const prog = () => store.get('progression', {});
  const setProg = (cid, ex, val) => { const p = prog(); p[cid] = p[cid] || {}; p[cid][ex] = Object.assign({}, p[cid][ex], val, { date: new Date().toISOString().slice(0, 10) }); store.set('progression', p); };
  const prefs = () => store.get('preferences', { texte: 1 });
  /* nombres du manuel (même graine que la fabrication du PDF : FNV-1a 32 bits) ou nombres aléatoires (projection, différenciation) */
  const fnv = t => { let h = 2166136261; for (const ch of t) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const alea = () => !!store.get('modeAlea', false);
  const seedFor = key => alea() ? rnd9() : fnv(key);

  /* ---------- lecture à voix haute (voix de l’appareil, rien n’est envoyé) ---------- */
  const canSpeak = 'speechSynthesis' in window;
  function speak(text) {
    if (!canSpeak) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').replace(/×/g, ' fois ').replace(/÷/g, ' divisé par ').replace(/−/g, ' moins ')); u.lang = 'fr-FR'; u.rate = .92; const v = speechSynthesis.getVoices().find(v => /^fr/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } catch (e) { }
  }
  const sayBtn = sel => canSpeak ? `<button class="say" data-say="${sel}" aria-label="Écouter">🔊</button>` : '';

  /* ---------- encouragements : on félicite la démarche ---------- */
  const BRAVO = ['✅ Juste ! Tu as suivi la méthode : c’est le bon réflexe.', '✅ Bravo, c’est exact.', '✅ Exact ! Tu peux vérifier l’ordre de grandeur : il est cohérent.', '✅ Bien joué : calcul juste et propre.', '✅ C’est ça ! Tu progresses.'];
  const bravo = () => BRAVO[Math.floor(Math.random() * BRAVO.length)];
  const CPS = { app: 'S’approprier', ana: 'Analyser-raisonner', rea: 'Réaliser', val: 'Valider', com: 'Communiquer' }, ORD = ['app', 'ana', 'rea', 'val', 'com'];

  /* ---------- progression et « Je sais faire » ---------- */
  const doneOf = (c, id) => { const s = (prog()[c.id] || {})[id] || {}; return !!(s.fait || s.ok); };
  const progressOf = c => { const ids = [...c.entraine.map(e => e.id), ...c.probs.map(p => p.id)]; const done = ids.filter(id => doneOf(c, id)).length; return { done, total: ids.length, pct: Math.round(done / ids.length * 100) }; };
  const saisList = c => `<ul class="sais">${c.bilan.map(([t, ids]) => { const ok = ids.every(id => doneOf(c, id)); return `<li class="${ok ? 'on' : ''}"><span class="sk">${ok ? '✓' : ''}</span>${t}</li>`; }).join('')}</ul>`;

  /* ---------- accueil ---------- */
  function home() {
    return `<section class="hero">${DATA.deco ? `<div class="hero-deco" aria-hidden="true">${DATA.deco}</div>` : ''}<div class="hero-l"><span class="sigma">Σ</span></div><div><p class="kick">Mathématiques · Terminale Bac Pro</p><h1>Maths et MCV</h1><p class="sub">Métiers de la relation client · commerce, vente, accueil</p></div></section>
    <p class="lead">Choisis un chapitre. Chacun part d’une situation du métier : un document à lire, une leçon animée, des méthodes pas à pas, de l’entraînement corrigé tout de suite, des problèmes, puis une évaluation au format CCF.</p>
    <div class="grid">${CH.map(c => { const p = progressOf(c), ev = ((prog()[c.id] || {}).ev || {}).best; return `<a class="card c-${c.col}" href="#/${c.id}"><span class="card-n">${c.n}</span><span class="card-i">${c.icone}</span><span class="card-t">${esc(c.titre)}</span><span class="card-d">${esc(c.dom)}${c.notions.every(n => n.hp) ? ' <span class="prepa">➕ pour aller plus loin</span>' : ''}</span><span class="bar"><i style="width:${p.pct}%"></i></span><span class="card-p">${p.done} / ${p.total} exercices réussis${ev != null ? ` · 🎯 ${String(ev).replace('.', ',')}/10` : ''}</span></a>`; }).join('')}</div>
    <div class="tiles"><a class="tile" href="#/de-1re">🔗 <b>De la 1re à la terminale</b><span>Ce que chaque chapitre reprend et approfondit</span></a><a class="tile" href="#/ccf">🎓 <b>Trois sujets de CCF</b><span>45 min, sur 10, avec appel</span></a><a class="tile" href="#/glossaire">🔤 <b>Glossaire visuel</b><span>Tous les mots, avec un schéma</span></a>${DATA.pdf ? `<a class="tile" href="${DATA.pdf}" download>📘 <b>Le manuel PDF</b><span>Tout le manuel, à imprimer ou à lire hors ligne</span></a>` : `<span class="tile" aria-disabled="true">📘 <b>Le manuel PDF</b><span>Bientôt disponible</span></span>`}<a class="tile" href="#/donnees">💾 <b>Mes données</b><span>Exporter, importer, effacer, taille du texte</span></a></div>`;
  }

  /* ---------- chapitre ---------- */
  /* ---------- le chapitre, dans l’ordre exact du manuel imprimé ----------
     Une « page » de l’appli = une page du manuel (mêmes exercices, mêmes numéros, même ordre).
     L’évaluation (2 pages dans le manuel) forme un seul écran, car elle se rend d’un seul coup. */
  const pdfOf = c => DATA.pdfch ? DATA.pdfch.replace('{n}', c.n) : '';
  function steps(c) {
    const P = pagesOf(c), out = [];
    pageNums(c).forEach(p => {
      const items = P[p] || [];
      /* page sans contenu propre (2e page d’évaluation) : rattachée à l’évaluation qui précède, sinon ignorée */
      if (!items.length) { const l = out[out.length - 1]; if (l && l.ev) l.to = p; return; }
      const isEv = items.some(it => it[0] === 'ev' || it[0] === 'evx');
      if (isEv) { const last = out[out.length - 1]; if (last && last.ev) { last.to = p; last.items = last.items.concat(items); } else out.push({ p, to: p, ev: true, items }); }
      else out.push({ p, to: p, items });
    });
    return out;
  }
  const pgTxt = st => st.to > st.p ? `${st.p}–${st.to}` : `${st.p}`;
  /* exercices « autres nombres » et rappels : même générateur que l’exercice d’origine, graine propre (celle du manuel) */
  const XCACHE = {};
  const xEx = (c, raw) => { const eid = c.id + '-' + raw, x = XTRA[eid]; if (!x) return null; if (XCACHE[eid]) return XCACHE[eid];
    const [sc, se] = x.src.split('-'), so = byId[sc] && byId[sc].entraine.find(e => e.id === se);
    return XCACHE[eid] = { id: raw, gen: x.gen, lc: so ? so.lc : '', x: 1, rap: x.lab !== 'var', lab: x.lab, srcNum: REFD.num[x.src] }; };
  const isEx = raw => /^e\d+$/.test(raw);
  /* éléments d’une page regroupés : les parties « je découvre » et « je vois » d’une même notion forment un seul bloc */
  function groupItems(items) {
    const out = [];
    items.forEach(it => { const last = out[out.length - 1];
      if (it[0] === 'n' && last && last[0] === 'n' && last[1] === it[1]) last[2] += it[2]; else out.push(it[0] === 'n' ? ['n', it[1], it[2]] : it); });
    return out;
  }
  const PARTS = { d: 'je découvre, je comprends', v: 'je vois', r: 'je retiens' };
  const partsTxt = ps => [...ps].map(k => PARTS[k]).join(', ');
  /* icône et intitulé d’un élément d’une page du manuel */
  function itemInfo(c, it) {
    const [k, id, num] = it;
    if (k === 'op') return ['🎬', 'Ouverture du chapitre · au travail'];
    if (k === 'pont') return ['🔗', 'De la 1re à la terminale'];
    if (k === 'auto') return ['⚡', 'Automatismes'];
    if (k === 'dep') return ['🚀', 'Point de départ'];
    if (k === 'n') return ['📘', `Notion ${id} · ${c.notions[+id - 1].titre} (${partsTxt(it[2])})`];
    if (k === 'mots') return ['🔤', 'Les mots à connaître'];
    if (k === 'rs') return [+id === 1 ? '🧭' : '✍️', +id === 1 ? `Méthode · exercice résolu · ${c.resolus[0].titre}` : `Méthode · à toi · ${c.resolus[1].titre.replace(/^À toi : /, '')}`];
    if (k === 'x' || k === 'evx') { const raw = rawOf(c, id), t = raw[0];
      if (t === 'm') { const m = mechSet(c, +raw.slice(1)); return ['🔧', `Exercice ${num} · Mécanique${m ? ' · ' + m.titre : ''}`]; }
      if (t === 'p' && /^p\d+$/.test(raw)) { const p = findP(c, raw); return ['🧩', `Exercice ${num} · ${p ? p.titre : ''}`]; }
      const e = isEx(raw) ? c.entraine.find(x => x.id === raw) : xEx(c, raw); return [e && e.rap ? '🔁' : '✏️', `${k === 'evx' ? 'Pour t’entraîner encore' : 'Exercice ' + num}${e ? ' · ' + genOf(c, e).titre : ''}`]; }
    if (k === 'point') return ['✅', 'Je sais faire'];
    return ['🎯', 'S’évaluer au format CCF'];
  }
  /* une page est « faite » quand tout ce qui s’y suit (point de départ, exercice, problème, évaluation) est fait */
  function itemDone(c, it) {
    const [k, id] = it, p = prog()[c.id] || {};
    if (k === 'dep') return !!(p.dep || {}).ok;
    if (k === 'ev') return ((p.ev || {}).best) != null;
    if (k === 'x') { const raw = rawOf(c, id); if (isEx(raw) || /^p\d+$/.test(raw)) return doneOf(c, raw); }
    return null;                                                             // non suivi (leçon, mécanique, rappels…)
  }
  function stepDone(c, st) { const r = (st.ev ? [['ev', '']] : st.items).map(it => itemDone(c, it)).filter(v => v != null); return r.length ? r.every(Boolean) : null; }
  const lastPg = c => (store.get('dernierePage', {}) || {})[c.id];

  /* en-tête du chapitre (sans onglets : le déroulé est celui du manuel) */
  const chHead = c => `<section class="chead2 c-${c.col}"><a class="back" href="#/">← Chapitres</a><p class="ck">Chapitre ${c.n} · ${esc(c.dom)}</p><h1>${c.icone} ${esc(c.titre)}</h1><p class="sous">${esc(c.sous || '')}</p>
      <p class="hbtns">${pdfOf(c) ? `<a class="btn ghost" href="${pdfOf(c)}" download>📄 PDF du chapitre</a>` : ''}<button class="btn ghost" data-sais>✅ Je sais faire</button></p><div class="saisbox" hidden>${saisList(c)}</div></section>`;

  /* sommaire du chapitre : la liste des pages du manuel, dans l’ordre */
  function overview(c) {
    const S = steps(c); if (!S.length) return `<p class="panel">Le déroulé de ce chapitre n’est pas disponible.</p>`;
    const lp = lastPg(c), go = lp && S.some(s => s.p === lp) ? lp : S[0].p, first = go === S[0].p;
    const rows = S.map(st => { const d = stepDone(c, st), its = st.ev ? [['ev', '']] : groupItems(st.items);
      return `<a class="pgrow c-${c.col}${d ? ' done' : ''}" href="#/${c.id}/p${st.p}"><span class="pgn"><small>page</small>${pgTxt(st)}</span><span class="pgl">${its.map(it => { const [ic, t] = itemInfo(c, it); return `<span class="pgl1"><i>${ic}</i>${esc(t)}</span>`; }).join('')}</span><span class="pgd" aria-label="${d ? 'fait' : ''}">${d ? '✓' : '›'}</span></a>`; }).join('');
    return `<div class="panel pgintro"><p><b>📖 L’appli suit le manuel imprimé, page par page.</b> Chaque écran porte le numéro de la page du manuel : <b>pages ${S[0].p} à ${S[S.length - 1].to}</b> pour ce chapitre. Même ordre, mêmes numéros d’exercices que sur le papier.</p><p><a class="btn big" href="#/${c.id}/p${go}">${first ? `▶ Commencer à la page ${S[0].p}` : `↩ Reprendre à la page ${go}`}</a></p></div>
      <h2 class="etape">Les pages du chapitre ${c.n}</h2><nav class="pgl-list" aria-label="Pages du chapitre">${rows}</nav>
      <h2 class="etape">Dans l’appli, en plus du manuel</h2><p class="small">Ces écrans n’existent pas dans le manuel imprimé : ils sont là pour aller plus loin.</p><p><a class="btn ghost" href="#/${c.id}/bonus">🎛️ Simulateur « Je manipule » et exercices en plus</a> <a class="btn ghost" href="#/de-1re">🔗 De la 1re à la terminale</a></p>`;
  }

  /* encart « type de contenu » : dit à l’élève s’il est dans la leçon, la méthode, un exercice, l’évaluation… */
  const KIND = { op: ['k-ouv', '🎬', 'Ouverture du chapitre'], pont: ['k-pon', '🔗', 'Point de départ · lien avec la 1re'], auto: ['k-bil', '⚡', 'Automatismes · calcul mental'], dep: ['k-dep', '🚀', 'Point de départ'],
    mots: ['k-mot', '🔤', 'Leçon · les mots à connaître'], rs1: ['k-met', '🧭', 'Méthode · exercice résolu'], rs2: ['k-met', '✍️', 'Méthode · à toi, je complète'],
    m: ['k-mec', '🔧', 'Entraînement · mécanique (calculs)'], e: ['k-exo', '✏️', 'Exercice'], xv: ['k-exo', '✏️', 'Exercice · autres nombres'], xr: ['k-rap', '🔁', 'Exercice · je me rappelle'], p: ['k-pbm', '🧩', 'Problème'],
    point: ['k-bil', '✅', 'Bilan · je sais faire'], ev: ['k-eva', '🎯', 'Évaluation'], evx: ['k-exo', '✏️', 'Pour t’entraîner encore · hors barème'] };
  function kindOf(c, it) { const [k, id] = it;
    if (k === 'n') return ['k-lec', '📘', 'Leçon · ' + partsTxt(it[2])];
    if (k === 'rs') return KIND['rs' + id];
    if (k === 'evx') return KIND.evx;
    if (k === 'x') { const raw = rawOf(c, id); if (/^m\d+$/.test(raw)) return KIND.m; if (/^p\d+$/.test(raw)) { const p = findP(c, raw); return ['k-pbm', '🧩', p && p.defi ? 'Problème · défi' : 'Problème · ' + (ET[p && p.etape] || 'Je résous')]; } if (isEx(raw)) return KIND.e; const e = xEx(c, raw); return e && e.rap ? KIND.xr : KIND.xv; }
    return KIND[k]; }
  const kindTag = (c, it, num) => { const t = kindOf(c, it); return t ? `<p class="kindtag ${t[0]}"><span aria-hidden="true">${t[1]}</span> ${t[2]}${num ? ` · n° ${num}` : ''}</p>` : ''; };
  const xLab = (c, e) => !e || !e.x ? '' : e.rap ? `<p class="xlab">🔁 Je me rappelle · ${esc(e.lab)}</p>` : `<p class="xlab">🔄 Autres nombres${e.srcNum ? ' · comme l’exercice ' + e.srcNum : ''}</p>`;
  function renderItem(c, it) { const h = renderItem0(c, it); return h ? kindTag(c, it, it[0] === 'x' || it[0] === 'evx' ? it[2] : '') + h : h; }
  function renderItem0(c, it) {
    const [k, id] = it;
    if (k === 'op') return openingApp(c);
    if (k === 'pont') return pontApp(c);
    if (k === 'auto') return autoApp(c);
    if (k === 'dep') return depApp(c);
    if (k === 'n') return leconArt(c, c.notions[+id - 1], +id - 1, it[2]);
    if (k === 'mots') return motsApp(c);
    if (k === 'rs') return rsApp(c, +id);
    if (k === 'x' || k === 'evx') { const raw = rawOf(c, id), n = +raw.slice(1);
      if (/^m\d+$/.test(raw)) return mechApp(c, n);
      if (/^p\d+$/.test(raw)) return probCard(c, findP(c, raw), it[2]);
      const e = isEx(raw) ? c.entraine.find(x => x.id === raw) : xEx(c, raw); return e ? xLab(c, e) + trCard(c, e, c.entraine.indexOf(e)) : ''; }
    if (k === 'point') return `<article class="pt c-${c.col}"><div class="ex-h"><span class="num2">✅</span><span class="ex-t">Je sais faire</span></div><p class="cons">Je coche quand je sais faire seul. L’appli coche aussi cette liste au fil des réussites.</p>${saisList(c)}</article>`;
    return '';
  }
  /* une page du manuel : bandeau fixe « Page X », puis ses éléments dans l’ordre */
  function pageView(c, p) {
    const S = steps(c), i = S.findIndex(s => p >= s.p && p <= s.to); if (i < 0) return overview(c);
    const st = S[i], prev = S[i - 1], next = S[i + 1], mem = store.get('dernierePage', {}) || {}; mem[c.id] = st.p; store.set('dernierePage', mem);
    const last = S[S.length - 1].to, first = S[0].p;
    const bar = `<div class="pgbar c-${c.col}" role="navigation" aria-label="Page du manuel"><a class="pgb-s" href="${prev ? `#/${c.id}/p${prev.p}` : `#/${c.id}`}" aria-label="${prev ? 'Page précédente, page ' + prev.p : 'Sommaire du chapitre'}"><span aria-hidden="true">‹</span> ${prev ? 'p. ' + prev.p : 'Sommaire'}</a>
      <a class="pgb-m" href="#/${c.id}" aria-label="Sommaire du chapitre"><b>📖 ${st.to > st.p ? 'Pages ' : 'Page '}${pgTxt(st)}</b><small>du manuel · chap. ${c.n} (p. ${first}–${last}) · ☰ sommaire</small></a>
      <a class="pgb-s" href="${next ? `#/${c.id}/p${next.p}` : `#/${c.id}`}" aria-label="${next ? 'Page suivante, page ' + next.p : 'Fin du chapitre'}">${next ? 'p. ' + next.p : 'Fin'} <span aria-hidden="true">›</span></a></div>`;
    const evx = st.ev ? st.items.filter(it => it[0] === 'evx') : [];
    const body = st.ev ? kindTag(c, ['ev', '']) + evalView(c) + (evx.length ? `<h2 class="etape">✏️ Pour t’entraîner encore <span class="sk-ex">· hors barème · page${evx.length && st.to > st.p ? 's' : ''} ${pgTxt(st)}</span></h2>` + evx.map(it => renderItem(c, it)).join('') : '') : groupItems(st.items).map(it => renderItem(c, it)).join('');
    const nextIt = next && (next.ev ? ['ev', ''] : groupItems(next.items)[0]);
    const nav = `<nav class="nextstep c-${c.col}">${next ? `<p>Page suivante du manuel</p><a class="btn big" href="#/${c.id}/p${next.p}">Page ${next.p} · ${esc(itemInfo(c, nextIt)[1])} →</a>`
      : `<p>Chapitre ${c.n} terminé ? Bravo !</p><a class="btn big" href="#/${c.id}">↺ Sommaire du chapitre</a>`}${prev ? `<p class="pgback"><a href="#/${c.id}/p${prev.p}">← Page ${prev.p}</a></p>` : ''}</nav>`
      + (next ? '' : `<p class="chnav2">${c.n > 1 ? `<a href="#/${CH[c.n - 2].id}">← Chapitre ${c.n - 1}</a>` : '<span></span>'}${c.n < CH.length ? `<a href="#/${CH[c.n].id}">Chapitre ${c.n + 1} →</a>` : ''}</p>`);
    const hasNb = !st.ev && st.items.some(it => ['dep', 'auto'].includes(it[0]) || (it[0] === 'x' && !/^p\d+$/.test(rawOf(c, it[1]))));
    const mode = hasNb ? `<p class="modebar" role="group" aria-label="Nombres des exercices"><span>Nombres :</span><button class="btn sm ${alea() ? 'ghost' : ''}" data-nombres="manuel" aria-pressed="${!alea()}">📖 Ceux du manuel</button><button class="btn sm ${alea() ? '' : 'ghost'}" data-nombres="alea" aria-pressed="${alea()}">🎲 Aléatoires</button></p>` : '';
    return bar + mode + `<div class="tabbody pgbody">${body}</div>` + nav;
  }
  /* « hors manuel » : simulateur et exercices en plus */
  const bonusView = c => `<p class="hint">📎 <b>Hors manuel.</b> Ces écrans n’existent pas dans le manuel imprimé. Le déroulé du manuel, page par page, est dans <a href="#/${c.id}">le sommaire du chapitre</a>.</p><h2 class="etape">🎛️ Je manipule</h2><div id="wg" class="c-${c.col}"></div>` + plusLoin(c);
  /* anciens liens (onglets) : ils mènent à la page du manuel qui convient */
  function chapter(c, sub) {
    let p = 0;
    if (/^p\d+$/.test(sub || '')) p = +sub.slice(1);
    else if (sub === 'bonus') return chHead(c) + bonusView(c);
    else if (sub === 'depart') p = findPg(c, 'dep');
    else if (sub === 'lecon') p = findPg(c, 'n', 1);
    else if (sub === 'methodes') p = findPg(c, 'rs', 1);
    else if (sub === 'entrainement') p = findPg(c, 'x', c.id + '-m1') || findPg(c, 'x', c.id + '-e1');
    else if (sub === 'problemes') p = findPg(c, 'x', c.id + '-p1');
    else if (sub === 'evaluer') p = findPg(c, 'ev');
    return chHead(c) + (p ? pageView(c, p) : overview(c));
  }

  /* ---------- « De la 1re à la terminale » ---------- */
  const pontApp = c => `<article class="pont c-${c.col}"><h3>🔗 De la 1re à la terminale : ce qui reste, ce qui change</h3><div class="pont-g"><div class="pont-a"><p class="pont-k">En 1re, tu as appris</p><ul>${c.pont.de.map(x => `<li><a class="pont-n" href="../1ere/#/c${x.n}" title="Ouvrir ce chapitre dans l’appli de 1re">ch. ${x.n}</a> <i>${esc(x.titre)}</i> : ${x.sais}</li>`).join('')}</ul><p class="pont-ex"><b>Exemple de 1re</b> · ${c.pont.ex2}</p></div><div class="pont-b"><p class="pont-k">En terminale, la même situation va plus loin</p><p class="pont-ex">${c.pont.ex1}</p></div></div><div class="pont-g3"><div><p class="pont-k">✅ Ce qui reste</p><ul>${c.pont.reste.map(x => `<li>${x}</li>`).join('')}</ul></div><div><p class="pont-k">➕ Ce qui change</p><ul>${c.pont.change.map(x => `<li>${x}</li>`).join('')}</ul></div><div><p class="pont-k">💼 À quoi ça sert</p><p>${c.pont.pourquoi}</p></div></div><p class="small">Besoin de revoir ? Touche un numéro de chapitre : il s’ouvre dans l’appli de 1re.</p></article>`;
  const pontPage = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>🔗 De la 1re à la terminale</h1><p>Chaque chapitre de terminale part de ce que tu as appris en 1re, puis va plus loin. Avant un chapitre, tu peux relire les chapitres de 1re indiqués.</p></section>`
    + CH.map(c => `<article class="pontl c-${c.col}"><span class="card-n">${c.n}</span><div><h3><a href="#/${c.id}">${c.icone} ${esc(c.titre)}</a></h3><p class="small">S’appuie sur la 1re : ${c.pont.de.map(x => `<a href="../1ere/#/c${x.n}">ch. ${x.n} · ${esc(x.titre)}</a>`).join(' · ')}</p><p>➜ ${c.pont.fil}</p></div></article>`).join('');

  /* ---------- zone « Automatismes » : 5 questions flash, nouvelles à chaque tirage ---------- */
  const AUTOS = {};
  const autoApp = c => { if (!window.MCVA) return ''; const seed = AUTOS[c.id] != null ? AUTOS[c.id] : (AUTOS[c.id] = seedFor(c.id + '-auto')), qs = window.MCVA.gen(c.id, seed);
    return `<article class="auto c-${c.col}" data-c="${c.id}"><div class="ex-h"><span class="num2">⚡</span><span class="ex-t">Automatismes · 5 minutes, sans calculatrice</span><button class="btn sm ghost" data-auto-new>🔄 Nouvelles questions</button></div><p class="cons">Les automatismes de terminale, les prérequis du chapitre et un intérêt simple. Réponds de tête, puis vérifie.</p><ol class="auto-q">${qs.map((q, j) => `<li class="aq" data-j="${j}"><p>${q.t}</p>${q.choices ? `<span class="chs">${q.choices.map((ch, k) => `<button class="ch" data-ak="${k}">${ch}</button>`).join('')}</span>` : `<input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${j + 1}">`}<span class="afb" aria-live="polite"></span></li>`).join('')}</ol><div class="ex-act"><button class="btn" data-auto-check>Vérifier</button><span class="score"></span></div></article>`; };
  document.addEventListener('click', e => { const ak = e.target.closest('.aq [data-ak]'); if (ak) { $$('.ch', ak.parentNode).forEach(b => b.classList.toggle('sel', b === ak)); return; } const t = e.target.closest('[data-auto-check],[data-auto-new]'); if (!t) return; const card = t.closest('.auto'), cid = card.dataset.c;
    if (t.hasAttribute('data-auto-new')) { AUTOS[cid] = rnd9(); const tmp = document.createElement('div'); tmp.innerHTML = autoApp(byId[cid]); card.replaceWith(tmp.firstElementChild); return; }
    const qs = window.MCVA.gen(cid, AUTOS[cid]); let ok = 0;
    $$('.aq', card).forEach((li, j) => { const q = qs[j]; let good; if (q.choices) { const sel = $('.ch.sel', li); good = !!sel && +sel.dataset.ak === q.ok; } else { const v = M.parse(String($('.inp', li).value).replace(/\s*€/, '').replace(/\s/g, '')); good = Number.isFinite(v) && Math.abs(v - q.v) <= q.tol && M.formOK(q, $('.inp', li).value); }
      li.classList.toggle('ok', good); li.classList.toggle('ko', !good); $('.afb', li).innerHTML = good ? '✅' : `❌ <span class="sol">${q.a}</span>`; if (good) ok++; });
    $('.score', card).textContent = `${ok} / ${qs.length}`; });
  window.MCVAUTO = cid => window.MCVA.gen(cid, AUTOS[cid]);

  /* ---------- 1. départ : la scène, puis un document interactif ---------- */
  let DEP = null;
  function openingApp(c) {
    return `<article class="au3 c-${c.col}"><div class="au3-sc">${c.scene}</div><div class="au3-t"><p class="au3-k">💼 Au travail <span class="mt-r">${c.metier.roles.map(r => `<span>${r}</span>`).join('')}</span></p><p>${c.travail.question}</p><p class="small">${c.metier.txt}</p><div class="plan">${c.parties.map((p, k) => `<p class="plan-p${p.n.some(j => c.notions[j - 1].hp) ? ' plan-hp' : ''}"><span class="plan-l">${'ABCDE'[k]}</span><span><b>${p.t}</b><br><small>${p.n.map(j => `${j}. ${c.notions[j - 1].titre}`).join(' · ')}</small></span></p>`).join('')}</div><ul class="objs">${c.objectifs.map(o => `<li>🎯 ${o}</li>`).join('')}</ul></div></article>`;
  }
  function depApp(c) {
    const seed = DEPRND[c.id] ? rnd9() : seedFor(c.id + '-dep'), d = TR.dep(c.depart, seed);
    DEP = { c, d, got: {} };
    return `<article class="dep c-${c.col}" id="dep"><div class="ex-h"><span class="num2">🚀</span><span class="ex-t">Point de départ · ${d.titre}</span><button class="btn sm ghost" data-newdep>🔄 Nouveau document</button></div>
      <p class="cons">Lis le document, puis réponds. ${d.qs.some(q => q.kind === 'tap') || d.qs.some(q => q.kind === 'qcm' && hasCells(d, q)) ? 'Pour certaines questions, <b>touche directement le document</b>.' : ''}</p>
      <div class="dep-g"><div class="dep-doc" id="dep-doc">${d.doc}</div><ol class="dep-q">${d.qs.map((q, j) => `<li class="dq" data-j="${j}"><p>${q.t}</p>${q.kind === 'tap' ? `<p class="tapme">👆 Touche la bonne case du tableau.</p>` : q.kind === 'qcm' ? `<span class="chs">${q.choices.map((ch, k) => `<button class="ch" data-dk="${k}">${ch}</button>`).join('')}</span>${hasCells(d, q) ? '<p class="tapme small">… ou touche le document.</p>' : ''}` : `<span class="qa-r"><input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${j + 1}"><button class="btn sm" data-dv>Vérifier</button></span>`}<p class="qa-fb" aria-live="polite"></p></li>`).join('')}</ol></div>
      <p class="score" id="dep-score"></p></article>`;
  }
  const hasCells = (d, q) => q.kind === 'qcm' && q.choices.every((_, k) => d.doc.includes(`data-cell="${k}"`));
  let depActive = 0;
  function depAnswer(j, ok, html) {
    const li = $(`.dq[data-j="${j}"]`); if (!li) return;
    DEP.got[j] = DEP.got[j] || ok; li.classList.toggle('ok', ok); li.classList.toggle('ko', !ok);
    $('.qa-fb', li).innerHTML = html;
    const n = Object.values(DEP.got).filter(Boolean).length; $('#dep-score').textContent = `${n} / ${DEP.d.qs.length} réponses justes`;
    if (n === DEP.d.qs.length) { setProg(DEP.c.id, 'dep', { ok: true }); $('#dep-score').textContent += ' · 🎉 Tu es prêt pour la leçon !'; }
  }

  /* ---------- 2. leçon : six temps, un clic par temps ---------- */
  const TEMPS = [['decouvre', '🔎 Je découvre'], ['comprends', '💬 Je comprends'], ['vois', '👀 Je vois'], ['retiens', '📌 Je retiens'], ['exemple', '✏️ Exemple'], ['attention', '⚠️ Attention']];
  const AST = { vite: '⚡ Calculer vite', og: '🎯 Estimer', sens: '💡 Donner du sens', verif: '✅ Vérifier' };
  /* une notion occupe deux pages du manuel : « je découvre, je comprends, je vois » puis « je retiens, exemple, attention » (parts : lettres d, v, r) */
  const leconArt = (c, nt, i, parts) => {
    const has = k => parts.includes(k), hid = k => k > 0 ? ' hidden' : '', tp = [];
    if (has('d')) tp.push(['decouvre', '🔎 Je découvre', `<div class="tp-dg"><p>${nt.decouvre.txt}</p><div class="tp-img">${nt.decouvre.img}</div></div>`], ['comprends', '💬 Je comprends', `${sayBtn(`#nt${i + 1}${parts} .tp-comprends`)}${nt.comprends}`]);
    if (has('v')) tp.push(['vois', '👀 Je vois', `<button class="btn sm ghost replay" data-replay-vis>▶ Rejouer</button>${nt.vois}<p class="leg">${nt.voisLeg}</p>`]);
    if (has('r')) tp.push(['retiens', '📌 Je retiens', `<div class="lc-r"><span class="lc-t">📌 Je retiens</span>${nt.retiens}</div>${nt.wide || ''}`], ['exemple', '✏️ Exemple', `<div class="lc-e"><span class="lc-t2">Exemple</span>${nt.exemple}</div>`], ['attention', '⚠️ Attention', `<div class="att">⚠️ <b>Attention</b> · ${nt.attention}</div><div class="ast3 ast-${nt.astuce.k}">${AST[nt.astuce.k]} · ${nt.astuce.t}</div>`]);
    const tps = tp.map(([k, lab, h], j) => `<div class="tp tp-${k}" data-lab="${lab}"${hid(j)}>${['retiens', 'exemple', 'attention'].includes(k) ? '' : `<span class="t3">${lab}</span>`}${h}</div>`).join('');
    const head = has('d') ? `<p class="nt-k">Partie ${'ABCDE'[c.parties.findIndex(p => p.n.includes(i + 1))]} · ${c.parties.find(p => p.n.includes(i + 1)).t}${nt.hp ? ` <span class="hp">➕ Pour aller plus loin · ${nt.hp}</span>` : ''}</p><div class="lc-h"><span class="lc-n">${i + 1}</span>${nt.titre}</div>` : `<div class="lc-h"><span class="lc-n">${i + 1}</span>${nt.titre}</div>`;
    return `<article class="nt c-${c.col}" id="nt${i + 1}${parts}" data-t="1">${head}${tps}${tp.length > 1 ? `<div class="ex-act"><button class="btn" data-temps="${i + 1}">${tp[1][1]} ▶</button><button class="btn ghost" data-tout="${i + 1}">Tout afficher</button><span class="tpc">1 / ${tp.length}</span></div>` : ''}</article>`;
  };
  const motsApp = c => `<article class="mk c-${c.col}"><div class="lc-h"><span class="lc-n">🔤</span>Les mots à connaître</div><table class="tbl mkt3"><tr><th>Le mot</th><th>Ce qu’il veut dire</th><th>Au travail</th></tr>${c.mots.map(r => `<tr><td class="mk-w">${r[0]}</td><td>${r[1]}</td><td class="mk-x">« ${r[2]} »</td></tr>`).join('')}</table></article>`;
  function showTemps(art, all) {
    const tps = $$('.tp', art), N = tps.length, n = all ? N : Math.min(N, (+art.dataset.t || 1) + 1);
    tps.forEach((tp, k) => { if (k < n && tp.hidden) { tp.hidden = false; if (tp.classList.contains('tp-vois')) playVis(tp); } });
    art.dataset.t = n; $('.tpc', art).textContent = `${n} / ${N}`;
    const b = $('[data-temps]', art); if (n >= N) { b.disabled = true; b.textContent = '✓ Page vue'; } else b.textContent = `${tps[n].dataset.lab} ▶`;
  }
  function playVis(box) { const s = $('svg.vis', box); if (!s) return; s.classList.remove('play'); void s.getBoundingClientRect(); s.classList.add('play'); }

  /* ---------- 3. méthodes : résolu pas à pas, résolu à compléter, simulateur ---------- */
  const norm = s => String(s).toLowerCase().replace(/[\s’'.]/g, '').replace(/€|%|min|cm|m$/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  /* l’exercice résolu (k = 1) et le même à compléter (k = 2) sont sur la page 20 du manuel (ou deux pages voisines) */
  function rsApp(c, kk) {
    const [r1, r2] = c.resolus;
    let k = 0;
    if (kk === 1) return `<article class="rs c-${c.col}"><div class="rs-h"><span class="rs-k">Exercice résolu</span><span class="rs-t">${r1.titre}</span></div><div class="rs-en" id="rs0">${r1.enonce}${r1.doc ? `<div class="rs-doc">${r1.doc}</div>` : ''}${sayBtn('#rs0')}</div><table class="rs-t2"><tr><th>Ce que j’écris</th><th>Pourquoi je le fais</th></tr>${r1.rows.map((x, j) => `<tr class="step" ${j ? 'hidden' : ''}><td class="rs-w"><span class="rs-s">${j + 1}</span><span>${x[0]}</span></td><td class="rs-x">${x[1]}</td></tr>`).join('')}</table><div class="rs-act"><button class="btn" data-next>Étape suivante ▶</button><button class="btn ghost" data-all>Tout afficher</button></div><p class="rs-ver" hidden>🔁 <b>Je vérifie</b> · ${r1.verif}</p><p class="rs-rep" hidden>✅ ${r1.rep}</p></article>`;
    const fill = h => h.replace(/⟦([^⟧]+)⟧/g, (m, a) => `<input class="inp rsi" inputmode="${window.MCVR.needsText(a.replace(/<[^>]+>/g, '')) ? 'text' : 'decimal'}" data-k="${k++}" data-a="${esc(a.replace(/<[^>]+>/g, ''))}" aria-label="Case à compléter" size="${Math.max(4, Math.min(18, a.length + 1))}">`);
    return `<article class="rs rs2 c-${c.col}" id="rs2"><div class="rs-h"><span class="rs-k">✍️ À toi</span><span class="rs-t">${r2.titre}</span></div><div class="rs-en">${r2.enonce}${r2.doc ? `<div class="rs-doc">${r2.doc}</div>` : ''}</div><table class="rs-t2"><tr><th>Ce que j’écris</th><th>Pourquoi je le fais</th></tr>${r2.rows.map((x, j) => `<tr><td class="rs-w"><span class="rs-s">${j + 1}</span><span>${fill(x[0])}</span></td><td class="rs-x">${x[1]}</td></tr>`).join('')}</table><div class="rs-act"><button class="btn" data-rs2>Vérifier mes cases</button><span class="score"></span></div><p class="rs-ver">🔁 <b>Je vérifie</b> · ${r2.verif}</p><p class="rs-rep" hidden>✅ ${r2.rep}</p></article>`;
  }
  function checkRs2(art) {
    let ok = 0; const ins = $$('.rsi', art);
    /* lecture des écritures par shared/answer.js : nombre (tolérance 0,006), expression en x, ou mot */
    const R = window.MCVR;
    ins.forEach(i => { const a = i.dataset.a.trim(), v = i.value.trim(), pure = R.needsText(a) ? null : R.readPure(a);
      const good = pure ? R.judgeNum({ v: pure.v, tol: .006, u: pure.unit }, v).ok : (R.judgeText(a, v, {}) === 'ok' || (norm(v).length > 3 && norm(a).includes(norm(v))));
      i.classList.toggle('good', good); i.classList.toggle('bad', !good); if (good) ok++; else i.title = 'Attendu : ' + a; });
    $('.score', art).textContent = ok === ins.length ? `${ok} / ${ins.length} · ${bravo()}` : `${ok} / ${ins.length} · Relis l’exercice résolu juste au-dessus : la méthode est la même.`;
    if (ok === ins.length) { $('.rs-rep', art).hidden = false; setProg(art.dataset.c || cur(), 'r2', { ok: true }); }
    else if ((+art.dataset.n || 0) >= 1) $$('.rsi.bad', art).forEach(i => { const s = document.createElement('span'); s.className = 'sol'; s.textContent = ' → ' + i.dataset.a; if (!i.nextElementSibling || !i.nextElementSibling.classList.contains('sol')) i.after(s); });
    art.dataset.n = (+art.dataset.n || 0) + 1;
  }
  const cur = () => location.hash.replace(/^#\/?/, '').split('/')[0];

  /* ---------- correspondance avec le manuel : pages, numéros d’exercices, données du manuel, mode professeur(e) ---------- */
  const PROFON = () => !!prefs().prof;
  const profBox = html => `<div class="profbox"><b>✔️ Corrigé</b>${html}</div>`;
  const pgChip = pg => pg ? `<span class="pgref" title="Page du manuel imprimé (la même chez l’élève et chez le professeur)">📖 p. ${pg}</span>` : '';
  const DEPRND = {}, TRRND = {};
  const manB = attr => `<button class="btn sm ghost" ${attr}>📘 Données du manuel</button>`;
  const inPage = () => /^#\/c\d+\/p\d+/.test(location.hash);
  function decorate(root) {
    const all = sel => [...(root.matches && root.matches(sel) ? [root] : []), ...root.querySelectorAll(sel)];
    const stamp = (el, eid, withPg) => { const h = $('.ex-h', el); if (!h) return; const nn = REFD.num[eid]; let n2 = $('.num2', h); if (nn != null) { if (!n2) { n2 = document.createElement('span'); n2.className = 'num2'; h.prepend(n2); } n2.textContent = nn; } if (withPg && !inPage() && REFD.pages[eid]) h.insertAdjacentHTML('beforeend', pgChip(REFD.pages[eid])); };
    all('.mech3[data-n]:not([data-dec])').forEach(el => { el.dataset.dec = 1; const c = byId[el.dataset.c], n = +el.dataset.n, eid = `${c.id}-m${n}`; stamp(el, eid, true);
      if (PROFON()) { const m = mechSet(c, n); if (m) el.insertAdjacentHTML('beforeend', profBox(`<ul class="pbl pk">${m.items.map(it => `<li><b>${it.k}.</b> ${it.a}</li>`).join('')}</ul>`)); } });
    all('.ex2.tr[data-e]:not([data-dec])').forEach(el => { el.dataset.dec = 1; const c = byId[el.dataset.c], en = trAll(c).find(x => x.id === el.dataset.e); if (!en) return; stamp(el, `${c.id}-${en.id}`, true);
      if (TRRND[c.id + en.id]) { const a = $('.ex-act', el); if (a) a.insertAdjacentHTML('beforeend', manB('data-tr-man')); }
      if (PROFON()) { const g = genOf(c, en); el.insertAdjacentHTML('beforeend', profBox(`<ul class="pbl pk">${g.items.map(it => `<li><b>${it.k}.</b> ${it.x || it.a}</li>`).join('')}</ul>`)); } });
    all('.pb[data-p]:not([data-dec])').forEach(el => { el.dataset.dec = 1; const c = byId[el.dataset.c], p = findP(c, el.dataset.p, el.dataset.plus); if (!p) return; if (!el.dataset.plus) stamp(el, `${c.id}-${p.id}`, true);
      if (PROFON()) el.insertAdjacentHTML('beforeend', profBox(`<ul class="pbl pk">${p.qs.map(q => `<li><b>${q.l || ''}</b> ${q.x || q.a || ''}</li>`).join('')}</ul>${p.corr ? `<p class="small">${p.corr}</p>` : ''}`)); });
    all('#dep:not([data-dec])').forEach(el => { el.dataset.dec = 1; const c = byId[cur()]; if (!c) return; const h = $('.ex-h', el); if (h && REFD.secs[c.id + '-dep']) h.insertAdjacentHTML('beforeend', pgChip(REFD.secs[c.id + '-dep']));
      if (DEPRND[c.id] && h) h.insertAdjacentHTML('beforeend', manB('data-dep-man'));
      if (PROFON() && DEP && DEP.d) el.insertAdjacentHTML('beforeend', profBox(`<ul class="pbl pk">${DEP.d.qs.map((q, j) => `<li><b>${j + 1}.</b> ${q.x || q.a}</li>`).join('')}</ul>`)); });
  }
  document.addEventListener('click', e => { const t = e.target.closest('[data-prof],[data-tr-man],[data-dep-man]'); if (!t) return;
    if (t.hasAttribute('data-prof')) { store.set('preferences', Object.assign(prefs(), { prof: PROFON() ? 0 : 1 })); applyPrefs(); render(); return; }
    if (t.hasAttribute('data-dep-man')) { const c = byId[cur()]; delete DEPRND[c.id]; const art = $('#dep'), tmp = document.createElement('div'); tmp.innerHTML = depApp(c); art.replaceWith($('#dep', tmp)); return; }
    const card = t.closest('.ex2.tr'), c = byId[card.dataset.c], en = c.entraine.find(x => x.id === card.dataset.e), idx = [...card.parentNode.querySelectorAll('.ex2.tr')].indexOf(card); delete SEEDS[c.id + en.id]; delete TRRND[c.id + en.id];
    const tmp = document.createElement('div'); tmp.innerHTML = trCard(c, en, idx); const nc = tmp.firstElementChild; card.replaceWith(nc); mountTr(nc); });
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && decorate(n)))).observe($('#main'), { childList: true, subtree: true });
  const MSEED = {};
  const mechSet = (c, n) => { const k = c.id + '.' + n; if (!(window.MCVT && window.MCVT.MECH && window.MCVT.MECH[k])) return null; return window.MCVT.mech(c.id, n, MSEED[k] != null ? MSEED[k] : seedFor(`${c.id}-m${n}`)); };
  const mechApp = (c, n) => { const m = mechSet(c, n); if (!m) return '';
    return `<article class="mech3 c-${c.col}" data-c="${c.id}" data-n="${n}"><div class="ex-h"><span class="mech-b">🔧 Mécanique</span><span class="ex-t">${m.titre}</span><span class="lcref">notion ${n}</span></div><p class="cons">${m.consigne}</p><ol class="mech-l">${m.items.map((it, j) => `<li class="mq3" data-j="${j}"><span class="mq"><b>${it.k}.</b> ${it.t}</span><input class="inp" autocomplete="off" aria-label="Réponse ${it.k}" placeholder="ma réponse"><span class="mfb" aria-live="polite"></span></li>`).join('')}</ol><div class="ex-act"><button class="btn" data-mech-check>✔️ Je vérifie</button><button class="btn ghost" data-mech-new>🔄 Autres calculs</button>${MSEED[c.id + '.' + n] != null ? '<button class="btn ghost" data-mech-man>📖 Calculs du manuel</button>' : ''}<span class="score"></span></div></article>`; };
  const mechSection = c => `<h2 class="mech-h">🔧 Je m’entraîne à la mécanique</h2><p class="hint">Quatre petits calculs par notion, sans contexte. Ce sont ceux du manuel ; <b>🔄 Autres calculs</b> en propose de nouveaux.</p>` + c.notions.map((_, i) => mechApp(c, i + 1)).join('');
  const mnorm = x => String(x).toLowerCase().replace(/<[^>]*>/g, '').replace(/[−–]/g, '-').replace(/[x*·]/g, '×').replace(/\^(-?\d+)/g, (m, e) => e.replace(/-/, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])).replace(/[\s  .;,:]/g, '');
  const mnums = x => (String(x).replace(/[−–]/g, '-').replace(/(\d)[\s  ](?=\d{3}\b)/g, '$1').replace(/,/g, '.').match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g) || []).map(t => t.includes('/') ? +t.split('/')[0] / +t.split('/')[1] : +t);
  const notIrr = (it, s) => { const f = /(\d+)\s*\/\s*(\d+)/.exec(String(s).replace(/\s/g, '')); if (!f || !+f[2]) return false; const gd = (a, b) => b ? gd(b, a % b) : a; return gd(+f[1], +f[2]) !== 1 && Math.abs(+f[1] / +f[2] - it.v) < 1e-9; };
  /* 'ok' : réponse juste ; 'ko' : fausse ; 'cmp' : écriture libre, à comparer avec la correction */
  const mechJudge = (it, s) => { s = String(s).trim(); if (!s) return 'ko';
    if (it.vs) { const got = mnums(s).sort((a, b) => a - b), want = it.vs.slice().sort((a, b) => a - b); const uniq = a => a.filter((v, i) => a.indexOf(v) === i); const g = uniq(got), w = uniq(want); return g.length === w.length && g.every((v, i) => Math.abs(v - w[i]) < 1e-6) ? 'ok' : 'ko'; }
    if (it.irr) { const f = /(\d+)\s*\/\s*(\d+)/.exec(s.replace(/[−–]/g, '-').replace(/\s/g, '')); if (!f || !+f[2]) return 'ko'; const gd = (a, b) => b ? gd(b, a % b) : a; if (gd(+f[1], +f[2]) !== 1) return 'ko'; }
    if (it.v != null) { const g = mnums(s); return g.length && Math.abs(g[0] - it.v) <= (it.tol != null ? it.tol : 1e-6) && M.formOK(it, s) ? 'ok' : 'ko'; }
    if (/x/.test(String(it.a)) && !/[a-wyz]{3,}/i.test(String(it.a))) { const ev = (str, x) => { const e = String(str).toLowerCase().replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/\^2/g, '²').replace(/²/g, '**2').replace(/,/g, '.').replace(/\s/g, '').replace(/(\d|\)|x(?!\*\*))(?=[(x])/g, '$1*'); if (!/^[0-9x+\-*/().]+$/.test(e)) return NaN; try { return Function('x', 'return ' + e)(x); } catch (err) { return NaN; } };
      const same = [2, 5, -3].every(x => { const a = ev(s, x), b = ev(it.a, x); return Number.isFinite(a) && Math.abs(a - b) < 1e-9; });
      if (same) return /^factorise/i.test(it.t) && !/\(/.test(s) ? 'ko' : 'ok'; if ([2, 5, -3].every(x => Number.isFinite(ev(s, x)))) return 'ko'; }
    const yn = /^(oui|non|vrai|faux)\b/.exec(String(it.a).toLowerCase()); if (yn) return new RegExp('^' + yn[1]).test(s.toLowerCase().replace(/[^a-zé]/g, '')) ? 'ok' : 'ko';
    return mnorm(s) === mnorm(it.a) ? 'ok' : 'cmp'; };
  document.addEventListener('click', e => { const t = e.target.closest('[data-mech-check],[data-mech-new],[data-mech-man]'); if (!t) return; const card = t.closest('.mech3'), c = byId[card.dataset.c], n = +card.dataset.n;
    if (t.hasAttribute('data-mech-man')) { delete MSEED[c.id + '.' + n]; const tmp = document.createElement('div'); tmp.innerHTML = mechApp(c, n); const nc = tmp.firstElementChild; card.replaceWith(nc); return; }
    if (t.hasAttribute('data-mech-new')) { MSEED[c.id + '.' + n] = rnd9(); const tmp = document.createElement('div'); tmp.innerHTML = mechApp(c, n); const nc = tmp.firstElementChild; card.replaceWith(nc); return; }
    const m = mechSet(c, n); let ok = 0;
    $$('.mq3', card).forEach((li, j) => { const it = m.items[j], r = mechJudge(it, $('.inp', li).value); li.classList.remove('ok', 'ko', 'cmp'); li.classList.add(r); if (r === 'ok') ok++;
      $('.mfb', li).innerHTML = r === 'ok' ? '✅' : r === 'cmp' ? `🔎 Compare avec : <span class="sol">${it.a}</span>` : `❌ ${it.irr && notIrr(it, $('.inp', li).value) ? 'Juste, mais la fraction n’est pas irréductible : simplifie-la. ' : ''}<span class="sol">${it.a}</span>`; });
    $('.score', card).textContent = `${ok} bonne${ok > 1 ? 's' : ''} réponse${ok > 1 ? 's' : ''} sur 4`; });
  /* ---------- 4. s’entraîner : supports visuels générés ---------- */
  const SEEDS = {};
  const genOf = (c, e) => { const k = c.id + e.id; if (SEEDS[k] == null) SEEDS[k] = seedFor(c.id + '-' + e.id); return TR.tr(e.gen, SEEDS[k]); };
  function trCard(c, e, i) {
    const g = genOf(c, e), best = ((prog()[c.id] || {})[e.id] || {}).best;
    const inline = new Set(g.items.filter(it => g.support.includes(`data-k="${it.k}"`)).map(it => it.k));
    const below = g.items.filter(it => !inline.has(it.k));
    return `<article class="ex2 tr c-${c.col}" id="ex-${e.id}" data-c="${c.id}" data-e="${e.id}" data-h="0"><div class="ex-h"><span class="num2">${i + 1}</span><span class="ex-t">${g.titre}</span><span class="lcref">${e.x ? '' : 'notion ' + e.lc}</span>${best != null ? `<span class="best">★ ${best}/${g.items.length}</span>` : ''}</div><p class="cons">${g.consigne}</p>
      <div class="sup">${g.support}</div>${below.length ? `<div class="its3">${below.map(it => `<div class="it3" data-k="${it.k}"><b>${it.k}.</b>${it.qcm ? `<span class="chs">${it.qcm.choices.map((ch, k) => `<button class="ch" data-k="${k}">${ch}</button>`).join('')}</span>` : `<input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${it.k}">`}<span class="itfb" aria-live="polite"></span></div>`).join('')}</div>` : ''}
      <div class="ex-act"><button class="btn" data-check>Vérifier</button><button class="btn ghost" data-hint>💡 Indice 1</button><button class="btn ghost" data-new>🔄 Nouveaux nombres</button><span class="score"></span></div><div class="hints"></div><div class="fbs" aria-live="polite"></div></article>`;
  }
  /* les cases lettrées du support deviennent des champs de saisie */
  function mountTr(card) {
    $$('.sup .tb[data-k]', card).forEach(tb => { const inp = document.createElement('input'); inp.className = 'inp tbi'; inp.dataset.k = tb.dataset.k; inp.setAttribute('inputmode', window.MCVR.needsText(tb.dataset.a || '') ? 'text' : 'decimal'); inp.setAttribute('autocomplete', 'off'); inp.setAttribute('aria-label', 'Case ' + tb.dataset.k); inp.placeholder = tb.dataset.k; tb.replaceWith(inp); });
    // les cases dessinées (SVG) deviennent des champs posés sur le dessin, si l’écran est assez grand ; sinon, la liste sous le dessin
    const sup = $('.sup', card); if (!sup) return; sup.style.position = 'relative';
    $$('.sb', sup).forEach(g => { const k = ($('.sbk', g) || {}).textContent, it3 = k && $(`.it3[data-k="${k.trim()}"]`, card); if (!it3 || $('.ch', it3)) return;
      const r = $('rect', g).getBoundingClientRect(); if (r.height < 22 || r.width < 46) return;
      const inp = $('.inp', it3); inp.classList.add('tbi', 'ovl'); inp.dataset.k = k.trim(); inp.placeholder = k.trim(); inp._g = g; sup.appendChild(inp); it3.remove(); placeOvl(inp); });
    const its = $('.its3', card); if (its && !its.children.length) its.remove();
  }
  function placeOvl(inp) { const r = $('rect', inp._g).getBoundingClientRect(), s = inp.parentNode.getBoundingClientRect(), sup = inp.parentNode; Object.assign(inp.style, { position: 'absolute', left: (r.left - s.left + sup.scrollLeft) + 'px', top: (r.top - s.top + sup.scrollTop) + 'px', width: r.width + 'px', height: r.height + 'px', minHeight: '0', fontSize: Math.max(13, Math.min(18, r.height * .55)) + 'px', padding: '0 4px' }); }
  window.addEventListener('resize', () => $$('.ovl').forEach(placeOvl));
  function checkTr(card) {
    const c = byId[card.dataset.c], e = trAll(c).find(x => x.id === card.dataset.e), g = genOf(c, e); let ok = 0; const msgs = [];
    g.items.forEach(it => {
      const box = $(`.it3[data-k="${it.k}"]`, card), inp = box ? $('.inp', box) : $(`.tbi[data-k="${it.k}"]`, card);
      let val; if (it.qcm) { const sel = box && $('.ch.sel', box); val = sel ? sel.dataset.k : ''; } else val = inp ? inp.value : '';
      const v = TR.verdict(it, val); if (v.ok) ok++;
      const el = it.qcm ? box : inp; if (el) { el.classList.toggle('good', v.ok); el.classList.toggle('bad', !v.ok); }
      if (box) $('.itfb', box).textContent = v.ok ? '✅' : '❌';
      if (!v.ok && v.msg) msgs.push(`<p>🔎 <b>${it.k}.</b> ${v.msg}</p>`);
      else if (!v.ok && v.empty) msgs.push(`<p>✏️ <b>${it.k}.</b> Case vide : complète-la.</p>`);
    });
    const n = g.items.length, tries = (+card.dataset.n || 0) + 1; card.dataset.n = tries;
    $('.score', card).textContent = `${ok} / ${n}`;
    let html = msgs.join('');
    if (ok === n) html = `<p class="okmsg">${bravo()}</p>`;
    else if (tries >= 2 || +card.dataset.h >= 3) html += `<p><button class="btn sm ghost" data-sol>👁️ Voir les réponses</button></p>`;
    $('.fbs', card).innerHTML = html;
    const prev = ((prog()[c.id] || {})[e.id] || {}).best || 0;
    setProg(c.id, e.id, { best: Math.max(ok, prev), ok: ok === n || !!((prog()[c.id] || {})[e.id] || {}).ok });
  }
  function hint(card, list) { const h = +card.dataset.h || 0; if (h >= list.length) return; $('.hints', card).insertAdjacentHTML('beforeend', `<p class="hint1">💡 <b>Indice ${h + 1}</b> · ${list[h]}</p>`); card.dataset.h = h + 1; const b = $('[data-hint]', card); if (!b) return; if (h + 1 >= list.length) { b.disabled = true; b.textContent = '💡 Indices vus'; } else b.textContent = `💡 Indice ${h + 2}`; }

  /* pour aller plus loin : les exercices de la version 2, retirés du manuel */
  const SEED2 = {};
  function items2(c, m) { const k = c.id + m.id; if (!SEED2[k]) SEED2[k] = rnd9(); const gs = Array.isArray(m.gen) ? m.gen : [m.gen]; return Array.from({ length: m.n }, (_, i) => M.make(gs[i % gs.length], SEED2[k] + i * 7919)); }
  const mecaCard = (c, m) => { const its = items2(c, m); return `<article class="ex2 meca c-${c.col}" data-c="${c.id}" data-m="${m.id}"><div class="ex-h"><span class="num2">+</span><span class="ex-t">${m.titre}</span></div><p class="cons">${m.consigne}</p><ol class="its">${its.map((it, j) => `<li class="it" data-j="${j}"><span class="it-q">${it.q}</span>${it.choices ? `<span class="chs">${it.choices.map((ch, k) => `<button class="ch" data-k="${k}">${ch}</button>`).join('')}</span>` : `<input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${j + 1}">`}<span class="itfb" aria-live="polite"></span></li>`).join('')}</ol><div class="ex-act"><button class="btn" data-check2>Vérifier</button><button class="btn ghost" data-new2>🔄 Nouveaux nombres</button><span class="score"></span></div></article>`; };
  function checkMeca(card) {
    const c = byId[card.dataset.c], m = c.plusloin.meca.find(x => x.id === card.dataset.m), its = items2(c, m); let ok = 0;
    $$('.it', card).forEach((li, j) => { const it = its[j], fb = $('.itfb', li); let good;
      if (it.choices) { const sel = $('.ch.sel', li); good = sel && +sel.dataset.k === it.ok; } else good = M.check(it, $('.inp', li).value);
      li.classList.toggle('ok', !!good); li.classList.toggle('ko', !good); fb.innerHTML = good ? '✅' : `❌ <span class="sol">${it.a}</span>`; if (good) ok++; });
    $('.score', card).textContent = `${ok} / ${m.n}`;
  }
  const trAll = c => [...c.entraine, ...(c.plusTr || []), ...Object.keys(XTRA).filter(k => k.startsWith(c.id + '-')).map(k => xEx(c, k.slice(c.id.length + 1)))];
  const plusLoin = c => { const nt = (c.plusTr || []).length, nm = c.plusloin.meca.length, np = c.plusloin.probs.length; if (!nt && !nm && !np) return ''; return `<details class="plus c-${c.col}"><summary>➕ Pour aller plus loin <span>${[nt ? nt + ' exercice' + (nt > 1 ? 's' : '') : '', nm ? nm + ' séries de calculs' : '', np ? np + ' problème' + (np > 1 ? 's' : '') : ''].filter(Boolean).join(', ')} en plus${c.plusNote ? ' · ' + c.plusNote : ''}</span></summary>${(c.plusTr || []).map((e, i) => trCard(c, e, c.entraine.length + i)).join('')}${c.plusloin.meca.map(m => mecaCard(c, m)).join('')}${c.plusloin.probs.map((p, i) => probCard(c, p, 'P' + (i + 1), true)).join('')}</details>`; };

  /* ---------- 5. problèmes ---------- */
  const ET = { 2: 'Petit problème', 3: 'Cas pratique', 4: 'Vers le bac' };
  const findP = (c, id, plus) => (plus ? c.plusloin.probs : c.probs).find(x => x.id === id);
  function probCard(c, p, num, plus) {
    const st = (prog()[c.id] || {})[p.id] || {};
    return `${p.bulle && !plus ? `<div class="bulle2"><span>💬</span><p>${p.bulle}</p></div>` : ''}<article class="pb c-${c.col}${p.cls === 'bac' ? ' bac' : ''}" id="ex-${p.id}" data-c="${c.id}" data-p="${p.id}"${plus ? ' data-plus="1"' : ''} data-h="0"><div class="ex-h"><span class="num2">${num}</span>${p.defi ? `<span class="defi">🏔️ Défi · ${p.defi} étapes</span>` : `<span class="et3b">${ET[p.etape] || 'Problème'}</span>`}<span class="ex-t">${p.titre}</span>${st.fait ? '<span class="best">✓ fait</span>' : ''}${sayBtn('#st-' + p.id)}</div>
      ${p.cls === 'bac' ? '<p class="bacline">🎓 Comme à l’examen : consignes à l’infinitif.</p>' : ''}<div class="stmt" id="st-${p.id}">${p.intro}</div>
      <div class="ans2">${p.seq.map(s => s.x != null ? `<div class="qx">${s.x}</div>` : qaBlock(p.qs[s.q], s.q)).join('')}${p.outro ? `<div class="qx">${p.outro}</div>` : ''}</div>
      ${p.autravail ? `<p class="autr2"><span class="cp2 cp-${p.autravail.comp}">${CPS[p.autravail.comp]}</span> 💼 <b>Au travail, cela sert à</b> ${p.autravail.txt}</p>` : ''}
      <div class="ex-act">${(p.hints || []).length ? `<button class="btn ghost" data-phint>💡 Indice 1</button>` : ''}${p.pouce ? `<button class="btn ghost" data-pouce>🤝 Coup de pouce</button>` : ''}<button class="btn ghost" data-corr>✔️ Correction</button><button class="btn" data-done>J’ai terminé</button></div><div class="hints"></div><p class="pouce2" hidden>🤝 ${p.pouce || ''}</p><p class="corr2" hidden>✔️ ${p.corr}</p></article>`;
  }
  const qaBlock = (q, j) => `<div class="qa" data-j="${j}"><p class="qa-q"><b>${q.l}</b> ${q.t}</p>${q.v != null ? `<div class="qa-r">${q.lab ? `<span class="qa-l">${q.lab}</span>` : ''}<input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${esc(q.l)}" placeholder="ma réponse"><button class="btn sm" data-qv>Vérifier</button></div>` : `<div class="qa-r"><textarea class="inp txt" rows="2" aria-label="Réponse rédigée ${esc(q.l)}" placeholder="J’écris ma réponse ici"></textarea><button class="btn sm ghost" data-qs>Comparer</button></div>`}<p class="qa-fb" aria-live="polite"></p></div>`;
  function checkQ(pb, qa) {
    const c = byId[pb.dataset.c], p = findP(c, pb.dataset.p, pb.dataset.plus), q = p.qs[+qa.dataset.j], fb = $('.qa-fb', qa), n = (+qa.dataset.n || 0) + 1; qa.dataset.n = n;
    const v = TR.verdict({ v: q.v, tol: q.tol, err: q.err || [] }, $('.inp', qa).value);
    qa.classList.toggle('ok', v.ok);
    fb.innerHTML = v.ok ? `${bravo()} <span class="small">(${q.a})</span>` : v.msg ? `🔎 ${v.msg}` : n >= 2 ? `❌ Réponse attendue : <b>${q.a}</b>. Relis la correction pour voir le calcul.` : v.empty ? '✏️ Écris ta réponse.' : '❌ Pas encore. Relis les données surlignées, ou demande un indice.';
    if ($$('.qa', pb).every(x => x.classList.contains('ok') || !$('[data-qv]', x))) markDone(c, p, pb);
  }
  function markDone(c, p, pb) { setProg(c.id, p.id, { fait: true }); const b = $('[data-done]', pb); if (b) { b.textContent = '✓ Terminé'; b.disabled = true; } }

  /* ---------- 6. s’évaluer au format CCF (45 min, sur 10, appel) ; sujets de CCF ---------- */
  const pts = p => `${fr2(p)} pt${p > 1 ? 's' : ''}`, fr2 = x => String(Math.round(x * 100) / 100).replace('.', ',');
  let EV = null;
  const bestOf = key => { const p = prog(); return ((p[key[0]] || {})[key[1]] || {}).best; };
  /* une copie : e = { titre, lieu, grille, exos }, col = couleur, key = [rubrique, clé] pour la meilleure note, top = en-tête en plus */
  function copie(e, col, key, kicker, top = '') {
    const per = {}; let k = 0, ka = 0; e.exos.forEach(x => x.qs.forEach(q => { per[q.comp] = (per[q.comp] || 0) + q.pts; }));
    const best = bestOf(key), nApp = e.exos.reduce((a, x) => a + x.qs.filter(q => q.appel).length, 0);
    EV = { e, key, got: {}, done: false, t0: null };
    return `<section class="evh2 c-${col}"><p class="evk">${kicker}</p><h2>${esc(e.titre)}</h2><p>${esc(e.lieu)} · durée : 45 min · calculatrice et outils numériques autorisés</p>${top}<p class="small">Comme au CCF : ${e.exos.length > 1 ? e.exos.length + ' exercices' : 'un exercice'}, des questions qui vont de plus en plus loin, et ${nApp > 1 ? nApp + ' appels' : 'un appel'} 📞 : en classe, tu appelles le professeur pour lui montrer ton travail sur un outil numérique.</p><table class="tbl evg3"><tr><th>Compétence</th><th>Ce que je sais faire</th><th>Points</th></tr>${ORD.filter(o => per[o]).map(o => `<tr><td><span class="cp2 cp-${o}">${CPS[o]}</span></td><td class="tl">${e.grille[o]}</td><td>${pts(per[o])}</td></tr>`).join('')}</table><p class="evbar"><button class="btn sm" data-chrono>⏱️ Lancer le chrono (45 min)</button><span id="ev-timer" hidden>⏱️ 45:00</span>${best != null ? `<span class="best">★ meilleure note : ${fr2(best)} / 10</span>` : ''}</p></section>`
      + e.exos.map((x, i) => `<article class="evx2 c-${col}"><div class="ex-h"><span class="num2">${i + 1}</span><span class="ex-t">${x.t}</span><span class="lcref">${pts(x.qs.reduce((a, b) => a + b.pts, 0))}</span></div>${x.intro ? `<div class="stmt">${x.intro}</div>` : ''}${x.qs.map(q => { const id = k++; return `<div class="qa evq2" data-k="${id}"><p class="qa-q"><b>${id + 1}.</b> ${q.t} <span class="cp2 cp-${q.comp}">${CPS[q.comp]}</span> <span class="evpts">${pts(q.pts)}</span></p>${q.appel ? `<details class="appel2"><summary>📞 Appel n° ${++ka} · ce que je montre au professeur</summary><p>${q.appel}</p><p class="small">L’examinateur regarde ta démarche : la formule, l’outil, la lecture du résultat. Explique en une ou deux phrases ce que tu as fait.</p></details>` : ''}<div class="qa-r">${q.v != null ? `${q.lab ? `<span class="qa-l">${q.lab}</span>` : ''}<input class="inp" inputmode="decimal" autocomplete="off" aria-label="Réponse ${id + 1}" placeholder="ma réponse">` : `<textarea class="inp txt" rows="2" aria-label="Réponse rédigée ${id + 1}" placeholder="J’écris ma réponse"></textarea>`}</div><div class="evfb" aria-live="polite"></div></div>`; }).join('')}</article>`).join('')
      + `<div class="ex-act evact"><button class="btn" data-ev="rendre">📝 Rendre ma copie</button><button class="btn ghost" data-ev="again" hidden>🔄 Recommencer</button></div><section class="evres" id="ev-res" hidden></section>`;
  }
  const evalView = c => copie({ ...c.eval, titre: c.titre }, c.col, [c.id, 'ev'], '🎯 S’évaluer au format CCF · 45 min · noté sur 10');
  const evQs = () => EV.e.exos.flatMap(x => x.qs);
  function evScore() {
    const qs = evQs(), per = {}; let tot = 0, pending = 0;
    qs.forEach((q, k) => { per[q.comp] = per[q.comp] || [0, 0]; per[q.comp][1] += q.pts; const g = EV.got[k]; if (g == null) { pending++; return; } per[q.comp][0] += g; tot += g; });
    const box = $('#ev-res'); box.hidden = false;
    box.innerHTML = `<h3>${pending ? 'Note provisoire' : 'Ma note'} : <b class="big3">${fr2(tot)} / 10</b></h3>${pending ? `<p class="small">Encore ${pending} réponse${pending > 1 ? 's' : ''} rédigée${pending > 1 ? 's' : ''} à auto-évaluer : compare avec la réponse attendue, puis clique sur ta note.</p>` : ''}<div class="evgrid">${ORD.filter(o => per[o]).map(o => { const [a, b] = per[o], r = b ? a / b : 0, lv = r >= .85 ? 'Très bon' : r >= .6 ? 'Satisfaisant' : r >= .35 ? 'Fragile' : 'Insuffisant'; return `<div><span class="cp2 cp-${o}">${CPS[o]}</span><span class="evm"><i style="width:${Math.round(r * 100)}%"></i></span><b>${fr2(a)} / ${fr2(b)}</b><em>${lv}</em></div>`; }).join('')}</div><p class="small">Relis la phrase de chaque compétence : c’est ce que tu sais faire quand la grille indique « Satisfaisant » ou « Très bon ».</p>`;
    if (!pending) { const b = bestOf(EV.key); if (b == null || tot > b) setProg(EV.key[0], EV.key[1], { best: tot }); }
  }
  function evRendre() {
    if (EV.done) return; EV.done = true; clearInterval(EV.tm);
    evQs().forEach((q, k) => { const qa = $(`.evq2[data-k="${k}"]`), fb = $('.evfb', qa);
      if (q.v != null) { const ok = M.check({ v: q.v, tol: q.tol }, $('.inp', qa).value); EV.got[k] = ok ? q.pts : 0; qa.classList.add(ok ? 'ok' : 'ko'); fb.innerHTML = ok ? `✅ +${pts(q.pts)}` : `❌ 0 pt · réponse attendue : <b>${q.a}</b>`; }
      else fb.innerHTML = `<p>💬 Réponse attendue : ${q.a}</p><p class="selfev">Je me note : <button class="btn sm" data-self="1" data-k="${k}">Réussi · ${pts(q.pts)}</button><button class="btn sm ghost" data-self=".5" data-k="${k}">En partie · ${pts(q.pts / 2)}</button><button class="btn sm ghost" data-self="0" data-k="${k}">Pas réussi · 0</button></p>`; });
    $$('.evq2 .inp').forEach(i => i.disabled = true); $('[data-ev="rendre"]').hidden = true; $('[data-ev="again"]').hidden = false; evScore(); $('#ev-res').scrollIntoView({ block: 'nearest' });
  }
  /* les trois sujets de CCF */
  const CCF = DATA.ccf || [];
  const ccfList = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>🎓 Trois sujets de CCF</h1><p>Comme le jour de l’évaluation : 45 minutes, une note sur 10, et au moins un appel 📞 où tu montres ton travail sur un outil numérique. Les sujets mêlent les programmes de 1re et de terminale.</p></section>`
    + `<div class="panel"><p><b>⏱️ 45 minutes</b> · <b>✏️ 1 ou 2 exercices</b> · <b>📞 au moins un appel</b> · <b>🧮 calculatrice, tableur, GeoGebra</b></p><p class="small">Pendant l’appel, tu montres ton écran et tu expliques en une ou deux phrases ce que tu as fait. Si tu bloques, tu peux aussi appeler : le professeur t’aide, puis tu continues.</p>${DATA.pdfccf ? `<p><a class="btn ghost" href="${DATA.pdfccf}" download>📄 Les trois sujets en PDF</a></p>` : ''}</div>`
    + `<div class="grid">${CCF.map(sj => { const b = bestOf(['ccf', sj.id]); return `<a class="card c-brand" href="#/ccf/${sj.id}"><span class="card-n">${sj.id}</span><span class="card-i">🎓</span><span class="card-t">${esc(sj.titre)}</span><span class="card-d">${esc(sj.sit)}</span><span class="card-p">${sj.prog.map(esc).join(' · ')}${b != null ? ` · ★ ${fr2(b)}/10` : ''}</span></a>`; }).join('')}</div>`;
  const ccfView = id => { const sj = CCF.find(x => x.id === id); if (!sj) return ccfList();
    return `<p><a class="back" href="#/ccf">← Les sujets de CCF</a></p>` + copie(sj, 'brand', ['ccf', sj.id], `🎓 Sujet de CCF ${sj.id} · ${esc(sj.sit)}`, `<div class="stmt">${sj.contexte}</div><p class="small"><b>Programmes évalués</b> · ${sj.prog.map(esc).join(' · ')}</p>`); };

  /* ---------- glossaire, données, à propos ---------- */
  const wordCard = (w, c) => `<article class="wcard c-${c.col}"><div class="w-ill">${w.pic}</div><h3>${w.mot}${w.abr ? ` <span class="sym">${w.abr}</span>` : ''}</h3><p>${w.def}</p>${w.formule ? `<p class="w-f">${w.formule}</p>` : ''}${w.sens ? `<p class="w-s">↔️ ${w.sens}</p>` : ''}<p class="w-p">« ${w.phrase} »</p></article>`;
  const glossaire = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>🔤 Glossaire visuel</h1><p>Les mots de chaque chapitre, avec un schéma, une définition et une phrase pour les réutiliser.</p></section>` + CH.map(c => `<h2 class="etape">${c.icone} Chapitre ${c.n} · ${esc(c.titre)}</h2><div class="words">${c.words.map(w => wordCard(w, c)).join('')}</div>`).join('');
  const donnees = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>💾 Mes données</h1><p>Ta progression reste sur cet appareil. Tu peux la sauvegarder dans un fichier, la recharger ailleurs ou l’effacer.</p></section>
    <div class="panel"><p><button class="btn" data-export>⬇️ Exporter ma progression</button></p><p><label class="btn ghost">⬆️ Importer un fichier<input type="file" accept="application/json" data-import hidden></label></p><p><button class="btn danger" data-clear>🗑️ Effacer ma progression</button></p><p class="small">Format : fichier JSON « maths-et-mcv-tle-progression ». Rien n’est envoyé sur Internet.</p></div>
    <div class="panel"><h3>👩‍🏫 Mode professeur(e)</h3><p class="small">Affiche les corrigés (en rouge) sous chaque exercice, avec la page du manuel imprimé (la même chez l’élève et chez le professeur). À utiliser pour projeter au tableau : désactive-le avant de projeter aux élèves.</p><p><button class="btn ghost" data-prof aria-pressed="false">👩‍🏫 Activer / désactiver</button></p></div>
    <div class="panel"><h3>Taille du texte</h3><p><button class="btn ghost" data-size="1">Normale</button> <button class="btn ghost" data-size="1.15">Grande</button> <button class="btn ghost" data-size="1.3">Très grande</button></p></div>`;
  const apropos = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>À propos</h1></section><div class="panel prose"><p><b>Maths et MCV · Tle</b> accompagne le manuel du même nom pour les élèves de terminale professionnelle « Métiers de la relation client » (commerce, vente, accueil).</p><p>Il suit le programme de mathématiques de terminale professionnelle (arrêté du 3 février 2020, BO spécial n° 1 du 6 février 2020) pour les spécialités sans physique-chimie, y compris le module « Calculs commerciaux et financiers ». Le chapitre 7 traite une partie du programme complémentaire, pour les élèves qui préparent une poursuite d’études. Chaque chapitre indique ce qu’il reprend du manuel de 1re et ce qu’il approfondit (page « De la 1re à la terminale »).</p><p>Chaque chapitre part d’une situation du métier : un document à lire (Départ), une leçon en six temps avec une méthode visuelle animée, un exercice résolu puis le même à compléter (Méthodes), un simulateur, des exercices à support visuel qui changent à chaque essai, avec des indices et une correction qui explique l’erreur, des problèmes du métier et une évaluation au format CCF (45 minutes, notée sur 10, avec un appel). Trois sujets complets de CCF permettent de s’entraîner en temps réel. Chaque chapitre se télécharge aussi en PDF.</p><p><b>Données</b> : les données réelles sont sourcées dans chaque document (Fevad pour le commerce en ligne, Insee pour les prix, info.gouv.fr pour les taux du Livret A et du LEP, Banque de France pour les taux d’usure). Les entreprises, les prix et les enquêtes des autres exercices sont inventés, construits pour que les calculs tombent juste.</p><p><b>Auteur</b> : Tom Rougeaud, professeur de mathématiques-sciences, académie de Dijon. Contenu et application sous licence <b>CC BY-NC 4.0</b> : réutilisation libre, sans usage commercial, en citant l’auteur.</p><p class="small">Version ${DATA.version}. Le site interactif du programme complet reste disponible : <a href="../">Maths et MCV, tout le programme</a>.</p></div>`;
  const confid = () => `<section class="chead2 c-brand"><a class="back" href="#/">← Accueil</a><h1>Confidentialité</h1></section><div class="panel prose"><p><b>Aucune donnée personnelle n’est collectée.</b> Pas de compte, pas de cookie, pas de traceur, pas de publicité, pas de police ou de script chargé depuis un autre site.</p><p>Ta progression (exercices réussis, problèmes terminés, meilleures notes aux évaluations et aux sujets de CCF, taille du texte) est enregistrée uniquement dans la mémoire de ton navigateur (stockage local), sous des clés commençant par « mcvtle.v1. ». Elle ne quitte jamais ton appareil.</p><p>La lecture à voix haute utilise la voix installée sur ton appareil ; selon le système, elle peut fonctionner sans connexion.</p><p>Si tu installes l’appli sur ton écran d’accueil, ton navigateur garde sur ton appareil une copie des fichiers de ce site pour qu’elle s’ouvre aussi sans connexion. Ton choix « Plus tard » est mémorisé au même endroit que ta progression.</p><p>Tu peux à tout moment exporter ou effacer ces données depuis la page <a href="#/donnees">Mes données</a>. Effacer les données du site dans ton navigateur produit le même effet.</p></div>`;

  /* ---------- routeur ---------- */
  function render() {
    const h = location.hash.replace(/^#\/?/, ''), [path, query] = h.split('?'), parts = path.split('/').filter(Boolean);
    let html; if (EV && EV.tm) clearInterval(EV.tm); EV = null; DEP = null;
    if (!parts.length) html = home();
    else if (byId[parts[0]]) html = chapter(byId[parts[0]], parts[1]);
    else if (parts[0] === 'glossaire') html = glossaire();
    else if (parts[0] === 'de-1re') html = pontPage();
    else if (parts[0] === 'ccf') html = parts[1] ? ccfView(parts[1]) : ccfList();
    else if (parts[0] === 'donnees') html = donnees();
    else if (parts[0] === 'a-propos') html = apropos();
    else if (parts[0] === 'confidentialite') html = confid();
    else html = home();
    $('#main').innerHTML = html; if (canSpeak) speechSynthesis.cancel();
    $$('#main .ex2.tr').forEach(mountTr); $$('#main .tp-vois:not([hidden])').forEach(playVis);
    $$('#main table').forEach(t => { if (!t.closest('.tscroll, .rs, .tk, .sh, .dep-doc, .sup')) { const w = document.createElement('div'); w.className = 'tscroll'; t.replaceWith(w); w.appendChild(t); } });
    const wg = $('#wg'); if (wg && window.MCVW && window.MCVW[parts[0]]) { try { window.MCVW[parts[0]](wg); } catch (err) { wg.innerHTML = '<p>Ce simulateur n’a pas pu démarrer sur cet appareil.</p>'; console.error(err); } }
    const ex = query && new URLSearchParams(query).get('ex'); if (ex && $('#ex-' + ex)) { $('#ex-' + ex).scrollIntoView({ block: 'start' }); $('#ex-' + ex).classList.add('flashy'); } else window.scrollTo(0, 0);
    document.title = (parts[0] && byId[parts[0]] ? byId[parts[0]].titre + ' · ' : '') + 'Maths et MCV · Tle';
  }

  /* ---------- événements ---------- */
  document.addEventListener('click', e => {
    const cell = e.target.closest('#dep-doc [data-cell]');
    if (cell && DEP) { // départ : on répond en touchant le document
      const qs = DEP.d.qs; let j = qs.findIndex((q, i) => !DEP.got[i] && q.kind === 'tap'); if (j < 0) j = qs.findIndex((q, i) => !DEP.got[i] && hasCells(DEP.d, q)); if (j < 0) return;
      const q = qs[j]; $$('#dep-doc [data-cell]').forEach(x => x.classList.remove('tapok', 'tapko'));
      if (q.kind === 'tap') { const ok = cell.dataset.cell === q.cell; cell.classList.add(ok ? 'tapok' : 'tapko'); depAnswer(j, ok, ok ? `${bravo()} (${q.a})` : '❌ Pas cette case : suis du doigt la ligne et la colonne de la question.'); }
      else { const k = +cell.dataset.cell, ok = k === q.ok; cell.classList.add(ok ? 'tapok' : 'tapko'); depAnswer(j, ok, ok ? `${bravo()} (${q.a})` : `❌ Ce n’est pas « ${q.choices[k]} ». Regarde encore le document.`); }
      return;
    }
    const t = e.target.closest('button, [data-say]'); if (!t) return;
    if (t.dataset.say) { const el = $(t.dataset.say); if (el) { const cl = el.cloneNode(true); cl.querySelectorAll('.kx').forEach(k => k.replaceWith(' ' + (k.dataset.t || '') + ' ')); cl.querySelectorAll('.say, .t3').forEach(b => b.remove()); speak(cl.textContent); } return; }
    if (t.dataset.nombres) { store.set('modeAlea', t.dataset.nombres === 'alea'); [SEEDS, MSEED, AUTOS, DEPRND, TRRND].forEach(o => Object.keys(o).forEach(k => delete o[k])); render(); return; }
    if (t.hasAttribute('data-sais')) { const b = $('.saisbox'); b.hidden = !b.hidden; return; }
    // départ
    if (t.dataset.dk != null && DEP) { const li = t.closest('.dq'), j = +li.dataset.j, q = DEP.d.qs[j], ok = +t.dataset.dk === q.ok; $$('.ch', li).forEach(b => b.classList.toggle('sel', b === t)); depAnswer(j, ok, ok ? `${bravo()} ${q.a !== q.choices[q.ok] ? `(${q.a})` : ''}` : '❌ Pas encore : relis le document.'); return; }
    if (t.hasAttribute('data-dv') && DEP) { const li = t.closest('.dq'), j = +li.dataset.j, q = DEP.d.qs[j], n = (+li.dataset.n || 0) + 1; li.dataset.n = n; const v = TR.verdict({ v: q.v, tol: q.tol }, $('.inp', li).value); depAnswer(j, v.ok, v.ok ? `${bravo()}` : n >= 2 ? `❌ Réponse : <b>${q.a}</b>` : '❌ Pas encore : relis le document et réessaie.'); return; }
    if (t.hasAttribute('data-newdep')) { const c = byId[cur()]; DEPRND[c.id] = 1; const art = $('#dep'); const tmp = document.createElement('div'); tmp.innerHTML = depApp(c); art.replaceWith($('#dep', tmp)); return; }
    // leçon
    if (t.dataset.temps) { showTemps(t.closest('.nt'), false); return; }
    if (t.dataset.tout) { showTemps(t.closest('.nt'), true); return; }
    if (t.hasAttribute('data-replay-vis')) { playVis(t.closest('.tp')); return; }
    // méthodes
    if (t.hasAttribute('data-next')) { const rs = t.closest('.rs'), hid = $$('.step[hidden]', rs); if (hid[0]) hid[0].hidden = false; if (hid.length <= 1) { $('.rs-ver', rs).hidden = false; $('.rs-rep', rs).hidden = false; t.disabled = true; } return; }
    if (t.hasAttribute('data-all')) { const rs = t.closest('.rs'); $$('.step', rs).forEach(s => s.hidden = false); $('.rs-ver', rs).hidden = false; $('.rs-rep', rs).hidden = false; $('[data-next]', rs).disabled = true; return; }
    if (t.hasAttribute('data-rs2')) { checkRs2(t.closest('.rs')); return; }
    // choix (QCM)
    if (t.classList.contains('ch') && t.dataset.k != null) { $$('.ch', t.parentNode).forEach(b => b.classList.remove('sel', 'good')); t.classList.add('sel'); return; }
    // s’entraîner
    const card = t.closest('.ex2.tr');
    if (card) { const c = byId[card.dataset.c], en = trAll(c).find(x => x.id === card.dataset.e);
      if (t.hasAttribute('data-check')) { checkTr(card); return; }
      if (t.hasAttribute('data-hint')) { hint(card, genOf(c, en).hints); return; }
      if (t.hasAttribute('data-sol')) { const g = genOf(c, en); $('.fbs', card).insertAdjacentHTML('beforeend', `<p class="sol">👁️ ${g.items.map(it => `${it.k}. ${it.a}`).join(' ; ')}</p>`); t.remove(); return; }
      if (t.hasAttribute('data-new')) { SEEDS[c.id + en.id] = rnd9(); TRRND[c.id + en.id] = 1; const tmp = document.createElement('div'); tmp.innerHTML = trCard(c, en, trAll(c).indexOf(en)); const nc = tmp.firstElementChild; card.replaceWith(nc); mountTr(nc); return; } }
    const mc = t.closest('.ex2.meca');
    if (mc) { const c = byId[mc.dataset.c], m = c.plusloin.meca.find(x => x.id === mc.dataset.m);
      if (t.hasAttribute('data-check2')) { checkMeca(mc); return; }
      if (t.hasAttribute('data-new2')) { SEED2[c.id + m.id] = rnd9(); mc.outerHTML = mecaCard(c, m); return; } }
    // problèmes
    const pb = t.closest('.pb');
    if (pb) { const c = byId[pb.dataset.c], p = findP(c, pb.dataset.p, pb.dataset.plus);
      if (t.hasAttribute('data-qv')) { checkQ(pb, t.closest('.qa')); return; }
      if (t.hasAttribute('data-qs')) { const qa = t.closest('.qa'); $('.qa-fb', qa).innerHTML = `💬 Une réponse possible : ${p.qs[+qa.dataset.j].a}`; return; }
      if (t.hasAttribute('data-phint')) { hint(pb, p.hints); if (+pb.dataset.h >= p.hints.length) { t.disabled = true; t.textContent = '💡 Indices vus'; } else t.textContent = `💡 Indice ${+pb.dataset.h + 1}`; return; }
      if (t.hasAttribute('data-pouce')) { $('.pouce2', pb).hidden = false; return; }
      if (t.hasAttribute('data-corr')) { $('.corr2', pb).hidden = false; return; }
      if (t.hasAttribute('data-done')) { markDone(c, p, pb); return; } }
    // s’évaluer
    if (t.dataset.ev === 'rendre') { evRendre(); return; }
    if (t.dataset.ev === 'again') { render(); return; }
    if (t.hasAttribute('data-chrono') && EV) { const tm = $('#ev-timer'); tm.hidden = false; t.hidden = true; if (!EV.t0) startChrono(); return; }
    if (t.dataset.self != null && EV) { const k = +t.dataset.k, q = evQs()[k]; EV.got[k] = q.pts * +t.dataset.self; $$(`[data-self][data-k="${k}"]`).forEach(b => b.classList.toggle('ghost', b !== t)); evScore(); return; }
    // données
    if (t.hasAttribute('data-export')) { const blob = new Blob([JSON.stringify({ app: APP, version: VER, date: new Date().toISOString(), progression: prog(), preferences: prefs() }, null, 1)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'maths-et-mcv-tle-progression.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return; }
    if (t.hasAttribute('data-clear')) { if (confirm('Effacer toute ta progression sur cet appareil ?')) { store.clear(); applyPrefs(); render(); } return; }
    if (t.dataset.size) { store.set('preferences', Object.assign(prefs(), { texte: +t.dataset.size })); applyPrefs(); return; }
  });
  /* chrono : compte à rebours de 45 minutes ; il démarre au premier clic sur le bouton ou à la première réponse */
  function startChrono() { if (!EV || EV.t0) return; EV.t0 = Date.now(); const tick = () => { const el = $('#ev-timer'); if (!el || !EV) return; const left = Math.max(0, 45 * 60 - Math.floor((Date.now() - EV.t0) / 1000)); el.textContent = left ? `⏱️ ${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')} restantes` : '⏱️ Temps écoulé : rends ta copie'; el.classList.toggle('late', left < 300); }; tick(); EV.tm = setInterval(tick, 1000); }
  document.addEventListener('input', e => { if (EV && !EV.t0 && e.target.closest('.evq2')) startChrono(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    if (e.target.matches('.ex2.tr .inp')) { e.preventDefault(); const all = $$('.inp', e.target.closest('.ex2')), i = all.indexOf(e.target); if (all[i + 1]) all[i + 1].focus(); else checkTr(e.target.closest('.ex2')); }
    else if (e.target.matches('.ex2.meca .inp')) { e.preventDefault(); checkMeca(e.target.closest('.ex2')); }
    else if (e.target.matches('.qa .inp:not(.txt)') && !e.target.closest('.evq2')) { e.preventDefault(); const b = $('[data-qv]', e.target.closest('.qa')); if (b) b.click(); }
    else if (e.target.matches('.dq .inp')) { e.preventDefault(); $('[data-dv]', e.target.closest('.dq')).click(); }
    else if (e.target.matches('.rsi')) { e.preventDefault(); const all = $$('.rsi', e.target.closest('.rs')), i = all.indexOf(e.target); if (all[i + 1]) all[i + 1].focus(); else checkRs2(e.target.closest('.rs')); }
  });
  document.addEventListener('change', e => { if (e.target.matches('[data-import]')) { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const d = JSON.parse(r.result); if (d.app !== APP) throw new Error('fichier d’une autre appli'); store.set('progression', d.progression || {}); if (d.preferences) store.set('preferences', d.preferences); applyPrefs(); alert('Progression importée.'); render(); } catch (err) { alert('Fichier non reconnu : ' + err.message); } }; r.readAsText(f); } });
  function applyPrefs() { document.documentElement.style.setProperty('--z', prefs().texte || 1); document.body.classList.toggle('profmode', PROFON()); const b = document.querySelector('[data-prof]'); if (b) b.setAttribute('aria-pressed', PROFON() ? 'true' : 'false'); }
  window.addEventListener('hashchange', render);
  /* pour les tests automatiques : lecture seule des tirages en cours */
  window.MCVAPP = { seeds: SEEDS, dep: () => DEP && DEP.d };
  applyPrefs(); render();

  /* ===== Barre de touches rapides pour écrire une réponse (téléphone et tablette) =====
     Le clavier « chiffres » d’un téléphone n’a ni signe moins, ni barre de fraction, ni lettre :
     cette barre, collée au-dessus du clavier, permet d’écrire − / × ÷ ^ ² √ ( ) x π ; la touche ABC / 123 change de clavier. */
  (function () {
    if (!(window.matchMedia && matchMedia('(pointer:coarse)').matches)) return;       // PC : le vrai clavier suffit
    const bar = document.createElement('div'); bar.id = 'kbar'; bar.hidden = true; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Touches rapides pour écrire ta réponse');
    bar.innerHTML = ['−', '/', '×', '÷', '^', '²', '√', '(', ')', 'x', 'π'].map(k => `<button type="button" class="kk" data-k="${k}" aria-label="${({ '−': 'moins', '/': 'barre de fraction', '×': 'fois', '÷': 'divisé par', '^': 'puissance', '²': 'au carré', '√': 'racine carrée', '(': 'parenthèse ouvrante', ')': 'parenthèse fermante', x: 'lettre x', 'π': 'pi' })[k]}">${k}</button>`).join('') + '<button type="button" class="kk kmode" data-mode aria-label="Changer de clavier : lettres ou chiffres">ABC</button>';
    document.body.appendChild(bar);
    let cur = null, switching = false, hideT = 0;
    const isAns = el => !!(el && el.matches && el.matches('input.inp, textarea.inp, input.tbi, input.rsi') && !el.matches('[type=search],[type=range]') && !el.closest('.gtools'));
    const place = () => { const vv = window.visualViewport; if (!vv) { bar.style.bottom = '0'; bar.style.top = 'auto'; return; } bar.style.top = Math.max(0, vv.offsetTop + vv.height - bar.offsetHeight) + 'px'; bar.style.left = vv.offsetLeft + 'px'; bar.style.width = vv.width + 'px'; };
    const label = () => { const b = $('[data-mode]', bar); if (b && cur) b.textContent = cur.inputMode === 'text' ? '123' : 'ABC'; };
    const show = el => { cur = el; clearTimeout(hideT); bar.hidden = false; document.body.classList.add('kb-on'); label(); place(); };
    const hide = () => { hideT = setTimeout(() => { if (switching || isAns(document.activeElement)) return; bar.hidden = true; document.body.classList.remove('kb-on'); cur = null; }, 160); };
    document.addEventListener('focusin', e => { if (isAns(e.target)) show(e.target); });
    document.addEventListener('focusout', e => { if (isAns(e.target)) hide(); });
    if (window.visualViewport) { visualViewport.addEventListener('resize', place); visualViewport.addEventListener('scroll', place); }
    /* pointerdown + preventDefault : la touche ne vole pas le focus, le clavier reste ouvert */
    bar.addEventListener('pointerdown', e => {
      const b = e.target.closest('button'); if (!b || !cur) return; e.preventDefault();
      if (b.hasAttribute('data-mode')) { const el = cur; switching = true; el.inputMode = el.inputMode === 'text' ? 'decimal' : 'text'; el.blur(); setTimeout(() => { el.focus(); switching = false; label(); }, 40); return; }
      const k = b.dataset.k, a = cur.selectionStart == null ? cur.value.length : cur.selectionStart, z = cur.selectionEnd == null ? a : cur.selectionEnd;
      cur.setRangeText(k, a, z, 'end'); cur.dispatchEvent(new Event('input', { bubbles: true }));
    });
  })();
})();
