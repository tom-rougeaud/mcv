#!/usr/bin/env python3
"""Imprime notice/notice.html en PDF A4 (notice-installation-maths-et-mcv-2de.pdf). Auteur : Tom Rougeaud · code écrit avec Claude (Anthropic)."""
import asyncio, pathlib
from playwright.async_api import async_playwright
H = pathlib.Path(__file__).parent
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto((H / 'notice.html').as_uri()); await pg.wait_for_timeout(500)
        await pg.pdf(path=str(H / 'notice-installation-maths-et-mcv-2de.pdf'), prefer_css_page_size=True, print_background=True)
        await b.close()
asyncio.run(main())
