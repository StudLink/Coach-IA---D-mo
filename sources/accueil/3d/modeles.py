"""Objets 3D de StudLink, un par domaine. Usage : python modeles.py rendu|glb nom..."""
import bpy, math, sys, os
from mathutils import Vector
C=dict(bleu='4563DB',fonce='26349A',nuit='121A3E',ciel='6FB4FF',pale='E9F0FF',blanc='FFFFFF',corail='FC6F5F',ambre='FCB649',peche='FFD9A8',vert='3FBF8F')
def lin(h):
    r=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return [((c+.055)/1.055)**2.4 if c>.04045 else c/12.92 for c in r]+[1]
MA={}
def mat(n,rough=.32,glass=False,metal=0):
    k=(n,rough,glass,metal)
    if k in MA: return MA[k]
    m=bpy.data.materials.new(f'{n}{"_v" if glass else ""}'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(C[n]); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=.45; b.inputs['Coat Roughness'].default_value=.12
    if glass: b.inputs['Transmission Weight'].default_value=.92; b.inputs['Roughness'].default_value=.06; b.inputs['IOR'].default_value=1.3
    MA[k]=m; return m
def fin(o,m,bev=0,seg=5,lisse=True,sub=0):
    o.data.materials.clear(); o.data.materials.append(m if not isinstance(m,str) else mat(m))
    if bev: x=o.modifiers.new('b','BEVEL'); x.width=bev; x.segments=seg; x.limit_method='ANGLE'; x.angle_limit=math.radians(35)
    if sub: x=o.modifiers.new('s','SUBSURF'); x.levels=sub; x.render_levels=sub
    if lisse:
        for p in o.data.polygons: p.use_smooth=True
        if bev: x=o.modifiers.new('n','WEIGHTED_NORMAL'); x.keep_sharp=True
    return o
R=math.radians
def rot(o,r):
    if r: o.rotation_euler=[R(a) for a in r]
    return o
def boite(s,l=(0,0,0),m='bleu',bev=.08,r=None,seg=6):
    bpy.ops.mesh.primitive_cube_add(size=1,location=l); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(scale=True,location=False,rotation=False); return rot(fin(o,m,bev,seg),r)
def cyl(rad,h,l=(0,0,0),m='bleu',bev=.05,r=None,r2=None,v=64):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=rad,depth=h,location=l,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=rad,radius2=r2,depth=h,location=l,vertices=v)
    return rot(fin(bpy.context.object,m,bev,5),r)
def bille(rad,l=(0,0,0),m='bleu',s=(1,1,1),r=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=rad,location=l,segments=64,ring_count=32); o=bpy.context.object; o.scale=s; return rot(fin(o,m),r)
def tore(R1,r1,l=(0,0,0),m='bleu',r=None,s=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R1,minor_radius=r1,location=l,major_segments=80,minor_segments=24); o=bpy.context.object; o.scale=s; return rot(fin(o,m),r)
def forme(pts,ep,l=(0,0,0),m='bleu',bev=.05,r=None,trous=(),lisse=True,cyc=True):
    """contour 2D (liste de points, ou de listes) extrudé, bords arrondis"""
    cu=bpy.data.curves.new('f','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=max(ep/2-bev,.001); cu.bevel_depth=bev; cu.bevel_resolution=5; cu.resolution_u=16
    for P in [pts,*trous]:
        sp=cu.splines.new('BEZIER' if lisse else 'POLY')
        if lisse:
            sp.bezier_points.add(len(P)-1)
            for q,p in zip(sp.bezier_points,P): q.co=(p[0],p[1],0); q.handle_left_type=q.handle_right_type='AUTO'
        else:
            sp.points.add(len(P)-1)
            for q,p in zip(sp.points,P): q.co=(p[0],p[1],0,1)
        sp.use_cyclic_u=True
    o=bpy.data.objects.new('f',cu); bpy.context.collection.objects.link(o); o.location=l
    bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH'); o=bpy.context.object
    fin(o,m); 
    x=o.modifiers.new('e','EDGE_SPLIT'); x.split_angle=R(40); return rot(o,r)
def tube(pts,rad,m='bleu',l=(0,0,0),cyc=False,r=None):
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=rad; cu.bevel_resolution=8; cu.use_fill_caps=True; cu.resolution_u=20
    sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for q,p in zip(sp.bezier_points,pts): q.co=p; q.handle_left_type=q.handle_right_type='AUTO'
    sp.use_cyclic_u=cyc; o=bpy.data.objects.new('t',cu); bpy.context.collection.objects.link(o); o.location=l
    bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; fin(o,m)
    if not cyc:
        for p in (pts[0],pts[-1]): bille(rad,tuple(Vector(p)+Vector(l)),m)
    return o
def arc(cx,cy,r,a0,a1,n=12): return [(cx+r*math.cos(R(a0+(a1-a0)*i/n)),cy+r*math.sin(R(a0+(a1-a0)*i/n))) for i in range(n+1)]
def rrect(w,h,r,n=8):
    x,y=w/2-r,h/2-r; return arc(x,y,r,0,90,n)+arc(-x,y,r,90,180,n)+arc(-x,-y,r,180,270,n)+arc(x,-y,r,270,360,n)
def texte(t,taille,ep,l,m,r=None,font=None):
    cu=bpy.data.curves.new('x','FONT'); cu.body=t; cu.size=taille; cu.extrude=ep/2; cu.bevel_depth=.012; cu.align_x='CENTER'; cu.align_y='CENTER'
    if font: cu.font=bpy.data.fonts.load(font)
    o=bpy.data.objects.new('x',cu); bpy.context.collection.objects.link(o); o.location=l; rot(o,r)
    bpy.context.view_layer.objects.active=o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.ops.object.convert(target='MESH'); o=bpy.context.object; o.data.materials.clear(); o.data.materials.append(mat(m)); return o
UN='/home/claude/fab/polices/Unbounded-SemiBold.ttf'

# x : droite, y : fond (négatif = vers la caméra), z : haut. Chaque objet tient dans environ 2 x 2 x 2, posé sur z = 0.
def biz():
    boite((2,.62,1.32),(0,0,.76),'bleu',.2); boite((2.04,.66,.2),(0,0,.86),'fonce',.08)
    tube([(-.42,0,1.38),(-.4,0,1.72),(-.2,0,1.86),(.2,0,1.86),(.4,0,1.72),(.42,0,1.38)],.085,'fonce'); boite((.42,.12,.36),(0,-.35,.84),'ambre',.08)
def info():
    boite((2.3,1.5,.14),(0,.05,.09),'pale',.06); boite((1.9,.72,.03),(0,.2,.17),'ciel',.012); boite((.62,.36,.03),(0,-.42,.17),'blanc',.012)
    g=[boite((2.3,.12,1.5),(0,0,.75),'bleu',.055), boite((2.08,.03,1.26),(0,-.06,.76),'nuit',.012)]
    for x,z,w,c in ((-.6,1.14,.5,'corail'),(.05,1.14,.6,'ciel'),(-.4,.9,.5,'ambre'),(.35,.9,.7,'pale'),(-.62,.66,.46,'ciel'),(-.02,.66,.5,'corail'),(-.55,.42,.6,'ambre')): g.append(boite((w,.05,.11),(x,-.09,z),c,.02))
    e=bpy.data.objects.new('e',None); bpy.context.collection.objects.link(e)
    for o in g: o.parent=e
    e.location=(0,.8,.12); e.rotation_euler=(R(-16),0,0)
def roue(rad,n,ep,l,m,trou,r=None):
    P=[]
    for i in range(n):
        a=360*i/n; w=360/n
        for da,rr in ((-.27,rad*.82),(-.17,rad),(.17,rad),(.27,rad*.82)): P.append((rr*math.cos(R(a+da*w)),rr*math.sin(R(a+da*w))))
    return forme(P,ep,l,m,.045,r,[arc(0,0,trou,0,360,40)[:-1]],False)
def inge():
    roue(.95,10,.42,(-.28,0,.98),'bleu',.36,(90,0,0)); roue(.58,8,.42,(.86,-.1,1.62),'corail',.2,(90,16,0)); cyl(.3,.5,(-.28,0,.98),'pale',.05,(90,0,0)); cyl(.16,.52,(.86,-.1,1.62),'ambre',.04,(90,0,0))
def rev(P,l,m,sub=1):
    """solide de révolution : profil (rayon, hauteur)"""
    n=72; v=[];f=[]
    for i in range(n):
        a=2*math.pi*i/n
        for r,z in P: v.append((r*math.cos(a),r*math.sin(a),z))
    k=len(P)
    for i in range(n):
        for j in range(k-1): f.append((i*k+j,((i+1)%n)*k+j,((i+1)%n)*k+j+1,i*k+j+1))
    me=bpy.data.meshes.new('r'); me.from_pydata(v,[],f); o=bpy.data.objects.new('r',me); bpy.context.collection.objects.link(o); o.location=l; me.update()
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b,verts=b.verts,dist=.0005); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    return fin(o,m)
def sci():
    ext=[(0,.0),(.8,0),(.93,.05),(.95,.16),(.9,.28),(.34,1.34),(.3,1.46),(.3,1.92),(.38,1.95),(.4,2.0),(.38,2.05),(.3,2.06),(.24,2.0),(.24,1.44),(.28,1.3),(.83,.27),(.85,.17),(.8,.09),(0,.08)]
    rev(ext,(0,0,0),mat('pale',glass=True)); rev([(0,.1),(.78,.1),(.83,.16),(.82,.27),(.52,.86),(.5,.88),(0,.88)],(0,0,0),'corail')
    for x,y,z,r in ((.12,-.1,1.02,.09),(-.1,0,1.24,.07),(.04,-.05,1.48,.06),(-.02,-.05,2.3,.12),(.24,-.1,2.62,.08)): bille(r,(x,y,z),'ambre')
def coeur(s=1): 
    P=[]
    for i in range(60):
        t=2*math.pi*i/60; P.append((.062*s*16*math.sin(t)**3,.062*s*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))))
    return P
def sante():
    o=forme([(x,y) for x,y in coeur(1.0)][1:-1],.62,(0,0,1.1),'corail',.002,(90,0,0),lisse=False); o.modifiers.clear()
    m=o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=.035; m.use_smooth_shade=True
    m=o.modifiers.new('l','CORRECTIVE_SMOOTH') if 0 else o.modifiers.new('l','SMOOTH'); m.factor=.7; m.iterations=60
    tube([(-.62,-.36,1.2),(-.3,-.36,1.2),(-.17,-.36,1.46),(.02,-.37,.86),(.18,-.36,1.32),(.27,-.36,1.2),(.6,-.36,1.2)],.062,'blanc')
def social():
    for x,m,h in ((-.52,'nuit',0),(.52,'bleu',.12)):
        bille(.36,(x,0,1.66+h),m); rev([(0,0),(.46,0),(.53,.02),(.56,.09)]+[(.56,.12+.5*k/6) for k in range(1,7)]+[(.56*math.cos(R(a)),.62+h*.9+.58*math.sin(R(a))) for a in range(4,91,4)],(x,0,0),m)
    boite((1.05,.3,.3),(0,-.5,.62),'corail',.14)
def droit():
    a=(0,62,0); d=Vector((math.sin(R(62)),0,math.cos(R(62)))); p=Vector((.12,0,1.42))
    cyl(.46,1.02,p,'bleu',.06,a)
    for k in (-.52,.52): cyl(.54,.24,p+d*k,'fonce',.07,a)
    for k in (-.26,.26): cyl(.475,.08,p+d*k,'ambre',.02,a)
    q=Vector((-math.cos(R(62)),0,math.sin(R(62))))*-1; cyl(.11,1.5,p+q*1.12,'ambre',.05,(0,62-90,0)); cyl(.15,.3,p+q*1.84,'corail',.07,(0,62-90,0))
    cyl(.72,.2,(-.52,-.1,.1),'nuit',.06); cyl(.6,.12,(-.52,-.1,.25),'ciel',.05)
def crayon(l,r,m='ambre'):
    e=bpy.data.objects.new('c',None); bpy.context.collection.objects.link(e)
    for o in (cyl(.2,1.7,(0,0,1.25),m,.03,v=6),cyl(.02,.42,(0,0,.21),'peche',0,r2=.2,v=48),cyl(.005,.14,(0,0,.068),'nuit',0,r2=.066),cyl(.205,.16,(0,0,2.16),'pale',.02),cyl(.2,.26,(0,0,2.34),'corail',.08)): o.parent=e
    e.location=l; e.rotation_euler=[R(a) for a in r]
def arts():
    P=[(.98,.1),(.86,.62),(.38,.96),(-.24,.98),(-.8,.68),(-1.02,.12),(-.86,-.5),(-.38,-.86),(.06,-.82),(.2,-.52),(.44,-.34),(.82,-.3)]
    forme([(x*1.08,y*1.08) for x,y in P],.22,(-.1,.1,.98),'bleu',.09,(68,0,-4),[arc(.32,-.02,.17,0,360,14)[:-1]])
    e=bpy.data.objects.new('p',None); bpy.context.collection.objects.link(e); e.location=(-.1,.1,.98); e.rotation_euler=(R(68),0,R(-4))
    for x,y,m in ((-.72,.02,'corail'),(-.52,.5,'ambre'),(-.02,.72,'pale'),(.48,.52,'ciel'),(-.5,-.42,'nuit')): bille(.2,(x,y,.11),m,(1,1,.55)).parent=e
    crayon((.62,-.75,.1),(10,-28,0))
def media():
    a=(0,-72,0); cyl(.24,.95,(.12,0,1.3),'bleu',.02,(0,72,0),.74); tore(.74,.075,(.57,0,1.445),'pale',(0,72,0)); cyl(.7,.05,(.55,0,1.44),'fonce',.01,(0,72,0))
    cyl(.29,.5,(-.5,0,1.1),'corail',.1,(0,72,0)); boite((.24,.26,.8),(-.34,0,.6),'nuit',.09,(0,14,0))
    for r,an in ((.36,0),(.62,0)): tube([(1.02+r*math.cos(R(t))*.9,0,1.6+r*math.sin(R(t))*1.0) for t in (-40,-20,0,20,40)],.055,'ambre')
def bulle(w,h,l,m,s=1):
    P=rrect(w,h,.3); forme(P,.42,l,m,.12,(90,0,0),lisse=False); forme([(-.2,0),(.2,0),(-.12*s,-.42)],.34,(l[0]+.4*s*-1*.9,l[1],l[2]-h/2+.06),m,.06,(90,0,0),lisse=False)
def langues():
    bulle(1.5,1.06,(-.32,.12,1.62),'bleu'); texte('Aa',.56,.1,(-.32,-.14,1.62),'blanc',(90,0,0),UN); bulle(1.26,.92,(.5,-.42,.8),'ambre',-1); texte('Hi',.46,.1,(.5,-.68,.8),'nuit',(90,0,0),UN)
def sport():
    r=.98; bille(r,(0,0,r),'corail')
    for a in ((90,0,0),(0,0,0)): tore(r-.012,.038,(0,0,r),'nuit',a)
    for k in (-1,1): tore(math.sqrt(r*r-.6*.6)-.012,.038,(k*.6,0,r),'nuit',(0,90,0))
def shs():
    z=0
    for i,(w,d,h,m,a) in enumerate(((2.0,1.4,.36,'bleu',4),(1.86,1.3,.3,'corail',-7),(1.9,1.34,.38,'nuit',9),(1.6,1.16,.28,'ambre',-14))):
        e=bpy.data.objects.new('l',None); bpy.context.collection.objects.link(e); e.location=(0,0,z); e.rotation_euler=(0,0,R(a))
        for o in (boite((w,d,.06),(0,0,.03),m,.025),boite((w,d,.06),(0,0,h-.03),m,.025),boite((w-.12,d-.14,h-.08),(.02,-.01,h/2),'pale',.02),boite((.1,d,h),(-w/2+.03,0,h/2),m,.045)): o.parent=e
        z+=h+.005
def env():
    rev([(0,0),(.5,0),(.55,.05),(.68,.74),(.76,.76),(.78,.82),(.78,.98),(.74,1.02),(.66,1.02),(.64,.92),(0,.92)],(0,0,0),'corail'); rev([(0,.9),(.64,.9),(.6,.97),(0,1.0)],(0,0,0),'nuit')
    tube([(0,0,.95),(.03,0,1.3),(-.02,0,1.62)],.055,'vert')
    F=[(k*x,k*y) for k in (.78,) for x,y in ((0,0),(.26,.2),(.4,.55),(.3,.95),(0,1.28),(-.3,.95),(-.4,.55),(-.26,.2))]
    for l,r in (((0,0,1.56),(80,0,0)),((.02,0,1.36),(74,58,0)),((.0,0,1.2),(74,-60,0))): 
        o=forme(F,.12,l,'vert',.05,None); o.rotation_euler=(R(r[0]),R(r[1]),0)
def archi():
    boite((1.5,1.2,1.05),(0,0,.525),'pale',.06); forme([(-1.0,0),(1.0,0),(0,.86)],1.45,(0,0,1.02),'bleu',.06,(90,0,0),lisse=False)
    boite((.42,.1,.68),(-.32,-.6,.36),'corail',.05); boite((.42,.1,.4),(.36,-.6,.62),'ambre',.04); boite((.26,.26,.6),(.55,.2,1.62),'corail',.05)
def hotel():
    cyl(.72,.62,(0,0,.4),'blanc',.08); cyl(.735,.16,(0,0,.2),'corail',.05)
    for x,y,z,r in ((-.52,0,1.12,.5),(.52,0,1.12,.5),(0,.34,1.2,.54),(0,-.3,1.16,.52),(0,0,1.46,.56)): bille(r,(x,y,z),'blanc')
def finance():
    for x,n,y in ((-.62,3,0),(.2,6,.22),(.86,2,-.32)):
        for i in range(n): cyl(.5,.21,(x+.02*(i%2),y,.105+i*.22),'ambre',.055); cyl(.37,.215,(x+.02*(i%2),y,.105+i*.22),'ambre',.03) 
    tube([(-1.0,-.3,1.25),(-.45,-.3,1.72),(-.05,-.3,1.62),(.7,-.3,2.32)],.085,'bleu'); cyl(.001,.36,(.8,-.3,2.44),'bleu',0,(0,-131,0),.24)
def audio():
    boite((2.05,.24,1.25),(0,0,.64),'nuit',.08); 
    def barre(l,r):
        e=bpy.data.objects.new('b',None); bpy.context.collection.objects.link(e); boite((2.05,.24,.3),(1.02,0,0),'nuit',.05).parent=e
        for i in range(4): forme([(0,-.15),(.24,-.15),(.38,.15),(.14,.15)],.27,(.14+i*.48,0,0),['corail','ambre','ciel','pale'][i],.012,(90,0,0),lisse=False).parent=e
        e.location=l; e.rotation_euler=(0,R(r),0)
    barre((-1.02,0,1.42),0); barre((-1.0,0,1.75),-17); forme([(-.2,-.26),(-.2,.26),(.28,0)],.1,(0,-.15,.62),'pale',.04,(90,0,0),lisse=False)
def transport():
    e=bpy.data.objects.new('a',None); bpy.context.collection.objects.link(e)
    A=[bille(.34,(0,0,0),'blanc',(3.3,1,1))]
    A+=[forme([(.35,0),(-.25,0),(-.75,1.35),(-.42,1.35)],.13,(.1,.12,-.06),'bleu',.05,None,lisse=False),forme([(.35,0),(-.42,-1.35),(-.75,-1.35),(-.25,0)],.13,(.1,-.12,-.06),'bleu',.05,None,lisse=False)]
    A+=[forme([(.2,0),(-.28,0),(-.5,.62),(-.2,.62)],.12,(-.78,0,.16),'corail',.045,(90,0,0),lisse=False),forme([(.15,0),(-.15,0),(-.36,.5),(-.16,.5)],.1,(-.85,.08,.08),'corail',.035,None,lisse=False),forme([(.15,0),(-.16,-.5),(-.36,-.5),(-.15,0)],.1,(-.85,-.08,.08),'corail',.035,None,lisse=False)]
    A+=[cyl(.13,.42,(.12,s*.62,-.2),'ambre',.05,(0,90,0)) for s in (-1,1)]+[boite((.2,.5,.13),(.82,0,.16),'nuit',.05,(0,14,0))]+[bille(.055,(x,s*.325,.06),'ciel') for x in (.45,.2,-.05,-.3) for s in (-1,1)]
    for o in A: o.parent=e
    e.location=(0,0,1.15); e.rotation_euler=(R(14),R(-16),R(-38))
def defense():
    P=[(0,1.12),(.42,.96),(.9,.86),(.92,.2),(.72,-.44),(.36,-.88),(0,-1.14),(-.36,-.88),(-.72,-.44),(-.92,.2),(-.9,.86),(-.42,.96)]
    forme(P,.36,(0,0,1.16),'bleu',.12,(90,0,0)); forme([(x*.76,y*.76) for x,y in P],.3,(0,-.1,1.16),'fonce',.06,(90,0,0)); 
    tube([(-.32,-.32,1.16),(-.08,-.32,.9),(.38,-.32,1.46)],.09,'ambre')
def logo():
    from shapely.geometry import Point,LineString,Polygon
    from shapely.ops import unary_union
    k=.0105; X=lambda x:(x-185.5)*k; Y=lambda y:(123-y)*k
    st=lambda x0,x1,y,r:LineString([(X(x0),Y(y)),(X(x1),Y(y))]).buffer(r*k,resolution=24)
    trou=st(120,252,123,24); ep=.62
    for x0,x1,m,hx in ((118.75,135.75,'nuit',119),(233.75,253.25,'bleu',252)):
        g=st(x0,x1,123.25,53.75).buffer(-.07).difference(trou.buffer(.07)).buffer(.0)
        g=max(g.geoms,key=lambda q:q.area) if g.geom_type!='Polygon' else g
        g=g.simplify(.002); forme([(a,b) for a,b in list(g.exterior.coords)[:-1]],ep,(0,0,1.0),m,.07,(90,0,0),lisse=False); bille(25.5*k,(X(hx),0,1.0+Y(34.5)),m)
    g=st(154.5,216.5,123.5,15.5); o=cyl(15.5*k,(216.5-154.5)*k,(0,-.02,1.0-.5*k),'corail',.0,(0,90,0)); bille(15.5*k,(X(154.5),-.02,1.0-.5*k),'corail'); bille(15.5*k,(X(216.5),-.02,1.0-.5*k),'ambre')
OBJ={k:v for k,v in globals().items() if k in 'biz info inge sci sante social droit arts media langues sport shs env archi hotel finance audio transport defense logo'.split()}

def vide():
    bpy.ops.wm.read_factory_settings(use_empty=True); MA.clear()
def scene(px,spp,cible=1.12,echelle=3.05):
    S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.max_bounces=8; S.cycles.transmission_bounces=8; S.render.film_transparent=True
    S.render.resolution_x=S.render.resolution_y=px; S.view_settings.view_transform='Khronos PBR Neutral'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.threads_mode='AUTO'
    w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.80,.87,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
    def area(l,t,e,s,c):
        d=bpy.data.lights.new('l','AREA'); d.energy=e; d.size=s; d.color=c; o=bpy.data.objects.new('l',d); S.collection.objects.link(o); o.location=l; o.rotation_euler=(Vector(t)-Vector(l)).to_track_quat('-Z','Y').to_euler()
    area((-3.6,-4,6),(0,0,1),420,3,(1,.98,.95)); area((4.6,-2,2.6),(0,0,1),150,2.4,(1,.80,.62)); area((0,5,4),(0,0,1.2),260,3,(.72,.84,1))
    if os.environ.get('SOL'): bpy.ops.mesh.primitive_plane_add(size=40); p=bpy.context.object; p.is_shadow_catcher=True
    c=bpy.data.cameras.new('c'); c.lens=80; o=bpy.data.objects.new('c',c); S.collection.objects.link(o); S.camera=o
    d=13; el,az=R(17),R(-24); T=Vector((0,0,cible)); o.location=T+Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)))*d; o.rotation_euler=(T-o.location).to_track_quat('-Z','Y').to_euler(); c.sensor_width=36; c.lens=36*d/echelle/1.0
    return S
FOND=dict(cielclair='B9D2FF',peche='FFCB99',corail='FC8172',bleu='4563DB',ambre='FCBE5C',nuit='1C285E',ciel='7DB8FF',rose='FFB5A8')
CARTE=dict(biz=('peche','cielclair'),info=('ambre','corail'),inge=('cielclair','peche'),sci=('cielclair','ambre'),sante=('bleu','cielclair'),social=('ambre','ciel'),droit=('peche','rose'),arts=('rose','ambre'),media=('ambre','peche'),langues=('rose','cielclair'),sport=('bleu','ciel'),shs=('cielclair','peche'),env=('peche','bleu'),archi=('ciel','ambre'),hotel=('corail','bleu'),finance=('bleu','rose'),audio=('ciel','corail'),transport=('ciel','peche'),defense=('ambre','rose'))
def studio(n,v,w,h,spp):
    S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=spp; S.cycles.use_denoising=True; S.cycles.max_bounces=8; S.cycles.transmission_bounces=8; S.render.film_transparent=False
    S.render.resolution_x=w; S.render.resolution_y=h; S.view_settings.view_transform='Khronos PBR Neutral'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'
    W=bpy.data.worlds.new('w'); S.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.86,.91,1,1); W.node_tree.nodes['Background'].inputs[1].default_value=.75
    C['_f']=FOND[CARTE[n][v]]; m=bpy.data.materials.new('fond'); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=lin(C['_f']); b.inputs['Roughness'].default_value=.85; b.inputs['Specular IOR Level'].default_value=.15
    P=[(-14,0)]+[(y,z) for y,z in [(3.2+2.4*math.sin(R(a)),2.4-2.4*math.cos(R(a))) for a in range(0,91,6)]]+[(5.6,14)]
    ve=[(x,y,z) for y,z in P for x in (-16,16)]; fa=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(P)-1)]
    me=bpy.data.meshes.new('cyc'); me.from_pydata(ve,[],fa); o=bpy.data.objects.new('cyc',me); S.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    d=bpy.data.lights.new('s','SUN'); d.energy=3.1; d.angle=R(3.2); d.color=(1,.965,.92); o=bpy.data.objects.new('s',d); S.collection.objects.link(o); o.rotation_euler=Vector((.72,.62,-1.05) if v==0 else (-.8,.55,-1.0)).to_track_quat('-Z','Y').to_euler()
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); S.collection.objects.link(o); S.camera=o
    d=13; el,az=(R(19),R(-26)) if v==0 else (R(33),R(30)); ech=(4.3,3.7)[v]; T=Vector((0,0,1.06) if v==0 else (.1,0,.98)); o.location=T+Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el)))*d
    e=(T-o.location).to_track_quat('-Z','Y').to_euler(); o.rotation_euler=e; c.sensor_width=36; c.lens=36*d/ech
    return S
if __name__=='__main__':
    A=sys.argv[1:]; mode=A[0]; px=int(os.environ.get('PX',240)); spp=int(os.environ.get('SPP',24)); noms=A[1:] or [k for k in OBJ if k!='logo']
    os.makedirs('png',exist_ok=True); os.makedirs('glb',exist_ok=True)
    for n in noms:
        vide(); OBJ[n]()
        if mode=='glb':
            bpy.ops.object.select_all(action='SELECT'); bpy.ops.export_scene.gltf(filepath=f'glb/{n}.glb',export_format='GLB',export_apply=True,export_yup=True,export_texcoords=False,export_materials='EXPORT'); print(n,os.path.getsize(f'glb/{n}.glb')); continue
        if mode=='carte':
            for v in (0,1):
                vide(); OBJ[n](); S=studio(n,v,int(os.environ.get('L',480)),int(os.environ.get('H',400)),spp); S.render.filepath=os.path.abspath(f'png/c-{n}-{v}.png'); bpy.ops.render.render(write_still=True)
            continue
        S=scene(px,spp); S.render.filepath=os.path.abspath(f'png/{n}.png'); bpy.ops.render.render(write_still=True)
