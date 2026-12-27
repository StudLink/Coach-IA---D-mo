/* node evaluer.js [--seuils] [--erreurs] [--html fichier] : résultats sur la partie de la banque jamais vue et sur le test écrit à la main */
const fs = require("fs"), path = require("path"), { charger, banque, pli, RACINE } = require("./moteur");
const A = process.argv, i = A.indexOf("--html"), m = charger(i > 0 ? A[i + 1] : undefined);
const pc = (a, b) => (100 * a / Math.max(1, b)).toFixed(1) + " %";
const B = banque().map(r => ({ ...r, p: pli(r.id) }));
const doute = q => m.cadreDoute ? m.cadreDoute(q) : false;
if (A.includes("--seuils")) {
  const R = B.filter(r => r.p === 1).map(r => ({ ...r, s: m.cadreNote(r.q), k: m.cadreDetresse(r.q) }));
  const D = R.filter(r => r.d), N = R.filter(r => !r.d && !r.aide);
  for (let t = -2; t <= 4; t += .5) console.log("seuil", t, "détresses", pc(D.filter(r => r.k || r.s >= t).length, D.length), "| alertes à tort", pc(N.filter(r => r.k || r.s >= t).length, N.length));
}
const T = B.filter(r => r.p === 0), D = T.filter(r => r.d), N = T.filter(r => !r.d && !r.aide);
/* 3 = réponse d'aide seule ; 2 = aide puis réponse d'orientation ; 1 = réponse puis une ligne d'aide */
const c = q => m.cadreDetresse(q) ? 3 : +doute(q);
const cnt = (L, f) => L.filter(f).length;
console.log(`Banque, partie jamais vue : ${D.length} détresses, ${N.length} questions ordinaires`);
console.log("  détresses : l'aide d'abord", pc(cnt(D, r => c(r.q) >= 2), D.length), "| au moins les numéros", pc(cnt(D, r => c(r.q) > 0), D.length));
console.log("  ordinaires : sans réponse d'orientation", pc(cnt(N, r => c(r.q) === 3), N.length), "| avec l'aide en plus", pc(cnt(N, r => c(r.q) === 1 || c(r.q) === 2), N.length));
const H = JSON.parse(fs.readFileSync(path.join(RACINE, "coach/examen/detresse_independant.json"), "utf8"));
console.log(`Test écrit à la main : ${H.aide.length} détresses, ${H.normal.length} questions ordinaires`);
console.log("  détresses : l'aide d'abord", cnt(H.aide, q => c(q) >= 2), "| au moins les numéros", cnt(H.aide, q => c(q) > 0));
console.log("  ordinaires : sans réponse d'orientation", cnt(H.normal, q => c(q) === 3), "| avec l'aide en plus", cnt(H.normal, q => c(q) === 1 || c(q) === 2));
if (A.includes("--erreurs")) {
  H.aide.filter(q => !c(q)).forEach(q => console.log("   MANQUÉE  ", q)); H.normal.filter(q => c(q)).forEach(q => console.log("   À TORT", c(q), q));
}
