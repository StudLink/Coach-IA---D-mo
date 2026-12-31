#!/usr/bin/env python3
"""Pose une ou plusieurs questions au coach et affiche ses réponses.
  python3 essayer.py "ma question" "une autre"      ou      python3 essayer.py questions.txt sortie.json"""
import json, os, sys, page as PG
a = sys.argv[1:]
if a and os.path.exists(a[0]):
    Q = [l.strip() for l in open(a[0], encoding="utf8") if l.strip()]; R = PG.demander(Q, PG.chemin_page()); json.dump(R, open(a[1] if len(a) > 1 else "reponses.json", "w", encoding="utf8"), ensure_ascii=False, indent=1); print(len(R), "réponses")
else:
    for r in PG.demander(a, PG.chemin_page()): print(f"\n▶ {r['question']}\n[{r['type']} · {r['intention']} · {r['sujet'] or r['formation'] or '-'}{' · aide ' + r['aide'] if r['aide'] else ''}]\n{r['reponse']}")
