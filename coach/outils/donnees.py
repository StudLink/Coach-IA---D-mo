#!/usr/bin/env python3
"""Extrait de index.html le catalogue (cat.json) et les lignes Parcoursup lisibles (ps.jsonl) sans lire la page à la main.
  python3 donnees.py <dossier de sortie>"""
import re, json, sys, os
ICI = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; os.makedirs(out, exist_ok=True)
s = open(os.path.join(ICI, "../../index.html"), encoding="utf8").read()
def tk(k): return json.loads(re.search(r'<script type="application/json" id="%s">(.*?)</script>' % k, s, re.S).group(1))
def js(n): return json.loads(re.search(r"const %s = (\[.*?\]);" % n, s).group(1))
F, E, S, PS = tk("sl-d-F"), tk("sl-d-PS_E"), tk("sl-d-PS_S"), tk("sl-d-PS")
PS_F, PS_R = js("PS_F"), js("PS_R"); ST = ["Public", "Privé sous contrat", "Privé", "Privé hors contrat"]
json.dump(F, open(os.path.join(out, "cat.json"), "w"), ensure_ascii=False)
with open(os.path.join(out, "ps.jsonl"), "w", encoding="utf8") as o:
    for r in PS:
        e = E[r[1]]
        o.write(json.dumps({"f": PS_F[r[0]], "t": S[r[2]], "sp": S[r[3]], "etab": e[0], "ville": e[1], "dep": e[2], "region": PS_R[e[3]], "statut": ST[e[4]], "app": bool(r[11] & 4), "internat": bool(r[11] & 8)}, ensure_ascii=False) + "\n")
print(len(F), "formations,", len(PS), "lignes")
