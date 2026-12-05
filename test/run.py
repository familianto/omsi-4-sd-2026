import asyncio, sys
from playwright.async_api import async_playwright
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL='file://'+ROOT+'/index.html'
OUT=os.path.join(ROOT,'test','shots'); os.makedirs(OUT,exist_ok=True)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--no-sandbox'])
        errs=[]
        for name,vp in [('desk',{'width':1280,'height':900}),('mob',{'width':390,'height':844})]:
            pg=await b.new_page(viewport=vp)
            pg.on('pageerror',lambda e: errs.append(str(e)))
            pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'fonts' not in m.text else None)
            await pg.goto(URL+'#beranda'); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f'{OUT}/{name}-home.png',full_page=False)
            # practice
            await pg.goto(URL+'#latihan'); await pg.wait_for_timeout(300)
            for k in range(12):
                await pg.click('.opt[data-opt="1"]'); await pg.click('[data-act=pcheck]')
                if k==0: await pg.screenshot(path=f'{OUT}/{name}-practice.png',full_page=True)
                await pg.click('[data-act=pnext]')
            await pg.click('[data-pmode=bank]'); await pg.wait_for_timeout(200)
            await pg.click('.qd >> nth=0 >> summary')
            await pg.screenshot(path=f'{OUT}/{name}-bank.png',full_page=False)
            await pg.click('[data-psubj=mtk]'); await pg.click('[data-level="3"]')
            # challenge
            await pg.goto(URL+'#tantangan'); await pg.wait_for_timeout(200)
            await pg.click('[data-act=cstart]')
            for k in range(10):
                await pg.click('.opt[data-opt="0"]')
                if k==1: await pg.screenshot(path=f'{OUT}/{name}-chal.png',full_page=True)
                await pg.click('[data-act=cnext]')
            await pg.screenshot(path=f'{OUT}/{name}-chalend.png',full_page=False)
            # sim
            await pg.goto(URL+'#simulasi'); await pg.wait_for_timeout(200)
            await pg.click('[data-level="2"]')
            await pg.click('[data-act=sstart]')
            await pg.screenshot(path=f'{OUT}/{name}-sim.png',full_page=True)
            for k in range(30):
                await pg.click(f'.opt[data-opt="{k%4}"]'); await pg.click('[data-act=snext]')
            await pg.click('[data-act=sflag]')
            await pg.click('[data-act=sfinish]'); await pg.click('.dlg [data-b="1"]')
            await pg.wait_for_timeout(200)
            await pg.screenshot(path=f'{OUT}/{name}-result.png',full_page=False)
            await pg.click('[data-rf=no]')
            # lang switch
            await pg.click('[data-lang=en]'); await pg.wait_for_timeout(200)
            await pg.goto(URL+'#contoh'); await pg.wait_for_timeout(200)
            await pg.click('.qd >> nth=6 >> summary')
            await pg.screenshot(path=f'{OUT}/{name}-contoh-en.png',full_page=False)
            await pg.click('[data-act=contoh-practice]'); await pg.wait_for_timeout(200)
            sw=await pg.evaluate('document.documentElement.scrollWidth')
            print(name,'scrollWidth',sw)
            await pg.click('[data-lang=id]')
            # second sim: check no overlap with first
            await pg.goto(URL+'#simulasi'); await pg.wait_for_timeout(200)
            keys=await pg.evaluate("JSON.parse(localStorage.getItem('omsi4_seen'))")
            print(name,'seen keys',len(keys), 'max count', max(keys.values()))
            await pg.close()
        print('ERRORS',errs[:10])
        await b.close()
asyncio.run(main())
