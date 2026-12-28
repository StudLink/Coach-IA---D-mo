from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer
import os
P='/home/claude/dir/node_modules/@fontsource-variable/'
f=TTFont(P+'overpass/files/overpass-latin-wght-normal.woff2')
f=instancer.instantiateVariableFont(f,{'wght':(400,900)})
u=f['head'].unitsPerEm; cap=f['OS/2'].sCapHeight; print(u,cap,f['hhea'].ascent,f['hhea'].descent)
# métriques recentrées : le texte tombe au milieu des boutons
A=int(.985*u); D=-(A-cap)
f['hhea'].ascent=A; f['hhea'].descent=D; f['hhea'].lineGap=0
o=f['OS/2']; o.sTypoAscender=A; o.sTypoDescender=D; o.sTypoLineGap=0; o.usWinAscent=max(A,int(.96*u)); o.usWinDescent=max(-D,int(.3*u)); o.fsSelection|=1<<7
s=subset.Subsetter(subset.Options(layout_features=['kern','tnum','lnum','liga','ccmp','mark'],hinting=False))
s.populate(unicodes=list(range(0x20,0x17f))+[0x2019,0x2018,0x201c,0x201d,0x2026,0x2013,0x2014,0x20ac,0x2022,0x202f,0xa0,0x2192,0x2190,0x2197,0xd7,0x2212]); s.subset(f)
f.flavor='woff2'; f.save('overpass.woff2'); print(os.path.getsize('overpass.woff2'),A,D)
c=set(f.getBestCmap()); print([x for x in 'œŒéèàçùêîôÉÀ€→←…’«»·−×' if ord(x) not in c])
