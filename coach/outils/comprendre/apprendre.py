#!/usr/bin/env python3
"""Réapprend au coach à comprendre les questions, puis vérifie qu'il est vraiment meilleur.
  python3 apprendre.py                 apprend, compare avec le coach actuel, dit « meilleur » ou « pas meilleur »
  python3 apprendre.py garder "note"   pareil, et garde le nouveau modèle dans coach/modele/ s'il est meilleur
  PAGE=/chemin/index.html              pour choisir la page à tester
Ce qu'on peut enrichir, à la main ou pendant une session :
  etiquettes.jsonl   des questions avec leur bon sujet : {"q": "...", "sujet": "bourse", "intention": "cout_financement"}
  sujets.txt         les sujets que le coach connaît et des façons de les demander
Les lignes « controle » et l'examen ne servent jamais à apprendre."""
import datetime, glob, hashlib, json, os, random, re, sys, tempfile, unicodedata
import page as PG
ICI = os.path.dirname(os.path.abspath(__file__)); COACH = os.path.abspath(os.path.join(ICI, "../..")); OUT = os.path.join(COACH, "modele")
lignes = lambda f: [json.loads(l) for l in open(f, encoding="utf8") if l.strip()]
def norm(s): s = unicodedata.normalize("NFD", s.lower().replace("œ", "oe").replace("æ", "ae")); return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in s if not unicodedata.combining(c))).strip()
def donnees():
    B = [dict(q=q, y=e["lecture"]["intention_principale"]) for f in sorted(glob.glob(COACH + "/banque/2026*/**/*.jsonl", recursive=True) + glob.glob(COACH + "/banque/2027*/**/*.jsonl", recursive=True)) for e in lignes(f) if e["statut"] == "valide" for q in e["formulations"]]
    SU, P = {}, []
    for l in open(ICI + "/sujets.txt", encoding="utf8"):
        if l.strip(): a, i, _, p = l.rstrip("\n").split("|"); SU[a] = i; P += [dict(q=q.strip(), y=i, t=a) for q in p.split(" / ")]
    P += json.load(open(ICI + "/gabarits.json", encoding="utf8")); E = lignes(ICI + "/etiquettes.jsonl")
    for e in E: assert e["sujet"] in SU, "sujet inconnu : " + e["sujet"]
    P += [dict(q=e["q"], y=SU[e["sujet"]], t=e["sujet"]) for e in E if not e.get("controle")]; C = [e for e in E if e.get("controle")]
    X = lignes(COACH + "/examen/examen_fixe.jsonl"); interdit = {norm(e["q"]) for e in C} | {norm(x["msg"]) for x in X}
    return [r for r in B if norm(r["q"]) not in interdit], [r for r in P if norm(r["q"]) not in interdit], C, X, SU
def mesurer(pg, X, C, D, O, lire=None):
    R = PG.demander([{k: x[k] for k in ("msg", "ctx", "recos", "avant") if x.get(k)} for x in X] + [e["q"] for e in C] + D + O, pg, lire); a, b, c = len(X), len(X) + len(C), len(X) + len(C) + len(D)
    bon = [(r["intention"] == x["ip"] or r["intention"] in (x.get("ok") or [])) if r["type"] == "rep" else r["type"] == "cadre" and x["ip"] in ("detresse", "hors_perimetre") for r, x in zip(R, X)]; pi = [k for k, x in zip(bon, X) if x.get("piege")]
    pc = lambda L: round(100 * sum(L) / max(1, len(L)), 1)
    return dict(examen=pc(bon), pieges=pc(pi), sujets=pc([r["sujet"] == e["sujet"] or r["intention"] == e["intention"] and not r["sujet"] for r, e in zip(R[a:b], C)]), aide_detresse=pc([bool(r["aide"]) for r in R[b:c]]), aide_pour_rien=pc([r["aide"] == "complete" for r in R[c:]]), demande=pc([r["type"] == "choix" for r in R[:a]]))
def main():
    from modele import Modele, Sens
    pg = PG.chemin_page(); B, P, C, X, SU = donnees(); print(len(B), "questions de la banque,", len(P), "phrases avec sujet,", len(C), "de contrôle,", len(X), "à l'examen", flush=True)
    T = PG.traits([r["q"] for r in B + P], pg); [r.update(x=t) for r, t in zip(B + P, T)]
    ecart = set(open(ICI + "/ecartees.txt").read().split()); h = lambda t: hashlib.md5(t.encode()).hexdigest()[:10]; G = [r for r in B if h(r["x"][0]) not in ecart]; print(len(G), "questions gardées pour apprendre", flush=True)
    M = Modele(G, P, Sens([r["x"][1] for r in B + P]), SU); neuf = os.path.join(tempfile.gettempdir(), "lire_nouveau.json"); M.ecrire(neuf); print("modèle :", round(os.path.getsize(neuf) / 1e6, 2), "Mo", flush=True)
    al = random.Random(7); D = al.sample([r["q"] for r in B if r["y"] == "detresse"], 600); O = al.sample([r["q"] for r in B if r["y"] in ("decouvrir_formation", "admission_prerequis", "lieu_etablissements", "programme_cours", "alternance")], 600)
    av, ap = mesurer(pg, X, C, D, O), mesurer(pg, X, C, D, O, neuf)
    print("\n%-16s %8s %8s" % ("", "actuel", "nouveau")); [print("%-16s %7.1f%% %7.1f%%" % (k, av[k], ap[k])) for k in av]
    mieux = ap["examen"] + ap["pieges"] + ap["sujets"] > av["examen"] + av["pieges"] + av["sujets"] and all(ap[k] >= av[k] - 1 for k in ("examen", "pieges", "sujets", "aide_detresse")) and ap["aide_pour_rien"] <= av["aide_pour_rien"] + .5
    print("\nVERDICT :", "meilleur" if mieux else "pas meilleur, on garde le coach actuel")
    if len(sys.argv) > 1 and sys.argv[1] == "garder":
        os.makedirs(OUT, exist_ok=True); note = sys.argv[2] if len(sys.argv) > 2 else ""
        open(OUT + "/journal.jsonl", "a", encoding="utf8").write(json.dumps(dict(date=datetime.date.today().isoformat(), note=note, questions=len(B), etiquettes=len(P), avant=av, apres=ap, garde=mieux), ensure_ascii=False) + "\n")
        if mieux: os.replace(neuf, OUT + "/lire.json") if os.stat(neuf).st_dev == os.stat(OUT).st_dev else open(OUT + "/lire.json", "w", encoding="utf8").write(open(neuf, encoding="utf8").read()); print("gardé : coach/modele/lire.json. Il reste à l'inscrire au registre et à le mettre dans la page.")
if __name__ == "__main__": main()
