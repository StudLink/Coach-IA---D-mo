"""Prépare les photos de la plateforme (Unsplash, licence libre) et les objets 3D de l'application. Écrit photos.json et objets.json."""
import json,base64,io,os,glob,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from PIL import Image,ImageOps
C='/home/claude/photos/choix/'; S='/tmp/claude-tool-results/393b3d5d-6568-5733-be3f-f5907f6ba235/'; V='/home/claude/v3d/png/'
def webp(im,q,**k): b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6,**k); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def cadre(im,w,h,cx=.5,cy=.5): return ImageOps.fit(im.convert('RGB'),(w,h),Image.LANCZOS,centering=(cx,cy))
P={}
def borne(im,q,mx):
    while True:
        d=webp(im,q)
        if len(d)<=mx or q<34: return d
        q-=6
G=dict(biz=(.3,.5),info=(.5,.5),inge=(.5,.5),sci=(.4,.5),sante=(.5,.5),social=(.5,.5),droit=(.6,.3),arts=(.5,.5),media=(.6,.5),langues=(.7,.5),sport=(.4,.5),shs=(.4,.5),env=(.5,.5),archi=(.4,.5),hotel=(.5,.5),finance=(.4,.5),audio=(.5,.5),transport=(.5,.5),defense=(.4,.5))
for k,c in G.items(): P['d-'+k]=borne(cadre(Image.open(C+k+'.png'),1000,645,*c),66,74000)
P['x-etudiants']=webp(cadre(Image.open(C+'etudiants.png'),1000,645),66); P['s-atlas']=webp(cadre(Image.open(C+'amphi.png'),840,600),68); 
W,H=520,409
for k,(f,c) in dict(inge2=('inge2',(.5,.5)),sante2=('sante2',(.9,.6)),env2=('env2',(.5,.4)),archi2=('archi2',(.5,.8)),audio2=('audio2',(.5,.5)),transport2=('transport2',(.6,.5)),inge3=('inge3',(.6,.5)),env3=('env3',(.5,.5)),arts2=('arts2',(.7,.5)),auto=('auto',(.4,.5)),social2=('social2',(.4,.6)),biz2=('biz2',(.3,.4)),hotel2=('hotel',(.5,.5))).items(): P['x-'+k]=borne(cadre(Image.open(C+f+'.png'),W,H,*c),62,34000)
for k,(f,c) in dict(biz3=('64rczf',(.5,.5)),sante3=('ih4afq',(.5,.3)),info2=('ginfv3',(.5,.4)),inge4=('15vn3p',(.5,.5)),audio3=('epvfc6',(.5,.35)),sci3=('ng8e37',(.5,.8)),hotel3=('d28196',(.5,.6)),langues2=('tdqt6v',(.5,.4)),finance2=('p0tr9z',(.5,.5)),archi3=('srf7y6',(.5,.5)),env4=('2sxaj4',(.5,.5)),media2=('rzemah',(.5,.8)),diplome=('tkux3b',(.5,.75)),social3=('vveact',(.5,.4)),info4=('61jjmv',(.5,.4)),sci2=('hc4bgj',(.6,.5)),tourisme=('eiqy6l',(.5,.5))).items():
    P['x-'+k]=borne(cadre(Image.open(glob.glob(S+f'*-{f}-*')[0]),W,H,*c),62,34000)
for k,f in dict(campus='x1ilzu',amphi='r3phln',etudiants='3ohr8e').items(): P['w-'+k]=borne(Image.open(glob.glob(S+f'*-{f}-*')[0]).convert('RGB').resize((1600,760),Image.LANCZOS),62,190000)
P['b-sante']=borne(Image.open(glob.glob(S+'*-rrwda1-*')[0]).convert('RGB'),64,90000); P['b-inge']=borne(Image.open(C+'inge2.png').convert('RGB'),64,95000)
for k,f in dict(hotel='hotel2',sci='sci',sport='sport',audio='audio').items(): P['d-'+k]=borne(Image.open(C+f+'.png').convert('RGB'),66,96000)   # ces quatre-là servent aussi en grand
del P['x-inge2']; P['x-inge2']=P.pop('b-inge')
json.dump(P,open('photos.json','w'),separators=(',',':'))
def carre(f,t,q,marge=.02):
    im=Image.open(f).convert('RGBA'); x=im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox(); im=im.crop(x); c=round(max(im.size)*(1+2*marge)); g=Image.new('RGBA',(c,c),(255,255,255,0)); g.paste(im,((c-im.width)//2,(c-im.height)//2)); return webp(g.resize((t,t),Image.LANCZOS),q)
O={os.path.basename(f)[2:-4]:carre(f,300,80) for f in sorted(glob.glob(V+'n-*.png'))}
json.dump(O,open('objets.json','w'),separators=(',',':'))
print('photos',len(P),round(len(json.dumps(P))/1e6,2),'objets',len(O),round(len(json.dumps(O))/1e6,2)); print(sorted((round(len(v)/1e3),k) for k,v in P.items())[-12:])
