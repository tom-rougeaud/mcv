"""Test de bout en bout de l’appli Maths et MCV 1re : 8 chapitres, page par page du manuel (bandeau, numéros d’exercices, encarts de type), et les 3 devoirs bilan, deux largeurs d’écran.
   On répond juste partout (départ, résolu à compléter, supports, problèmes, contrôle blanc) et on vérifie
   qu’une erreur fréquente reçoit bien son message d’explication."""
import asyncio, sys
from playwright.async_api import async_playwright

URL = 'file://' + (sys.argv[1] if len(sys.argv) > 1 else '/home/claude/cap-new/index.html')
SHOTS = sys.argv[2] if len(sys.argv) > 2 else None
import os
problems = []
stats = {'dep': 0, 'tr': 0, 'trerr': 0, 'rs2': 0, 'pbq': 0, 'ev': 0, 'temps': 0, 'tap': 0}

def bad(msg):
    problems.append(msg); print('✗', msg)

import re
def irrans(q):
    if re.search('irréductible', q.get('t') or '') and q.get('v') is not None:
        f = re.findall(r'(\d+)/(\d+)', q.get('a') or '')
        if f: return f[-1][0] + '/' + f[-1][1]
    return None
FR = "(x, t) => { const d = (t != null && window.MCVG && MCVG.dmaxOf) ? MCVG.dmaxOf(t) : null; if (d != null) x = Math.round(x * Math.pow(10, d)) / Math.pow(10, d); let s = String(Math.round(x * 1e6) / 1e6); return s.replace('.', ','); }"

async def overflow(page, where):
    w = await page.evaluate("() => [document.documentElement.scrollWidth, innerWidth, [...document.querySelectorAll('#main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 2 && !e.closest('.tscroll,.tabs,.sup,.dep-doc,.rs-doc,.evdoc'); }).slice(0,3).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className))]")
    if w[0] > w[1] + 1:
        bad(f'{where}: défilement horizontal ({w[0]} > {w[1]}) {w[2]}')

async def fill_copy(page, e):
    """remplit une copie de devoir bilan avec les bonnes réponses, la rend et s’attribue les points rédigés"""
    k = 0
    for q in e['auto'] + [q for x in e['exos'] for q in x['qs']]:
        if q.get('choices'): await page.click(f'.evq2[data-k="{k}"] .ch[data-k="{q["ok"]}"]')
        elif q.get('v') is not None: await page.fill(f'.evq2[data-k="{k}"] .inp', (irrans(q) or await page.evaluate(f"({FR})({q['v']}, {q.get('tol') if q.get('tol') is not None else 'null'})")))
        else: await page.fill(f'.evq2[data-k="{k}"] .inp', 'ma réponse')
        k += 1
    await page.click('[data-ev="rendre"]')
    for b2 in await page.query_selector_all('[data-self="1"]'): await b2.click()

async def run(p, vw, vh, label, full):
    b = await p.chromium.launch(**({'executable_path': __import__('os').environ['CHROME_BIN'], 'args': ['--no-sandbox']} if __import__('os').environ.get('CHROME_BIN') else {}))
    ctx = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, has_touch=vw < 600, accept_downloads=True)
    page = await ctx.new_page()
    page.on('pageerror', lambda e: bad(f'{label} erreur JS : {e}'))
    page.on('console', lambda m: m.type == 'error' and bad(f'{label} console : {m.text}'))
    page.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
    await page.goto(URL + '#/')
    data = await page.evaluate("JSON.parse(document.getElementById('mcv-data').textContent)")
    if SHOTS: await page.screenshot(path=f'{SHOTS}/{label}-accueil.png', full_page=True)
    await overflow(page, f'{label} accueil')
    import os
    for c in data['chapitres']:
        cid = c['id']
        if os.environ.get('CH') and cid not in os.environ['CH'].split(','): continue
        P = data['pages']['ch'][cid]['pages']
        evp = [p for p in sorted(map(int, P)) if any(it[0] in ('ev', 'evx') for it in P[str(p)])]   # l’évaluation type CCF forme un seul écran
        todo = [(str(p), p) for p in sorted(map(int, P)) if not (p in evp and p != evp[0])] + [('bonus', 0)]
        seen = set()
        for t, pn in todo:
            await page.goto(f"{URL}#/{cid}/" + ('bonus' if t == 'bonus' else f'p{pn}'))
            await page.wait_for_timeout(80)
            await overflow(page, f"{label} {cid}/{t}")
            if SHOTS and cid in ('c1', 'c5', 'c7') and t in ('7', '8', '9', '18', '20', '21', 'bonus'):
                await page.screenshot(path=f"{SHOTS}/{label}-{cid}-p{t}.png", full_page=True)
            if t != 'bonus':
                # conformité au manuel : bandeau « Page X », numéros d’exercices, encarts de type, éléments de la page
                bar = await page.inner_text('.pgbar .pgb-m b')
                if f'{pn}' not in bar.replace('Pages', '').replace('Page', '').replace('–', ' ').split(): bad(f'{label} {cid} p.{pn} : bandeau « {bar} »')
                nums = await page.evaluate("[...document.querySelectorAll('.pgbody .ex-h .num2')].map(e => e.textContent.trim()).filter(t => /^\\d+$/.test(t))")
                want = [it[2] for it in P[str(pn)] if it[0] == 'x']
                isev = bool(evp) and pn == evp[0]
                if not isev and nums != want: bad(f'{label} {cid} p.{pn} : numéros {nums} au lieu de {want}')
                nk = await page.evaluate("document.querySelectorAll('.pgbody .kindtag').length")
                if not isev and nk < len(P[str(pn)]): bad(f'{label} {cid} p.{pn} : {nk} encarts de type pour {len(P[str(pn)])} éléments')
                else: stats['encarts'] = stats.get('encarts', 0) + nk
                stats['pages'] = stats.get('pages', 0) + 1
            if not full: continue
            if await page.query_selector('.nt'):
                for art in await page.query_selector_all('.nt'):
                    for _ in range(4):
                        bt = await art.query_selector('[data-temps]')
                        if await bt.is_enabled(): await bt.click()
                    txt = await (await art.query_selector('.tpc')).inner_text()
                    hid = await art.evaluate("a => [...a.querySelectorAll('.tp')].filter(x => x.hidden).length")
                    if txt != '5 / 5' or hid: bad(f'{label} {cid} leçon : {txt}, {hid} temps cachés')
                    else: stats['temps'] += 1
                    for b3 in await art.query_selector_all('[data-amoi]'): await b3.click()
                    if await art.evaluate("a => [...a.querySelectorAll('.amoi-a')].some(x => x.hidden)"): bad(f'{label} {cid} leçon : réponse « À moi » cachée')
            if t == 'bonus':
                rs = '#rs2'
                n = await page.evaluate(f"document.querySelectorAll('{rs} .rsi').length")
                for k in range(n):
                    a = await page.evaluate(f"document.querySelector('{rs} .rsi[data-k=\"{k}\"]').dataset.a")
                    await page.fill(f'{rs} .rsi[data-k="{k}"]', a)
                await page.click(f'{rs} [data-rs2]')
                good = await page.evaluate(f"document.querySelectorAll('{rs} .rsi.good').length")
                if good != n or n == 0: bad(f'{label} {cid} résolu à compléter : {good}/{n}')
                else: stats['rs2'] += 1
            if await page.query_selector('.rs:not(.rs2)'):
                await page.click('[data-all]')
                if await page.evaluate("[...document.querySelectorAll('.rs:not(.rs2) .step')].some(x => x.hidden)"): bad(f'{label} {cid} p.{pn} exercice résolu : étapes cachées')
                else: stats['rsv'] = stats.get('rsv', 0) + 1
            if await page.query_selector('.auto:not(.flashc)'):
                AS = '.auto:not(.flashc)'
                aq = await page.evaluate(f"MCVAUTO('{cid}')")
                for j, q in enumerate(aq):
                    if q.get('choices'):
                        await page.click(f'{AS} .aq[data-j="{j}"] .ch[data-ak="{q["ok"]}"]'); continue
                    v = (irrans(q) or await page.evaluate(f"({FR})({q['v']}, {q.get('tol') if q.get('tol') is not None else 'null'})"))
                    await page.fill(f'{AS} .aq[data-j="{j}"] .inp', v)
                await page.click(f'{AS} [data-auto-check]')
                ok = await page.evaluate("document.querySelectorAll('.auto:not(.flashc) .aq.ok').length")
                if ok != 10: bad(f'{label} {cid} automatismes : {ok}/10 justes')
                else: stats['auto'] = stats.get('auto', 0) + 1
            # blocs « Pour garder la forme » : bonnes réponses partout, puis boutons Autres questions / Données du manuel
            for fk in await page.evaluate("[...document.querySelectorAll('.flashc')].map(a => a.dataset.fk)"):
                sel = f'.flashc[data-fk="{fk}"]'
                fq = await page.evaluate(f"MCVAFL('{cid}', '{fk}')")
                if not fq: bad(f'{label} {cid} {fk} : bloc vide'); continue
                for j, q in enumerate(fq):
                    if q.get('choices'): await page.click(f'{sel} .aq[data-j="{j}"] .ch[data-ak="{q["ok"]}"]'); continue
                    await page.fill(f'{sel} .aq[data-j="{j}"] .inp', (irrans(q) or await page.evaluate(f"({FR})({q['v']}, {q.get('tol') if q.get('tol') is not None else 'null'})")))
                await page.click(f'{sel} [data-auto-check]')
                okf = await page.evaluate(f"document.querySelectorAll('{sel} .aq.ok').length")
                if okf != len(fq): bad(f'{label} {cid} {fk} : {okf}/{len(fq)} justes')
                else: stats['flash'] = stats.get('flash', 0) + 1
                await page.wait_for_timeout(250)    # laisse la mise en forme des maths (KaTeX) se terminer avant de comparer les textes
                t0 = await page.evaluate(f"[...document.querySelectorAll('{sel} .aq > p')].map(p => p.textContent.replace(/\\s/g, '')).join('|')")
                await page.click(f'{sel} [data-fl-new]')
                await page.wait_for_timeout(250)
                t1 = await page.evaluate(f"[...document.querySelectorAll('{sel} .aq > p')].map(p => p.textContent.replace(/\\s/g, '')).join('|')")
                if t1 == t0: bad(f'{label} {cid} {fk} : « Autres questions » ne change rien')
                await page.click(f'{sel} [data-fl-man]')
                await page.wait_for_timeout(250)
                t2 = await page.evaluate(f"[...document.querySelectorAll('{sel} .aq > p')].map(p => p.textContent.replace(/\\s/g, '')).join('|')")
                if t2 != t0: bad(f'{label} {cid} {fk} : « Données du manuel » ne rétablit pas les questions · avant {t0[:300]} · après {t2[:300]}')
            for e in [e for e in c['entraine'] if await page.query_selector(f'#ex-{e["id"]}')]:
                seen.add(e['id'])
                card = f'#ex-{e["id"]}'
                g = await page.evaluate(f"(() => {{ const s = MCVAPP.seeds['{cid}{e['id']}']; return MCVT.tr('{e['gen']}', s); }})()")
                # 1. une erreur fréquente reçoit son explication
                errit = next((it for it in g['items'] if it.get('err')), None)
                if errit:
                    sel = f'{card} .inp[data-k="{errit["k"]}"], {card} .it3[data-k="{errit["k"]}"] .inp'
                    await page.fill(sel, await page.evaluate(f"({FR})({errit['err'][0]['v']})"))
                    await page.click(f'{card} [data-check]')
                    fb = await page.inner_text(f'{card} .fbs')
                    if __import__('re').sub(r'<[^>]+>', '', errit['err'][0]['m'])[:12] not in fb.replace('\n', ' '): bad(f'{label} {cid} {e["id"]} : message d’erreur absent ({fb[:60]})')
                    else: stats['trerr'] += 1   # (le message peut contenir des indices <sub> : on compare le texte seul)
                # 2. tout juste
                for it in g['items']:
                    if it.get('qcm'):
                        await page.click(f'{card} .it3[data-k="{it["k"]}"] .ch[data-k="{it["qcm"]["ok"]}"]')
                    else:
                        sel = f'{card} .inp[data-k="{it["k"]}"], {card} .it3[data-k="{it["k"]}"] .inp'
                        await page.fill(sel, await page.evaluate(f"({FR})({it['v']}, {it.get('tol') if it.get('tol') is not None else 'null'})"))
                await page.click(f'{card} [data-check]')
                sc = await page.inner_text(f'{card} .score')
                if sc.split(' ')[0] != f"{len(g['items'])}": bad(f'{label} {cid} {e["id"]} : {sc}')
                else: stats['tr'] += 1
                await page.click(f'{card} [data-hint]')
                if not await page.query_selector(f'{card} .hint1'): bad(f'{label} {cid} {e["id"]} : pas d’indice')
            for n in range(1, len(c['notions']) + 1):
                card = f'.mech3[data-c="{cid}"][data-n="{n}"]'
                if not await page.query_selector(card): continue
                seen.add(f'm{n}')
                ans = await page.evaluate("""([cid, n]) => { const h = s => { let x = 2166136261; for (const ch of s) { x ^= ch.charCodeAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };
                  return window.MCVT.mech(cid, n, h(`${cid}-m${n}`)).items.map(it => it.vs ? it.vs.join(" ; ") : it.irr ? it.a : it.v != null ? String(it.v).replace('.', ',') : it.a); }""", [cid, n])
                inputs = await page.query_selector_all(f'{card} .mq3 .inp')
                if len(inputs) != 4: bad(f'{label} {cid} notion {n} : {len(inputs)} cases'); continue
                for inp, a in zip(inputs, ans): await inp.fill(a)
                await page.click(f'{card} [data-mech-check]')
                sc = await page.inner_text(f'{card} .score')
                if sc.split(' ')[0] != '4': bad(f'{label} {cid} notion {n} mécanique : {sc}')
                else: stats['mech'] = stats.get('mech', 0) + 1
                await page.click(f'{card} [data-mech-new]')
                if len(await page.query_selector_all(f'{card} .mq3')) != 4: bad(f'{label} {cid} notion {n} : autres calculs')
            for pr in [pr for pr in c['probs'] if await page.query_selector(f'#ex-{pr["id"]}')]:
                seen.add(pr['id'])
                card = f'#ex-{pr["id"]}'
                for j, q in enumerate(pr['qs']):
                    if q.get('v') is None: continue
                    qa = f'{card} .qa[data-j="{j}"]'
                    await page.fill(f'{qa} .inp', (irrans(q) or await page.evaluate(f"({FR})({q['v']}, {q.get('tol') if q.get('tol') is not None else 'null'})")))
                    await page.click(f'{qa} [data-qv]')
                    if not await page.evaluate(f"document.querySelector('{qa}').classList.contains('ok')"): bad(f'{label} {cid} {pr["id"]} q{j} : réponse juste refusée')
                    else: stats['pbq'] += 1
                if pr.get('hints'):
                    await page.click(f'{card} [data-phint]')
                    if not await page.query_selector(f'{card} .hint1'): bad(f'{label} {cid} {pr["id"]} : pas d’indice')
            # évaluation type CCF du chapitre : copie parfaite = 10 / 10 (elle est sur un seul écran, à la page de son premier élément)
            if c.get('eval'):
                await page.goto(f"{URL}#/{cid}/evaluer"); await page.wait_for_timeout(120)
                if await page.query_selector('[data-ev="rendre"]'):
                    await fill_copy(page, c['eval'])
                    note = await page.inner_text('#ev-res .big3')
                    if note.strip() != '10 / 10': bad(f'{label} {cid} évaluation CCF : {note}')
                    else: stats['ev'] += 1
                else: bad(f'{label} {cid} évaluation CCF : écran absent')
        # rien ne doit manquer : tout exercice et tout problème de l’appli figure sur une page du manuel
        if full:
            miss = [e['id'] for e in c['entraine']] + [p['id'] for p in c['probs']]
            miss = [i for i in miss if i not in seen]
            if miss: bad(f'{label} {cid} : éléments absents des pages du manuel : {miss}')
    # mode « aléatoire » : les nombres changent à l’écran, et « ceux du manuel » les rétablit
    c0 = data['chapitres'][0]['id']; P0 = data['pages']['ch'][c0]['pages']   # première page d’exercices du premier chapitre fabriqué
    p0 = min(int(k) for k, v in P0.items() if any(it[0] == 'x' for it in v))
    await page.goto(f"{URL}#/{c0}/p{p0}"); await page.wait_for_timeout(80)
    await page.click('[data-nombres="manuel"]'); await page.wait_for_timeout(80)   # remet tous les tirages au départ (les essais précédents ont pu en changer)
    t0 = await page.evaluate("document.querySelector('.pgbody').innerText")
    await page.click('[data-nombres="alea"]'); await page.wait_for_timeout(80)
    t1 = await page.evaluate("document.querySelector('.pgbody').innerText")
    if t1 == t0: bad(f'{label} mode aléatoire : rien ne change')
    await page.click('[data-nombres="manuel"]'); await page.wait_for_timeout(80)
    t2 = await page.evaluate("document.querySelector('.pgbody').innerText")
    if t2 != t0: bad(f'{label} retour aux nombres du manuel : écran différent')
    else: stats['alea'] = stats.get('alea', 0) + 1
    # les trois devoirs bilan : chrono, copie parfaite = 20 / 20
    for sj in data.get('bilan', []):
        await page.goto(f"{URL}#/devoirs/{sj['id']}"); await page.wait_for_timeout(80); await overflow(page, f"{label} bilan {sj['id']}")
        if SHOTS: await page.screenshot(path=f"{SHOTS}/{label}-bilan-{sj['id']}.png", full_page=True)
        if not full: continue
        await page.click('[data-chrono]')
        if not await page.evaluate("!document.getElementById('ev-timer').hidden && /restantes/.test(document.getElementById('ev-timer').textContent)"): bad(f'{label} bilan {sj["id"]} : chrono')
        await fill_copy(page, sj)
        note = await page.inner_text('#ev-res .big3')
        if note.strip() != '20 / 20': bad(f'{label} bilan {sj["id"]} : {note}')
        else: stats['bilan'] = stats.get('bilan', 0) + 1
    # données : clés de stockage, export, effacement
    keys = await page.evaluate("Object.keys(localStorage)")
    if full and (not keys or any(not k.startswith('mcv1re.v1.') for k in keys)): bad(f'{label} clés de stockage : {keys}')
    await page.goto(URL + '#/donnees')
    async with page.expect_download() as dl:
        await page.click('[data-export]')
    d = await dl.value
    if 'progression' not in d.suggested_filename: bad('export : nom de fichier')
    await page.click('[data-clear]'); await page.wait_for_timeout(100)
    if await page.evaluate("Object.keys(localStorage).filter(k => k.startsWith('mcv1re.')).length"): bad('effacement incomplet')
    for r in ['#/glossaire', '#/college', '#/devoirs', '#/a-propos', '#/confidentialite']:
        await page.goto(URL + r); await page.wait_for_timeout(50); await overflow(page, f'{label} {r}')
    await b.close()

async def main():
    async with async_playwright() as p:
        await run(p, 1280, 900, 'ordi', True)
        await run(p, 375, 740, 'mobile', True)
    print('Bilan :', stats)
    print('OK' if not problems else f'{len(problems)} problème(s)')
    sys.exit(1 if problems else 0)

asyncio.run(main())
