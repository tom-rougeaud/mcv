#!/usr/bin/env python3
"""Relevé des pages du manuel « Maths et MCV · 1re » PUBLIÉ (pdf/maths-et-mcv-1re.pdf).
   Pour chaque page de chaque chapitre : la liste ordonnée (de haut en bas) des blocs du manuel
   (ouverture, 2de→1re, automatismes, départ, notions, mots, méthodes, exercices numérotés, problèmes, évaluation…).
   Entrée : index.html publié (DATA.ref : pages, numéros, sections) et le PDF. Sortie : pages1.json.
   Auteur : Tom Rougeaud · code écrit avec Claude Sonnet 5.5 (modèle d’IA)."""
import json, re, sys, pathlib
from lignes_pdf import page_lines

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent.parent                      # dossier 1ere
PDF = str(ROOT / 'pdf' / 'maths-et-mcv-1re.pdf')
pub = (ROOT / 'index.html').read_text(encoding='utf8')
D = json.loads(re.search(r'id="mcv-data">(.*?)</script>', pub, re.S).group(1))
REF = D['ref']; CH = D['chapitres']
secs, pg, num = REF['secs'], REF['pages'], REF['num']
total = int(re.search(r'Pages:\s+(\d+)', __import__('subprocess').run(['pdfinfo', PDF], capture_output=True, text=True).stdout).group(1))
ids = [c['id'] for c in CH]

def bounds(i):
    cid = ids[i]; a = secs[cid]; b = (secs[ids[i + 1]] - 1) if i + 1 < len(ids) else secs['rep'] - 1
    return a, b, secs[cid + '-ev']

def markers(p, cid, ev_start, page_ids, exp=None):
    """blocs repérés sur la page p, triés par position verticale"""
    out = []
    L = [l for l in page_lines(PDF, p) if l['y'] > 28 and l['y'] < 800]
    for i, l in enumerate(L):
        t = l['t'].strip(); y = l['y']
        if re.search(r'De la 2de à la 1re : ce qui reste', t): out.append((y, ['pont']))
        elif t == 'Automatismes' or (re.match(r'^⚡?\s*Automatismes\b', t) and 'minutes' in t): out.append((y, ['auto']))
        elif 'POINT DE DÉPART' in t: out.append((y, ['dep']))
        elif t.endswith('LA LEÇON') or re.match(r'^(📘 )?LA LEÇON', t): out.append((y, ['cours']))
        elif re.match(r'^PARTIE [A-E] ·', t) and i + 1 < len(L):
            m = re.match(r'^(\d+)\b', L[i + 1]['t'].strip())
            if m: out.append((y, ['n', int(m.group(1))]))
        elif t == 'JE VOIS': out.append((y, ['nv']))
        elif t.startswith('JE RETIENS'): out.append((y, ['nr']))
        elif 'Les mots à connaître' in t: out.append((y, ['mots']))
        elif t.startswith('MÉTHODES') or t.endswith('MÉTHODES'): out.append((y, ['meth']))
        elif t.startswith('Exercice résolu') or t == 'Exercice résolu': out.append((y, ['rs', 1]))
        elif re.match(r'^(✍️ )?À toi\b', t) and 'Je m' not in t and 'suite' not in t: out.append((y, ['rs', 2]))
        elif re.match(r'^(✏️ )?Je m’entraîne$', t): out.append((y, ['palh', 'x']))
        elif re.match(r'^(🧩 )?Je résous$', t): out.append((y, ['palh', 'r']))
        elif re.search(r'JE SAIS FAIRE$', t): out.append((y, ['sais']))
        elif re.match(r'^S’évaluer · contrôle blanc', t, re.I): out.append((y, ['ev']))
        else:
            m = re.match(r'^Exercice (\d)\b', t)
            if m and p >= ev_start: out.append((y, ['evx', int(m.group(1))]))
        # numéro d’exercice : entier tout à gauche suivi d’un titre
        ws = l['w']
        if re.fullmatch(r'\d{1,2}', ws[0][1]) and 50 <= ws[0][0] <= 58:
            # titre en majuscules sur la même ligne, ou sur une ligne voisine (numéro centré sur un titre à deux lignes)
            up = lambda s2: len(re.findall(r'[A-ZÀ-Ý]', s2)) >= 3 and s2 == s2.upper()
            same = len(ws) > 1 and (up(' '.join(w for x2, w in ws[1:] if x2 < 262)) or '🔧' in t)
            left = lambda m: ' '.join(w for x2, w in m['w'] if x2 < 262)
            near = any(m is not l and abs(m['y'] - y) <= 40 and m['x'] < 200 and up(left(m)) for m in L)
            if same or near: out.append((y, ['#', int(ws[0][1])]))
    # repli : numéro attendu sur la page mais titre trop éloigné (badge centré sur un titre long)
    found = {m[1] for _, m in out if m[0] == '#'}
    for n in (exp or {}):
        if n in found: continue
        for l in L:
            ws = l['w']
            if ws[0][1] == str(n) and 50 <= ws[0][0] <= 60 and (len(ws) == 1 or l['t'].strip() == str(n)):
                out.append((l['y'], ['#', n])); break
    return sorted(out, key=lambda m: m[0])

result = {'total': total, 'pont': secs['pont'], 'rep': secs['rep'], 'glo': secs['glo'], 'secs': secs, 'ch': {}}
problems = []
for i, cid in enumerate(ids):
    a, b, evs = bounds(i)
    byp = {}
    for p in range(a, b + 1):
        page_ids = [e for e, q in pg.items() if q == p and e.startswith(cid + '-')]
        # numéros attendus sur la page (dans la section : élève = avant l’évaluation, évaluation = restart)
        exp = {num[e]: e for e in page_ids}
        seq = []
        if p == a: seq.append(['op'])
        used = set()
        for y, m in markers(p, cid, evs, page_ids, exp):
            if m[0] == '#':
                e = exp.get(m[1])
                if e and e not in used: used.add(e); seq.append(['x', e, m[1]])
            else: seq.append(m)
        miss = [e for e in page_ids if e not in used]
        if miss: problems.append(f'{cid} p{p} : exercices attendus non repérés {miss}')
        byp[str(p)] = seq
    result['ch'][cid] = {'debut': a, 'fin': b, 'ev': evs, 'pages': byp}
(HERE / 'pages1.json').write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding='utf8')
# contrôles de cohérence avec le contenu
for i, c in enumerate(CH):
    allb = [m for q in result['ch'][c['id']]['pages'].values() for m in q]
    cnt = lambda k: sum(1 for m in allb if m[0] == k)
    nn = sorted(m[1] for m in allb if m[0] == 'n')
    exp = {'pont': 1, 'auto': 1, 'dep': 1, 'cours': 1, 'nv': len(c['notions']), 'nr': len(c['notions']), 'mots': 1, 'meth': 1, 'sais': 1, 'ev': 1, 'op': 1}
    for k, v in exp.items():
        if cnt(k) != v: problems.append(f"{c['id']} : {k} = {cnt(k)} (attendu {v})")
    if nn != list(range(1, len(c['notions']) + 1)): problems.append(f"{c['id']} : notions repérées {nn}")
    rs = sorted(m[1] for m in allb if m[0] == 'rs')
    if rs != [1, 2]: problems.append(f"{c['id']} : résolus {rs}")
    ex = sorted(m[1] for m in allb if m[0] == 'evx')
    if ex != list(range(1, len(c['eval']['exos']) + 1)): problems.append(f"{c['id']} : exercices d’évaluation {ex} (attendu {len(c['eval']['exos'])})")
    if cnt('palh') != 2: problems.append(f"{c['id']} : en-têtes « Je m’entraîne / Je résous » = {cnt('palh')}")
nex = sum(1 for c in result['ch'].values() for q in c['pages'].values() for m in q if m[0] == 'x')
print(f'{total} pages · exercices repérés {nex} / attendus {len(pg)}')
print('\n'.join(problems) or 'aucune anomalie')
