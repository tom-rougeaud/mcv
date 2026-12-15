#!/usr/bin/env python3
"""Test du parcours « page par page » de l’appli 1re.
   Usage : python3 test-parcours.py <chemin absolu index.html> <manuel.pdf>
   Contrôles : chaque page du manuel a son écran (bandeau « Page N », encarts de type, numéros d’exercices exacts),
   les nombres affichés se retrouvent sur la page du PDF, bascule manuel/aléatoire, saisie d’un exercice, aucune erreur JS.
   Auteur : Tom Rougeaud · code écrit avec Claude Sonnet 5.5 (modèle d’IA)."""
import asyncio, json, re, subprocess, sys
from playwright.async_api import async_playwright
HTML, PDF = sys.argv[1], sys.argv[2]
pages = json.loads(re.search(r'id="mcv-data">(.*?)</script>', open(HTML, encoding='utf8').read(), re.S).group(1))['pages']['ch']
def pdf_tokens(p):
    t = subprocess.run(['pdftotext', '-f', str(p), '-l', str(p), PDF, '-'], capture_output=True, text=True).stdout
    t = t.replace(' ', ' ').replace(' ', ' ').replace('−', '-'); t = re.sub(r'(\d) (\d{3})\b', r'\1\2', t)
    return set(re.findall(r'\d+(?:,\d+)?', t))
bad = []; stats = {'pages': 0, 'exos': 0, 'tags': 0, 'nums': 0, 'abs': 0}
async def run(vp):
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport=vp)
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file://' + HTML)
        for cid, ch in pages.items():
            seen_ev = False
            for ps, items in ch['pages'].items():
                P = int(ps)
                if not items: continue
                isev = P >= ch['ev']
                if isev:
                    if seen_ev: continue
                    seen_ev = True
                await pg.evaluate(f"location.hash='#/{cid}/p{P}'"); await pg.wait_for_timeout(120)
                bar = await pg.inner_text('.pgbar')
                if not re.search(rf'Pages? {P}\b', bar): bad.append(f'{cid} p{P} : bandeau « {bar[:40]!r} »')
                stats['pages'] += 1
                tags = await pg.locator('.pgbody .kindtag').count(); stats['tags'] += tags
                want_x = [it for page in ([ch['pages'][k] for k in ch['pages'] if int(k) >= ch['ev']] if isev else [items]) for it in page if it[0] == 'x']
                nums = await pg.eval_on_selector_all('.pgbody .ex2 > .ex-h .num2, .pgbody .pb > .ex-h .num2, .pgbody .mech3 > .ex-h .num2', 'els => els.map(e => e.textContent.trim())')
                got = [n for n in nums if re.fullmatch(r'\d+', n)]
                if [str(w[2]) for w in want_x if not re.fullmatch(r'c\d+-p\d', w[1]) or True] != got and sorted(map(str, [w[2] for w in want_x])) != sorted(got):
                    bad.append(f'{cid} p{P} : numéros attendus {[w[2] for w in want_x]} affichés {got}')
                stats['exos'] += len(want_x)
                if not isev and tags < len(items) - len([i for i in items if i[0] in ('cours', 'meth', 'palh')]): bad.append(f'{cid} p{P} : encarts manquants ({tags})')
                # nombres du manuel : chaque nombre affiché doit se trouver sur la page du PDF (hors exercices à tirage libre de l’évaluation, 2 pages)
                if not isev:
                    txt = await pg.eval_on_selector('.pgbody', 'e => e.innerText')
                    txt = txt.replace(' ', ' ').replace(' ', ' ').replace('−', '-'); txt = re.sub(r'(\d) (\d{3})\b', r'\1\2', txt)
                    have = pdf_tokens(P); toks = [t for t in re.findall(r'\d+(?:,\d+)?', txt) if len(t) >= 3]
                    miss = [t for t in toks if t not in have]; stats['nums'] += len(toks); stats['abs'] += len(miss)
                    if len(toks) and len(miss) / len(toks) > .25: bad.append(f'{cid} p{P} : {len(miss)}/{len(toks)} nombres absents du PDF : {sorted(set(miss))[:6]}')
            await pg.evaluate(f"location.hash='#/{cid}/bonus'"); await pg.wait_for_timeout(120)
            if not await pg.locator('#wg').count(): bad.append(f'{cid} bonus : pas de simulateur')
        # bascule manuel / aléatoire
        await pg.evaluate("location.hash='#/c1/p17'"); await pg.wait_for_timeout(200)
        t0 = await pg.inner_text('.pgbody')
        await pg.click('[data-nombres="alea"]'); await pg.wait_for_timeout(200); t1 = await pg.inner_text('.pgbody')
        await pg.click('[data-nombres="manuel"]'); await pg.wait_for_timeout(200); t2 = await pg.inner_text('.pgbody')
        if t0 == t1: bad.append('aléatoire : rien ne change')
        if t0 != t2: bad.append('retour au manuel : texte différent')
        # saisie d’un exercice : bonnes réponses acceptées
        await pg.evaluate("location.hash='#/c1/p17'"); await pg.wait_for_timeout(200)
        ok = await pg.evaluate("""() => { const c = document.querySelector('.ex2.tr[data-e^="e"]'); if (!c) return 'pas d’exercice';
            const k = c.dataset.c + c.dataset.e, g = window.MCVT.tr(k, window.MCVAPP.seeds[k]);
            g.items.forEach(it => { if (it.qcm) { const b = c.querySelector('.it3[data-k="' + it.k + '"] .ch[data-k="' + it.qcm.ok + '"]'); if (b) b.click(); return; }
              const i = c.querySelector('.tbi[data-k="' + it.k + '"]') || c.querySelector('.it3[data-k="' + it.k + '"] .inp'); if (i) i.value = String(it.v != null ? it.v : it.a).replace('.', ','); });
            c.querySelector('[data-check]').click(); return c.querySelector('.score').textContent + '|' + g.items.length; }""")
        m = re.match(r'(\d+) / (\d+)\|(\d+)', ok or '')
        if not m or m.group(1) != m.group(3): bad.append('saisie des bonnes réponses : ' + str(ok))
        await b.close()
    return errs
errs = asyncio.run(run({'width': int(sys.argv[3]) if len(sys.argv) > 3 else 1280, 'height': 900}))
print(stats); print('erreurs JS :', errs[:5])
print('\n'.join(bad) if bad else 'AUCUN PROBLÈME')
sys.exit(1 if bad or errs else 0)
