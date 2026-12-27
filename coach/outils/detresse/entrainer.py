#!/usr/bin/env python3
"""Entraîne le détecteur de détresse sur la banque et l'écrit dans index.html (balise sl-cadre-mod).
  node traits.js /tmp/traits.jsonl && python3 entrainer.py /tmp/traits.jsonl
  (ajouter 0,1 pour régler les seuils sur le pli 1 : evaluer.js --seuils)
Le pli 0 (20 % des entrées) n'est jamais vu : c'est lui qui donne les résultats annoncés (evaluer.js)."""
import json, sys, os, re, math, collections, warnings
warnings.filterwarnings("ignore")
import numpy as np
from scipy.sparse import csr_matrix
from sklearn.linear_model import LogisticRegression
L = [json.loads(l) for l in open(sys.argv[1], encoding="utf8")]
SANS = {int(x) for x in (sys.argv[2] if len(sys.argv) > 2 else "0").split(",")}
T = [r for r in L if r["p"] not in SANS and not (r["d"] == 0 and r["a"] == 1)]  # hors test ; les cas ambigus sont écartés
df = collections.Counter(x for r in T for x in r["t"])
V = {x: i for i, x in enumerate(sorted(k for k, c in df.items() if c >= 4))}
ip, ix, d = [0], [], []
for r in T:
    n = 1 / math.sqrt(max(4, len(r["t"])))
    for x in r["t"]:
        if x in V: ix.append(V[x]); d.append(n)
    ip.append(len(ix))
X = csr_matrix((d, ix, ip), shape=(len(T), len(V))); y = np.array([r["d"] for r in T])
m = LogisticRegression(C=10, penalty="l1", solver="liblinear", max_iter=500, random_state=0).fit(X, y)
w = {x: round(float(m.coef_[0][i]), 2) for x, i in V.items() if abs(m.coef_[0][i]) >= 0.05}
mod = json.dumps({"b": round(float(m.intercept_[0]), 3), "w": w}, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../index.html"); s = open(p, encoding="utf8").read()
s, n = re.subn(r'(<script type="application/json" id="sl-cadre-mod">).*?(</script>)', lambda k: k[1] + mod + k[2], s, flags=re.S)
assert n == 1; open(p, "w", encoding="utf8").write(s)
print(f"entraîné sur {len(T)} questions, {len(w)} poids, {len(mod)//1024} Ko")
