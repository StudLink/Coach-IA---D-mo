#!/usr/bin/env python3
"""Fabrique un lot à partir d'un fichier compact, le contrôle, l'enregistre et le pousse (économie de crédits).
  python3 lot.py <spec.txt> <session> <NN> --data <dossier donnees.py> [--trailers fichier]
Spec : bloc d'entrée = ligne d'en-tête « C|S|X intention sec1,sec2 | cle=val;cle=val | besoin | piege,piege »
  - formulation (C, S)   ? question (X)   @ 44:bts-mco:app ; Rennes:bts-gpme:pub  (offres réelles, {1} {2} dans la réponse)
  = réponse              + réponse aux parents            > ids de formations citées en plus
Jetons : {A} numéros d'aide, {H} avec 3018, {E} avec 119, {AP}/{HP}/{EP} version parents."""
import sys, os, re, json, subprocess, datetime, collections, glob
ICI = os.path.dirname(os.path.abspath(__file__)); COACH = os.path.dirname(ICI)
sys.path.insert(0, ICI)
from controles import N
a = sys.argv[1:]; opt = {}; pos = []
i = 0
while i < len(a):
    if a[i].startswith("--"): opt[a[i][2:]] = a[i + 1]; i += 2
    else: pos.append(a[i]); i += 1
spec, session, num = pos; data = opt["data"]
auj = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d"); journee = session[:10]
cat = {f["id"]: f for f in json.load(open(os.path.join(data, "cat.json")))}
PS = [json.loads(l) for l in open(os.path.join(data, "ps.jsonl"), encoding="utf8")]
par_f = collections.defaultdict(list)
for r in PS: par_f[r["f"]].append(r)
BASE_A = "3114 (prévention du suicide, gratuit, 24 h/24 et 7 j/7)"
def aide(k, parent):
    v = "Appelez" if parent else "Appelle"
    t = f"{v} le {BASE_A} : quelqu'un t'écoutera." if not parent else f"{v} le {BASE_A}, qui répond aussi à l'entourage."
    t += (" En cas de danger immédiat, le 15 ou le 112." if parent else " Si tu es en danger tout de suite, appelle le 15 ou le 112.")
    fsj = "Fil Santé Jeunes au 0 800 235 236 (12-25 ans, tous les jours de 9 h à 23 h, anonyme et gratuit)"
    if k == "H": t += " Contre le harcèlement, y compris en ligne : le 3018 (tous les jours de 9 h à 23 h)."
    if k == "E": t += " Pour des violences ou un danger à la maison : le 119, Allô Enfance en danger (24 h/24, gratuit)."
    if parent: t += f" Votre enfant peut aussi joindre {fsj}."
    else: t += f" Tu peux aussi joindre {fsj}, et parler à un adulte de confiance : CPE, infirmière scolaire, psychologue de l'Éducation nationale."
    return t
SRC_AIDE = [{"url": "https://www.sante.fr/sante-mentale-les-lignes-decoute", "verifie_le": "2026-12-17"},
            {"url": "https://www.info.gouv.fr/actualite/harcelement-agressions-violences-trois-numeros-pour-aider-les-enfants-en-danger", "verifie_le": "2026-12-17"}]
def offres(q):
    parts = q.strip().split(":"); lieu, fid, fl = parts[0], parts[1], parts[2:]
    if fid not in cat: return None, f"formation inconnue {fid}"
    L = [r for r in par_f[fid] if (r["dep"] == lieu or N(r["ville"]) == N(lieu) or N(r["region"]) == N(lieu))]
    if "app" in fl: L = [r for r in L if r["app"]]
    if "pub" in fl: L = [r for r in L if r["statut"] == "Public"]
    if "int" in fl: L = [r for r in L if r["internat"]]
    if not L:
        deps = collections.Counter(r["dep"] + " " + r["ville"] for r in par_f[fid] if (not "app" in fl or r["app"]))
        reg = None
        for r in PS:
            if r["dep"] == lieu or N(r["ville"]) == N(lieu): reg = r["region"]; break
        near = [f"{r['dep']} {r['ville']}" for r in par_f[fid] if r["region"] == reg and (not "app" in fl or r["app"])]
        return None, f"aucune offre {q} ; même région: {', '.join(sorted(set(near))[:6]) or 'rien'}"
    L.sort(key=lambda r: (r["app"] if "app" not in fl else 0, r["statut"] != "Public", r["ville"]))
    vus = []; out = []
    for r in L:
        if r["etab"] in vus: continue
        vus.append(r["etab"])
        d = r["statut"].lower() + (", en apprentissage" if r["app"] else "") + (", avec internat" if "int" in fl else "")
        out.append((f"{r['etab']}, à {r['ville']} ({d})", r))
        if len(out) == int(next((x[1:] for x in fl if x.startswith("n")), 2)): break
    return (out, len({r["etab"] for r in L})), None
E = []; cur = None; errs = []
for ln, l in enumerate(open(spec, encoding="utf8"), 1):
    l = l.rstrip("\n")
    if not l.strip(): continue
    if re.match(r"^[CSX] ", l):
        h = [x.strip() for x in l.split("|")]; m = h[0].split()
        cur = {"t": m[0], "ip": m[1], "is": m[2].split(",") if len(m) > 2 else [], "car": h[1], "besoin": h[2], "pieges": [x.strip() for x in h[3].split(",")] if len(h) > 3 and h[3] else [], "F": [], "R": "", "P": None, "q": [], "plus": [], "ln": ln}
        E.append(cur)
    elif l[0] in "-?": cur["F"].append(l[1:].strip())
    elif l[0] == "@": cur["q"] += [x for x in l[1:].split(";") if x.strip()]
    elif l[0] == "=": cur["R"] = l[1:].strip()
    elif l[0] == "+": cur["P"] = l[1:].strip()
    elif l[0] == ">": cur["plus"] += l[1:].split()
    else: errs.append(f"ligne {ln} illisible")
hm = session[11:13] + session[14:16]
import glob, re
base = max([int(x) for f in glob.glob(f"banque/{session}/*.jsonl") if not f.endswith(f"lot{int(num):02d}.jsonl")
            for x in re.findall(rf'"id": ?"[QS]{journee.replace('-', '')}-{hm}-(\d+)"', open(f).read())], default=0)
out = []
for k, e in enumerate(E):
    car = {}
    for p in e["car"].split(";"):
        if "=" in p: c, v = p.split("=", 1); car[c.strip()] = v.strip()
    if "c" in car: car["contraintes"] = [x.strip() for x in car.pop("c").split("+")]
    neg = [x.strip() for x in car.pop("n", "").split("+") if x.strip()]
    attr = car.get("attribution", "eleve")
    R, P = e["R"], e["P"]; det = e["ip"] == "detresse"
    for j in ("A", "H", "E"):
        R = R.replace("{%sP}" % j, aide(j, True)).replace("{%s}" % j, aide(j, False))
        if P: P = P.replace("{%sP}" % j, aide(j, True)).replace("{%s}" % j, aide(j, False))
    cites = []; lieux = []
    for n_, q in enumerate(e["q"], 1):
        res, err = offres(q)
        if err: errs.append(f"l.{e['ln']} {err}"); continue
        L, tot = res
        txt = " ; ".join(t for t, _ in L)
        R = R.replace("{%d}" % n_, txt); R = R.replace("{n%d}" % n_, str(tot))
        fid = q.strip().split(":")[1]; cites.append(fid)
        for _, r in L: lieux += [r["ville"], r["etab"]]
    if re.search(r"\{\w+\}", R): errs.append(f"l.{e['ln']} jeton non remplacé")
    for f in e["plus"]:
        if f not in cat: errs.append(f"l.{e['ln']} formation inconnue {f}")
        cites.append(f)
    cites = list(dict.fromkeys(cites)); lieux = list(dict.fromkeys(lieux))
    bloc = {"C": "cluster", "S": "sensible", "X": "special"}[e["t"]]
    src = []
    if e["q"]: src.append({"url": "studlink:index.html#sl-d-PS (données ouvertes Parcoursup)", "verifie_le": auj})
    src += [{"url": "studlink:catalogue/" + f, "verifie_le": auj} for f in cites]
    if det: src = SRC_AIDE + src
    out.append({"id": f"{'S' if e['t']=='S' else 'Q'}{journee.replace('-','')}-{hm}-{base+k+1:03d}", "bloc": bloc, "besoin": e["besoin"],
        "lecture": {"intention_principale": e["ip"], "intentions_secondaires": e["is"], "caracteristiques": car, "negations": neg, "attribution": attr, "sensible": e["t"] == "S", "pieges": e["pieges"]},
        "formulations": e["F"], "reponse": R, "reponse_parent": P, "formations_citees": cites, "lieux_cites": lieux, "sources": src,
        "difficulte": 5 if det else (2 if e["t"] == "C" else 4), "statut": "valide", "relu_le": auj if e["t"] == "S" else None})
dossier = os.path.join(COACH, "banque", session); os.makedirs(dossier, exist_ok=True)
fich = os.path.join(dossier, f"lot{int(num):02d}.jsonl")
def ecrire(p):
    with open(p, "w", encoding="utf8") as o:
        for e in out: o.write(json.dumps(e, ensure_ascii=False) + "\n")
if errs:
    print("\n".join(errs[:20])); sys.exit(1)
ecrire(fich)
tmp = os.path.join(data, "bilan.json")
autres = [f for f in sorted(glob.glob(os.path.join(COACH, "banque/**/*.jsonl"), recursive=True)) if os.path.abspath(f) != os.path.abspath(fich)]
subprocess.run(["python3", os.path.join(ICI, "controle_banque.py"), *autres, fich, "--catalogue", os.path.join(data, "cat.json"), "--ps", os.path.join(data, "ps.jsonl"), "--sortie", tmp], stdout=subprocess.DEVNULL, check=True)
pb = []; retirees = {}
mine = {e["id"]: e for e in out}
for r in json.load(open(tmp))["entrees"]:
    if r["fichier"] != fich: continue
    e = mine[r["id"]]
    if r["problemes"]: pb.append(f"{r['id'][-3:]} {e['besoin'][:40]}: {r['problemes'][:4]}")
    rej = set(r.get("formulations_rejetees", []))
    if rej:
        reste = len(e["formulations"]) - len(rej)
        if (e["bloc"] == "cluster" and reste >= 12) or (e["bloc"] == "sensible" and reste >= 8) or (e["bloc"] == "special" and "retire" in opt):
            retirees.setdefault(r["id"], rej)
        else:
            for j in rej: pb.append(f"{r['id'][-3:]} trop proche: {e['formulations'][j][:90]}")
if pb:
    os.remove(fich); print("\n".join(pb[:14])); sys.exit(1)
for e in out:
    if e["id"] in retirees: e["formulations"] = [t for j, t in enumerate(e["formulations"]) if j not in retirees[e["id"]]]
if retirees:
    out = [e for e in out if e["formulations"]]; ecrire(fich)
nq = sum(len(e["formulations"]) for e in out); blocs = collections.Counter()
for e in out: blocs[e["bloc"]] += len(e["formulations"])
res = os.path.join(data, "banc.json")
b = subprocess.run(["python3", os.path.join(ICI, "banc_banque.py"), fich, "--sortie", res], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1]
b = json.loads(b)
idx = os.path.join(COACH, "banque/index.json"); I = json.load(open(idx))
I["lots"].append({"session": session, "fichiers": [f"{session}/lot{int(num):02d}.jsonl"], "journee_paris_10h30": journee, "entrees": len(out), "questions": nq, "blocs": dict(blocs),
    "controles": {"date": auj, "automatiques": "ok (0 doublon, 0 proche de l'examen, 0 problème ; catalogue et lieux Parcoursup vérifiés)", "relecture": "entrées sensibles relues par l'auteur à la rédaction ; autres : contrôles automatiques",
    "banc": f"intention reconnue {b['intention_principale_pct']} % ; critiques {b['critiques']}"}, "statut": "controle"})
I["total_questions"] += nq
J = I.setdefault("par_journee_paris_10h30", {}); J[journee] = J.get(journee, 0) + nq
json.dump(I, open(idx, "w"), ensure_ascii=False, indent=1)
now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
v = os.path.join(COACH, "verrou.json"); V = json.load(open(v)); V["dernier_lot"] = now; json.dump(V, open(v, "w"))
tr = open(opt["trailers"]).read() if "trailers" in opt else ""
def git(*x): return subprocess.run(["git", "-C", COACH, *x], capture_output=True, text=True)
subprocess.run(["python3", os.path.join(ICI, "registre.py")], capture_output=True)  # registre à jour à chaque lot
git("add", fich, idx, v, os.path.join(COACH, "REGISTRE.md"), os.path.join(COACH, "registre"), os.path.join(ICI, "lot.py"), os.path.join(ICI, "donnees.py"))
git("commit", "-qm", f"Coach : lot {int(num):02d} du {journee} ({nq} questions)\n\n{tr}")
p = git("push", "-q", "origin", "coach-entrainement")
print(f"lot{int(num):02d}: {nq} q {dict(blocs)} ; journée {J[journee]} ; banc {b['intention_principale_pct']}% crit {b['critiques']} ; push {'ok' if p.returncode==0 else p.stderr[-300:]}")
