#!/usr/bin/env python3
"""Fabrique coach/banque_publique.json : la version compacte de la banque que le coach de la bêta charge.

  python3 coach/outils/publier_banque.py            (à relancer après chaque entraînement, puis commit + push)

Ce qui est publié : les entrées validées de coach/banque/*/lot*.jsonl.
Ce qui reste volontairement dehors (le cadre du coach, déjà vérifié, garde la main) :
  - détresse et hors périmètre ;
  - toute entrée non validée ou marquée a_verifier ;
  - toute entrée dont une réponse garde un jeton {…} non remplacé ou est vide.
Un bilan s'affiche : ce qui est publié, ce qui est écarté et pourquoi.
"""
import json, glob, os, re, sys, collections, datetime

ICI = os.path.dirname(os.path.abspath(__file__))
COACH = os.path.dirname(ICI)
SORTIE = os.path.join(COACH, "banque_publique.json")
CADRE = {"detresse", "hors_perimetre"}
JETON = re.compile(r"\{[A-Z0-9]+\}")

ecartees = collections.Counter()
entrees, vus = [], set()
for f in sorted(glob.glob(os.path.join(COACH, "banque", "*", "*.jsonl"))):
    for ligne in open(f, encoding="utf8"):
        ligne = ligne.strip()
        if not ligne:
            continue
        r = json.loads(ligne)
        lect = r.get("lecture") or {}
        intention = lect.get("intention_principale")
        rep, par = r.get("reponse"), r.get("reponse_parent")
        if r["id"] in vus:
            ecartees["doublon d'id"] += 1; continue
        vus.add(r["id"])
        if r.get("statut") != "valide":
            ecartees["non validée"] += 1; continue
        if "a_verifier" in r:
            ecartees["a_verifier"] += 1; continue
        if intention in CADRE:
            ecartees["cadre (détresse / hors périmètre)"] += 1; continue
        if not rep or not rep.strip():
            ecartees["réponse vide"] += 1; continue
        if JETON.search(rep) or (par and JETON.search(par)):
            ecartees["jeton {…} non remplacé"] += 1; continue
        q = [x for x in dict.fromkeys(r.get("formulations") or []) if x and x.strip()]
        if not q:
            ecartees["aucune formulation"] += 1; continue
        entrees.append({"i": r["id"], "b": r.get("bloc"), "t": intention, "r": rep.strip(), "p": (par or "").strip() or None,
                        "l": r.get("lieux_cites") or [], "f": r.get("formations_citees") or [], "q": q})

out = {"v": 1, "date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
       "n": len(entrees), "e": entrees}
with open(SORTIE, "w", encoding="utf8") as fh:
    json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
nq = sum(len(e["q"]) for e in entrees)
print(f"publié : {len(entrees)} entrées, {nq} formulations -> {os.path.relpath(SORTIE)} ({os.path.getsize(SORTIE) / 1e6:.1f} Mo)")
print("écarté :", dict(ecartees) or "rien")
