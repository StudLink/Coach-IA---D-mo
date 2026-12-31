import sys; sys.path.insert(0,'/tmp/sl')
from base import *
JS="""()=>{const c=D.coach,base=c.answers.map(a=>a&&({...a})),plan0=c.plan.slice(),P0=PROFILE,out=[],st={n:0,vide:0,t1:0,t3:0,evite:0,duree:0,bac:0,dbl:0,ordre:0};
const ix=id=>c.plan.findIndex(q=>q.id===id),iD=ix('domaines'),iQ=c.plan.findIndex(q=>/^dq:/.test(q.id)),iDu=ix('duree'),iE=ix('eviter'),iS=ix('scol'),iM=ix('mobilite');
const setA=(i,k)=>{c.answers[c.answers.findIndex(a=>a&&(a.step===i))]=v35MkAns(c.plan[i],i,k,'')};
const qD=c.plan[iD];
Object.keys(DQ).forEach(d=>{const kd=qD.o.findIndex(o=>o.dom===d);if(kd<0)return;DQ[d].o.forEach((o,ko)=>{[0,1,2].forEach(du=>{[6,0,2].forEach(ev=>{
 c.plan=plan0.slice();c.answers=base.map(a=>a&&({...a}));c.plan[iQ]={id:'dq:'+d,t:DQ[d].t,o:DQ[d].o};setA(iD,[kd]);setA(iQ,[ko]);setA(iDu,[du]);setA(iE,[ev]);EVC.key='';EVC.ev=null;
 let r=null;try{r=localResults(evidence())}catch(e){out.push([d,o.l,'ERR '+e.message]);return}
 st.n++;const ids=(r.recos||[]).map(x=>x.id),want=(o.f||[]).filter(i=>FBY[i]);if(!ids.length){st.vide++;out.push([d,o.l,du,ev,'vide']);return}
 if(new Set(ids).size!==ids.length)st.dbl++;
 const E=evidence(),ok=id=>{const R=v34Rel(FBY[id],E);return ['first','listed','route','topic'].includes(R.how)};
 if(ok(ids[0]))st.t1++;else if(ev===6)out.push([d,o.l,['2 ans','3 ans','5 ans'][du],'1re piste hors envie : '+ids[0]]);
 if(ids.slice(0,3).some(ok))st.t3++;
 if(ids.some(id=>{const cf=critFor(FBY[id],E);return cf.out.length})){st.evite++;out.push([d,o.l,du,ev,'ne respecte pas « éviter »',ids.filter(id=>critFor(FBY[id],E).out.length).join()])}
 const sc=r.recos.map(x=>x.score);if(sc.some((s,k)=>k&&s>sc[k-1]+0))st.ordre++;
})})})});
c.plan=plan0;c.answers=base;EVC.key='';EVC.ev=null;return {st,out:out.slice(0,60),no:out.length}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for s in ['term','prem']:
            pg=await newpage(b,state=s); r=await pg.evaluate(JS); print(s,r['st'],'cas notés',r['no']); [print('  ',x) for x in r['out'][:28 if s=='term' else 6]]; print(pg.errs)
        await b.close()
asyncio.run(main())
