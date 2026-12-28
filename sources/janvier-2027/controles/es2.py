import sys; sys.path.insert(0,'/tmp/sl')
from base import *
SOL="""()=>{const q=s=>[...document.querySelectorAll(s)].filter(e=>!e.disabled);let e;
if(q('[data-b]').length){[0,1,2].forEach(k=>{const x=document.querySelector(`[data-b="${k}"][data-v="2"]`);if(x)x.click()});return 'bilan'}
if((e=q('[data-next]')[0])){e.click();return 'suite'}
if(q('[data-talk]').length){q('[data-talk]')[Math.floor(Math.random()*3)].click();return 'parle'}
if(q('[data-pick]').length){const b=q('[data-pick]');b[Math.floor(Math.random()*b.length)].click();return 'choix'}
if(q('[data-sort]').length){const ks=new Set(q('[data-sort]').map(x=>x.dataset.sort));ks.forEach(k=>document.querySelector(`[data-sort="${k}"][data-v="1"]`).click());const c=document.querySelector('[data-check]');if(c)c.click();return 'tri'}
if(q('[data-ord]').length){const b=q('[data-ord]').sort((a,b)=>a.dataset.ord-b.dataset.ord);const n=b.length;for(let k=0;k<n;k++){const x=document.querySelector(`[data-ord="${k}"]`);if(x&&!x.classList.contains('sel'))x.click()}return 'ordre'}
if((e=document.querySelector('#rep'))){e.value='1';document.querySelector('[data-num]').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));return 'nombre'}return '?'}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h in [(390,844),(1360,860)]:
            pg=await newpage(b,w,h,state='term')
            for id in ['but-tc','lic-droit','ifsi']:
                await pg.evaluate("i=>{UI.stack=[];push({name:'essais'});push({name:'essai',id:i})}",id); await pg.wait_for_timeout(500)
                fr=[f for f in pg.frames if f!=pg.main_frame][-1]; L=[]
                for k in range(60):
                    r=await fr.evaluate(SOL); L.append(r); await pg.wait_for_timeout(40)
                    if r in('bilan','?'): break
                await pg.wait_for_timeout(200)
                if id=='but-tc': await pg.screenshot(path=f'/tmp/sl/es_{w}.png')
                x=await fr.evaluate("document.documentElement.scrollWidth-innerWidth"); d=await pg.evaluate("JSON.stringify(D.ess)")
                await fr.click('[data-hall]'); await pg.wait_for_timeout(300); print(w,id,L[-1],len(L),'débord',x,d,'→',await pg.evaluate("UI.stack.map(v=>v.name).join('>')"))
            await pg.evaluate("()=>{UI.stack=[];push({name:'essai',id:'ifsi'})}"); await pg.wait_for_timeout(400); fr=[f for f in pg.frames if f!=pg.main_frame][-1]; await fr.click('[data-back]'); await pg.wait_for_timeout(200); print('retour',await pg.evaluate("UI.stack.length"),[e for e in pg.errs if 'sessionStorage' not in e])
            for n,js in [('coach',"()=>{UI.stack=[];go('coach')}"),('chemin',"()=>{UI.stack=[];push({name:'chemin'})}")]:
                await pg.evaluate("setLook('dark')"); await pg.evaluate(js); await pg.wait_for_timeout(400); await pg.screenshot(path=f'/tmp/sl/dk_{n}{w}.png')
            await pg.evaluate("()=>{UI.stack=[];push({name:'aveugle'})}"); await pg.click('.av [data-av=go]'); await pg.wait_for_timeout(300); await pg.screenshot(path=f'/tmp/sl/dk_av{w}.png')
        await b.close()
asyncio.run(main())
