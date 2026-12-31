"""Version « design bleu et orange » : la version de janvier d'avant « La ligne » (commit 899dceb),
avec seulement les corrections de fond (classement, textes, mentions). Aucun changement de style.
Usage : python3 construire.py sortie.html"""
import re,sys,os
R=os.path.dirname(os.path.abspath(__file__))+'/'
s=open(R+'base.html',encoding='utf8').read()
L=eval(open(os.environ.get('CORR',R+'corrections.py'),encoding='utf8').read())
# corrections de « La ligne » qui touchaient au style : non reprises
SAUTE=('const domPhoto','<span class=\\"sw-ic','if (me() && !c.msgs.length','Karolina Grabowska (Kaboompics), Nicolas')
n=0
for a,b in L:
    if any(a.startswith(x.replace('\\"','"')) for x in SAUTE): continue
    if s.count(a)<1: print('absent',a[:80]); continue
    s=s.replace(a,b); n+=1
# lien direct des affiches : #f=btsa-gpn ouvre la fiche
LIEN='''<script id="sl-lien">addEventListener("load",()=>{const m=/^#f=([\\w-]+)$/.exec(location.hash);if(!m)return;setTimeout(()=>{try{if(FBY[m[1]]){push({name:"formation",id:m[1]});history.replaceState(null,"",location.pathname+location.search)}}catch(e){}},60)})</script>'''
k=s.rindex('</body>'); s=s[:k]+LIEN+'\n'+s[k:]
print(n,'corrections'); open(sys.argv[1] if len(sys.argv)>1 else R+'index.html','w',encoding='utf8').write(s)
