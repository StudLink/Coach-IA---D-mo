"""Deuxième série : des objets plus précis, choisis selon le nom de la formation."""
import os,sys
from modeles import *
import modeles
def parent(objs,l=(0,0,0),r=(0,0,0),s=1):
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for o in objs: o.parent=e
    e.location=l; e.rotation_euler=[R(a) for a in r]; e.scale=(s,s,s); return e
def lunettes():
    A=[tore(.52,.1,(x,0,0),'bleu',(90,0,0)) for x in (-.66,.66)]+[tube([(-.16,0,.12),(0,0,.24),(.16,0,.12)],.075,'bleu')]
    for x in (-.66,.66): A.append(cyl(.5,.05,(x,0,0),mat('pale',glass=True),.01,(90,0,0)))
    for s in (-1,1): A.append(tube([(s*1.16,.02,.14),(s*1.2,.7,.16),(s*1.2,1.5,.1),(s*1.18,1.86,-.24)],.07,'corail'))
    parent(A,(0,-.5,.74),(6,0,16))
def gelules():
    def g(l,r,m): 
        A=[cyl(.3,.6,(-.3,0,0),m,0,(0,90,0)),bille(.3,(-.6,0,0),m),cyl(.302,.6,(.3,0,0),'blanc',0,(0,90,0)),bille(.302,(.6,0,0),'blanc'),cyl(.318,.07,(.0,0,0),'pale',.015,(0,90,0))]; parent(A,l,r)
    g((-.25,.1,1.2),(0,-34,10),'corail'); g((.4,-.4,.34),(0,0,-24),'bleu'); cyl(.36,.2,(-.85,-.5,.11),'ambre',.07); boite((.5,.05,.03),(-.85,-.5,.215),'peche',.01)
def microscope():
    boite((1.5,1.1,.22),(0,0,.11),'nuit',.08); tube([(-.45,.2,.2),(-.72,.2,.8),(-.6,.2,1.4),(-.18,.2,1.72)],.17,'bleu'); boite((.95,.8,.1),(.12,0,.74),'fonce',.04); boite((.4,.22,.04),(.15,-.1,.81),'ciel',.01)
    parent([cyl(.2,1.0,(0,0,.1),'blanc',.04),cyl(.13,.34,(0,0,-.5),'ambre',.03),cyl(.16,.3,(0,0,.7),'corail',.05)],(.12,.1,1.66),(0,14,0)); cyl(.17,.62,(-.62,.2,.7),'corail',.05,(90,0,0))
def calculette():
    parent([boite((1.4,.3,1.9),(0,0,0),'bleu',.13),boite((1.1,.08,.42),(0,-.14,.58),'nuit',.05),texte('128',.3,.03,(.18,-.2,.58),'ciel',(90,0,0),UN)]+[boite((.27,.14,.24),(-.4+.4*i,-.17,.14-.36*j),['blanc','blanc','corail' if j else 'ambre'][i],.055) for i in range(3) for j in range(3)],(0,0,1.02),(-12,0,0))
def boutique():
    boite((2.0,1.1,1.2),(0,.1,.6),'pale',.05); boite((2.1,1.2,.14),(0,.1,1.72),'fonce',.04); boite((1.9,1.0,.5),(0,.1,1.44),'bleu',.04)
    for i in range(6): forme([(0,0),(-.62,-.42),(-.72,-.36),(-.72,-.28),(0,.1)],.36,(-.9+.36*i,-.46,1.38),['corail','blanc'][i%2],.02,(90,0,90),lisse=False).scale=(1,1,1)
    boite((.5,.08,.82),(-.55,-.46,.42),'corail',.03); boite((.9,.06,.56),(.36,-.46,.6),'ciel',.03); bille(.04,(-.38,-.52,.42),'ambre')
def ampoule():
    bille(.72,(0,0,1.42),'ambre'); rev([(0,.62),(.3,.62),(.36,.7),(.6,1.1),(.3,1.3),(0,1.3)],(0,0,0),'ambre'); 
    for i in range(3): cyl(.33-.02*i,.12,(0,0,.56-.14*i),'pale' if i%2==0 else 'nuit',.045)
    bille(.16,(0,0,.16),'nuit')
    for a in range(-60,61,40): parent([cyl(.05,.26,(0,0,1.08),'corail',.03)],(0,0,1.42),(0,a,0))
def cle():
    parent([boite((.36,.24,1.5),(0,0,0),'bleu',.1),forme([(.18*math.cos(R(a))*2.6,.18*math.sin(R(a))*2.6) for a in range(130,411,14)]+[(.2,.12),(0,-.06),(-.2,.12)],.26,(0,0,.92),'bleu',.06,(90,0,0),lisse=False),tore(.27,.13,(0,0,-.92),'bleu',(90,0,0))],(-.12,0,1.05),(0,32,0)); cyl(.34,.26,(.72,-.3,.34),'corail',.05,(90,0,0),v=6); cyl(.17,.3,(.72,-.3,.34),'nuit',.02,(90,0,0))
def robot():
    boite((1.35,1.0,1.0),(0,0,1.42),'bleu',.22); boite((1.0,.1,.56),(0,-.5,1.44),'nuit',.1)
    for x in (-.24,.24): bille(.11,(x,-.56,1.46),'ciel',(1,.5,1.25))
    boite((1.0,.8,.62),(0,0,.5),'pale',.14); boite((.34,.08,.22),(0,-.42,.54),'corail',.04); cyl(.05,.36,(0,0,2.06),'nuit',.02); bille(.13,(0,0,2.3),'corail')
    for s in (-1,1): cyl(.17,.16,(s*.74,0,1.42),'ambre',.05,(0,90,0)); tube([(s*.56,0,.66),(s*.84,-.1,.5),(s*.82,-.3,.24)],.1,'bleu'); boite((.34,.5,.2),(s*.26,-.04,.1),'nuit',.07)
def camion():
    boite((1.7,.95,1.05),(.32,0,.86),'bleu',.09); boite((.72,.92,.8),(-.98,0,.68),'corail',.14); boite((.1,.7,.32),(-1.31,0,.86),'ciel',.04); boite((.34,.96,.3),(-1.0,0,.87),'ciel',.04); boite((2.5,.8,.14),(-.08,0,.3),'nuit',.04)
    for x in (-.92,.18,.82):
        for s in (-1,1): cyl(.25,.2,(x,s*.42,.25),'nuit',.05,(90,0,0)); cyl(.12,.22,(x,s*.43,.25),'pale',.03,(90,0,0))
    boite((.8,.03,.3),(.35,-.485,.92),'ambre',.01)
def valise():
    boite((1.5,.66,1.72),(0,0,1.04),'corail',.2); 
    for x in (-.42,0,.42): boite((.09,.7,1.5),(x,0,1.04),'peche',.03)
    tube([(-.32,0,1.86),(-.32,0,2.3),(.32,0,2.3),(.32,0,1.86)],.055,'nuit')
    for x in (-.52,.52): cyl(.11,.16,(x,-.12,.11),'nuit',.04,(0,90,0))
    cyl(.2,.03,(.36,-.35,1.46),'ambre',.01,(90,0,0)); boite((.4,.03,.26),(-.34,-.35,.66),'bleu',.03,(0,-12,0))
def globe():
    bille(.84,(0,0,1.18),'bleu'); random_pts=[(-.35,-.62,1.5,.34),(-.05,-.78,1.35,.22),(.42,-.55,1.62,.26),(.5,-.62,.98,.3),(-.42,-.7,.86,.24),(.0,-.72,.72,.18),(-.6,-.3,1.7,.22)]
    for x,y,z,r in random_pts:
        v=Vector((x,y,z-1.18)).normalized()*.80; bille(r,(v.x,v.y,v.z+1.18),'vert',(1,1,.92))
    parent([tore(1.0,.05,(0,0,0),'ambre',(90,0,0))],(0,0,1.18),(0,0,20)); cyl(.5,.14,(0,0,.07),'nuit',.05); cyl(.07,.3,(0,0,.2),'ambre',.02)
def balance():
    cyl(.62,.16,(0,0,.08),'nuit',.05); cyl(.08,1.9,(0,0,1.05),'ambre',.03); bille(.16,(0,0,2.06),'corail'); parent([cyl(.06,2.1,(0,0,0),'ambre',.03,(0,90,0))],(0,0,1.88),(0,8,0))
    for s,z in ((-1,1.99),(1,1.75)):
        x=s*.98; [tube([(x,0,z),(x+dx,dy,z-.78)],.018,'nuit') for dx,dy in ((-.38,0),(.38,0),(0,-.38))]; rev([(0,z-1.0),(.3,z-.96),(.5,z-.8),(.54,z-.76),(.46,z-.78),(0,z-.86)],(x,0,0),'bleu')
def manette():
    P=rrect(1.5,.9,.42); parent([forme(P,.4,(0,0,0),'bleu',.17,(90,0,0),lisse=False),bille(.42,(-.72,0,-.32),'bleu',(.86,.8,1.25),(0,24,0)),bille(.42,(.72,0,-.32),'bleu',(.86,.8,1.25),(0,-24,0)),boite((.46,.16,.15),(-.5,-.24,.12),'blanc',.04),boite((.15,.16,.46),(-.5,-.24,.12),'blanc',.04)]+[bille(.09,(.5+x,-.25,.12+z),m) for x,z,m in ((.17,0,'corail'),(-.17,0,'ciel'),(0,.17,'ambre'),(0,-.17,'vert'))]+[cyl(.16,.2,(x,-.24,-.2),'nuit',.05,(90,0,0)) for x in (-.2,.2)],(0,0,1.16),(-24,0,0),1.12)
def casque():
    tube([(-.86,0,.9),(-.84,0,1.5),(-.45,0,1.98),(0,0,2.1),(.45,0,1.98),(.84,0,1.5),(.86,0,.9)],.12,'nuit')
    for s in (-1,1): cyl(.46,.26,(s*.84,0,.76),'bleu',.1,(0,90,0)); cyl(.42,.22,(s*.66,0,.76),'corail',.1,(0,90,0))
def mannequin():
    rev([(0,.88),(.4,.88),(.5,.98),(.46,1.3),(.38,1.5),(.5,1.82),(.52,1.98),(.34,2.12),(.13,2.18),(.12,2.36),(0,2.38)],(0,0,0),'corail'); cyl(.06,.9,(0,0,.45),'ambre',.02); cyl(.46,.1,(0,0,.05),'nuit',.04); bille(.1,(0,0,2.42),'ambre'); tube([(-.46,-.2,1.95),(-.1,-.55,1.5),(.3,-.46,1.2),(.42,-.36,1.0)],.035,'ambre'); boite((.5,.5,.4),(1.0,-.3,.2),'bleu',.07)
def cubes():
    for l,r,t,m,c in (((-.52,0,.45),12,'A','bleu','blanc'),((.5,-.1,.45),-10,'B','ambre','nuit'),((-.02,-.05,1.36),18,'C','corail','blanc')): parent([boite((.88,.88,.88),(0,0,0),m,.12),texte(t,.56,.06,(0,-.45,0),c,(90,0,0),UN),texte(t,.56,.06,(.45,0,0),c,(90,0,90),UN),texte(t,.56,.06,(-.45,0,0),c,(90,0,-90),UN)],l,(0,0,r))
def telephone():
    parent([boite((1.12,.16,2.1),(0,0,0),'nuit',.075),boite((1.0,.03,1.94),(0,-.08,0),'ciel',.012),boite((.8,.05,.8),(0,-.1,.3),'blanc',.02),boite((.8,.05,.16),(0,-.1,-.36),'pale',.02),boite((.5,.05,.16),(-.15,-.1,-.6),'pale',.02)],(0,0,1.12),(-8,0,0)); o=parent([forme([(x,y) for x,y in coeur(.42)][2:-2],.26,(0,0,0),'corail',.012,(90,0,0),lisse=False)],(.62,-.42,1.86),(0,12,0))
def arbre():
    cyl(.17,.9,(0,0,.45),'ambre',.05); [bille(r,l,'vert') for r,l in ((.66,(0,0,1.36)),(.5,(-.5,-.05,1.12)),(.52,(.5,.05,1.18)),(.5,(.1,-.1,1.88)))]; [bille(.11,l,'corail') for l in ((-.42,-.5,1.22),(.3,-.6,1.56),(.62,-.42,1.12),(-.1,-.56,2.0))]; rev([(0,0),(1.0,0),(.92,.07),(.4,.13),(0,.14)],(0,0,0),'vert')
def os_patte():
    parent([cyl(.17,1.1,(0,0,0),'blanc',.02,(0,90,0))]+[bille(.27,(sx*.6,0,sz*.2),'blanc') for sx in (-1,1) for sz in (-1,1)],(.1,.1,1.52),(0,-28,0)); parent([bille(.44,(0,0,0),'corail',(1.12,1,.5))]+[bille(.2,(.5*math.cos(R(a)),.5*math.sin(R(a))+.1,0),'corail',(1,1,.7)) for a in (25,70,110,155)],(0,-.3,.3),(24,0,0),1.1)
def grue():
    cyl(.6,.14,(0,0,.07),'nuit',.04); boite((.24,.24,2.1),(-.3,0,1.15),'ambre',.04); boite((2.2,.2,.2),(.32,0,2.1),'ambre',.04); boite((.42,.4,.3),(-.62,0,1.92),'corail',.06); tube([(1.05,0,2.0),(1.05,0,1.3)],.02,'nuit'); boite((.62,.5,.42),(1.05,0,1.08),'bleu',.06); boite((.36,.34,.36),(-.3,-.12,1.78),'ciel',.06)
def mesure():
    forme([(-.95,-.8),(1.05,-.8),(-.95,1.05)],.16,(0,.1,.98),'bleu',.04,(90,0,0),[[(-.6,-.46),(.24,-.46),(-.6,.32)]],False); crayon((.75,-.5,.05),(8,-22,0)); [boite((.03,.03,.12),(-.7+.2*i,.0,.27),'blanc',.005) for i in range(8)]
OBJ2={k:v for k,v in globals().items() if k in 'lunettes gelules microscope calculette boutique ampoule cle robot camion valise globe balance manette casque mannequin cubes telephone arbre os_patte grue mesure'.split()}
F2=dict(lunettes='ambre',gelules='cielclair',microscope='peche',calculette='peche',boutique='ciel',ampoule='bleu',cle='peche',robot='ambre',camion='peche',valise='cielclair',globe='rose',balance='cielclair',manette='rose',casque='ambre',mannequin='cielclair',cubes='ciel',telephone='rose',arbre='peche',os_patte='bleu',grue='bleu',mesure='rose')
if __name__=='__main__':
    q=sys.argv[1:] or list(OBJ2); L=int(os.environ.get('L',560)); H=int(os.environ.get('H',440)); spp=int(os.environ.get('SPP',72)); dos=os.environ.get('DOS','png')
    for i,n in enumerate(q):
        vide(); OBJ2[n](); modeles.CARTE[n]=(F2[n],F2[n]); S=studio(n,0,L,H,spp); S.camera.data.lens*=1.08; S.render.filepath=os.path.abspath(f'{dos}/x-{n}.png'); bpy.ops.render.render(write_still=True)
