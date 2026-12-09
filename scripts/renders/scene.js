import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

RectAreaLightUniformsLib.init();
const params = new URLSearchParams(location.search);
const SHOT = params.get('shot') || 'hero';
const SS = Number(params.get('ss') || 1.5);

// ---------- deterministic random ----------
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// ---------- procedural textures ----------
function canvasTex(w, h, draw, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function grain(g, w, h, base, dark, lines = 220, vertical = true) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < lines; i++) {
    const x0 = rnd() * (vertical ? w : h);
    g.strokeStyle = rnd() > 0.5 ? dark : base; g.globalAlpha = 0.08 + rnd() * 0.25; g.lineWidth = 0.5 + rnd() * 2.5;
    g.beginPath();
    const amp = 2 + rnd() * 8, f = 0.004 + rnd() * 0.01, ph = rnd() * 6;
    for (let t = 0; t <= (vertical ? h : w); t += 8) {
      const o = x0 + Math.sin(t * f + ph) * amp;
      vertical ? (t ? g.lineTo(o, t) : g.moveTo(o, t)) : (t ? g.lineTo(t, o) : g.moveTo(t, o));
    }
    g.stroke();
  }
  g.globalAlpha = 1;
}
function noise(g, w, h, base, amt = 18, n = 60000) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = (rnd() - 0.5) * amt; g.fillStyle = v > 0 ? `rgba(255,255,255,${v / 255})` : `rgba(0,0,0,${-v / 255})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
}
const walnutTex = (rep = [1, 1]) => canvasTex(512, 1024, (g, w, h) => grain(g, w, h, '#4d3122', '#21130a', 300), { repeat: rep });
const planksTex = (rep) => canvasTex(1024, 1024, (g, w, h) => {
  g.fillStyle = '#241a14'; g.fillRect(0, 0, w, h);
  const pw = w / 6;
  for (let i = 0; i < 6; i++) {
    let y = -rnd() * 400;
    while (y < h) {
      const len = 300 + rnd() * 500, l = 14 + rnd() * 10;
      g.fillStyle = `hsl(24, 32%, ${l}%)`; g.fillRect(i * pw + 1, y + 1, pw - 2, len - 2);
      for (let k = 0; k < 26; k++) { g.strokeStyle = rnd() > .5 ? '#140d09' : '#4a3426'; g.globalAlpha = .12 + rnd() * .2; g.lineWidth = .5 + rnd() * 1.5; const x = i * pw + 3 + rnd() * (pw - 6); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + rnd() * 6 - 3, y + len * .3, x + rnd() * 6 - 3, y + len * .6, x, y + len); g.stroke(); }
      g.globalAlpha = 1; y += len;
    }
  }
}, { repeat: rep });
const plasterTex = (base, rep = [2, 2]) => canvasTex(512, 512, (g, w, h) => noise(g, w, h, base, 10, 30000), { repeat: rep });
const fabricTex = (base, rep = [4, 4]) => canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(0,0,0,${.08 + rnd() * .08})`; g.fillRect(0, y, w, 1); }
  for (let x = 0; x < w; x += 2) { g.fillStyle = `rgba(255,255,255,${rnd() * .04})`; g.fillRect(x, 0, 1, h); }
}, { repeat: rep });
const brushedTex = () => canvasTex(512, 512, (g, w, h) => grain(g, w, h, '#c8cacd', '#9a9ca0', 400, false), { repeat: [1, 1] });

// ---------- materials ----------
const M = {
  walnut: () => new THREE.MeshPhysicalMaterial({ map: walnutTex(), roughness: .42, clearcoat: .7, clearcoatRoughness: .18 }),
  gloss: (c = 0x0c0c0d) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .25, clearcoat: 1, clearcoatRoughness: .05 }),
  satin: (c = 0x111113) => new THREE.MeshStandardMaterial({ color: c, roughness: .62, metalness: .05 }),
  alu: () => new THREE.MeshStandardMaterial({ color: 0xd0d2d5, map: brushedTex(), metalness: 1, roughness: .32 }),
  darkAlu: () => new THREE.MeshStandardMaterial({ color: 0x3a3b3e, metalness: 1, roughness: .38 }),
  cone: (c = 0x242427) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .25 }),
  rubber: () => new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: .92 }),
  glow: (c = 0xffb35c, i = 2) => new THREE.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: i }),
  leather: (c = 0x241914) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .5, sheen: .3, sheenColor: 0x553322, clearcoat: .15 }),
  fabric: (c = '#2a2b2e', rep) => new THREE.MeshPhysicalMaterial({ map: fabricTex(c, rep), roughness: .95, sheen: .5, sheenRoughness: .8, sheenColor: 0x444448 }),
};

// ---------- builders ----------
const box = (w, h, d, mat, r = 0) => new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 4, r) : new THREE.BoxGeometry(w, h, d), mat);
function shadow(o, cast = true, recv = true) { o.traverse(m => { if (m.isMesh) { m.castShadow = cast; m.receiveShadow = recv; } }); return o; }

function driver(r, coneMat) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(r * .86, .001), new THREE.Vector2(r * 1.08, .001), new THREE.Vector2(r * 1.08, .008), new THREE.Vector2(r * 1.0, .016), new THREE.Vector2(r * .92, .018)], 64), M.darkAlu());
  frame.rotation.x = Math.PI / 2; g.add(frame);
  const cone = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(r * .18, .002), new THREE.Vector2(r * .5, .008), new THREE.Vector2(r * .84, .017)], 64), coneMat);
  cone.rotation.x = Math.PI / 2; g.add(cone);
  const sur = new THREE.Mesh(new THREE.TorusGeometry(r * .88, r * .032, 16, 64), M.rubber()); sur.position.z = .016; sur.scale.z = .5; g.add(sur);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(r * .21, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), coneMat);
  cap.rotation.x = Math.PI / 2; cap.scale.y = .45; cap.position.z = .002; g.add(cap);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(r * .025, 8, 6), M.darkAlu()); const a = i / 6 * Math.PI * 2 + .3; s.position.set(Math.cos(a) * r * .99, Math.sin(a) * r * .99, .012); g.add(s); }
  return g;
}
function tweeter(r = .045) {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0.001, .004), new THREE.Vector2(r * .45, .004), new THREE.Vector2(r * .9, .012), new THREE.Vector2(r, .012), new THREE.Vector2(r, .0)], 64), M.alu());
  plate.rotation.x = Math.PI / 2; g.add(plate);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(r * .36, r * .05, 12, 48), M.rubber()); ring.position.z = .006; g.add(ring);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(r * .33, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe6e7ea, metalness: 1, roughness: .18 }));
  dome.rotation.x = Math.PI / 2; dome.position.z = .005; dome.scale.y = .8; g.add(dome);
  return g;
}
function floorstander({ h = 1.1, w = .25, d = .38, finish = 'walnut', cone } = {}) {
  const g = new THREE.Group();
  const cab = box(w, h, d, finish === 'walnut' ? M.walnut() : M.gloss(), .022); cab.position.y = .05 + h / 2; g.add(cab);
  const baffle = box(w - .012, h - .012, .006, M.satin(0x0d0d0e), .003); baffle.position.set(0, .05 + h / 2, d / 2 - .001); g.add(baffle);
  const plinth = box(w + .09, .03, d + .09, M.darkAlu(), .006); plinth.position.y = .03; g.add(plinth);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.012, .02, 16), M.darkAlu()); f.rotation.x = Math.PI; f.position.set(sx * (w / 2 + .03), .01, sz * (d / 2 + .03)); g.add(f); }
  const top = .05 + h, fz = d / 2 + .003, cm = cone || M.cone();
  const t = tweeter(.042); t.position.set(0, top - .11, fz); g.add(t);
  const m = driver(.064, cm); m.position.set(0, top - .27, fz); g.add(m);
  for (const y of [.47, .70]) { const wf = driver(.082, cm); wf.position.set(0, top - y, fz); g.add(wf); }
  const port = new THREE.Mesh(new THREE.TorusGeometry(.03, .007, 12, 32), M.rubber()); port.position.set(0, .2, fz + .002); g.add(port);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(.03, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })); hole.position.set(0, .2, fz + .001); g.add(hole);
  return shadow(g);
}
function bookshelf({ finish = 'walnut' } = {}) {
  const g = new THREE.Group(); const w = .2, h = .34, d = .28;
  const cab = box(w, h, d, finish === 'walnut' ? M.walnut() : M.gloss(), .016); cab.position.y = h / 2; g.add(cab);
  const baffle = box(w - .01, h - .01, .005, M.satin(0x0d0d0e), .003); baffle.position.set(0, h / 2, d / 2 - .001); g.add(baffle);
  const t = tweeter(.038); t.position.set(0, h - .075, d / 2 + .003); g.add(t);
  const wf = driver(.072, M.cone()); wf.position.set(0, .12, d / 2 + .003); g.add(wf);
  return shadow(g);
}
function stand(h = .6) {
  const g = new THREE.Group(), mt = M.satin(0x161618);
  const base = box(.3, .02, .34, mt, .004); base.position.y = .01; g.add(base);
  const col = box(.06, h - .04, .06, mt, .006); col.position.y = h / 2; g.add(col);
  const top = box(.2, .02, .24, mt, .004); top.position.y = h - .01; g.add(top);
  return shadow(g);
}
function subwoofer() {
  const g = new THREE.Group(); const s = .4;
  const cab = box(s, s, s, M.gloss(), .02); cab.position.y = .03 + s / 2; g.add(cab);
  const d = driver(.14, M.cone(0x232427)); d.position.set(0, .03 + s / 2, s / 2 + .002); g.add(d);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.025, .03, .03, 24), M.rubber()); f.position.set(sx * .15, .015, sz * .15); g.add(f); }
  return shadow(g);
}
function knob(r, depth, mat) { const k = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, depth, 48), mat); k.rotation.x = Math.PI / 2; k.position.z = depth / 2; return k; }
function amplifier({ meters = true } = {}) {
  const g = new THREE.Group(); const w = .44, h = .13, d = .4;
  const body = box(w, h - .006, d, M.satin(0x141416), .004); body.position.y = .01 + h / 2; g.add(body);
  const face = box(w + .004, h, .012, M.alu(), .003); face.position.set(0, .01 + h / 2, d / 2 + .006); g.add(face);
  const fz = d / 2 + .012, cy = .01 + h / 2;
  if (meters) for (const x of [-.12, .12]) {
    const win = box(.12, .055, .004, new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: .1 }), .002); win.position.set(x, cy + .012, fz + .001); g.add(win);
    const lit = new THREE.Mesh(new THREE.PlaneGeometry(.108, .044), M.glow(0xffa94d, 1.4)); lit.position.set(x, cy + .012, fz + .0035); g.add(lit);
    const needle = box(.0015, .036, .0005, new THREE.MeshBasicMaterial({ color: 0x111111 })); needle.position.set(x + .01, cy + .006, fz + .004); needle.rotation.z = -.35; g.add(needle);
  }
  const vol = knob(.03, .022, M.alu()); vol.position.set(0, cy + .004, fz); g.add(vol);
  for (const x of [-.18, -.06, .06, .18]) { const k = knob(.009, .012, M.alu()); k.position.set(x, cy - .042, fz); g.add(k); }
  const led = new THREE.Mesh(new THREE.CircleGeometry(.0025, 16), M.glow(0xffffff, 3)); led.position.set(-.2, cy + .045, fz + .001); g.add(led);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, .01, 24), M.darkAlu()); f.position.set(sx * .18, .005, sz * .15); g.add(f); }
  return shadow(g);
}
function receiver() {
  const g = new THREE.Group(); const w = .44, h = .17, d = .38, cy = .01 + h / 2, fz = d / 2 + .012;
  const body = box(w, h - .006, d, M.satin(0x121214), .004); body.position.y = cy; g.add(body);
  const face = box(w + .004, h, .012, M.gloss(0x0d0d0e), .003); face.position.set(0, cy, d / 2 + .006); g.add(face);
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(.17, .028), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xdfe6ee, emissiveIntensity: .9, emissiveMap: canvasTex(340, 56, (gg, w2, h2) => { gg.fillStyle = '#000'; gg.fillRect(0, 0, w2, h2); gg.fillStyle = '#fff'; for (let i = 0; i < 14; i++) gg.fillRect(12 + i * 16 + (i > 8 ? 30 : 0), 16, 10, 22); gg.fillRect(300, 14, 26, 6); }) }));
  disp.position.set(0, cy + .03, fz + .001); g.add(disp);
  const v = knob(.034, .024, M.darkAlu()); v.position.set(.15, cy + .005, fz); g.add(v);
  const i2 = knob(.024, .02, M.darkAlu()); i2.position.set(-.15, cy + .005, fz); g.add(i2);
  for (let i = 0; i < 8; i++) { const b = box(.014, .006, .006, M.darkAlu(), .001); b.position.set(-.07 + i * .02, cy - .05, fz + .003); g.add(b); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.02, .022, .01, 24), M.darkAlu()); f.position.set(sx * .18, .005, sz * .14); g.add(f); }
  return shadow(g);
}
function centreSpeaker() {
  const g = new THREE.Group(); const w = .56, h = .2, d = .3;
  const cab = box(w, h, d, M.walnut(), .016); cab.position.y = h / 2; g.add(cab);
  const baffle = box(w - .01, h - .01, .005, M.satin(0x0d0d0e), .003); baffle.position.set(0, h / 2, d / 2 - .001); g.add(baffle);
  const t = tweeter(.036); t.position.set(0, h / 2, d / 2 + .003); g.add(t);
  for (const x of [-.17, .17]) { const dd = driver(.068, M.cone()); dd.position.set(x, h / 2, d / 2 + .003); g.add(dd); }
  return shadow(g);
}
function turntable() {
  const g = new THREE.Group();
  const plinth = box(.46, .07, .36, M.walnut(), .008); plinth.position.y = .035; g.add(plinth);
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .03, 64), M.alu()); platter.position.set(-.04, .085, 0); g.add(platter);
  const rec = new THREE.Mesh(new THREE.CylinderGeometry(.148, .148, .003, 64), new THREE.MeshPhysicalMaterial({ color: 0x050505, roughness: .3, clearcoat: .8 })); rec.position.set(-.04, .102, 0); g.add(rec);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .0035, 48), new THREE.MeshStandardMaterial({ color: 0x8c7a62, roughness: .7 })); label.position.set(-.04, .1025, 0); g.add(label);
  const pivot = new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, .05, 24), M.darkAlu()); pivot.position.set(.17, .095, -.1); g.add(pivot);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .24, 12), M.alu()); arm.rotation.z = Math.PI / 2; arm.rotation.y = -.75; arm.position.set(.09, .118, -.02); g.add(arm);
  return shadow(g);
}
function sideboard(w = 1.6) {
  const g = new THREE.Group(); const h = .42, d = .46;
  const top = box(w, .03, d, M.walnut(), .006); top.position.y = h - .015; g.add(top);
  const bodyM = M.walnut(); const body = box(w - .02, h - .1, d - .03, bodyM, .006); body.position.y = .08 + (h - .1) / 2 - .01; g.add(body);
  for (let i = 1; i < 4; i++) { const sl = box(.003, h - .14, .002, M.satin(0x0a0a0a)); sl.position.set(-w / 2 + i * w / 4, .25, d / 2 - .014); g.add(sl); }
  for (const x of [-w / 2 + .08, w / 2 - .08]) for (const z of [-.15, .15]) { const l = box(.03, .07, .03, M.darkAlu()); l.position.set(x, .035, z); g.add(l); }
  return shadow(g);
}
function loungeChair(mat) {
  const g = new THREE.Group(), lm = mat || M.fabric('#45454a', [3, 3]);
  const seat = box(.78, .14, .7, lm, .06); seat.position.set(0, .36, 0); g.add(seat);
  const back = box(.78, .62, .16, lm, .07); back.position.set(0, .7, -.32); back.rotation.x = -.22; g.add(back);
  for (const x of [-.42, .42]) { const arm = box(.08, .24, .66, lm, .035); arm.position.set(x, .5, -.02); g.add(arm); }
  const shell = box(.94, .08, .78, M.walnut(), .02); shell.position.set(0, .26, -.02); g.add(shell);
  for (const x of [-.36, .36]) for (const z of [-.3, .26]) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.015, .012, .24, 12), M.darkAlu()); l.position.set(x, .12, z); g.add(l); }
  return shadow(g);
}
function recliner(mat) {
  const g = new THREE.Group(), lm = mat || M.leather(0x1c1c1f);
  const base = box(.7, .3, .8, lm, .05); base.position.set(0, .15, 0); g.add(base);
  const seat = box(.56, .14, .62, lm, .06); seat.position.set(0, .35, .06); g.add(seat);
  const back = box(.6, .78, .22, lm, .09); back.position.set(0, .7, -.32); back.rotation.x = -.18; g.add(back);
  const head = box(.5, .2, .18, lm, .08); head.position.set(0, 1.05, -.36); head.rotation.x = -.18; g.add(head);
  for (const x of [-.36, .36]) { const arm = box(.14, .3, .82, lm, .06); arm.position.set(x, .45, -.02); g.add(arm); }
  return shadow(g);
}

function rug(w, d, c = '#3a3a3e') { const r = box(w, .012, d, M.fabric(c, [6, 6])); r.position.y = .006; r.receiveShadow = true; return r; }

function room({ w = 6.4, d = 7, h = 3, wall = '#2b2b2e', slats = true, slatW = 3.6, backZ = -3.2 } = {}) {
  const g = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshPhysicalMaterial({ map: planksTex([w / 2.2, d / 2.2]), roughness: .38, clearcoat: .3, clearcoatRoughness: .3 }));
  floor.rotation.x = -Math.PI / 2; floor.position.z = backZ + d / 2; floor.receiveShadow = true; g.add(floor);
  const wm = new THREE.MeshStandardMaterial({ map: plasterTex(wall, [3, 2]), roughness: .92 });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wm); back.position.set(0, h / 2, backZ); back.receiveShadow = true; g.add(back);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wm); sw.rotation.y = -s * Math.PI / 2; sw.position.set(s * w / 2, h / 2, backZ + d / 2); sw.receiveShadow = true; g.add(sw); }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ color: 0x141416, roughness: .95 })); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, h, backZ + d / 2); g.add(ceil);
  if (slats) {
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(slatW, h), new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 })); bg.position.set(0, h / 2, backZ + .005); g.add(bg);
    const sm = M.walnut(); const n = Math.floor(slatW / .06);
    for (let i = 0; i <= n; i++) { const s = box(.028, h, .04, sm); s.position.set(-slatW / 2 + i * slatW / n, h / 2, backZ + .025); s.castShadow = true; s.receiveShadow = true; g.add(s); }
  }
  const skirting = box(w, .07, .015, M.satin(0x0e0e10)); skirting.position.set(0, .035, backZ + .05); g.add(skirting);
  return g;
}
function spot(color, intensity, pos, target, angle = .5, pen = .6, castShadow = true) {
  const s = new THREE.SpotLight(color, intensity, 0, angle, pen, 2); s.position.set(...pos); s.target.position.set(...target);
  s.castShadow = castShadow; s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -.0004; s.shadow.radius = 6; s.shadow.blurSamples = 16;
  return [s, s.target];
}
function downlight(x, y, z) { const d = new THREE.Mesh(new THREE.CircleGeometry(.04, 24), M.glow(0xfff1dd, 6)); d.rotation.x = Math.PI / 2; d.position.set(x, y - .002, z); return d; }
function rectLight(color, intensity, w, h, pos, look) { const l = new THREE.RectAreaLight(color, intensity, w, h); l.position.set(...pos); l.lookAt(...look); return l; }

const WARM = 0xffd6a8, NEUTRAL = 0xfff0e0;

function studio(scene, { tone = 0x161618 } = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: tone, roughness: .7 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), mat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  scene.fog = new THREE.Fog(0x0e0e10, 3.2, 6.5);
  scene.add(rectLight(0xfff4ea, 9, 1.6, 1.0, [-1.6, 2.6, 2.4], [0, .4, 0]));
  scene.add(...spot(0xfff2e6, 26, [-1.8, 3.2, 2.2], [0, .3, 0], .45, .9));
  scene.add(...spot(0xdfe6ff, 22, [2.2, 2.4, -2.2], [0, .6, 0], .35, .8, false));
  scene.add(...spot(0xfff0e0, 14, [-2.4, 2.0, -2.0], [0, .6, 0], .35, .8, false));
  scene.add(...spot(0xfff0e0, 6, [0, 3.5, -1.5], [0, 0, -2.6], .7, 1, false));
}

// ---------- shots ----------
function hero(scene, cam0) {
  scene.add(room({ wall: '#262629' }));
  const L = floorstander(); L.position.set(-.95, 0, -2.25); L.rotation.y = .16; scene.add(L);
  const R = floorstander(); R.position.set(1.05, 0, -2.25); R.rotation.y = -.16; scene.add(R);
  const sb = sideboard(1.25); sb.position.set(.05, 0, -2.85); scene.add(sb);
  const amp = amplifier(); amp.position.set(.32, .42, -2.82); scene.add(amp);
  const tt = turntable(); tt.position.set(-.26, .42, -2.84); scene.add(tt);
  scene.add(rug(3.4, 2.6)); scene.children.at(-1).position.set(.05, .006, -1.4);
  scene.add(...spot(WARM, 60, [-.95, 2.95, -1.0], [-.95, .6, -2.25], .3, 1));
  scene.add(...spot(WARM, 60, [1.05, 2.95, -1.0], [1.05, .6, -2.25], .3, 1));
  scene.add(...spot(WARM, 40, [0, 2.97, -2.6], [0, 0, -3.2], .5, .5));
  scene.add(...spot(WARM, 22, [-2.4, 2.97, -2.5], [-2.4, 0, -3.2], .6, .7));
  scene.add(...spot(WARM, 22, [2.4, 2.97, -2.5], [2.4, 0, -3.2], .6, .7));
  scene.add(rectLight(WARM, 2.2, 6, .08, [0, 2.96, -3.1], [0, 0, -3.1]));
  for (const x of [-2.4, -.95, 0, 1.05, 2.4]) scene.add(downlight(x, 3, x === 0 ? -2.6 : (Math.abs(x) > 2 ? -2.5 : -1.0)));
  scene.add(rectLight(0xffe6cc, 1.2, 3, 1.2, [0, 1.3, 1.5], [0, .8, -2.3]));
  return cam0 || { pos: [-.1, 1.1, .9], look: [-1.06, .95, -2.4], fov: 50 };
}
function intro(scene) {
  hero(scene);
  const ch = loungeChair(); ch.position.set(.05, 0, .55); ch.rotation.y = 0; scene.add(ch);
  scene.add(...spot(WARM, 18, [.05, 2.97, 1.4], [.05, .4, .55], .45, .8));
  return { pos: [.05, 1.35, 2.9], look: [.05, .85, -2.4], fov: 42 };
}
function designSvc(scene) { hero(scene); return { pos: [2.2, .55, -.2], look: [-.4, .95, -2.5], fov: 44 }; }
function stereoSvc(scene) { hero(scene); return { pos: [1.9, .75, .5], look: [-.3, .85, -2.4], fov: 40 }; }
function detail(scene) {
  scene.add(room({ wall: '#202023' }));
  const R = floorstander(); R.position.set(0, 0, -2.3); R.rotation.y = -.3; scene.add(R);
  scene.add(...spot(WARM, 60, [1.2, 2.6, -.6], [0, .9, -2.3], .3, .8));
  scene.add(...spot(0xfff6ee, 20, [-1.5, 1.6, -1.2], [0, .9, -2.3], .25, .9, false));
  scene.add(...spot(WARM, 30, [0, 2.97, -2.8], [0, 0, -3.2], .6, .6));
  return { pos: [.75, 1.15, -1.1], look: [0, .86, -2.3], fov: 34 };
}
function theatre(scene, cam = 'back') {
  const W = 6, D = 8.5, H = 3, backZ = -4.2;
  scene.add(room({ w: W, d: D, h: H, wall: '#1c1c1f', slats: false, backZ }));
  // screen
  const scr = canvasTex(1880, 800, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0b1422'); sky.addColorStop(.55, '#2b3a4f'); sky.addColorStop(.7, '#c98a5a'); sky.addColorStop(.74, '#3a2c2a'); sky.addColorStop(1, '#07080b');
    g.fillStyle = sky; g.fillRect(0, 0, w, h);
    g.fillStyle = '#05070a'; g.beginPath(); g.moveTo(0, h * .72);
    for (let x = 0; x <= w; x += 20) g.lineTo(x, h * .72 - Math.abs(Math.sin(x * .004) * 120 + Math.sin(x * .013) * 30));
    g.lineTo(w, h); g.lineTo(0, h); g.fill();
    const sun = g.createRadialGradient(w * .62, h * .66, 4, w * .62, h * .66, 220); sun.addColorStop(0, 'rgba(255,214,160,.9)'); sun.addColorStop(1, 'rgba(255,180,120,0)'); g.fillStyle = sun; g.fillRect(0, 0, w, h);
  });
  const sw = 3.8, sh = sw / 2.35;
  const frame = box(sw + .24, sh + .24, .06, M.satin(0x050505)); frame.position.set(0, 1.55, backZ + .03); scene.add(frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(sw, sh), new THREE.MeshBasicMaterial({ map: scr, color: 0xdddddd })); screen.position.set(0, 1.55, backZ + .065); scene.add(screen);
  scene.add(rectLight(0x9fb0c8, 5, sw, sh, [0, 1.55, backZ + .1], [0, 1.2, 0]));
  // fabric wall panels with walnut reveals on side walls
  const fm = M.fabric('#26262a', [2, 2]);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
    const z = backZ + .9 + i * 1.15, p = box(.06, 2.2, 1.05, fm, .01); p.position.set(s * (W / 2 - .03), 1.3, z); shadow(p, false); scene.add(p);
    if (i % 2 === 1) { // sconce wash
      const sc = box(.08, .12, .2, M.alu(), .01); sc.position.set(s * (W / 2 - .1), 2.55, z + .58); scene.add(sc);
      scene.add(...spot(WARM, 9, [s * (W / 2 - .2), 2.5, z + .58], [s * (W / 2), 3, z + .58], .9, 1, false));
      scene.add(...spot(WARM, 6, [s * (W / 2 - .2), 2.5, z + .58], [s * (W / 2), 1.2, z + .58], .7, 1, false));
    }
  }
  // riser + steps
  const riser = box(W, .36, 2.6, M.fabric('#1d1d20', [6, 4])); riser.position.set(0, .18, 1.6); shadow(riser); scene.add(riser);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(W - .2, .012), M.glow(0xffc887, 3)); strip.position.set(0, .3, .299); scene.add(strip);
  scene.add(rug(4.6, 2.6, '#26262a')); scene.children.at(-1).position.set(0, .006, -1.1);
  for (const x of [-1.5, 0, 1.5]) { const r = recliner(); r.position.set(x * .55, 0, -.6); scene.add(r); const r2 = recliner(); r2.position.set(x * .55, .36, 1.6); scene.add(r2); }
  for (const x of [-1.3, 0, 1.3]) for (const z of [-2.4, -.5, 1.5]) scene.add(downlight(x, H, z));
  scene.add(...spot(WARM, 8, [-1.3, 2.97, -.5], [-1.3, 0, -.6], .55, .9));
  scene.add(...spot(WARM, 8, [1.3, 2.97, -.5], [1.3, 0, -.6], .55, .9));
  scene.add(...spot(WARM, 8, [0, 2.97, 1.5], [0, 0, 1.6], .6, .9));
  scene.add(...spot(WARM, 6, [0, 2.97, -2.4], [0, 0, -2.5], .6, .9));
  scene.add(new THREE.HemisphereLight(0x8090a8, 0x101010, .25));
  if (cam === 'seat') return { pos: [.9, 1.12, .2], look: [-.1, 1.4, backZ], fov: 46 };
  return { pos: [-2.1, 2.15, 3.9], look: [.2, 1.05, -2.6], fov: 44 };
}
function showroom(scene) {
  scene.add(room({ w: 8, d: 7, wall: '#232326', slats: false, backZ: -3.2 }));
  const plat = box(6.2, .12, 1.3, M.satin(0x18181a), .01); plat.position.set(0, .06, -2.3); shadow(plat); scene.add(plat);
  const items = [[-2.2, floorstander({ finish: 'gloss' })], [-.8, floorstander()], [.6, (() => { const g = new THREE.Group(); const s = stand(); g.add(s); const b = bookshelf(); b.position.y = .6; g.add(b); return g; })()], [1.9, subwoofer()]];
  for (const [x, o] of items) { o.position.set(x, .12, -2.3); o.rotation.y = -.12; scene.add(o); scene.add(...spot(WARM, 95, [x, 2.95, -1.3], [x, .5, -2.3], .3, .7)); scene.add(downlight(x, 3, -1.3)); }
  scene.add(rectLight(WARM, 1.6, 8, .08, [0, 2.96, -3.1], [0, 0, -3.1]));
  return { pos: [-.1, 1.2, 1.6], look: [-.1, .7, -2.3], fov: 58 };
}
function rack(scene) {
  scene.add(room({ wall: '#222225', slats: true, slatW: 6.4 }));
  const g = new THREE.Group(), fm = M.walnut();
  const legs = M.darkAlu();
  for (let i = 0; i < 4; i++) { const sh = box(.62, .035, .5, fm, .006); sh.position.y = .08 + i * .3; g.add(sh); }
  for (const x of [-.3, .3]) for (const z of [-.23, .23]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, 1.05, 16), legs); p.position.set(x, .53, z); g.add(p); }
  const a = amplifier(); a.position.set(0, .1, 0); g.add(a);
  const r = receiver(); r.position.set(0, .4, 0); g.add(r);
  const a2 = amplifier({ meters: false }); a2.position.set(0, .7, 0); g.add(a2);
  const tt = turntable(); tt.position.set(0, 1.0, 0); tt.scale.setScalar(.95); g.add(tt);
  shadow(g); g.position.set(0, 0, -2.6); scene.add(g);
  const L = floorstander(); L.position.set(-1.1, 0, -2.5); L.rotation.y = .2; scene.add(L);
  const R = floorstander(); R.position.set(1.1, 0, -2.5); R.rotation.y = -.2; scene.add(R);
  scene.add(...spot(WARM, 70, [0, 2.95, -1.2], [0, .5, -2.6], .3, .7));
  scene.add(...spot(WARM, 30, [-1.1, 2.95, -1.4], [-1.1, .6, -2.5], .3, .7));
  scene.add(...spot(WARM, 30, [1.1, 2.95, -1.4], [1.1, .6, -2.5], .3, .7));
  return { pos: [.25, 1.0, -.6], look: [0, .6, -2.6], fov: 40 };
}
function plan(scene) {
  hero(scene);
  const ch = loungeChair(); ch.position.set(.05, 0, .4); scene.add(ch);
  scene.add(new THREE.HemisphereLight(0xfff0e0, 0x202020, .35));
  // listening triangle lines on the floor (thin silver)
  const lm = new THREE.MeshBasicMaterial({ color: 0xb3b5b8 });
  const pts = [[-.95, -2.1], [1.05, -2.1], [.05, .35]];
  for (let i = 0; i < 3; i++) { const [a, b] = [pts[i], pts[(i + 1) % 3]]; const len = Math.hypot(b[0] - a[0], b[1] - a[1]); const l = new THREE.Mesh(new THREE.PlaneGeometry(len, .012), lm); l.rotation.x = -Math.PI / 2; l.rotation.z = -Math.atan2(b[1] - a[1], b[0] - a[0]); l.position.set((a[0] + b[0]) / 2, .014, (a[1] + b[1]) / 2); scene.add(l); }
  return { pos: [.05, 6.2, -.9], look: [.05, 0, -1.0], fov: 52, up: [0, 0, -1] };
}
function meter(scene) {
  scene.add(room({ wall: '#1d1d20', slats: true }));
  const a = amplifier(); a.position.set(0, .42, -2.6); scene.add(a);
  const sb = sideboard(1.4); sb.position.set(0, 0, -2.66); scene.add(sb);
  scene.add(...spot(WARM, 40, [-.6, 1.6, -1.4], [0, .5, -2.5], .25, .8));
  scene.add(...spot(0xfff6ee, 15, [.9, 1.2, -1.7], [0, .5, -2.5], .25, .9, false));
  return { pos: [-.17, .58, -2.12], look: [-.06, .5, -2.4], fov: 30 };
}

const PRODUCT = {
  floorstanding: s => { studio(s); const f = floorstander(); f.rotation.y = -.45; s.add(f); return { pos: [.9, 1.0, 3.2], look: [0, .6, 0], fov: 23 }; },
  bookshelf: s => { studio(s); const st = stand(); st.rotation.y = -.45; s.add(st); const b = bookshelf(); b.position.y = .6; b.rotation.y = -.45; s.add(b); return { pos: [.9, 1.0, 3.2], look: [0, .55, 0], fov: 20 }; },
  subwoofer: s => { studio(s); const f = subwoofer(); f.rotation.y = -.5; s.add(f); return { pos: [.7, .6, 2.1], look: [0, .24, 0], fov: 26 }; },
  amplifier: s => { studio(s); const f = amplifier(); f.rotation.y = -.45; s.add(f); return { pos: [.4, .42, 1.2], look: [0, .07, 0], fov: 26 }; },
  receiver: s => { studio(s); const f = receiver(); f.rotation.y = -.45; s.add(f); return { pos: [.4, .45, 1.25], look: [0, .08, 0], fov: 26 }; },
  'stereo-system': s => { studio(s); for (const x of [-.6, .6]) { const st = stand(); st.position.x = x; s.add(st); const b = bookshelf(); b.position.set(x, .6, 0); b.rotation.y = -x * .3; s.add(b); } const a = amplifier(); a.position.set(0, 0, .1); s.add(a); return { pos: [.5, 1.1, 3.6], look: [0, .45, 0], fov: 26 }; },
  'theatre-system': s => { studio(s); for (const x of [-.95, .95]) { const f = floorstander(); f.position.x = x; f.rotation.y = -x * .25; s.add(f); } const c = centreSpeaker(); c.position.set(0, 0, .25); s.add(c); const sub = subwoofer(); sub.position.set(.55, 0, .4); sub.rotation.y = -.3; s.add(sub); return { pos: [.6, 1.3, 4.2], look: [0, .5, 0], fov: 28 }; },
  accessories: s => {
    studio(s);
    const curve = new THREE.CatmullRomCurve3([[-.5, .02, .2], [-.25, .02, -.15], [.1, .02, .15], [.35, .02, -.1], [.55, .02, .2]].map(p => new THREE.Vector3(...p)));
    for (const off of [-.012, .012]) { const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 200, .011, 16), new THREE.MeshPhysicalMaterial({ color: 0x1e1e22, roughness: .5, sheen: .6, sheenColor: 0x666666 })); t.position.z = off; t.castShadow = true; s.add(t); }
    for (const [p, dir] of [[curve.getPoint(0), curve.getTangent(0).negate()], [curve.getPoint(1), curve.getTangent(1)]]) for (const off of [-.012, .012]) {
      const c = new THREE.Group(); const b = new THREE.Mesh(new THREE.CylinderGeometry(.016, .016, .06, 24), M.alu()); b.rotation.z = Math.PI / 2; b.position.x = .03; c.add(b);
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .03, 16), new THREE.MeshStandardMaterial({ color: 0xd4a85a, metalness: 1, roughness: .25 })); pin.rotation.z = Math.PI / 2; pin.position.x = .075; c.add(pin);
      c.position.copy(p).add(new THREE.Vector3(0, .008, off)); c.rotation.y = -Math.atan2(dir.z, dir.x); shadow(c); s.add(c);
    }
    for (const [x, z] of [[-.3, .45], [-.12, .5], [.06, .46]]) { const cone = new THREE.Mesh(new THREE.CylinderGeometry(.03, .006, .04, 32), M.alu()); cone.position.set(x, .02, z); cone.castShadow = true; s.add(cone); }
    return { pos: [.15, 1.0, 1.8], look: [0, 0, .15], fov: 32 };
  },
};

const SHOTS = {
  hero: [hero, 2400, 1350], intro: [intro, 1600, 2000], 'svc-stereo': [stereoSvc, 1600, 1200],
  detail: [detail, 1600, 2000], theatre: [s => theatre(s), 2400, 1350], 'theatre-seat': [s => theatre(s, 'seat'), 1600, 1200],
  showroom: [showroom, 1600, 1200], 'svc-design': [designSvc, 1600, 1200], rack: [rack, 1600, 1200], plan: [plan, 1600, 1200], meter: [meter, 1600, 1200],
};
for (const k in PRODUCT) SHOTS['prod-' + k] = [PRODUCT[k], 1600, 1200];

// ---------- render ----------
const [build, W, H] = SHOTS[SHOT];
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W * SS, H * SS);
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = Number(params.get('exp') || 1.0);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0e0e10);
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = Number(params.get('env') || .12);
const cam = build(scene);
const camera = new THREE.PerspectiveCamera(cam.fov, W / H, .05, 60);
camera.position.set(...cam.pos); if (cam.up) camera.up.set(...cam.up); camera.lookAt(...cam.look);
renderer.render(scene, camera);

// post: downsample, vignette, grain
const out = document.createElement('canvas'); out.width = W; out.height = H;
const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(renderer.domElement, 0, 0, W, H);
const v = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.hypot(W, H) * .6);
v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
const img = g.getImageData(0, 0, W, H), dd = img.data;
for (let i = 0; i < dd.length; i += 4) { const n = (Math.random() - .5) * 7; dd[i] += n; dd[i + 1] += n; dd[i + 2] += n; }
g.putImageData(img, 0, 0);
window.__result = out.toDataURL('image/jpeg', .86);
window.__done = true;
