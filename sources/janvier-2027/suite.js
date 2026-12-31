/* ================================================================
   StudLink, janvier 2027 : la suite du parcours
   1. « Parcoursup change » : les annonces du 7 décembre 2026
   2. « Essaie-la dix minutes » : trois formations à vivre
   3. « Ton chemin » : ce que l'élève a changé, au fil du temps
   ================================================================ */
(function () {
  const sh = f => v34Short(f), J = () => isoOf(new Date());

  /* ---------- 1. la réforme : seulement ce qui est annoncé, avec sa source ---------- */
  try {
    V44_SRC.th2 = { l: "Thotis, 7 déc. 2026", u: "https://thotismedia.com/parcoursup-bourses-nouvelles-mesures-annoncees-par-s-lecornu-pour-les-lyceens-et-les-etudiants" };
    V44_SRC.apel = { l: "Apel, 8 déc. 2026", u: "https://www.apel.fr/articles/lycee-quelles-sont-les-nouvelles-annonces-pour-debloquer-la-situation" };
    const R = V44_REFORME, P = k => R.parties.find(p => p.k === k).items, A = (t, st, d, src) => ({ t, st, d, src });
    R.maj = "2026-12-28"; R.prochain = { d: "2027-01-15", t: "Le projet de loi qui doit remplacer Parcoursup, attendu dans la première quinzaine de janvier 2027", src: ["th2"] };
    const T = P("Terminale"), i = T.findIndex(x => /critères d'examen/.test(x.t));
    if (i >= 0) T[i] = A("Les formations doivent afficher leurs critères de sélection sur leur fiche. Ouvre chaque fiche et lis-les avant de choisir.", "annoncé", "2026-12-07", ["apel", "th2"]);
    T.push(A("30 000 places de plus sont annoncées dans le supérieur pour la rentrée 2027.", "annoncé", "2026-12-07", ["th2"]));
    P("Première").unshift(A("Le remplacement de Parcoursup en 2028 est confirmé. La loi n'est pas encore votée.", "annoncé", "2026-12-07", ["th2", "apel"]));
    P("Première").push(A("Une plateforme publique d'orientation doit ouvrir d'ici la rentrée 2027, pour tous les lycéens.", "annoncé", "2026-12-07", ["th2"]));
    P("Seconde").unshift(A("Parcoursup s'ouvre à toi dès cette année : tu peux regarder les formations sans attendre la terminale.", "annoncé", "2026-12-07", ["th2"]));
    P("Seconde").push(A("Une plateforme publique d'orientation doit ouvrir d'ici la rentrée 2027, pour tous les lycéens.", "annoncé", "2026-12-07", ["th2"]));
    const re0 = VIEWS.reforme;
    VIEWS.reforme = function () { const h = re0.apply(this, arguments), k = h.indexOf('<p class="fine">Mis à jour'); const b = `<div class="su-ref"><h2>Et ton travail sur StudLink ?</h2><p>Il te servira avec n'importe quel outil. Savoir ce que tu aimes, ce que tu veux éviter et pourquoi, c'est ce qui aide à choisir, en 2027 comme en 2028.</p><button type="button" class="btn ghost" data-su="chemin">Voir mon chemin</button></div>`; return k >= 0 && D.coach.done ? h.slice(0, k) + b + h.slice(k) : h; };
    const of0 = VIEWS.offre;
    VIEWS.offre = function () { return of0.apply(this, arguments).replace(/Critères pas encore publiés pour \d{4}\./, "Lis ses critères sur Parcoursup.").replace(/<p class="muted">D'après les annonces du 26 octobre 2026[^<]*<\/p>/, `<p class="muted">En 2027, chaque formation doit afficher ses critères de sélection sur sa fiche. C'est la première chose à regarder. Source : annonces du gouvernement du 7 décembre 2026 (Apel, Thotis).</p>`); };
  } catch (e) { }

  /* ---------- 2. essayer une formation ---------- */
  const E = { "but-tc": ["tc", "Vends des gobelets à une patronne de café qui n'en veut pas."], "lic-droit": ["dr", "Une fille de 15 ans a acheté un scooter toute seule. Ses parents peuvent-ils annuler l'achat ?"], "ifsi": ["id", "Un patient va moins bien ce matin. Qu'est-ce que tu regardes, et qui préviens-tu ?"] };
  const ES = () => D.ess = D.ess && typeof D.ess === "object" ? D.ess : {};
  window.SLES = { has: id => !!(E[id] && document.getElementById("sl-d-ESSAI")), E };
  let doc = null;
  const page = k => { if (!doc) { doc = JSON.parse(document.getElementById("sl-d-ESSAI").textContent); const ff = [...document.querySelectorAll("style")].flatMap(s => s.textContent.match(/@font-face\s*\{[^}]*src:url\(data:[^}]*\}/g) || []).join("\n"); doc = doc.replace("<style>", () => `<style>${ff}`); } return doc.replace("<head>", () => `<head><script>window.__f=${JSON.stringify(k)}<\/script>`); };
  TITLES.essai = "Essai"; TITLES.essais = "Essayer une formation";
  VIEWS.essai = v => { const f = getF(v.id), x = E[v.id]; if (!f || !x) return `<section class="screen"><div class="empty"><h2>Pas encore d'essai pour cette formation.</h2><button class="btn primary" data-su="essais">Voir les essais prêts</button></div></section>`; return `<section class="screen su-es"><iframe title="Essai : ${esc(f.nom)}" data-id="${esc(v.id)}" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe></section>`; };
  VIEWS.essais = () => `<section class="screen su-hub"><h1 class="h1">Essaie avant de choisir.</h1><p class="lead">Dix minutes de cours et d'exercices, comme en première année. Il n'y a pas de note, et tu peux arrêter quand tu veux.</p><ul>${Object.keys(E).map(id => { const f = getF(id), r = ES()[id]; return `<li><button type="button" data-su="essai" data-id="${id}"><b>${esc(f.nom)}</b><p>${esc(E[id][1])}</p><span>${r ? "Refaire" : "Commencer"}</span></button></li>`; }).join("")}</ul><p class="fine">D'autres essais arrivent. Les situations sont inventées ; les programmes et les chiffres ont leur source dans chaque essai. Rien n'est envoyé.</p></section>`;
  const haut = () => { const f = document.querySelector(".su-es iframe"), m = document.getElementById("main"); if (f && m) f.style.height = Math.max(420, Math.floor(m.getBoundingClientRect().bottom - f.getBoundingClientRect().top)) + "px"; };
  const poser = () => { const f = document.querySelector(".su-es iframe"); if (f && !f.srcdoc) { f.srcdoc = page(E[f.dataset.id][0]); haut(); } };
  window.addEventListener("resize", haut);
  window.addEventListener("message", e => {
    const f = document.querySelector(".su-es iframe"); if (!f || e.source !== f.contentWindow || !e.data || e.data.sl !== "essai") return;
    const id = f.dataset.id; if (e.data.k === "fini") { ES()[id] = { t: Math.max(0, Math.min(6, +e.data.t || 0)), d: J() }; save(); try { v35Count("essai_fini"); } catch (x) { } }
    if (e.data.k === "ferme") pop(); if (e.data.k === "autre") { pop(); const v = UI.stack[UI.stack.length - 1]; if (!v || v.name !== "essais") push({ name: "essais" }); }
  });
  const vf0 = VIEWS.formation;
  VIEWS.formation = function (v) {
    const h = vf0.apply(this, arguments); if (!v || !SLES.has(v.id)) return h; const r = ES()[v.id];
    const b = `<button type="button" class="su-try" data-su="essai" data-id="${esc(v.id)}"><span><b>Essaie-la dix minutes</b><small>${esc(E[v.id][1])}</small>${r ? `<em>Tu l'as essayée le ${esc(campLong(r.d).replace(/^\S+ /, "").replace(/ \d{4}$/, ""))}.</em>` : ""}</span>${I.chev}</button>`;
    const k = h.indexOf('<section class="jv-c"'); return k >= 0 ? h.slice(0, k) + b + h.slice(k) : h;
  };

  /* ---------- 3. ton chemin ---------- */
  const W = { q: "Tu as répondu aux dix questions", av: "Tu as fait le test à l'aveugle", si: "Tu as changé une réponse", x: "Ton classement a bougé" };
  function noter() {
    const r = D.results; if (!D.coach.done || !r || r.level !== "ok" || !r.recos || !r.recos.length) return;
    const L = D.chem = Array.isArray(D.chem) ? D.chem : [], top = r.recos.slice(0, 3).map(x => [x.id, x.score]), l = L[L.length - 1], s = JSON.stringify(top); if (l && JSON.stringify(l.t) === s) return;
    const av = JSON.stringify((D.av && D.av.fin && D.av.r) || {}), an = JSON.stringify((D.coach.answers || []).map(a => a && [a.qid, a.idx, a.text])), w = !l ? "q" : l.av !== av ? "av" : l.an !== an ? "si" : "x", n = { d: J(), w, t: top, c: prof().classe || "", av, an };
    if (l && l.d === n.d && l.w === w && L.length > 1) L[L.length - 1] = n; else L.push(n); if (L.length > 40) L.splice(1, 1); try { save(); } catch (e) { }
  }
  TITLES.chemin = "Ton chemin";
  VIEWS.chemin = function () {
    noter(); const L = (D.chem || []).filter(x => x && x.t), es = Object.entries(ES()).filter(([id]) => getF(id));
    if (!L.length) return `<section class="screen"><div class="empty"><h2>Ton chemin commence avec le coach.</h2><p>Réponds aux dix questions. Ensuite, chaque changement s'ajoutera ici.</p><button class="btn primary" data-act="tab" data-v="coach">Aller à mon coach</button></div></section>`;
    const all = L.map(x => x.t.map(y => y[0])), fixe = L.length > 1 ? all[0].filter(id => all.every(a => a.includes(id))).map(getF).filter(Boolean) : [];
    const P = L.map((x, i) => ({ d: x.d, k: i, h: () => { const p = i ? all[i - 1] : [], inn = i ? all[i].filter(id => !p.includes(id)) : [], out = i ? p.filter(id => !all[i].includes(id)) : [], n = a => esc(listFr(a.map(id => getF(id)).filter(Boolean).map(sh))); return `<b>${W[x.w] || W.x}</b><ol>${x.t.map(([id, s]) => getF(id) ? `<li><button type="button" data-act="open" data-id="${esc(id)}">${esc(sh(getF(id)))}</button>${s != null ? `<span>${s} %</span>` : ""}</li>` : "").join("")}</ol>${inn.length ? `<p>${n(inn)} ${inn.length > 1 ? "entrent" : "entre"} dans ton top 3.${out.length ? ` ${n(out)} ${out.length > 1 ? "en sortent" : "en sort"}.` : ""}</p>` : i && x.t[0][0] !== L[i - 1].t[0][0] ? `<p>${n([x.t[0][0]])} passe en tête.</p>` : ""}`; } }))
      .concat(es.map(([id, r]) => ({ d: r.d, k: 99, h: () => `<b>Tu as essayé ${esc(sh(getF(id)))}</b><p>${r.t >= 5 ? "Tu as aimé ces dix minutes." : r.t >= 3 ? "Tu n'étais pas encore sûr de toi." : "Ça ne t'a pas vraiment plu. C'est utile à savoir."}</p>` })))
      .sort((a, b) => b.d.localeCompare(a.d) || b.k - a.k);
    return `<section class="screen su-ch"><h1 class="h1">Ce que tu veux change. C'est normal.</h1><p class="lead">Ici, tu vois comment tes pistes ont évolué, et pourquoi. Ton chemin te suit de la Seconde jusqu'après le bac.</p>
      ${fixe.length ? `<div class="su-fx"><b>Ton point fixe</b><p>${esc(listFr(fixe.map(sh)))} ${fixe.length > 1 ? "restent" : "reste"} dans ton top 3 depuis le début. Va voir en vrai.</p></div>` : ""}
      <ul class="su-tl">${P.map(x => `<li><time datetime="${x.d}">${esc(campLong(x.d).replace(/^\S+ /, ""))}</time>${x.h()}</li>`).join("")}</ul>
      <div class="su-act"><button type="button" class="btn primary" data-av="open">Faire le test à l'aveugle</button><button type="button" class="btn ghost" data-v46="view" data-n="etsi">Changer une réponse</button></div>
      <p class="fine">Ton chemin reste sur cet appareil. Si tu effaces les données de ton navigateur, il disparaît.</p></section>`;
  };

  /* ---------- les entrées et les gestes ---------- */
  const ib0 = SCREENS.inbox;
  SCREENS.inbox = function () { return ib0.apply(this, arguments).replace("Pose-lui toutes tes questions", "Choisis une question, il te répond"); };
  const r0 = v37Reco;
  v37Reco = function (r) { let h = r0.apply(this, arguments); try { const k = h.indexOf('<div class="card v37go">'); if (k >= 0 && r && r.level === "ok") { const e = h.indexOf("</h2>", k), q = e > 0 && e - k < 260 ? e + 5 : h.indexOf(">", k) + 1; h = h.slice(0, q) + v37Row('data-su="essais"', "next", "Essayer une formation", "Dix minutes de cours, trois formations prêtes") + v37Row('data-su="chemin"', "flag", "Ton chemin", "Ce qui a changé dans tes pistes, et pourquoi") + h.slice(q); } } catch (e) { } return h; };
  const re0 = render, rr0 = rerender;
  render = function () { try { noter(); } catch (e) { } const r = re0.apply(this, arguments); try { poser(); } catch (e) { } return r; };
  rerender = function () { const r = rr0.apply(this, arguments); try { poser(); } catch (e) { } return r; };
  window.addEventListener("click", e => { const t = e.target && e.target.closest ? e.target.closest("[data-su]") : null; if (!t) return; e.preventDefault(); e.stopPropagation(); const k = t.dataset.su; if (k === "essai") return push({ name: "essai", id: t.dataset.id }); push({ name: k }); }, true);
  try { render(); } catch (e) { }
})();
