/* ================================================================
   StudLink · « La ligne » : accueil, résultats, fiche, test, écoles
   Les calculs du coach ne changent pas. Seuls les écrans changent.
   ================================================================ */
(function () {
  const H = document.documentElement; H.classList.add("lg");
  const COL = ["#FC6F5F", "#FCB649", "#3AA6EE", "#93A3CF", "#93A3CF"], F1 = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s, bas = s => s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
  const ar = `<svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true"><path d="M4 15h21M16 6l9 9-9 9"/></svg>`;
  const ok = () => D.results && D.results.level === "ok" && D.coach.done && D.results.recos && D.results.recos.length;
  const LO = () => `${markSVG()}${WORD()}`;

  /* ---------- les arrêts : un critère, son poids, son état ---------- */
  const CT = { dom: "Domaine", apprendre: "Apprendre", cadre: "Cadre", duree: "Durée", alt: "Alternance", stages: "Stages", intl: "Étranger", region: "Région", bac: "Bac", spe: "Spés", valeurs: "Valeurs", assis: "Bouger", routine: "Varié", pref: "Préférence", type: "Type", av: "Test" };
  function arrets(ids) {
    const ev = evidence(), all = rankAll(ev), cr = ev.crits.slice().sort((a, b) => b.w - a.w);
    const xs = ids.map(id => all.find(y => y.f.id === id));
    const keep = cr.filter(c => xs.some(x => x && x.c.rows.find(r => r.k === c.k && r.w === c.w) || x && x.c.rows.find(r => r.k === c.k)));
    const labs = keep.map(c => ({ k: c.k, w: c.w, c: c.k === "t0" ? (ev.wants[0] ? ev.wants[0].l : "Ce que tu cherches") : ["passion", "potes", "toi", "journee", "matieres"].includes(c.k) ? "Ce qui t'attire" : CT[c.k] || F1(c.k), l: c.k === "t0" ? "Ce que tu cherches" : V34_CRIT_L[c.k] || "Ce qui t'attire", s: c.s }));
    const tot = keep.reduce((s, c) => s + c.w, 0);
    return { labs, tot, rows: xs.map(x => keep.map(c => { const r = x && x.c.rows.find(r => r.k === c.k); let t = ""; if (r) try { const o = v34RowText(r, x.f, ev); t = o && o.t || ""; } catch (e) { } return { k: c.k, w: c.w, st: r ? r.st : "u", t: t || (r ? V34_ST_L[r.st] : "Sa fiche ne le dit pas : à vérifier") }; })) };
  }
  const ST = { y: "rempli", p: "rempli en partie", n: "pas rempli", u: "à vérifier" };
  const ligne = (cells, labs, i, inert) => `<div class="lg-l" style="--lc:${COL[i]}"${inert ? ' aria-hidden="true"' : ' role="group" aria-label="Tes critères, un par arrêt"'}>${cells.map((c, k) => inert ? `<span class="lg-c ${c.st}" style="flex:${c.w} 1 0"></span>` : `<button class="lg-c ${c.st}" style="flex:${c.w} 1 0" data-lg="dit" data-i="${i}" data-k="${k}" aria-pressed="false" aria-label="${esc(labs[k].l)} : ${ST[c.st]}"></button>`).join("")}</div>`;
  const leg = `<ul class="lg-leg"><li><i class="lg-c y"></i>rempli</li><li><i class="lg-c p"></i>en partie</li><li><i class="lg-c n"></i>pas rempli</li><li><i class="lg-c u"></i>à vérifier</li></ul>`;
  const verti = (cells, labs, i) => `<ul class="lg-vt" style="--lc:${COL[i]}">${cells.map((c, k) => `<li class="${c.st}" style="--w:${c.w}"><i aria-hidden="true"></i><b>${esc(k === 0 && labs[k].k === "t0" ? F1(labs[k].c) : labs[k].l)}</b><small>${esc(c.t)}${k === 0 ? ". C'est ce qui compte le plus pour toi." : ""}</small></li>`).join("")}</ul>`;
  const nomF = f => { const s = v34Short(f), n = f.nom; return s.length < n.length && !n.startsWith(s) ? [s, n.replace(/^(BUT|BTSA?|Licence|DNMADE)\s+/i, "")] : [n, ""]; };

  /* ---------- le bandeau du haut sur ordinateur ---------- */
  function haut() {
    const nav = document.querySelector(".tabs"); if (!nav) return;
    let r = nav.querySelector(".lg-nr"); if (!r) { r = document.createElement("div"); r.className = "lg-nr"; nav.appendChild(r); }
    const m = me(), n = (D.favs || []).length; r.innerHTML = m ? `<button class="j" data-act="favs">Ma liste${n ? ` <b>${n}</b>` : ""}</button><button class="m" data-act="account" aria-label="Mon profil"><i>${esc((m.prenom || "T").charAt(0).toUpperCase())}</i>${esc(m.prenom || "Profil")}</button>` : "";
  }

  /* ---------- l'accueil public ---------- */
  const Q10 = ["Tes spécialités", "Tes notes", "Tes domaines", "Ce qui te parle", "Ta façon d'apprendre", "La durée", "Les stages", "Ton cadre", "La distance", "À éviter"];
  function reseau() {
    const y = 822, x0 = 84, dx = 73, X = x0 + dx * 10 + 34, W = 3000, K = "#0F1529", p = (d, c, k) => `<path class="tr ${k || ""}" d="${d}" fill="none" stroke="${c}" stroke-width="18" stroke-linejoin="round"/>`;
    const ps = [[y - 397, "BUT Informatique", "92 %"], [y - 179, "BUT Métiers du multimédia", "92 %"], [y + 22, "BTS SIO", "84 %"]];
    return `<svg class="lg-net" viewBox="0 0 1440 900" aria-hidden="true">
      ${p(`M${X} ${y - 22}H${X + 14}Q${X + 32} ${y - 22} ${X + 45} ${y - 35}L${X + 176} ${y - 166}Q${X + 189} ${y - 179} ${X + 207} ${y - 179}H${W}`, "#FCB649", "d2")}${p(`M${X} ${y + 22}H${W}`, "#EBF1FA", "d2")}
      ${p(`M${X + 2} ${y - 44}V${y - 250}Q${X + 2} ${y - 268} ${X + 15} ${y - 281}L${X + 118} ${y - 384}Q${X + 131} ${y - 397} ${X + 149} ${y - 397}H${W}`, "#FC6F5F", "d2")}${p(`M-1400 ${y}H${X}`, "#FC6F5F")}
      ${Q10.map((t, i) => { const x = x0 + dx * i; return `<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${K}" stroke-width="5"/><text x="${x + 6}" y="${y - 26}" font-size="16.5" font-weight="600" transform="rotate(-38 ${x + 6} ${y - 26})">${t.replace("'", "’")}</text>`; }).join("")}
      <rect x="${X - 19}" y="${y - 62}" width="42" height="112" rx="21" fill="#fff" stroke="${K}" stroke-width="7"/>
      <g class="ap">${ps.map(([yy, n, s]) => `<circle cx="1068" cy="${yy}" r="15" fill="#fff" stroke="${K}" stroke-width="6"/><text x="1054" y="${yy - 30}" font-size="25" font-weight="800" letter-spacing="-.4">${n}</text><text class="u" x="1052" y="${yy - 60}" font-size="38" letter-spacing="-1.5">${s}</text>`).join("")}</g></svg>
      <ul class="lg-net lg-netm" aria-hidden="true">${["Tes spécialités", "Tes notes", "Ce qui te parle", "Ce que tu évites"].map(t => `<li>${t}</li>`).join("")}<li class="k"><span>Dix réponses, puis tes formations</span></li><li class="f"><em>92 %</em>BUT Informatique</li><li class="f"><em>84 %</em>BTS SIO</li></ul>`;
  }
  /* un exemple calculé par le vrai coach sur un profil inventé */
  const EXL = [["Créer des sites et des applis", 8], ["Numérique", 2], ["3 ans", 2], ["Groupe", 1.5], ["Stages", 1.5], ["Cadre", 1.5], ["Bouger", 1.5], ["Bac", 1.5], ["Spés", 1.5]];
  const EXR = [["92 %", "BUT Informatique", "", "yyyyyyyyn"], ["92 %", "BUT MMI", "Métiers du multimédia et de l'internet", "ypyyyyyyu"], ["84 %", "BTS SIO", "Services informatiques aux organisations", "yypuyyyyn"], ["64 %", "Licence Informatique", "", "pyynnnnyn"]];
  const exemple = () => `<div class="lg-d"><div class="lg-r"><span class="lg-pch">Part de tes critères remplis</span><div class="lg-hd">${EXL.map(([l, w]) => `<span style="flex:${w} 1 0"><i>${l}</i></span>`).join("")}</div><span></span></div><div class="lg-mt">${EXR.map(([p, n, s, c], i) => `<div class="lg-r" style="--lc:${COL[i]}"><b class="lg-num pc">${p}</b><div class="lg-l" style="--lc:${COL[i]}" aria-hidden="true">${[...c].map((x, k) => `<span class="lg-c ${x}" style="flex:${EXL[k][1]} 1 0"></span>`).join("")}</div><span class="nm" style="cursor:default;text-decoration:none">${n}${s ? `<small>${s}</small>` : ""}</span></div>`).join("")}</div><div style="margin-top:22px">${leg}</div></div>
    <div class="lg-m"><p class="lg-num" style="font-size:30px;margin:0">92 %</p><p style="font-size:24px;font-weight:800;margin:0 0 14px">BUT Informatique</p><ul class="lg-vt">${EXL.map(([l, w], k) => `<li class="${EXR[0][3][k]}" style="--w:${w}"><i></i><b>${l}</b><small>${ST[EXR[0][3][k]]}</small></li>`).join("")}</ul></div>`;
  const AV = [["but-info", "oui"], ["bts-ndrc", "oui"], ["ifsi", "oui"]].map(x => x[0]);
  const scene = id => { const x = window.SLAV && SLAV.S.find(s => s[0] === id); return x ? x[1] : ""; };
  function plaque() {
    const a = UI.lgav = UI.lgav || { k: 0, r: [] };
    if (a.k >= AV.length) return `<div class="lg-pl"><ul class="lg-rv">${AV.map((id, i) => `<li><span>${a.r[i] ? "Ça te tente" : "Pas pour toi"}</span><div><b>${esc(getF(id).nom)}</b>${esc(scene(id))}</div></li>`).join("")}</ul></div><div class="lg-yn"><button class="lg-b n" data-lg="va" data-v="aveugle">Faire les douze journées</button><button class="lg-b o" data-lg="avre">Recommencer</button></div>`;
    return `<div class="lg-pl"><p class="q">${esc(scene(AV[a.k]))}</p><div class="nm">Formation <i></i></div></div><div class="lg-yn"><button class="lg-b n" data-lg="av" data-v="1">Ça me tente</button><button class="lg-b o" data-lg="av" data-v="0">Pas pour moi</button><small>${a.k + 1} sur ${AV.length}</small></div>`;
  }
  const lien = (act, b, s) => `<button ${act}><b>${b}</b><span>${s}</span>${ar}</button>`;
  const pied = (t, b) => `<footer class="lg-ft"><div class="lg-in"><div class="r"><p>${t}</p>${b}</div><div class="f"><button data-act="avis">Donner mon avis sur la bêta</button><button data-act="help">Aide</button><a href="mailto:contact@studlink.eu">contact@studlink.eu</a>${legalLinks()}</div></div></footer>`;
  welcomeHTML = function () {
    const an = !UI.lgin && !calm(); UI.lgin = true;
    return `<section class="screen welcome lgw${an ? " lg-anim" : ""}">
    <div class="lg-hero">${reseau().split("<ul")[0]}<div class="lg-in"><header class="lg-bar"><span class="lo" aria-label="StudLink">${LO()}</span><span class="be">Bêta</span><nav aria-label="Accueil"><button data-act="jump" data-v="lgex">Comment ça marche</button><button data-act="schools">Pour les écoles</button><button class="go" data-act="signup">Commencer</button></nav></header>
      <h1>Dis-nous ce que tu aimes. On te montre où ça s'étudie.</h1><p class="le">Dix questions, cinq minutes. Le coach compare tes réponses aux ${nf(PS_META.n)} formations de Parcoursup. Il te dit ce qui te correspond, ce qui ne te correspond pas, et pourquoi.</p>
      <div class="ct"><button class="lg-b" data-act="signup">Répondre aux dix questions</button><span>Gratuit et sans compte.<br>Tes réponses restent sur ton appareil.</span></div>
      <ul${reseau().split("<ul")[1]}</div></div>
    <div class="lg-sign"><div class="lg-in"><h2>Où en es-tu ?</h2>
      <button class="lg-sg" style="--lc:#FCB649" data-act="signup"><i></i><b>Je n'ai aucune idée</b><span>Réponds aux dix questions. Tu peux en passer.</span></button>
      <button class="lg-sg" style="--lc:#FC6F5F" data-lg="va" data-v="aveugle"><i></i><b>J'hésite entre plusieurs</b><span>Lis des journées de cours, puis découvre laquelle tu as choisie.</span></button>
      <button class="lg-sg" style="--lc:#3AA6EE" data-lg="va" data-v="essais"><i></i><b>J'ai déjà mon idée</b><span>Essaie la formation dix minutes avant de faire ton vœu.</span></button></div></div>
    <div class="lg-ex" id="lgex"><div class="lg-in"><h2>Tu vois ce qui correspond, critère par critère.</h2><p class="d">Chaque arrêt est un critère. Plus il compte pour l'élève, plus il est long. Exemple calculé par le coach, sur un profil inventé. Ce pourcentage ne dit rien des chances d'admission.</p>${exemple()}</div></div>
    <div class="lg-bl"><div class="lg-in"><div><h2>Choisis avant de voir le nom.</h2><p class="t">Lis une journée de cours et dis si elle te tente. Le nom de la formation s'affiche à la fin, avec les surprises.</p></div><div id="lgpl">${plaque()}</div></div></div>
    <div class="lg-ru"><div class="lg-in"><h2>Ici, aucune école n'achète sa place.</h2><p>Une école partenaire répond aux questions des lycéens et affiche ses vraies informations. Payer ne change jamais sa place dans les résultats. <button class="lk" data-act="schools">Voir l'espace des écoles</button></p></div></div>
    <div class="lg-als"><div class="lg-in"><h2>Pour aller plus loin</h2><div class="lg-li">${lien('data-lg="va" data-v="profs"', "Professeurs principaux", "Une séance de 55 minutes, prête à faire en classe.")}${lien('data-lg="va" data-v="reforme"', "Parcoursup change en 2028", "Ce qui est annoncé, et ce que ça change selon ta classe.")}${lien('data-lg="va" data-v="verif"', "Vérifier une école privée", "Six points à regarder avant de payer des frais.")}${lien('data-lg="va" data-v="calendrier"', "Les dates de Parcoursup 2027", "À ajouter à ton agenda.")}</div></div></div>
    <div class="lg-als" style="padding-top:0"><div class="lg-in"><h2>Questions fréquentes</h2><div class="lg-fq">${V29_FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div></div></div>
    ${pied("Les vœux ouvrent le 18 janvier. Tu as le temps de choisir.", `<button class="lg-b" data-act="signup">Commencer</button>`)}
    ${ckNoteHTML()}</section>`;
  };

  /* ---------- l'accueil connecté : ton prochain arrêt ---------- */
  const RL = { quiz: "Dix questions", favs: "Trois formations gardées", talk: "Un étudiant rencontré", jpo: "Une journée portes ouvertes", pfm: "Ce que chaque fiche demande", voeux: "Tes vœux", confirm: "Dossier confirmé" };
  const home0 = SCREENS.home;
  SCREENS.home = function () {
    const m = me(); if (!m) return welcomeHTML();
    const c = D.coach, r = D.results, rs = roadState(), k = rs.findIndex(s => !s.on), nx = rs[k], done = rs.filter(s => s.on).length, P = typeof prof === "function" ? prof() : {};
    let h1, s, b;
    if (!c.done) { const q = Math.min(10, (c.step || 0) + 1), go = c.msgs && c.msgs.length; h1 = go ? `Tu en es à la question ${q}.` : "Dix questions pour tracer ta ligne."; s = go ? "Reprends là où tu en étais. Tes réponses sont gardées sur cet appareil." : "Tes spécialités, ce que tu aimes, ce que tu évites. Environ cinq minutes."; b = `<button class="lg-b" data-act="tab" data-v="coach">${go ? "Continuer" : "Commencer"}</button>`; }
    else if (!nx) { h1 = "Toutes tes étapes sont faites."; s = "Garde un œil sur les dates de Parcoursup."; b = `<button class="lg-b" data-act="roadview">Revoir ma feuille de route</button>`; }
    else { h1 = `Prochain arrêt : ${esc(bas(nx.t))}.`; s = esc(nx.s || ""); b = `<button class="lg-b" ${nx.tab ? `data-act="tab" data-v="${nx.tab}"` : 'data-act="roadview"'}>${nx.id === "favs" ? "Voir mes formations" : "Voir cette étape"}</button>`; }
    let d = ""; try { const n = v35Next(); if (n) { const j = Math.round((new Date(n.d + "T12:00") - new Date(isoOf(new Date()) + "T12:00")) / 864e5); d = `<button class="lgh-d" style="background:none;border-width:4px 0 0;color:#fff;text-align:left;font:inherit;cursor:pointer;width:100%;padding-left:0" data-lg="va" data-v="calendrier"><span class="n lg-num">${j <= 0 ? "Auj." : j + (j > 1 ? " jours" : " jour")}</span><b>${/début des vœux/.test(n.t) ? "avant l’ouverture des vœux" : "avant cette étape : " + esc(bas(n.t))}</b><small>${esc(new Date(n.d + "T12:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }))}, sur Parcoursup</small></button>`; } } catch (e) { }
    const pos = k < 0 ? "100%" : innerWidth < 900 ? "22px" : `calc(${k} * 100% / ${rs.length} + 20px)`;
    const vis = innerWidth < 900 ? rs.map((x, i) => i === k + 1 || i === k + 2) : [];
    let pistes = "";
    if (ok()) {
      const T = r.recos.slice(0, 3), A = arrets(T.map(x => x.id));
      pistes = `<h2 class="lg-h2" style="margin-top:0!important">Tes trois premières pistes</h2><div class="lgh-p lg-d">${T.map((x, i) => { const [n, l] = nomF(getF(x.id)); return `<div class="lg-r" style="--lc:${COL[i]}" data-act="open" data-id="${esc(x.id)}"><b class="lg-num pc">${x.score != null ? x.score + " %" : ""}</b>${ligne(A.rows[i], A.labs, i, 1)}<button class="nm" data-act="open" data-id="${esc(x.id)}">${esc(n)}${l ? `<small>${esc(l)}</small>` : ""}</button></div>`; }).join("")}</div>
      <div class="lg-m">${T.map((x, i) => `<button class="lgp-m" data-act="open" data-id="${esc(x.id)}"><span class="lg-num">${x.score != null ? x.score + " %" : ""}</span><b>${esc(nomF(getF(x.id))[0])}</b>${ligne(A.rows[i], A.labs, i, 1)}</button>`).join("")}</div><div class="lg-ac"><button class="lg-b n" style="flex:0 1 auto" data-act="tab" data-v="forms">Voir le détail</button></div>`;
    }
    const ag = (() => { try { const x = v37HomeBody(), i = x.indexOf("À venir"); if (i < 0) return ""; const a = x.lastIndexOf("<section", i); return x.slice(a, x.indexOf("</section>", i) + 10); } catch (e) { return ""; } })();
    const nf0 = (D.favs || []).length;
    return `<section class="screen home lgh"><div class="lgh-t"><div class="lg-in"><div class="g"><div><p class="hi">Bonjour ${esc(m.prenom || "")}</p><h1>${h1}</h1><p class="s">${s}</p><div class="b">${b}<button class="lg-b o" data-act="gosearch">Chercher une formation</button></div></div>${d}</div>
      <ol class="lgh-ro" style="--n:${rs.length};--p:${pos}">${rs.map((x, i) => `<li class="${x.on ? "on" : i === k ? "cur" : vis[i] ? "nx" : ""}"><button data-act="roadview"${i === k ? ' aria-current="step"' : ""}>${esc(RL[x.id] || x.t)}${x.on ? '<span style="position:absolute;left:-9999px"> : fait</span>' : ""}</button></li>`).join("")}</ol></div></div>
      <div class="lgh-b"><div class="lg-in">${pistes}${ag}
      <h2 class="lg-h2">Pour y voir plus clair</h2><div class="lg-li lgh-to">
        ${lien('data-lg="va" data-v="aveugle"', "Test à l'aveugle", "Douze journées de cours, sans voir le nom de la formation.")}
        ${lien('data-lg="va" data-v="essais"', "Essayer une formation", "Dix minutes de vrai travail avant de la demander.")}
        ${lien('data-act="favs"', "Ma liste de vœux", nf0 ? `${nf0} formation${nf0 > 1 ? "s" : ""} gardée${nf0 > 1 ? "s" : ""}. Dix vœux au maximum.` : "Vide pour l'instant. Touche le cœur d'une formation.")}
        ${lien('data-act="swipe"', "Garde ou passe", "Trie les formations une par une, sans te presser.")}
        ${lien('data-lg="va" data-v="parents"', "En parler à tes parents", "Un résumé d'une page à leur montrer.")}
        ${lien('data-lg="va" data-v="chemin"', "Ton chemin", "Comment tes pistes ont changé depuis le début.")}
        ${lien('data-lg="va" data-v="verif"', "Vérifier une école privée", "Diplôme, prix, contrat : six points avant de payer.")}
        ${lien('data-lg="va" data-v="reforme"', "Parcoursup change en 2028", "Ce qu'il faut savoir, selon ta classe.")}
      </div></div></div>${pied("Une idée, un bug, une réponse bizarre du coach ? Dis-le-nous.", `<button class="lg-b" data-act="avis">Donner mon avis</button>`)}</section>`;
  };

  /* ---------- les résultats : tes lignes ---------- */
  try { delete V32_LAY["forms:reco"]; delete V32_LAY.home; } catch (e) { }
  const seg = () => v37Seg();
  function lignes(r) {
    const T = r.recos.slice(0, innerWidth < 900 ? 3 : 4), A = arrets(T.map(x => x.id)), s = Math.min(UI.lgt || 0, T.length - 1), pr = me() && me().prenom;
    UI.lgA = A; const per = (() => { try { return v34Ana(evidence()).per; } catch (e) { return []; } })();
    const hes = id => { try { const q = window.SLJV && SLJV.raisons(getF(id)); return q && q[0]; } catch (e) { return ""; } };
    const f0 = getF(T[s].id), x0 = T[s];
    const dt = `<div class="lg-d"><div class="lg-r"><span class="lg-pch">Part de tes critères remplis</span><div class="lg-hd">${A.labs.map(l => `<span style="flex:${l.w} 1 0"><i>${esc(F1(l.c))}</i></span>`).join("")}</div><span></span><span></span></div>
      <div class="lg-mt">${T.map((x, i) => { const f = getF(x.id), [n, l] = nomF(f); return `<div class="lg-r" style="--lc:${COL[i]}"><b class="lg-num pc">${x.score != null ? x.score + " %" : "?"}</b>${ligne(A.rows[i], A.labs, i)}<button class="nm" data-act="open" data-id="${esc(x.id)}">${esc(n)}${l ? `<small>${esc(l)}</small>` : ""}</button>${heartBtn(f.id)}</div>`; }).join("")}</div>
      <p class="lg-say" id="lgsay" aria-live="polite">Choisis un arrêt pour savoir pourquoi il est rempli ou non.</p><div style="margin-top:16px">${leg}</div></div>`;
    const mb = `<div class="lg-m"><div class="lg-tb" role="tablist">${T.map((x, i) => `<button role="tab" aria-selected="${i === s}" style="--lc:${COL[i]}" data-lg="tl" data-v="${i}"><span class="lg-num">${x.score != null ? x.score + " %" : "?"}</span>${esc(nomF(getF(x.id))[0])}</button>`).join("")}</div>
      <div style="display:flex;gap:14px;align-items:start;justify-content:space-between;margin:18px 0 6px"><h2 style="font-size:25px!important;margin:0">${esc(f0.nom)}</h2>${heartBtn(f0.id)}</div>${verti(A.rows[s], A.labs, s)}<div style="margin:12px 0">${leg}</div><div class="lg-ac"><button class="lg-b" data-act="open" data-id="${esc(x0.id)}">Ouvrir la fiche</button></div></div>`;
    const der = T[T.length - 1], pi = per.find(p => p.f.id === der.id), n1 = T[0], j1 = getF(n1.id);
    const du = `<div class="lg-du"><div><h2>Pourquoi ${esc(nomF(j1)[0])} en premier ?</h2><p>${esc(n1.why || "")}</p></div><div><h2>Pourquoi hésiter ?</h2><p>${esc(hes(n1.id) || (pi && pi.trade) || "Aucune formation ne remplit tout. Lis les trois raisons d'hésiter sur sa fiche avant de décider.")}</p><p style="margin-top:10px"><button class="lk" data-act="open" data-id="${esc(n1.id)}">Voir les autres raisons</button></p></div></div>`;
    return `<div class="lg-rh"><h1>${pr ? esc(pr) + ", voici" : "Voici"} les lignes qui partent de tes réponses.</h1><p>Chaque arrêt est un de tes critères. Plus il compte pour toi, plus il est long. Le pourcentage est la part remplie. Il ne dit rien de tes chances d'admission.</p></div>${dt}${mb}${du}`;
  }
  const forms0 = SCREENS.forms;
  SCREENS.forms = function () {
    if (UI.seg === "reco" && ok()) {
      const r = D.results, n = r.recos.length;
      const others = n > 3 ? `<h2 class="lg-h2">${n - 3} autres pistes</h2><div class="rlist">${r.recos.slice(3).map((x, k) => recoRow(x, k)).join("")}</div>` : "";
      return `<section class="screen v37rc lg-res">${seg()}${lignes(r)}${r.pct === false ? fewCard(r) : notesCard(r)}
        <h2 class="lg-h2">Tu n'es pas d'accord ?</h2><div class="lg-li lgh-to">${lien('data-v35="etsi"', "Changer une réponse", "Le classement se refait sous tes yeux.")}${lien('data-act="compare"', "Comparer deux formations", "Durée, places, débouchés, côte à côte.")}${lien('data-v34="ana"', "Lire toute l'analyse", "Ce que le coach a compris, et ce qui lui manque.")}${lien('data-act="share"', "Envoyer mes résultats", "À tes parents, à un ami ou à ton prof principal.")}</div>
        ${others}${resultsAvis()}${verifyNote(true)}</section>`;
    }
    return forms0.apply(this, arguments);
  };

  /* ---------- le coach : dix arrêts en haut, une question en grand ---------- */
  const QL = { scol: "Spécialités", niveau: "Notes", domaines: "Domaines", apprendre: "Apprendre", duree: "Durée", rythme: "Stages", cadre: "Cadre", mobilite: "Distance", eviter: "À éviter" };
  const co9 = SCREENS.coach;
  SCREENS.coach = function () {
    let h = co9.apply(this, arguments); const c = D.coach; if (!me() || c.done || !c.msgs.length) return h;
    const n = Math.max(10, c.plan.length), k = Math.min(n - 1, c.step || 0);
    return h.replace(/<span class="qbar"[\s\S]*?<\/span>/, `<ol class="lg-ql" style="--n:${n};--k:${k}" aria-label="Question ${k + 1} sur ${n}">${Array.from({ length: n }, (_, i) => { const q = c.plan[i]; return `<li class="${i < k ? "f" : i === k ? "c" : ""}"><span>${esc(q ? QL[q.id] || (/^dq/.test(q.id) ? "Ce qui te parle" : "Question " + (i + 1)) : ["Spécialités", "Notes", "Domaines", "Ce qui te parle", "Apprendre", "Durée", "Stages", "Cadre", "Distance", "À éviter"][i] || "Question " + (i + 1))}</span></li>`; }).join("")}</ol>`);
  };

  /* ---------- la fiche d'une formation ---------- */
  try { V32_LAY.formation && (V32_LAY.formation.top = [".lg-fh"].concat((V32_LAY.formation.top || []).filter(x => !/dbanner|dhero/.test(x)))); } catch (e) { }
  const form0 = VIEWS.formation;
  VIEWS.formation = function (v) {
    let h = form0.apply(this, arguments); const f = v && getF(v.id); if (!f || f.partner || h.indexOf('class="dhero"') < 0) return h;
    try {
      const R = (D.results && D.results.recos) || [], i = R.findIndex(x => x.id === f.id), ci = i >= 0 && i < 3 ? i : i >= 0 ? 3 : 2, sc = scene(f.id);
      const he = (h.match(/<button class="heart[\s\S]*?<\/button>/) || [""])[0], sub = (h.match(/<div class="dhero">[\s\S]*?<p class="muted">([\s\S]*?)<\/p>/) || ["", ""])[1], pills = (h.match(/<div class="pills">([\s\S]*?)<\/div>/) || ["", ""])[1];
      const a = h.indexOf('<div class="dbanner"') >= 0 ? h.indexOf('<div class="dbanner"') : h.indexOf('<div class="dhero"'), b0 = h.indexOf('class="pills"'), b = h.indexOf("</div>", h.indexOf("</div>", b0) + 6) + 6;
      const tete = `<header class="lg-fh" style="--lc:${COL[ci]}"><div class="lg-fi"><h1>${esc(f.nom)}</h1><p>${sub}</p><div class="pl">${pills}</div>${he}</div>${sc ? `<div class="lg-fs"><p class="q">${esc(sc)}</p><p class="k">Une situation possible dans cette formation, écrite d'après son programme.</p></div>` : ""}</header>`;
      h = h.slice(0, a) + tete + h.slice(b);
      if (ok()) {
        const A = arrets([f.id]);
        if (A.rows[0] && A.rows[0].length) {
          h = h.replace(/<div class="cchips[^"]*"[\s\S]*?<\/div>/, "");
          const x = R[i], j = h.indexOf('<div class="lm"');
          if (j > 0) { const m = h.slice(j).match(/^<div class="lm"[\s\S]*?(?=<p class="why")/); if (m) h = h.slice(0, j) + `<div class="lg-fy"><b class="lg-num">${x && x.score != null ? x.score + " %" : m[0].match(/data-count="(\d+)"/) ? RegExp.$1 + " %" : ""}</b><span>de tes critères remplis</span></div>${verti(A.rows[0], A.labs, ci)}` + h.slice(j + m[0].length); }
        }
      }
    } catch (e) { }
    return h;
  };

  /* ---------- la page « Pour les écoles » ---------- */
  const sch9 = VIEWS.schools;
  VIEWS.schools = function (v) {
    const old = sch9.apply(this, arguments), foot = old.slice(old.indexOf('<p class="fine">L'));
    const li = (c, a) => `<ol class="lgs-l" style="--lc:${c}">${a.map(([b, s], i) => `<li${i === a.length - 1 && c === "#FC6F5F" ? ' class="k"' : ""}><b>${b}</b><span>${s}</span></li>`).join("")}</ol>`;
    const g = (n, t, p) => `<li><h3>${t}</h3><p>${p}</p></li>`;
    return `<section class="screen spro2 lgs">
    <div class="lgs-h"><div class="lg-in"><h1>Les lycéens vous écrivent. Avec leurs vraies questions.</h1>
      <p class="le">Dix questions leur montrent les formations qui remplissent leurs critères. Quand la vôtre en fait partie, ils voient votre page, ils vous interrogent, ils s'inscrivent à vos portes ouvertes.</p>
      <div class="ct"><button class="lg-b" data-act="sform">Proposer mon école</button><button class="lg-b o" data-act="sdash">Voir l'espace école</button></div>
      <div class="lgs-c"><div><p>Avec un comparateur</p>${li("#7F8DB5", [["Le lycéen laisse son numéro", "en demandant une documentation"], ["Plusieurs écoles peuvent l'acheter", "son numéro peut être vendu plusieurs fois"], ["Vous l'appelez", "en même temps que les autres"]])}</div><div><p>Avec StudLink</p>${li("#FC6F5F", [["Le lycéen répond à dix questions", "sans compte, sans numéro"], ["Il découvre votre formation", "et les raisons d'hésiter"], ["S'il le veut, il vous écrit", "vous répondez à une vraie question"]])}</div></div>
    </div></div>
    <div class="lgs-s"><div class="lg-in"><h2>Ce que vous recevez</h2><ul class="lgs-g">
      ${g(1, "Les questions exactes des lycéens", "Celles qu'ils posent, et celles auxquelles votre site ne répond pas encore.")}
      ${g(2, "Une page à jour", "Vos formations, vos prix, votre alternance, vos dates. Remplie avec vous en 45 minutes.")}
      ${g(3, "Les inscriptions à vos portes ouvertes", "Prénom, classe et questions. Aucune coordonnée n'est transmise sans l'accord de l'élève.")}
      ${g(4, "Un rapport d'une page par mois", "Combien de lycéens vous ont vus, gardés, écrit, et ce que vous pouvez améliorer.")}
      ${g(5, "Des contenus tirés de ces questions", "Trois stories, une vidéo et une affiche. Rien ne sort sans votre accord écrit.")}</ul>
      <p class="lgs-n">L'espace école montre aujourd'hui un exemple, avec une école et des chiffres inventés. Résultats de moins de dix lycéens : toujours masqués.</p></div></div>
    <div class="lg-ru" id="sp-pilot"><div class="lg-in" style="display:block"><h2>École pilote : gratuit jusqu'au 30 juin 2027.</h2><ol class="lgs-p">
      <li><b>Janvier</b><span>Votre page est en ligne. Un échange de 45 minutes suffit.</span></li><li><b>18 janvier au 11 mars</b><span>Les lycéens font leurs vœux et vous posent leurs questions.</span></li><li><b>Jusqu'au 1er avril</b><span>Ils complètent leur dossier. Vos réponses les aident.</span></li><li><b>Juin</b><span>Vous recevez le bilan. Vous continuez, ou vous arrêtez sans démarche.</span></li></ol>
      <div class="lgs-w"><div><h3>Ce qu'il nous faut</h3><p>L'intitulé exact de vos formations sur Parcoursup, vos dates de portes ouvertes, un contact aux admissions et votre logo.</p></div><div><h3>Ensuite</h3><p>Un abonnement annuel. Le prix vous est donné par écrit avant toute décision, et rien ne se renouvelle sans votre accord.</p></div></div></div></div>
    <div class="lgs-s"><div class="lg-in"><h2>Nos quatre règles</h2><ol class="lgs-r"><li>Payer ne change jamais la place d'une école dans les résultats.</li><li>Nous n'affichons jamais de chances d'admission.</li><li>Nous ne vendons et ne transmettons aucune coordonnée d'élève.</li><li>Tout contenu payé par une école est signalé.</li></ol><p style="margin-top:22px"><button class="lk" data-v35="methode">Voir comment le coach classe les formations</button></p></div></div>
    <div class="lg-als" style="padding-top:0"><div class="lg-in"><h2>Vos questions</h2><div class="lg-fq">${[
      ["Combien ça coûte ?", "Rien pendant la version de test. Ensuite, l'abonnement est annuel. Le prix est écrit dans un contrat signé avant tout paiement."],
      ["Les lycéens voient-ils aussi les écoles qui ne sont pas partenaires ?", `Oui. Le coach et la recherche couvrent les ${nf(PS_META.n)} formations de Parcoursup. Une école partenaire a en plus sa page, les messages et les inscriptions à ses portes ouvertes.`],
      ["Le coach recommande-t-il davantage les écoles partenaires ?", "Non. Le classement dépend uniquement des réponses du lycéen. À égalité, l'ordre est alphabétique."],
      ["StudLink est-il lié à Parcoursup ?", "Non. StudLink est indépendant et utilise les données ouvertes de Parcoursup. Les vœux se font toujours sur Parcoursup."],
      ["Que se passe-t-il quand Parcoursup sera remplacé ?", "StudLink intervient avant les vœux, quand l'élève cherche ce qui lui plaît. Cette étape restera, quel que soit l'outil officiel."]
    ].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></div>
    <div class="lgs-k" id="sform"><div class="lg-in"><h2>Montrez-nous votre formation. On vous montre ce qu'en voit un lycéen.</h2><p>Écrivez-nous avec le nom de votre école. Eliot et Baptiste, les fondateurs, vous répondent.</p><div class="copyrow"><code id="mail">contact@studlink.eu</code><button data-act="copy">Copier l'adresse</button></div></div></div>
    <div class="lg-ft" style="padding:30px 0 40px"><div class="lg-in"><div class="f" style="margin:0;border:0;padding:0">${legalLinks()}</div></div></div></section>`;
  };

  /* ---------- les gestes ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-lg]"); if (!b) return; const a = b.dataset.lg, v = b.dataset.v;
    if (a === "va") { e.preventDefault(); if (v === "parents" && !ok()) return go("coach"); push({ name: v }); }
    else if (a === "av") { UI.lgav.r[UI.lgav.k++] = +v; document.getElementById("lgpl").innerHTML = frTypo(plaque()); const q = document.querySelector("#lgpl .lg-b"); if (q) q.focus({ preventScroll: true }); }
    else if (a === "avre") { UI.lgav = null; document.getElementById("lgpl").innerHTML = frTypo(plaque()); }
    else if (a === "tl") { UI.lgt = +v; const m = document.getElementById("main"), t = m.scrollTop; rerender(); m.scrollTop = t; }
    else if (a === "dit") {
      const A = UI.lgA; if (!A) return; const i = +b.dataset.i, k = +b.dataset.k, c = A.rows[i][k], l = A.labs[k], s = document.getElementById("lgsay"); if (!s) return;
      document.querySelectorAll(".lg-c[aria-pressed=true]").forEach(x => x.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); s.style.setProperty("--lc", COL[i]);
      s.innerHTML = frTypo(`<b>${esc(nomF(getF(D.results.recos[i].id))[0])}, ${esc(bas(l.l))} : ${ST[c.st]}.</b> ${esc(c.t)}. Ce critère compte pour ${Math.round(c.w / A.tot * 100)} % du total.`);
    }
  }, true);
  const rd = render, rr = rerender;
  const suite = () => { try { haut(); const v = cur(), q = !v && UI.tab === "coach" && !!me() && D.coach.msgs.length && !D.coach.done; document.body.classList.toggle("lg-q", !!q); } catch (e) { } };
  render = function () { const r = rd.apply(this, arguments); suite(); return r; };
  rerender = function () { const r = rr.apply(this, arguments); suite(); return r; };
  /* lien direct des affiches : #f=btsa-gpn ouvre la formation et révèle son nom */
  try {
    const m = (location.hash || "").match(/[#&]f=([a-z0-9-]+)/);
    if (m && FBY[m[1]]) setTimeout(() => { try { push({ name: "formation", id: m[1] }); history.replaceState(null, "", location.pathname + location.search); } catch (e) { } }, 350);
  } catch (e) { }
})();
