import sys,re; sys.path.insert(0,'/tmp/sl')
from base import *
JS="""()=>{const o=[],P=F.filter(f=>!f.partner&&!f.ai);const add=(k,x)=>{let t='';try{t=SLG.rep(x)}catch(e){t='ERREUR '+e.message+' '+String(e.stack).split('\\n')[1]}o.push([k,JSON.stringify(x),t])};
P.forEach(f=>{Object.keys(SLG.Q.Q1).forEach(q=>add('1:'+q,{q,f:f.id}));add('pp',{q:'pp',f:f.id})});
P.forEach((f,i)=>{[1,7,41].forEach(d=>{const g=P[(i+d)%P.length];Object.keys(SLG.Q.Q2).forEach(q=>add('2:'+q,{q,a:f.id,b:g.id}))})});
Object.keys(SLG.Q.Q3).forEach(q=>add('3:'+q,{q}));Object.values(SLG.Q.P4).forEach(g=>Object.keys(g).forEach(p=>add('4:'+p,{p})));return o}"""
BAD=[(r'undefined|NaN|\bnull\b(?!")|\[object',"valeur vide"),(r'^ERREUR',"erreur"),(r'  +',"double espace"),(r'\.\.(?!\.)',"double point"),(r'(?<!\d) [,.](?!\d)',"espace avant virgule"),(r'chances? d.admission',"chances"),(r'taux d.acc',"taux"),(r'\bde le\b|\bde les\b|\bà le\b|\bà les\b',"contraction"),(r'- *\n|- *$',"puce vide"),(r': *\n(?!- |\n|[A-ZÀ-Ý])',"titre vide"),(r'pas encore de réponse fiable',"sans réponse"),(r'\(\)|« »',"vide")]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        tot=0; allr={}
        for s in ['term','prem','sec','apres']:
            pg=await newpage(b,state=s); R=await pg.evaluate(JS); tot+=len(R); allr[s]=R
            iss={}
            for k,x,t in R:
                body=t.split('\u2063v46')[0]
                for rx,n in BAD:
                    for m in re.finditer(rx,body):
                        if n=='chances' and re.search(r"(pas|jamais|ni|aucune) (une |de )?chances? d.admission",body): continue
                        iss.setdefault((n,k),[]).append((x,body[max(0,m.start()-50):m.end()+40].replace('\n','⏎')))
                if len(body)<60: iss.setdefault(('court',k),[]).append((x,body))
                if len(body)>1500: iss.setdefault(('long',k),[]).append((x,str(len(body))))
                m='\u2063v46' in t
                if not m and '3114' not in t: iss.setdefault(('sans marque',k),[]).append((x,body[:80]))
            print('==',s,len(R),pg.errs[:3])
            for (n,k),l in sorted(iss.items(),key=lambda z:-len(z[1])): print(f'  {n:16} {k:10} {len(l):5}  {l[0][0][:60]} → {l[0][1][:150]}')
        json.dump(allr,open('/tmp/sl/bank.json','w'),ensure_ascii=False); print('total',tot); await b.close()
asyncio.run(main())
