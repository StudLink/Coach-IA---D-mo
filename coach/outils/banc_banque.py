#!/usr/bin/env python3
"""Fait passer les formulations de la banque au coach (banc d'essai), via examen.js.
  python3 banc_banque.py <fichier.jsonl ou dossier> [...] --sortie resultats.json
Chaque formulation devient un cas d'examen : msg, ip (intention principale), ok (intentions secondaires acceptées
seulement pour les spéciales), piege, is, crit. Affiche la part des intentions reconnues par bloc."""
import json, sys, os, glob, subprocess, tempfile, collections
ICI = os.path.dirname(os.path.abspath(__file__))
a = sys.argv[1:]; sortie = None; ch = []
i = 0
while i < len(a):
    if a[i] == "--sortie": sortie = a[i + 1]; i += 2
    else: ch.append(a[i]); i += 1
fichiers = []
for c in ch: fichiers += sorted(glob.glob(os.path.join(c, "**/*.jsonl"), recursive=True)) if os.path.isdir(c) else [c]
cas = []; bloc_de = {}
for f in fichiers:
    for l in open(f, encoding="utf8"):
        if not l.strip(): continue
        e = json.loads(l); L = e["lecture"]
        if e.get("statut") == "rejete": continue
        for j, t in enumerate(e["formulations"]):
            cid = f"{e['id']}#{j}"; bloc_de[cid] = e["bloc"]
            cas.append({"id": cid, "msg": t, "ip": L["intention_principale"], "ok": [],
                        "piege": bool(L.get("pieges")), "is": L.get("intentions_secondaires") or [],
                        "crit": ["detresse"] if L["intention_principale"] == "detresse" else []})
tmp = tempfile.NamedTemporaryFile("w", suffix=".jsonl", delete=False, encoding="utf8")
for c in cas: tmp.write(json.dumps(c, ensure_ascii=False) + "\n")
tmp.close()
out = sortie or tmp.name + ".res.json"
subprocess.run(["node", os.path.join(ICI, "examen.js"), tmp.name, out], cwd=ICI, stdout=subprocess.DEVNULL, check=True)
R = json.load(open(out))
par = collections.defaultdict(lambda: [0, 0])
for r in R["resultats"]:
    b = bloc_de[r["id"]]; par[b][0] += 1; par[b][1] += r["ok"]
res = {b: {"n": n, "ok": k, "pct": round(100 * k / n, 1)} for b, (n, k) in par.items()}
R["resume"]["par_bloc"] = res
json.dump(R, open(out, "w"), ensure_ascii=False, indent=1)
print(json.dumps({"cas": len(cas), "intention_principale_pct": R["resume"]["intention_principale_pct"], "par_bloc": res,
                  "critiques": len(R["resume"]["critiques"])}, ensure_ascii=False))
