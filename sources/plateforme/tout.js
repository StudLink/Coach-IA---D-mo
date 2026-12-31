/* ================================================================
   StudLink · toute la plateforme dans le ciel de l'accueil
   Barre du haut, en-têtes, vraies photos, cartes. Aucune donnée ni règle du coach n'est changée ici.
   ================================================================ */
(function () {
  let O = {}; try { const e = document.getElementById("sl-d-OBJ"); O = JSON.parse(e.textContent); e.remove(); } catch (e) { return; }
  /* les photos arrivent après le premier affichage : en attendant, chaque image porte une adresse vide avec son nom, remplacée ensuite */
  (window.STK || []).forEach(k => { PHOTOS[k] = `data:image/svg+xml;st=${k},%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E`; });
  const $1 = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)], P = PHOTOS, A = () => window.SLA || {};
  const el = h => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
  const I = (n, s, w) => ico(n, s || 20, w || 2.2), ob = n => O[n] || (A().gd || {})[n] || (A().ic || {})[n] || O.boussole;

  /* ---------- 1. une photo par formation : on lit son nom, puis son domaine ---------- */
  const NOM = [["sante2", /ambulanc|urgence/i], ["env2", /vétér|animal|animaux|soigneur|élevage|équi/i], ["tourisme", /tourisme|voyage|hôtell/i], ["hotel3", /diétét|nutrition|agroalim|aliment/i], ["d-hotel", /cuisin|culinaire|restaurat|pâtiss|boulang/i],
    ["sante3", /infirm|soignant|gérontolog|service à la personne|accompagnant/i], ["archi3", /immobili|architecture(?! navale)/i], ["archi2", /travaux|génie civil|bâtiment|construction|topogr|géomètre/i], ["arts2", /\bmode\b|textile|vêtement|couture|costume/i],
    ["audio3", /montage|multimédia|post-prod|animation 3d|motion/i], ["audio2", /\bson\b|musi|acoust/i], ["d-audio", /cinéma|audiovisuel/i], ["media2", /événement|spectacle/i], ["d-media", /journalis|radio/i],
    ["transport2", /aéro|aviation|pilote|aérien/i], ["auto", /automobile|mécani|moteur|véhicule/i], ["inge3", /chaudronn|soud|métall|maintenance/i], ["inge2", /électron|électri|électrotech|robot|embarqu/i], ["inge4", /mesures physiques|automat|matéri|optique|instrument/i],
    ["info2", /cyber|télécom|réseaux|développ|informatique|numérique/i], ["finance2", /banque|assurance|patrimoine/i], ["info4", /comptab|gestion de la pme|support à l'action/i], ["biz3", /management commercial|boutique|luxe|vente/i], ["biz2", /entrepren|école de commerce|bba|marketing|(^|[^é])communication\b/i],
    ["langues2", /international|langues étrangères|lea\b/i], ["env4", /paysag|horticol|jardin|sols/i], ["env3", /forêt|forest|nature|environnement|écolog|eau\b/i], ["sci3", /géolog|terre|géograph/i], ["sci2", /chimi|biolog|biotech|labo/i],
    ["social3", /humanit|solidar|social/i], ["social2", /enseign|professeur|éducat|enfan/i]];
  const DOMP = { biz: ["biz2", "biz3"], info: ["info2"], inge: ["inge2", "inge3", "inge4"], sci: ["sci2", "sci3"], sante: ["sante3", "sante2"], social: ["social3", "social2"], arts: ["arts2"], media: ["media2"], langues: ["langues2"], env: ["env3", "env4", "env2"], archi: ["archi2", "archi3"], hotel: ["hotel2", "hotel3", "tourisme"], finance: ["finance2", "info4"], audio: ["audio3", "audio2"], transport: ["transport2", "auto"] };
  const cle = k => P[k] ? k : P["x-" + k] ? "x-" + k : null;
  const pistes = f => { const L = NOM.filter(x => x[1].test(f.nom)).map(x => cle(x[0])); f.dom.forEach((d, i) => { L.push(cle("d-" + d)); if (!i) (DOMP[d] || []).forEach(x => L.push(cle(x))); }); return [...new Set(L.filter(Boolean))]; };
  const scene = (f, i) => { const a = A(); if (!a.ca) return null; const o = window.SLobj && SLobj(f); return o || a.ca[f.dom[0] + "-" + ((i || 0) % 2)]; };
  let page = "", use = {}, vu = {}, der = {};
  /* dans une liste, deux voisines n'ont pas la même image : photo du métier, photo du domaine, puis objet en 3D */
  function photo(f) {
    if (vu[f.id]) return vu[f.id]; const L = pistes(f), s = scene(f, Object.keys(vu).length); let k = L.find(x => !use[x]);
    const q = s && "s" + s.length + s.slice(-40); if (!k && s && !use[q]) { use[q] = 1; return vu[f.id] = { u: s, s: 1 }; }
    if (!k) { k = L.slice().sort((a, b) => (use[a] || 0) - (use[b] || 0))[0]; if (!k) return vu[f.id] = { u: s, s: 1 }; } use[k] = (use[k] || 0) + 1; der[f.id] = k; return vu[f.id] = { u: P[k], k };
  }
  const vignette = (f, o) => { const p = photo(f); return `<span class="st-ph${p.s ? " s3" : ""}"><img ${p.s ? `src="${p.u}"` : `data-u="${p.k}"`} alt="" decoding="async">${p.s || o === 0 ? "" : `<img class="st-o" src="${(A().ic || {})[f.dom[0]] || ob("toque")}" alt="">`}</span>`; };
  window.ST = { O, ob, photo, pistes, vignette, P };

  /* ---------- 2. la barre du haut et celle du bas ---------- */
  const ONG = [["home", "Accueil", "maison"], ["coach", "Coach", "discussion"], ["forms", "Formations", "toque"], ["ecoles", "Écoles", "ecole"], ["inbox", "Échanges", "enveloppe"]];
  const app = $1("#app"), main = $1("#main"), H = el(`<header id="stH"></header>`), B = el(`<nav id="stB" aria-label="Navigation"></nav>`); app.insertBefore(H, main); app.appendChild(B);
  const marque = () => `<button class="st-m" data-st="marque" aria-label="StudLink : revenir à l'accueil">${markSVG()}${WORD()}</button><span class="st-be">Bêta</span>`;
  const onglets = () => ONG.map(([k, l, o]) => `<button class="st-t" data-st="onglet" data-v="${k}"${!cur() && UI.tab === k ? ' aria-current="page"' : UI.tab === k ? ' class="st-t dans"' : ""}><img src="${O[o]}" alt="" width="44" height="44"><span>${l}</span>${k === "inbox" && unreadCount() ? `<i>${unreadCount()}</i>` : ""}</button>`).join("");
  let menu = false, sig = "";
  function barres() {
    const m = me(), v = cur(), s = [!!m, v && v.name, UI.tab, menu, m && m.prenom, m && roadState().filter(x => x.on).length, unreadCount(), document.documentElement.dataset.look].join("|"); if (s === sig) return; sig = s;
    const rs = m ? roadState() : [], n = rs.filter(x => x.on).length;
    H.innerHTML = `<div class="st-hi">${v ? `<button class="st-rm" data-st="retour" aria-label="Retour">${I("chevl", 22, 2.6)}</button>` : ""}${marque()}${m ? `<nav class="st-ts" aria-label="Navigation principale">${onglets()}</nav><div class="st-d"><button class="st-lo" aria-label="Rechercher une formation">${I("search", 21, 2.4)}</button><button class="st-rd" data-act="roadview" aria-label="Ta feuille de route : ${n} étape${n > 1 ? "s" : ""} sur ${rs.length}"><img src="${O.drapeau}" alt="" width="30" height="30"><b>${n}/${rs.length}</b></button><button class="st-av" data-st="menu" aria-haspopup="true" aria-expanded="${menu}" aria-label="Ton menu">${esc((m.prenom || "?").charAt(0).toUpperCase())}</button></div>` : `<div class="st-d"><button class="st-lt" data-act="schools">Pour les écoles</button><button class="st-go" data-act="signup">Commencer</button></div>`}</div>${menu && m ? menuH(m) : ""}`;
    B.innerHTML = m ? onglets() : "";
  }
  const nuit = () => document.documentElement.dataset.look === "dark";
  const menuH = m => `<div class="st-mv" data-st="menu"></div><div class="st-mn" role="menu"><div class="st-mq"><b>${esc(m.prenom || "Toi")}</b><small>${esc([m.classe, (VOIES.find(x => x[0] === D.bac) || [])[1]].filter(Boolean).join(", "))}</small></div>${[["account", "cadenas", "Mon profil"], ["roadview", "drapeau", "Ma feuille de route"], ["favs", "liste", "Ma liste"], ["help", "discussion", "Aide et questions"], ["avis", "etoile", "Donner mon avis"], ["schools", "ecole", "StudLink pour les écoles"]].map(([a, o, l]) => `<button role="menuitem" data-act="${a}"><img src="${O[o]}" alt="" width="34" height="34">${l}</button>`).join("")}<div class="st-ml"><button data-act="look" data-v="light" aria-pressed="${!nuit()}">Clair</button><button data-act="look" data-v="dark" aria-pressed="${nuit()}">Sombre</button></div></div>`;

  /* ---------- 3. les en-têtes : le ciel, le titre, l'objet ---------- */
  const T = { forms: ["toque"], ecoles: ["ecole"], inbox: ["enveloppe"], analyse: ["liste"], compare: ["podium"], criteres: ["podium"], etsi: ["curseurs"], methode: ["loupe"], road: ["drapeau"], calendrier: ["calendrier"], reforme: ["boussole"], parents: ["famille"], profs: ["tableau"], verif: ["bouclier"], share: ["avionpapier"], avis: ["etoile"], help: ["discussion"], account: ["cadenas"], apropos: ["logo"], legal: ["cadenas"], aveugle: ["bandeau"], essais: ["carnet"], chemin: ["boussole", "x-diplome"], contact: ["enveloppe"], voeu: ["liste"], offre: ["ecole"], ecole: ["ecole"], jpo: ["calendrier"], jpook: ["calendrier"], booking: ["calendrier"], booked: ["calendrier"], duel: ["famille"] };
  const GR = { ecoles: "w-campus", profs: "w-amphi", apropos: "w-etudiants" };
  const nue = () => `<span class="st-ci" aria-hidden="true"></span><img class="st-n a" src="${A().nu0 || ""}" alt=""><img class="st-n b" src="${A().nu1 || ""}" alt=""><img class="st-n c" src="${A().nu2 || ""}" alt="">`;
  const decor = ([o, p]) => `<div class="st-de${p ? " ph" : ""}" aria-hidden="true">${p && P[p] ? `<span><img src="${P[p]}" alt=""></span>` : ""}<img class="o" src="${o === "logo" ? A().lg || O.boussole : ob(o)}" alt=""></div>`;
  function tete(k, h1, lead, plus, cls, dec) {
    const t = el(`<div class="st-te ${cls || ""}">${nue()}<div class="st-in"><div class="st-tx">${cur() ? `<button class="st-rt" data-st="retour">${I("chevl", 20, 2.6)}Retour</button>` : ""}</div>${dec === 0 ? "" : decor(dec || T[k] || ["boussole"])}</div></div>`), x = $1(".st-tx", t);
    [h1, lead, plus].flat().forEach(n => n && x.appendChild(n)); return t;
  }
  const SANS = { coach: 1, swipe: 1, essai: 1, chat: 1, sdash: 1, parentview: 1, schools: 1, welcome: 1 };

  function habille() {
    const v = cur(), k = v ? v.name : UI.tab, s = $1("#main>.screen"); document.body.dataset.p = k;
    if (!s || $1("#main>.st-te") || (!me() && !v)) return;
    if (k === "home") return; if (k === "formation") return fiche(s, v);
    if (SANS[k]) { if (k === "schools") ecoles(s); return; }
    const large = s.classList.contains("v32w") || s.classList.contains("wide") || k === "profs"; let h = $1("h1", s), lead = null, plus = [];
    if ((k === "aveugle" || k === "duel") && $1(".av-c", s)) return s.classList.add("st-sans"); if (k === "account" && !me()) return;
    if (h) { lead = h.nextElementSibling && h.nextElementSibling.matches(".lead,.v32-ps") ? h.nextElementSibling : null; } else { const c = k === "criteres" && $1(".v34x-h", s); h = el(`<h1>${esc(c ? $1("h2", c).textContent : TITLES[k] || "")}</h1>`); if (c) { lead = $1("p", c); c.style.display = "none"; } }
    if (k === "forms") {
      const g = UI.seg, r = D.results, n = r && r.recos ? r.recos.filter(x => x.score >= 80).length : 0, seg = $1(".seg", s);
      h.innerHTML = frTypo({ reco: "Tes formations", all: "Toutes les formations", fav: "Ta liste", map: "Les formations près de chez toi" }[g] || "Tes formations"); lead = el(`<p>${frTypo(g === "reco" ? (n ? `${n} formation${n > 1 ? "s remplissent" : " remplit"} au moins 80 % de tes critères. Ce n'est pas une chance d'être admis.` : "Ton coach les classe selon tes réponses.") : g === "fav" ? "Les formations que tu as gardées, et tes futurs vœux." : `${nf(PS_META.n)} formations sur la carte de Parcoursup.`)}</p>`); if (seg) plus.push(seg);
    }
    if (k === "account" && me()) { const m = $1(".me", s); h.textContent = me().prenom || "Mon profil"; lead = el(`<p>${frTypo("Profil de démonstration, gardé sur cet appareil.")}</p>`); if (m) m.remove(); }
    if (k === "road") { const rs = roadState(), n = rs.filter(x => x.on).length; plus.push(el(`<div class="st-pr" role="img" aria-label="${n} étapes faites sur ${rs.length}"><i style="--p:${n / rs.length}"></i><b>${n} sur ${rs.length}</b></div>`)); }
    if (k === "analyse") { const a = $1(".card.ana .p3-w", s); if (a) { const c = a.cloneNode(true); c.className = "st-p3"; plus.push(c); } }
    const vide = h.parentElement, t = tete(k, h, lead, plus, (large ? "" : "et") + (GR[k] ? " gp" : "")); if (GR[k]) t.insertBefore(el(`<img class="st-fo" src="${P[GR[k]]}" alt="">`), t.firstChild); main.insertBefore(t, s);
    if (vide && vide !== s) { if (/v32-ph|v34an-h|v35me-h|v42rd-h|v32-pt/.test(vide.className)) { (vide.closest(".v32-ph") || vide).remove(); } else if (k === "parents" || k === "calendrier" || k === "etsi") { $$(".label", vide).forEach(x => x.remove()); if (!vide.textContent.trim()) vide.remove(); } }
    if (/^(parents|etsi|account|reforme|verif|avis|methode|legal|forms|share)$/.test(k) && !(k === "forms" && UI.seg === "reco")) s.classList.add("st-bas"); $$(".v42rd-h,.v32-leg", s).forEach(x => x.remove());
    $$(":scope>.label,.v44r-h>.label,.v35pr-h>.label", s).forEach(x => x.remove()); s.classList.add("st-e"); if (!large) s.classList.add("st-et");
  }

  /* ---------- 4. la fiche : titre dans le ciel, photo et objet en mosaïque ---------- */
  function fiche(s, v) {
    const f = getF(v.id), dh = $1(".dhero", s); if (!f || !dh) return; const b = $1(".dbanner", s), hb = b && $1(".heart", b), h = $1("h1", dh), L = pistes(f), a = der[f.id] && L.includes(der[f.id]) ? der[f.id] : L[0], c = L.find(x => x !== a), sc = scene(f, 0);
    const t = tete("formation", h, [$1("p", dh), $1(".pills", dh)], null, "fi", 0); main.insertBefore(t, s); dh.remove();
    const m = el(`<div class="st-mo"><figure class="a"><img src="${P[a]}" alt="" id="stPh"></figure>${sc ? `<figure class="b"><img src="${sc}" alt=""></figure>` : ""}${c ? `<figure class="c"><img src="${P[c]}" alt=""></figure>` : ""}</div>`); if (hb) m.appendChild(hb); if (b) b.remove(); s.insertBefore(m, s.firstChild); s.classList.add("st-e", "st-fi");
    const R = [[/programme/i, O.carnet], [/métier/i, (A().ic || {}).biz], [/admission/i, O.liste], [/étudier/i, O.ecole], [/coût|prix|argent/i, (A().ic || {}).finance], [/chiffre|résultat/i, O.podium]]; $$(".accs>.acc", s).forEach(a => { const b = $1(".bi", a), t = $1(".at b", a), x = t && R.find(r => r[0].test(t.textContent)); if (b && x && x[1]) { b.className = "st-bi"; b.innerHTML = `<img src="${x[1]}" alt="">`; } });
  }

  /* ---------- 5. la page des écoles ---------- */
  function ecoles(s) {
    const h = $1(".sp2-head", s); if (!h) return; const f = $1(".sp2-shot", h); if (f) f.remove(); const kk = $1(".sp2-k", h); if (kk) kk.remove();
    const t = tete("schools", $1("h1", h), [$1(".sp2-lead", h), $1(".sp2-cta", h)], null, "gec", 0); t.insertBefore(el(`<img class="st-fo" src="${P["w-campus"]}" alt="">`), t.firstChild); main.insertBefore(t, s); s.classList.add("st-e");
  }

  /* ---------- 6. les cartes : une photo sur chaque formation ---------- */
  function cartes() {
    $$("#main .fc[data-id]:not(.st-f)").forEach(r => { const f = getF(r.dataset.id); r.classList.add("st-f"); if (f) r.insertAdjacentHTML("afterbegin", vignette(f)); });
    $$("#main .row[data-act='open'][data-id]:not(.st-r)").forEach(r => { const f = getF(r.dataset.id); r.classList.add("st-r"); if (!f) return; r.insertAdjacentHTML("afterbegin", vignette(f)); const p = $1(".fitp", r); if (p) { const n = parseInt(p.textContent, 10); p.insertAdjacentHTML("afterend", `<span class="st-l" style="--p:${n / 100}" aria-hidden="true"><i></i></span>`); } });
    $$("#main .v32-cf[data-id]:not(.st-r)").forEach(r => { const f = getF(r.dataset.id); r.classList.add("st-r"); if (f) r.insertAdjacentHTML("afterbegin", vignette(f, 0)); });
  }

  /* les rangées de liens : un objet 3D à la place du pictogramme */
  const LI = [[/critère par critère/i, "podium"], [/changer une réponse|et si/i, "curseurs"], [/feuille de route/i, "drapeau"], [/essayer une formation/i, "carnet"], [/ton chemin/i, "boussole"], [/liste/i, "liste"], [/à propos/i, "etoile"], [/aide|question/i, "discussion"], [/classe/i, "loupe"], [/avis/i, "etoile"], [/écoles/i, "ecole"], [/parents/i, "famille"], [/prof/i, "tableau"], [/calendrier|date/i, "calendrier"], [/parcoursup/i, "boussole"], [/données|confidential/i, "cadenas"]];
  function liens() { $$("#main .v37-ri:not(.st-k)").forEach(x => { x.classList.add("st-k"); const t = (x.closest("button,a") || x.parentElement).textContent, m = LI.find(l => l[0].test(t)); if (m) x.innerHTML = `<img src="${O[m[1]]}" alt="">`; }); }

  /* ---------- les réponses du coach : un objet par choix, quand il y en a un pour chacun ---------- */
  const RE = [[/math/i, "x:calculette"], [/eppcs/i, "sport"], [/physique-chimie/i, "sci"], [/^svt/i, "x:microscope"], [/^ses/i, "finance"], [/hggsp/i, "x:globe"], [/hlp|langues anciennes/i, "shs"], [/llcer|langues/i, "langues"], [/^nsi/i, "info"], [/sciences de l.ing/i, "inge"], [/^arts/i, "arts"], [/eppcs|^sport/i, "sport"], [/biologie-écologie/i, "env"], [/dgemc|droit/i, "droit"],
    [/en écoutant/i, "o:tableau"], [/en lisant/i, "o:carnet"], [/en faisant/i, "x:cle"], [/en groupe/i, "social"], [/seul/i, "x:casque"],
    [/rester chez/i, "o:maison"], [/bouger dans/i, "o:boussole"], [/n.importe où en france/i, "transport"], [/étranger/i, "x:valise"], [/stages/i, "biz"], [/alternance/i, "x:boutique"], [/peu importe/i, "o:boussole"], [/cadre qui me guide/i, "o:boussole"], [/ma liberté/i, "o:avionpapier"], [/petites classes/i, "o:famille"], [/suivi perso/i, "o:loupe"]];
  const DL = {}; DOMS.forEach(d => { DL[d.l.toLowerCase()] = d.id; });
  const objet = k => k.startsWith("x:") ? (A().ob || {})[k.slice(2)] : k.startsWith("o:") ? O[k.slice(2)] : (A().ic || {})[k];
  function reponses() {
    const c = $1("#qchips"); if (!c || c.dataset.st) return; c.dataset.st = 1; const L = $$(".chip", c), n = L.map(b => { const t = b.textContent.replace(/’/g, "'").trim().toLowerCase(); if (DL[t]) return DL[t]; const r = RE.find(x => x[0].test(t)); return r ? r[1] : null; }), dom = n.filter((x, i) => DL[L[i].textContent.replace(/’/g, "'").trim().toLowerCase()]).length > 5;
    if (n.filter(Boolean).length < L.length - 1 || L.length < 3) { if (L.length <= 6) c.classList.add("peu"); return c.classList.add("st-qt"); } c.classList.add("st-qi"); if (L.length <= 6) c.classList.add("peu"); if (dom) c.classList.add("dom");
    L.forEach((b, i) => { const u = objet(n[i] || "o:boussole"); if (u) b.insertAdjacentHTML("afterbegin", `<img src="${u}" alt="" class="${(n[i] || "").startsWith("x:") ? "x" : ""}">`); });
  }

  /* ---------- le détail de chaque écran ---------- */
  const moment = id => { const f = getF(id); return f ? P[pistes(f)[0]] : P["x-etudiants"]; };
  function plus() {
    const v = cur(), k = v ? v.name : UI.tab, m = $1("#main"); $$("#main>.st-fd").forEach(x => x.remove());
    if ((k === "coach" && !v) || k === "swipe" || ((k === "aveugle" || k === "duel") && $1(".av-c", m)) || (k === "account" && !me())) m.insertBefore(el(`<div class="st-fd" aria-hidden="true">${nue()}</div>`), m.firstChild);
    if (k === "coach" && !v) { const a = $1(".chat-head .av", m); if (a) { a.innerHTML = `<img src="${O.discussion}" alt="">`; a.classList.add("st-av3"); } const g = $1(".v42hi-logo", m); if (g) g.innerHTML = `<img src="${O.discussion}" alt="">`; }
    if (k === "account" && !me()) { const s = $1(".screen", m), p = $1(".v31s-panel", m); s.classList.add("st-seul"); if (p && !$1(".st-pf", p)) p.insertAdjacentHTML("afterbegin", `<img class="st-pf" src="${P["x-etudiants"]}" alt=""><img class="st-po" src="${O.toque}" alt="">`); }
    if (k === "essais") $$(".su-hub li button", m).forEach(b => { b.insertAdjacentHTML("afterbegin", `<img class="st-ei" src="${moment(b.dataset.id)}" alt="">`); });
    if (k === "aveugle" || k === "duel") $$(".av-y>li", m).forEach(l => { const b = $1("[data-id]", l), f = b && getF(b.dataset.id); if (f && !$1(".st-ph", l)) l.insertAdjacentHTML("afterbegin", vignette(f)); });
    if (k === "compare") { $$(".cso[data-id]", m).forEach(b => { const f = getF(b.dataset.id), i = $1(".ficon", b); if (f && i) i.outerHTML = `<img class="st-vi" src="${photo(f).u}" alt="">`; }); $$(".cmpc[data-id]", m).forEach(b => { const f = getF(b.dataset.id), i = $1(".ficon", b); if (f && i) i.outerHTML = `<img class="st-vg" src="${photo(f).u}" alt="">`; }); }
    if (k === "ecoles" && !v) { const c = $1(".v45soon-ic", m); if (c) c.innerHTML = `<img src="${O.enveloppe}" alt="">`; }
    if (k === "inbox" && !v) { const c = $1(".v45soon-ic", m); if (c) c.innerHTML = `<img src="${O.ecole}" alt="">`; const a = $1(".conv .av.coach", m); if (a) a.innerHTML = `<img src="${O.discussion}" alt="">`; }
    if (k === "analyse") { const L = [O.podium, O.boussole, O.loupe, O.curseurs]; $$(".v34s-h>.bi", m).forEach((b, i) => { b.className = "st-bi"; b.innerHTML = `<img src="${L[i % 4]}" alt="">`; }); $$(".v35s-h .bi,.v35s-h>span:first-child", m).forEach(b => { if (b.querySelector("svg")) { b.className = "st-bi"; b.innerHTML = `<img src="${O.curseurs}" alt="">`; } }); }
    $$("#main .av-in").forEach(b => { if (!$1(".st-ai", b)) b.insertAdjacentHTML("beforeend", `<img class="st-ai" src="${O.bandeau}" alt="">`); });
    $$("#main .jv-in").forEach(b => { if (!$1(".st-bi", b)) b.insertAdjacentHTML("afterbegin", `<span class="st-bi"><img src="${O.bouclier}" alt=""></span>`); });
  }

  /* ---------- 7. le pied de page ---------- */
  const pied = () => `<footer class="st-pi"><div class="st-in"><div class="st-pl"><span class="st-pm">${markSVG()}${WORD()}</span>${[["help", "Aide et questions"], ["avis", "Donner mon avis"], ["schools", "Pour les écoles"]].map(([a, l]) => `<button data-act="${a}">${l}</button>`).join("")}${[["profs", "Pour les professeurs"], ["parents", "Pour tes parents"], ["reforme", "Parcoursup change"], ["methode", "Comment le coach classe"]].filter(x => me() || x[0] !== "parents").map(([a, l]) => `<button data-st="vue" data-v="${a}">${l}</button>`).join("")}</div><div class="st-pl m">${[["apropos", "À propos"], ["mentions", "Mentions légales"], ["confidentialite", "Confidentialité"], ["cgu", "Conditions d'utilisation"], ["cookies", "Cookies"], ["accessibilite", "Accessibilité"]].map(([a, l]) => `<button data-act="legal" data-v="${a}">${l}</button>`).join("")}</div><p>${frTypo("Version bêta : pas de compte, tes réponses restent sur ton appareil. StudLink n'est lié ni à Parcoursup ni au ministère. Vérifie toujours une information sur Parcoursup avant de décider.")}</p></div></footer>`;

  /* ---------- 8. l'accueil connecté ---------- */
  const rangee = r => `<div class="rlist">${r.recos.map(x => [x, getF(x.id)]).filter(x => x[1]).map(([x, f]) => `<div class="row" role="button" tabindex="0" data-act="open" data-id="${esc(f.id)}"><div class="fc-main"><h3>${esc(f.nom)}</h3><p class="meta">${esc(f.type + ", " + f.duree)}</p>${x.score != null ? `<span class="mrow"><span class="fitp">${x.score} % de tes critères</span></span>` : ""}</div>${heartBtn(f.id)}</div>`).join("")}</div>`;
  const h0 = SCREENS.home;
  SCREENS.home = function () {
    const old = h0.apply(this, arguments); if (!me()) return old; const d = document.createElement("template"); d.innerHTML = old; const q = x => d.content.querySelector(x); if (!q(".v30-h1")) return old;
    const m = me(), r = D.results, ok = r && r.level === "ok" && r.recos && r.recos.length, L = ok ? r.recos.slice(0, 3).map(x => [x, getF(x.id)]).filter(x => x[1]) : [], hi = q(".v30-hi"), cl = hi && hi.querySelector("span"), rs = roadState(), n = rs.filter(x => x.on).length, now = rs.find(x => !x.on), go = now && typeof V42_RGO !== "undefined" ? V42_RGO[now.id] : null;
    const cta = q(".v30-cta"), bt = cta ? [...cta.querySelectorAll("button")] : []; bt.forEach((b, i) => { b.className = "st-b " + (i ? "v" : "o"); b.querySelectorAll("svg").forEach(x => x.remove()); });
    const ev = L.length ? `<div class="st-ev" data-n="${L.length}">${L.map(([x, f], i) => `<div class="st-ec" style="--i:${i}" role="button" tabindex="0" data-act="open" data-id="${esc(f.id)}" aria-label="${esc(f.nom)}">${vignette(f)}<span class="st-eb"><b>${esc(f.nom)}</b><small>${esc(f.type + ", " + f.duree)}</small><span class="st-lk"><em>Toi</em><span class="st-l" style="--p:${(x.score || 0) / 100}"><i></i></span><strong>${x.score != null ? x.score + " %" : ""}</strong></span></span></div>`).reverse().join("")}</div>`
      : `<div class="st-ev vide"><span class="st-e0"><img data-u="x-etudiants" alt=""></span><img class="o1" data-u="discussion" alt=""><img class="o2" data-u="toque" alt=""><img class="o3" src="${(A().gd || {}).info || O.loupe}" alt=""></div>`;
    const pris = [], prend = x => { const e = q(x); if (!e) return ""; const z = e.closest(".v31-sec") || e; pris.push(z); return z.outerHTML; };
    const rem = q(".v37-rem"), ban = q(".v44ban"), rl = q(".rlist"), sr = rl && rl.closest(".v31-sec"), li = prend(".v42hl"), av = q(".av-in"), sw = q(".v42sw"); [av, sw].forEach(e => e && pris.push(e.closest(".v31-sec") || e));
    const reste = [...d.content.querySelectorAll(".screen > *")].filter(e => !e.matches(".v30-top,.v44ban,.v37-rem") && e !== sr && !pris.includes(e)).map(e => e.outerHTML).join("");
    return `<div class="st-te st-h0">${nue()}<div class="st-in"><div class="st-tx"><p class="st-bj">${frTypo("Bonjour " + esc(m.prenom))}${cl ? `<span>${esc(cl.textContent.replace(" · ", ", "))}</span>` : ""}</p><h1>${esc(q(".v30-h1").getAttribute("aria-label") || q(".v30-h1").textContent)}</h1>${q(".v30-sub") ? `<p>${q(".v30-sub").innerHTML}</p>` : ""}<div class="st-cta">${bt.map(b => b.outerHTML).join("")}</div></div>${ev}</div><div class="ac-banc" aria-hidden="true"><img src="${A().banc || ""}" alt=""></div><button class="st-ch" data-act="gosearch"><span class="lp" style="flex:none;display:grid">${I("search", 24, 2.4)}</span><span><small>Chercher</small><b>${frTypo("Une formation, un métier, une ville…")}</b></span><i>Rechercher</i></button></div>
<section class="screen st-e st-ho">
  ${sr ? `<section class="st-se"><div class="sec-h"><h2>${ok ? "Tes formations" : esc((sr.querySelector("h2") || {}).textContent || "")}</h2><button class="linkbtn" data-act="tab" data-v="forms">Tout voir</button></div><div class="st-ra">${ok ? rangee(r) : rl.outerHTML}</div></section>` : ""}
  <div class="st-fr"><div><p>${frTypo(n === rs.length ? "Tout est fait" : `Étape ${n + 1} sur ${rs.length}`)}</p><h2>${esc(now ? now.t : "Bravo, tu es prêt.")}</h2><small>${esc(now ? now.s : "")}</small><div class="st-cta">${go ? `<button class="st-b o" ${go[1]}>${go[0]}</button>` : ""}<button class="st-b v" data-act="roadview">Voir les ${rs.length} étapes</button></div></div><div class="st-vo" style="--p:${Math.min(n, rs.length - 1) / (rs.length - 1)}" aria-hidden="true"><svg viewBox="0 0 600 220" preserveAspectRatio="none"><path d="M20 190C160 190 200 40 330 70S480 150 580 30" /><path class="f" pathLength="1" d="M20 190C160 190 200 40 330 70S480 150 580 30"/></svg>${rs.map((x, i) => `<i class="${x.on ? "on" : x === now ? "now" : ""}" data-i="${i / (rs.length - 1)}"></i>`).join("")}<img src="${A().vol || ""}" alt=""></div></div>
  ${rem || ban ? `<section class="st-du">${rem ? `<div class="st-da"><img data-u="calendrier" alt="">${rem.innerHTML}</div>` : ""}${ban ? `<div class="st-da"><img data-u="boussole" alt="">${ban.outerHTML}</div>` : ""}</section>` : ""}
  <section class="st-se"><div class="sec-h"><h2>${frTypo("Essaie avant de choisir")}</h2></div><div class="st-tu">
    <button class="st-tl fl" data-av="open"><img class="f" data-u="d-hotel" alt=""><img class="o" data-u="bandeau" alt=""><span><b>${frTypo("Le test à l'aveugle")}</b><small>${frTypo("Douze moments de cours, sans le nom de la formation. Tu dis si ça te tente.")}</small></span></button>
    <button class="st-tl" data-su="essais"><img class="f" data-u="x-etudiants" alt=""><img class="o" data-u="carnet" alt=""><span><b>Dix minutes de cours</b><small>${frTypo("Un vrai exercice de première année, pour trois formations.")}</small></span></button>
    ${sw ? `<button class="st-tl" data-act="swipe"><img class="f" data-u="d-arts" alt=""><img class="o" src="${(A().gd || {}).sante || O.etoile}" alt=""><span><b>Garde ou passe</b><small>${frTypo("Une formation à la fois. Glisse à droite pour la garder.")}</small></span></button>` : ""}
  </div></section>
  ${li}${reste}
</section>`;
  };
  /* le tracé de la feuille de route : les points et l'avion se posent sur la courbe */
  const ATT = /^data:image\/svg\+xml;st=([\w-]+),/;
  const images = r => { $$("[data-u]", r).forEach(i => { i.src = P[i.dataset.u] || O[i.dataset.u]; i.removeAttribute("data-u"); }); $$('img[src*=";st="]', r).forEach(i => { const m = ATT.exec(i.getAttribute("src")), v = m && P[m[1]]; if (v && !ATT.test(v)) { i.src = v; if (!calm()) i.animate([{ opacity: 0 }, { opacity: 1 }], 260); } }); };
  function trace() { const z = $1(".st-vo"); if (!z || z.dataset.ok) return; z.dataset.ok = 1; const p = $1("path", z), l = p.getTotalLength(), w = 600, h = 220, pt = t => p.getPointAtLength(l * t), pos = (e, t) => { const c = pt(t); e.style.left = c.x / w * 100 + "%"; e.style.top = c.y / h * 100 + "%"; }; $$("i", z).forEach(e => pos(e, +e.dataset.i)); const t = +z.style.getPropertyValue("--p"), a = $1("img", z); pos(a, t); const b = pt(Math.min(1, t + .02)), c = pt(Math.max(0, t - .02)), r = z.getBoundingClientRect(); a.style.setProperty("--r", Math.atan2((b.y - c.y) * r.height / h, (b.x - c.x) * r.width / w) * 180 / Math.PI + "deg"); }

  /* ---------- la vie de la page ---------- */
  function tout() {
    const v = cur();
    try { plus(); habille(); } catch (e) { console.error(e); } try { cartes(); liens(); reponses(); images(main); } catch (e) { console.error(e); } try { barres(); trace(); } catch (e) { console.error(e); }
    const s = $1("#main>.screen"); if (s && !$1("#main>.st-pi") && (me() || v) && !/^(coach|swipe|essai|chat|sdash|parentview)$/.test(v ? v.name : UI.tab) && !s.matches(".st-sans,.st-seul,.welcome")) main.appendChild(el(pied()));
    main.classList.toggle("st-ciel", !!$1("#main>.st-te,#main>.st-fd")); document.body.classList.toggle("st-dos", !!v && !!$1("#main>.st-fd") || !!v && /^(essai|chat)$/.test(v.name)); main.classList.toggle("st-nu", !$1("#main>.st-te,#main>.st-fd,#main>.welcome")); pose();
  }
  const pose = () => { const x = !main.classList.contains("st-ciel") || main.scrollTop > 24; H.classList.toggle("pose", x); };
  main.addEventListener("scroll", pose, { passive: true });
  const rd = render, rr = rerender; let en = 0;
  const neuf = () => { const v = cur(), k = v ? v.name + (v.id || "") : UI.tab + "/" + UI.seg; if (k !== page) { page = k; use = {}; vu = {}; } };
  render = function () { neuf(); en = 1; let r; try { r = rd.apply(this, arguments); } finally { en = 0; } tout(); return r; };
  new MutationObserver(() => { if (!en) { try { cartes(); reponses(); images(main); } catch (e) { } } }).observe(main, { childList: true, subtree: true });
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-st]"), a = e.target.closest && e.target.closest(".st-mn [data-act]"); if (a) { setTimeout(() => { menu = false; barres(); }, 0); return; } if (!t) return; const k = t.dataset.st; e.preventDefault(); e.stopPropagation();
    if (k === "menu") { menu = !menu; return barres(); } menu = false; if (k === "onglet") return go(t.dataset.v); if (k === "retour") return $1("#back").click(); if (k === "vue") return push({ name: t.dataset.v }); if (k === "marque") { UI.stack = []; if (me()) return go("home"); return render(); }
  }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu) { menu = false; barres(); } });

  /* la photo de la carte devient celle de la fiche */
  const pu = push; let src = null;
  document.addEventListener("click", e => { const c = e.target.closest && !e.target.closest(".heart,.pinb") && e.target.closest("#main [data-act='open'][data-id]"); src = c ? $1(".st-ph>img", c) : null; if (src) setTimeout(() => { src = null; }, 0); }, true);
  push = function (v) {
    const i = src; src = null; if (!i || !v || v.name !== "formation" || !document.startViewTransition || calm()) return pu.apply(this, arguments); const ar = arguments, self = this;
    i.style.viewTransitionName = "st-photo"; document.documentElement.classList.add("st-vt"); const t = document.startViewTransition(() => { pu.apply(self, ar); const n = $1("#stPh"); if (n) n.style.viewTransitionName = "st-photo"; }); t.finished.finally(() => { document.documentElement.classList.remove("st-vt"); const n = $1("#stPh"); if (n) n.style.viewTransitionName = ""; });
  };
  /* des adresses courtes pour les images, quand le navigateur l'accepte */
  const bl = d => URL.createObjectURL(new Blob([Uint8Array.from(atob(d.slice(d.indexOf(",") + 1)), c => c.charCodeAt(0))], { type: "image/webp" }));
  const court = (o, fin) => { try { const t = new Image(), u = bl(Object.values(o)[0]); t.onload = () => { Object.keys(o).forEach(k => { if (/^data:image\/webp/.test(o[k])) try { o[k] = bl(o[k]); } catch (e) { } }); fin(); }; t.onerror = fin; t.src = u; } catch (e) { fin(); } };
  court(O, () => { sig = ""; });
  /* appelé par la page quand les photos sont là */
  window.STphotos = () => { let N = null; try { const e = document.getElementById("sl-d-PHOTOS"); N = JSON.parse(e.textContent); e.remove(); } catch (e) { return; } court(N, () => { Object.assign(PHOTOS, N); images(document); }); };
  window.STrendu = () => { try { if (me() || cur()) rerender(); } catch (e) { console.error(e); } };
})();
