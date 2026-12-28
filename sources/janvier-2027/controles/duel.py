import sys,base64; sys.path.insert(0,'/tmp/sl')
from base import *
def enc(o): return base64.urlsafe_b64encode(json.dumps(o,separators=(',',':')).encode()).decode().rstrip('=')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await newpage(b,state='sec'); await pg.evaluate("()=>{UI.stack=[];push({name:'aveugle'})}"); await pg.click('.av [data-av=go]')
        for k in range(12): await pg.click('.av-b [data-av="%s"]'%('o' if k%3==0 else 'n')); await pg.wait_for_timeout(60)
        await pg.evaluate("()=>{window.__c='';navigator.share=async o=>{window.__c=o.url}}"); await pg.click('[data-av=defi]'); await pg.wait_for_timeout(200); u=await pg.evaluate("window.__c"); print(len(u),u[-40:])
        frag=u.split('#')[1]
        async def guest(fr,tag,w=390,h=844):
            c=await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce'); g=await c.new_page(); g.errs=[]; g.on('pageerror',lambda e:g.errs.append(str(e)[:200]))
            await g.route('**/*',lambda r: r.continue_() if r.request.url.startswith(('file:','data:')) else r.abort())
            await g.goto('file://'+SRC+'#'+fr); await g.wait_for_timeout(1200)
            for t in ["text=/D.accord/","text=Continuer sans accepter"]:
                l=g.locator(t)
                if await l.count(): await l.first.click(); break
            await g.wait_for_timeout(300); await g.screenshot(path=f'/tmp/sl/du_{tag}1.png'); return g
        g=await guest(frag,'a'); await g.click('[data-av=dgo]'); await g.wait_for_timeout(200); await g.screenshot(path='/tmp/sl/du_a2.png')
        for k in range(12): await g.click('[data-av="%s"]'%('dy' if k%2 else 'dn')); await g.wait_for_timeout(50)
        await g.wait_for_timeout(300); H=await g.evaluate("document.querySelector('#main').scrollHeight"); await g.set_viewport_size({'width':390,'height':min(1700,H+80)}); await g.wait_for_timeout(300); await g.screenshot(path='/tmp/sl/du_a3.png'); print(await g.evaluate("document.querySelector('.av h1').innerText"),g.errs)
        await g.set_viewport_size({'width':390,'height':844}); await g.click('[data-av=mien]'); await g.wait_for_timeout(500); await g.screenshot(path='/tmp/sl/du_a4.png'); print('hash',await g.evaluate("location.hash"),await g.evaluate("document.body.className"),g.errs)
        g=await guest('t='+enc({'v':1,'x':'2026-01-01','s':[[0,1],[1,1],[2,-1]]}),'b'); print(await g.evaluate("document.querySelector('#main').innerText.slice(0,60)"),g.errs)
        g=await guest('t='+enc({'v':1,'x':'<img src=x>','s':[["<b>",1],[999,1],[1,5]]}),'c'); print('lien abîmé →',await g.evaluate("UI.stack.length"),g.errs)
        await b.close()
asyncio.run(main())
