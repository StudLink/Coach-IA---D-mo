"""Le modèle de lecture : il devine l'intention d'une question (25) et son sujet précis (plus de 100).
   Deux classifieurs linéaires sur les mots, les morceaux de mots et le sens des mots. Aucun appel à une IA."""
import base64, collections, json, os, numpy as np
from scipy.sparse import csr_matrix, hstack, vstack
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
ICI = os.path.dirname(os.path.abspath(__file__)); JETON = r"[^ ]+"; AL = 1.2; NF = 14000; NW = 9000
def _w(**k): return TfidfVectorizer(token_pattern=JETON, ngram_range=(1, 3), sublinear_tf=True, **k)
def _c(**k): return TfidfVectorizer(analyzer="char_wb", ngram_range=(3, 5), sublinear_tf=True, **k)
def _f(**k): return TfidfVectorizer(token_pattern=JETON, use_idf=False, norm=None, **k)
class Mots:
    def __init__(s, vw=None, vc=None, vf=None):
        s.w = _w(vocabulary=vw) if vw else _w(min_df=2); s.c = _c(vocabulary=vc) if vc else _c(min_df=4); s.f = _f(vocabulary=vf) if vf else _f()
    def fit(s, x): return hstack([s.w.fit_transform([a[1] for a in x]), s.c.fit_transform([a[1] for a in x]), .35 * s.f.fit_transform([a[2] for a in x])]).tocsr()
    def tr(s, x): return hstack([s.w.transform([a[1] for a in x]), s.c.transform([a[1] for a in x]), .35 * s.f.transform([a[2] for a in x])]).tocsr()
class Sens:
    """Vecteurs de mots français (spaCy fr_core_news_lg, licence LGPL), réduits à 48 nombres par mot."""
    def __init__(s, textes, N=NW):
        z = np.load(os.path.join(ICI, "vecteurs.npz")); w = str(z["mots"]).split("\n"); c = collections.Counter(t for x in textes for t in set(x.split()))
        dom = [i for i, m in enumerate(w) if c.get(m, 0) >= 2 and len(m) > 1]; vu = set(dom); I = dom + [i for i in range(len(w)) if i not in vu][:max(0, N - len(dom))]
        s.w = [w[i] for i in I]; s.E = z["v"][I].astype("float32") * float(z["q"]); n = len(textes)
        s.idf = np.array([min(np.log((1 + n) / (1 + c.get(m, 0))) + 1, 9) for m in s.w], dtype="float32"); s.i = {m: j for j, m in enumerate(s.w)}
    def tr(s, x):
        O = np.zeros((len(x), s.E.shape[1]), dtype="float32")
        for k, t in enumerate(x):
            J = [s.i[m] for m in t.split() if m in s.i]
            if J: v = (s.E[J] * s.idf[J][:, None]).sum(0); O[k] = v / (np.linalg.norm(v) + 1e-9)
        return O
def poids(y, n, ws, p=.5): c = collections.Counter(y); return np.array([(len(y) / len(c) / c[a]) ** p for a in y]) * np.array([1] * n + [ws] * (len(y) - n))
def proba(d, T=4.0): e = np.exp((d - d.max(1, keepdims=True)) * T); return e / e.sum(1, keepdims=True)
ordre = lambda d: [k for k, _ in sorted(d.items(), key=lambda z: z[1])]
class Modele:
    def __init__(s, banque, phrases, sens, sujets):
        s.E, s.SU = sens, sujets; L = banque + phrases; y = np.array([r["y"] for r in L]); w = poids(y, len(banque), 8); x = [r["x"] for r in L]
        v = Mots(); X = v.fit(x); m = LinearSVC(C=.3).fit(X, y, sample_weight=w); nm = [(a, k) for a, q in (("w", v.w), ("c", v.c), ("f", v.f)) for k in ordre(q.vocabulary_)]
        imp = np.abs(m.coef_).max(0) * np.sqrt(np.asarray(X.multiply(X).mean(0)).ravel()); keep = np.argsort(-imp)[:NF]; sw = {t for r in phrases if r.get("t") for t in r["x"][1].split()}
        s.v = Mots(sorted({nm[i][1] for i in keep if nm[i][0] == "w"} | sw), sorted(nm[i][1] for i in keep if nm[i][0] == "c"), sorted(v.f.vocabulary_)); s.v.fit(x)
        s.m = LinearSVC(C=.3).fit(s.F(L), y, sample_weight=w); s._sujets(banque, phrases)
    def F(s, L): return hstack([s.v.tr([r["x"] for r in L]), csr_matrix(AL * s.E.tr([r["x"][1] for r in L]))]).tocsr()
    def _sujets(s, banque, phrases):
        gen = collections.defaultdict(list); [gen[i].append(k) for k, i in s.SU.items()]; a = [r for r in phrases if r.get("t")]; X0 = s.F(a); y0 = np.array([r["t"] for r in a])
        m = LinearSVC(C=1).fit(X0, y0, sample_weight=poids(y0, 0, 1)); G = [r for r in banque if r["y"] in gen and len(r["x"][0].split()) <= 28]; XG = s.F(G)
        for _ in range(2):
            d = m.decision_function(XG); ci = {c: i for i, c in enumerate(m.classes_)}; lab, con = [], []
            for i, r in enumerate(G):
                c = [k for k in gen[r["y"]] if k in ci]; z = np.array([d[i, ci[k]] for k in c]); o = np.argsort(-z); lab.append(c[o[0]]); con.append((z[o[0]] - (z[o[1]] if len(o) > 1 else z[o[0]] - .5)) if z[o[0]] > -.7 else -1)
            lab, con, I = np.array(lab), np.array(con), []
            for k in sorted(set(lab)): J = np.where((lab == k) & (con > .15))[0]; I += list(J[np.argsort(-con[J])][:50])
            yt = np.concatenate([y0, lab[I]]); m = LinearSVC(C=1).fit(vstack([X0, XG[I]]), yt, sample_weight=np.array([4.] * len(y0) + [1.] * len(I)) * poids(yt, 0, 1))
        s.mt = m
    def lire(s, L):
        X = s.F(L); p = proba(s.m.decision_function(X)); dt = s.mt.decision_function(X); ci = {c: i for i, c in enumerate(s.m.classes_)}
        return p, dt + .25 * np.log(np.array([[r[ci[s.SU[t]]] for t in s.mt.classes_] for r in p]) + .01)
    def ecrire(s, fichier, K=130000):
        """Le modèle en nombres entiers, assez léger pour vivre dans la page."""
        b = lambda a: base64.b64encode(a.tobytes()).decode(); W, C, Fl = ordre(s.v.w.vocabulary_), ordre(s.v.c.vocabulary_), ordre(s.v.f.vocabulary_); nT = len(W) + len(C) + len(Fl); assert nT < 65536
        def dense(A): e = np.abs(A).max(1) / 127; return b(np.round(A / e[:, None]).clip(-127, 127).astype("int8")), [round(float(x), 7) for x in e]
        o = dict(w="\n".join(W), c="\n".join(C), f="\n".join(Fl), iw=b(np.round(s.v.w.idf_ * 4000).astype("<u2")), ic=b(np.round(s.v.c.idf_ * 4000).astype("<u2")), d=s.E.E.shape[1], al=AL, vw=" ".join(s.E.w), vi=b(np.round(s.E.idf * 4000).astype("<u2")),
                 ci=list(s.m.classes_), bi=[round(float(x), 5) for x in s.m.intercept_], ct=list(s.mt.classes_), bt=[round(float(x), 5) for x in s.mt.intercept_])
        q = np.abs(s.E.E).max() / 127; o["ve"] = b(np.round(s.E.E / q).clip(-127, 127).astype("int8")); o["vs"] = float(q); o["mi"], o["si"] = dense(s.m.coef_)
        T = s.mt.coef_[:, :nT].copy(); T[np.abs(T) < np.sort(np.abs(T).ravel())[-K]] = 0; e = np.abs(T).max(1) / 127; idx, val, n = [], [], []
        for r, z in zip(T, e): J = np.where(r != 0)[0]; n.append(len(J)); idx.append(J.astype("<u2")); val.append(np.round(r[J] / z).clip(-127, 127).astype("int8"))
        o["ti"], o["tv"], o["tn"], o["ts"] = b(np.concatenate(idx)), b(np.concatenate(val)), n, [round(float(x), 7) for x in e]; o["tV"], o["tvs"] = dense(s.mt.coef_[:, nT:]); o["tt"] = [s.SU[k] for k in s.mt.classes_]
        json.dump(o, open(fichier, "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
