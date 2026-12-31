import sys; sys.path.insert(0,'/tmp/sl')
from base import *
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        r=await asyncio.gather(make(b,'term','Terminale',[0]),make(b,'prem','Première',[1,2,0,3]),make(b,'sec','Seconde',[2,1,3]),make(b,'apres','Après le bac',[3,0,1]))
        for l in r[0]: print(l)
        await b.close()
asyncio.run(main())
