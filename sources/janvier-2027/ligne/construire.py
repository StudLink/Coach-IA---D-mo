"""StudLink, refonte « La ligne » : part de base.html (version de janvier, avant refonte),
aplatit les anciens styles, puis ajoute ligne.css et ligne.js. Usage : python3 construire.py sortie.html"""
import re,sys,base64,os
R=os.path.dirname(os.path.abspath(__file__))+'/'
s=open(R+'base.html',encoding='utf8').read(); rd=lambda f:open(R+f,encoding='utf8').read()
n0=len(s)
# 1. une seule famille de police
i=s.index("@font-face{font-family:'Figtree'"); j=s.index('</style>',i)
bloc=s[i:j]; reste=re.sub(r"@font-face\{font-family:'(?:Figtree|Poppins)'[^}]*\}\s*",'',bloc)
ov=base64.b64encode(open(R+'overpass.woff2','rb').read()).decode()
s=s[:i]+"@font-face{font-family:'Overpass';font-style:normal;font-weight:400 900;font-display:swap;src:url(data:font/woff2;base64,"+ov+") format('woff2')}\n"+reste+s[j:]
s=s.replace('Figtree','Overpass').replace('Poppins','Overpass')
# 2. les anciens styles, mis à plat
def plat(css):
    def rad(m):
        def v(x):
            q=x[0]
            if q.endswith('%') : return q
            n=float(re.match(r'[\d.]+',q)[0]); 
            return q if n<=6 else ('6px' if n<900 else '6px')
        return m[1]+re.sub(r'[\d.]+(?:px|%)',v,m[2])
    css=re.sub(r'(border(?:-[a-z]+)*-radius:)([^;}]+)',rad,css)
    css=re.sub(r'(--(?:r|v29-r|v30-r|v31-r|r-xl|r-l|r-m|r-s|r-xs|r-card|r-row|r-tag|r-pill)):\s*[\d.]+px',r'\1:6px',css)
    def ombre(m):
        g=[]; d=0; cur=''
        for ch in m[2]:
            if ch=='(': d+=1
            if ch==')': d-=1
            if ch==',' and d==0: g.append(cur); cur=''
            else: cur+=ch
        g.append(cur); imp='!important' if '!important' in m[2] else ''
        ok=[]
        for x in g:
            y=x.replace('!important','').strip()
            if y in('none','inherit','initial') or y.startswith('var('): 
                if y=='var(--ring)': ok.append(y)
                continue
            nums=re.findall(r'(?<![\w#.-])-?[\d.]+(?:px)?(?![\w%.])',re.sub(r'rgba?\([^)]*\)|#[0-9a-fA-F]+','',y))
            if len(nums)>=3 and float(nums[2].replace('px',''))==0: ok.append(y)   # filet ou anneau net
        return m[1]+(','.join(ok) or 'none')+imp
    css=re.sub(r'((?<![\w-])box-shadow:)([^;}]+)',ombre,css)
    css=re.sub(r'(?:-webkit-)?backdrop-filter:[^;}]+;?','',css)
    css=re.sub(r'linear-gradient\([^()]*#FC6F5F[^()]*#FCB649[^()]*\)','linear-gradient(#FC6F5F,#FC6F5F)',css,flags=re.I)
    css=re.sub(r'(--grad-orange:)[^;}]+',r'\1linear-gradient(#FCB649,#FCB649)',css)
    css=re.sub(r'(--grad-blue:)[^;}]+',r'\1linear-gradient(#4563DB,#4563DB)',css)
    css=re.sub(r'(--meridian:)[^;}]+(?:\([^)]*\)[^;}]*)*',r'\1none',css)
    return css
def st(m):
    if 'v45boot-css' in m[1]: return m[0]
    return '<style'+m[1]+'>'+plat(m[2])+'</style>'
s=re.sub(r'<style((?: id="[^"]*")?)>((?:(?!</style>|<script).)*)</style>',st,s,flags=re.S)
# 3. la nouvelle couche
k=s.index('<script id="sl-v45late">')
s=s[:k]+'<style id="sl-lg-css">\n'+rd('ligne.css')+'</style>\n<script id="sl-lg">\n'+rd('ligne.js')+'</script>\n'+s[k:]
for a,b in eval(rd('corrections.py')):
    assert s.count(a)>=1,('introuvable',a[:80]); s=s.replace(a,b)
# 4. plus de photos de banque d'images pour les formations
import json
m=re.search(r'(id="sl-d-PHOTOS">)(\{.*?\})(</script>)',s,re.S); P={k:v for k,v in json.loads(m[2]).items() if not k.startswith('d-')}
s=s[:m.start(2)]+json.dumps(P)+s[m.end(2):]
# 5. l'essai suit la même charte
m=re.search(r'(id="sl-d-ESSAI"[^>]*>)(.*?)(</script>)',s,re.S); d=json.loads(m[2])
assert d.count('</body>')==1 or '</html>' in d
CE='<style>.run:has(.tr>i:first-child.c) .hd button{display:none}.b{background:#FCB649!important;color:#0F1529!important;font-weight:700}.b:hover{background:#FFC76E!important}.b.g{background:#fff!important}.b[disabled]{background:#D3DDF2!important;color:#5A668C!important}.b,button{border-radius:6px!important}.sc h2{max-width:none!important;padding-right:12px!important}h1,h2,h3{letter-spacing:-.018em;font-weight:800;text-wrap:pretty}.b.g{box-shadow:inset 0 0 0 2.5px var(--n)}</style>'
d=d.replace('</head>',CE+'</head>',1) if '</head>' in d else d+CE
s=s[:m.start(2)]+json.dumps(d,ensure_ascii=False).replace('</','<\\/')+s[m.end(2):]
out=sys.argv[1] if len(sys.argv)>1 else R+'index.html'
open(out,'w',encoding='utf8').write(s); print(n0,'->',len(s))
