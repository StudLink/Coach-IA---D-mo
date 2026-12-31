/* La scène du haut de l'accueil : le logo StudLink en volume.
   Deux personnes arrivent, le trait orange les relie, puis l'ensemble suit le doigt ou la souris. */
import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, Vector2, ExtrudeGeometry, SphereGeometry, CapsuleGeometry, MeshPhysicalMaterial, MeshBasicMaterial, BoxGeometry, PlaneGeometry, DirectionalLight, AmbientLight, PMREMGenerator, Color, NeutralToneMapping, SRGBColorSpace, Float32BufferAttribute, PCFShadowMap } from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import CORPS from "./corps.json";
const K = .0105, bord = t => 1 + 2.4 * Math.pow(t - 1, 3) + 1.4 * Math.pow(t - 1, 2), sort = t => 1 - Math.pow(1 - t, 3), b01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
function lumiere(r) {
  const s = new Scene(); s.background = new Color(.42, .55, 1.0);
  const pan = (w, h, x, y, z, c, i) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  pan(9, 5, -5, 7, 5, "#ffffff", 5.5); pan(4, 7, 8, 1.5, 3, "#ffc08a", 4.2); pan(14, 3, 0, -7, 2, "#ff9f73", 1.5); pan(5, 5, -8, 0, -3, "#7fa8ff", 2.2); pan(3, 9, 3, 6, -7, "#ffffff", 3);
  const g = new PMREMGenerator(r), e = g.fromScene(s, .035).texture; g.dispose(); return e;
}
export function monter(cv, o) {
  let r; try { r = new WebGLRenderer({ canvas: cv, alpha: true, antialias: true, powerPreference: "low-power" }); } catch (e) { return null; }
  r.toneMapping = NeutralToneMapping; r.toneMappingExposure = 1.02; r.outputColorSpace = SRGBColorSpace; r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap;
  const S = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 60); S.environment = lumiere(r); S.environmentIntensity = .8;
  const L = new DirectionalLight("#fff4e8", 2.1); L.position.set(-3, 5, 6); L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.radius = 5; L.shadow.bias = -.0006; Object.assign(L.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: 1, far: 16 }); S.add(L);
  S.add(new AmbientLight("#9db8ff", .35));
  const M = (c, x) => new MeshPhysicalMaterial(Object.assign({ color: c, roughness: .34, clearcoat: .7, clearcoatRoughness: .14 }, x || {}));
  const G = new Group(); S.add(G); const ps = [];
  CORPS.forEach((P, i) => {
    const m = M(i ? "#3F63E6" : "#141C44"), g = new Group(), sh = new Shape(P.map(p => new Vector2(p[0], p[1])));
    const geo = toCreasedNormals(new ExtrudeGeometry(sh, { depth: .48, bevelThickness: .07, bevelSize: .07, bevelSegments: 7, curveSegments: 1 }), .62); geo.translate(0, 0, -.24);
    const b = new Mesh(geo, m), t = new Mesh(new SphereGeometry(25.5 * K, 56, 40), m); t.position.set(((i ? 252 : 119) - 185.5) * K, (123 - 34.5) * K, 0);
    [b, t].forEach(x => { x.castShadow = x.receiveShadow = true; }); g.add(b, t); g.userData.t = t; G.add(g); ps.push(g);
  });
  const cg = new CapsuleGeometry(15.5 * K, 62 * K, 20, 40); cg.rotateZ(Math.PI / 2);
  const co = [], c1 = new Color("#FC5F50"), c2 = new Color("#FFB53D"), pp = cg.attributes.position, c = new Color(); for (let i = 0; i < pp.count; i++) { c.lerpColors(c1, c2, b01(pp.getX(i) / (93 * K) + .5)); co.push(c.r, c.g, c.b); } cg.setAttribute("color", new Float32BufferAttribute(co, 3));
  const pil = new Mesh(cg, M("#ffffff", { vertexColors: true, roughness: .28 })); pil.castShadow = pil.receiveShadow = true; G.add(pil); const py = -.5 * K;
  let W = 0, H = 0; const taille = () => { const b = cv.parentNode.getBoundingClientRect(); if (!b.width || (b.width === W && b.height === H)) return; W = b.width; H = b.height; r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(W, H, false); cam.aspect = W / H; cam.position.set(0, .12, Math.max(6.9, 6.9 * 1.12 / cam.aspect)); cam.lookAt(0, .12, 0); cam.updateProjectionMatrix(); };
  const st = { px: 0, py: 0, x: 0, y: 0, tour: 0, vt: 0, defil: 0, t0: performance.now(), intro: o.intro, on: false, raf: 0, rel: 0 };
  const poser = (t) => {
    const a = st.intro ? sort(b01((t - .1) / 1.15)) : 1, k = st.intro ? b01((t - .95) / .75) : 1, kk = k < 1 ? bord(k) : 1;
    ps[0].position.set(-2.6 * (1 - a), .5 * (1 - a), 0); ps[1].position.set(2.6 * (1 - a), -.4 * (1 - a), 0); ps[0].rotation.set(0, 1.5 * (1 - a), .5 * (1 - a)); ps[1].rotation.set(0, -1.5 * (1 - a), -.5 * (1 - a));
    pil.position.set(3.4 * (1 - kk) * (k <= 0 ? 1 : 1), py + .9 * (1 - kk), 1.9 * (1 - b01(kk))); pil.rotation.set(0, .9 * (1 - b01(kk)), .7 * (1 - b01(kk))); pil.visible = k > 0 || !st.intro;
    const ch = st.intro ? Math.exp(-Math.pow((t - 1.62) / .16, 2)) : 0; G.scale.setScalar(1 + .035 * ch);
    ps.forEach((g, i) => { g.userData.t.position.y = (123 - 34.5) * K + .045 * Math.sin(t * 1.7 + i * 1.9) + .10 * ch; });
    st.x += (st.px - st.x) * .07; st.y += (st.py - st.y) * .07; if (!st.tire) { st.vt *= .95; st.tour += st.vt; st.tour += (Math.round(st.tour / (2 * Math.PI)) * 2 * Math.PI - st.tour) * .012; }
    G.rotation.set(-.1 + .05 * Math.sin(t * .7) + st.y * .22 + st.defil * .5, -.42 + .16 * Math.sin(t * .55) + st.x * .5 + st.tour + st.defil * 1.5, .03 * Math.sin(t * .8)); G.position.y = .05 * Math.sin(t * .9);
  };
  const image = n => { st.raf = 0; if (!cv.isConnected) return; taille(); poser((n - st.t0) / 1000); r.render(S, cam); if (!st.rel) { st.rel = 1; o.pret && o.pret(); } if (st.on) st.raf = requestAnimationFrame(image); };
  /* le doigt : on fait tourner */
  let x0 = 0; cv.addEventListener("pointerdown", e => { st.tire = 1; x0 = e.clientX; cv.setPointerCapture(e.pointerId); }); cv.addEventListener("pointermove", e => { if (!st.tire) return; const d = (e.clientX - x0) / 130; x0 = e.clientX; st.tour += d; st.vt = d * .6; }); ["pointerup", "pointercancel"].forEach(n => cv.addEventListener(n, () => { st.tire = 0; }));
  return {
    marche(v) { if (v === st.on) return; st.on = v; if (v && !st.raf) st.raf = requestAnimationFrame(image); }, souris(x, y) { st.px = x; st.py = y; }, defil(p) { st.defil = p; },
    fige(t) { st.intro = false; taille(); poser(t || 0); r.render(S, cam); }, fin() { st.on = false; cancelAnimationFrame(st.raf); r.dispose(); const x = r.getContext().getExtension("WEBGL_lose_context"); x && x.loseContext(); }
  };
}
