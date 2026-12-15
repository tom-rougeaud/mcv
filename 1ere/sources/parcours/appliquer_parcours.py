#!/usr/bin/env python3
"""Applique le parcours « page par page du manuel » à l’appli 1re PUBLIÉE (index.html).
   Contexte : les sources de l’appli publiée (nouvelle charte, mécaniques, mode professeur…) ont été perdues ;
   seul l’index.html publié fait foi. Ce script le transforme sans le reconstruire :
     1. il lit l’index.html publié (argument 1) ;
     2. il remplace le script de l’appli par une version adaptée (remplacements exacts, vérifiés un à un) ;
     3. il ajoute les pages du manuel (pages1.json) et le registre des exercices (registre1.json) aux données ;
     4. il ajoute le CSS du parcours.
   Usage : python3 appliquer_parcours.py <index.html publié> <index.html de sortie>
   Auteur : Tom Rougeaud · code écrit avec Claude Sonnet 5.5 (modèle d’IA)."""
import json, pathlib, re, sys

HERE = pathlib.Path(__file__).parent
src, dst = sys.argv[1], sys.argv[2]
h = pathlib.Path(src).read_text(encoding='utf8')

# ---------- 1. le script de l’appli ----------
m = re.search(r"<script>(/\* Maths et MCV · 1re — application, version 3.*?)</script>", h, re.S)
js = m.group(1)

def rep(old, new, n=1):
    global js
    assert js.count(old) == n, f'{js.count(old)} occurrence(s) au lieu de {n} : {old[:90]!r}'
    js = js.replace(old, new)

# 1.a  l’ancien « chapitre » à onglets reste comme repli
rep("function chapter(c, tab) {", "function chapterOld(c, tab) {")

# 1.b  « départ » : l’ouverture (scène, plan), le départ lui-même et le pont deviennent des blocs séparés
a = js.index("  function departView(c) {")
b = js.index("      <article class=\"dep c-${c.col}\" id=\"dep\">", a)
c_ = js.index("  const hasCells = (d, q)", b)
dep_art = js[b:c_]
# on reconstruit proprement : le gabarit du document de départ commence à « <article class="dep »
tpl = dep_art[dep_art.index('<article class="dep'):]
js = js[:a] + (
    "  function departView(c) { return openingApp(c) + pontApp(c) + autoApp(c) + depApp(c); }\n"
    "  function depApp(c) {\n"
    "    const seed = (DEPRND[c.id] || alea()) ? rnd9() : fnv(c.id + '-dep'), d = TR.dep(c.depart, seed);\n"
    "    DEP = { c, d, got: {} };\n"
    "    return `" + tpl) + js[c_:]

# 1.c  méthodes : les deux exercices (résolu, à compléter) deviennent réutilisables page par page
a = js.index("  function methodesView(c) {")
b = js.index("  function checkRs2(art) {")
blk = js[a:b]
blk = blk.replace("function methodesView(c) {", "function rsParts(c, all) {", 1)
assert 'class="step" ${j ? \'hidden\' : \'\'}' in blk
blk = blk.replace("class=\"step\" ${j ? 'hidden' : ''}", "class=\"step\" ${j && !all ? 'hidden' : ''}", 1)
assert '<p class="rs-ver" hidden>🔁 <b>Je vérifie</b> · ${r1.verif}</p><p class="rs-rep" hidden>' in blk
blk = blk.replace('<p class="rs-ver" hidden>🔁 <b>Je vérifie</b> · ${r1.verif}</p><p class="rs-rep" hidden>', '<p class="rs-ver"${all ? \'\' : \' hidden\'}>🔁 <b>Je vérifie</b> · ${r1.verif}</p><p class="rs-rep"${all ? \'\' : \' hidden\'}>', 1)
assert '<div class="rs-act"><button class="btn" data-next>' in blk
blk = blk.replace('<div class="rs-act"><button class="btn" data-next>', '${all ? \'\' : `<div class="rs-act"><button class="btn" data-next>', 1)
i = blk.index('Tout afficher</button></div>')
blk = blk[:i] + 'Tout afficher</button></div>`}' + blk[i + len('Tout afficher</button></div>'):]
r = blk.index("    return `<h2 class=\"etape\">Une méthode")
blk = blk[:r] + "    return { a1, a2 };\n  }\n  function methodesView(c) { const r = rsParts(c, false); return `<h2 class=\"etape\">Une méthode, deux temps : je regarde, puis je fais</h2>` + r.a1 + r.a2 + `<h2 class=\"etape\">🎛️ Je manipule</h2><div id=\"wg\" class=\"c-${c.col}\"></div>`; }\n"
js = js[:a] + blk + js[b:]

# 1.d  nombres du manuel par défaut, ou aléatoires (commutateur global)
rep("if (!SEEDS[k]) SEEDS[k] = fnv(c.id + '-' + e.id);", "if (!SEEDS[k]) SEEDS[k] = seedFor(c.id + '-' + e.id);")
rep("(AUTOS[c.id] = rnd9())", "(AUTOS[c.id] = seedFor(c.id + '-auto'))")
rep("MSEED[k] != null ? MSEED[k] : fnv(`${c.id}-m${n}`)", "MSEED[k] != null ? MSEED[k] : seedFor(`${c.id}-m${n}`)")
# exercices de rappel / autres nombres : ils ne sont pas dans « entraine », on les cherche aussi dans le registre
rep("const trAll = c => [...c.entraine, ...(c.plusTr || [])];", "const trAll = c => [...c.entraine, ...(c.plusTr || []), ...Object.values(PSEUDO).filter(e => e && e.cid === c.id)];")
rep("<span class=\"lcref\">notion ${e.lc}</span>${best != null", "<span class=\"lcref\">${e.lcTxt || 'notion ' + e.lc}</span>${best != null")
rep("en = c.entraine.find(x => x.id === el.dataset.e); if (!en) return;", "en = trAll(c).find(x => x.id === el.dataset.e); if (!en) return;")

# 1.e  affichage : l’animation « Je vois » démarre toute seule (tous les temps sont visibles)
rep("$('#main').innerHTML = html; if (canSpeak) speechSynthesis.cancel();", "$('#main').innerHTML = html; if (canSpeak) speechSynthesis.cancel(); $$('#main .tp-vois').forEach(playVis);")

# 1.f  le bloc « parcours » (inséré juste avant le démarrage)
parc = (HERE / 'parcours.js').read_text(encoding='utf8')
parc = parc.replace("PSEUDO[k] = { id: raw, gen: r.gen, lc: r.lc, lcTxt, pseudo: 1 }", "PSEUDO[k] = { id: raw, cid: c.id, gen: r.gen, lc: r.lc, lcTxt, pseudo: 1 }")
rep("  applyPrefs(); render();\n})();", parc + "\n  applyPrefs(); render();\n})();")
js = js.replace("version = '", "version = '")
h = h[:m.start(1)] + js + h[m.end(1):]

# ---------- 2. les données : pages du manuel et registre des exercices ----------
pages = json.loads((HERE / 'pages1.json').read_text(encoding='utf8'))
reg = json.loads((HERE / 'registre1.json').read_text(encoding='utf8'))['reg']
dm = re.search(r'(<script type="application/json" id="mcv-data">)(.*?)(</script>)', h, re.S)
data = json.loads(dm.group(2))
data['pages'] = {'total': pages['total'], 'ch': {k: {'debut': v['debut'], 'fin': v['fin'], 'ev': v['ev'], 'pages': v['pages']} for k, v in pages['ch'].items()}}
data['reg'] = reg
data['version'] = '4.0 · décembre 2026'
j = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/').replace('<!--', '\\u003c!--').replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')
h = h[:dm.start(2)] + j + h[dm.end(2):]

# ---------- 3. le CSS du parcours (après le CSS de l’appli) ----------
css = (HERE / 'parcours.css').read_text(encoding='utf8')
cm = list(re.finditer(r'</style>', h))
# le CSS de l’appli est le dernier bloc <style> avant le </head>
k = h.index('</head>'); last = h.rindex('</style>', 0, k)
h = h[:last] + '\n' + css + h[last:]

pathlib.Path(dst).write_text(h, encoding='utf8')
print('✓', dst, f'{len(h) / 1024:.0f} Ko')
