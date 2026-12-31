"""Ouvre la vraie page de StudLink dans Chrome, sans réseau, et lui pose des questions."""
import asyncio, json, os, subprocess, tempfile
from playwright.async_api import async_playwright
ICI = os.path.dirname(os.path.abspath(__file__)); RACINE = os.path.abspath(os.path.join(ICI, "../../.."))
BRANCHE = os.environ.get("BRANCHE_PAGE", "origin/refonte-janvier-2027")

def chemin_page():
    """La page à tester : PAGE=/chemin/index.html, sinon celle de la branche de la refonte, sinon celle en ligne."""
    if os.environ.get("PAGE"): return os.path.abspath(os.environ["PAGE"])
    for b in (BRANCHE, "origin/main"):
        r = subprocess.run(["git", "-C", RACINE, "show", b + ":index.html"], capture_output=True)
        if r.returncode == 0 and b"sl-d-LIRE" in r.stdout:
            f = os.path.join(tempfile.gettempdir(), "studlink_page.html"); open(f, "wb").write(r.stdout); return f
    raise SystemExit("Aucune page avec le coach qui comprend les questions écrites. Donne son chemin avec PAGE=…")

async def ouvrir(p, page, profil=True):
    chrome = next((c for c in ("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser") if os.path.exists(c)), None)
    b = await p.chromium.launch(executable_path=chrome, args=["--no-sandbox"]) if chrome else await p.chromium.launch(args=["--no-sandbox"])
    c = await b.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    if profil: await c.add_init_script("(()=>{const d=%s;for(const k in d)localStorage.setItem(k,d[k])})()" % json.dumps(json.load(open(os.path.join(ICI, "profil_test.json")))))
    pg = await c.new_page(); pg.erreurs = []; pg.on("pageerror", lambda e: pg.erreurs.append(str(e)[:200]))
    await pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith(("file:", "data:", "blob:")) else r.abort())
    await pg.goto("file://" + page, wait_until="load"); await pg.wait_for_timeout(1200); return b, pg

def traits(textes, page):
    """Ce que le coach voit d'une phrase : les mots corrigés, les noms de formations remplacés, les indices."""
    async def f():
        async with async_playwright() as p:
            b, pg = await ouvrir(p, page); O = []
            for k in range(0, len(textes), 1500): O += await pg.evaluate("L=>L.map(SLT)", textes[k:k + 1500])
            await b.close(); return O
    return asyncio.run(f())

DEMANDER = """L=>{const RC=D.results.recos;return L.map(o=>{const e=typeof o==="string"?{msg:o}:o,q=e.msg,c=D.coach;c.v46=undefined;c.ctxF=null;delete D.ville;D.results.recos=RC;
if(e.ctx&&getF(e.ctx)){c.ctxF=e.ctx;const X=v46Ctx();X.f=e.ctx;X.n=1;X.lastN=1;X.last={f:e.ctx,type:null,place:null,asp:"presenter"}}
if(e.recos&&e.recos.length)D.results.recos=e.recos.map(id=>RC.find(x=>x.id===id)||Object.assign({},RC[0],{id}));
for(const m of [].concat(e.avant||[])){try{const r0=SLG.lire(m.msg||m);if(r0.apres)c.v46=r0.apres;if(r0.f){c.ctxF=r0.f;v46Ctx().f=r0.f}const t=String(r0.text),k=t.indexOf(V46_MARK),x=JSON.parse(t.slice(k+V46_MARK.length));if(x.r&&x.r.length)v46Ctx().list=x.r.map(f=>({f}))}catch(z){}}
let r;try{r=SLG.lire(q)}catch(z){r={k:"erreur",text:String(z).slice(0,200)}}const s=String(r.text||""),k=s.indexOf(V46_MARK);
return{question:q,type:r.k,intention:r.I||null,sujet:r.s||null,formation:r.f||null,aide:r.k==="cadre"&&!/^Je suis le coach/.test(s)?"complete":/^Avant de/.test(s)||r.n===2?"avant":r.n===1||/3114|0 800 235 236/.test(s)?"apres":"",reponse:k<0?s:s.slice(0,k)}})}"""
def demander(questions, page, lire=None):
    """Pose les questions au coach (du texte, ou {msg, ctx, recos, avant} comme dans l'examen). lire = un autre modèle à essayer à la place de celui de la page."""
    async def f():
        async with async_playwright() as p:
            b, pg = await ouvrir(p, page); O = []
            if lire: await pg.evaluate("o=>SLL.charge(o)", json.load(open(lire, encoding="utf8")))
            for k in range(0, len(questions), 400): O += await pg.evaluate(DEMANDER, questions[k:k + 400])
            if pg.erreurs: print("erreurs dans la page :", pg.erreurs[:3])
            await b.close(); return O
    return asyncio.run(f())
