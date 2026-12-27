/* node traits.js <sortie.jsonl> : les traits de chaque question, calculés par le code même de la page */
const fs = require("fs"), { charger, banque, pli } = require("./moteur");
const m = charger(), out = fs.createWriteStream(process.argv[2]);
for (const r of banque()) out.write(JSON.stringify({ p: pli(r.id), d: r.d, a: r.aide, t: [...m.cadreTraits(m.cadreLu(r.q))] }) + "\n");
out.end();
