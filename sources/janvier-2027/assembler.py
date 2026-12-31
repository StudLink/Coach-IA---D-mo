import os, re
R=os.path.dirname(os.path.abspath(__file__))+'/'; B=os.path.join(R,'..','..','index.html')
s=open(B,encoding='utf8').read(); rd=lambda f:open(R+f,encoding='utf8').read()
for a,b in [('sl-ecole-css','sl-ecole'),('sl-jv-css','sl-jv'),('sl-gd-css','sl-gd'),('sl-av-css','sl-av'),('sl-su-css','sl-su')]:
    s=re.sub(r'<style id="%s">.*?</style>\n<script id="%s">.*?</script>\n'%(a,b),'',s,flags=re.S)
bl=lambda a,b,f:f'<style id="{a}">\n{rd(f+".css")}</style>\n<script id="{b}">\n{rd(f+".js")}</script>\n'
def essai():
    """l'essai de formation : le prototype, sans l'IA ni les polices en ligne, relié à l'application"""
    import json
    h=open(R+'essai.html',encoding='utf8').read()
    def rp(a,b,n=1):
        nonlocal h; assert h.count(a)==n,(h.count(a),a[:60]); h=h.replace(a,b)
    h=re.sub(r'<link rel="preconnect"[^>]*>|<link href="https://fonts[^>]*>|<meta name="claude:search"[^>]*>\n?','',h)
    rp("let S={f:null,s:0,a:{}};","let S={f:window.__f||'tc',s:0,a:{}};const dire=(k,t)=>parent.postMessage({sl:'essai',k,t},'*');")
    rp("if(S.s)S.s--;else S.f=null;return draw(1)","if(S.s)S.s--;else return dire('ferme');return draw(1)")
    rp("if('hall' in d){S.f=null;return draw(1)}","if('hall' in d)return dire('autre');")
    rp("(b.v=b.v||{})[d.b]=+d.v;return draw()","(b.v=b.v||{})[d.b]=+d.v;if(Object.keys(b.v).length===3)dire('fini',Object.values(b.v).reduce((x,y)=>x+y,0));return draw()")
    h=h[:h.index("window.claude?.hot?.snapshot")]+"boot();\n}\n</script></body></html>"
    return '<script type="application/json" id="sl-d-ESSAI">'+json.dumps(h,ensure_ascii=False).replace('</','<\\/')+'</script>\n'
s=re.sub(r'<script type="application/json" id="sl-d-ESSAI">.*?</script>\n','',s,flags=re.S)
i=s.index('<script id="sl-v45late">'); s=s[:i]+bl('sl-ecole-css','sl-ecole','ecole')+bl('sl-jv-css','sl-jv','janvier')+bl('sl-gd-css','sl-gd','guide')+bl('sl-av-css','sl-av','aveugle')+essai()+bl('sl-su-css','sl-su','suite')+s[i:]
open(B,'w',encoding='utf8').write(s); print(len(s))
