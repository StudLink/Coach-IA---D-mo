/* StudLink · la recherche instantanée (31 décembre 2026) : un seul champ, ouvert partout, qui cherche dans les vraies fiches */
(function () {
  if (!window.ST) return; const { O, photo, P } = ST, main = document.getElementById("main"); let box = null, sel = -1, av = null;
  const I = (n, s, w) => ico(n, s || 20, w || 2.2), A = () => window.SLA || {};
  const barre = (t, q) => { const n = esc(t); if (!q || q.length < 2) return n; const a = norm(t), i = a.indexOf(q); return i < 0 || a.length !== t.length ? n : esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + q.length)) + "</mark>" + esc(t.slice(i + q.length)); };
  function cherche(q) {
    const t = norm(q), s = { q: UI.q, t: UI.typef, d: UI.domf }; let L = []; try { L = [...findFormations(t, 6), ...F.filter(f => norm(f.nom).includes(t)), ...byJob(t)]; UI.q = q; UI.typef = ""; UI.domf = ""; L = L.concat(searchF()); } catch (e) { } UI.q = s.q; UI.typef = s.t; UI.domf = s.d;
    const vu = {}, R = D.results && D.results.recos ? Object.fromEntries(D.results.recos.map(r => [r.id, r.score])) : {}; L = L.filter(f => f && !vu[f.id] && (vu[f.id] = 1) && getF(f.id));
    const deb = f => { const n = norm(f.nom), a = norm(f.abbr || ""); return a && a === t ? 0 : n.startsWith(t) ? 1 : n.includes(t) ? 2 : 3; }; return [L.map((f, i) => [f, i]).sort((x, y) => deb(x[0]) - deb(y[0]) || x[1] - y[1]).map(x => x[0]), R];
  }
  const vig = f => { const p = photo(f), u = p.s ? p.u : P[p.k]; return `<img src="${u}" alt="">`; };
  function liste() {
    const q = box.querySelector("input").value.trim(), r = box.querySelector(".r"); sel = -1;
    if (q.length < 2) {
      const L = DOMS.filter(d => (A().ic || {})[d.id]).slice(0, 12); r.innerHTML = frTypo(`<h3>Choisis un domaine</h3><div class="d">${L.map(d => `<button type="button" data-q="dom" data-v="${d.id}"><img src="${A().ic[d.id]}" alt="">${esc(d.l)}</button>`).join("")}</div>`); return;
    }
    const [L, R] = cherche(q), t = norm(q), top = L.slice(0, 6); let et = 0; try { et = searchOf(q, "", null).length; } catch (e) { }
    r.innerHTML = frTypo((top.length ? `<h3>Formations</h3>${top.map((f, i) => { const m = (f.deb || []).find(x => norm(x).includes(t)); return `<button type="button" class="i" role="option" id="stq${i}" data-q="f" data-v="${esc(f.id)}">${vig(f)}<span><b>${barre(f.nom, t)}</b><small>${esc(f.type + ", " + f.duree)}${m ? ", pour devenir " + barre(m.toLowerCase(), t) : ""}</small></span>${R[f.id] != null ? `<em>${R[f.id]} %</em>` : ""}</button>`; }).join("")}` : `<p class="n">${et ? "Pas de formation à ce nom, mais des écoles ou une ville, oui." : "Rien à ce nom. Essaie un métier, une matière ou une ville."}</p>`) + `<button type="button" class="t" data-q="tout">${et ? `Voir ${et >= 1e3 ? nf(et) : et} résultat${et > 1 ? "s" : ""} dans les écoles et les villes` : `Tout chercher pour « ${esc(q)} »`}</button>`);
    images();
  }
  const images = () => box && box.querySelectorAll('img[src*=";st="]').forEach(i => { const m = /;st=([\w-]+),/.exec(i.getAttribute("src")), v = m && P[m[1]]; if (v && !/;st=/.test(v)) i.src = v; });
  function ouvre(q) {
    if (box) return; av = document.activeElement; box = document.createElement("div"); box.id = "stQ"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Rechercher");
    box.innerHTML = `<div class="q"><form role="search">${I("search", 24, 2.4)}<input type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Une formation, un métier, une ville…" aria-label="Chercher une formation, un métier, une ville"><button type="button" class="x" data-q="x" aria-label="Fermer la recherche">${I("x", 20, 2.6)}</button></form><div class="r" role="listbox" aria-label="Résultats"></div></div>`;
    document.getElementById("app").appendChild(box); const i = box.querySelector("input"); i.value = q || ""; i.focus(); liste();
    i.addEventListener("input", liste); box.querySelector("form").addEventListener("submit", e => { e.preventDefault(); const o = box.querySelector(".on"); o ? o.click() : i.value.trim().length > 1 && tout(i.value.trim()); });
    box.addEventListener("mousedown", e => { if (e.target === box) ferme(); });
    box.addEventListener("click", e => { const b = e.target.closest("[data-q]"); if (!b) return; e.stopPropagation(); const k = b.dataset.q, v = b.dataset.v; if (k === "x") return ferme(); if (k === "tout") return tout(i.value.trim()); ferme(1); if (k === "f") return push({ name: "formation", id: v }); if (k === "dom") { UI.q = ""; UI.typef = ""; UI.domf = v; UI.seg = "all"; UI.stack = []; go("forms"); } });
    box.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.stopPropagation(); return ferme(); }
      if (e.key === "Tab") { const L = [...box.querySelectorAll("input,button")], a = L[0], z = L[L.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } return; }
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return; const L = [...box.querySelectorAll(".i,.t")]; if (!L.length) return; e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + L.length) % L.length; L.forEach((x, n) => { x.classList.toggle("on", n === sel); if (x.classList.contains("i")) x.setAttribute("aria-selected", n === sel); }); L[sel].scrollIntoView({ block: "nearest" }); i.setAttribute("aria-activedescendant", L[sel].id || "");
    });
  }
  function ferme(sans) { if (!box) return; box.remove(); box = null; if (!sans && av && av.isConnected) av.focus(); }
  function tout(q) { ferme(1); UI.q = q; UI.typef = ""; UI.domf = ""; UI.seg = "all"; UI.stack = []; UI.fLim = 60; UI.ofLim = 20; go("forms"); }
  window.STcherche = ouvre;
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".st-ch,.st-lo"); if (!b) return; e.preventDefault(); e.stopPropagation(); ouvre(); }, true);
  document.addEventListener("keydown", e => { if (box || !me()) return; const t = e.target, s = t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t && t.isContentEditable; if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !s)) { if (document.body.matches(".sdash-on,.ec-on,.landing")) return; e.preventDefault(); ouvre(); } });

  /* les essais : la vraie photo de la formation à la place du dessin */
  const lue = {}; window.STessai = id => { const f = getF(id), k = f && ST.pistes(f)[0], u = P[k]; if (!u || lue[id]) return lue[id] || ""; return ""; };
  window.STessaiPhoto = (id, fr) => { const f = getF(id), k = f && ST.pistes(f)[0], u = P[k]; if (!u || /;st=/.test(u)) return; fetch(u).then(r => r.blob()).then(b => { const l = new FileReader(); l.onload = () => { try { fr.contentWindow.postMessage({ sl: "photo", u: l.result }, "*"); } catch (e) { } }; l.readAsDataURL(b); }).catch(() => { }); };
})();
