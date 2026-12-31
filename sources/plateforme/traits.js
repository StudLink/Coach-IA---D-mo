/* ce que le coach lit dans une phrase : la phrase elle-même, puis la phrase sans les noms propres, avec des repères */
window.SLT = function (raw) {
  const nz = s => String(s || "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9+?]+/g, " ").replace(/\s+/g, " ").trim();
  let E = null; try { E = v46Parse(raw); } catch (e) { E = null; }
  let t = nz(raw).replace(/\b\d+([.,]\d+)?\b/g, m => +m >= 2020 && +m < 2035 ? "xan" : "xnum"), d = t; const fl = [];
  if (E) {
    const fo = (E.forms || []).filter(x => x.s >= .9 || x.ab);
    /* sans le nom de la formation : on retire les mots que l'analyse a reconnus */
    const keep = new Set(nz(E.tN).split(" ")), all = nz(E.t).split(" "); const out = new Set(fo.length ? all.filter(w => !keep.has(w) && w.length > 2) : []);
    const ty = /^(bts|btsa|but|dut|licence|licences|prepa|cpge|bachelor|master|cap|dnmade|deust|iut)$/;
    d = t.split(" ").map(w => ty.test(w) ? "xtype" : out.has(w) ? "xform" : w).join(" ").replace(/(xtype )?(xform ?)+/g, "xform ");
    if (E.place && E.place.label && E.place.kind !== "moi") { const l = nz(E.place.label); if (l.length > 2) d = d.split(l).join("xlieu"); fl.push("p_" + E.place.kind); }
    fl.push("nf" + Math.min(fo.length, 3)); if (E.type) fl.push("ty1"); if ((E.types || []).length > 1) fl.push("ty2");
    E.asp.forEach(a => fl.push("a_" + a)); if (E.mod && E.mod.alt) fl.push("m_alt"); if (E.subj) fl.push("subj"); if (E.bac) fl.push("bac");
  }
  const n = t.split(" ").length; fl.push(n <= 3 ? "l1" : n <= 8 ? "l2" : n <= 20 ? "l3" : n <= 45 ? "l4" : "l5"); if (/\?\s*$/.test(raw)) fl.push("q");
  return [t, d.replace(/\s+/g, " ").trim(), fl.join(" ")];
};
