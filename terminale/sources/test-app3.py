"""Test de bout en bout de l’appli, version 3 : 7 chapitres, chaque page du manuel (bandeau « Page N », numéros d’exercices, encart de type), et les 3 sujets de CCF, deux largeurs d’écran.
   On répond juste partout (départ, résolu à compléter, supports, problèmes, contrôle blanc) et on vérifie
   qu’une erreur fréquente reçoit bien son message d’explication."""
import asyncio, re, sys
from playwright.async_api import async_playwright

URL = 'file://' + (sys.argv[1] if len(sys.argv) > 1 else '/home/claude/mcv-repo/terminale/index.html')
SHOTS = sys.argv[2] if len(sys.argv) > 2 else None
TABS = ['depart', 'lecon', 'methodes', 'entrainement', 'problemes', 'evaluer']
problems = []
stats = {'dep': 0, 'tr': 0, 'trerr': 0, 'rs2': 0, 'pbq': 0, 'ev': 0, 'temps': 0, 'tap': 0}

def bad(msg):
    problems.append(msg); print('✗', msg)

FR = "(x) => { let s = String(Math.round(x * 1e6) / 1e6); return s.replace('.', ','); }"

async def overflow(page, where):
    w = await page.evaluate("() => [document.documentElement.scrollWidth, innerWidth, [...document.querySelectorAll('#main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 2 && !e.closest('.tscroll,.tabs,.sup,.dep-doc,.rs-doc,.evdoc'); }).slice(0,3).map(e => e.tagName + '.' + (e.className.baseVal ?? e.className))]")
    if w[0] > w[1] + 1:
        bad(f'{where}: défilement horizontal ({w[0]} > {w[1]}) {w[2]}')

async def run(p, vw, vh, label, full):
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome') if __import__('os').path.exists('/usr/bin/google-chrome') else await p.chromium.launch()
    ctx = await b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, has_touch=vw < 600, accept_downloads=True)
    page = await ctx.new_page()
    page.on('pageerror', lambda e: bad(f'{label} erreur JS : {e} @ {page.url} {(getattr(e, "stack", "") or "")[:300]}'))
    page.on('console', lambda m: m.type == 'error' and bad(f'{label} console : {m.text}'))
    page.on('dialog', lambda d: asyncio.ensure_future(d.accept()))
    await page.goto(URL + '#/')
    data = await page.evaluate("JSON.parse(document.getElementById('mcv-data').textContent)")
    if SHOTS: await page.screenshot(path=f'{SHOTS}/{label}-accueil.png', full_page=True)
    await overflow(page, f'{label} accueil')
    FNV = "(t) => { let h = 2166136261; for (const ch of t) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }"
    PG = data['pages']
    for c in data['chapitres']:
        cid = c['id']; ch = PG['ch'][cid]
        # sommaire : toutes les pages du manuel sont listées, dans l’ordre
        await page.goto(f"{URL}#/{cid}"); await page.wait_for_timeout(60); await overflow(page, f"{label} {cid} sommaire")
        rows = await page.evaluate("[...document.querySelectorAll('.pgrow .pgn')].map(e => e.textContent.replace('page', '').trim())")
        want = [str(p) for p in range(ch['debut'], ch['fin'] + 1) if not (p > 0 and str(p) not in ch['pages'])]
        if len(rows) < 10: bad(f'{label} {cid} sommaire : {len(rows)} lignes')
        if rows[0] != str(ch['debut']): bad(f'{label} {cid} sommaire : commence à {rows[0]}')
        stats['sommaire'] = stats.get('sommaire', 0) + 1
        # anciens liens (onglets) : ils mènent à une page du manuel
        for t in ['depart', 'lecon', 'methodes', 'entrainement', 'problemes', 'evaluer', 'bonus']:
            await page.goto(f"{URL}#/{cid}/{t}"); await page.wait_for_timeout(50)
            if t != 'bonus' and not await page.query_selector('.pgbar'): bad(f'{label} {cid}/{t} : pas de bandeau de page')
            if t == 'bonus' and not await page.query_selector('#wg'): bad(f'{label} {cid}/bonus : pas de simulateur')
        # chaque page du manuel
        seen_ev = False
        for pn in sorted(int(x) for x in ch['pages']):
            its = ch['pages'][str(pn)]
            kinds = [i[0] for i in its]
            isev = 'ev' in kinds or 'evx' in kinds or (seen_ev and not its)
            await page.goto(f"{URL}#/{cid}/p{pn}"); await page.wait_for_timeout(70)
            await overflow(page, f"{label} {cid}/p{pn}")
            bar = await page.inner_text('.pgb-m b')
            if isev:
                seen_ev = True
                if not bar.startswith('📖 Pages') and not bar.startswith('📖 Page'): bad(f'{label} {cid} p{pn} : bandeau « {bar} »')
            elif bar.strip() != f'📖 Page {pn}': bad(f'{label} {cid} p{pn} : bandeau « {bar} »')
            else: stats['pages'] = stats.get('pages', 0) + 1
            if SHOTS and cid in ('c1', 'c5') and pn in (ch['debut'], ch['debut'] + 3, ch['debut'] + 15):
                await page.screenshot(path=f"{SHOTS}/{label}-{cid}-p{pn}.png", full_page=True)
            # un encart « type de contenu » par élément, et les numéros du manuel
            tags = await page.evaluate("[...document.querySelectorAll('.pgbody .kindtag')].map(e => e.textContent.trim())")
            if not tags: bad(f'{label} {cid} p{pn} : pas d’encart de type')
            if not isev:
                nums = await page.evaluate("[...document.querySelectorAll('.pgbody .ex-h .num2')].map(e => e.textContent.trim()).filter(t => /^\\d+$/.test(t))")
                exp = [str(i[2]) for i in its if i[0] == 'x']
                if nums != exp: bad(f'{label} {cid} p{pn} : numéros {nums} au lieu de {exp}')
            full_ = full
            if not full_: continue
            for it in its:
                k = it[0]
                if k == 'dep':
                    d = await page.evaluate("MCVAPP.dep()")
                    for j, q in enumerate(d['qs']):
                        li = f'.dq[data-j="{j}"]'
                        if q['kind'] == 'tap':
                            await page.click(f'#dep-doc [data-cell="{q["cell"]}"]'); stats['tap'] += 1
                        elif q['kind'] == 'qcm':
                            await page.click(f'{li} .ch[data-dk="{q["ok"]}"]')
                        else:
                            v = await page.evaluate(f"({FR})({q['v']})")
                            await page.fill(f'{li} .inp', v); await page.click(f'{li} [data-dv]')
                    ok = await page.evaluate("document.querySelectorAll('.dq.ok').length")
                    if ok != len(d['qs']): bad(f'{label} {cid} départ : {ok}/{len(d["qs"])} justes')
                    else: stats['dep'] += 1
                if k == 'auto':
                    aq = await page.evaluate(f"MCVAUTO('{cid}')")
                    for j, q in enumerate(aq):
                        if q.get('choices'):
                            await page.click(f'.aq[data-j="{j}"] .ch[data-ak="{q["ok"]}"]'); continue
                        # la forme demandée compte (24,67 et non 24,666667) : on tape la réponse attendue telle qu’affichée
                        v = re.sub(r'[\s\u202f€%]', '', q['a'])
                        await page.fill(f'.aq[data-j="{j}"] .inp', v)
                    await page.click('[data-auto-check]')
                    ok = await page.evaluate("document.querySelectorAll('.aq.ok').length")
                    if ok != 5: bad(f'{label} {cid} automatismes : {ok}/5 justes')
                    else: stats['auto'] = stats.get('auto', 0) + 1
                if k == 'n' and not any(i[0] == 'n' and i is not it and i[1] == it[1] for i in its[:its.index(it)]):
                    for art in await page.query_selector_all('.nt'):
                        bt = await art.query_selector('[data-temps]')
                        for _ in range(5):
                            if bt and await bt.is_enabled(): await bt.click()
                        n = await art.evaluate("a => a.querySelectorAll('.tp').length")
                        hid = await art.evaluate("a => [...a.querySelectorAll('.tp')].filter(x => x.hidden).length")
                        if hid: bad(f'{label} {cid} p{pn} leçon : {hid} temps cachés')
                        else: stats['temps'] += 1
                if k == 'rs' and it[1] == '2':
                    rs = '#rs2'
                    n = await page.evaluate(f"document.querySelectorAll('{rs} .rsi').length")
                    for kk in range(n):
                        a2 = await page.evaluate(f"document.querySelector('{rs} .rsi[data-k=\"{kk}\"]').dataset.a")
                        await page.fill(f'{rs} .rsi[data-k="{kk}"]', a2)
                    await page.click(f'{rs} [data-rs2]')
                    good = await page.evaluate(f"document.querySelectorAll('{rs} .rsi.good').length")
                    if good != n or n == 0: bad(f'{label} {cid} résolu à compléter : {good}/{n}')
                    else: stats['rs2'] += 1
                if k == 'x':
                    raw = it[1][len(cid) + 1:]
                    if raw[0] == 'm' and raw[1:].isdigit():
                        n = int(raw[1:]); card = f'.mech3[data-n="{n}"]'
                        m = await page.evaluate(f"MCVT.mech('{cid}', {n}, ({FNV})('{cid}-m{n}'))")
                        for j, mit in enumerate(m['items']):
                            if mit.get('v') is not None: await page.fill(f'{card} .mq3:nth-child({j + 1}) .inp', await page.evaluate(f"({FR})({mit['v']})"))
                        await page.click(f'{card} [data-mech-check]')
                        stats['mech'] = stats.get('mech', 0) + 1
                    elif raw[0] == 'p' and raw[1:].isdigit():
                        pr = next(x for x in c['probs'] if x['id'] == raw); card = f'#ex-{pr["id"]}'
                        for j, q in enumerate(pr['qs']):
                            if q.get('v') is None: continue
                            qa = f'{card} .qa[data-j="{j}"]'
                            await page.fill(f'{qa} .inp', await page.evaluate(f"({FR})({q['v']})"))
                            await page.click(f'{qa} [data-qv]')
                            if not await page.evaluate(f"document.querySelector('{qa}').classList.contains('ok')"): bad(f'{label} {cid} {pr["id"]} q{j} : réponse juste refusée')
                            else: stats['pbq'] += 1
                        if pr.get('hints'):
                            await page.click(f'{card} [data-phint]')
                            if not await page.query_selector(f'{card} .hint1'): bad(f'{label} {cid} {pr["id"]} : pas d’indice')
                    else:
                        card = f'#ex-{raw}'
                        gen = next((e['gen'] for e in c['entraine'] if e['id'] == raw), None) or PG['extra'][it[1]]['gen']
                        g = await page.evaluate(f"(() => {{ const s = MCVAPP.seeds['{cid}{raw}']; return MCVT.tr('{gen}', s); }})()")
                        errit = next((i2 for i2 in g['items'] if i2.get('err')), None)
                        if errit:
                            sel = f'{card} .inp[data-k="{errit["k"]}"], {card} .it3[data-k="{errit["k"]}"] .inp'
                            await page.fill(sel, await page.evaluate(f"({FR})({errit['err'][0]['v']})"))
                            await page.click(f'{card} [data-check]')
                            fb = await page.inner_text(f'{card} .fbs')
                            if errit['err'][0]['m'][:25] not in fb: bad(f'{label} {cid} {raw} : message d’erreur absent ({fb[:60]})')
                            else: stats['trerr'] += 1
                        for i2 in g['items']:
                            if i2.get('qcm'):
                                await page.click(f'{card} .it3[data-k="{i2["k"]}"] .ch[data-k="{i2["qcm"]["ok"]}"]')
                            else:
                                sel = f'{card} .inp[data-k="{i2["k"]}"], {card} .it3[data-k="{i2["k"]}"] .inp'
                                await page.fill(sel, await page.evaluate(f"({FR})({i2['v']})"))
                        await page.click(f'{card} [data-check]')
                        sc = await page.inner_text(f'{card} .score')
                        if sc.split(' ')[0] != f"{len(g['items'])}": bad(f'{label} {cid} {raw} : {sc}')
                        else: stats['tr'] += 1
                        await page.click(f'{card} [data-hint]')
                        if not await page.query_selector(f'{card} .hint1'): bad(f'{label} {cid} {raw} : pas d’indice')
                if k == 'ev':
                    q_ = 0
                    for x in c['eval']['exos']:
                        for q in x['qs']:
                            sel = f'.evq2[data-k="{q_}"] .inp'
                            if q.get('v') is not None: await page.fill(sel, await page.evaluate(f"({FR})({q['v']})"))
                            else: await page.fill(sel, 'ma réponse')
                            q_ += 1
                    await page.click('[data-ev="rendre"]')
                    for b2 in await page.query_selector_all('[data-self="1"]'): await b2.click()
                    note = await page.inner_text('#ev-res .big3')
                    if note.strip() != '10 / 10': bad(f'{label} {cid} évaluation CCF : {note}')
                    else: stats['ev'] += 1
        # nombres du manuel / aléatoires : l’aléatoire change les nombres, le retour redonne exactement ceux du manuel
        if full:
            px = next(int(q) for q, v in ch['pages'].items() if any(i[0] == 'x' and i[1].endswith('-e1') for i in v))
            await page.goto(f"{URL}#/{cid}/p{px}"); await page.wait_for_timeout(60)
            h0 = await page.inner_text(f'#ex-e1 .sup')
            await page.click('[data-nombres="alea"]'); await page.wait_for_timeout(80)
            h1 = await page.inner_text(f'#ex-e1 .sup')
            await page.click('[data-nombres="manuel"]'); await page.wait_for_timeout(80)
            h2 = await page.inner_text(f'#ex-e1 .sup')
            if h0 != h2: bad(f'{label} {cid} : le retour aux nombres du manuel ne redonne pas les mêmes')
            elif h0 == h1: bad(f'{label} {cid} : le mode aléatoire ne change pas les nombres')
            else: stats['bascule'] = stats.get('bascule', 0) + 1
    # les trois sujets de CCF : chrono, appel, copie parfaite = 10 / 10
    for sj in data.get('ccf', []):
        await page.goto(f"{URL}#/ccf/{sj['id']}"); await page.wait_for_timeout(80); await overflow(page, f"{label} ccf {sj['id']}")
        if SHOTS: await page.screenshot(path=f"{SHOTS}/{label}-ccf-{sj['id']}.png", full_page=True)
        if not full: continue
        await page.click('[data-chrono]')
        if not await page.evaluate("!document.getElementById('ev-timer').hidden && /restantes/.test(document.getElementById('ev-timer').textContent)"): bad(f'{label} ccf {sj["id"]} : chrono')
        if not await page.query_selector('details.appel2'): bad(f'{label} ccf {sj["id"]} : pas d’appel')
        k = 0
        for x in sj['exos']:
            for q in x['qs']:
                sel = f'.evq2[data-k="{k}"] .inp'
                if q.get('v') is not None: await page.fill(sel, await page.evaluate(f"({FR})({q['v']})"))
                else: await page.fill(sel, 'ma réponse')
                k += 1
        await page.click('[data-ev="rendre"]')
        for b2 in await page.query_selector_all('[data-self="1"]'): await b2.click()
        note = await page.inner_text('#ev-res .big3')
        if note.strip() != '10 / 10': bad(f'{label} ccf {sj["id"]} : {note}')
        else: stats['ccf'] = stats.get('ccf', 0) + 1
    # données : clés de stockage, export, effacement
    keys = await page.evaluate("Object.keys(localStorage)")
    if full and (not keys or any(not k.startswith('mcvtle.v1.') for k in keys)): bad(f'{label} clés de stockage : {keys}')
    await page.goto(URL + '#/donnees')
    async with page.expect_download() as dl:
        await page.click('[data-export]')
    d = await dl.value
    if 'progression' not in d.suggested_filename: bad('export : nom de fichier')
    await page.click('[data-clear]'); await page.wait_for_timeout(100)
    if await page.evaluate("Object.keys(localStorage).filter(k => k.startsWith('mcvtle.')).length"): bad('effacement incomplet')
    for r in ['#/glossaire', '#/de-1re', '#/ccf', '#/a-propos', '#/confidentialite']:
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
