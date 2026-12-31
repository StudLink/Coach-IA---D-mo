"""Ajoute la nouvelle interface de toute la plateforme. base : l'application avec le nouvel accueil (accueil/construire.py).
Usage : python3 construire.py sortie.html"""
import json,os,re,subprocess,sys
R=os.path.dirname(os.path.abspath(__file__))+'/'; rd=lambda f:open(R+f,encoding='utf8').read()
AC=os.environ.get('ACCUEIL',R+'../accueil/'); tmp=R+'base.html'
if not os.environ.get('VITE') or not os.path.exists(tmp): subprocess.run([sys.executable,AC+'construire.py',tmp],check=True)
s=open(tmp,encoding='utf8').read()
# l'accueil public suit la version de travail
for tag,f in (('<style id="sl-ac-css">','accueil.css'),('<script id="sl-ac">','accueil.js')):
    i=s.index(tag)+len(tag); j=s.index('</style>' if 'css' in f else '</script>',i); s=s[:i]+'\n'+open(AC+f,encoding='utf8').read()+s[j:]
# les photos : les nouvelles remplacent les anciennes
# les anciennes photos sortent ; les nouvelles se chargent après le premier affichage, comme le moteur 3D
i=s.index('<script type="application/json" id="sl-d-PHOTOS">'); j=s.index('</script>',i)+9; s=s[:i]+s[j:]
i=s.index('<script id="sl-ac3d">'); j=s.index('</script>',i)+9; TROIS=s[i:j]; s=s[:i]+s[j:]
FIN='try { v45BootOff(); } catch (e) { }'; assert s.count(FIN)==1; s=s.replace(FIN,'/* l\'écran d\'attente reste jusqu\'au nouvel accueil */')
for a,b in json.load(open(R+'textes.json',encoding='utf8')):
    if a not in s: print('texte absent :',a[:70]); continue
    s=s.replace(a,b)
# les textes de 10 à 13 pixels de l'application passent un cran au-dessus
import re
k=s.index('<style id="sl-ac-css">'); TA={'10.5':'12','11':'12.5','11.5':'13','12':'13.5','12.5':'14','13':'14','13.5':'14.5'}
def grand(m): return re.sub(r'(font-size:|font:(?:italic )?(?:\d{3}|bold|normal) )(1[0-3](?:\.5)?)px',lambda q:q[1]+TA.get(q[2],q[2])+'px',m[0])
s=re.sub(r'<style[^>]*>.*?</style>',grand,s[:k],flags=re.S)+s[k:]
# les essais : le style de la plateforme, et la vraie photo de la formation
i=s.index('id="sl-d-ESSAI">')+len('id="sl-d-ESSAI">'); j=s.index('</script>',i); d=json.loads(s[i:j])
d=d.replace('<script>','<style>'+rd('essai.css')+'</style>\n<script>addEventListener("message",e=>{if(e.data&&e.data.sl==="photo"){window.__ph=e.data.u;const z=document.querySelector(".sc");if(z&&!z.querySelector(".ph")){const i=new Image();i.className="ph";i.alt="";i.src=window.__ph;z.prepend(i)}}});new MutationObserver(()=>{const z=document.querySelector(".sc");if(window.__ph&&z&&!z.querySelector(".ph")){const i=new Image();i.className="ph";i.style.animation="none";i.alt="";i.src=window.__ph;z.prepend(i)}}).observe(document,{childList:true,subtree:true})</script>\n<script>',1)
s=s[:i]+json.dumps(d,ensure_ascii=False).replace('</','<\\/')+s[j:]
a='f.srcdoc = page(E[f.dataset.id][0]);'; assert s.count(a)==1; s=s.replace(a,a+' f.onload = () => window.STessaiPhoto && STessaiPhoto(f.dataset.id, f);')
k=s.index('<style id="sl-ac-css">')
s=s[:k]+'<style id="sl-st-css">\n'+rd('tout.css')+'</style>\n<script type="application/json" id="sl-d-OBJ">'+rd('objets.json')+'</script>\n<script id="sl-st">\nwindow.STK='+json.dumps(list(json.loads(rd("photos.json"))))+';\n'+rd('tout.js')+'</script>\n'+s[k:]
k=s.index('<script type="application/json" id="sl-d-A3D">') if '<script type="application/json" id="sl-d-A3D">' in s else s.index('<script id="sl-ac">'); s=s[:k]+'<style id="sl-fi-css">\n'+rd('fini.css')+'</style>\n'+s[k:]
CO=rd('coach.js'); EN={}
for l in rd('envies.txt').strip().split('\n'): x,y,z=l.split('|'); EN.setdefault(x,{})[y]=z
CO=CO.replace('/*ENVIES*/{}',json.dumps(EN,ensure_ascii=False))
k=s.index('<script id="sl-v45late">'); s=s[:k]+'<script id="sl-st2">window.STrendu&&STrendu();'+FIN+'</script>\n<script id="sl-fi">\n'+rd('fini.js')+'</script>\n<script id="sl-co">\n'+CO+'</script>\n<script type="application/json" id="sl-d-LIRE">'+rd('lire.json').replace('</','<\\/')+'</script>\n<script id="sl-li">\n'+rd('traits.js')+rd('lire.js')+rd('demande.js').replace('/*METIERS*/[]',rd('metiers.json')).replace('/*ALERTE*/[]',json.dumps([l.split('|',1) for l in rd('alerte.txt').strip().split('\n')],ensure_ascii=False))+'</script>\n<script type="application/json" id="sl-d-PHOTOS">'+rd('photos.json')+'</script>\n<script id="sl-st3">window.STphotos&&STphotos();</script>\n'+TROIS+'\n<script id="sl-ac3d2">window.__sl3d&&__sl3d();</script>\n'+s[k:]
out=sys.argv[1] if len(sys.argv)>1 else R+'index.html'; open(out,'w',encoding='utf8').write(s); print('page',round(len(s.encode())/1e6,2),'Mo')
