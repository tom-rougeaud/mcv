/* ===== Parcours dans l’ordre du manuel imprimé « Maths et MCV · 1re » (déc. 2026) =====
   Auteur : Tom Rougeaud · code écrit avec Claude Sonnet 5.5 (modèle d’IA).
   Ce bloc est inséré à la fin de l’appli (voir appliquer_parcours.py). Il s’appuie sur :
   - DATA.pages : relevé des pages du PDF publié (releve_pages.py) : pour chaque page, la liste ordonnée des blocs ;
   - DATA.reg   : pour chaque exercice du manuel, son générateur (registre_exercices.js) ; la graine est celle du manuel.
   Une « page » de l’appli = une page du manuel (mêmes blocs, mêmes numéros d’exercices, même ordre).
   L’évaluation (2 pages dans le manuel) forme un seul écran, car elle se rend d’un seul coup. */

/* ---------- nombres : ceux du manuel par défaut, ou aléatoires (pour projeter et différencier) ---------- */
const alea = () => !!store.get('modeAlea', false);
const seedFor = key => alea() ? rnd9() : fnv(key);
const PG = DATA.pages || { ch: {} }, REG = DATA.reg || {};
const PCH = PG.ch || {};
const rawOf = (c, eid) => eid.slice(c.id.length + 1);                     // 'c1-m2' → 'm2'
const pgTxt = st => st.to > st.p ? `${st.p}–${st.to}` : `${st.p}`;

/* exercices « de rappel », « autres nombres », « de seconde » : même fabrique que « Je m’entraîne », graine du manuel */
const PSEUDO = {};
function pseudoOf(c, raw) {
  const k = c.id + raw; if (PSEUDO[k]) return PSEUDO[k];
  const r = REG[c.id + '-' + raw]; if (!r || !r.gen) return null;
  const src = r.src && r.src.indexOf('x-') !== 0 ? byId[r.src.split('-')[0]] : null;
  const lcTxt = r.k === 'rax' ? 'je me rappelle · la classe de seconde' : r.k === 'rap' ?  `je me rappelle · ${src ? src.titre : 'avant'}` : r.k === 'pe' || r.k === 'rae' ? `hors barème · notion ${r.lc}` : (() => { const sn = REFD.num[c.id + '-' + r.e], me = REFD.num[c.id + '-' + raw]; return sn != null && me != null && sn < me ? `autres nombres · comme l’exercice ${sn} · notion ${r.lc}` : `à toi, tout de suite · notion ${r.lc}`; })();
  return PSEUDO[k] = { id: raw, gen: r.gen, lc: r.lc, lcTxt, pseudo: 1 };
}
const enOf = (c, raw) => c.entraine.find(x => x.id === raw) || pseudoOf(c, raw);

/* ---------- les pages d’un chapitre ---------- */
function pagesOf(c) {                                                       // {p: [blocs]} avec l’indice de notion des blocs « je vois / je retiens »
  const ch = PCH[c.id]; if (!ch) return {};
  if (ch._ok) return ch._ok;
  let nv = 0, nr = 0, out = {};
  Object.keys(ch.pages).map(Number).sort((a, b) => a - b).forEach(p => { out[p] = ch.pages[p].map(it => it[0] === 'nv' ? ['nv', ++nv] : it[0] === 'nr' ? ['nr', ++nr] : it); });
  return ch._ok = out;
}
function steps(c) {
  const P = pagesOf(c), out = [], ev0 = (PCH[c.id] || {}).ev;
  Object.keys(P).map(Number).sort((a, b) => a - b).forEach(p => {
    const items = P[p], isEv = ev0 && p >= ev0;
    if (isEv) { const last = out[out.length - 1]; if (last && last.ev) { last.to = p; last.items = last.items.concat(items); } else out.push({ p, to: p, ev: true, items: items.slice() }); }
    else if (items.length) out.push({ p, to: p, items });                    // une page sans bloc (page de notes) n’a pas d’écran
  });
  return out;
}
const findPg = (c, kind, arg) => { const P = pagesOf(c); for (const p of Object.keys(P).map(Number).sort((a, b) => a - b)) if (P[p].some(it => it[0] === kind && (arg == null || it[1] === arg))) return p; return 0; };

/* ---------- encart « type de contenu » : leçon, méthode, exercice, évaluation… ---------- */
const KINDS = {
  op: ['k-ouv', '🎬', 'Ouverture du chapitre'], pont: ['k-job', '🔗', 'De la 2de à la 1re'], auto: ['k-bil', '⚡', 'Automatismes · 5 minutes'], dep: ['k-dep', '🚀', 'Point de départ'],
  n: ['k-lec', '📘', 'Leçon · je découvre, je comprends'], nv: ['k-lec', '📘', 'Leçon · je vois'], nr: ['k-lec', '📘', 'Leçon · je retiens'], mots: ['k-lec', '🔤', 'Leçon · les mots à connaître'],
  rs1: ['k-met', '🧭', 'Méthode · exercice résolu'], rs2: ['k-met', '🧭', 'Méthode · à toi de le faire'],
  m: ['k-mec', '🔧', 'Exercice · calculs sans contexte'], e: ['k-exo', '✏️', 'Exercice · je m’entraîne'], p: ['k-exo', '✏️', 'Exercice · je m’entraîne'], pe: ['k-exo', '✏️', 'Exercice · pour t’entraîner encore (hors barème)'],
  rap: ['k-rap', '🔁', 'Rappel · exercice des chapitres d’avant'], rae: ['k-rap', '🔁', 'Rappel · hors barème'], rax: ['k-rap', '🔁', 'Rappel · la classe de seconde'],
  pb: ['k-pbm', '🧩', 'Problème'], defi: ['k-pbm', '🏔️', 'Problème · défi'], sais: ['k-bil', '✅', 'Je sais faire · bilan'], ev: ['k-eva', '🎯', 'Évaluation · contrôle blanc']
};
const kindOf = (c, it) => {
  const [k, id] = it;
  if (k === 'rs') return KINDS['rs' + id];
  if (k !== 'x') return KINDS[k];
  const raw = rawOf(c, id), r = REG[id];
  if (/^p\d+$/.test(raw)) { const p = findP(c, raw); return p && p.defi ? KINDS.defi : KINDS.pb; }
  return KINDS[(r && r.k) || 'e'] || KINDS.e;
};
const kindTag = (c, it, num) => { const t = kindOf(c, it); return t ? `<p class="kindtag ${t[0]}"><span aria-hidden="true">${t[1]}</span> ${t[2]}${num ? ` · n° ${num}` : ''}</p>` : ''; };

/* ---------- ce que l’écran affiche pour chaque bloc ---------- */
const openingApp = c => `<article class="au3 c-${c.col}"><div class="au3-sc">${c.scene}</div><div class="au3-t"><p class="au3-k">💼 Au travail <span class="mt-r">${c.metier.roles.map(r => `<span>${r}</span>`).join('')}</span></p><p>${c.travail.question}</p><p class="small">${c.metier.txt}</p><div class="plan">${c.parties.map((p, k) => `<p class="plan-p${p.n.some(j => c.notions[j - 1].hp) ? ' plan-hp' : ''}"><span class="plan-l">${'ABCDE'[k]}</span><span><b>${p.t}</b><br><small>${p.n.map(j => `${j}. ${c.notions[j - 1].titre}`).join(' · ')}</small></span></p>`).join('')}</div><ul class="objs">${c.objectifs.map(o => `<li>🎯 ${o}</li>`).join('')}</ul></div></article>`;
const motsApp = c => `<article class="mk c-${c.col}"><div class="lc-h"><span class="lc-n">🔤</span>Les mots à connaître</div><table class="tbl mkt3"><tr><th>Le mot</th><th>Ce qu’il veut dire</th><th>Au travail</th></tr>${c.mots.map(r => `<tr><td class="mk-w">${r[0]}</td><td>${r[1]}</td><td class="mk-x">« ${r[2]} »</td></tr>`).join('')}</table></article>`;
/* une notion du manuel s’étend sur trois blocs (découvrir + comprendre, voir, retenir) : l’écran montre ceux de la page */
function ntPart(c, i, part) {
  const nt = c.notions[i], pa = c.parties.find(p => p.n.includes(i + 1)), L = 'ABCDE'[c.parties.indexOf(pa)];
  if (part === 'n') return `<article class="nt nt-p c-${c.col}" id="nt${i + 1}"><p class="nt-k">Partie ${L} · ${pa.t}${nt.hp ? ' <span class="hp">➕ Pour aller plus loin</span>' : ''}</p><div class="lc-h"><span class="lc-n">${i + 1}</span>${nt.titre}</div>
      <div class="tp tp-decouvre"><span class="t3">🔎 Je découvre</span><div class="tp-dg"><p>${nt.decouvre.txt}</p><div class="tp-img">${nt.decouvre.img}</div></div></div>
      <div class="tp tp-comprends"><span class="t3">💬 Je comprends</span>${sayBtn(`#nt${i + 1} .tp-comprends`)}${nt.comprends}</div></article>`;
  if (part === 'nv') return `<article class="nt nt-p c-${c.col}"><p class="nt-k">Notion ${i + 1} · ${nt.titre}</p><div class="tp tp-vois"><span class="t3">👀 Je vois</span><button class="btn sm ghost replay" data-replay-vis>▶ Rejouer</button>${nt.vois}<p class="leg">${nt.voisLeg}</p></div></article>`;
  return `<article class="nt nt-p c-${c.col}"><p class="nt-k">Notion ${i + 1} · ${nt.titre}</p><div class="tp tp-retiens"><div class="lc-r"><span class="lc-t">📌 Je retiens</span>${nt.retiens}</div>${nt.wide || ''}</div>
      <div class="tp tp-exemple"><div class="lc-e"><span class="lc-t2">Exemple</span>${nt.exemple}</div></div>
      <div class="tp tp-attention"><div class="att">⚠️ <b>Attention</b> · ${nt.attention}</div><div class="ast3 ast-${nt.astuce.k}">${AST[nt.astuce.k]} · ${nt.astuce.t}</div></div></article>`;
}
const banner = (ic, t, s, c) => `<div class="rsh c-${c.col}"><span>${ic}</span><div><b>${t}</b>${s ? `<p>${s}</p>` : ''}</div></div>`;
const BAN = {
  cours: c => banner('📘', 'La leçon', 'Je découvre, je comprends, je vois, je retiens.', c),
  meth: c => banner('🧭', 'Méthodes', 'Un exercice résolu, puis le même à compléter.', c),
  'palh:x': c => banner('✏️', 'Je m’entraîne', 'Un support à compléter, des cases lettrées.', c),
  'palh:r': c => banner('🧩', 'Je résous', 'Des situations du métier. Je lis tout l’énoncé, je surligne les données, je dis ce que je cherche.', c)
};
const saisList2 = c => `<ul class="sais">${c.bilan.map(([t, ids]) => { const ok = ids.every(id => doneOf(c, id)), nn = ids.map(id => REFD.num[c.id + '-' + id]).filter(v => v != null); return `<li class="${ok ? 'on' : ''}"><span class="sk">${ok ? '✓' : ''}</span>${t}${nn.length ? ` <span class="sk-ex">· exercice${nn.length > 1 ? 's' : ''} ${nn.join(', ')}</span>` : ''}</li>`; }).join('')}</ul>`;
function renderItem0(c, it, st) {
  const [k, id, num] = it;
  if (k === 'op') return openingApp(c);
  if (k === 'pont') return pontApp(c);
  if (k === 'auto') return autoApp(c);
  if (k === 'dep') return depApp(c);
  if (k === 'n') return ntPart(c, +id - 1, 'n');
  if (k === 'nv') return ntPart(c, +id - 1, 'nv');
  if (k === 'nr') return ntPart(c, +id - 1, 'nr');
  if (k === 'mots') return motsApp(c);
  if (k === 'rs') { const r = rsParts(c, +id === 1); return +id === 1 ? r.a1 : r.a2; }
  if (k === 'sais') return `<article class="pt c-${c.col}"><div class="ex-h"><span class="num2">✅</span><span class="ex-t">Je sais faire</span></div><p class="cons">Je coche quand je sais faire seul. L’appli coche aussi cette liste au fil des réussites.</p>${saisList2(c)}</article>`;
  if (k === 'x') {
    const raw = rawOf(c, id), t = REG[id];
    if (/^p\d+$/.test(raw)) return probCard(c, findP(c, raw), +num);
    if (t && t.k === 'm') return mechApp(c, t.n) || '';
    const e = enOf(c, raw); return e ? trCard(c, e, +num - 1) : '';
  }
  return BAN[k === 'palh' ? 'palh:' + id : k] ? BAN[k === 'palh' ? 'palh:' + id : k](c) : '';
}
const renderItem = (c, it) => { const h = renderItem0(c, it); if (!h) return ''; const tagged = !(BAN[it[0] === 'palh' ? 'palh:' + it[1] : it[0]]); return tagged ? kindTag(c, it, it[0] === 'x' ? it[2] : '') + h : h; };

/* ---------- libellés du sommaire ---------- */
function itemInfo(c, it) {
  const [k, id, num] = it;
  if (k === 'op') return ['🎬', 'Ouverture du chapitre'];
  if (k === 'pont') return ['🔗', 'De la 2de à la 1re'];
  if (k === 'auto') return ['⚡', 'Automatismes'];
  if (k === 'dep') return ['🚀', 'Point de départ'];
  if (k === 'cours') return ['📘', 'La leçon'];
  if (k === 'n') return ['📘', `Notion ${id} · ${c.notions[+id - 1].titre}`];
  if (k === 'nv') return ['👀', `Notion ${id} · je vois`];
  if (k === 'nr') return ['📌', `Notion ${id} · je retiens`];
  if (k === 'mots') return ['🔤', 'Les mots à connaître'];
  if (k === 'meth') return ['🧭', 'Méthodes'];
  if (k === 'rs') return ['🧭', +id === 1 ? 'Exercice résolu' : 'À toi : je complète'];
  if (k === 'palh') return id === 'x' ? ['✏️', 'Je m’entraîne'] : ['🧩', 'Je résous'];
  if (k === 'sais') return ['✅', 'Je sais faire'];
  if (k === 'x') { const raw = rawOf(c, id), r = REG[id];
    if (/^p\d+$/.test(raw)) { const p = findP(c, raw); return [p && p.defi ? '🏔️' : '🧩', `Exercice ${num} · ${p ? p.titre : ''}`]; }
    if (r && r.k === 'm') { const m = mechSet(c, r.n); return ['🔧', `Exercice ${num} · Mécanique${m ? ' · ' + m.titre : ''}`]; }
    const e = enOf(c, raw); return [r && /^ra/.test(r.k) ? '🔁' : '✏️', `Exercice ${num} · ${e ? genOf(c, e).titre : ''}`]; }
  return ['🎯', 'S’évaluer · contrôle blanc'];
}
/* éléments qui méritent une ligne du sommaire (les simples intertitres sont laissés de côté) */
const listed = (c, st) => st.ev ? [['ev', '']] : st.items.filter(it => !['cours', 'meth', 'palh'].includes(it[0]) || st.items.length === 1);
function itemDone(c, it) {
  const [k, id] = it, p = prog()[c.id] || {};
  if (k === 'dep') return !!(p.dep || {}).ok;
  if (k === 'ev') return ((p.ev || {}).best) != null;
  if (k === 'x') { const raw = rawOf(c, id); if (/^(e|p)\d+$/.test(raw)) return doneOf(c, raw); }
  return null;
}
function stepDone(c, st) { const r = (st.ev ? [['ev', '']] : st.items).map(it => itemDone(c, it)).filter(v => v != null); return r.length ? r.every(Boolean) : null; }
const lastPg = c => (store.get('dernierePage', {}) || {})[c.id];

const chHead = c => `<section class="chead2 c-${c.col}"><a class="back" href="#/">← Chapitres</a><p class="ck">Chapitre ${c.n} · ${esc(c.dom)}</p><h1>${c.icone} ${esc(c.titre)}</h1><p class="sous">${esc(c.sous || '')}</p>
  <p class="hbtns">${pdfOf(c) ? `<a class="btn ghost" href="${pdfOf(c)}" download>📄 PDF du chapitre</a>` : ''}<button class="btn ghost" data-sais>✅ Je sais faire</button></p><div class="saisbox" hidden>${saisList2(c)}</div></section>`;

/* sommaire du chapitre : la liste des pages du manuel, dans l’ordre */
function overview(c) {
  const S = steps(c); if (!S.length) return `<p class="panel">Le déroulé de ce chapitre n’est pas disponible.</p>`;
  const lp = lastPg(c), go = lp && S.some(s => s.p === lp) ? lp : S[0].p, first = go === S[0].p;
  const rows = S.map(st => { const d = stepDone(c, st);
    return `<a class="pgrow c-${c.col}${d ? ' done' : ''}" href="#/${c.id}/p${st.p}"><span class="pgn"><small>page</small>${pgTxt(st)}</span><span class="pgl">${listed(c, st).map(it => { const [ic, t] = itemInfo(c, it); return `<span class="pgl1"><i>${ic}</i>${esc(t)}</span>`; }).join('')}</span><span class="pgd" aria-label="${d ? 'fait' : ''}">${d ? '✓' : '›'}</span></a>`; }).join('');
  return `<div class="panel pgintro"><p><b>📖 L’appli suit le manuel imprimé, page par page.</b> Chaque écran porte le numéro de la page du manuel : <b>pages ${S[0].p} à ${S[S.length - 1].to}</b> pour ce chapitre. Même ordre, mêmes numéros d’exercices que sur le papier.</p><p><a class="btn big" href="#/${c.id}/p${go}">${first ? `▶ Commencer à la page ${S[0].p}` : `↩ Reprendre à la page ${go}`}</a></p></div>
    <h2 class="etape">Les pages du chapitre ${c.n}</h2><nav class="pgl-list" aria-label="Pages du chapitre">${rows}</nav>
    <h2 class="etape">Dans l’appli, en plus du manuel</h2><p class="small">Cet écran n’existe pas dans le manuel imprimé : il est là pour aller plus loin.</p><p><a class="btn ghost" href="#/${c.id}/bonus">🧭 Méthode pas à pas et simulateur</a> <a class="btn ghost" href="#/de-2de">🔗 De la 2de à la 1re</a></p>`;
}

let CURP = 0;
/* une page du manuel : bandeau fixe « Page X », puis ses blocs dans l’ordre */
function pageView(c, p) {
  CURP = p;
  const S = steps(c), i = S.findIndex(s => p >= s.p && p <= s.to); if (i < 0) return overview(c);
  const st = S[i], prev = S[i - 1], next = S[i + 1], mem = store.get('dernierePage', {}) || {}; mem[c.id] = st.p; store.set('dernierePage', mem);
  const last = S[S.length - 1].to, first = S[0].p;
  const bar = `<div class="pgbar c-${c.col}" role="navigation" aria-label="Page du manuel"><a class="pgb-s" href="${prev ? `#/${c.id}/p${prev.p}` : `#/${c.id}`}" aria-label="${prev ? 'Page précédente, page ' + prev.p : 'Sommaire du chapitre'}"><span aria-hidden="true">‹</span> ${prev ? 'p. ' + prev.p : 'Sommaire'}</a>
    <a class="pgb-m" href="#/${c.id}" aria-label="Sommaire du chapitre"><b>📖 ${st.to > st.p ? 'Pages ' : 'Page '}${pgTxt(st)}</b><small>du manuel · chap. ${c.n} (p. ${first}–${last}) · ☰ sommaire</small></a>
    <a class="pgb-s" href="${next ? `#/${c.id}/p${next.p}` : `#/${c.id}`}" aria-label="${next ? 'Page suivante, page ' + next.p : 'Fin du chapitre'}">${next ? 'p. ' + next.p : 'Fin'} <span aria-hidden="true">›</span></a></div>`;
  const body = st.ev ? evPage(c, st) : st.items.map(it => renderItem(c, it)).join('');
  const nav = `<nav class="nextstep c-${c.col}">${next ? `<p>Page suivante du manuel</p><a class="btn big" href="#/${c.id}/p${next.p}">Page ${next.p} · ${esc(itemInfo(c, listed(c, next)[0] || next.items[0])[1])} →</a>`
    : `<p>Chapitre ${c.n} terminé ? Bravo !</p><a class="btn big" href="#/${c.id}">↺ Sommaire du chapitre</a>`}${prev ? `<p class="pgback"><a href="#/${c.id}/p${prev.p}">← Page ${prev.p}</a></p>` : ''}</nav>`
    + (next ? '' : `<p class="chnav2">${c.n > 1 ? `<a href="#/${CH[c.n - 2].id}">← Chapitre ${c.n - 1}</a>` : '<span></span>'}${c.n < CH.length ? `<a href="#/${CH[c.n].id}">Chapitre ${c.n + 1} →</a>` : ''}</p>`);
  const hasNb = !st.ev && st.items.some(it => ['dep', 'auto'].includes(it[0]) || (it[0] === 'x' && !/^p\d+$/.test(rawOf(c, it[1]))));
  const mode = hasNb || st.ev ? `<p class="modebar" role="group" aria-label="Nombres des exercices"><span>Nombres :</span><button class="btn sm ${alea() ? 'ghost' : ''}" data-nombres="manuel" aria-pressed="${!alea()}">📖 Ceux du manuel</button><button class="btn sm ${alea() ? '' : 'ghost'}" data-nombres="alea" aria-pressed="${alea()}">🎲 Aléatoires</button></p>` : '';
  return bar + mode + `<div class="tabbody pgbody">${body}</div>` + nav;
}
/* l’évaluation : contrôle blanc complet, puis les exercices « pour t’entraîner encore » (hors barème) */
function evPage(c, st) {
  const pool = st.items.filter(it => it[0] === 'x');
  return kindTag(c, ['ev', '']) + evalView(c)
    + (pool.length ? `<h2 class="etape">Pour t’entraîner encore · hors barème</h2>` + pool.map(it => kindTag(c, it, it[2]) + renderItem0(c, it)).join('') : '');
}
/* « hors manuel » : méthode pas à pas, simulateur, pour aller plus loin */
const bonusView = c => `<p class="hint">📎 <b>Hors manuel.</b> Cet écran n’existe pas dans le manuel imprimé. Le déroulé du manuel, page par page, est dans <a href="#/${c.id}">le sommaire du chapitre</a>.</p>`
  + `<h2 class="etape">Une méthode, deux temps : je regarde, puis je fais</h2>` + rsParts(c, false).a1 + `<h2 class="etape">🎛️ Je manipule</h2><div id="wg" class="c-${c.col}"></div>` + plusLoin(c);
/* anciens liens (onglets) : ils mènent à la page du manuel qui convient */
function chapter(c, sub) {
  if (!Object.keys(PCH).length) return chapterOld(c, sub);
  let p = 0;
  if (/^p\d+$/.test(sub || '')) p = +sub.slice(1);
  else if (sub === 'bonus') return chHead(c) + bonusView(c);
  else if (sub === 'depart') p = findPg(c, 'dep');
  else if (sub === 'lecon') p = findPg(c, 'n', 1);
  else if (sub === 'methodes') p = findPg(c, 'meth');
  else if (sub === 'entrainement') p = findPg(c, 'palh', 'x');
  else if (sub === 'problemes') p = findPg(c, 'palh', 'r');
  else if (sub === 'evaluer') p = findPg(c, 'ev');
  return chHead(c) + (p ? pageView(c, p) : overview(c));
}

/* ---------- commutateur « Nombres du manuel / aléatoires » et boutons « celles du manuel » ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-nombres],[data-auto-man]'); if (!t) return;
  if (t.dataset.nombres) {
    store.set('modeAlea', t.dataset.nombres === 'alea');
    [SEEDS, MSEED, AUTOS, DEPRND, TRRND].forEach(o => Object.keys(o).forEach(k => delete o[k]));
    render(); return;
  }
  const card = t.closest('.auto'), cid = card.dataset.c; AUTOS[cid] = fnv(cid + '-auto');
  const tmp = document.createElement('div'); tmp.innerHTML = autoApp(byId[cid]); card.replaceWith(tmp.firstElementChild);
});
