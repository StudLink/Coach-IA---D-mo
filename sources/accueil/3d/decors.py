import os; os.environ.setdefault('SOL','')
from modeles import *
import random, bmesh, json
def fondre(objs,vox,lis,m):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.join(); o=bpy.context.object; o.modifiers.clear()
    x=o.modifiers.new('r','REMESH'); x.mode='VOXEL'; x.voxel_size=vox; x.use_smooth_shade=True
    x=o.modifiers.new('l','SMOOTH'); x.factor=.6; x.iterations=lis; o.data.materials.clear(); o.data.materials.append(m); return o
def coton():
    m=mat('blanc',.95); b=m.node_tree.nodes['Principled BSDF']; b.inputs['Coat Weight'].default_value=0; b.inputs['Specular IOR Level'].default_value=.1; b.inputs['Base Color'].default_value=(.95,.97,1,1); return m
def nuage(seed,n=9,L=2.4):
    random.seed(seed); o=[]
    for i in range(n):
        t=(i+.5)/n; x=(t-.5)*L; r=(.34+.5*math.sin(math.pi*t))*random.uniform(.8,1.12); o.append(bille(r,(x,random.uniform(-.25,.25),r*.72+random.uniform(0,.12))))
    for i in range(3): o.append(bille(random.uniform(.45,.62),((i-1)*.5+random.uniform(-.1,.1),0,random.uniform(.75,1.02))))
    return fondre(o,.05,10,coton())
def banc(seed=4):
    random.seed(seed); o=[]
    for y,z0,n,r0 in ((2.6,.2,26,1.25),(.9,-.45,30,1.1),(-.9,-1.15,32,1.05)):
        for i in range(n): 
            r=r0*random.uniform(.6,1.15); o.append(bille(r,((i/(n-1)-.5)*24+random.uniform(-.3,.3),y+random.uniform(-.4,.4),z0+random.uniform(-.25,.35)-.0)))
    return fondre(o,.075,34,coton())
def campus():
    boite((9,7,.3),(0,0,-.15),'ciel',.14); boite((2.2,3.4,.06),(0,-1.9,.02),'pale',.02)
    boite((3.6,1.7,1.7),(0,.7,.85),'blanc',.07); boite((6.6,1.4,1.15),(0,.85,.575),'pale',.07); boite((6.75,1.55,.16),(0,.85,1.2),'bleu',.05)
    forme([(-2.05,0),(2.05,0),(0,.95)],1.95,(0,.68,1.7),'bleu',.07,(90,0,0),lisse=False); cyl(.3,.1,(0,-.33,2.08),'blanc',.03,(90,0,0)); boite((.03,.05,.2),(0,-.4,2.15),'nuit',.008); boite((.14,.05,.03),(.06,-.4,2.08),'nuit',.008)
    for x in (-1.25,-.62,.62,1.25): cyl(.12,1.42,(x,-.42,.8),'blanc',.04)
    for i in range(3): boite((3.2-.2*i,.9-.24*i,.12),(0,-.62+.06*i,.06+.12*i),'blanc',.035)
    boite((.66,.1,1.0),(0,-.16,.82),'corail',.04)
    for x in (-2.75,-2.1,2.1,2.75): boite((.4,.08,.56),(x,.14,.62),'ciel',.035)
    cyl(.045,1.5,(0,.7,3.2),'pale',.015); forme([(0,0),(.85,.0),(.68,.25),(.85,.5),(0,.5)],.05,(.04,.7,3.35),'corail',.02,(90,0,0),lisse=False)
    for x,y,k in ((-3.75,-.5,1),(3.8,-.35,1.12),(-3.1,-2.3,.72),(3.2,-2.4,.8),(3.95,1.9,.9)): cyl(.1*k,.7*k,(x,y,.35*k),'ambre',.03); bille(.55*k,(x,y,1.0*k),'vert'); bille(.4*k,(x+.22*k,y,1.42*k),'vert')
    for x,y,m,h in ((-.95,-2.6,'nuit',0),(-.2,-2.85,'bleu',.04),(1.5,-1.75,'corail',-.02)): 
        bille(.2,(x,y,1.02+h),m); rev([(0,0),(.26,0),(.31,.03),(.32,.1)]+[(.32*math.cos(R(a)),.4+h+.33*math.sin(R(a))) for a in range(0,91,6)],(x,y,0),m)
def lampes(chaud=1):
    S=bpy.context.scene; W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.45,.6,1,1); W.node_tree.nodes['Background'].inputs[1].default_value=.95
    for v,e,c,a in (((-.95,.55,-.42),3.4,(1,.60,.36),12),((.45,.6,-1.2),1.35,(1,.97,.95),18)):
        d=bpy.data.lights.new('s','SUN'); d.energy=e; d.angle=R(a); d.color=c; o=bpy.data.objects.new('s',d); S.collection.objects.link(o); o.rotation_euler=Vector(v).to_track_quat('-Z','Y').to_euler()
def cam(T,el,az,ech,d=20):
    S=bpy.context.scene; c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); S.collection.objects.link(o); S.camera=o; T=Vector(T); el,az=R(el),R(az)
    o.location=T+Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)))*d; o.rotation_euler=(T-o.location).to_track_quat('-Z','Y').to_euler(); c.sensor_width=36; c.lens=36*d/ech
def reglages(w,h,spp,alpha=True):
    S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.render.film_transparent=alpha; S.render.resolution_x=w; S.render.resolution_y=h; S.view_settings.view_transform='Khronos PBR Neutral'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA' if alpha else 'RGB'
def sortir(n): S=bpy.context.scene; S.render.filepath=os.path.abspath(f'png/{n}.png'); bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    k=float(os.environ.get('K',1)); spp=int(os.environ.get('SPP',48)); q=sys.argv[1:]
    for i,(sd,n,L) in enumerate(((3,9,2.6),(11,7,2.0),(23,11,3.4))):
        if q and f'nuage{i}' not in q: continue
        vide(); nuage(sd,n,L); lampes(); cam((0,0,.75),6,0,L+1.5); reglages(int(760*k),int(420*k),spp); sortir(f'nuage{i}')
    if not q or 'banc' in q: vide(); banc(); lampes(); cam((0,0,.55),7,0,19,40); reglages(int(2200*k),int(560*k),spp); sortir('banc')
    if not q or 'campus' in q:
        vide(); campus(); C['_f']='4563DB'; CARTE['campus']=('bleu','bleu'); S=studio('campus',0,int(1400*k),int(900*k),spp); S.camera=None; bpy.data.objects['cyc'].location.z=-.31; cam((0,-.3,1.15),21,-27,11.4,30); sortir('campus')
