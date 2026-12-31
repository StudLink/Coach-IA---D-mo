/* ================================================================
   StudLink · l'accueil public
   Remplace welcomeHTML. Les données viennent du catalogue de l'application.
   ================================================================ */
(function () {
  let A = {}; try { const el = document.getElementById("sl-d-A3D"); A = JSON.parse(el.textContent); el.remove(); window.SLA = A; } catch (e) { return; }
  const ORD = ["sante", "info", "arts", "sci", "biz", "sport", "transport", "inge", "shs", "env", "media", "droit", "social", "archi", "audio", "langues", "hotel", "finance", "defense"];
  const COURT = { sante: "Santé", info: "Numérique", arts: "Arts, design", sci: "Sciences", biz: "Commerce", sport: "Sport", transport: "Transport", inge: "Industrie", shs: "Lettres", env: "Nature", media: "Communication", droit: "Droit", social: "Social", archi: "Architecture", audio: "Cinéma, jeu", langues: "Langues", hotel: "Cuisine, tourisme", finance: "Finance", defense: "Sécurité" };
  const DUR = [[0, "Peu importe"], [2, "2 ans ou moins"], [3, "3 ou 4 ans"], [5, "5 ans et plus"]], ALT = [[0, "Avec ou sans"], [1, "En alternance"]];
  const S = UI.ac = UI.ac || { dom: "", tab: "sante", dur: 0, alt: 0, pan: "", av: 0, rep: [], vu: false };
  const I = (n, s, w) => ico(n, s || 22, w || 2.4), FL = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`, FG = FL.replace("<svg", '<svg style="transform:scaleX(-1)"');
  const OK = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`, NON = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>`;
  const situ = id => { const x = window.SLAV && SLAV.S.find(s => s[0] === id); return x ? x[1] : ""; };
  const ans = f => parseInt((/\d+/.exec(f.duree) || [0])[0], 10), etab = f => { try { return agg(f.id).e || 0; } catch (e) { return 0; } };
  const passe = f => (!S.dur || (S.dur === 2 ? ans(f) && ans(f) <= 2 : S.dur === 3 ? ans(f) === 3 || ans(f) === 4 : ans(f) >= 5)) && (!S.alt || f.alt);
  const liste = d => F.filter(f => (!d || f.dom.includes(d)) && passe(f) && etab(f) > 0).sort((a, b) => (b.dom[0] === d) - (a.dom[0] === d) || !!situ(b.id) - !!situ(a.id) || etab(b) - etab(a));

  /* un objet par métier : on lit le nom de la formation, sinon on prend l'objet du domaine */
  const OBJ = [["lunettes", /optic|orthopt/i], ["os_patte", /vétér|animal|animaux|canin|équi/i], ["mannequin", /mode\b|textile|costume|vêtement|couture/i], ["cubes", /enfan|professeur|enseign|éducat|école primaire/i], ["casque", /audiovisuel|\bson\b|musi|spectacle/i], ["manette", /jeu|animation 3|cinéma d'animation/i], ["valise", /touris|voyage/i], ["camion", /logisti|transport/i], ["gelules", /pharma|^pass\b|médecine|kiné|parcours d'accès|l\.as/i], ["microscope", /biolog|biotech|biomédic|vivant|sciences de la vie|analyses/i], ["robot", /automat|robot|données|intelligence|microtech|informatique et réseaux|informatique industrielle/i], ["ampoule", /électr|énerg|photon|nucléa|fluides|lumière/i], ["cle", /mainten|mécan|véhic|motoris|chaudron|industriel/i], ["grue", /bâtiment|travaux|construct|génie civil/i], ["mesure", /agencement|architect|géomètre|design|espace|objet|produits/i], ["arbre", /paysag|forêt|nature|agricol|agrono|environnement|horticol|végét/i], ["globe", /langue|internation|géograph|géolog|llcer|\blea\b/i], ["balance", /droit|jurid|juriste|justice|politique/i], ["boutique", /commerc|vente|négociation|marketing|distribution/i], ["telephone", /communication|multimédia|digital|journal/i], ["calculette", /compta|gestion|assurance|financ|banque|économ|mathém/i]];
  window.SLobj = f => { const x = OBJ.find(o => o[1].test(f.nom) && A.ob[o[0]]); return x ? A.ob[x[0]] : null; };
  const image = (f, d, i) => { const n = f.nom, x = OBJ.find(o => o[1].test(n) && A.ob[o[0]]); return x ? A.ob[x[0]] : A.ca[(f.dom.includes(d) ? d : f.dom[0]) + "-" + (i % 2)]; };

  /* ---------- morceaux ---------- */
  /* une carte sur deux porte une vraie photo, jamais deux fois la même dans une rangée */
  let pris = {}; const visuel = (f, d, i) => { if (!i) pris = {}; if (i % 2 === 0 && window.ST) { const k = ST.pistes(f).find(x => !pris[x] && ST.P[x]); if (k) { pris[k] = 1; return ST.P[k]; } } return image(f, d, i); };
  const carte = (f, d, i) => `<button class="ac-card" style="--i:${i}" data-ac="fiche" data-id="${esc(f.id)}"><span class="ac-art"><img src="${visuel(f, d, i)}" alt="" loading="lazy" decoding="async"><em>${esc(/^\d/.test(f.duree) && f.duree.length < 12 ? f.duree : ans(f) ? ans(f) + (ans(f) > 1 ? " ans" : " an") : "Durée variable")}</em></span><span class="ac-cb"><b>${esc(f.nom.replace(/\s*\([^)]*\)$/, ""))}</b><span>${esc(situ(f.id) || f.desc)}</span><small>${nf(etab(f))} établissement${etab(f) > 1 ? "s" : ""}${f.alt ? ", alternance possible" : ""}</small></span></button>`;
  const rail = () => { const L = liste(S.tab); return (L.slice(0, 11).map((f, i) => carte(f, S.tab, i)).join("") || `<p class="ac-vide">Aucune formation avec ces deux filtres dans ce domaine. Élargis la durée ou l'alternance.</p>`) + `<button class="ac-card fin" style="--i:5" data-act="signup"><img src="${A.lg}" alt=""><b>${L.length > 11 ? `${L.length - 11} autres dans ce domaine. Laisse ton coach trier.` : "Et laquelle est pour toi ? Demande à ton coach."}</b><i>Commencer</i></button>`; };
  const tete = () => { const n = liste(S.dom).length; return `${n} formation${n > 1 ? "s" : ""}`; };
  const filtre = () => [S.dur ? DUR.find(x => x[0] === S.dur)[1].toLowerCase() : "", S.alt ? "en alternance" : ""].filter(Boolean).join(", ");
  const doms = () => ORD.map(d => `<button data-ac="dom" data-v="${d}" aria-pressed="${S.dom === d}"><img src="${A.ic[d]}" alt="" width="68" height="68">${COURT[d]}</button>`).join("");
  const choix = (L, k) => L.map(([v, l]) => `<button data-ac="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${l}</button>`).join("");
  const panneau = () => S.pan === "dom" ? `<div class="ac-dg">${doms()}</div>${tel() ? `<p style="font-weight:600;margin:20px 0 10px">Durée</p><div class="ac-ch">${choix(DUR, "dur")}</div><p style="font-weight:600;margin:18px 0 10px">Alternance</p><div class="ac-ch">${choix(ALT, "alt")}</div><button class="ac-b o" style="width:100%;margin-top:22px" data-ac="voir">Voir ${tete()}</button>` : ""}` : S.pan === "dur" ? `<div class="ac-ch">${choix(DUR, "dur")}</div>` : S.pan === "alt" ? `<div class="ac-ch">${choix(ALT, "alt")}</div>` : "";
  const tel = () => innerWidth <= 820;
  const seg = (k, c, l, v, mis) => `<button class="ac-sg ${c}${mis ? " mis" : ""}" data-ac="pan" data-v="${k}" aria-expanded="${S.pan === k}" aria-haspopup="true"><small>${l}</small><b>${v}</b></button>`;
  const barre = () => `${S.pan && tel() ? `<div class="ac-voile" data-ac="ferme"></div>` : ""}<div class="ac-rb${S.pan ? " ouv" : ""}" role="group" aria-label="Chercher une formation">${seg("dom", "s1", "Ce qui t'attire", S.dom ? COURT[S.dom] : "Choisis un domaine", S.dom)}${seg("dur", "s2", "Durée des études", DUR.find(x => x[0] === S.dur)[1], S.dur)}${seg("alt", "s3", "Alternance", ALT[S.alt][1], S.alt)}<button class="ac-go" data-ac="voir" aria-label="Voir ${tete()}">${I("search", 22, 2.8)}<span>Voir ${tete()}</span></button>${S.pan ? `<div class="ac-pan" role="dialog" aria-label="Choix">${panneau()}</div>` : ""}</div>`;

  /* trois journées, sans le nom de la formation */
  const AV = [["but-info", "#FFC4B8"], ["bts-ndrc", "#BFD9FF"], ["ifsi", "#D3DEFF"]];
  const jeu = () => {
    if (S.av >= AV.length) return `<div class="ac-rv">${AV.map(([id], i) => { const f = getF(id); return `<button style="--i:${i}" data-ac="fiche" data-id="${id}"><img src="${id === "ifsi" ? A.ca["sante-0"] : id === "but-info" ? A.ca["info-1"] : image(f, f.dom[0], i)}" alt=""><span><b>${esc(f.nom.replace(/\s*\([^)]*\)$/, ""))}</b><small>${S.rep[i] ? "Tu as dit oui" : "Tu as dit non"}</small></span></button>`; }).join("")}</div>`;
    return `<div class="ac-pq">${AV.map(([id, c], i) => i < S.av ? "" : `<div class="ac-jc" data-i="${i}" style="background:${c};z-index:${9 - i};transform:translate3d(0,${(i - S.av) * 18}px,0) scale(${1 - (i - S.av) * .05}) rotate(${(i - S.av) * (i % 2 ? 2.6 : -2.4)}deg)"${i > S.av ? ' aria-hidden="true"' : ""}><span class="tp o">Ça me tente</span><span class="tp x">Pas pour moi</span><img src="${id === "ifsi" ? A.ca["sante-0"] : id === "but-info" ? A.ca["info-1"] : image(getF(id), "biz", i)}" alt=""><p>${esc(situ(id))}</p><div class="nm">Nom caché</div></div>`).reverse().join("")}</div>`;
  };
  const jeuB = () => S.av >= AV.length ? `<button class="ac-b o" data-ac="aveugle">Faire les douze journées</button><button class="ac-b v" data-ac="avre">Recommencer</button>` : `<button class="ac-b v" data-ac="av" data-v="0">Pas pour moi</button><button class="ac-b o" data-ac="av" data-v="1">Ça me tente</button>`;
  const jeuP = () => `<div class="ac-pt" aria-hidden="true">${AV.map((_, i) => `<i class="${i < S.av ? "f" : ""}"></i>`).join("")}</div>`;

  /* l'exemple : calculé par le coach sur un profil inventé */
  const CR = [["Créer des sites et des applis", "le cœur du programme", 1], ["Des études en trois ans", "3 ans", 1], ["Travailler en groupe", "souvent", 1], ["Faire des stages", "oui", 1], ["Être suivi de près", "oui", 1], ["Ses spécialités de lycée", "pas celles conseillées", 0]];
  const HE = ["Tu travailles souvent en groupe, sur des projets notés.", "Tu touches à beaucoup de matières sans en creuser une seule.", "L'emploi du temps est chargé et la présence obligatoire."];

  /* une journée de cours : six vraies photos, six moments tirés des programmes */
  let JO = null; const joL = () => JO || (JO = [["ifsi", "sante", "b-sante"], ["but-geii", "inge", "x-inge2"], ["bts-mhr", "hotel", "d-hotel"], ["lic-vie", "sci", "d-sci"], ["lic-staps", "sport", "d-sport"], ["bts-audiovisuel", "audio", "d-audio"]].filter(x => window.ST && ST.P[x[2]] && getF(x[0]) && situ(x[0])));
  const jour1 = i => { const [id] = joL()[i], f = getF(id); return `<p>${esc(situ(id))}</p><div><b>${esc(f.nom.replace(/\s*\([^)]*\)$/, ""))}</b><button class="ac-b w" data-ac="fiche" data-id="${id}">Voir la formation</button></div>`; };
  const bande = () => joL().length < 4 ? "" : `<section class="ac-vr" id="acVr" aria-labelledby="acVrt"><div class="ac-vb"><div class="ac-vi" aria-hidden="true">${JO.map((x, i) => `<img src="${ST.P[x[2]]}" alt="" class="${i ? "" : "on"}">`).join("")}</div><h2 class="ac-h2" id="acVrt">À quoi ressemble une journée de cours ?</h2><div class="ac-vt" id="acVt">${jour1(0)}</div><div class="ac-vo" role="group" aria-label="Choisir un domaine">${JO.map((x, i) => `<button data-ac="jo" data-v="${i}" aria-pressed="${!i}"><img src="${A.ic[x[1]]}" alt="" width="44" height="44">${COURT[x[1]]}<u></u></button>`).join("")}</div></div></section>`;
  let jo = 0; function montre(i) { jo = i; $$("#acVr .ac-vi img").forEach((e, k) => e.classList.toggle("on", k === i)); $$("#acVr .ac-vo button").forEach((b, k) => b.setAttribute("aria-pressed", k === i)); met("acVt", jour1(i)); const b = $$("#acVr .ac-vo button")[i], o = $1("#acVr .ac-vo"); if (b) o.scrollTo({ left: b.offsetLeft - o.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() ? "auto" : "smooth" }); }

  /* le billet : les prochaines dates officielles */
  const pas = () => { try { if (typeof v35CalOn !== "function" || !v35CalOn()) return []; const j = isoOf(new Date()); return V35_CAL.steps.filter(s => ["open", "vlim", "conf", "rep"].includes(s.id) && s.d >= j); } catch (e) { return []; } };
  const QU = { open: "Les vœux ouvrent", vlim: "Dernier jour pour formuler tes vœux", conf: "Dernier jour pour confirmer tes vœux", rep: "Premières réponses des formations" };
  const AVT = { open: "avant l'ouverture des vœux", vlim: "pour formuler tes vœux", conf: "pour confirmer tes vœux", rep: "avant les premières réponses" };
  const jour = iso => { const d = v35Date(iso); return `${d.getDate() === 1 ? "1er" : d.getDate()} ${["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"][d.getMonth()]}`; };
  const compte = s => { const n = Math.max(0, v35Left(s.d)); return `<div class="ac-bj" aria-hidden="true">${String(n).padStart(2, "0").split("").map((c, i) => `<span class="t" style="--i:${i}">${c}</span>`).join("")}</div><p class="sj">jour${n > 1 ? "s" : ""} ${AVT[s.id]}</p>`; };

  const VOL = [["transport", .598, .07, .98, -8, 1.3], ["sante", .905, .335, .8, 9, .8], ["info", .845, .62, 1.12, -7, 1.1], ["sci", .575, .60, .86, -12, .7], ["arts", .492, .425, .78, 10, .6], ["sport", .925, .125, .62, 0, .7], ["shs", .405, .665, .86, 6, 1.0], ["inge", .715, .655, .74, -6, .9]];
  const VOLT = [["transport", .665, .082, .84, -8, 1.2], ["sante", .80, .60, .82, 9, .8], ["info", .02, .74, .95, -7, 1.1], ["sci", .00, .53, .8, -10, .7], ["sport", .83, .468, .6, 0, .7], ["shs", .70, .80, .78, 6, 1]];

  const vieux = welcomeHTML;
  welcomeHTML = function () {
    const an = !S.vu && !calm(), D = pas(), m = `${markSVG()}${WORD()}`, nu = (k, n) => `<div class="ac-nu ${n}" aria-hidden="true"><img src="${A[k]}" alt=""></div>`;
    return `<section class="screen welcome acw${an ? " enter" : ""}">
  <div class="ac-hero" id="acHero">
    <div class="ac-sky" aria-hidden="true"></div>${nu("nu0", "n1")}${nu("nu1", "n2")}${nu("nu2", "n3")}
    <div class="ac-3d" id="ac3d"><img src="${A.lg}" alt="" aria-hidden="true"><canvas aria-label="Le logo StudLink en trois dimensions : deux personnes reliées. Glisse pour le faire tourner." role="img"></canvas></div>
    <div class="ac-banc" aria-hidden="true"><img src="${A.banc}" alt=""></div>
    <header class="ac-bar"><div class="ac-in"><span class="ac-brand v29-brand" role="link" tabindex="0" aria-label="StudLink : revenir en haut de l'accueil">${m}</span><span class="ac-beta">Bêta</span><nav class="ac-nav" aria-label="Accueil"><button data-ac="aller" data-v="acLi">Comment ça marche</button><button data-act="schools">Pour les écoles</button><button class="go" data-act="signup">Commencer</button></nav></div></header>
    <div class="ac-copy">
      <h1 class="ac-h1"><span><b>Trouve la formation</b></span> <span><b>qui te correspond.</b></span></h1>
      <p class="ac-lead">Dix questions sur toi. Ton coach les compare aux formations de Parcoursup, te montre celles qui collent et t'explique pourquoi.</p>
      <div class="ac-cta"><button class="ac-b o" data-act="signup">Commencer les dix questions</button><button class="ac-b v" data-ac="aller" data-v="acAv">Essayer sans répondre</button></div>
    </div>
    <div class="ac-rech"><div class="ac-in" id="acRech">${barre()}</div></div>
  </div>
  <div class="ac-vol" id="acVol" aria-hidden="true"></div>

  <section class="ac-u" id="acU" aria-labelledby="acUt">
    <div class="ac-in"><div class="ac-uh"><h2 class="ac-h2" id="acUt">${nf(PS_META.n)} formations.<br>Commence par ce qui t'attire.</h2><div class="ac-fl"><button data-ac="gl" data-v="-1" aria-label="Cartes précédentes">${FG}</button><button data-ac="gl" data-v="1" aria-label="Cartes suivantes">${FL}</button></div></div></div>
    <div class="ac-in"><div class="ac-tabs" role="tablist" aria-label="Domaines" id="acTabs">${ORD.map(d => `<button class="ac-tab" role="tab" data-ac="tab" data-v="${d}" aria-selected="${S.tab === d}"><img src="${A.ic[d]}" alt="" width="64" height="64">${COURT[d]}</button>`).join("")}<span class="ac-tl" aria-hidden="true"></span></div></div>
    <div class="ac-in"><div class="ac-rail" id="acRail" role="tabpanel" aria-label="Formations du domaine">${rail()}</div></div>
  </section>

  <section class="ac-av" id="acAv" aria-labelledby="acAvt"><div class="ac-in">
    <div><h2 class="ac-h2" id="acAvt">Et si on te cachait le nom ?</h2><p class="ac-p">Lis un moment de cours. Dis si ça te tente. Le nom de la formation arrive à la fin, et il surprend souvent.</p><div class="ac-yn" data-z="yn">${jeuB()}</div><div data-z="pt">${jeuP()}</div></div>
    <div><div data-z="jeu">${jeu()}</div><div class="ac-yn ac-ynm" data-z="yn2">${jeuB()}</div></div>
  </div></section>

  <section class="ac-li" id="acLi" aria-labelledby="acLit"><div class="ac-ls"><div class="ac-in">
    <div class="ac-tx">
      <div class="on"><h2 class="ac-h2" id="acLit">Tu réponds à dix questions.</h2><p class="ac-p">Tes matières, ce que tu aimes faire, ta façon d'apprendre. Tu peux passer une question ou écrire ta propre réponse.</p></div>
      <div><h2 class="ac-h2">Ton coach te relie à chaque formation.</h2><p class="ac-p">Il vérifie tes critères un par un dans la fiche. Le trait s'allonge quand ça colle. Ce n'est pas une chance d'être admis.</p></div>
      <div><h2 class="ac-h2">Il te dit aussi pourquoi hésiter.</h2><p class="ac-p">Trois raisons de réfléchir, pour chaque formation. Une école partenaire n'est jamais mieux classée.</p></div>
    </div>
    <div><div class="ac-sc" id="acSc">
      <div class="ac-nd"><figure><span><img src="${A.ic.social}" alt=""></span>Toi</figure><div class="ac-tr"><b id="acPc">0 %</b><u></u></div><figure><span><img src="${A.ic.info}" alt=""></span>BUT Informatique</figure></div>
      <ul class="ac-cr">${CR.map(([a, b, k]) => `<li class="${k ? "" : "non"}"><i>${k ? OK : NON}</i>${a}<small>${b}</small></li>`).join("")}</ul>
      <div class="ac-he" id="acHe"><b>Et si ce n'était pas pour toi ?</b><ul>${HE.map(t => `<li>${t}</li>`).join("")}</ul></div>
    </div><p class="ac-ex" style="margin-top:14px">Exemple calculé par le coach sur un profil inventé.</p></div>
  </div></div></section>

  ${bande()}

  ${D.length ? `<section class="ac-da" aria-labelledby="acDat"><img class="nu" src="${A.nu0}" alt="" style="right:4%;top:46px"><img class="nu" src="${A.nu2}" alt="" style="left:52%;top:130px;width:200px;opacity:.4">
    <div class="ac-in" style="position:relative"><h2 class="ac-h2" id="acDat">Tes vœux ont une date de départ.</h2>
      <div class="ac-bi"><div><div class="ac-brand" style="color:var(--n)">${m}</div><div class="ac-ro" id="acRo" style="--n:${D.length}"><img class="ap" src="${A.vol}" alt="">${D.map((s, i) => `<button data-ac="date" data-v="${i}" aria-pressed="${!i}"><b>${jour(s.d)}</b><span>${QU[s.id]}</span></button>`).join("")}</div></div><div id="acCo" aria-live="polite">${compte(D[0])}</div></div>
      <p class="ac-no">Calendrier officiel de Parcoursup ${V35_CAL.year}. Parcoursup doit être remplacé en 2028. <button class="ac-lk" style="padding:4px" data-ac="reforme">Ce qui change selon ta classe</button></p></div></section>` : ""}

  <section class="ac-ec" aria-labelledby="acEct"><img src="${A.campus}" alt="" loading="lazy"><div class="ac-in"><div><h2 class="ac-h2" id="acEct">Écoles, rencontrez ceux qui vous cherchent.</h2><p class="ac-p">Votre page, les vraies questions des lycéens et vos portes ouvertes, au même endroit.</p><div class="ac-cta"><button class="ac-b w" data-act="schools">Découvrir l'espace écoles</button><button class="ac-lk" data-act="sform">Nous contacter</button></div></div></div></section>

  <section class="ac-fq" aria-labelledby="acFqt"><div class="ac-in"><h2 class="ac-h2" id="acFqt">Ce qu'on nous demande souvent</h2><div>${V29_FAQ.map(([q, a]) => `<details><summary>${esc(q)}<i aria-hidden="true"></i></summary><p>${esc(a)}</p></details>`).join("")}</div></div></section>

  <section class="ac-fi"><div class="ac-sky" aria-hidden="true"></div>${nu("nu1", "n1")}${nu("nu0", "n2")}<div class="ac-in"><h2 class="ac-h2">Dix questions, et tu sais par où commencer.</h2><button class="ac-b o" data-act="signup">Commencer</button></div><div class="ac-banc" aria-hidden="true"><img src="${A.banc}" alt=""></div></section>
  <footer class="ac-pi"><div class="ac-in"><div class="l"><span class="ac-brand v30-fb" role="link" tabindex="0" aria-label="StudLink : revenir en haut de l'accueil">${m}</span><button data-act="avis">Donner mon avis sur la bêta</button><button data-ac="vue" data-v="methode">Comment le coach classe</button><button data-ac="vue" data-v="profs">Vous êtes prof ?</button><button data-act="schools">Vous êtes une école ?</button></div>
    <div class="l m">${[["apropos", "À propos"], ["mentions", "Mentions légales"], ["confidentialite", "Confidentialité"], ["cgu", "Conditions d'utilisation"], ["cookies", "Cookies"], ["remboursement", "Remboursement"], ["accessibilite", "Accessibilité"]].map(([v, l]) => `<button data-act="legal" data-v="${v}">${l}</button>`).join("")}<a href="mailto:contact@studlink.eu">contact@studlink.eu</a></div></div></footer>
</section>`;
  };

  /* ---------- la vie de la page ---------- */
  let V = null; const $1 = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const met = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = frTypo(h); };
  function trait(doux) { const t = $1("#acTabs"), a = t && $1('[aria-selected="true"]', t), l = t && $1(".ac-tl", t); if (!a) return; const x = a.offsetLeft, w = a.offsetWidth; if (!doux) l.style.transition = "none"; l.style.transform = `translate3d(${x + 12}px,0,0) scaleX(${(w - 24) / 100})`; if (!doux) requestAnimationFrame(() => { l.style.transition = ""; }); }
  function onglet(d, defile) { S.tab = d; $$("#acTabs .ac-tab").forEach(b => b.setAttribute("aria-selected", b.dataset.v === d)); trait(true); const a = $1(`#acTabs [data-v="${d}"]`), t = $1("#acTabs"); if (a) t.scrollTo({ left: a.offsetLeft - t.clientWidth / 2 + a.offsetWidth / 2, behavior: calm() ? "auto" : "smooth" }); met("acRail", rail()); const r = $1("#acRail"); r.scrollLeft = 0; fleches(); if (defile) vers("acU"); }
  function fleches() { const r = $1("#acRail"), b = $$(".ac-fl button"); if (!r || !b.length) return; b[0].disabled = r.scrollLeft < 8; b[1].disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 8; }
  function vers(id) { const m = $1("#main"), e = document.getElementById(id); if (e) m.scrollTo({ top: e.getBoundingClientRect().top - m.getBoundingClientRect().top + m.scrollTop - (id === "acU" ? 10 : 0), behavior: calm() ? "auto" : "smooth" }); }
  const rech = () => met("acRech", barre());
  function pan(k) { S.pan = S.pan === k ? "" : k; rech(); }
  function jeuMaj() { $$("[data-z]").forEach(e => { const z = e.dataset.z; e.innerHTML = frTypo(z === "jeu" ? jeu() : z === "pt" ? jeuP() : jeuB()); }); tire(); }
  function repond(oui) {
    if (S.av >= AV.length || S.mv) return; const c = $1(`.ac-jc[data-i="${S.av}"]`); S.rep[S.av] = oui; S.mv = 1;
    const fin = () => { S.av++; S.mv = 0; if (S.av >= AV.length) return jeuMaj(); if (c) c.remove(); $$(".ac-jc").forEach(x => { const i = +x.dataset.i, k = i - S.av; x.style.transform = `translate3d(0,${k * 18}px,0) scale(${1 - k * .05}) rotate(${k * (i % 2 ? 2.6 : -2.4)}deg)`; if (!k) x.removeAttribute("aria-hidden"); }); $$('[data-z="pt"]').forEach(e => { e.innerHTML = jeuP(); }); tire(); };
    if (!c || calm()) return fin(); c.classList.remove("g"); $1(oui ? ".tp.o" : ".tp.x", c).style.opacity = 1; c.style.transform = `translate3d(${oui ? 130 : -130}%,-6%,0) rotate(${oui ? 18 : -18}deg)`; c.style.opacity = 0; setTimeout(fin, 300);
  }
  function tire() {
    const c = $1(`.ac-jc[data-i="${S.av}"]`); if (!c || c.dataset.p) return; c.dataset.p = 1; let x0 = 0, dx = 0, on = 0;
    c.addEventListener("pointerdown", e => { on = 1; x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.classList.add("g"); });
    c.addEventListener("pointermove", e => { if (!on) return; dx = e.clientX - x0; c.style.transform = `translate3d(${dx}px,${Math.abs(dx) * -.04}px,0) rotate(${dx * .05}deg)`; $1(".tp.o", c).style.opacity = Math.max(0, Math.min(1, dx / 90)); $1(".tp.x", c).style.opacity = Math.max(0, Math.min(1, -dx / 90)); });
    const l = () => { if (!on) return; on = 0; c.classList.remove("g"); if (Math.abs(dx) > 90) return repond(dx > 0 ? 1 : 0); c.style.transform = "translate3d(0,0,0)"; $$(".tp", c).forEach(t => { t.style.opacity = 0; }); }; c.addEventListener("pointerup", l); c.addEventListener("pointercancel", l);
  }
  function avion(i) { const r = $1("#acRo"); if (!r) return; const b = $$("button", r)[i], a = $1(".ap", r); if (!b) return; a.style.setProperty("--x", b.offsetLeft - 38 + "px"); a.style.setProperty("--y", b.offsetTop + "px"); }

  function monter() {
    const w = $1(".acw"); if (!w) { if (V) { V.fin(); V = null; } return; } if (V && V.w === w) return; if (V) V.fin();
    const intro = !S.vu && !calm(); S.vu = true; const m = $1("#main"), H = $1("#acHero"), B = $1("#ac3d"), cv = $1("canvas", B), vol = $1("#acVol"), li = $1("#acLi"), sc = $1("#acSc"), pc = $1("#acPc"), he = $1("#acHe"), bt = $$(".ac-tx>div", li), rows = $$(".ac-cr li", li), Tr = $1(".ac-tr", li), nus = $$(".ac-hero .ac-nu", w), bc = $1(".ac-hero .ac-banc img", w);
    trait(); fleches(); tire(); avion(0); let T3 = null, raf = 0, vit = 1, mort = false, P = [0, 0], q = [0, 0], G = null;
    const lance = () => { if (mort) return; T3 = SLTrois.monter(cv, { intro, pret() { B.classList.add("ok"); } }); if (T3) { if (calm()) T3.fige(0), B.classList.add("ok"); else tour(); } }; if (window.SLTrois) setTimeout(lance, intro ? 60 : 0); else window.__sl3d = lance;
    if (intro && window.SLTrois) B.querySelector("img").style.opacity = 0;
    /* les objets : ils flottent dans le ciel, puis vont se ranger dans la barre des domaines */
    const L = tel() ? VOLT : VOL; vol.innerHTML = L.map(([d, , , s]) => `<img src="${d === "transport" ? A.vol : A.gd[d]}" alt="" style="--s:${Math.round((tel() ? 92 : Math.min(190, innerWidth * .124)) * s)}px">`).join(""); const im = $$("img", vol);
    const mesure = () => {
      const y0 = m.scrollTop, mr = m.getBoundingClientRect(), hr = H.getBoundingClientRect(), hw = hr.width, hh = hr.height;
      G = { hh, o: L.map(([d, x, y, , r, z], i) => { const c = $1(`#acTabs [data-v="${d}"] img`), b = c.getBoundingClientRect(), s = im[i].offsetWidth, tx = c.closest(".ac-tab"); return { x: x * hw, y: y * hh, s, r, z, tx: b.left - mr.left, ty: b.top - mr.top + y0, k: 64 / s * (tel() ? .9 : 1), c }; }), li: li.getBoundingClientRect().top - mr.top + y0, lh: li.offsetHeight, vh: m.clientHeight };
    };
    mesure(); const t0 = performance.now(), ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, b01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
    let dernier = -1;
    const image = n => {
      raf = 0; if (mort) return; const y = m.scrollTop, t = (n - t0) / 1000, h = G.hh; q[0] += (P[0] - q[0]) * .06; q[1] += (P[1] - q[1]) * .06;
      if (y < h * 1.7) {
        G.o.forEach((o, i) => {
          const d0 = .05 * i, p = calm() ? 0 : ease(b01((y - h * (.10 + d0 * .5)) / (h * .46))), en = intro ? b01((t - .55 - i * .09) / .8) : 1, e2 = en < 1 ? 1 + 2.2 * Math.pow(en - 1, 3) + 1.2 * Math.pow(en - 1, 2) : 1, f = 1 - p;
          const ax = Math.sin(t * .6 + i * 1.7) * 9 * o.z * f - q[0] * 26 * o.z * f, ay = Math.sin(t * .85 + i * 2.3) * 13 * o.z * f - q[1] * 18 * o.z * f, k = (1 + (o.k - 1) * p) * Math.max(.001, e2), cx = o.x + (o.tx + 32 - o.s / 2 - o.x) * p, cy = o.y + (o.ty + 32 - o.s / 2 - o.y) * p + Math.sin(p * Math.PI) * -46 * (i % 3);
          im[i].style.transform = `translate3d(${cx + ax}px,${cy + ay}px,0) rotate(${(o.r + Math.sin(t * .7 + i) * 4) * f}deg) scale(${k})`; im[i].style.opacity = p > .985 ? 0 : 1; o.c.style.opacity = p > .985 || calm() ? "" : 0;
        });
        nus.forEach((e, i) => { e.style.transform = `translate3d(${q[0] * -12 * (i + 1)}px,${y * (.18 + i * .1)}px,0)`; }); bc.style.transform = `translate3d(${q[0] * 14}px,${Math.min(0, y * -.06)}px,0)`;
        if (!tel()) B.style.transform = `translate3d(${q[0] * 16}px,calc(-58% + ${y * .32}px),0)`;
        if (T3) { T3.marche(y < h * .95); T3.souris(q[0], q[1]); T3.defil(b01(y / h)); }
      } else if (T3) T3.marche(false);
      /* le lien se dessine avec le défilement */
      if (!calm()) {
        const p = b01((y - G.li + G.vh * .15) / (G.lh - G.vh * .85)); if (Math.abs(p - dernier) > .0005) {
          dernier = p; const e = p < .34 ? 0 : p < .72 ? 1 : 2; bt.forEach((b, i) => { b.classList.toggle("on", i === e); b.classList.toggle("av", i < e); });
          rows.forEach((r, i) => { r.classList.toggle("v", p > .05 + i * .035); r.classList.toggle("k", p > .37 + i * .042); }); const k = b01((p - .34) / .30), v = Math.round(92 * (1 - Math.pow(1 - k, 1.6))); Tr.style.setProperty("--k", v / 100); pc.textContent = v + " %"; he.classList.toggle("on", p > .76);
        }
      }
      if (vit) raf = requestAnimationFrame(image);
    };
    const tour = () => { if (!raf && !mort) raf = requestAnimationFrame(image); };
    if (calm()) { bt.forEach(b => b.classList.add("on")); rows.forEach(r => r.classList.add("v", "k")); Tr.style.setProperty("--k", .92); pc.textContent = "92 %"; image(performance.now()); vit = 0; }
    const s1 = () => { fleches(); }, s2 = e => { P = [(e.clientX / innerWidth - .5) * 2, (e.clientY / innerHeight - .5) * 2]; }, s3 = () => { mesure(); trait(); avion($$("#acRo button").findIndex(b => b.getAttribute("aria-pressed") === "true")); dernier = -1; }, s4 = () => { vit = document.visibilityState === "hidden" || calm() ? 0 : 1; if (vit) tour(); }, s5 = () => { G.tb = 1; const mr = m.getBoundingClientRect(); G.o.forEach(o => { o.tx = o.c.getBoundingClientRect().left - mr.left; }); };
    $1("#acRail").addEventListener("scroll", s1, { passive: true }); $1("#acTabs").addEventListener("scroll", s5, { passive: true }); if (matchMedia("(hover:hover)").matches) H.addEventListener("pointermove", s2, { passive: true }); addEventListener("resize", s3, { passive: true }); document.addEventListener("visibilitychange", s4);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { mesure(); dernier = -1; }) : null; if (ro) ro.observe(w); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!mort) s3(); });
    /* la bande de photos avance seule tant qu'on la regarde ; elle s'arrête dès qu'on choisit */
    const vr = $1("#acVr"); let vu1 = false, stop = calm(), io = null, tm = 0; jo = 0;
    if (vr && !stop && window.IntersectionObserver) { vr.classList.add("auto"); io = new IntersectionObserver(x => { vu1 = x[0].isIntersecting; vr.classList.toggle("vu", vu1); }, { root: m, threshold: .45 }); io.observe(vr); tm = setInterval(() => { if (vu1 && !document.hidden && vr.classList.contains("auto") && !vr.matches(":hover")) montre((jo + 1) % JO.length); }, 6000); }
    tour(); V = { w, fin() { clearInterval(tm); if (io) io.disconnect(); mort = true; cancelAnimationFrame(raf); if (T3) T3.fin(); if (ro) ro.disconnect(); removeEventListener("resize", s3); document.removeEventListener("visibilitychange", s4); } };
  }
  document.addEventListener("click", e => {
    if (!V) return; const t = e.target.closest && e.target.closest("[data-ac]"); if (!t) { if (S.pan && !(e.target.closest && e.target.closest(".ac-pan"))) { S.pan = ""; rech(); } return; }
    if (!t.closest(".acw")) return; const a = t.dataset.ac, v = t.dataset.v; e.preventDefault(); e.stopPropagation();
    if (a === "pan") return pan(v); if (a === "ferme") { S.pan = ""; return rech(); }
    if (a === "dom") { S.dom = S.dom === v ? "" : v; if (!tel()) S.pan = "dur"; rech(); if (S.dom) onglet(S.dom); return; }
    if (a === "dur") { S.dur = +v; if (!tel()) S.pan = "alt"; rech(); return onglet(S.tab); }
    if (a === "alt") { S.alt = +v; if (!tel()) S.pan = ""; rech(); return onglet(S.tab); }
    if (a === "voir") { S.pan = ""; rech(); return onglet(S.dom || S.tab, true); }
    if (a === "tab") return onglet(v); if (a === "gl") { const r = $1("#acRail"); return r.scrollBy({ left: +v * r.clientWidth * .72, behavior: calm() ? "auto" : "smooth" }); }
    if (a === "fiche") return push({ name: "formation", id: t.dataset.id }); if (a === "aller") return vers(v);
    if (a === "av") return repond(+v); if (a === "avre") { S.av = 0; S.rep = []; return jeuMaj(); } if (a === "aveugle") return push({ name: "aveugle" });
    if (a === "date") { const D = pas(), i = +v; $$("#acRo button").forEach((b, k) => b.setAttribute("aria-pressed", k === i)); avion(i); return met("acCo", compte(D[i])); }
    if (a === "jo") { const r = $1("#acVr"); if (r) r.classList.remove("auto"); return montre(+v); }
    if (a === "reforme") return push({ name: "reforme" }); if (a === "vue") return push({ name: v });
  }, true);
  document.addEventListener("keydown", e => { if (V && e.key === "Escape" && S.pan) { S.pan = ""; rech(); } if (V && !S.pan && document.activeElement && document.activeElement.closest && document.activeElement.closest("#acAv")) { if (e.key === "ArrowRight") repond(1); if (e.key === "ArrowLeft") repond(0); } });
  const rd = render, rr = rerender;
  render = function () { const r = rd.apply(this, arguments); try { monter(); } catch (e) { console.error(e); } return r; };
  rerender = function () { const r = rr.apply(this, arguments); try { monter(); } catch (e) { console.error(e); } return r; };
  if (!me()) { try { rerender(); } catch (e) { console.error(e); } }
})();
