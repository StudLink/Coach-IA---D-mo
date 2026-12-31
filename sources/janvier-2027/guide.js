/* ================================================================
   StudLink, janvier 2027 : le coach à questions prêtes
   Après les dix questions, l'élève ne tape plus de message libre.
   Il choisit une question. Chaque réponse est calculée à partir des
   fiches, des données Parcoursup et de ses propres réponses.
   ================================================================ */
(function () {
  const G = window.SLG = {};
  const sh = f => v34Short(f);
  const fam = f => FAM[f.fam] || {};
  const pl = (n, s, p) => `${nf(n)} ${n > 1 ? p || s + "s" : s}`;
  const dot = s => { s = String(s || "").trim(); return /[.!?…]$/.test(s) ? s : s + "."; };
  const low = s => lcFirst(String(s || "").trim());
  const FICHE = "fiche StudLink de la formation";
  /* le résumé d'une fiche, terminé proprement quand il est coupé */
  const gist = f => low(v34Gist(f)).replace(/\s*[:;,]?\s*…$/, "…").replace(/\.$/, "");
  const REP = "tes réponses, comparées à la fiche de la formation";
  const OUV = "données ouvertes Parcoursup, session 2026";
  const pack = (text, src, acts, list) => v46Pack({ text: text.replace(/\n{3,}/g, "\n\n").trim(), src: src ? { l: src } : null, acts: acts || [], list });
  const aF = (f, l) => ({ k: "f", id: f.id, l: l || "Voir la fiche" });
  const aG = (l, o) => Object.assign({ k: "gd", l }, o);
  /* l'année de santé : la réforme de la rentrée 2027, déjà vérifiée dans le moteur du coach */
  const sante = f => (f.fam === "SANTEU" || f.id === "kine") && typeof V46_LPS_SHORT === "string" ? "\n\n" + V46_LPS_SHORT : "";
  const RC = () => (D.results && D.results.recos) || [];
  const rang = f => RC().findIndex(r => r.id === f.id);
  const ready = () => { const ev = evidence(); return ev.level === "ok" ? ev : null; };
  const ES = f => window.SLES && SLES.has(f.id) ? [aG("L'essayer dix minutes", { es: f.id })] : [];
  /* une phrase courte par critère, sans répéter le même mot */
  const row = (r, f, ev) => {
    const x = v34RowText(r, f, ev); if (!x || !x.t) return x ? x.l : ""; const s = x.t.replace(/\.$/, "");
    if (r.k === "stages") return r.st === "y" ? "Des stages pendant la formation" : r.st === "p" ? "Quelques stages" : cap(low(s));
    if (r.k === "bac" && r.st === "y") return `Elle est ouverte à ton bac (${bacShort(prof())})`;
    if (["duree", "dom", "t0", "bac", "spe", "region", "alt"].includes(r.k)) return cap(s);
    return `${x.l} : ${low(s)}`;
  };
  const pct = f => { const ev = ready(); if (!ev) return null; const r = RC().find(x => x.id === f.id); return r && r.score != null ? r.score : Math.round(critFor(f, ev).cov * 100); };

  /* ---------- 1. une formation ---------- */
  const Q1 = {
    quoi: ["C'est quoi, concrètement ?", f => {
      const p = (f.prog || []).slice(0, 5);
      return pack(`${dot(f.desc)}\n\nAu programme :\n${p.map(x => "- " + x).join("\n")}\n\nDurée : ${low(f.duree)}\nDiplôme : ${f.niveau}\n${fam(f).lieu ? `Lieu : ${low(fam(f).lieu).replace(/^iUT/, "IUT").replace(/^uFR/, "UFR")}\n` : ""}Rythme : ${low(f.rythme || fam(f).rythme || "")}${sante(f)}`, FICHE, [aF(f)].concat(ES(f)));
    }],
    moi: ["Est-ce que ça me correspond ?", f => {
      const ev = ready(); if (!ev) return pack("Je n'ai pas encore assez de réponses pour te donner un pourcentage sérieux.\n\nReprends les questions que tu as passées, puis redemande-moi.", REP, [aG("Changer mes réponses", { v: "etsi" })]);
      const cf = critFor(f, ev), n = pct(f), k = rang(f), by = s => cf.rows.filter(r => r.st === s).sort((a, b) => b.w - a.w).map(r => row(r, f, ev)).filter(Boolean);
      const y = by("y"), p = by("p"), no = by("n"), u = cf.rows.filter(r => r.st === "u").map(r => low(v34CritL(r)));
      const lead = cf.out.length ? `${sh(f)} ne respecte pas un point important pour toi : ${listFr(cf.out.map(a => low(a.l)))}.` : ev.pct ? `${sh(f)} remplit ${n} % de tes critères.${k >= 0 ? ` C'est ta piste n° ${k + 1}.` : ""}` : `${sh(f)} remplit une partie de tes critères. Je n'affiche pas de pourcentage : il me manque des réponses.`;
      return pack(`${lead}\n${y.length ? `\nÇa colle :\n${y.map(x => "- " + x).join("\n")}\n` : ""}${p.length ? `\nEn partie :\n${p.map(x => "- " + x).join("\n")}\n` : ""}${no.length ? `\nÇa colle moins :\n${no.map(x => "- " + x).join("\n")}\n` : ""}${u.length ? `\nSa fiche ne dit rien sur ${listFr(u)}. À demander aux portes ouvertes.\n` : ""}\nCe pourcentage compare tes réponses et la fiche. Ce n'est pas une chance d'admission.`, REP, [aF(f), aG("Changer une réponse", { v: "etsi" })]);
    }],
    non: ["Qu'est-ce qui pourrait ne pas me plaire ?", f => {
      const ev = ready(), qs = window.SLJV ? SLJV.raisons(f) : [], no = ev ? critFor(f, ev).rows.filter(r => r.st === "n").sort((a, b) => b.w - a.w).map(r => row(r, f, ev)).filter(Boolean) : [];
      return pack(`${sh(f)} : trois points à vérifier avant de dire oui.\n\n${qs.map(x => "- " + x).join("\n")}\n${no.length ? `\nD'après tes réponses, ça colle moins ici :\n${no.map(x => "- " + x).join("\n")}\n` : ""}\nProchaine étape : pose la question qui te gêne le plus à un étudiant de la formation.`, "les points à vérifier pour ce type de formation" + (no.length ? ", et tes réponses" : ""), [aF(f, "Répondre sur la fiche"), aG("Préparer mes questions", { q: "jpo", f: f.id })].concat(ES(f)));
    }],
    rythme: ["C'est dur ? Quel rythme ?", f => {
      const r = localAnswer(`C'est dur ${v46Short(f)} ?`, [f]), x = pk(r);
      if (x && x.text.length > 80 && /rythme|heures|travail|cours/i.test(x.text)) return clean(r);
      return pack(`${dot(f.rythme || fam(f).rythme)}\n\nJe ne mesure pas la difficulté avec un chiffre. Lis les attendus sur la fiche Parcoursup : ils disent ce qui aide à réussir.`, FICHE, [aF(f)]);
    }],
    entrer: ["Comment on y entre ?", f => {
      const ev = evidence(), P = prof(), cf = critFor(f, ev), b = cf.rows.find(r => r.k === "bac"), s = cf.rows.find(r => r.k === "spe"), t = [];
      if (b && P.voie) t.push(b.st === "y" ? "Ton bac fait partie de ceux que la fiche conseille." : b.st === "p" ? "Ton bac peut convenir : regarde les attendus pour en être sûr." : "Ton bac n'est pas parmi ceux que la fiche conseille. Parles-en à ton professeur principal.");
      if (s) t.push(s.st === "y" ? "Tes spécialités sont citées." : s.st === "p" ? "Une partie de tes spécialités est citée." : "La fiche cite d'autres spécialités que les tiennes.");
      return pack(`${dot(f.adm || fam(f).adm || "Sur dossier")}\n${f.bac ? `\nBacs conseillés : ${low(f.bac).replace(/\.$/, "")}\n` : ""}${t.length ? `\nPour toi :\n${t.map(x => "- " + x).join("\n")}\n` : ""}\nÀ regarder : les attendus, et les critères avec leur poids. En 2027, chaque formation doit les afficher sur sa fiche Parcoursup.${sante(f)}`, "fiche StudLink, et annonces du gouvernement du 26 octobre 2026 (Thotis)", [aF(f)]);
    }],
    apres: ["Et après, je fais quoi ?", f => pack(`Des métiers possibles :\n${(f.deb || []).map(x => "- " + x).join("\n")}\n\nEnsuite : ${low(f.apres || fam(f).apres || "")}${sante(f)}`, FICHE, [aF(f)])],
    ou: ["Où est-ce que je peux la faire ?", f => {
      const I = PSF[f.id] || [], P = prof(); if (!I.length) return pack(`${sh(f)} n'a pas de fiche précise dans les données Parcoursup que j'utilise.\n\n${dot(f.adm || fam(f).adm)}`, FICHE, [aF(f)]);
      const v = typeof v46Ville === "function" ? v46Ville() : null, A = agg(f.id), reg = v ? v.reg : P.reg, R = reg !== "" && reg != null ? agg(f.id, reg) : null, by = {};
      I.filter(i => !R || !R.e || PS_E[PS[i][1]][3] === +reg).forEach(i => { const e = PS_E[PS[i][1]], c = e[1].replace(/ \d+e? Arrondissement$/i, ""); (by[c] = by[c] || new Set()).add(PS[i][1]); });
      const L = Object.entries(by).map(([c, s]) => [c, s.size]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])), top = L.slice(0, 6), rl = R ? enLieu(PS_R[+reg]) : "";
      const lead = R ? (R.e ? `${sh(f)} : ${pl(R.e, "établissement")} ${rl}.` : `${sh(f)} : aucun établissement ${rl}. Il faudrait changer de région.`) : `${sh(f)} : ${pl(A.e, "établissement")} en France.`;
      return pack(`${lead}\n\n${R && !R.e ? "Les villes où il y en a le plus" : L.length > 6 ? "Les villes où il y en a le plus" : "Les villes"} :\n${top.map(([c, n]) => `- ${c}${n > 1 ? ` : ${n} établissements` : ""}`).join("\n")}\n${R ? `\nEn France : ${pl(A.e, "établissement")}` : ""}${A.app ? `\nEn apprentissage : ${pl(R && R.e ? R.app : A.app, "établissement")}${R && R.e ? " " + rl : ""}` : ""}`, OUV, [aG("Voir sur la carte", { map: f.id }), aF(f)]);
    }],
    cout: ["Combien ça coûte ?", f => { const X = v46Ctx(); X.f = f.id; D.coach.ctxF = f.id; const r = localAnswer(`Combien coûte ${f.nom} ?`, [f]); return clean(r, [aG("C'est quoi une bourse ?", { p: "bourse" })]); }],
    alt: ["Je peux la faire en alternance ?", f => {
      const A = agg(f.id), P = prof(), R = P.reg !== "" ? agg(f.id, P.reg) : null, n = A.app || 0;
      const t = n ? `Oui. ${cap(pl(n, "établissement la propose", "établissements la proposent"))} en apprentissage en France${R && R.e ? `, dont ${nf(R.app)} ${enLieu(P.regL)}` : ""}.` : f.alt ? "Sa fiche dit que c'est possible, mais je ne trouve aucun établissement en apprentissage dans les données Parcoursup 2026. Demande directement aux établissements." : "Je ne trouve pas d'alternance pour cette formation, ni sur sa fiche ni dans les données Parcoursup 2026.";
      return pack(`${t}\n\nEn alternance, tu partages ton temps entre les cours et une entreprise qui te paie. C'est à toi de trouver l'entreprise : commence tôt.`, OUV, [aG("Trouver une alternance", { p: "trouver_alt" }), aF(f)]);
    }],
    proche: ["Quelles formations lui ressemblent ?", f => {
      const ev = evidence(), L = F.filter(g => g.id !== f.id && !g.partner && !g.ai && g.dom.includes(f.dom[0]) && v34Elig(g, ev, null)).map(g => [g, simF(f, g) + (g.dom[0] === f.dom[0] ? .2 : 0) + (g.fam !== f.fam ? .04 : 0)]).sort((a, b) => b[1] - a[1]);
      const out = [], fams = {}; L.forEach(([g]) => { if (out.length < 4 && (fams[g.fam] || 0) < 2) { out.push(g); fams[g.fam] = (fams[g.fam] || 0) + 1; } });
      if (!out.length) return pack(`${sh(f)} : je ne trouve pas de formation vraiment proche pour ton profil.`, FICHE, [aF(f)]);
      return pack(`${sh(f)} : voici les formations les plus proches, par leur contenu et leur façon d'enseigner.\n\n${out.map(g => `- ${sh(g)} (${v34DurS(g)}) : ${gist(g)}`).join("\n")}\n\nProchaine étape : compare-la avec celle qui t'attire le plus.`, FICHE, [aG(`Comparer avec ${sh(out[0])}`, { cmp: f.id + "," + out[0].id })], out.slice(0, 3).map(g => ({ f: g.id })));
    }],
    jpo: ["Quoi demander aux portes ouvertes ?", f => {
      const ev = evidence(), rows = critFor(f, ev).rows, T = { stages: "Combien de semaines de stage, et qui les trouve ?", alt: "L'alternance est-elle possible, et à partir de quelle année ?", apprendre: "Combien d'élèves par groupe, et combien d'heures de pratique par semaine ?", cadre: "Qui m'aide si je décroche ?", intl: "Combien d'étudiants sont partis à l'étranger l'an dernier ?", assis: "Quelle part de la semaine se passe hors d'une salle de cours ?", routine: "Qu'est-ce qui change d'une année à l'autre ?" };
      const me1 = rows.filter(r => ["u", "n", "p"].includes(r.st) && T[r.k]).sort((a, b) => (b.st === "u") - (a.st === "u") || b.w - a.w).slice(0, 2).map(r => T[r.k]);
      const ec = f.fam === "ECOLE" || /priv/i.test(f.statut || ""), base = ["À quoi ressemble une semaine normale, examens compris ?", "Que font les étudiants sortis l'an dernier ?", "Qu'est-ce que vous auriez aimé savoir avant d'entrer ?"];
      if (ec) base.splice(1, 0, "Quel est le prix total, année par année, par écrit ?", "Quel diplôme j'aurai à la fin, et est-il reconnu par l'État ?");
      const L = [...new Set(me1.concat(base))].slice(0, 6);
      return pack(`Pose ces questions à un étudiant, pas seulement à l'équipe :\n${L.map(x => "- " + x).join("\n")}\n${me1.length ? `\n${me1.length > 1 ? "Les deux premières viennent" : "La première vient"} de tes réponses : c'est ce que la fiche ne dit pas clairement pour toi.\n` : ""}\nProchaine étape : note les réponses le jour même, elles t'aideront à choisir.`, me1.length ? REP : FICHE, ec ? [aG("Vérifier une école", { v: "verif" })] : [aG("C'est quand ?", { p: "jpo_quand" })]);
    }]
  };
  /* une réponse du moteur : son texte, ses sources, sans les questions de suite (les questions sont toujours en bas) */
  function pk(r) { const k = String(r).indexOf(V46_MARK); if (k < 0) return { text: String(r), x: null }; let x = null; try { x = JSON.parse(r.slice(k + V46_MARK.length)); } catch (e) { } return { text: r.slice(0, k), x }; }
  function clean(r, acts) { const o = pk(r); const tx = o.text.replace(/, ou demande-moi de comparer deux formations précises/, ", ou compare deux formations ici, dans « Comparer »").replace(/\n*(Prochaine étape : [^\n]*(demande-moi|dis-moi)[^\n]*|Pour le chiffre d'un établissement, dis-moi[^\n]*)/g, ""); return pack(tx, null, ((o.x && o.x.a) || []).filter(a => a.k !== "send").concat(acts || [])).replace('"s":null', `"s":${JSON.stringify((o.x && o.x.s) || null)}`); }

  /* ---------- 2. comparer ---------- */
  const mot = f => ({ BTS: "lycée ou école", BTSA: "lycée agricole", BUT: "IUT", LIC: "université", CPGE: "lycée" })[f.fam] || low(fam(f).lieu || "école");
  const Q2 = {
    diff: ["Qu'est-ce qui change ?", (a, b) => {
      const A = agg(a.id), B = agg(b.id), L = [], add = (l, x, y) => L.push(x === y ? null : `${l} : ${x} / ${y}`), same = [];
      const c = (l, x, y) => { if (x === y) same.push(`${low(l)} (${x})`); else L.push(`${l} : ${x}, contre ${y}`); };
      c("Durée", v34DurS(a), v34DurS(b)); c("Lieu", mot(a), mot(b)); c("Diplôme", a.niveau, b.niveau);
      c("Alternance", A.app || a.alt ? "possible" : "non indiquée", B.app || b.alt ? "possible" : "non indiquée");
      if (A.e && B.e) L.push(`Établissements : ${nf(A.e)}, contre ${nf(B.e)}`);
      const w = s => norm(s).split(/[^a-z0-9]+/).filter(x => x.length > 4), wa = new Set((a.prog || []).flatMap(w)), wb = new Set((b.prog || []).flatMap(w));
      const only = (p, o) => (p || []).filter(x => !w(x).some(y => o.has(y))).slice(0, 3), oa = only(a.prog, wb), ob = only(b.prog, wa);
      return pack(`${sh(a)} : ${dot(gist(a))}\n${sh(b)} : ${dot(gist(b))}\n\nCe qui change, d'abord pour ${sh(a)}, puis pour ${sh(b)} :\n${L.map(x => "- " + x).join("\n")}\n${same.length ? `\nPareil pour les deux : ${listFr(same)}.\n` : ""}${oa.length ? `\nCité seulement sur la fiche ${sh(a)} :\n${oa.map(x => "- " + x).join("\n")}\n` : ""}${ob.length ? `\nCité seulement sur la fiche ${sh(b)} :\n${ob.map(x => "- " + x).join("\n")}` : ""}`, FICHE + " et " + OUV, [aG("Voir le tableau complet", { tab: a.id + "," + b.id })], [{ f: a.id }, { f: b.id }]);
    }],
    moi: ["Laquelle me correspond le plus ?", (a, b) => {
      const ev = ready(); if (!ev) return pack("Je n'ai pas encore assez de réponses pour les départager. Reprends les questions que tu as passées, puis redemande-moi.", REP, [aG("Changer mes réponses", { v: "etsi" })]);
      const ca = critFor(a, ev), cb = critFor(b, ev), pa = pct(a), pb = pct(b), up = [], dn = [];
      ca.rows.forEach(r => { const s = cb.rows.find(x => x.k === r.k); if (!s || r.st === "u" || s.st === "u") return; const d = r.w * (r.m - s.m); if (Math.abs(r.m - s.m) >= .15) (d > 0 ? up : dn).push([Math.abs(d), r, s]); });
      const say = (l, f, i) => l.sort((x, y) => y[0] - x[0]).slice(0, 4).map(x => { const r = x[i], o = x[3 - i]; return "- " + (r.st === "y" ? row(r, f, ev) : `${v34CritL(r)} : ça colle ${r.m >= .45 ? "en partie" : "un peu mieux"}${o.st === "n" ? `, alors que non pour ${sh(f === a ? b : a)}` : ""}`); });
      const w = pa === pb ? null : pa > pb ? a : b, l = w === a ? b : a, plus = w === a ? up : dn, minus = w === a ? dn : up, i = w === a ? 1 : 2, j = w === a ? 2 : 1;
      const out = [[a, ca], [b, cb]].filter(([, c]) => c.out.length).map(([f, c]) => `${sh(f)} contient ce que tu veux éviter : ${listFr(c.out.map(x => low(x.l)))}.`);
      if (!w) return pack(`Égalité : elles remplissent toutes les deux ${pa} % de tes critères.\n${out.length ? "\n" + out.join("\n") + "\n" : ""}${up.length ? `\nMieux avec ${sh(a)} :\n${say(up, a, 1).join("\n")}\n` : ""}${dn.length ? `\nMieux avec ${sh(b)} :\n${say(dn, b, 2).join("\n")}\n` : ""}\nTes réponses ne suffisent pas à trancher. Va voir les deux, ou change une réponse pour voir ce qui bouge.`, REP, [aG("Changer une réponse", { v: "etsi" })]);
      return pack(`D'après tes réponses, plutôt ${sh(w)} : ${Math.max(pa, pb)} % de tes critères, contre ${Math.min(pa, pb)} % pour ${sh(l)}.${Math.max(pa, pb) < 50 ? " Mais aucune des deux ne correspond vraiment à ce que tu cherches." : ""}\n${out.length ? "\n" + out.join("\n") + "\n" : ""}${plus.length ? `\nCe qui fait la différence :\n${say(plus, w, i).join("\n")}\n` : ""}${minus.length ? `\nMais ${sh(l)} fait mieux ici :\n${say(minus, l, j).join("\n")}\n` : ""}\n${Math.abs(pa - pb) <= 5 ? "L'écart est petit : ne choisis pas seulement avec ce chiffre." : "Ce pourcentage compare tes réponses et les fiches. Ce n'est pas une chance d'admission."}`, REP, [aG("Changer une réponse", { v: "etsi" })], [{ f: w.id }]);
    }],
    apres: ["Laquelle ouvre quelles portes ?", (a, b) => {
      const s = f => `${sh(f)}, les métiers cités :\n${(f.deb || []).slice(0, 4).map(x => "- " + x).join("\n")}\nEnsuite : ${low(f.apres || fam(f).apres || "")}`;
      const com = (a.deb || []).filter(x => (b.deb || []).some(y => norm(y) === norm(x)));
      return pack(`${com.length ? `Elles mènent toutes les deux à : ${low(listFr(com))}.` : "Elles ne mènent pas aux mêmes métiers, d'après leurs fiches."}\n\n${s(a)}\n\n${s(b)}`, FICHE, [aF(a, "Fiche " + sh(a)), aF(b, "Fiche " + sh(b))]);
    }],
    ou: ["Laquelle est près de chez moi ?", (a, b) => {
      const v = typeof v46Ville === "function" ? v46Ville() : null, reg = v ? v.reg : prof().reg; if (reg === "" || reg == null) return pack("Je ne connais pas ta région.\n\nAjoute-la dans « Mon profil », puis redemande-moi.", null, [aG("Ouvrir mon profil", { v: "account" })]);
      const A = agg(a.id, reg), B = agg(b.id, reg), l = enLieu(PS_R[+reg]), t = (f, x) => x.e ? `${sh(f)} : ${pl(x.e, "établissement")} ${l}${x.app ? `, dont ${nf(x.app)} en apprentissage` : ""}` : `${sh(f)} : aucun établissement ${l}`;
      return pack(`${A.e === B.e ? `Autant l'une que l'autre ${l}.` : `Plutôt ${sh(A.e > B.e ? a : b)} : elle est plus présente ${l}.`}\n\n- ${t(a, A)}\n- ${t(b, B)}`, OUV, [aG(`Carte ${sh(a)}`, { map: a.id }), aG(`Carte ${sh(b)}`, { map: b.id })]);
    }]
  };

  /* ---------- 3. mes résultats ---------- */
  /* le classement si un critère comptait moins : on refait le calcul sans lui */
  const sans = (cf, k) => { let W = 0, S = 0; cf.rows.forEach(r => { if (r.k === k) return; W += r.w; S += r.w * r.m; }); return W ? Math.round(S / W * 100) : 0; };
  G.pourquoiPas = f => {
    const ev = ready(), k = rang(f), P = prof(); if (!ev) return Q1.moi[1](f);
    if (k >= 0) return pack(`${sh(f)} est déjà dans tes pistes, à la place n° ${k + 1}.\n\nDemande-moi pourquoi elle te correspond, ou ce qui pourrait ne pas te plaire.`, REP, [aG("Pourquoi elle me correspond", { q: "moi", f: f.id }), aF(f)]);
    const R = ev.wants.length ? v34Rel(f, ev) : null, cf = critFor(f, ev), n = Math.round(cf.cov * 100), top = RC()[0], t = top && getF(top.id), T = top && top.score;
    const L = [];
    if (cf.out.length) L.push(`Tu m'as dit vouloir éviter ça : ${listFr(cf.out.map(a => low(a.l)))}. Je l'ai donc mise de côté.`);
    else if (!v34Elig(f, ev, R)) L.push(f.fam === "MC" ? "Elle s'adresse surtout aux bacs professionnels du même domaine." : V34_ONLYROUTE.has(f.id) ? "On n'y entre pas directement après le bac : il faut passer par une autre formation." : ONLY_IF_ASKED.has(f.id) || V34_UNIFORM.has(f.id) ? "Je ne la propose que si tu en parles, parce qu'elle demande un choix très précis." : `Elle ne correspond pas à ton bac (${bacShort(P)}).`);
    const bad = cf.rows.filter(r => r.st !== "y" && r.st !== "u").sort((a, b) => b.w * (1 - b.m) - a.w * (1 - a.m)), good = cf.rows.filter(r => r.st === "y").sort((a, b) => b.w - a.w).slice(0, 3);
    const lev = bad.map(r => [r, sans(cf, r.k)]).filter(x => x[1] > n && !["bac", "spe"].includes(x[0].k)).sort((a, b) => b[1] - a[1])[0];
    return pack(`${ev.pct ? `${sh(f)} remplit ${n} % de tes critères.${T != null && t ? ` Ta première piste, ${sh(t)}, en remplit ${T} %.` : ""}` : `${sh(f)} arrive derrière tes autres pistes.`}\n${L.length ? "\n" + L.join("\n") + "\n" : ""}${bad.length ? `\nCe qui la fait descendre :\n${bad.slice(0, 4).map(r => "- " + row(r, f, ev)).join("\n")}\n` : ""}${good.length ? `\nCe qui colle quand même :\n${good.map(r => "- " + row(r, f, ev)).join("\n")}\n` : ""}${lev && ev.pct ? `\nPour qu'elle remonte : si « ${low(v34CritL(lev[0]))} » ne comptait plus pour toi, elle passerait de ${n} % à ${lev[1]} %.\n` : ""}\nSi elle t'attire, garde-la quand même : c'est toi qui choisis.`, REP, [aF(f), aG("Changer une réponse", { v: "etsi" })]);
  };
  const Q3 = {
    pct: ["Pourquoi ces pourcentages ?", () => {
      const ev = ready(), r = RC()[0], f = r && getF(r.id); if (!ev || !f) return pack("Je n'ai pas encore assez de réponses pour afficher des pourcentages. Reprends les questions que tu as passées.", REP, [aG("Changer mes réponses", { v: "etsi" })]);
      const cf = critFor(f, ev), W = cf.rows.reduce((s, x) => s + x.w, 0), L = [...cf.rows].sort((a, b) => b.w - a.w).slice(0, 5);
      return pack(`Je compare chaque fiche à tes réponses, critère par critère. Les critères n'ont pas tous le même poids.\n\nPour toi, voici ce qui compte le plus :\n${L.map(x => `- ${v34CritL(x)} : ${Math.round(x.w / W * 100)} % de la note`).join("\n")}\n\n${sh(f)} arrive en tête : elle remplit ${cf.rows.filter(x => x.st === "y").length} critères sur ${cf.rows.length}${cf.nu ? `, et sa fiche ne dit rien sur ${cf.nu}` : ""}.\n\nCe n'est jamais une chance d'admission. Et une école qui paie StudLink ne gagne aucun point.`, "le calcul de StudLink, le même pour tous", [aG("Comment le coach classe", { v: "methode" }), aG("Voir mon analyse", { v: "analyse" })]);
    }],
    bouge: ["Qu'est-ce qui changerait mon classement ?", () => {
      const ev = ready(), B = RC().slice(0, 5).map(r => r.id); if (!ev || !B.length) return Q3.pct[1]();
      const out = []; v35Qs().forEach(({ a, q, i }) => {
        if (a.skip || ["scol"].includes(q.id)) return; const W = v35WhatIf({ [i]: [] }); if (!W || !W.r || W.r.level !== "ok") return;
        const N = W.rows.slice(0, 5).map(x => x.id), neu = N.filter(id => !B.includes(id)); if (N[0] === B[0] && !neu.length) return;
        out.push([(N[0] !== B[0] ? 5 : 0) + neu.length, typeof v32QLabel === "function" ? v32QLabel(q) : q.t, a.label, N[0] !== B[0] ? getF(N[0]) : null, neu.map(getF).filter(Boolean)]);
      });
      out.sort((x, y) => y[0] - x[0]);
      if (!out.length) return pack("Ton classement est solide : même en enlevant une de tes réponses, ton top 5 reste le même.\n\nProchaine étape : va voir ta première piste en vrai, aux portes ouvertes.", REP, [aG("Essayer quand même", { v: "etsi" })]);
      return pack(`J'ai refait le calcul en enlevant tes réponses une par une. Voici celles qui pèsent le plus :\n${out.slice(0, 3).map(x => `- Sans « ${x[2].split(" · ")[0]} » : ${x[3] ? `${sh(x[3])} passerait en tête` : `${listFr(x[4].slice(0, 2).map(sh))} ${x[4].length > 1 ? "entreraient" : "entrerait"} dans ton top 5`}`).join("\n")}\n\nSi l'une de ces réponses n'est pas sûre, prends le temps d'y revenir : c'est elle qui décide.`, "ton classement, recalculé sans chaque réponse", [aG("Changer une réponse", { v: "etsi" })]);
    }],
    aucune: ["Aucune piste ne me plaît", () => pack("C'est utile à savoir, et ça arrive souvent. Trois façons d'avancer :\n- Fais le test à l'aveugle : tu choisis des situations sans voir le nom de la formation.\n- Change une réponse : tu vois tout de suite ce qui bouge.\n- Demande-moi « Pourquoi pas ? » sur une formation à laquelle tu penses.\n\nSi rien ne va, parles-en à ton professeur principal ou au psychologue de l'Éducation nationale de ton lycée. C'est gratuit, et c'est leur métier.", null, [aG("Faire le test à l'aveugle", { v: "aveugle" }), aG("Changer une réponse", { v: "etsi" })])],
    parents: ["Comment en parler à mes parents ?", () => {
      const r = RC()[0], f = r && getF(r.id), ev = evidence(); if (!f) return Q3.aucune[1]();
      const y = critFor(f, ev).rows.filter(x => x.st === "y" && !["t0", "dom", "bac", "spe"].includes(x.k)).sort((a, b) => b.w - a.w).map(x => v34Say(x, f, 1)).filter(Boolean).slice(0, 2).map(x => x.replace(/comme tu le voulais/, "comme je le voulais").replace(/que tu as préférée/, "que j'ai préférée"));
      return pack(`Commence par ce que tu cherches, pas par le nom de la formation.\n\nTu peux dire :\n- « Je m'intéresse à une formation : ${sh(f)}. ${dot(cap(gist(f)))} »\n${y.length ? `- « Ce qui me plaît : ${listFr(y)}. »\n` : ""}- « ${cap(low(f.apres || fam(f).apres || "")).split(". ")[0].replace(/\.$/, "").replace(/^Tu peux/, "Après, je peux").replace(/^Si tu/, "Si je")}. »\n- « J'aimerais qu'on aille voir ensemble une journée portes ouvertes. »\n\nProchaine étape : envoie-leur ton résumé. Il ne contient ni ton prénom ni tes réponses.`, REP, [aG("Préparer le résumé", { v: "parents" })]);
    }],
    semaine: ["Je fais quoi cette semaine ?", () => {
      const j = isoOf(new Date()), c = prof().classe || "", r = RC()[0], n = r && getF(r.id) ? sh(getF(r.id)) : "ta première piste", k = D.favs.length;
      const garde = k >= 3 ? "Relis les formations que tu as gardées. Enlève celles que tu ne choisirais pas aujourd'hui." : "Garde trois formations avec le cœur, même si tu hésites encore.";
      const L = c === "Seconde" ? [garde, `Regarde quelles spécialités sont citées sur la fiche ${n}. Tu les choisis cette année.`, "Parles-en à ton professeur principal avant le conseil de classe du deuxième trimestre."]
        : c === "Première" ? [garde, `Regarde quelles spécialités sont citées sur la fiche ${n}, avant de choisir celle que tu arrêtes.`, "Cherche une journée d'immersion ou des portes ouvertes, pour voir un vrai cours."]
        : j < "2027-01-18" ? [garde, `Cherche la date des portes ouvertes pour ${n}, et note-la dans ton agenda.`, "Prépare deux questions à poser à un étudiant. Les vœux ouvrent le 18 janvier."]
        : j <= "2027-03-11" ? ["Ajoute tes premiers vœux sur Parcoursup. Tu peux encore les changer jusqu'au 11 mars.", `Lis les attendus et les critères affichés pour ${n}.`, "Va voir une formation en vrai avant de finir ta liste."]
        : j <= "2027-04-01" ? ["Vérifie que chaque dossier est complet.", "Confirme chaque vœu avant le 1er avril. Un vœu non confirmé n'est pas examiné.", "Demande à quelqu'un de relire ton dossier avec toi."]
        : j < "2027-06-01" ? ["Classe tes vœux dans ta tête : lequel choisirais-tu si tout était oui ?", "Fais ta demande de bourse et de logement avant le 31 mai.", "Prévois une deuxième solution qui te plaît vraiment."]
        : ["Regarde Parcoursup chaque jour, et réponds avant la date limite.", "Si tu n'as pas de réponse qui te convient, regarde la phase complémentaire.", "Parles-en à ton lycée : on peut t'aider, même en été."];
      return pack(`Trois choses à faire, dans l'ordre.\n\n${L.map((s, i) => `${i + 1}. ${s}`).join("\n")}`, j < "2027-09-01" && !["Seconde", "Première"].includes(c) ? "calendrier Parcoursup 2027" : "ta classe et tes pistes", [aG("Voir ma feuille de route", { v: "road" })]);
    }]
  };

  /* ---------- 4. les questions pratiques : des réponses déjà vérifiées, avec leur source ---------- */
  const P4 = {
    "Parcoursup": { dates: "Quand faire mes vœux ?", combien: "Combien de vœux je peux faire ?", sous: "C'est quoi un sous-vœu ?", motive: "Comment écrire ma lettre de motivation ?", changer: "Je peux changer d'avis après mes vœux ?", refus: "Et si je suis refusé partout ?", voit: ["Les formations voient mes autres vœux ?", "Mon lycée voit mes vœux ?"], y28: ["Que devient Parcoursup en 2028 ?", null] },
    "Diplômes": { btsbut: ["BTS ou BUT ?", "C'est quoi la différence entre un BTS et un BUT ?"], prive: "Public ou privé ?", reconnu: "Comment savoir si un diplôme est reconnu ?", alt: "C'est quoi l'alternance ?", trouver_alt: "Comment trouver une alternance ?", jpo_quand: "C'est quand les portes ouvertes ?", reo: ["Et si je me trompe ?", "Et si je me suis trompé, je peux me réorienter ?"], cesure: "C'est quoi une année de césure ?" },
    "Argent et vie": { bourse: "C'est quoi une bourse ?", echelon: ["Combien touche un boursier ?", "Combien par échelon ?"], cout: ["Combien coûtent les études ?", "Combien coûte une licence ?"], logement: "Comment avoir un logement étudiant ?", apl: "C'est quoi l'APL ?", mal: ["Ça ne va pas, à qui parler ?", null], qui: ["Ma question n'est pas là", null] }
  };
  const lab4 = {}; Object.values(P4).forEach(g => Object.entries(g).forEach(([k, v]) => { lab4[k] = Array.isArray(v) ? v : [v, v]; }));
  G.pratique = k => {
    if (k === "y28") return pack("Parcoursup sera remplacé pour la campagne 2028. On ne connaît encore ni le nom ni les règles du futur outil.\n\nCe qu'on sait :\n- En 2027, rien ne change pour les dates : les vœux ouvrent le 18 janvier et ferment le 11 mars.\n- Les élèves de Première et de Seconde de cette année seront les premiers concernés.\n- Un projet de loi est annoncé pour janvier 2027.\n\nTon travail d'aujourd'hui ne sera pas perdu. Savoir ce que tu aimes te servira avec n'importe quel outil.", "annonces du gouvernement des 26 octobre et 7 décembre 2026 (Thotis)", [aG("Ce qui change", { v: "reforme" })]);
    if (k === "mal") { let t = ""; try { t = cadreAide("diffus", cadreQui("")).replace(/^[^\n]*/, "Merci de me le dire. Je suis un coach d'orientation : je ne peux pas t'aider sur ça. Mais des personnes formées peuvent t'écouter, gratuitement."); } catch (e) { } return t || pack("Si ça ne va pas, parles-en à un adulte de confiance. Tu peux appeler le 3114, gratuit, jour et nuit. En danger immédiat : le 15 ou le 112.", null); }
    if (k === "qui") { const noel = isoOf(new Date()) < "2027-01-04"; return pack(`Je préfère te renvoyer vers quelqu'un plutôt que d'inventer.\n\n- Ton professeur principal, pour ton dossier.\n- Le psychologue de l'Éducation nationale de ton lycée, ou un CIO : c'est gratuit.\n- Mon orientation en ligne, le service gratuit de l'Onisep : au 01 77 77 12 25, par tchat ou par mail. Du lundi au jeudi de 10 h à 19 h, le vendredi de 10 h à 17 h.${noel ? "\n\nEn ce moment, leur tchat et leur téléphone sont fermés pour les vacances. Ils reprennent le 4 janvier 2027." : ""}`, "Onisep, Mon orientation en ligne (28 décembre 2026)", [{ k: "url", u: "https://www.onisep.fr/mon-orientation-en-ligne", l: "Ouvrir le site de l'Onisep" }, aG("Dire à l'équipe ce qui manque", { v: "avis" })]); }
    try { D.coach.ctxF = null; const X = v46Ctx(); X.f = null; } catch (e) { }
    return clean(localAnswer(lab4[k][1], []));
  };

  /* ---------- poser une question ---------- */
  const st = () => UI.gd || (UI.gd = { tab: "f", open: true, f: null, a: null, b: null });
  const cur1 = () => { const s = st(), r = RC(); return getF(s.f) || getF(D.coach.ctxF) || (r[0] && getF(r[0].id)) || getF(D.favs[0]) || F.find(f => !f.partner); };
  const cur2 = () => { const s = st(), r = RC().map(x => x.id), a = getF(s.a) || getF(r[0]) || cur1(), b = getF(s.b) && s.b !== a.id ? getF(s.b) : getF(r.find(x => x !== a.id)) || F.find(f => f.id !== a.id && !f.partner && f.dom[0] === a.dom[0]); return [a, b]; };
  G.label = (q, f, a, b) => q === "pp" ? `Pourquoi pas ${sh(f)} ?` : Q1[q] && f ? `${sh(f)} : ${low(Q1[q][0]).replace(/^c'est/, "c'est")}` : a ? `${sh(a)} ou ${sh(b)} : ${low(Q2[q][0])}` : Q3[q] ? Q3[q][0] : lab4[q] ? lab4[q][0] : "";
  /* la réponse seule, sans l'afficher : sert aussi aux contrôles automatiques */
  G.rep = o => o.p ? G.pratique(o.p) : o.q === "pp" ? G.pourquoiPas(getF(o.f)) : o.a ? Q2[o.q][1](getF(o.a), getF(o.b)) : o.f ? Q1[o.q][1](getF(o.f)) : Q3[o.q][1]();
  G.Q = { Q1, Q2, Q3, P4 };
  G.ask = o => {
    const c = D.coach; if (UI.busy || c.typing) return;
    if (!c.done) { UI.tab = "coach"; UI.stack = []; save(); render(); toast(c.need ? "Ton coach a d'abord besoin de quelques réponses." : "Termine d'abord les dix questions : ton coach pourra ensuite te répondre."); return; }
    const s = st(); if (o.f) { s.f = o.f; c.ctxF = o.f; s.tab = o.q === "pp" ? "r" : "f"; } if (o.a) { s.a = o.a; s.b = o.b; s.tab = "c"; } if (o.p) s.tab = "p";
    s.open = false; s.last = o;
    if (UI.tab !== "coach" || UI.stack.length) { UI.tab = "coach"; UI.stack = []; }
    addMsg(c.msgs, { from: "me", text: o.p ? lab4[o.p][0] : G.label(o.q, getF(o.f), getF(o.a), getF(o.b)) });
    c.typing = true; renderCoach();
    setTimeout(() => {
      let t; try { t = G.rep(o); } catch (e) { t = "Je n'arrive pas à répondre à cette question pour l'instant. Choisis-en une autre, ou ouvre la fiche de la formation."; try { console.error("guide", e); } catch (x) { } }
      c.typing = null; addMsg(c.msgs, { from: "coach", text: t, after: 1 }); renderCoach();
      try { v35Count(o.p ? "question_parcoursup" : o.a ? "question_contenu" : "question_formation"); } catch (e) { }
      setTimeout(G.scroll, 60);
    }, calm() ? 60 : 420);
  };
  /* on place la question en haut de l'écran : la réponse se lit depuis le début */
  G.scroll = () => { const m = [...document.querySelectorAll("#main .msg.out")].pop(); if (m) m.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }); };

  /* ---------- le panneau de questions ---------- */
  const TABS = [["f", "Formation"], ["c", "Comparer"], ["r", "Résultats"], ["p", "Pratique"]];
  const chip = (l, o) => `<button type="button" class="gd-q" data-gd="ask" ${Object.entries(o).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${esc(l)}</button>`;
  const pick = (f, k, l) => `<button type="button" class="gd-pick" data-gd="pick" data-k="${k}" aria-label="${l} : ${esc(f.nom)}. Changer"><b>${esc(sh(f))}</b>${I.chevd}</button>`;
  const NEXT = { quoi: ["moi", "non", "ou"], moi: ["non", "apres", "proche"], non: ["jpo", "proche", "moi"], rythme: ["non", "moi", "apres"], entrer: ["ou", "jpo", "cout"], apres: ["proche", "entrer", "moi"], ou: ["cout", "alt", "jpo"], cout: ["alt", "ou", "jpo"], alt: ["ou", "cout", "apres"], proche: ["moi", "non", "quoi"], jpo: ["non", "ou", "cout"] };
  G.dock = () => {
    const s = st(), f = cur1(), l = s.last;
    if (!s.open && l) {
      let n = "";
      if (l.f && l.q !== "pp" && NEXT[l.q]) n = NEXT[l.q].map(q => chip(Q1[q][0], { q, f: l.f })).join("");
      else if (l.q === "pp") n = chip(Q1.quoi[0], { q: "quoi", f: l.f }) + chip(Q1.non[0], { q: "non", f: l.f });
      else if (l.a) n = Object.keys(Q2).filter(q => q !== l.q).slice(0, 3).map(q => chip(Q2[q][0], { q, a: l.a, b: l.b })).join("");
      else if (l.p) { const g = Object.values(P4).find(x => x[l.p]) || {}; n = Object.keys(g).filter(k => k !== l.p).slice(0, 4).map(k => chip(lab4[k][0], { p: k })).join(""); }
      else n = Object.keys(Q3).filter(q => q !== l.q).slice(0, 3).map(q => chip(Q3[q][0], { q })).join("");
      return `<div class="composer gd min"><div class="gd-row"><button type="button" class="gd-all" data-gd="open">${ico("list", 18, 2)}Toutes les questions</button><div class="gd-next" aria-label="Pour continuer">${n}</div></div></div>`;
    }
    let b = "";
    if (s.tab === "f") b = `<div class="gd-sel"><span>À propos de</span>${pick(f, "f", "Formation choisie")}</div><div class="gd-l">${Object.entries(Q1).map(([q, x]) => chip(x[0], { q, f: f.id })).join("")}</div>`;
    else if (s.tab === "c") { const [a, c] = cur2(); b = `<div class="gd-sel two">${pick(a, "a", "Première formation")}<span>et</span>${pick(c, "b", "Deuxième formation")}</div><div class="gd-l">${Object.entries(Q2).map(([q, x]) => chip(x[0], { q, a: a.id, b: c.id })).join("")}</div>`; }
    else if (s.tab === "r") b = `<div class="gd-l"><button type="button" class="gd-q hot" data-gd="pick" data-k="pp">Pourquoi pas une autre formation ?</button>${Object.entries(Q3).map(([q, x]) => chip(x[0], { q })).join("")}<button type="button" class="gd-q" data-gd="view" data-v="aveugle">Vérifier avec le test à l'aveugle</button></div>`;
    else b = `<div class="gd-l gr">${Object.entries(P4).map(([t, g]) => `<h3>${esc(t)}</h3>${Object.keys(g).map(k => chip(lab4[k][0], { p: k })).join("")}`).join("")}</div>`;
    return `<div class="composer gd"><div class="gd-h"><div class="gd-t" role="tablist" aria-label="Type de question">${TABS.map(([k, t]) => `<button type="button" role="tab" data-gd="tab" data-k="${k}" aria-selected="${s.tab === k}">${t}</button>`).join("")}</div>${l ? `<button type="button" class="gd-x" data-gd="close" aria-label="Réduire les questions">${I.chevd}</button>` : ""}</div>${b}</div>`;
  };
  const co0 = SCREENS.coach;
  SCREENS.coach = function () {
    let h = co0.apply(this, arguments); const c = D.coach; if (!c.done || c.analyzing || !c.msgs.length) return h;
    const a = h.indexOf('<div class="composer'); if (a < 0) return h;
    const e = h.lastIndexOf("</div>"); /* la fin du bloc .chat */
    h = h.slice(0, a) + (c.typing ? "" : G.dock()) + h.slice(e);
    return h.replace(/(<i class="on"><\/i>)Pose-lui toutes tes questions/, "$1Choisis une question, il te répond");
  };

  /* choisir une formation : une recherche dans la liste, pas une conversation */
  const lst = q => { const n = norm(q || "").trim(), w = n.split(/\s+/).filter(Boolean), sel = f => !f.partner && !f.ai;
    if (!w.length) { const r = RC().map(x => getF(x.id)).filter(Boolean), v = D.favs.map(getF).filter(f => f && sel(f) && !r.includes(f)); return [["Tes pistes", r], ["Tes favoris", v]].filter(x => x[1].length); }
    const hit = F.filter(sel).map(f => { const a = norm(`${f.nom} ${sh(f)} ${f.type} ${f.abbr || ""}`), b = norm(`${(f.deb || []).join(" ")} ${f.desc}`); const wd = (s, x) => (" " + s.replace(/[^a-z0-9]+/g, " ")).includes(" " + x), s = w.every(x => wd(a, x)) ? 2 : w.every(x => wd(a + " " + b, x)) ? 1 : 0; return [f, s + (s && a.startsWith(w[0]) ? .5 : 0)]; }).filter(x => x[1]).sort((x, y) => y[1] - x[1] || x[0].nom.length - y[0].nom.length).slice(0, 25).map(x => x[0]);
    return hit.length ? [["", hit]] : []; };
  const lstH = q => { const L = lst(q); return L.length ? L.map(([t, l]) => `${t ? `<h3>${t}</h3>` : ""}${l.map(f => `<button type="button" class="gd-f" data-gd="set" data-id="${esc(f.id)}">${fIcon(f)}<span><b>${esc(f.nom)}</b><small>${esc(f.type)}, ${esc(low(f.duree))}</small></span></button>`).join("")}`).join("") : `<p class="gd-no">Aucune formation à ce nom. Essaie un mot plus court, comme « droit » ou « BTS ».</p>`; };
  G.pick = k => { st().pk = k; openSheet(`<div class="gd-sheet"><h2>${k === "pp" ? "Pourquoi pas laquelle ?" : "Choisis une formation"}</h2><label class="search small">${I.search}<input id="gdQ" type="search" placeholder="Nom, sigle ou métier" autocomplete="off" aria-label="Chercher une formation"></label><div class="gd-list" id="gdL">${lstH("")}</div></div>`); };
  document.addEventListener("input", e => { if (e.target && e.target.id === "gdQ") { const l = document.getElementById("gdL"); if (l) { l.innerHTML = lstH(e.target.value); l.scrollTop = 0; } } });

  /* ---------- les boutons ---------- */
  G.carte = id => { const f = getF(id); UI.stack = []; UI.tab = "forms"; UI.seg = "map"; UI.mapVB = null; UI.mf = { q: sh(f), type: "", dom: "", reg: "", app: false, mine: false, city: null, one: id }; save(); render(); const m = document.getElementById("main"); if (m) m.scrollTop = 0; };
  const act0 = v46ActBtn;
  v46ActBtn = function (a) { if (a.k !== "gd") return act0(a); const o = {}; ["q", "f", "p", "v", "map", "cmp", "tab", "es"].forEach(k => { if (a[k] != null) o[k] = a[k]; }); return `<button type="button" class="btn ghost small v46b" data-gd="act" ${Object.entries(o).map(([k, v]) => `data-${k}="${esc(v)}"`).join(" ")}>${esc(a.l)}</button>`; };
  window.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target.closest("[data-gd]") : null; if (!t) return; e.preventDefault(); e.stopPropagation();
    const d = t.dataset, s = st(), ob = () => { const o = {}; ["q", "f", "a", "b", "p"].forEach(k => { if (d[k]) o[k] = d[k]; }); return o; };
    if (d.gd === "ask") return G.ask(ob());
    if (d.gd === "tab") { s.tab = d.k; s.open = true; return rerender(); }
    if (d.gd === "open") { s.open = true; rerender(); const x = document.querySelector('.gd-t [aria-selected="true"]'); if (x) x.focus({ preventScroll: true }); return; }
    if (d.gd === "close") { s.open = false; return rerender(); }
    if (d.gd === "pick") return G.pick(d.k);
    if (d.gd === "set") { const k = s.pk; closeSheet(); if (k === "pp") return G.ask({ q: "pp", f: d.id }); if (k === "f") { s.f = d.id; D.coach.ctxF = d.id; } else { const [a, b] = cur2(); s.a = a.id; s.b = b.id; if (k === "a" && d.id === s.b) s.b = s.a; if (k === "b" && d.id === s.a) s.a = s.b; s[k] = d.id; } return rerender(); }
    if (d.gd === "view") return push({ name: d.v });
    if (d.gd === "act") { if (d.v) return push({ name: d.v }); if (d.es) return push({ name: "essai", id: d.es }); if (d.map) return G.carte(d.map); if (d.tab) return push({ name: "compare", sel: d.tab.split(",") }); if (d.cmp) { const [a, b] = d.cmp.split(","); return G.ask({ q: "moi", a, b }); } return G.ask(ob()); }
  }, true);
  /* les anciens boutons « poser une question » ouvrent maintenant les questions prêtes */
  window.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target.closest('[data-act="askabout"],[data-act="askcmp"],[data-v46="askf"]') : null; if (!t || !D.coach.done) return;
    const s = st(); e.preventDefault(); e.stopPropagation();
    if (t.dataset.act === "askcmp") { const v = UI.stack[UI.stack.length - 1], [a, b] = (v && v.sel) || []; if (a && b) return G.ask({ q: "moi", a, b }); }
    const id = t.dataset.id; s.f = id; D.coach.ctxF = id; s.tab = "f"; s.open = true; UI.tab = "coach"; UI.stack = []; save(); render();
  }, true);
  /* la carte d'une seule formation : on filtre par identifiant, pas par mots */
  const mf0 = mapFilter;
  mapFilter = function () {
    const M = mfState(); if (!M.one || !getF(M.one) || M.q !== sh(getF(M.one))) { if (M.one) M.one = null; return mf0.apply(this, arguments); }
    const q = M.q, r0 = D.results, fv = D.favs, mi = M.mine; M.q = ""; M.mine = true; D.favs = [M.one]; D.results = null;
    try { return mf0.apply(this, arguments); } finally { M.q = q; M.mine = mi; D.favs = fv; D.results = r0; }
  };
  /* sur la fiche : les mêmes questions prêtes */
  const vf0 = VIEWS.formation;
  VIEWS.formation = function (v) {
    let h = vf0.apply(this, arguments); const f = v && getF(v.id); if (!f || f.partner) return h;
    const a = h.indexOf('<div class="card v46ask">'); if (a < 0) return h; const b = h.indexOf("</div></div>", a) + 12;
    return h.slice(0, a) + `<div class="card v46ask"><h2>Demande à ton coach</h2><div class="gd-l in">${["moi", "ou", "cout", "apres", "proche", "jpo"].map(q => chip(Q1[q][0], { q, f: f.id })).join("")}</div></div>` + h.slice(b);
  };
  /* le chat libre est fermé : si un ancien bouton l'appelle encore, on ouvre les questions */
  const fc0 = freeChat;
  freeChat = function (text) { const k = Object.keys(lab4).find(x => lab4[x][0] === text || lab4[x][1] === text); if (k) return G.ask({ p: k }); st().open = true; UI.tab = "coach"; UI.stack = []; return D.coach.done ? render() : fc0.apply(this, arguments); };
})();
