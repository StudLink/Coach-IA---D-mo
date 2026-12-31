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
k=s.index('<style id="sl-ac-css">')
s=s[:k]+'<style id="sl-st-css">\n'+rd('tout.css')+'</style>\n<script type="application/json" id="sl-d-OBJ">'+rd('objets.json')+'</script>\n<script id="sl-st">\nwindow.STK='+json.dumps(list(json.loads(rd("photos.json"))))+';\n'+rd('tout.js')+'</script>\n'+s[k:]
k=s.index('<script id="sl-v45late">'); s=s[:k]+'<script id="sl-st2">window.STrendu&&STrendu();'+FIN+'</script>\n<script type="application/json" id="sl-d-PHOTOS">'+rd('photos.json')+'</script>\n<script id="sl-st3">window.STphotos&&STphotos();</script>\n'+TROIS+'\n<script id="sl-ac3d2">window.__sl3d&&__sl3d();</script>\n'+s[k:]
out=sys.argv[1] if len(sys.argv)>1 else R+'index.html'; open(out,'w',encoding='utf8').write(s); print('page',round(len(s.encode())/1e6,2),'Mo')
