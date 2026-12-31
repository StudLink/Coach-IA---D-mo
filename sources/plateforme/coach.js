/* ================================================================
   StudLink : un coach qui vise mieux (M016, 31 décembre 2026)
   1. chaque envie mène à la bonne liste de formations, relue une par une
   2. « pas trop de maths » : seules les formations très mathématiques sont écartées
   3. l'élève qui ne sait pas choisit des moments concrets, puis précise
   ================================================================ */
(function () {
  const EN = /*ENVIES*/{};
  Object.entries(EN).forEach(([d, o]) => DQ[d] && DQ[d].o.forEach(x => { if (o[x.l]) x.f = o[x.l].split(" ").filter(id => FBY[id]); }));

  /* les trois premières formations d'une envie sont au cœur du sujet, les suivantes un peu moins */
  const rel0 = v34RelOne;
  v34RelOne = function (f, w) {
    const r = rel0(f, w); if (r.how !== "listed" || !w || w.src === "text") return r;
    return w.ids.indexOf(f.id) >= 3 ? Object.assign({}, r, { m: .82 }) : r;
  };

  /* ---------- les maths : beaucoup, un peu, ou presque pas ---------- */
  const FORT = new Set("cpge-ecg cpge-mpsi cpge-mp2i cpge-pcsi cpge-ptsi cpge-tsi cpge-tpc cpge-bcpst cpge-bl cpge-d2 cupge cmi lic-math lic-info lic-miashs lic-physique lic-pc lic-meca lic-spi lic-eeea lic-st lic-eco lic-eco-gestion dl-droit-eco dl-maths-info but-sd but-mp inge-postbac archi-inge".split(" "));
  const PEU = new Set("cpge-ect cpge-tb but-info but-geii but-gccd but-gmp but-gcgp but-mt2e but-sgm but-rt but-chimie but-gea bts-sio bts-ciel bts-cg dcg lic-gestion lic-chimie lic-genie-civil lic-cogni lic-biomed lic-aes bts-electrotech bts-cira bts-crsa bts-tpil bts-mesure bts-sp bts-cpi bts-cprp bts-ati bts-batiment bts-tp bts-mec bts-mgtmn bts-fed bts-aero bts-mte bts-navale bts-emboutissage bts-fonderie bts-pp inge-bachelor bach-cyber ensa commerce-postbac pass las lic-sante pharmacie medecine".split(" "));
  window.SLCO = { EN, FORT, PEU };
  AVOID_RULES.maths.out = f => FORT.has(f.id);
  V34_CRIT_L.maths = "Peu de maths";
  const ev0 = evidence;
  evidence = function () {
    const ev = ev0(); if (ev._co) return ev; ev._co = 1;
    if (ev.avoid.some(x => x.t === "maths")) ev.crits.push({ k: "maths", s: "Peu de maths", ans: ["Trop de maths"], l: "Peu de maths", w: 2, test: f => PEU.has(f.id) || FORT.has(f.id) ? { m: .45 } : { m: 1 } });
    return ev;
  };
  const say0 = v34Say;
  v34Say = function (r, f, yes) { return r.k === "maths" ? (yes ? "peu de maths" : "des maths, à un niveau raisonnable") : say0(r, f, yes); };

  const rt0 = v34RowText; v34RowText = function (r, f, ev) { return r.k === "maths" ? { l: "Les maths", t: r.m >= .9 ? "Peu ou pas au programme" : "Il y en a, à un niveau raisonnable" } : rt0.apply(this, arguments); };
  /* ---------- les classes prépas : seulement celles faites pour le bac de l'élève ---------- */
  const PREPA = { STI2D: ["cpge-tsi"], STL: ["cpge-tb", "cpge-tpc", "cpge-tsi"], STMG: ["cpge-ect", "cpge-d2"], STD2A: ["cpge-design"], STAV: ["cpge-tb"], STHR: ["cpge-ect"], ST2S: [], S2TMD: [] };
  const elig0 = v34Elig;
  v34Elig = function (f, ev, R) {
    const P = ev.P;
    /* l'armée, la gendarmerie : seulement si l'élève a choisi la défense et la sécurité */
    if (["armee-so", "officier-armees", "gendarme", "gardien-paix"].includes(f.id) && D.coach.done && !chosenDomains().includes("defense") && !ev.wants.some(w => (w.ids || []).includes(f.id))) return false;
    if (P.voie === "p" && (f.fam === "CPGE" || ["inge-postbac", "archi-inge", "cmi", "dl-maths-info", "dl-droit-eco"].includes(f.id))) return false;
    if (f.fam === "CPGE" && P.voie === "t" && P.codes[0] && !(PREPA[P.codes[0]] || []).includes(f.id)) return false;
    if (P.voie === "g" && (f.id === "cpge-tsi" || f.id === "cpge-ect" || f.id === "cpge-tb" || f.id === "cpge-tpc")) return false;
    return elig0(f, ev, R);
  };

  /* ---------- « Je ne sais pas encore » : des moments concrets, puis une question précise ---------- */
  const M = [
    ["Convaincre un client", "vendre, négocier, lancer une idée", "biz"],
    ["Faire marcher un programme", "coder, tester, protéger des données", "info"],
    ["Monter ou régler une machine", "concevoir, dépanner, automatiser", "inge"],
    ["Faire une expérience", "observer, mesurer, comprendre", "sci"],
    ["Rassurer un patient", "soigner, rééduquer, analyser", "sante"],
    ["Écouter quelqu'un qui va mal", "aider, éduquer, accompagner", "social"],
    ["Défendre une idée ou quelqu'un", "avec des règles et des preuves", "droit"],
    ["Dessiner, imaginer un objet", "image, mode, décor, bijou", "arts"],
    ["Filmer, monter une vidéo", "image, son, jeu vidéo", "audio"],
    ["Raconter ce qui se passe", "écrire, interviewer, publier", "media"],
    ["Parler une autre langue", "voyager, traduire, négocier", "langues"],
    ["Faire progresser une équipe", "entraîner, animer, bouger", "sport"],
    ["Comprendre les gens, le passé", "lire, enquêter, réfléchir", "shs"],
    ["Travailler dehors", "animaux, plantes, eau, forêt", "env"],
    ["Construire un lieu", "maison, pont, aménagement", "archi"],
    ["Cuisiner, recevoir", "restaurant, hôtel, voyage", "hotel"],
    ["Faire parler les chiffres", "budget, comptes, placements", "finance"],
    ["Organiser des trajets", "camions, trains, avions, bateaux", "transport"],
    ["Protéger les autres", "secours, police, armée", "defense"]
  ];
  GEN.moments = {
    t: "Pas grave. Quels moments te tentent, même un peu ?",
    o: M.map(([l, d, dom]) => ({ l, d, dom, ic: dom, g: Object.assign({}, (DOMBY[dom] || {}).h), a: "C'est un bon point de départ. On précise tout de suite." })).concat([{ l: "Vraiment aucun", x: 1, g: {}, a: "D'accord, on essaie autrement." }])
  };
  V32_QL.moments = "Les moments qui te tentent";
  const kind0 = qKind; qKind = (id, q) => id === "moments" ? "domaines" : kind0(id, q);
  chosenDomains = function () { const out = []; ["domaines", "moments"].forEach(k => { const a = ansOf(k); if (a) out.push(...(a.dom || [])); }); return [...new Set(out)].filter(d => DOMBY[d]); };
  const plan0 = localPlan;
  localPlan = function (from, count) {
    const c = D.coach, dom = ansOf("domaines"), m = c.plan.findIndex(q => q.id === "moments"), got = m >= 0 ? (ansOf("moments") || {}).dom || [] : [];
    if (dom && (dom.dom || []).length) return plan0(from, count);
    if (from === 3 && m < 0) return [buildQ("moments")];
    if (m >= 0 && from === 4 && got.length) {
      const q = got.slice(0, 2).filter(d => DQ[d]).map(d => buildQ("dq:" + d));
      return q.length < 2 ? q.concat(buildQ("apprendre")) : q;
    }
    if (m >= 0 && from === 6 && got.length) return [buildQ("duree"), buildQ("rythme")];
    return plan0(from, count);
  };
  /* « Et si… » ne change pas les moments : ils décident des questions suivantes */
  const qs0 = v35Qs; v35Qs = () => qs0().filter(x => x.q.id !== "moments");
})();
