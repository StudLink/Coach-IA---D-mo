#!/usr/bin/env python3
"""Tient à jour coach/REGISTRE.md : tout ce qui change dans le coach, jour par jour.
  python3 registre.py                      régénère REGISTRE.md (gratuit : aucun appel à l'IA)
  python3 registre.py ajouter "quoi" "effet mesuré" type fichier1,fichier2 [marqueur]
                                           inscrit une modification et donne sa clé, à mettre dans le commit : « Coach : … [M012] »
  python3 registre.py verifier             signale les commits du coach qui ne sont pas inscrits (sort en erreur s'il y en a)
Types : coach (index.html), consignes (PROMPT.md), faits, outil, contrôle, banque."""
import json, os, re, subprocess, sys, datetime, collections
ICI = os.path.dirname(os.path.abspath(__file__)); COACH = os.path.dirname(ICI); RACINE = os.path.dirname(COACH)
MODS = os.path.join(COACH, "registre/modifications.jsonl"); SORTIE = os.path.join(COACH, "REGISTRE.md")
DEPOT = "studlink/coach-ia---d-mo"; URL = f"https://github.com/{DEPOT}"; BR = "coach-entrainement"
SUIVIS = ["index.html", "coach/PROMPT.md", "coach/faits_studlink.md"]
def git(*a):
    r = subprocess.run(["git", "-C", RACINE, *a], capture_output=True, text=True); return r.stdout if r.returncode == 0 else ""
def lire(): return [json.loads(l) for l in open(MODS, encoding="utf8") if l.strip()]
def ecrire(M):
    with open(MODS, "w", encoding="utf8") as o:
        for m in M: o.write(json.dumps(m, ensure_ascii=False) + "\n")
def fr(d): a, m, j = d.split("-"); return f"{j}/{m}/{a}"
def nb(n): return f"{n:,}".replace(",", " ")

def ajouter(a):
    M = lire(); cle = "M%03d" % (max(int(m["cle"][1:]) for m in M) + 1)
    m = {"cle": cle, "date": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d"), "quoi": a[0], "effet": a[1], "fichiers": a[3].split(","), "type": a[2]}
    if len(a) > 4: m["marqueur"] = a[4]
    M.append(m); ecrire(M); generer(); print(cle)

def generer():
    M = lire(); en_ligne = git("show", "origin/main:index.html"); change = False
    for m in M:
        if m["type"] == "coach":
            e = ("en ligne" if m.get("marqueur") and m["marqueur"] in en_ligne else "prêt, pas en ligne") if en_ligne else m.get("etat", "prêt, pas en ligne")
        else: e = m.get("attend") or "en service"
        c = [x for x in git("log", "--format=%h", f"--grep=\\[{m['cle']}\\]", "-20").split() if x not in m.get("commits", [])]
        if e != m.get("etat") or c: m["etat"] = e; m["commits"] = m.get("commits", []) + c; change = True
    if change: ecrire(M)
    I = json.load(open(os.path.join(COACH, "banque/index.json"), encoding="utf8"))
    J = collections.OrderedDict()
    for l in I["lots"]:
        d = l.get("journee_paris_10h30") or l.get("jour_puebla") or l["session"][:10]
        x = J.setdefault(d, {"q": 0, "b": collections.Counter(), "r": [], "l": 0}); x["q"] += l["questions"]; x["b"].update(l["blocs"]); x["l"] += 1
        k = re.search(r"intention reconnue (\d+(?:[.,]\d+)?)", l.get("controles", {}).get("banc", ""))
        if k: x["r"].append((float(k[1].replace(",", ".")), l["questions"]))
    coach = [m for m in M if m["type"] == "coach"]; attente = [m for m in coach if m["etat"] != "en ligne"]
    t = ["# Registre du coach StudLink", "",
         "Tout ce qui change dans le coach est noté ici. Ce fichier est écrit par `coach/outils/registre.py`, à chaque lot et à chaque modification : ne pas le modifier à la main.", "",
         "## En bref", "",
         f"- **{nb(I['total_questions'])} questions** dans la banque, en {len(J)} journées de travail.",
         f"- **{len(coach)} modification{'s' if len(coach) > 1 else ''} du coach lui-même**, dont **{len(attente)} pas encore en ligne**.",
         "- Les questions de la banque ne changent pas le coach toutes seules : seules les lignes « coach » ci-dessous le font.", "",
         "## Modifications", "", "| N° | Date | Type | Ce qui a changé | Effet mesuré | État | Commits |", "|---|---|---|---|---|---|---|"]
    for m in sorted(M, key=lambda m: m["cle"], reverse=True):
        c = " ".join(f"[{x}]({URL}/commit/{x})" for x in m.get("commits", [])) or "au prochain passage"
        e = f"**{m['etat']}**" if m["type"] == "coach" else m["etat"]
        t.append(f"| {m['cle']} | {fr(m['date'])} | {m['type']} | {m['quoi']} | {m['effet']} | {e} | {c} |")
    t += ["", "## Entraînement, jour par jour", "",
          "« Reconnues » : part des nouvelles questions dont le coach actuel comprend l'intention.", "",
          "| Journée | Questions | Regroupées | Sensibles | Détaillées | Lots | Reconnues | Rapport |", "|---|---|---|---|---|---|---|---|"]
    for d, x in sorted(J.items(), reverse=True):
        r = f"{sum(a * b for a, b in x['r']) / sum(b for _, b in x['r']):.0f} %" if x["r"] else "–"
        rap = f"[lire]({URL}/blob/{BR}/coach/rapports/{d}.md)" if os.path.exists(os.path.join(COACH, f"rapports/{d}.md")) else "–"
        t.append(f"| {fr(d)} | {nb(x['q'])} | {nb(x['b']['cluster'])} | {nb(x['b']['sensible'])} | {nb(x['b']['special'])} | {x['l']} | {r} | {rap} |")
    open(SORTIE, "w", encoding="utf8").write("\n".join(t) + "\n")

def verifier():
    connus = {c for m in lire() for c in m.get("commits", [])}; manque = []
    for f in SUIVIS:
        r = subprocess.run(["gh", "api", f"repos/{DEPOT}/commits?sha={BR}&path={f}&per_page=30", "--jq", '.[]|[.sha[0:7],.commit.message]|@json'], capture_output=True, text=True)
        if r.returncode: print("GitHub injoignable :", r.stderr[:120]); sys.exit(2)
        for l in r.stdout.splitlines():
            h, msg = json.loads(l)
            if msg.startswith("Add files via upload"): continue
            if h not in connus and not re.search(r"\[M\d{3}\]", msg): manque.append(f"{h} {f} : {msg.splitlines()[0]}")
    print("\n".join(["Commits non inscrits au registre :"] + manque) if manque else "Registre complet"); sys.exit(1 if manque else 0)

a = sys.argv[1:]
if not a: generer()
elif a[0] == "ajouter" and len(a) >= 5: ajouter(a[1:])
elif a[0] == "verifier": verifier()
else: print(__doc__); sys.exit(1)
