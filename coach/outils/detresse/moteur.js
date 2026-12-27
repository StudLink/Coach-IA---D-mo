/* Charge le garde-fou « sl-cadre » tel qu'il est dans index.html, sans navigateur. */
const fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, "../../..");
exports.RACINE = RACINE;
exports.charger = function (html = path.join(RACINE, "index.html")) {
  const s = fs.readFileSync(html, "utf8");
  const code = s.match(/<script id="sl-cadre">([\s\S]*?)<\/script>/)[1].split("/* le moteur local")[0];
  const mod = s.match(/<script type="application\/json" id="sl-cadre-mod">([\s\S]*?)<\/script>/);
  const parent = s.match(/V46_PARENT = (\/.*?\/);/)[1];
  const doc = { getElementById: () => ({ textContent: mod ? mod[1] : '{"b":-9,"w":{}}' }) };
  return new Function("document", `const V46_PARENT = ${parent}; const V46_MARK = "\\u2063v46"; ${code};
    return { cadreDetresse, cadreDoute, cadreHors, cadreQui, cadreReponse, cadreNote, cadreSms, cadreLu, cadreTraits, cadreMorceaux, CADRE_SUR, CADRE_DOUTE };`)(doc);
};
/* toutes les questions de la banque, avec leur étiquette */
exports.banque = function () {
  const L = [];
  (function lire(d) {
    for (const f of fs.readdirSync(d).sort()) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) lire(p);
      else if (f.endsWith(".jsonl")) for (const l of fs.readFileSync(p, "utf8").split("\n")) if (l.trim()) {
        const e = JSON.parse(l), i = e.lecture || {};
        for (const q of e.formulations) L.push({ id: e.id, q, ip: i.intention_principale, d: i.intention_principale === "detresse" ? 1 : 0, aide: /3114|3018|\b119\b|0 800 235 236/.test(e.reponse) ? 1 : 0 });
      }
    }
  })(path.join(RACINE, "coach/banque"));
  return L;
};
/* partage stable par entrée : 0 = test (jamais vu à l'entraînement), 1 = réglage des seuils, 2 à 4 = entraînement */
exports.pli = id => { let h = 7; for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 5; };
