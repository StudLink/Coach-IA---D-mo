import sys; sys.path.insert(0,'/tmp/sl')
from base import *
V=["aveugle","essais","chemin","reforme","parents","profs","methode","criteres","etsi","analyse","road","schools","account","help","apropos","calendrier","verif","share","avis","swipe","compare"]
async def one(b,s,w,h,dk,ko):
    pg=await newpage(b,w,h,state=s)
    if dk: await pg.evaluate("setLook('dark')")
    async def chk(n):
        await pg.wait_for_timeout(160)
        r=await pg.evaluate("""()=>{const o=document.documentElement.scrollWidth-innerWidth,W=innerWidth,bad=[];document.querySelectorAll('#main *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&r.right>W+2&&!e.closest('.hscroll,.gd-next,.stack,.v31-row,svg,.chips,[class*=stk],[class*=scroll]')){let p=e.parentElement,c=0;while(p&&p.id!=='main'){const s=getComputedStyle(p);if(/auto|scroll|hidden|clip/.test(s.overflowX)){c=1;break}p=p.parentElement}if(!c)bad.push(e.className&&e.className.baseVal===undefined?e.className:e.tagName)}});const small=[...document.querySelectorAll('#main .gd-q,#main .av-b .btn,#main [data-su],#main [data-av],#main .gd-pick')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height<43}).length;return {o,bad:bad.slice(0,3),small,len:document.querySelector('#main').innerText.length,un:/undefined|NaN|\\[object/.test(document.querySelector('#main').innerText)}}""")
        if r['o']>0 or r['bad'] or r['small'] or r['len']<40 or r['un']: ko.append((s,w,'sombre' if dk else 'clair',n,r))
    for t in ['home','coach','forms','ecoles','inbox']:
        await pg.evaluate("t=>{UI.stack=[];go(t)}",t); await chk(t)
    for v in V:
        await pg.evaluate("v=>{UI.stack=[];if(v==='swipe')startSwipe();const o={name:v};if(v==='compare')o.sel=D.results.recos.slice(0,2).map(r=>r.id);push(o)}",v); await chk(v)
    for f in ['but-tc','lic-droit','ifsi','bach-commerce','pass']:
        await pg.evaluate("f=>{UI.stack=[];push({name:'formation',id:f})}",f); await chk('fiche '+f)
    await pg.evaluate("()=>{UI.stack=[];push({name:'aveugle'})}"); await pg.click('.av [data-av=go]'); await chk('aveugle 1')
    for k in range(12):
        await pg.click('.av-b [data-av="%s"]'%('o' if k%2 else 'n')); await pg.wait_for_timeout(60)
    await chk('aveugle bilan')
    await pg.evaluate("()=>{UI.stack=[];push({name:'chemin'})}"); await chk('chemin 2')
    await pg.evaluate("()=>{UI.stack=[];go('forms')}"); await chk('forms 2')
    await pg.evaluate("()=>{UI.stack=[];push({name:'formation',id:D.results.recos[0].id})}"); await chk('fiche 2'); await pg.evaluate("()=>{UI.stack=[];push({name:'analyse',id:0})}"); await chk('analyse 2')
    await pg.evaluate("SLG.carte('but-tc')"); await chk('carte')
    if pg.errs: ko.append((s,w,dk,'JS',pg.errs[:3]))
    await pg.context.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); ko=[]; n=0
        for s in (['term','sec'] if len(sys.argv)<2 else sys.argv[1:]):
            for w,h in [(390,844),(820,1100),(1360,860)]:
                for dk in (0,1): await one(b,s,w,h,dk,ko); n+=1
        print('passages',n,'écrans par passage',5+len(V)+5+8,'problèmes',len(ko)); [print(x) for x in ko[:20]]; await b.close()
asyncio.run(main())
