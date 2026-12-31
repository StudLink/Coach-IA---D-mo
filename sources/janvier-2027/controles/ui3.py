import sys; sys.path.insert(0,'/tmp/sl')
from base import *
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        n=0; ko=[]
        for s in ['term','prem','sec','apres']:
            for w,h in [(390,844),(820,1100),(1360,860)]:
                pg=await newpage(b,w,h,state=s); await pg.evaluate("()=>{UI.stack=[];go('coach')}"); await pg.wait_for_timeout(300)
                for tab in ['f','c','r','p']:
                    await pg.evaluate("t=>{UI.gd=UI.gd||{};UI.gd.tab=t;UI.gd.open=true;rerender()}",tab)
                    N=await pg.evaluate("document.querySelectorAll('.gd .gd-q[data-gd=ask]').length")
                    for k in range(N):
                        await pg.evaluate("t=>{UI.gd.tab=t;UI.gd.open=true;rerender()}",tab)
                        lab=await pg.evaluate("k=>{const x=document.querySelectorAll('.gd .gd-q[data-gd=ask]')[k];x.click();return x.textContent}",k); await pg.wait_for_timeout(190)
                        r=await pg.evaluate("()=>{const m=[...document.querySelectorAll('#main .msg.in')].pop();const q=[...document.querySelectorAll('#main .msg.out')].pop();return {t:m.innerText,q:q.innerText,o:document.documentElement.scrollWidth-innerWidth,top:q.getBoundingClientRect().top,ov:[...m.querySelectorAll('*')].some(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflow!=='visible'&&!e.closest('.gd-next')),ta:!!document.querySelector('#freeBox')}}"); n+=1
                        if len(r['t'])<60 or r['o']>0 or r['ov'] or r['ta'] or 'n\'arrive pas' in r['t'] or not(0<=r['top']<h*.6): ko.append((s,w,tab,lab,r['o'],r['ov'],r['ta'],round(r['top']),r['t'][:80]))
                if pg.errs: ko.append((s,w,pg.errs[:2]))
                await pg.context.close()
        print('questions posées',n,'problèmes',len(ko)); [print(x) for x in ko[:12]]; await b.close()
asyncio.run(main())
