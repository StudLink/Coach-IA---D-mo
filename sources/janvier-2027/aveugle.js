/* ================================================================
   StudLink, janvier 2027 : le test à l'aveugle
   L'élève choisit des situations vécues sans voir le nom de la
   formation. Ses choix deviennent un critère du classement, puis
   les noms se dévoilent. Chaque scène part du programme de la fiche.
   ================================================================ */
(function () {
  /* [formation, scène] */
  const S = [
    ["but-tc", "Tu interroges trente personnes dans la rue sur un nouveau produit. L'après-midi, tu présentes tes conclusions devant la classe."],
    ["bts-ndrc", "Tu joues une négociation devant un jury. Le client trouve ton prix trop haut. Tu as dix minutes pour le convaincre."],
    ["but-gea", "On te donne les comptes d'une entreprise qui perd de l'argent. Tu cherches où, et tu proposes deux solutions."],
    ["bts-mco", "Tu changes la disposition d'un rayon. Le samedi soir, tu regardes si les ventes ont monté."],
    ["bts-banque", "Un couple veut acheter son premier logement. Tu calcules ce qu'il peut emprunter, et tu lui expliques avec des mots simples."],
    ["bts-assurance", "Une cave a été inondée. Tu relis le contrat, tu appelles la famille, et tu expliques ce qui sera remboursé."],
    ["bts-cg", "Il manque 12 euros dans un tableau de trois cents lignes. Tu cherches jusqu'à ce que tu trouves."],
    ["but-info", "Ton programme plante depuis deux heures. Tu relis chaque ligne, et tu trouves enfin l'erreur."],
    ["but-rt", "Dans un réseau d'entraînement, tu cherches la faille avant les autres. Ensuite, tu la refermes."],
    ["but-sd", "On te donne tous les trajets à vélo d'une ville pendant un an. Tu montres en un graphique où il manque des stations."],
    ["but-gmp", "Le matin, tu dessines une pièce en 3D. L'après-midi, tu la tiens dans ta main, sortie de la machine."],
    ["but-gim", "Une machine s'est arrêtée. Tu as un appareil de mesure, un plan et une heure pour trouver la panne."],
    ["but-geii", "Tu câbles une carte électronique, puis tu la programmes pour qu'un petit robot suive une ligne."],
    ["cpge-mpsi", "Tu cherches un problème de maths pendant trois heures. Tu n'as pas la réponse, mais tu as une piste."],
    ["but-chimie", "En blouse et en lunettes, tu fabriques un produit au laboratoire. Puis tu vérifies s'il est assez pur."],
    ["lic-vie", "Tu observes des cellules au microscope. Tu dessines ce que tu vois, et tu l'expliques dans un compte rendu."],
    ["lic-physique", "Une balle tombe. Tu dois décrire son mouvement avec des équations, puis vérifier avec une mesure."],
    ["lic-math", "On te demande de prouver une chose qui paraît évidente. Ça te prend deux pages."],
    ["ifsi", "Il est 7 heures. Tu aides une personne âgée à se lever, tu prends sa tension, et tu notes ce qui a changé."],
    ["pass", "Tu apprends des dizaines de pages d'anatomie chaque semaine, avec un planning que tu fais toi-même."],
    ["ergo", "Une personne ne peut plus utiliser sa main droite. Tu cherches avec elle une autre façon de cuisiner."],
    ["bts-abm", "Tu analyses des échantillons de sang. Un résultat est bizarre. Tu recommences avant de prévenir."],
    ["bts-ol", "Tu règles une monture au millimètre, puis tu conseilles la personne qui va la porter."],
    ["de-es", "Un adolescent refuse de te parler. Tu restes là. Une heure plus tard, vous faites une partie de cartes."],
    ["but-cs", "Des jeunes d'un quartier veulent un studio de musique. Tu cherches le lieu et l'argent avec eux."],
    ["prof-ecoles", "Tu expliques les fractions à des enfants de 9 ans avec une pizza en papier. Trois n'ont pas compris. Tu recommences autrement."],
    ["lic-droit", "Deux voisins se disputent. Tu cherches la règle, tu l'appliques à leur histoire, et tu écris qui a raison."],
    ["but-cj", "Tu prépares le dossier d'un salarié licencié : les dates, le contrat, les preuves. Tout doit être dans l'ordre."],
    ["lic-scpo", "Tu compares deux façons de voter, et tu montres que le résultat n'aurait pas été le même."],
    ["dnmade-graphisme", "Tu refais dix fois la même affiche. À la onzième, ton professeur s'arrête devant."],
    ["bts-mode", "Tu dessines un patron, tu coupes le tissu, et la manche tombe mal. Tu découds et tu recommences."],
    ["dnmade-espace", "Tu as une pièce de 12 mètres carrés pour quatre personnes. Tu fais une maquette pour que tout rentre."],
    ["but-infocom", "Une association a un message à faire passer et aucun budget. Tu trouves l'idée, le texte et le bon moment."],
    ["lic-infocom", "Tu lis la même information dans cinq journaux, et tu montres ce que chacun a laissé de côté."],
    ["lic-lea", "Tu traduis un contrat dans une autre langue. Tu hésites vingt minutes sur un mot qui a deux sens."],
    ["lic-llcer", "Tu lis un roman étranger dans sa langue, lentement, et tu écris ce qu'il dit du pays."],
    ["bts-tourisme", "Vingt voyageurs, un vol annulé, un hôtel complet. Tu refais le programme au téléphone, en anglais."],
    ["lic-staps", "Tu mesures le souffle d'un coureur, tu lui expliques les chiffres, puis tu construis son entraînement."],
    ["bpjeps", "Quinze enfants n'ont pas envie de courir. Tu inventes un jeu, et dix minutes plus tard ils courent tous."],
    ["lic-histoire", "On te donne une lettre de 1917, sans nom ni adresse. Tu cherches qui l'a écrite, et pourquoi."],
    ["lic-psy", "Tu montes une expérience pour savoir si le bruit change la mémoire. Puis tu comptes les résultats."],
    ["lic-socio", "Tu passes l'après-midi à écouter les habitants d'un immeuble, puis tu cherches ce qui revient."],
    ["lic-philo", "« Faut-il toujours dire la vérité ? » Tu as quatre heures et des feuilles blanches."],
    ["btsa-gpn", "Il est 6 heures, il pleut, et tu comptes les oiseaux d'un marais avec des jumelles."],
    ["btsa-ap", "Le jardin est vide. Tu choisis les plantes, tu dessines les allées, puis tu prends la pelle."],
    ["bts-eau", "Tu prélèves l'eau d'une rivière, tu l'analyses, et tu dis ce qu'il faut pour la rendre potable."],
    ["bts-batiment", "Le béton arrive dans une heure et il manque deux personnes. Tu réorganises le chantier."],
    ["ensa", "Tu construis une maquette pendant des jours, puis tu la défends devant trois professeurs qui ne sont pas d'accord."],
    ["bts-mhr", "Quarante clients, une cuisine à 35 degrés, et une table qui change d'avis. Tu gardes ton calme."],
    ["bts-audiovisuel", "Tu montes la même scène trois fois : drôle, triste, inquiétante. Les images n'ont pas changé."],
    ["bach-jv", "Ton niveau de jeu est trop facile. Tu changes la hauteur d'un saut, et tu fais tester dix personnes."],
    ["but-mlt", "Un bateau a trois jours de retard. Tu trouves un autre trajet pour que les magasins soient livrés."],
    ["bts-aero", "Tu contrôles un moteur d'avion pièce par pièce, et tu notes tout. Rien ne doit manquer."],
    ["but-hse", "Tu visites une usine pour trouver ce qui pourrait blesser quelqu'un, avant que ça arrive."]
  ].filter(x => FBY[x[0]]);
  const N = 12, st = () => { const a = D.av = D.av && typeof D.av === "object" ? D.av : {}; a.r = a.r || {}; return a; };
  const sh = f => v34Short(f), uniq = a => [...new Set(a)];
  const oui = () => Object.keys(st().r).filter(i => st().r[i] === 1 && S[i]).map(i => FBY[S[i][0]]);
  const non = () => Object.keys(st().r).filter(i => st().r[i] === -1 && S[i]).map(i => FBY[S[i][0]]);
  window.SLAV = { S, oui, non };

  /* ---------- le critère : ce que l'élève a aimé sans le savoir ---------- */
  const near = (f, g) => f.id === g.id ? 1 : simF(f, g) * (f.dom[0] === g.dom[0] ? 1 : f.dom.some(d => g.dom.includes(d)) ? .85 : .6);
  const ev0 = evidence;
  evidence = function () {
    const ev = ev0.apply(this, arguments), a = D.av && D.av.r ? JSON.stringify(D.av.r) + (D.av.off ? "x" : "") : "";
    if (ev._av === a) return ev; ev._av = a; ev._picked = null; ev.crits = ev.crits.filter(c => c.k !== "av");
    const y = a && !D.av.off ? oui() : [], n = a ? non() : [];
    if (y.length >= 2) ev.crits.push({ k: "av", s: "Ton test à l'aveugle", ans: [], l: "Ce que tu as aimé à l'aveugle", w: Math.min(2.5, 1.2 + .2 * y.length), test: f => {
      const p = y.map(g => near(f, g)).sort((u, v) => v - u), q = Math.max(0, ...n.map(g => near(f, g))), b = p[0] * .8 + (p[1] || 0) * .2;
      if (y.some(g => g.id === f.id)) return { m: 1 }; if (n.some(g => g.id === f.id)) return { m: .15 };
      return { m: Math.max(0, Math.min(1, q > b + .1 ? b * .6 : b * 1.08)) };
    } });
    return ev;
  };
  try { V34_CRIT_L.av = "Ton test à l'aveugle"; } catch (e) { }
  try { V35_CRIT_P.av = "ses choix au test à l'aveugle"; } catch (e) { }
  const say0 = v34Say;
  v34Say = function (r, f, yes) { return r.k === "av" ? (yes ? "proche de ce que tu as choisi à l'aveugle" : "loin de ce que tu as choisi à l'aveugle") : say0.apply(this, arguments); };

  /* ---------- les douze scènes : la moitié près de ce qu'il cherche, la moitié ailleurs ---------- */
  function tirer() {
    const a = st(), ev = evidence(), vu = new Set(Object.keys(a.r).map(Number)), d = new Set(ev.doms.length ? ev.doms : ev.idoms), top = new Set(((D.results && D.results.recos) || []).map(r => r.id));
    let h = 7; const k0 = Object.keys(a.r).length + (D.coach.answers || []).length; const rnd = () => (h = (h * 9301 + 49297 + k0 * 131) % 233280) / 233280;
    const L = S.map((x, i) => ({ i, f: FBY[x[0]] })).filter(x => !vu.has(x.i)).map(x => Object.assign(x, { z: rnd() }));
    const pres = L.filter(x => x.f.dom.some(q => d.has(q))).sort((x, y) => (top.has(y.f.id) - top.has(x.f.id)) || x.z - y.z), loin = L.filter(x => !x.f.dom.some(q => d.has(q))).sort((x, y) => x.z - y.z), out = [], doms = {};
    pres.slice(0, d.size ? 6 : 0).forEach(x => out.push(x));
    loin.forEach(x => { if (out.length < N && !doms[x.f.dom[0]]) { doms[x.f.dom[0]] = 1; out.push(x); } });
    pres.slice(6).concat(loin).forEach(x => { if (out.length < N && !out.includes(x)) out.push(x); });
    return out.sort((x, y) => x.z - y.z).map(x => x.i);
  }
  function debut() { const a = st(); if (S.length - Object.keys(a.r).length < 6) a.r = {}; a.d = tirer(); a.k = 0; a.fin = 0; a.avant = ((D.results && D.results.recos) || []).slice(0, 5).map(r => [r.id, r.score]); save(); }
  function choisir(v) {
    const a = st(), i = a.d && a.d[a.k]; if (i == null) return; a.r[i] = v; a.k++;
    if (a.k >= a.d.length) finir(); else save();
    rerender(); const c = document.querySelector(".av-c"); if (c) c.focus({ preventScroll: true });
  }
  function finir() {
    const a = st(); a.fin = 1; EVC.key = ""; EVC.ev = null;
    if (D.coach.done && D.results && D.results.level === "ok") { const r = localResults(evidence()); if (r && r.level === "ok") D.results = r; }
    a.apres = ((D.results && D.results.recos) || []).slice(0, 5).map(r => [r.id, r.score]); try { v35Count("aveugle_fini"); } catch (e) { } save();
  }

  /* ---------- les écrans ---------- */
  const cache = (n, on) => `<span class="av-nom${on ? " on" : ""}"><b>${esc(n)}</b><i aria-hidden="true"></i></span>`;
  function carteFr(fs) {
    try {
      const { ofE } = mapCities(), P = new Map(), ids = new Set(fs.map(f => f.id)), reg = prof().reg;
      for (let i = 0; i < PS.length; i++) { if (!ids.has(PS_F[PS[i][0]])) continue; const c = ofE[PS[i][1]]; if (c) P.set(c, (P.get(c) || 0) + 1); }
      if (!P.size) return ""; const mx = Math.max(...P.values());
      return `<figure class="av-map"><svg viewBox="20 0 960 960" role="img" aria-label="Les ${nf(P.size)} villes où ces formations existent">${MAPD.reg.map(r => `<path class="r${String(r.r) === String(reg) ? " on" : ""}" d="${r.d}"/>`).join("")}${MAPD.dom.map(r => `<path class="r${String(r.r) === String(reg) ? " on" : ""}" d="${r.d}"/>`).join("")}${[...P.entries()].map(([c, n], k) => `<circle cx="${c.x}" cy="${c.y}" r="${(6 + 12 * Math.sqrt(n / mx)).toFixed(1)}" style="--i:${k % 24}"/>`).join("")}</svg><figcaption><b>${nf(P.size)} ville${P.size > 1 ? "s" : ""}</b> où tu peux suivre au moins une de ces formations.</figcaption></figure>`;
    } catch (e) { return ""; }
  }
  TITLES.aveugle = "Test à l'aveugle";
  VIEWS.aveugle = function () {
    const a = st();
    if (a.d && !a.fin && a.d[a.k] != null) {
      const i = a.d[a.k];
      return `<section class="screen av"><div class="av-h"><span><b>${a.k + 1}</b> sur ${a.d.length}</span><div class="av-t" aria-hidden="true">${a.d.map((x, k) => `<i class="${k < a.k ? (a.r[x] === 1 ? "o" : "n") : k === a.k ? "c" : ""}"></i>`).join("")}</div></div>
        <div class="av-z"><article class="av-c" id="avc" tabindex="-1"><p>${esc(S[i][1])}</p><footer><span>Formation</span>${cache("Formation cachée")}</footer><span class="av-s o" aria-hidden="true">Ça me tente</span><span class="av-s n" aria-hidden="true">Pas pour moi</span></article></div>
        <div class="av-b"><button type="button" class="btn ghost" data-av="n">Pas pour moi</button><button type="button" class="btn primary" data-av="o">Ça me tente</button></div>
        <button type="button" class="linkbtn av-p" data-av="p">Je ne sais pas</button></section>`;
    }
    if (a.fin) return bilan(a);
    return `<section class="screen av av-i"><h1 class="h1">Choisis sans voir le nom.</h1><p class="lead">On a tous des idées toutes faites sur les BTS, la fac ou la prépa. Ici, tu lis une situation vécue. Tu dis si elle te tente. Le nom de la formation n'apparaît qu'à la fin.</p>
      <div class="av-ex"><p>« ${esc(S[10][1])} »</p><footer><span>Formation</span>${cache("Formation cachée")}</footer></div>
      <ul class="av-l"><li>Douze situations, deux minutes.</li><li>Il n'y a pas de bonne réponse.</li><li>${D.coach.done ? "Tes choix comptent ensuite dans ton classement." : "Fais aussi les dix questions du coach : tes choix compteront dans ton classement."}</li></ul>
      <button type="button" class="btn primary block" data-av="go">Commencer</button></section>`;
  };
  function bilan(a) {
    const vus = a.d.filter(i => S[i]), y = vus.filter(i => a.r[i] === 1), n = vus.filter(i => a.r[i] === -1), rec = ((D.results && D.results.recos) || []).map(r => r.id), av = (a.avant || []).map(x => x[0]), ev = evidence(), d = new Set(ev.doms), g = i => FBY[S[i][0]];
    const P = Object.fromEntries((D.results && D.results.recos || []).map(r => [r.id, r.score])), O = Object.fromEntries(a.avant || []);
    const tag = f => av.includes(f.id) ? ["Déjà dans tes pistes", "k"] : f.dom.some(q => d.has(q)) ? ["Dans ton domaine", "k"] : ["Tu n'en avais pas parlé", "s"];
    const L = y.map((i, k) => { const f = g(i), t = tag(f); return `<li style="--i:${k}"><p>${esc(S[i][1])}</p><button type="button" class="av-f" data-act="open" data-id="${esc(f.id)}">${cache(f.nom, 1)}${I.chev}</button><small class="${t[1]}">${t[0]}</small></li>`; }).join("");
    const att = n.map(g).filter(f => rec.slice(0, 5).includes(f.id) || av.slice(0, 3).includes(f.id)), sur = y.map(g).filter(f => !f.dom.some(q => d.has(q)) && !av.includes(f.id));
    const ap = (a.apres || []).slice(0, 5), bouge = ap.length && y.length >= 2;
    const mv = ap.map(([id, s], k) => { const f = getF(id); if (!f) return ""; const o = av.indexOf(id), z = o < 0 ? "Nouvelle" : o > k ? `+ ${o - k} place${o - k > 1 ? "s" : ""}` : o < k ? `− ${k - o} place${k - o > 1 ? "s" : ""}` : "Même place"; return `<li><span>${k + 1}</span><b>${esc(sh(f))}</b><em>${s != null ? `${s} %${O[id] != null && O[id] !== s ? ` <small>avant ${O[id]} %</small>` : ""}` : ""}</em><i class="${o < 0 || o > k ? "u" : ""}">${z}</i></li>`; }).join("");
    const D2 = {}; y.map(g).forEach(f => { D2[f.dom[0]] = (D2[f.dom[0]] || 0) + 1; }); const best = Object.entries(D2).sort((u, v) => v[1] - u[1])[0];
    if (!y.length) return `<section class="screen av"><h1 class="h1">Rien ne t'a tenté.</h1><p class="lead">Ça arrive, et c'est une vraie information. Essaie douze autres situations, ou parles-en avec ton professeur principal.</p><button type="button" class="btn primary block" data-av="go">Essayer d'autres situations</button></section>`;
    return `<section class="screen av av-r"><h1 class="h1">Voilà ce que tu as choisi sans le savoir.</h1><p class="lead">${y.length === 1 ? "Une situation t'a tenté." : `${y.length} situations t'ont tenté.`} ${best && best[1] >= 2 ? `Ce qui revient le plus : ${esc(DOMBY[best[0]].l.replace(/ & /g, " et ").toLowerCase())}.` : y.length > 1 ? "Elles viennent de domaines différents." : ""}</p>
      <ul class="av-y">${L}</ul>
      ${sur.length ? `<div class="avb s"><h2>La surprise</h2><p>Tu n'avais pas parlé ${sur.length > 1 ? "de ces domaines" : "de ce domaine"} : ${esc(listFr(uniq(sur.map(f => DOMBY[f.dom[0]].l.replace(/ & /g, " et ").toLowerCase()))))}. Lis la fiche avant de dire non.</p></div>` : ""}
      ${att.length ? `<div class="avb a"><h2>À vérifier</h2><p>Tu as dit « pas pour moi » à ${att.length > 1 ? "des situations tirées" : "une situation tirée"} de tes pistes : ${esc(listFr(uniq(att.map(sh))))}. Demande-toi si c'est la formation que tu aimes, ou son image.</p><button type="button" class="btn ghost" data-gd="ask" data-q="non" data-f="${esc(att[0].id)}">Ce qui pourrait ne pas me plaire</button></div>` : ""}
      ${bouge && D.coach.done ? `<div class="av-m"><h2>Ton classement, avec ce test</h2><ol>${mv}</ol><p class="fine">Le test compte comme un critère de plus, à côté de tes dix réponses. Ce n'est pas une chance d'admission.</p><button type="button" class="linkbtn" data-av="off">${a.off ? "Compter ce test dans mon classement" : "Ne pas compter ce test"}</button></div>` : D.coach.done ? `<p class="fine">Il faut au moins deux situations choisies pour que le test compte dans ton classement.</p>` : ""}
      ${defi(a)}
      ${carteFr(uniq(y.map(g)))}
      <div class="av-e"><button type="button" class="btn primary" data-act="tab" data-v="forms">Voir mes formations</button><button type="button" class="btn ghost" data-av="go">Douze autres situations</button></div></section>`;
  }

  /* ---------- faire deviner ses choix à un proche ----------
     Le lien contient seulement les numéros des situations et les choix, sans prénom. Il expire au bout de 30 jours. */
  const lien = () => { const a = st(), s = (a.d || []).filter(i => S[i] && a.r[i]).map(i => [i, a.r[i]]); return siteURL() + "#t=" + v35B64(JSON.stringify({ v: 1, x: isoOf(new Date(Date.now() + 30 * 864e5)), s })); };
  const defi = a => (a.d || []).filter(i => a.r[i]).length >= 6 ? `<div class="av-du"><h2>Qui te connaît le mieux ?</h2><p>Envoie ces situations à un ami ou à un parent. Il devine ce que tu as choisi. Puis vous en parlez.</p><button type="button" class="btn" data-av="defi">Envoyer le défi</button><p class="fine">Le lien ne contient ni ton prénom ni tes réponses au coach.</p></div>` : "";
  TITLES.duel = "Le défi";
  VIEWS.duel = function (v) {
    const d = v.d, n = d.s.length; v.g = v.g || [];
    if (d.x < isoOf(new Date())) return `<section class="screen av"><h1 class="h1">Ce défi a expiré.</h1><p class="lead">Un lien StudLink marche pendant 30 jours. Demande à la personne de t'en envoyer un nouveau.</p><button type="button" class="btn primary block" data-av="mien">Découvrir StudLink</button></section>`;
    if (v.k == null) return `<section class="screen av av-i"><h1 class="h1">Tu crois bien connaître cette personne ?</h1><p class="lead">Quelqu'un que tu connais a lu ${n} situations d'études, sans voir le nom des formations. Devine ce qui l'a tenté.</p><button type="button" class="btn primary block" data-av="dgo">Commencer</button><p class="fine">Deux minutes, sans compte. Rien n'est envoyé.</p></section>`;
    if (v.k < n) return `<section class="screen av"><div class="av-h"><span><b>${v.k + 1}</b> sur ${n}</span><div class="av-t" aria-hidden="true">${d.s.map((x, k) => `<i class="${k < v.k ? (v.g[k] === 1 ? "o" : "n") : k === v.k ? "c" : ""}"></i>`).join("")}</div></div><div class="av-z"><article class="av-c fixe" tabindex="-1"><p>${esc(S[d.s[v.k][0]][1])}</p><footer><span>Formation</span>${cache("Formation cachée")}</footer></article></div><div class="av-b"><button type="button" class="btn ghost" data-av="dn">Pas du tout</button><button type="button" class="btn primary" data-av="dy">Ça l'a tenté</button></div></section>`;
    const ok = d.s.filter((x, k) => x[1] === v.g[k]).length, ko = d.s.map((x, k) => [x, v.g[k]]).filter(([x, g]) => x[1] !== g);
    return `<section class="screen av av-r"><h1 class="h1">Tu as deviné ${ok} choix sur ${n}.</h1><p class="lead">${ok === n ? "Rien ne t'a échappé." : ok >= n * .75 ? "Tu connais bien cette personne." : ok >= n * .5 ? "Il te reste des choses à découvrir." : "Cette personne te surprend. C'est une bonne raison d'en parler."}</p>
      ${ko.length ? `<h2 class="av-h2">Là où tu t'es trompé</h2><ul class="av-y">${ko.slice(0, 6).map(([x], k) => `<li style="--i:${k}"><p>${esc(S[x[0]][1])}</p><span class="av-f">${cache(FBY[S[x[0]][0]].nom, 1)}</span><small class="s">${x[1] === 1 ? "Ça l'a tenté." : "Ça ne l'a pas tenté."}</small></li>`).join("")}</ul>` : ""}
      <div class="avb s"><h2>Et maintenant ?</h2><p>Demande-lui pourquoi. Une seule question suffit : « Qu'est-ce qui t'a plu là-dedans ? »</p></div>
      <button type="button" class="btn primary block" data-av="mien">Faire mon propre test</button></section>`;
  };
  const ouvrir = () => { const m = (location.hash || "").match(/[#&]t=([A-Za-z0-9_-]+)/); if (!m) return; let d = null; try { d = JSON.parse(v35UnB64(m[1])); } catch (e) { } if (!d || d.v !== 1 || !Array.isArray(d.s)) return; d.s = d.s.filter(x => Array.isArray(x) && S[x[0]] && (x[1] === 1 || x[1] === -1)).slice(0, 12); d.x = /^\d{4}-\d\d-\d\d$/.test(d.x) ? d.x : "2000-01-01"; if (d.s.length < 3) return; UI.stack = [{ name: "duel", d }]; document.body.classList.add("v35par"); render(); };

  /* ---------- gestes ---------- */
  function lancer(v) { const c = document.getElementById("avc"); if (!c || c.dataset.g) return; c.dataset.g = 1; if (calm() || !v) return choisir(v); c.style.transition = "transform .24s cubic-bezier(.4,0,1,1),opacity .24s"; c.style.transform = `translateX(${v > 0 ? 120 : -120}%) rotate(${v > 0 ? 14 : -14}deg)`; c.style.opacity = "0"; setTimeout(() => choisir(v), 220); }
  window.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target.closest("[data-av]") : null; if (!t) return; e.preventDefault(); e.stopPropagation(); const k = t.dataset.av;
    if (k === "open") return push({ name: "aveugle" });
    if (k === "go") { debut(); rerender(); const m = document.getElementById("main"); if (m) m.scrollTop = 0; return; }
    if (k === "off") { const a = st(); a.off = a.off ? 0 : 1; finir(); return rerender(); }
    const v = UI.stack[UI.stack.length - 1];
    if (k === "defi") { const u = lien(); try { v35Count("defi_envoye"); } catch (x) { } if (navigator.share) return navigator.share({ title: "Qui me connaît le mieux ?", text: "Devine ce que j'ai choisi, en deux minutes.", url: u }).catch(() => { }); return v35Copy(u, "Lien copié : envoie-le à un ami ou à un parent"); }
    if (k === "dgo") { v.k = 0; v.g = []; return rerender(); }
    if (k === "dy" || k === "dn") { v.g[v.k] = k === "dy" ? 1 : -1; v.k++; rerender(); const c = document.querySelector(".av-c"); if (c) c.focus({ preventScroll: true }); else { const m = document.getElementById("main"); if (m) m.scrollTop = 0; } return; }
    if (k === "mien") { document.body.classList.remove("v35par"); try { history.replaceState(null, "", location.pathname + location.search); } catch (x) { } UI.stack = []; UI.tab = "home"; if (session) { render(); return push({ name: "aveugle" }); } render(); const m = document.getElementById("main"); if (m) m.scrollTop = 0; window.scrollTo(0, 0); return; }
    lancer(k === "o" ? 1 : k === "n" ? -1 : 0);
  }, true);
  let g = null;
  document.addEventListener("pointerdown", e => { const c = e.target && e.target.closest ? e.target.closest("#avc") : null; if (!c || e.button) return; g = { c, x: e.clientX, y: e.clientY, on: 0 }; });
  document.addEventListener("pointermove", e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.on) { if (Math.abs(dx) < 8) return; if (Math.abs(dy) > Math.abs(dx)) { g = null; return; } g.on = 1; try { g.c.setPointerCapture(e.pointerId); } catch (x) { } } g.dx = dx; g.c.style.transition = "none"; g.c.style.transform = `translateX(${dx}px) rotate(${dx / 26}deg)`; g.c.style.setProperty("--o", Math.min(1, Math.max(0, dx / 110))); g.c.style.setProperty("--n", Math.min(1, Math.max(0, -dx / 110))); });
  const fin = () => { if (!g) return; const { c, dx = 0, on } = g; g = null; if (!on) return; if (Math.abs(dx) > 100) return lancer(dx > 0 ? 1 : -1); c.style.transition = "transform .3s cubic-bezier(.2,.9,.3,1)"; c.style.transform = ""; c.style.setProperty("--o", 0); c.style.setProperty("--n", 0); };
  document.addEventListener("pointerup", fin); document.addEventListener("pointercancel", fin);
  document.addEventListener("keydown", e => { const v = UI.stack[UI.stack.length - 1]; if (!v || v.name !== "aveugle" || !document.getElementById("avc")) return; if (e.key === "ArrowRight") { e.preventDefault(); lancer(1); } if (e.key === "ArrowLeft") { e.preventDefault(); lancer(-1); } });

  const rd0 = render, rr0 = rerender, nu = () => { const v = UI.stack[UI.stack.length - 1]; if (v && v.name === "duel") document.body.classList.add("v35par"); };
  render = function () { const r = rd0.apply(this, arguments); nu(); return r; };
  rerender = function () { const r = rr0.apply(this, arguments); nu(); return r; };
  try { ouvrir(); window.addEventListener("hashchange", ouvrir); } catch (e) { }

  /* ---------- les entrées : l'accueil et les résultats ---------- */
  const carte = c => { const a = D.av || {}, fait = a.fin, enc = a.d && !a.fin && a.k; return `<button type="button" class="av-in ${c}" data-av="open"><span class="av-in-t"><b>${fait ? "Ton test à l'aveugle" : "Le test à l'aveugle"}</b><small>${fait ? "Revoir ce que tu as choisi, ou en refaire un" : enc ? `Reprendre à la situation ${a.k + 1}` : "Choisis des situations sans voir le nom de la formation"}</small></span><span class="av-nom" aria-hidden="true"><b>BUT, licence, prépa…</b><i></i></span></button>`; };
  const h0 = SCREENS.home;
  SCREENS.home = function () { let h = h0.apply(this, arguments); try { const p = h.indexOf("<h2>Tes pistes</h2>"), k = p >= 0 ? h.lastIndexOf("<section", p) : h.indexOf('<section class="v31-sec v37-sec v42sw-s">'); if (k >= 0) h = h.slice(0, k) + `<section class="v31-sec v37-sec">${carte("")}</section>` + h.slice(k); } catch (e) { } return h; };
  const r0 = v37Reco;
  v37Reco = function (r) { let h = r0.apply(this, arguments); try { if (!r || r.level !== "ok") return h; const k = h.search(/<div class="sec-h[^"]*"><h2>\d+ autres? pistes?/), c = `<div class="av-w">${carte("")}</div>`; if (k >= 0) h = h.slice(0, k) + c + h.slice(k); else { const z = h.indexOf('<div class="card v37go">'); h = z > 0 ? h.slice(0, z) + c + h.slice(z) : h + c; } } catch (e) { } return h; };
})();
