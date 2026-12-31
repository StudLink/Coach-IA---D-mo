"""Troisième série : les objets de la navigation et des pages de l'application."""
import os,sys
from modeles import *
import modeles
from modeles2 import parent
def coche(s,l,m='blanc',ep=.09): tube([(l[0]-.3*s,l[1],l[2]+.0*s),(l[0]-.08*s,l[1],l[2]-.22*s)],ep*s,m); tube([(l[0]-.08*s,l[1],l[2]-.22*s),(l[0]+.34*s,l[1],l[2]+.26*s)],ep*s,m)
def maison():
    boite((1.7,1.4,1.2),(0,.05,.6),'pale',.1)
    forme([(-1.16,0),(1.16,0),(.16,.98),(-.16,.98)],1.66,(0,.05,1.12),'corail',.1,(90,0,0),lisse=False)
    boite((.46,.12,.78),(-.32,-.66,.4),'bleu',.07); boite((.46,.1,.46),(.42,-.66,.72),'ambre',.06); bille(.045,(-.18,-.76,.42),'ambre'); boite((.26,.26,.6),(.62,.3,1.86),'fonce',.06)
def discussion():
    P=rrect(1.95,1.36,.5); forme(P,.6,(0,0,1.28),'bleu',.18,(90,0,0),lisse=False); forme([(-.26,0),(.3,0),(-.3,-.52)],.44,(-.42,0,.72),'bleu',.1,(90,0,0),lisse=False)
    for i,m in enumerate(('blanc','ambre','blanc')): bille(.155,(-.5+.5*i,-.3,1.3),m)
def toque():
    e=[boite((1.95,1.95,.15),(0,0,0),'bleu',.05,(0,0,45))]; parent(e,(0,0,1.36),(9,0,-4))
    rev([(0,0),(.66,0),(.7,.06),(.74,.62),(.7,.7),(0,.7)],(0,.02,.6),'fonce'); bille(.1,(0,-.02,1.48),'ambre')
    tube([(0,-.02,1.48),(.7,-.42,1.42),(1.02,-.62,1.12),(1.04,-.64,.7)],.045,'ambre'); cyl(.13,.42,(1.04,-.64,.46),'corail',.04,None,.08)
def ecole():
    boite((2.3,1.1,.2),(0,.1,.1),'fonce',.05); boite((2.06,.8,1.0),(0,.25,.7),'pale',.06)
    for i in range(4): cyl(.12,.96,(-.75+.5*i,-.28,.68),'blanc',.03)
    boite((2.2,1.06,.16),(0,.1,1.24),'bleu',.05); forme([(-1.1,0),(1.1,0),(0,.62)],1.0,(0,.1,1.32),'corail',.06,(90,0,0),lisse=False); cyl(.16,.08,(0,-.44,1.54),'ambre',.03,(90,0,0)); boite((.42,.1,.66),(0,-.16,.54),'nuit',.05)
    cyl(.03,.6,(0,.1,2.14),'nuit',.01); boite((.44,.05,.26),(.24,.1,2.3),'ambre',.02)
def enveloppe():
    e=[boite((2.0,.3,1.36),(0,0,0),'blanc',.13)]
    e+=[forme([(-.86,.58),(.86,.58),(.1,-.1),(-.1,-.1)],.12,(0,-.15,.02),'bleu',.04,(90,0,0),lisse=False),cyl(.24,.14,(0,-.3,-.06),'corail',.05,(90,0,0))]
    parent(e,(0,0,1.06),(-6,6,0))
def calendrier():
    e=[boite((1.7,.4,1.7),(0,0,0),'blanc',.16),boite((1.72,.42,.52),(0,0,.61),'corail',.14)]
    for x in (-.45,.45): e.append(tube([(x,-.12,.74),(x,-.16,1.02),(x,.1,1.02)],.06,'nuit'))
    for j in range(3):
        for i in range(4):
            if i+4*j>10: continue
            e.append(boite((.25,.1,.22),(-.54+.36*i,-.2,.12-.32*j),'bleu' if (i,j)!=(2,1) else 'ambre',.05))
    parent([o for o in bpy.data.objects if o.type=='MESH'],(0,0,1.0),(-6,0,0))
def loupe():
    parent([tore(.7,.13,(0,0,0),'bleu',(90,0,0)),cyl(.66,.08,(0,0,0),mat('ciel',glass=True),.02,(90,0,0)),cyl(.12,.3,(.62,0,-.62),'pale',.03,(0,-45,0)),cyl(.17,.86,(1.0,0,-1.0),'corail',.08,(0,-45,0))],(-.3,0,1.42),(0,0,8))
def liste():
    e=[boite((1.6,.2,2.0),(0,0,0),'bleu',.12),boite((1.36,.1,1.66),(0,-.12,-.08),'blanc',.05),boite((.66,.24,.26),(0,-.1,.96),'ambre',.08)]
    for i,m in enumerate(('corail','bleu','ambre')): e+=[cyl(.13,.1,(-.42,-.2,.44-.46*i),m,.03,(90,0,0)),boite((.72,.06,.13),(.16,-.19,.44-.46*i),'pale',.03)]
    parent(e,(0,0,1.06),(-8,0,0))
def etoile():
    P=[]
    for i in range(10): r=1.1 if i%2==0 else .56; a=R(90+36*i); P.append((r*math.cos(a),r*math.sin(a)))
    o=forme(P,.5,(0,0,1.1),'ambre',.13,(90,0,0),lisse=False); o.modifiers.clear(); m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.03; m.use_smooth_shade=True; m=o.modifiers.new('l','SMOOTH'); m.factor=.7; m.iterations=40
def drapeau():
    cyl(.72,.2,(0,0,.1),'bleu',.07); cyl(.07,2.2,(-.3,0,1.2),'blanc',.03); bille(.12,(-.3,0,2.34),'ambre')
    n=16; e=[]
    P=[(x,.1*math.sin(x*4.2)) for x in [1.24*i/n for i in range(n+1)]]
    v=[];f=[]
    for x,y in P:
        for z in (0,.84): v.append((x,y,z))
    for i in range(n): f.append((2*i,2*i+2,2*i+3,2*i+1))
    me=bpy.data.meshes.new('d'); me.from_pydata(v,[],f); o=bpy.data.objects.new('d',me); bpy.context.collection.objects.link(o); o.location=(-.26,0,1.38); fin(o,'corail'); x=o.modifiers.new('s','SOLIDIFY'); x.thickness=.09; x.offset=0; x=o.modifiers.new('b','BEVEL'); x.width=.03; x.segments=3
def bouclier():
    H=[(0,1.1),(.4,.96),(.86,.86),(.88,.2),(.66,-.5),(0,-1.02)]; P=H+[(-x,y) for x,y in H[1:-1][::-1]]
    forme(P,.42,(0,.04,1.08),'bleu',.13,(90,0,0),lisse=False); forme([(x*.78,y*.78) for x,y in P],.2,(0,-.16,1.09),'ciel',.06,(90,0,0),lisse=False); coche(1.12,(0,-.32,1.1),'blanc',.1)
def bandeau():
    e=[]
    P=arc(-.52,0,.5,90,270,14)+[(-.1,-.34),(.1,-.34)]+arc(.52,0,.5,-90,90,14)+[(0,.44)]
    e.append(forme(P,.34,(0,0,0),'nuit',.12,(90,0,0),lisse=False))
    for s in (-1,1): e.append(tube([(s*.96,.02,.04),(s*1.2,.5,.1),(s*.9,1.1,.12),(0,1.36,.12)],.07,'corail'))
    for s in (-1,1): e.append(tube([(s*.72,-.2,.02),(s*.5,-.22,-.12),(s*.28,-.2,.02)],.045,'ambre'))
    parent([o for o in bpy.data.objects if o.type=='MESH'],(0,-.4,1.0),(10,0,0))
def boussole():
    e=[cyl(1.02,.32,(0,0,0),'bleu',.1,(90,0,0)),cyl(.84,.1,(0,-.15,0),'blanc',.03,(90,0,0)),bille(.12,(0,-.26,0),'nuit'),tore(.14,.05,(0,0,1.16),'ambre',(90,0,0))]
    a=forme([(-.16,0),(0,.68),(.16,0)],.1,(0,-.24,0),'corail',.03,(90,0,0),lisse=False); b=forme([(-.16,0),(0,-.68),(.16,0)],.1,(0,-.24,0),'fonce',.03,(90,0,0),lisse=False)
    parent([a,b],(0,0,0),(0,38,0)).parent=None
    for q in ((0,.7),(0,-.7),(.7,0),(-.7,0)): e.append(boite((.09,.05,.09),(q[0],-.21,q[1]),'ciel',.02))
    parent(e+[o for o in bpy.data.objects if o.type=='EMPTY'],(0,0,1.06),(-8,0,8))
def cadenas():
    boite((1.5,.7,1.16),(0,0,.6),'bleu',.2); tube([(-.46,0,1.0),(-.46,0,1.6),(0,0,2.04),(.46,0,1.6),(.46,0,1.0)],.13,'pale'); cyl(.17,.1,(0,-.36,.7),'ambre',.03,(90,0,0)); boite((.13,.1,.34),(0,-.36,.5),'ambre',.03)
def tableau():
    boite((2.2,.14,1.4),(0,0,1.36),'ambre',.06); boite((2.0,.1,1.2),(0,-.06,1.36),'nuit',.03)
    tube([(-.66,-.13,1.26),(-.3,-.13,1.62),(.04,-.13,1.3),(.36,-.13,1.66)],.04,'blanc'); bille(.09,(.36,-.14,1.66),'corail'); boite((.7,.03,.06),(-.4,-.12,1.0),'ciel',.01)
    for s in (-1,1): tube([(s*.5,.05,1.9),(s*.86,.1,.05)],.06,'bleu')
    tube([(0,.1,1.9),(0,.8,.05)],.06,'bleu'); boite((1.1,.16,.08),(0,-.1,.62),'ambre',.02)
def curseurs():
    e=[boite((2.1,.34,1.7),(0,0,0),'blanc',.2)]
    for j,(k,m) in enumerate(((.42,'corail'),(-.3,'bleu'),(.1,'ambre'))):
        z=.5-.5*j; e+=[boite((1.56,.08,.13),(0,-.18,z),'pale',.04),boite((.78+k,.09,.14),(-.78+(.78+k)/2,-.19,z),m,.04),cyl(.19,.2,(k,-.24,z),m,.05,(90,0,0))]
    parent(e,(0,0,1.0),(-8,0,0))
def podium():
    for x,h,m in ((-.72,.86,'ciel'),(0,1.32,'bleu'),(.72,.58,'fonce')): boite((.68,.8,h),(x,0,h/2),m,.07)
    P=[]
    for i in range(10): r=.42 if i%2==0 else .2; a=R(90+36*i); P.append((r*math.cos(a),r*math.sin(a)))
    forme(P,.2,(0,0,1.82),'ambre',.05,(90,0,0),lisse=False); bille(.2,(-.72,0,1.08),'corail'); bille(.16,(.72,0,.76),'blanc')
def famille():
    for x,y,m,s in ((-.62,.1,'fonce',1.0),(.62,.12,'bleu',.94),(0,-.42,'corail',.66)):
        o1=bille(.34*s,(x,y,1.66*s),m); o2=rev([(0,0),(.46,0),(.53,.02),(.55,.09)]+[(.55,.12+.5*k/6) for k in range(1,7)]+[(.55*math.cos(R(a)),.62+.56*math.sin(R(a))) for a in range(4,91,4)],(x,y,0),m); o2.scale=(s,s,s)
def avionpapier():
    def f(v,F,m):
        me=bpy.data.meshes.new('p'); me.from_pydata(v,[],F); o=bpy.data.objects.new('p',me); bpy.context.collection.objects.link(o); fin(o,m,lisse=False); x=o.modifiers.new('s','SOLIDIFY'); x.thickness=.05; x=o.modifiers.new('b','BEVEL'); x.width=.015; x.segments=3; return o
    N=(1.3,0,0); e=[f([N,(-1.1,-.92,.22),(-.86,-.12,0)],[(0,1,2)],'blanc'),f([N,(-1.1,.92,.22),(-.86,.12,0)],[(0,2,1)],'pale'),f([N,(-.86,-.12,0),(-.78,0,-.5)],[(0,1,2)],'corail'),f([N,(-.86,.12,0),(-.78,0,-.5)],[(0,2,1)],'ambre')]
    parent(e,(0,0,1.15),(-34,-26,-18))
def carnet():
    e=[boite((1.6,.34,2.0),(0,0,0),'corail',.12),boite((1.44,.26,1.86),(.06,0,0),'blanc',.06)]
    e+=[boite((1.6,.08,2.0),(0,-.16,0),'corail',.05),boite((.22,.1,2.0),(-.7,-.17,0),'fonce',.04),boite((.84,.06,.5),(.16,-.2,.42),'blanc',.04),boite((.5,.05,.07),(.16,-.24,.5),'ciel',.01),boite((.5,.05,.07),(.16,-.24,.34),'ciel',.01),tube([(.5,.0,-.9),(.5,-.02,-1.16)],.05,'ambre')]
    parent([o for o in bpy.data.objects if o.type=='MESH'],(0,0,1.12),(-8,0,0))
NOMS='maison discussion toque ecole enveloppe calendrier loupe liste etoile drapeau bouclier bandeau boussole cadenas tableau curseurs podium famille avionpapier carnet'.split()
if __name__=='__main__':
    q=sys.argv[1:] or NOMS; px=int(os.environ.get('PX',400)); spp=int(os.environ.get('SPP',64)); dos=os.environ.get('DOS','png')
    for n in q:
        vide(); globals()[n](); S=scene(px,spp); S.render.filepath=os.path.abspath(f'{dos}/n-{n}.png'); bpy.ops.render.render(write_still=True)
