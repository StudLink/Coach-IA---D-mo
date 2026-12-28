/* ================================================================
   StudLink, janvier 2027
   1. la feuille de route change selon la classe
   2. le contradicteur : trois raisons d'hésiter, sur chaque fiche
   3. la page « Vérifier une école »
   4. petites corrections (compte sans prénom, vœu introuvable)
   5. la page des professeurs ne promet plus un tableau qui n'existe pas
   ================================================================ */
(function () {
  const niv = () => { const c = (typeof prof === "function" && prof().classe) || ""; return c === "Seconde" ? "2" : c === "Première" ? "1" : c === "Après le bac" ? "s" : "t"; };
  const gen = () => { const b = ((typeof prof === "function" && (prof().bac || prof().voie)) || "") + ""; return !b || /g[ée]n[ée]ral/i.test(b); };

  /* ---------- 1. la feuille de route par classe ---------- */
  const R = {
    2: {
      pfm: ["Regarder les spécialités utiles à tes pistes", "Ton coach te le dit : choisis la question « Comment on y entre ? »"],
      voeux: ["En parler avec ton professeur principal", "Avant le conseil de classe du deuxième trimestre"],
      confirm: ["Donner ton choix de spécialités", "Ton lycée te donne la date exacte"]
    },
    1: {
      pfm: ["Voir ce que tes pistes demandent", "Spécialités, notes regardées, dossier : c'est sur chaque fiche"],
      voeux: ["Choisir la spécialité que tu gardes", "En fin de Première. Pense à ce que tes pistes regardent"],
      confirm: ["Essayer une piste en vrai", "Un cours ouvert, un stage ou une journée d'immersion"]
    },
    s: { pfm: ["Voir le service d'orientation de ton établissement", "C'est gratuit, et il connaît les passerelles vers d'autres formations"] }
  };
  try {
    ROAD.forEach(x => {
      const t0 = x.t, s0 = x.s; let t = t0, s = s0;
      const pick = k => { const n = niv(), r = R[n] && R[n][x.id]; if (n === "1" && x.id === "voeux" && !gen()) return ["Faire le point avec ton professeur principal", "Sur tes notes, tes envies et ce que tes pistes demandent"][k]; return r ? r[k] : null; };
      Object.defineProperty(x, "t", { enumerable: true, configurable: true, get: () => pick(0) || t, set: v => { t = v; } });
      Object.defineProperty(x, "s", { enumerable: true, configurable: true, get: () => pick(1) || s, set: v => { s = v; } });
    });
    const ps = V42_RCH.find(c => c.k === "ps");
    if (ps) { const t0 = ps.t, s0 = ps.s; const T = { 2: ["Tes spécialités", "Le choix de cette année"], 1: ["Préparer la Terminale", "Pour arriver prêt sur Parcoursup l'an prochain"] };
      Object.defineProperty(ps, "t", { enumerable: true, get: () => (T[niv()] || [t0])[0] }); Object.defineProperty(ps, "s", { enumerable: true, get: () => (T[niv()] || [0, s0])[1] }); }
    const go0 = V42_RGO.pfm; Object.defineProperty(V42_RGO, "pfm", { enumerable: true, get: () => niv() === "2" ? ["Demander à mon coach", 'data-act="tab" data-v="coach"'] : niv() === "1" ? ["Voir mes formations", 'data-act="tab" data-v="forms"'] : niv() === "s" ? null : go0 });
    const road0 = VIEWS.road;
    VIEWS.road = function () {
      let h = road0.apply(this, arguments); const n = niv();
      if (n === "2") h = h.replace("étapes jusqu'à tes vœux.", "étapes jusqu'à tes spécialités.").replace(/, puis Parcoursup\./, ", puis choisir tes spécialités.");
      if (n === "1") h = h.replace("étapes jusqu'à tes vœux.", "étapes avant la Terminale.").replace(/, puis Parcoursup\./, ", puis préparer la Terminale.");
      if (n === "2" || n === "1") h = h.replace(/<a class="btn ghost block" href="https:\/\/www\.parcoursup\.gouv\.fr\/"[\s\S]*?<\/a>/, "");
      return h;
    };
  } catch (e) { }

  /* ---------- 2. le contradicteur ---------- */
  const Q = {
    BTS: ["Le rythme ressemble au lycée : beaucoup d'heures de cours, et la présence est obligatoire. Tu tiendras deux ans de plus comme ça ?", "Le BTS te prépare d'abord à un métier. Si tu changes d'avis, le chemin existe, mais il faut un bon dossier. Ça te va ?", "Il y a un examen national à la fin et des stages en entreprise. Tu te vois chercher un stage tout seul ?"],
    BUT: ["Tu travailles souvent en groupe, sur des projets notés. Ça te plaît, même quand un membre du groupe ne fait rien ?", "Tu touches à beaucoup de matières sans en creuser une seule. Tu ne vas pas t'ennuyer ?", "Trois ans avec un emploi du temps chargé et la présence obligatoire. Tu te vois tenir ce rythme ?"],
    Licence: ["Tu as moins d'heures de cours, mais personne ne vérifie si tu travailles. Tu sais t'organiser seul ?", "Tu peux être très nombreux en amphi, surtout la première année. Tu oseras demander de l'aide ?", "Une licence mène souvent à un master, et l'entrée en master est sélective. Tu es prêt à viser cinq ans d'études ?"],
    Prépa: ["Tu travailles aussi le soir et le week-end, avec des interrogations orales régulières. C'est ce que tu veux pendant deux ans ?", "Tu auras sûrement des notes plus basses qu'au lycée. Tu le vivrais comment ?", "La prépa mène à des concours, pas à un métier. Tu sais ce que tu ferais si tu ne les avais pas ?"],
    Sante: ["Il faut apprendre une grande quantité de cours par cœur. Tu l'as déjà fait sur plusieurs semaines ?", "Toutes les personnes inscrites ne passent pas en deuxième année de santé. Tu as une deuxième piste que tu aimes aussi ?", "Ces études sont longues. Tu te vois encore étudiant à 25 ans ou plus ?"],
    DE: ["Tu verras vite la maladie, la fatigue et parfois la mort, dès les stages. Tu en as déjà parlé avec quelqu'un du métier ?", "Le métier peut demander de travailler la nuit, le week-end et les jours fériés. Ça te va ?", "Ce diplôme mène à un métier précis. Tu l'as déjà observé pendant une journée ?"],
    Art: ["On va critiquer ton travail devant les autres, souvent. Tu le prends comment ?", "Il faut acheter du matériel et parfois un ordinateur puissant. Tu as demandé le budget ?", "Beaucoup de créatifs travaillent à leur compte, sans salaire fixe au début. Ça te va ?"],
    Ecole: ["Tu connais le prix de toutes les années, avec les frais en plus ? Demande le total par écrit.", "Tu sais quel diplôme tu auras à la fin, et s'il est contrôlé par l'État ? Vérifie-le toi-même.", "Tu sais ce que cette école t'apporte de plus qu'une formation publique proche ? Compare les deux programmes."],
    Terrain: ["Le travail est physique ou en horaires décalés. Tu as déjà essayé, même quelques jours ?", "Tu passes vite de l'école au métier. Tu es sûr de ne pas vouloir garder d'autres portes ouvertes ?", "Tu sais ce que ce diplôme permet de faire après, si tu veux changer dans cinq ans ?"],
    Autre: ["Tu sais à quoi ressemble une semaine normale dans cette formation ?", "Tu sais ce que font les anciens un an après ?", "Tu connais le coût complet, avec le logement et les transports ?"]
  };
  const fam = f => { const t = f.type || "";
    if (/^BTSA?$/.test(t)) return "BTS"; if (/^BUT$|DEUST/.test(t)) return "BUT"; if (/^Licence$/.test(t)) return "Licence"; if (/Pr[ée]pa|Classe pr[ée]paratoire/.test(t)) return /priv/i.test(t) ? "Ecole" : "Prépa";
    if (/sant[ée]/i.test(t)) return "Sante"; if (/Dipl[ôo]me d'[ÉE]tat/.test(t)) return "DE"; if (/DN MADE|d'art/.test(t)) return "Art"; if (/^[ÉE]cole|Bachelor|Grande [ée]cole|RNCP|Dipl[ôo]me d'[ée]tablissement/.test(t)) return "Ecole"; if (/CAP|sport|Concours|Certificat/.test(t)) return "Terrain"; return "Autre"; };
  window.SLJV = { raisons: f => Q[fam(f)] };
  const carte = f => {
    const k = fam(f), qs = Q[k], a = ((D.ctr || {})[f.id]) || [], n = a.filter(x => x === "h").length, fait = [0, 1, 2].every(i => a[i]);
    const fin = !fait ? "" : `<p class="jv-r" role="status">${n === 0 ? "<b>Trois fois « ça me va ».</b> Cette piste tient bon. Garde-la, puis va voir un cours ou parle à un étudiant pour confirmer." : n === 1 ? "<b>Tu hésites sur un point.</b> C'est normal. Pose cette question à un étudiant de la formation avant de décider." : `<b>Tu hésites sur ${n === 2 ? "deux" : "trois"} points.</b> Ne l'enlève pas tout de suite. Va d'abord voir un cours en vrai, et regarde une autre piste à côté.`}</p>`;
    return `<section class="jv-c" id="jv-ctr"><h2>Et si ce n'était pas pour toi ?</h2><p>Un bon coach ne dit pas toujours oui. Voici trois raisons d'hésiter.</p>
      <ul class="jv-q">${qs.map((q, i) => `<li><p>${esc(q)}</p><div class="jv-b" role="group" aria-label="Ta réponse"><button type="button" data-jv="ctr" data-id="${esc(f.id)}" data-i="${i}" data-r="o" aria-pressed="${a[i] === "o"}">Ça me va</button><button type="button" class="h" data-jv="ctr" data-id="${esc(f.id)}" data-i="${i}" data-r="h" aria-pressed="${a[i] === "h"}">J'hésite</button></div></li>`).join("")}</ul>
      ${fin}${k === "Ecole" ? `<button type="button" class="jv-l" data-jv="verif">Vérifier une école, point par point</button>` : ""}</section>`;
  };
  const fo0 = VIEWS.formation;
  VIEWS.formation = function (v) {
    const h = fo0.apply(this, arguments), f = v && typeof getF === "function" && getF(v.id); if (!f || f.partner) return h;
    try { const c = carte(f), k = h.indexOf('<div class="card v46ask">'); if (k >= 0) return h.slice(0, k) + c + h.slice(k); const e = h.lastIndexOf("</section>"); return e >= 0 ? h.slice(0, e) + c + h.slice(e) : h; } catch (e) { return h; }
  };

  /* ---------- 3. vérifier une école ---------- */
  const V = [
    ["Le diplôme est contrôlé par l'État", "Cherche les mots « diplôme visé », « grade de licence », « grade de master » ou « diplôme national ». Le mot « bachelor » seul ne garantit rien : la loi ne l'encadre pas.", "« École reconnue par l'État » parle de l'école, pas de ton diplôme.", ["Écoles de commerce : la liste de la CEFDG", "https://www.cefdg.fr/"], ["Écoles d'ingénieurs : la CTI", "https://www.cti-commission.fr/"]],
    ["Le titre RNCP est encore actif", "Si l'école parle de « titre RNCP », cherche-le toi-même sur le site de France compétences. Regarde la date de fin, et si l'école est dans la liste des partenaires.", "Avec un titre RNCP seul, continuer en master n'est pas toujours possible.", ["Chercher sur France compétences", "https://www.francecompetences.fr/"]],
    ["Tu connais le prix total", "Demande le prix de toutes les années, par écrit. Ajoute les frais de dossier, le matériel, les voyages obligatoires, le logement et les transports."],
    ["Tu as lu le contrat à la maison", "Cherche ce qui se passe si tu arrêtes, si tu es malade ou si l'école change le prix. Ne signe pas et ne paie pas le jour de la visite.", "Dans un contrôle de l'État sur 80 établissements, 40 % avaient des clauses abusives ou illégales.", ["Ce que l'État a trouvé", "https://www.economie.gouv.fr/dgccrf/protection-du-consommateur-lenseignement-prive-superieur-peut-mieux-faire"]],
    ["Les chiffres d'emploi sont expliqués", "« 95 % d'insertion » ne veut rien dire tout seul. Demande combien d'anciens ont répondu, en quelle année, et combien ont un travail en lien avec le diplôme."],
    ["Tu as parlé à un étudiant sans l'équipe de l'école", "Demande-lui ce qu'il changerait, combien de profs il a vraiment, et s'il choisirait encore cette école."]
  ];
  TITLES.verif = "Vérifier une école";
  VIEWS.verif = function () {
    const c = D.ver || {}, n = V.filter((x, i) => c[i]).length;
    return `<section class="screen jv-v"><div><h1 class="h1">Une école te plaît ? Vérifie ces six points.</h1><p class="lead">Ça prend dix minutes. Fais-le avec un parent, avant de payer quoi que ce soit.</p></div>
      <div class="jv-pr" role="img" aria-label="${n} points vérifiés sur ${V.length}"><b>${n} sur ${V.length}</b><span><i style="width:${Math.round(n / V.length * 100)}%"></i></span></div>
      <ol class="jv-vl">${V.map((x, i) => `<li><button type="button" class="jv-ck" role="checkbox" aria-checked="${!!c[i]}" aria-label="${esc(x[0])}" data-jv="ver" data-i="${i}"><i>${ico("check", 16, 3)}</i></button><div><b>${esc(x[0])}</b><p>${esc(x[1])}</p>${x[2] ? `<p class="al">${esc(x[2])}</p>` : ""}${x.slice(3).map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a>`).join("<br>")}</div></li>`).join("")}</ol>
      ${n === V.length ? `<p class="jv-r" role="status"><b>Tout est vérifié.</b> Tu peux comparer cette école avec tes autres pistes, sur les mêmes points.</p>` : ""}
      <p class="jv-src">Sources : CIDJ (2 janvier 2026), Onisep et DGCCRF. Une école partenaire de StudLink passe par la même vérification.</p></section>`;
  };
  const entree = (t, s) => `<button type="button" class="jv-in" data-jv="verif"><span><b>${t}</b><small>${s}</small></span>${I.chev}</button>`;
  const ajout = (h, b) => { const k = h.lastIndexOf("</section>"); return k >= 0 ? h.slice(0, k) + b + h.slice(k) : h; };
  try { const ec0 = SCREENS.ecoles; SCREENS.ecoles = function () { return ajout(ec0.apply(this, arguments), entree("Vérifier une école en six points", "Diplôme, prix, contrat : à faire avant de payer")); }; } catch (e) { }
  try { const pa0 = VIEWS.parents; VIEWS.parents = function () { return ajout(pa0.apply(this, arguments), entree("Une école privée dans la liste ?", "Vérifiez-la ensemble en six points")); }; } catch (e) { }

  /* ---------- 4. petites corrections ---------- */
  try { const vo0 = VIEWS.voeu; VIEWS.voeu = function () { return vo0.apply(this, arguments).replace(/<section class="screen"><p>[^<]*introuvable\.<\/p><\/section>/, `<section class="screen"><div class="empty"><h2>Ce vœu n'est plus dans ta liste.</h2><p>Tu l'as peut-être enlevé. Tes autres formations sont toujours là.</p><button class="btn primary" data-act="favs">Voir ma liste</button></div></section>`); }; } catch (e) { }
  /* ---------- 5. la page des professeurs dit ce qui marche aujourd'hui ----------
     Le code de classe reste sur l'appareil : le tableau de la classe n'est encore qu'un exemple. */
  try {
    const pf0 = VIEWS.profs, A = "(?:'|&#39;|&#x27;|’)";
    const ech = [
      [new RegExp("Vos élèves font le coach StudLink en classe\\. Vous voyez [^<]*Gratuit\\."), "Vos élèves font le coach StudLink en classe, sur leur téléphone. Puis vous en parlez ensemble. Gratuit, sans compte."],
      [new RegExp("<b>3 élèves</b><span>minimum pour qu" + A + "un chiffre s" + A + "affiche</span>"), "<b>0 compte</b><span>à créer, et aucune adresse e-mail à donner</span>"],
      ["Créez votre classe", "Ouvrez StudLink au tableau"],
      ["Un code à donner aux élèves. Pas de liste nominative à remplir.", "Le lien suffit. Pas de liste d'élèves à remplir."],
      ["Vous voyez les tendances</b>", "Vous en parlez ensemble</b>"],
      [new RegExp("Ce qui ressort de la classe, jamais les réponses d" + A + "un élève sans son accord\\."), "Chacun dit ce qu'il veut partager. Vous ne recevez aucune réponse d'élève."],
      ["la carte des formations ouvre le 17 décembre, les vœux le 18 janvier.", "les vœux ouvrent le 18 janvier et ferment le 11 mars."],
      ["Vous voyez les tendances de la classe en direct.", "À main levée : qui a été surpris, et qui hésite encore ?"],
      [/<section class="v35pr-s"><div class="v35pr-sh"><h2>Créer votre classe<\/h2>[\s\S]*?<\/section>/, ""],
      ["<h2>Le tableau de votre classe</h2>", "<h2>Bientôt : le tableau de votre classe</h2>"],
      [/Une classe de démonstration : (\d+) profils[^<]*/, "Ce tableau n'existe pas encore pour une vraie classe. Voici un exemple, fait avec $1 profils de Terminale tirés au hasard."],
      ["Ce que vous voyez, ce que vous ne voyez pas", "Ce que vous y verrez, et ce que vous n'y verrez jamais"],
      [">Vous voyez</b>", ">Vous verrez</b>"], [">Vous ne voyez pas</b>", ">Vous ne verrez pas</b>"]
    ];
    VIEWS.profs = function () { return ech.reduce((h, [a, b]) => h.replace(a, b), pf0.apply(this, arguments)); };
  } catch (e) { }
  /* côté élève : pas de code à entrer tant que le professeur ne peut rien recevoir */
  try { const cc0 = v35ClassCard; v35ClassCard = function () { const h = cc0.apply(this, arguments); return /clsjoin/.test(h) ? "" : h; }; } catch (e) { }

  const rend0 = render;
  render = function () { const r = rend0.apply(this, arguments); try { const a = document.querySelector("#acct .av"), b = document.getElementById("acct"); if (a && !a.textContent.trim()) { a.textContent = ""; if (!b.querySelector(".jv-av")) b.insertAdjacentHTML("beforeend", `<span class="jv-av">${ico("user", 20, 2)}</span>`); b.setAttribute("aria-label", "Mon profil"); } } catch (e) { } return r; };

  window.addEventListener("click", e => {
    const t = e.target && e.target.closest ? e.target.closest("[data-jv]") : null; if (!t) return;
    e.preventDefault(); e.stopPropagation();
    const k = t.dataset.jv, m = document.getElementById("main"), y = m ? m.scrollTop : 0;
    if (k === "verif") return push({ name: "verif" });
    if (k === "ver") { D.ver = D.ver || {}; D.ver[t.dataset.i] = D.ver[t.dataset.i] ? 0 : 1; }
    if (k === "ctr") { D.ctr = D.ctr || {}; const a = D.ctr[t.dataset.id] = D.ctr[t.dataset.id] || [], i = +t.dataset.i; a[i] = a[i] === t.dataset.r ? "" : t.dataset.r; }
    try { save(); } catch (e) { }
    const sel = k === "ver" ? `[data-jv="ver"][data-i="${t.dataset.i}"]` : `[data-jv="ctr"][data-i="${t.dataset.i}"][data-r="${t.dataset.r}"]`;
    rerender(); if (m) m.scrollTop = y; const f = document.querySelector(sel); if (f) f.focus({ preventScroll: true });
  }, true);
  try { if (document.getElementById("main") && document.getElementById("main").children.length) rerender(); } catch (e) { }
})();
