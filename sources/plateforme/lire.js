/* Le coach comprend une question écrite avec les mots de l'élève.
   Il cherche deux choses : ce que l'élève demande (25 intentions) et le sujet précis (115 sujets). Le modèle est dans la page : aucune phrase ne part ailleurs. */
window.SLL = (() => {
  let M = null;
  const oct = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
  const i8 = s => new Int8Array(oct(s)), u2 = s => new Uint16Array(oct(s)), dico = a => { const m = new Map(); a.forEach((x, i) => m.set(x, i)); return m; };
  function charge(o) {
    if (M && !o) return M;
    o = o || JSON.parse(document.getElementById("sl-d-LIRE").textContent);
    const W = o.w.split("\n"), C = o.c.split("\n"), F = o.f.split("\n");
    M = { W: dico(W), C: dico(C), F: dico(F), oc: W.length, of: W.length + C.length, ov: W.length + C.length + F.length, d: o.d, al: o.al, iw: u2(o.iw), ic: u2(o.ic), V: dico(o.vw.split(" ")), vi: u2(o.vi), ve: i8(o.ve), vs: o.vs, ci: o.ci, bi: o.bi, mi: i8(o.mi), si: o.si, ct: o.ct, bt: o.bt, tt: o.tt.map(x => o.ci.indexOf(x)), ts: o.ts, tV: i8(o.tV), tvs: o.tvs };
    /* poids des sujets rangés par trait : on ne lit que les traits présents dans la phrase */
    const ti = u2(o.ti), tv = i8(o.tv), P = new Map(); let k = 0;
    o.tn.forEach((n, t) => { for (let j = 0; j < n; j++, k++) { let a = P.get(ti[k]); if (!a) P.set(ti[k], a = []); a.push(t, tv[k] * o.ts[t]); } });
    M.P = P; return M;
  }
  const bloc = (N, V, idf, off, out) => { let s = 0; const L = []; N.forEach((n, g) => { const i = V.get(g); if (i === undefined) return; const x = (1 + Math.log(n)) * idf[i] / 4000; s += x * x; L.push(i + off, x); }); s = Math.sqrt(s) || 1; for (let i = 0; i < L.length; i += 2) out.push(L[i], L[i + 1] / s); };
  const plus = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  function traits(x) {
    const T = x[1].split(" ").filter(Boolean), w = new Map(), c = new Map(), out = [];
    for (let n = 1; n <= 3; n++) for (let i = 0; i + n <= T.length; i++) plus(w, T.slice(i, i + n).join(" "));
    for (const t of T) { const p = " " + t + " "; for (let n = 3; n <= 5; n++) { plus(c, p.slice(0, n)); if (p.length <= n) break; for (let i = 1; i + n <= p.length; i++) plus(c, p.slice(i, i + n)); } }
    bloc(w, M.W, M.iw, 0, out); bloc(c, M.C, M.ic, M.oc, out);
    const f = new Map(); x[2].toLowerCase().split(" ").filter(Boolean).forEach(z => plus(f, z)); f.forEach((n, g) => { const i = M.F.get(g); if (i !== undefined) out.push(i + M.of, .35 * n); });
    const v = new Float64Array(M.d); let s = 0; for (const t of T) { const i = M.V.get(t); if (i === undefined) continue; const q = M.vi[i] / 4000 * M.vs; for (let j = 0; j < M.d; j++) v[j] += M.ve[i * M.d + j] * q; }
    for (const a of v) s += a * a; s = Math.sqrt(s); if (s > 0) for (let j = 0; j < M.d; j++) v[j] = v[j] / s * M.al;
    return [out, v];
  }
  function lire(x) {
    charge(); const [L, v] = traits(x), n = M.ci.length, nf = M.ov + M.d, nt = M.ct.length, D = new Float64Array(n), Z = new Float64Array(nt);
    for (let c = 0; c < n; c++) { let z = 0; const o = c * nf; for (let i = 0; i < L.length; i += 2) z += M.mi[o + L[i]] * L[i + 1]; for (let j = 0; j < M.d; j++) z += M.mi[o + M.ov + j] * v[j]; D[c] = z * M.si[c] + M.bi[c]; }
    const mx = Math.max(...D); let S = 0; const p = Array.from(D, d => { const e = Math.exp((d - mx) * 4); S += e; return e; }).map(e => e / S);
    for (let i = 0; i < L.length; i += 2) { const a = M.P.get(L[i]); if (a) for (let k = 0; k < a.length; k += 2) Z[a[k]] += a[k + 1] * L[i + 1]; }
    for (let t = 0; t < nt; t++) { let z = 0; for (let j = 0; j < M.d; j++) z += M.tV[t * M.d + j] * v[j]; Z[t] += z * M.tvs[t] + M.bt[t] + .25 * Math.log(p[M.tt[t]] + .01); }
    const tri = (a, k) => Array.from(a, (x, i) => [k[i], x]).sort((x, y) => y[1] - x[1]);
    return { i: tri(p, M.ci).slice(0, 4), t: tri(Z, M.ct).slice(0, 6) };
  }
  return { charge, lire, q: raw => lire(SLT(raw)) };
})();
