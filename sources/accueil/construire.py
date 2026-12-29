"""Ajoute le nouvel accueil public à la version « bleu et orange ».
base : /home/claude/retour/index.html (branche refonte-janvier-2027). Usage : python3 construire.py sortie.html"""
import json,base64,io,os,sys
from PIL import Image
R=os.path.dirname(os.path.abspath(__file__))+'/'; V=os.environ.get('V3D',R+'3d/')
BASE=os.environ.get('BASE',R+'base.html')
def webp(im,q): b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def carre(n,t,q,marge=.02):
    im=Image.open(V+f'png/{n}.png').convert('RGBA'); x=im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox(); im=im.crop(x); c=round(max(im.size)*(1+2*marge)); f=Image.new('RGBA',(c,c),(255,255,255,0)); f.paste(im,((c-im.width)//2,(c-im.height)//2)); return webp(f.resize((t,t),Image.LANCZOS),q)
if os.path.isdir(V+'png'):
    D='sante info arts sci biz sport transport inge shs env media droit social archi audio langues hotel finance defense'.split()
    A={'ic':{d:carre(d,168,84) for d in D},'gd':{d:carre(d,400,82) for d in 'sante info sci arts sport shs inge'.split()},'vol':carre('transport',420,82),'ca':{}}
    for d in D:
        for v in (0,1): A['ca'][f'{d}-{v}']=webp(Image.open(V+f'png/c-{d}-{v}.png').convert('RGB').resize((500,393),Image.LANCZOS),76)
    import glob
    A['ob']={os.path.basename(f)[2:-4]:webp(Image.open(f).convert('RGB').resize((500,393),Image.LANCZOS),76) for f in sorted(glob.glob(V+'png/x-*.png'))}
    def trans(n,w,q,rogne=True):
        im=Image.open(V+f'png/{n}.png').convert('RGBA'); im=im.crop(im.getchannel('A').getbbox()) if rogne else im; return webp(im.resize((w,round(im.height*w/im.width)),Image.LANCZOS),q)
    A['nu0']=trans('nuage0',520,76); A['nu1']=trans('nuage1',420,76); A['nu2']=trans('nuage2',560,76); A['banc']=trans('banc',2000,74); A['lg']=trans('logo-affiche',860,84,False); A['campus']=webp(Image.open(V+'png/campus.png').convert('RGB'),78)
else: A=json.load(open(R+'images.json'))   # images déjà calculées
json.dump(A,open(R+'images.json','w'),separators=(',',':'))
s=open(BASE,encoding='utf8').read(); rd=lambda f:open(R+f,encoding='utf8').read()
k=s.index('<script id="sl-v45late">'); t=open(V+'trois.min.js',encoding='utf8').read().replace('</script','<\\/script')
j=json.dumps(A,separators=(',',':'))
s=s[:k]+'<style id="sl-ac-css">\n'+rd('accueil.css')+'</style>\n<script type="application/json" id="sl-d-A3D">'+j+'</script>\n<script id="sl-ac3d">'+t+'</script>\n<script id="sl-ac">\n'+rd('accueil.js')+'</script>\n'+s[k:]
# l'écran de chargement prend le bleu du nouveau ciel
s=s.replace('html[data-boot="guest"] #v45boot{background:linear-gradient(180deg,#415BD6 0%,#3852CC 45%,#2B3EA8 100%);color:#fff}','html[data-boot="guest"] #v45boot{background:linear-gradient(178deg,#2E47BE 0%,#4563DB 34%,#6E90F2 66%,#B9CCFB 100%);color:#fff}')
out=sys.argv[1] if len(sys.argv)>1 else R+'index.html'; open(out,'w',encoding='utf8').write(s)
print('images',round(len(j)/1e6,2),'Mo, 3D',round(len(t)/1e6,2),'Mo, page',round(len(s.encode())/1e6,2),'Mo')
