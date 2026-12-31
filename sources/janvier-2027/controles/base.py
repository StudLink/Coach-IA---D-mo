import asyncio, json, os, sys
from playwright.async_api import async_playwright
import os as _o; SRC=_o.environ.get('SLSRC','/home/claude/coach-ia---d-mo/index.html')
ST='/tmp/sl/states'; os.makedirs(ST,exist_ok=True)
async def newpage(b,w=390,h=844,state=None,dark=False):
    c=await b.new_context(viewport={'width':w,'height':h},reduced_motion='reduce')
    if state:
        d=json.load(open(f'{ST}/{state}.json'))
        await c.add_init_script("(()=>{const d=%s;if(!sessionStorage.__in){for(const k in d)localStorage.setItem(k,d[k]);sessionStorage.__in=1}})()"%json.dumps(d))
    pg=await c.new_page(); pg.errs=[]; pg.on('pageerror',lambda e:pg.errs.append(str(e)[:300]))
    await pg.route('**/*',lambda r: r.continue_() if r.request.url.startswith(('file:','data:','blob:')) else r.abort())
    await pg.goto('file://'+SRC,wait_until='load'); await pg.wait_for_timeout(900)
    return pg
async def make(b,name,classe,picks,voie=None):
    pg=await newpage(b)
    await pg.click("text=/D.accord/"); await pg.evaluate("go('coach')"); await pg.wait_for_timeout(500)
    await pg.click(f"button:visible:has-text('{classe}')"); await pg.fill('input:visible >> nth=0','Léa')
    if voie:
        l=pg.locator(f"button:visible:has-text('{voie}')")
        if await l.count(): await l.first.click()
    await pg.click("text=/C.est parti/"); await pg.wait_for_timeout(2000)
    for t in ["Commencer avec mon coach","Commencer"]:
        l=pg.locator(f'button:visible:has-text("{t}")')
        if await l.count(): await l.first.click(); await pg.wait_for_timeout(1500); break
    log=[]
    for k in range(60):
        st=await pg.evaluate("({s:D.coach.step,a:D.coach.awaiting,d:D.coach.done})")
        if st['d']: break
        if not st['a']: await pg.wait_for_timeout(500); continue
        r=await pg.evaluate("(p)=>{const q=D.coach.plan[D.coach.step];const n=(q.o||[]).length;let i=p[D.coach.step%p.length];if(i>=n)i=0;D.coach.sel=[i];const l=[q.id,q.q,(q.o||[]).map(o=>o.l),i];submitAnswer('');return l}",picks); log.append(r); await pg.wait_for_timeout(900)
    await pg.wait_for_timeout(3500)
    d=await pg.evaluate("(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}return o})()")
    json.dump(d,open(f'{ST}/{name}.json','w')); print(name,'done',st, await pg.evaluate("D.results&&D.results.recos.map(r=>r.id+':'+r.score).join(', ')"),pg.errs)
    await pg.context.close(); return log
