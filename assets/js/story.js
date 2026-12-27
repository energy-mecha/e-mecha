// 첫 화면 3D: 스크롤에 따라 태양광 → 컨버터 → 데이터센터 → UAM → 전동기 → IH 밥솥으로 카메라가 이동
import * as THREE from "three";
import { RoomEnvironment } from "three-room";

const $ = (s) => document.querySelector(s);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (v, a, b) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
// 처음부터 움직임 (기기의 "동작 줄이기" 설정과 무관), 버튼으로 멈출 수 있음
let still = false, time = 0;
const motionBtn = $(".st-motion");
const setStill = (s) => { still = s; motionBtn.setAttribute("aria-pressed", !s); };
motionBtn.onclick = () => setStill(!still);
setStill(still);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: $("#gl"), antialias: true, powerPreference: "high-performance" });
} catch (e) {
  $("#story").classList.remove("on"); // 3D 미지원 기기: 제목만 있는 짧은 화면으로
  throw e;
}
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const BG = 0x141311;
const scene = new THREE.Scene();
scene.background = new THREE.Color(BG);
scene.fog = new THREE.FogExp2(BG, 0.0125);
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 400);

const sun = new THREE.DirectionalLight(0xfff0dc, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 90 });
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);

/* ---------- 재질 · 도우미 ---------- */
const mat = (color, roughness = 0.6, metalness = 0, o = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...o });
const M = {
  steel: mat(0xaeb0b2, 0.35, 0.85), dark: mat(0x23221f, 0.55, 0.4), black: mat(0x121211, 0.5, 0.3),
  copper: mat(0xc8743a, 0.32, 0.9), ferrite: mat(0x3b3a3c, 0.75, 0.1), pcb: mat(0x17402f, 0.6, 0.1),
  gold: mat(0xd9a441, 0.3, 0.9), white: mat(0xe9e5da, 0.6), litz: mat(0xdcc79a, 0.55, 0.2), insert: mat(0x1f8c96, 0.4, 0.15), red: mat(0xb3121b, 0.45, 0.1), concrete: mat(0x8d897f, 0.9),
};
const add = (parent, geo, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
};
const box = (p, w, h, d, m, x, y, z) => add(p, new THREE.BoxGeometry(w, h, d), m, x, y, z);
const cyl = (p, r, h, m, x, y, z, seg = 32) => add(p, new THREE.CylinderGeometry(r, r, h, seg), m, x, y, z);
const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
const canvasTex = (w, h, draw) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
// 연구실 방패 로고: plate = 흰 명판, clear = 바탕 없음(밝은 면용), full = 학과명까지, mark = 방패만
const logoTex = {}, logoImg = new Image(), LA = 262 / 1300;
for (const [k, w, h] of [["plate", 1300, 262], ["clear", 1300, 262], ["full", 1300, 290], ["mark", 360, 360]]) logoTex[k] = canvasTex(w, h, () => {});
logoImg.onload = async () => {
  await document.fonts.load("800 150px Archivo", "eMecha Lab.").catch(() => {});
  for (const k in logoTex) {
    const c = logoTex[k].image, g = c.getContext("2d"), shield = (x, y, h) => g.drawImage(logoImg, x, y, (h * logoImg.width) / logoImg.height, h);
    if (k === "mark") shield(21, 0, 360);
    else {
      if (k === "plate") { g.fillStyle = "#f8f6f0"; g.beginPath(); g.roundRect(2, 2, c.width - 4, c.height - 4, 36); g.fill(); }
      shield(36, 10, c.height - 20); g.fillStyle = "#16265c"; g.textBaseline = "middle"; g.font = "800 165px Archivo, sans-serif";
      g.fillText("eMecha Lab.", 310, k === "full" ? 112 : 138, 950);
      if (k === "full") { g.font = "700 50px Archivo, sans-serif"; g.fillText("DEPT. ELECTRICAL ENGINEERING, SCNU", 312, 232, 940); }
    }
    logoTex[k].needsUpdate = true;
  }
};
logoImg.src = "assets/img/emecha-shield.webp";
const logoMat = Object.fromEntries(Object.keys(logoTex).map((k) => [k, mat(0xffffff, 0.5, 0, { map: logoTex[k], transparent: true, alphaTest: 0.3, polygonOffset: true, polygonOffsetFactor: -2 })]));
const LS = 0.75; // 로고 전체 크기 배율
const logo = (p, k, w, x, y, z, rx = 0, ry = 0) => { w *= LS; const o = add(p, new THREE.PlaneGeometry(w, k === "mark" ? w : w * LA), logoMat[k], x, y, z); o.rotation.set(rx, ry, 0); o.castShadow = false; return o; };
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const X = { pv: 0, dab: 29, dc: 60, uam: 132, motor: 205, ih: 270 };

const floor = add(scene, new THREE.PlaneGeometry(700, 400), mat(0x1d1b18, 0.95), 100, -0.02, 0);
floor.rotation.x = -Math.PI / 2; floor.castShadow = false;

/* ---------- 라벨 ---------- */
const labels = [];
const label = (obj, off, ko, en, show, warn) => {
  const el = document.createElement("div"); if (warn) el.className = "warn";
  el.innerHTML = `<span lang="ko">${ko}</span><span lang="en">${en}</span>`; $(".st-labels").append(el);
  labels.push({ el, obj, off: new THREE.Vector3(...off), show });
};

/* ---------- 전기 흐름 선 ---------- */
const flowMat = (on = 1) => new THREE.ShaderMaterial({
  uniforms: { t: { value: 0 }, n: { value: 40 }, on: { value: on } }, transparent: true,
  vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: `varying vec2 v;uniform float t,n,on;void main(){float p=fract(v.x*n-t);float g=pow(p,5.)*smoothstep(1.,.985,p);
    vec3 c=mix(vec3(.42,.05,.05),vec3(1.,.68,.36),g);gl_FragColor=vec4(mix(vec3(.10,.095,.09),c,on),1.);
    #include <colorspace_fragment>
  }`,
});
const flows = [];
const tube = (parent, pts, r, n, seg = 200) => {
  const m = flowMat(); m.uniforms.n.value = n; flows.push(m);
  const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 8), m);
  parent.add(o); return o;
};
tube(scene, [[9, 0.12, 3.2], [17, 0.12, 3], [24, 0.12, 0.4], [27, 0.12, 0]], 0.09, 5);
tube(scene, [[31.4, 0.12, 0], [38, 0.12, 1], [48, 0.12, 4.4], [60, 0.12, 4.2], [76, 0.12, 4.6], [92, 0.14, 9], [108, 0.16, 13], [124, 0.16, 12.5], [140, 0.16, 13], [160, 0.16, 11], [180, 0.12, 6], [196, 0.12, 0.6], [201, 0.12, -0.5]], 0.09, 40, 500);
tube(scene, [[209, 0.12, -0.5], [220, 0.12, 2], [240, 0.12, 3], [256, 0.12, 0.5], [265.5, 0.12, 0]], 0.09, 13);

/* ---------- 1. 태양광 ---------- */
const pv = group(scene, X.pv);
const cell = canvasTex(384, 640, (g, w, h) => {
  g.fillStyle = "#c9ccd0"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) {
    const s = 60, x = 14 + i * 60, y = 22 + j * 60;
    const q = g.createLinearGradient(x, y, x + s, y + s); q.addColorStop(0, "#17284a"); q.addColorStop(1, "#0c1730");
    g.fillStyle = q; g.beginPath(); g.roundRect(x, y, s - 3, s - 3, 7); g.fill();
    g.fillStyle = "rgba(205,212,222,.55)"; for (let k = 1; k < 4; k++) g.fillRect(x + k * 14.5, y, 1.2, s - 3);
  }
});
const panels = [];
for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {
  const g = group(pv, (i - 2.5) * 2.35, 1.75, -row * 5.4); g.rotation.x = -Math.PI / 2 + 0.52;
  box(g, 2.2, 3.7, 0.1, M.steel, 0, 0, -0.03);
  const m = new THREE.MeshPhysicalMaterial({ map: cell, roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0xb3121b, emissiveIntensity: 0 });
  add(g, new THREE.PlaneGeometry(2.1, 3.6), m, 0, 0, 0.025);
  logo(g, "plate", 1.4, 0, -1.6, 0.034);
  if (!row) panels.push(m);
  if (i % 2 === 0) { cyl(pv, 0.06, 1.0, M.steel, (i - 2) * 2.35, 0.45, 1.25 - row * 5.4, 10); cyl(pv, 0.06, 2.6, M.steel, (i - 2) * 2.35, 1.3, -1.25 - row * 5.4, 10); }
}
// 스트링 케이블: 4번 모듈 뒤에서 끊어짐
const FX = 2.35;
const strA = tube(pv, [[-7, 0.62, 1.95], [-4, 0.42, 2.0], [-1, 0.6, 1.95], [FX - 0.35, 0.5, 1.98]], 0.075, 5);
const strB = tube(pv, [[FX + 0.35, 0.5, 1.98], [5.2, 0.42, 2.0], [7.6, 0.55, 2.0], [8.4, 0.9, 2.6]], 0.075, 3);
const joint = add(pv, new THREE.CylinderGeometry(0.075, 0.075, 0.72, 10), flows.at(-1), FX, 0.5, 1.98); joint.rotation.z = Math.PI / 2;
const glow = canvasTex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "#fff"); q.addColorStop(0.16, "#ff8a70"); q.addColorStop(0.45, "#7a1410"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const faultMat = new THREE.SpriteMaterial({ map: glow, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const fault = new THREE.Sprite(faultMat); fault.scale.setScalar(1.9); fault.position.set(FX, 0.5, 1.98); pv.add(fault);
const faultLight = new THREE.PointLight(0xff3020, 0, 9); faultLight.position.set(FX, 0.8, 2.6); pv.add(faultLight);
const rsd = group(pv, 8.6, 0, 3); box(rsd, 1.1, 1.5, 0.6, M.white, 0, 1.25, 0); box(rsd, 0.12, 0.6, 0.12, M.steel, 0, 0.3, 0);
logo(rsd, "clear", 0.98, 0, 1.15, 0.305);
const led = box(rsd, 0.7, 0.14, 0.05, new THREE.MeshBasicMaterial({ color: 0xffa04a }), 0, 1.6, 0.31);

/* ---------- 고주파 변압기: ins = true 면 코어 삽입형(DAB), false 면 일반형(데이터센터 전원장치): research.html#dab 의 vit-model.png 구조 ---------- */
const transformer = (parent, ins) => {
  const g = group(parent), D = 0.34;
  for (const s of [-1, 1]) { box(g, 0.96, 0.13, D, M.ferrite, 0, s * 0.335, 0); box(g, 0.13, 0.54, D, M.ferrite, s * 0.415, 0, 0); }
  box(g, 0.26, 0.54, D, M.ferrite, 0, 0, 0);
  const poly = (S, pts) => { const o = new S(); pts.forEach(([x, z], i) => (i ? o.lineTo(x, -z) : o.moveTo(x, -z))); o.closePath(); return o; };
  const winding = (out, inn, m, n) => { // 위에서 본 윤곽을 n단으로 쌓음
    const sh = poly(THREE.Shape, out); sh.holes.push(poly(THREE.Path, inn));
    const pitch = 0.48 / n, geo = new THREE.ExtrudeGeometry(sh, { depth: pitch * 0.86, bevelEnabled: false }).rotateX(-Math.PI / 2);
    for (let i = 0; i < n; i++) add(g, geo, m, 0, -0.24 + i * pitch, 0);
  };
  const ring = (x, b, f, c, w) => [[-x, -b], [x, -b], [x, c], [w, f], [-w, f], [-x, c]]; // 앞쪽(+z)이 볼록한 윤곽
  winding(ring(0.2, 0.24, 0.24, 0.2, 0.17), ring(0.145, 0.185, 0.185, 0.17, 0.14), M.litz, 12);
  winding(ring(0.33, 0.35, ins ? 0.49 : 0.35, 0.27, 0.21), ring(0.23, 0.26, ins ? 0.39 : 0.26, 0.24, 0.16), M.copper, 9);
  for (const y of [-0.255, 0.255]) for (const x of [-0.24, 0.24]) for (const z of [-0.3, 0.33]) box(g, 0.14, 0.025, 0.2, M.white, x, y, z);
  return { body: g, insert: ins && box(g, 0.21, 0.54, 0.12, M.insert, 0, 0.02, 0.315) }; // 1차 · 2차 권선 사이에 꽂는 코어
};

/* ---------- 반도체변압기(SST): DAB 셀을 쌓아 HVDC → MVDC → LVDC 를 이음. 셀 하나가 앞으로 나와 확대됨 ---------- */
const dab = group(scene, X.dab);
// 모듈 한 개(폭 5.6): 알루미늄 프레임, 좌우 방열판, 가운데 기판, 앞을 가로지르는 구리 부스바. [재질, 크기, 위치] 목록을 쌓인 셀과 확대 모듈이 함께 씀
const alu = mat(0x9da3a9, 0.36, 0.72), fin = mat(0x82888f, 0.34, 0.8), green = mat(0x12402b, 0.5, 0.15), cu = mat(0xd08350, 0.26, 0.92);
const modBody = [[alu, [5.3, 0.05, 2.2], [0, 0.03, 0]], [M.dark, [0.16, 1.4, 1.1], [-2.86, 1.6, 0.2]]], modFront = [[green, [1.9, 2.7, 0.06], [0, 1.65, 0.42]]];
for (const y of [0.08, 3.22]) { for (const z of [-1.12, 1.12]) modBody.push([alu, [5.6, 0.16, 0.16], [0, y, z]]); for (const x of [-2.72, 2.72]) modBody.push([alu, [0.16, 0.16, 2.1], [x, y, 0]]); }
for (const z of [-1.12, 1.12]) { for (const x of [-2.72, 2.72]) modBody.push([alu, [0.16, 3.3, 0.16], [x, 1.65, z]]); for (const x of [-1.08, 1.08]) modBody.push([alu, [0.09, 3.1, 0.09], [x, 1.65, z]]); }
for (const q of [-1, 1]) {
  for (let k = 0; k < 9; k++) for (const y of [0.4, 1.95]) modBody.push([fin, [1.42, 0.035, 1.75], [q * 1.88, y + k * 0.12, 0]]);
  modBody.push([M.steel, [0.9, 2.7, 0.3], [q * 1.88, 1.65, -0.35]], [M.black, [0.6, 0.42, 0.7], [q * 1.88, 1.65, 0.3]], [M.white, [0.2, 0.5, 0.3], [q * 2.4, 1.65, 0.7]]);
  for (const x of [1.55, 1.8, 2.2]) modBody.push([cu, [0.08, 2.95, 0.08], [q * x, 1.65, 0.45]]);
}
for (let c = 0; c < 4; c++) for (let k = 0; k < 8; k++) modFront.push([(k === 3 || k === 5) && c < 3 ? M.white : M.black, [k % 3 ? 0.27 : 0.2, k === 3 || k === 5 ? 0.13 : 0.19, k % 3 ? 0.09 : 0.14], [-0.66 + c * 0.42, 0.5 + k * 0.33, 0.49]]);
for (const y of [1.53, 1.77]) modFront.push([cu, [4.5, 0.14, 0.07], [0, y, 1.0]]);
modFront.push([cu, [0.15, 2.75, 0.07], [0.5, 1.65, 0.9]], [cu, [0.15, 0.08, 0.5], [0.5, 3.0, 0.68]], [cu, [0.15, 0.08, 0.5], [0.5, 0.3, 0.68]], [cu, [0.13, 2.0, 0.07], [1.0, 1.65, 0.86]]);
for (const x of [-2.2, -1.25, -0.2, 0.5, 2.2]) modFront.push([alu, [0.2, 0.52, 0.12], [x, 1.65, 1.03]]);
const boxes = (parent, list, at = [[0, 0, 0]], k = 1) => { // 같은 재질끼리 한 번에 그림
  const by = new Map(); for (const q of list) by.set(q[0], [...(by.get(q[0]) || []), q]);
  for (const [m, qs] of by) {
    const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), m, qs.length * at.length), e = new THREE.Object3D(); let n = 0;
    for (const a of at) for (const [, d, c] of qs) { e.position.set(a[0] + c[0] * k, a[1] + c[1] * k, a[2] + c[2] * k); e.scale.set(d[0] * k, d[1] * k, d[2] * k); e.updateMatrix(); o.setMatrixAt(n++, e.matrix); }
    o.castShadow = o.receiveShadow = true; o.frustumCulled = false; parent.add(o);
  }
};
const dabF = group(dab); boxes(dab, modBody); boxes(dabF, modFront);
seed = 23; // 확대 모듈의 기판 그림: 배선, 작은 부품, 납땜
const pcbT = canvasTex(760, 1080, (g, w, h) => {
  g.fillStyle = "#17553a"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "#247a54"; for (let i = 0; i < 150; i++) { g.lineWidth = 2 + rnd() * 3; let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 3; k++) { if (k % 2) x += (rnd() - 0.5) * 160; else y += (rnd() - 0.5) * 200; g.lineTo(x, y); } g.stroke(); }
  for (let i = 0; i < 620; i++) { const x = rnd() * w, y = rnd() * h, a = 7 + rnd() * 15, b = 5 + rnd() * 7, c = rnd(); g.fillStyle = "#c9c4b4"; g.fillRect(x - 3, y, a + 6, b); g.fillStyle = c > 0.55 ? "#17171a" : c > 0.25 ? "#8a7458" : "#5b4a3a"; g.fillRect(x, y - 1, a, b + 2); }
  g.fillStyle = "#c9a24c"; for (let i = 0; i < 200; i++) { g.beginPath(); g.arc(rnd() * w, rnd() * h, 2.6, 0, 7); g.fill(); }
  g.fillStyle = "#d8d4c6"; for (let c = 0; c < 4; c++) for (let k = 0; k < 8; k++) for (let n = 0; n < 6; n++) { const x = (0.95 - 0.66 + c * 0.42) * 400, y = h - (0.2 + k * 0.33) * 400; g.fillRect(x - 48 + n * 17, y - 46, 8, 92); }
});
const pcbF = add(dabF, new THREE.PlaneGeometry(1.88, 2.68), mat(0xffffff, 0.5, 0.15, { map: pcbT }), 0, 1.65, 0.453); pcbF.castShadow = false;
{ // 확대 모듈에만: 모서리 보강판, 볼트, 기판 고정 나사, 전선
  const sh = new THREE.Shape([[0, 0], [0.5, 0], [0.5, 0.12], [0.12, 0.5], [0, 0.5]].map((q) => new THREE.Vector2(...q))); sh.holes.push(new THREE.Path().absarc(0.2, 0.2, 0.07, 0, 7, true));
  const gus = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), bolt = new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12).rotateX(Math.PI / 2);
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    const f = add(dab, gus, alu, x * 2.66, 1.65 + y * 1.51, 1.13); f.rotation.z = x < 0 ? (y < 0 ? 0 : -Math.PI / 2) : y < 0 ? Math.PI / 2 : Math.PI;
    const d = add(dab, gus, alu, x * 2.8, 1.65 + y * 1.51, x > 0 ? 1.06 : -1.06); d.rotation.set(0, x * Math.PI / 2, 0); if (y > 0) d.scale.y = -1;
    for (const k of [0, 0.16]) { add(dab, bolt, M.black, x * (2.72 - k), 1.65 + y * 1.57, 1.205); add(dab, bolt, M.black, x * (1.08 - k), 1.65 + y * 1.57, 1.205); }
    const e = add(dabF, new THREE.CylinderGeometry(0.09, 0.09, 0.16, 20).rotateX(Math.PI / 2), M.steel, x * 0.84, 1.65 + y * 1.24, 0.5); e.castShadow = false;
  }
  for (const x of [-0.2, 0.5]) for (const y of [1.45, 1.85]) add(dabF, bolt, M.dark, x, y, 1.1);
  const wire = (pts) => add(dab, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 40, 0.03, 8), M.black);
  for (const k of [0, 0.09, 0.18]) { wire([[-2.75, 2.2, 0.5 - k], [-2.5, 2.8 + k, 0.7 - k], [-1.9, 3.02, 0.4 - k], [-1.3, 2.9, 0]]); wire([[-2.75, 1, 0.5 - k], [-2.55, 0.4, 0.8 - k], [-1.8, 0.2 + k * 0.5, 0.9], [-0.6, 0.2, 0.7]]); wire([[2.3, 1.9, 0.9], [2.62 + k * 0.3, 1.6, 0.95 - k], [2.5, 0.9, 0.9], [2.3, 0.35, 0.6]]); }
}
logo(dab, "plate", 1.5, 0, 0.09, 1.215);
const dabT = group(dab, 0, 1.6, -0.62); dabT.scale.setScalar(1.8); const dabTr = transformer(dabT, true);
const dabLight = new THREE.PointLight(0xfff1de, 0, 18, 1.4); dabLight.position.set(-2, 9, 13);
const sst = group(scene, X.dab); sst.add(dabLight);
const cells = [], beams = [];
const many = (geo, m, list) => { const o = new THREE.InstancedMesh(geo, m, list.length); list.forEach((q, i) => o.setMatrixAt(i, q)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; sst.add(o); };
const beam = (a, b, w = 0.07) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); beams.push(new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), new THREE.Vector3(w, d.length(), w))); };
const insul = (x, y, z, h) => { cyl(sst, 0.09, h, M.white, x, y + h / 2, z, 12); for (let i = 0; i < 4; i++) cyl(sst, 0.19, 0.07, M.white, x, y + h * (0.2 + i * 0.2), z, 16); };
const CW = 1.75, CH = 1.2, cellAt = (x, z, cols, i, j) => [x + (i - (cols - 1) / 2) * CW, 1.4 + j * CH, z];
const stack = (x, z, cols, rows, skip) => {
  const w = cols * CW / 2 + 0.08, top = 0.8 + rows * CH;
  for (const a of [-w, w]) for (const b of [-0.6, 0.6]) { insul(x + a, 0, z + b, 0.75); beam([x + a, 0.75, z + b], [x + a, top, z + b], 0.12); }
  for (let j = 0; j <= rows; j++) for (const b of [-0.6, 0.6]) beam([x - w, 0.8 + j * CH, z + b], [x + w, 0.8 + j * CH, z + b], 0.09);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (skip !== j * cols + i) cells.push(cellAt(x, z, cols, i, j));
  box(sst, w * 2 + 0.1, 0.5, 0.1, M.dark, x, top + 0.3, z + 0.6); logo(sst, "plate", 2.2, x, top + 0.3, z + 0.66);
  // 고압쪽 직렬 연결: 단을 지그재그로 지나감
  const zig = []; for (let j = rows - 1; j >= 0; j--) for (const q of (rows - 1 - j) % 2 ? [1, 0.5, -0.5, -1] : [-1, -0.5, 0.5, 1]) zig.push([x + q * w, 0.92 + j * CH, z + 0.7]);
  tube(sst, zig, 0.045, rows * 2, 260);
};
const SA = [-5.4, -12], SB = [0.5, 0]; stack(...SA, 4, 6); stack(...SB, 3, 4, 7);
boxes(sst, [...modBody, ...modFront], cells.map(([x, y, z]) => [x, y - 0.5, z]), 0.3);
// 송전탑과 직류 선로 (+, - 두 가닥)
const pylon = (x, z, h) => {
  const at = (q, sx, sz) => { const k = 1.5 * (1 - q) + 0.3 * q; return [x + sx * k, h * q, z + sz * k]; }, L = [0, 0.22, 0.42, 0.6, 0.76, 0.9, 1], C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  C.forEach((c, i) => { const n = C[(i + 1) % 4]; beam(at(0, ...c), at(1, ...c), 0.11); for (let j = 1; j < L.length; j++) { beam(at(L[j], ...c), at(L[j], ...n)); beam(at(L[j - 1], ...c), at(L[j], ...n), 0.05); beam(at(L[j - 1], ...n), at(L[j], ...c), 0.05); } });
  for (const s of [-1, 1]) { for (const b of [-0.35, 0.35]) { beam([x, h * 0.9, z + b], [x + s * 3.4, h * 0.86, z], 0.08); beam([x, h, z + b], [x + s * 3.4, h * 0.86, z], 0.06); } insul(x + s * 3.2, h * 0.86 - 1.3, z, 1.3); }
};
pylon(-9, -27, 14); pylon(-13, -50, 14);
for (const s of [-1, 1]) {
  tube(sst, [[-17 + s * 3.2, 10.8, -74], [-15 + s * 3.2, 9.6, -62], [-13 + s * 3.2, 10.7, -50], [-11 + s * 3.2, 9.3, -38], [-9 + s * 3.2, 10.7, -27], [-7.4 + s * 2.9, 9.6, -19], [SA[0] + s * 2.6, 8.6, -12]], 0.06, 14, 300);
  tube(sst, [[-1.8, 7.4 + s * 0.35, -11.4], [-2.6, 6.8 + s * 0.35, -6], [-2.6, 6 + s * 0.3, -2.4], [-2.2, 5.3 + s * 0.2, 0]], 0.055, 5, 80);
  box(sst, 0.1, 4.8, 0.16, M.copper, 3.32, 3.2, s * 0.3); // 저압쪽 병렬 모선
  for (let j = 0; j < 4; j++) box(sst, 0.3, 0.07, 0.12, M.copper, 3.15, 1.1 + j * CH, s * 0.3);
}
insul(-2.6, 4.7, -6, 1.6); beam([-2.6, 0, -6], [-2.6, 4.7, -6], 0.2);
// LVDC 부하: 전기차 충전기와 배터리
tube(sst, [[3.4, 0.9, 0], [4.2, 0.12, 0], [4.9, 0.12, -1.6], [5.6, 0.12, -3.4], [8.4, 0.12, -3.6]], 0.07, 6);
box(sst, 1, 2.5, 0.7, M.white, 5.4, 1.25, -4); box(sst, 0.62, 0.42, 0.03, new THREE.MeshBasicMaterial({ color: 0x58d68a }), 5.4, 1.95, -3.64); logo(sst, "clear", 1.05, 5.4, 1.35, -3.64);
add(sst, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[5.9, 1.9, -3.9], [6.35, 1.3, -3.5], [6.3, 0.5, -3.3], [6.02, 0.9, -3.5], [5.92, 1.4, -3.7]].map((q) => new THREE.Vector3(...q))), 40, 0.045, 8), M.black);
for (const x of [7.5, 9.2]) { box(sst, 1.6, 2.8, 1.3, M.white, x, 1.4, -4.4); for (let i = 0; i < 6; i++) box(sst, 1.3, 0.04, 0.02, M.dark, x, 0.5 + i * 0.16, -3.74); logo(sst, "clear", 1.4, x, 2.2, -3.74); }
many(new THREE.CylinderGeometry(0.5, 0.5, 1, 6), M.steel, beams);
const cell0 = new THREE.Vector3(...cellAt(...SB, 3, 1, 2)).add(new THREE.Vector3(X.dab, -0.5, 0)), cell1 = new THREE.Vector3(X.dab + 0.6, 1.1, 7.6);

/* ---------- 2. 데이터센터 ---------- */
const dc = group(scene, X.dc);
const faceDraw = (glow) => (g, w, h) => {
  g.fillStyle = glow ? "#000" : "#191918"; g.fillRect(0, 0, w, h); seed = 11;
  for (let i = 0; i < 18; i++) {
    const y = i * (h / 18), u = h / 18; if (i === 8 || i === 9) continue;
    if (!glow) {
      g.fillStyle = i % 5 === 4 ? "#2f2e2b" : "#262523"; g.fillRect(10, y + 3, w - 20, u - 6);
      g.fillStyle = "#0d0d0c"; for (let k = 0; k < 34; k++) g.fillRect(60 + k * 11, y + 12, 6, u - 24);
    }
    for (let k = 0; k < 4; k++) { const r = rnd(); if (r > 0.25) { g.fillStyle = r > 0.92 ? "#ff5b4a" : r > 0.6 ? "#ffb070" : "#ffe9cf"; g.fillRect(22 + (k % 2) * 13, y + 14 + (k >> 1) * 13, 7, 7); } }
  }
};
const faceMap = canvasTex(512, 1152, faceDraw(0)), faceGlow = canvasTex(512, 1152, faceDraw(1));
const faceMat = mat(0xffffff, 0.5, 0.3, { map: faceMap, emissiveMap: faceGlow, emissive: 0xffffff, emissiveIntensity: 1.6 });
for (let row = 0; row < 2; row++) for (let i = -4; i <= 4; i++) {
  const g = group(dc, i * 2.75, 0, row ? -9 : 0);
  if (i || row) box(g, 2.6, 6.8, 3.2, M.black, 0, 3.4, 0);
  else { // 가운데 랙은 전원장치가 빠지는 자리가 비어 있음
    box(g, 2.6, 3.04, 3.2, M.black, 0, 1.52, 0); box(g, 2.6, 3.0, 3.2, M.black, 0, 5.3, 0);
    box(g, 2.6, 0.76, 0.2, M.black, 0, 3.42, -1.5); for (const s of [-1, 1]) box(g, 0.1, 0.76, 3.2, M.black, s * 1.25, 3.42, 0);
  }
  if (i || row) add(g, new THREE.PlaneGeometry(2.36, 6.5), faceMat, 0, 3.4, 1.61);
  else for (const [y0, y1, v0, v1] of [[0.15, 3.03, 0, 0.443], [3.82, 6.65, 0.564, 1]]) {
    const p = new THREE.PlaneGeometry(2.36, y1 - y0); const uv = p.attributes.uv;
    for (let k = 0; k < 4; k++) uv.setY(k, uv.getY(k) ? v1 : v0);
    add(g, p, faceMat, 0, (y0 + y1) / 2, 1.61);
  }
}
for (let i = -4; i <= 4; i++) logo(dc, "plate", 1.35, i * 2.75, 6.3, 1.63);
for (const x of [-0.78, -0.39, 0.39, 0.78]) { box(dc, 0.36, 0.66, 2.9, M.dark, x, 3.42, 0.12); box(dc, 0.26, 0.05, 0.12, M.steel, x, 3.5, 1.64); box(dc, 0.05, 0.05, 0.03, new THREE.MeshBasicMaterial({ color: 0xffb070 }), x, 3.24, 1.59); }

// 전원장치 (PSFB 구조): 길이 방향 x, -2 교류 입력쪽 → +2 직류 출력쪽
const psu = group(dc), part = {};
const P = (k, x = 0, y = 0, z = 0) => (part[k] = group(psu, x, y, z));
P("tray"); box(part.tray, 4.1, 0.04, 1.6, M.steel, 0, -0.44, 0); for (const s of [-1, 1]) box(part.tray, 4.1, 0.5, 0.03, M.steel, 0, -0.2, s * 0.79);
P("lid"); box(part.lid, 4.1, 0.04, 1.6, M.steel, 0, 0.46, 0); for (const s of [-1, 1]) box(part.lid, 4.1, 0.4, 0.03, M.steel, 0, 0.26, s * 0.79);
for (let i = 0; i < 14; i++) box(part.lid, 0.05, 0.012, 0.8, M.black, 0.1 + i * 0.12, 0.482, 0);
logo(part.tray, "clear", 1.7, 0, -0.2, 0.808); logo(part.lid, "clear", 1.5, -1.05, 0.484, 0, -Math.PI / 2);
P("pcb"); box(part.pcb, 3.9, 0.05, 1.46, M.pcb, 0, -0.36, 0);
for (let i = 0; i < 10; i++) box(part.pcb, 0.18, 0.055, 0.07, M.gold, 1.98, -0.36, -0.6 + i * 0.133);
for (let i = 0; i < 40; i++) box(part.pcb, 0.05 + rnd() * 0.07, 0.05, 0.05, rnd() > 0.5 ? M.black : M.white, -1.5 + rnd() * 3.2, -0.32, (rnd() - 0.5) * 1.3);
P("fan", -1.82); { const r = add(part.fan, new THREE.TorusGeometry(0.36, 0.05, 10, 40), M.black); r.rotation.y = Math.PI / 2; for (const s of [-1, 1]) for (const q of [-1, 1]) box(part.fan, 0.2, 0.14, 0.14, M.black, 0, s * 0.32, q * 0.32); }
const fan = group(part.fan); for (let i = 0; i < 7; i++) { const b = group(fan); b.rotation.x = (i / 7) * Math.PI * 2; const q = box(b, 0.02, 0.28, 0.17, M.dark, 0, 0.19, 0); q.rotation.y = 0.7; }
P("cap", -1.1, -0.02, 0.36); { const c = cyl(part.cap, 0.29, 0.95, mat(0x2a2d3a, 0.4, 0.1), 0, 0, 0); c.rotation.z = Math.PI / 2; const e = cyl(part.cap, 0.27, 0.02, M.steel, 0.48, 0, 0); e.rotation.z = Math.PI / 2; }
P("emi", -1.2, -0.08, -0.4); { const t = add(part.emi, new THREE.TorusGeometry(0.2, 0.09, 12, 32), M.copper); t.rotation.x = Math.PI / 2; }
P("fet", -0.38, -0.05, 0); for (const s of [-1, 1]) { for (let i = 0; i < 2; i++) box(part.fet, 0.24, 0.3, 0.07, M.black, -0.15 + i * 0.32, -0.12, s * 0.33); box(part.fet, 0.62, 0.05, 0.3, M.steel, 0, 0.1, s * 0.33); for (let i = 0; i < 7; i++) box(part.fet, 0.025, 0.24, 0.3, M.steel, -0.29 + i * 0.097, 0.24, s * 0.33); }
P("tr", 0.42, 0, 0); const tr = transformer(part.tr); part.tr.scale.setScalar(0.92);
P("sr", 1.02, -0.27, 0); box(part.sr, 0.22, 0.03, 1.25, M.copper, 0, 0.09, 0); for (let i = 0; i < 6; i++) box(part.sr, 0.18, 0.06, 0.15, M.black, 0, 0, -0.52 + i * 0.208);
P("ind", 1.37, -0.08, 0); box(part.ind, 0.4, 0.42, 0.62, M.ferrite); for (const s of [-1, 1]) box(part.ind, 0.42, 0.3, 0.1, M.copper, 0, 0, s * 0.36);
P("ocap", 1.74, -0.14, 0); for (let i = 0; i < 5; i++) { cyl(part.ocap, 0.11, 0.36, mat(0x262a36, 0.4), 0, 0, -0.52 + i * 0.26, 20); cyl(part.ocap, 0.1, 0.012, M.steel, 0, 0.185, -0.52 + i * 0.26, 20); }
const lift = { tray: -0.75, lid: 2.9, fan: 0.35, cap: 0.75, emi: 0.6, fet: 1.15, tr: 1.35, sr: 0.55, ind: 1.0, ocap: 0.55 };
const base = Object.fromEntries(Object.entries(part).map(([k, g]) => [k, g.position.y]));
const psuLight = new THREE.PointLight(0xfff1de, 0, 16, 1.4); psuLight.position.set(-2.5, 9, 10.5); dc.add(psuLight);
const psuFaces = box(psu, 0.05, 0.05, 0.3, new THREE.MeshBasicMaterial({ color: 0xffb070 }), -2.06, -0.2, 0);

/* ---------- 3. UAM ---------- */
const uam = group(scene, X.uam);
const seaGeo = new THREE.PlaneGeometry(76, 60, 56, 44).rotateX(-Math.PI / 2);
const seaMat = mat(0x12384a, 0.28, 0.25, { flatShading: true, transparent: true, alphaMap: canvasTex(256, 256, (g) => { const q = g.createRadialGradient(128, 128, 60, 128, 128, 128); q.addColorStop(0, "#fff"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); }) });
const sea = add(uam, seaGeo, seaMat, 0, 0.09, 0); sea.castShadow = false;
const seaP = seaGeo.attributes.position, sea0 = seaP.array.slice();
const wave = (t) => { for (let i = 0; i < seaP.count; i++) { const x = sea0[i * 3], z = sea0[i * 3 + 2]; seaP.array[i * 3 + 1] = (Math.sin(x * 0.55 + t) * 0.5 + Math.sin(z * 0.8 - t * 0.8 + x * 0.3) * 0.5) * 0.05; } seaP.needsUpdate = true; };
wave(0);
const pads = [];
const island = (x, z, r, h, k) => {
  const g = group(uam, x, 0, z), geo = new THREE.PlaneGeometry(r * 2.4, r * 2.4, 60, 60).rotateX(-Math.PI / 2).toNonIndexed(), p = geo.attributes.position, col = [];
  const H = (x, z) => {
    const a = Math.atan2(z, x), d = Math.hypot(x, z) / (r * (0.82 + 0.13 * Math.sin(a * 3 + k) + 0.08 * Math.sin(a * 5 + k * 2)));
    const n = 0.72 + 0.28 * Math.sin(x * 1.3 + k * 3) * Math.cos(z * 1.1 + k), e = (1 - d * d) * h * n + 0.15, c = Math.hypot(x, z);
    return THREE.MathUtils.lerp(h * 0.62, e > 0.12 ? e : Math.max(0.12 + (e - 0.12) * 0.3, -0.5), clamp((c - 1.25) / 0.9)); // 가운데는 착륙장용 평지
  };
  for (let i = 0; i < p.count; i++) p.setY(i, H(p.getX(i), p.getZ(i)));
  const C = new THREE.Color(), G = new THREE.Color(0x4c6a3a), K = new THREE.Color(0x6d6a55);
  for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 / h; C.set(0xb9a57d).lerp(G, ramp(y, 0.09, 0.24)).lerp(K, ramp(y, 0.66, 0.8)).offsetHSL(0, 0, (rnd() - 0.5) * 0.04); for (let j = 0; j < 3; j++) col.push(C.r, C.g, C.b); }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  add(g, geo, mat(0xffffff, 0.95, 0, { vertexColors: true, flatShading: true }));
  const y = h * 0.62; cyl(g, 1.05, 0.12, M.concrete, 0, y + 0.06, 0, 40);
  const ring = add(g, new THREE.TorusGeometry(0.8, 0.035, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffb070 }), 0, y + 0.13, 0); ring.rotation.x = Math.PI / 2; ring.castShadow = false;
  logo(g, "mark", 1.3, 0, y + 0.128, 0, -Math.PI / 2);
  const pt = new THREE.Vector3(x, y + 0.13, z); pads.push(pt); return g;
};
island(-9, 3, 5.2, 2.3, 1); island(5, -5, 4.2, 1.9, 2.4); island(12, 5, 3.6, 1.5, 4.1); island(-4, -13, 3.8, 1.8, 5.3); island(20, -9, 3.4, 1.6, 0.4);
const route = (a, b) => { const m = a.clone().lerp(b, 0.5); m.y = Math.max(a.y, b.y) + 5.2; return new THREE.QuadraticBezierCurve3(a, m, b); };
const routes = [route(pads[0], pads[1]), route(pads[1], pads[2]), route(pads[0], pads[3]), route(pads[1], pads[4])];
for (const r of routes) uam.add(new THREE.Mesh(new THREE.TubeGeometry(r, 60, 0.025, 6), new THREE.MeshBasicMaterial({ color: 0xffb070, transparent: true, opacity: 0.45 })));
const drone = () => {
  const g = group(uam), rot = []; g.scale.setScalar(1.7);
  add(g, new THREE.CapsuleGeometry(0.3, 0.45, 6, 16).rotateX(Math.PI / 2), M.white, 0, 0.72, 0); box(g, 0.3, 0.1, 0.5, M.red, 0, 0.98, 0);
  for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * Math.PI / 3, x = Math.cos(a), z = Math.sin(a);
    const arm = box(g, 1.0, 0.06, 0.08, M.dark, x * 0.6, 0.78, z * 0.6); arm.rotation.y = -a; cyl(g, 0.07, 0.16, M.steel, x * 1.1, 0.85, z * 1.1, 12);
    const r = group(g, x * 1.1, 0.95, z * 1.1); box(r, 0.86, 0.012, 0.06, M.black);
    const disc = add(r, new THREE.CircleGeometry(0.44, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.09, side: THREE.DoubleSide, depthWrite: false })); disc.castShadow = false; rot.push(r);
  }
  for (const s of [-1, 1]) { box(g, 0.04, 0.04, 0.9, M.dark, s * 0.42, 0.02, 0); for (const q of [-1, 1]) box(g, 0.04, 0.55, 0.04, M.dark, s * 0.38, 0.28, q * 0.25); }
  const cargo = box(g, 0.5, 0.36, 0.5, mat(0xb58a56, 0.9), 0, 0.28, 0);
  logo(cargo, "plate", 0.48, 0, 0, 0.252); logo(cargo, "plate", 0.48, 0, 0, -0.252, 0, Math.PI);
  for (const s of [-1, 1]) { logo(cargo, "plate", 0.48, s * 0.252, 0, 0, 0, s * Math.PI / 2); logo(g, "clear", 0.72, s * 0.302, 0.74, 0, 0, s * Math.PI / 2); logo(g, "mark", 0.4, 0, 0.72, s * 0.53, 0, s < 0 ? Math.PI : 0); }
  return { g, rot, cargo };
};
const drones = [drone(), drone()];
const battOld = box(uam, 0.5, 0.26, 0.7, M.dark), battNew = box(uam, 0.5, 0.26, 0.7, mat(0xffa04a, 0.5, 0.1, { emissive: 0xff8a30, emissiveIntensity: 0.9 }));

/* ---------- 4. 전동기: 12슬롯 10극 표면부착형 (일반적인 예시 치수) ---------- */
const mo = group(scene, X.motor, 4.9, 0);
const RB = 2.4, RS = 3.38, RO = 4, TW = 0.36, D2R = Math.PI / 180, LZ = 2.6;
const pol = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const loc = (rad, y, a) => [rad * Math.cos(a) - y * Math.sin(a), rad * Math.sin(a) + y * Math.cos(a)];
const bore = (path) => { // 고정자 안쪽 윤곽(치 + 슬롯)
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = i * 30 * D2R, n = a + 30 * D2R;
    for (let k = 0; k <= 6; k++) pts.push(pol(RB, a + (-12.5 + (25 * k) / 6) * D2R));
    pts.push(pol(RB + 0.14, a + 12.5 * D2R), loc(RB + 0.3, TW, a), loc(RS, TW, a));
    const a0 = a + Math.asin(TW / RS), a1 = n - Math.asin(TW / RS); for (let k = 1; k < 5; k++) pts.push(pol(RS + 0.05, a0 + ((a1 - a0) * k) / 5));
    pts.push(loc(RS, -TW, n), loc(RB + 0.3, -TW, n), pol(RB + 0.14, n - 12.5 * D2R));
  }
  pts.forEach((p, i) => (i ? path.lineTo(...p) : path.moveTo(...p))); path.closePath?.(); return path;
};
const solid = group(mo), stator = group(solid), rotor = group(solid);
const ext = (s, d, z) => new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 64 }).translate(0, 0, z);
const sShape = new THREE.Shape(); sShape.absarc(0, 0, RO, 0, Math.PI * 2); sShape.holes.push(bore(new THREE.Path()));
const lam = mat(0x8f9296, 0.42, 0.75);
add(stator, ext(sShape, LZ, -LZ / 2), lam);
{ // 치마다 감은 집중권 코일
  const rr = (s, w, h, r) => { s.moveTo(-w + r, -h); s.lineTo(w - r, -h); s.absarc(w - r, -h + r, r, -Math.PI / 2, 0); s.lineTo(w, h - r); s.absarc(w - r, h - r, r, 0, Math.PI / 2); s.lineTo(-w + r, h); s.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI); s.lineTo(-w, -h + r); s.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5); return s; };
  const s = rr(new THREE.Shape(), TW + 0.24, LZ / 2 + 0.3, 0.26); s.holes.push(rr(new THREE.Path(), TW + 0.02, LZ / 2 + 0.05, 0.06));
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.075, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 6 });
  const coils = new THREE.InstancedMesh(g, M.copper, 12 * 6); coils.castShadow = coils.receiveShadow = true;
  const m = new THREE.Matrix4(), T = new THREE.Vector3(), R = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i < 12; i++) for (let k = 0; k < 6; k++) { const a = i * 30 * D2R; R.set(Math.cos(a), Math.sin(a), 0); T.set(Math.sin(a), -Math.cos(a), 0); m.makeBasis(T, Z, R); m.setPosition(R.clone().multiplyScalar(RB + 0.36 + k * 0.1)); coils.setMatrixAt(i * 6 + k, m); }
  stator.add(coils);
}
const annulus = (r0, r1, a0, a1) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, a0, a1, false); s.absarc(0, 0, r0, a1, a0, true); return s; };
{ const s = new THREE.Shape(); s.absarc(0, 0, 2.06, 0, Math.PI * 2); const h = new THREE.Path(); h.absarc(0, 0, 0.5, 0, Math.PI * 2); s.holes.push(h); add(rotor, ext(s, LZ, -LZ / 2), mat(0x6f7276, 0.45, 0.75)); }
for (let i = 0; i < 10; i++) add(rotor, ext(annulus(2.06, 2.31, (i * 36 - 15.5) * D2R, (i * 36 + 15.5) * D2R), LZ, -LZ / 2), i % 2 ? M.red : mat(0xd9d5ca, 0.4, 0.4));
cyl(rotor, 0.5, LZ + 2.6, M.steel, 0, 0, 0, 40).rotation.x = Math.PI / 2;
logo(rotor, "mark", 0.94, 0, 0, LZ / 2 + 1.305);
add(stator, new THREE.CylinderGeometry(RO + 0.015, RO + 0.015, 0.62 * LS, 32, 1, true, 0.52, 0.765 * LS).rotateX(-Math.PI / 2), logoMat.plate).castShadow = false;

// 자속 개념도: 해석 결과가 아니라 극 · 슬롯 배치만 맞춘 그림
const fluxMat = new THREE.ShaderMaterial({
  uniforms: { rot: { value: 0 }, op: { value: 0 } }, transparent: true, depthWrite: false,
  vertexShader: "varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: `varying vec2 p;uniform float rot,op;
  vec3 ramp(float x){x=clamp(x,0.,1.);vec3 a=vec3(.02,.10,.42),b=vec3(.0,.55,.62),c=vec3(.98,.80,.18),d=vec3(.80,.03,.03);return x<.4?mix(a,b,x/.4):x<.72?mix(b,c,(x-.4)/.32):mix(c,d,(x-.72)/.28);}
  void main(){float r=length(p),a=atan(p.y,p.x);if(r<.52||r>4.)discard;
    float seg=radians(30.),c=floor(a/seg+.5)*seg,l=r*sin(a-c),f=5.*(a-rot),fc=5.*(c-rot);float b;
    if(r<2.06)b=.16+.62*abs(sin(f))*smoothstep(1.,2.,r);
    else if(r<2.31){float m=abs(fract((a-rot)/radians(36.)+.5)-.5)*36.;if(m>15.5)discard;b=.62+.1*cos(f*2.);}
    else if(r<2.4)discard;
    else if(r<3.38){bool shoe=r<2.62&&abs(a-c)<radians(12.5);if(abs(l)>.36&&!shoe)discard;b=.14+.80*abs(cos(fc))+(shoe?.1*abs(l)/.6:0.);}
    else b=.12+.70*abs(sin(f))*(1.-.35*(r-3.38)/.62);
    float A=cos(f)*(r<2.31?pow(r/2.31,2.):pow(max(0.,(4.02-r)/1.71),.7));float w=fwidth(A*7.)+1e-4;float line=1.-smoothstep(0.,1.4*w,abs(fract(A*7.)-.5)*1.);
    vec3 k=mix(ramp(b),vec3(.03),line*.55);gl_FragColor=vec4(k,op);
    #include <colorspace_fragment>
  }`,
});
const flux = new THREE.Mesh(new THREE.PlaneGeometry(8.1, 8.1), fluxMat); flux.position.z = LZ / 2 + 0.36; flux.renderOrder = 2; mo.add(flux);

// 손그림 종이
const sketch = canvasTex(1024, 1024, (g, w) => {
  g.fillStyle = "#f6f2e7"; g.fillRect(0, 0, w, w); g.strokeStyle = "rgba(60,90,130,.13)"; g.lineWidth = 1.5; for (let i = 0; i < w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, w); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
  seed = 5; const S = w / 10, c = w / 2, J = () => (rnd() - 0.5) * 3.2;
  const stroke = (pts, close) => { g.strokeStyle = "rgba(38,36,34,.82)"; g.lineCap = g.lineJoin = "round"; for (let n = 0; n < 2; n++) { g.lineWidth = 3.4 - n * 1.4; g.beginPath(); pts.forEach(([x, y], i) => { const q = [c + x * S + J(), c - y * S + J()]; i ? g.lineTo(...q) : g.moveTo(...q); }); if (close) g.closePath(); g.stroke(); } };
  const circ = (r) => stroke(Array.from({ length: 73 }, (_, i) => pol(r * (1 + 0.004 * Math.sin(i * 0.6)), i * 5 * D2R)));
  circ(RO); circ(2.06); circ(0.5); const pts = []; bore({ moveTo: (x, y) => pts.push([x, y]), lineTo: (x, y) => pts.push([x, y]) }); stroke(pts, true);
  for (let i = 0; i < 10; i++) { const a = (i * 36 - 15.5) * D2R, b = (i * 36 + 15.5) * D2R; stroke([pol(2.06, a), pol(2.31, a), pol(2.31, (a + b) / 2), pol(2.31, b), pol(2.06, b)]); }
  g.fillStyle = "rgba(179,18,27,.9)"; g.font = "600 34px 'Segoe Print','Comic Sans MS',cursive"; g.textAlign = "center";
  for (let i = 0; i < 10; i++) { const [x, y] = pol(1.7, i * 36 * D2R); g.fillText(i % 2 ? "N" : "S", c + x * S, c - y * S + 12); }
  g.textAlign = "left"; g.fillStyle = "rgba(38,36,34,.8)"; g.fillText("12 slot / 10 pole", 40, 70);
});
const paperMat = new THREE.MeshBasicMaterial({ map: sketch, transparent: true, color: 0xd8d4cc });
const paper = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), paperMat); mo.add(paper);
const paperLogo = logo(paper, "clear", 2.6, 3.4, -4.55, 0.01); paperLogo.material = logoMat.clear.clone();

/* ---------- 5. IH 밥솥: 앞에서부터 잘라 단면을 보임. 단위 mm, 자속 · 발열 · 대류는 개념도 ---------- */
const IS = 0.04, ih = group(scene, X.ih, 49.5 * IS, 0); ih.scale.setScalar(IS);
renderer.localClippingEnabled = true;
const cutP = new THREE.Plane(new THREE.Vector3(0, 0, -1), 99);
const cutM = (c, ro, me, o = {}) => mat(c, ro, me, { side: THREE.DoubleSide, clippingPlanes: [cutP], clipShadows: true, ...o });
const lathe = (pts, m, y = 0) => add(ih, new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 96), m, 0, y, 0);
// 겉모양: 모서리가 둥근 사각 몸체 (|x|^3.4 + |z|^3.4 = R^3.4). 단면 셰이더의 Rb · lidY 와 같은 식
const SQ = 3.4, Rb = (y) => 142 - 4 * ((y - 50) / 100) ** 2 - 14 * clamp((-25 - y) / 20) ** 2, lidY = (s) => 154 + 44 * Math.max(0, 1 - s ** SQ) ** 0.42;
const skin = (a, R) => { const x = Math.sin(a), z = Math.cos(a), k = R / (Math.abs(x) ** SQ + Math.abs(z) ** SQ) ** (1 / SQ); return [x * k, z * k]; };
const loft = (rows, m, a0 = -Math.PI, a1 = Math.PI, n = 144) => { // [반지름, 높이] 윤곽을 이어 만든 면
  const p = [], uv = [], ix = [];
  rows.forEach(([R, y], j) => { for (let i = 0; i <= n; i++) { const [x, z] = skin(a0 + ((a1 - a0) * i) / n, R); p.push(x, y, z); uv.push(i / n, j / (rows.length - 1)); if (j && i) { const a = j * (n + 1) + i, b = a - n - 1; ix.push(b - 1, b, a, b - 1, a, a - 1); } } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  return add(ih, g, m);
};
const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n));
const lidRow = (o = 0) => (q) => { const k = Math.abs(Math.sin(q)); return [139 * k + o, lidY(k) + o]; };
const gloss = (c, ro, me) => new THREE.MeshPhysicalMaterial({ color: c, roughness: ro, metalness: me, clearcoat: 1, clearcoatRoughness: 0.12, side: THREE.DoubleSide, clippingPlanes: [cutP], clipShadows: true });
const shell = gloss(0xe6e3dc, 0.38, 0.12), glass = gloss(0x0d0d0e, 0.16, 0.2), chrome = cutM(0xc9ccd0, 0.2, 0.95), inner = cutM(0x2a2926, 0.8, 0.1);
loft([[0, -45], ...span(-45, -25, 8, (y) => [Rb(y), y]), ...span(-20, 149, 24, (y) => [Rb(y), y])], shell);
loft([[0, -40], [Rb(-40) - 5, -40], ...span(-25, 149, 8, (y) => [Rb(y) - 5, y])], inner);
loft([[139, 148.5], [140.6, 149.5], [140.6, 153], [139, 154]], chrome);
const lid0 = ih.children.length; // 여기부터 손잡이까지가 뚜껑
loft(span(Math.PI / 2, 0, 40, lidRow()), shell); loft([[139, 154], [133, 159], [0, 159]], inner);
loft(span(0.98, 0, 20, lidRow(0.7)), glass); loft([[116.2, lidY(0.832) + 0.2], [115.4, lidY(0.827) + 1.6], [113.6, lidY(0.818) + 1]], chrome);
{ // 뚜껑 손잡이 · 증기 배출구
  const h = new THREE.CatmullRomCurve3([[-62, 197, 44], [-50, 211, 46], [0, 215, 48], [50, 211, 46], [62, 197, 44]].map((q) => new THREE.Vector3(...q)));
  add(ih, new THREE.TubeGeometry(h, 40, 7.5, 14), chrome); add(ih, new THREE.TubeGeometry(h, 40, 7.9, 14).scale(0.8, 1, 1).translate(0, 0.8, 0.4), glass);
  add(ih, new THREE.CylinderGeometry(24, 27, 9, 40), glass, 0, 202, -62); add(ih, new THREE.CylinderGeometry(24.6, 24.6, 1.6, 40), chrome, 0, 206, -62);
  add(ih, new THREE.CylinderGeometry(10, 12, 13, 28), chrome, 0, 211, -62); add(ih, new THREE.SphereGeometry(4, 16, 10), cutM(0xb3121b, 0.45, 0.1), 0, 218, -62);
}
const lid = new THREE.Group(); lid.position.set(0, 152, -132);
for (const o of ih.children.slice(lid0)) { o.position.sub(lid.position); lid.add(o); }
ih.add(lid);
for (const x of [-88, 88]) for (const z of [-88, 88]) add(ih, new THREE.CylinderGeometry(11, 9, 5, 20), inner, x, -47, z);
{ // 솥 둘레 윗면
  const g = new THREE.Shape(span(0, 2 * Math.PI, 96, (a) => new THREE.Vector2(...skin(a, 138)))); g.holes.push(new THREE.Path().absarc(0, 0, 108, 0, 2 * Math.PI, true));
  add(ih, new THREE.ShapeGeometry(g, 64).rotateX(-Math.PI / 2), glass, 0, 146, 0);
}
// 앞면 조작부: 검은 유리 + LCD + 버튼 + 연구실 로고
const paint = (w, h, draw) => { const t = canvasTex(w, h, draw), m = gloss(0xffffff, 0.2, 0); m.map = t; m.transparent = true; return m; };
const face = paint(1400, 760, (g, w, h) => {
  const rr = (x, y, a, b, q) => { g.beginPath(); g.roundRect(x, y, a, b, q); };
  rr(4, 4, w - 8, h - 8, 90); g.fillStyle = "#c9ccd0"; g.fill(); rr(14, 14, w - 28, h - 28, 82); g.fillStyle = "#0e0e10"; g.fill();
  rr(370, 70, 660, 330, 26); g.fillStyle = "#0b2a33"; g.fill(); g.strokeStyle = "#2b4a52"; g.lineWidth = 4; g.stroke();
  g.fillStyle = "#a9f1ff"; g.textAlign = "center"; g.font = "700 190px 'Segoe UI',sans-serif"; g.fillText("18:30", 700, 320);
  g.font = "600 46px 'Malgun Gothic','Noto Sans KR',sans-serif"; g.fillText("백미", 480, 134); g.fillText("IH", 700, 134); g.fillText("보온", 920, 134);
  const btn = (x, y, r, ko, en, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = c; g.lineWidth = 6; g.stroke(); g.fillStyle = "#f1eee6"; g.font = `700 ${r * 0.52}px 'Malgun Gothic','Noto Sans KR',sans-serif`; g.fillText(ko, x, y + r * 0.08); g.font = `600 ${r * 0.3}px 'Segoe UI',sans-serif`; g.fillText(en, x, y + r * 0.5); };
  btn(200, 160, 74, "메뉴", "MENU", "#6b6d70"); btn(200, 340, 74, "예약", "TIMER", "#6b6d70"); btn(1200, 160, 74, "보온", "WARM", "#6b6d70"); btn(1200, 340, 74, "취소", "CANCEL", "#6b6d70");
  btn(700, 560, 116, "취사", "COOK", "#ff5a36");
});
loft(span(66, 140, 14, (y) => [Rb(y) + 0.9, y]), face, -0.56, 0.56, 48);
const badge = gloss(0xffffff, 0.3, 0); badge.map = logoTex.full; badge.transparent = true; badge.alphaTest = 0.3;
loft(span(5, 38, 8, (y) => [Rb(y) + 0.9, y]), badge, -0.48, 0.48, 48);
const potArc = (a, b) => Array.from({ length: 21 }, (_, i) => { const q = (i / 20) * Math.PI / 2; return [80 + a * Math.sin(q), 55 - b * Math.cos(q)]; });
const potM = cutM(0x9a9c9f, 0.36, 0.8);
lathe([[0, 0], ...potArc(29, 55), [109, 145], [104, 145], ...potArc(24, 50).reverse(), [0, 5]], potM);
const ihWire = [...Array.from({ length: 9 }, (_, i) => [25 + i * 3.7, -9]), ...Array.from({ length: 8 }, (_, i) => { const q = 0.36 + i * 0.075; return [80 + 38 * Math.sin(q), 55 - 64 * Math.cos(q)]; })];
const ihCu = cutM(0xc8743a, 0.32, 0.9);
for (const [r, y] of ihWire) add(ih, new THREE.TorusGeometry(r, 1.35, 8, 80).rotateX(Math.PI / 2), ihCu, 0, y, 0);
const mfcs = [Math.PI, Math.PI / 3, -Math.PI / 3].map((a) => { const g = group(ih); g.rotation.y = a; return box(g, 44, 7, 14, cutM(0x55545a, 0.7, 0.1), 41, -17, 0); });
const surf = add(ih, new THREE.RingGeometry(0.01, 103.5, 72, 26).rotateX(-Math.PI / 2), cutM(0xcfdfe4, 0.2, 0), 0, 100, 0); surf.castShadow = false;
// 끓는 모습: 가운데가 솟고 거품과 쌀알이 가장자리로 밀려남 (개념도)
const boilY = (x, z, t, b) => { const q = Math.hypot(x, z); return b * (1 - (q / 104) ** 4) * (10 * Math.exp(-((q / 34) ** 2)) * (1 + 0.3 * Math.sin(t * 5)) + 2.2 * Math.sin(q * 0.2 - t * 7) + 2.6 * Math.sin(x * 0.19 + t * 5) * Math.sin(z * 0.17 - t * 4.3)); };
const inst = (geo, m, n) => { const o = new THREE.InstancedMesh(geo, m, n); o.frustumCulled = false; ih.add(o); return o; };
const bubbles = inst(new THREE.SphereGeometry(1, 14, 10), cutM(0xfffaf0, 0.04, 0, { transparent: true, opacity: 0.42, depthWrite: false, envMapIntensity: 2.4 }), 420);
const floats = inst(new THREE.SphereGeometry(1, 8, 6).scale(3.6, 1.4, 1.5), cutM(0xf6f1e2, 0.5, 0), 110);
const drift = Array.from({ length: 420 }, () => [rnd(), rnd() * 6.283, rnd(), 0.35 + rnd() * 0.5]);
const puffT = canvasTex(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(255,255,255,.8)"); q.addColorStop(0.5, "rgba(255,255,255,.25)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const steam = Array.from({ length: 24 }, () => { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0 })); ih.add(o); return o; });
const im = new THREE.Object3D(), milk = [new THREE.Color(0xcfdfe4), new THREE.Color(0xb9ab8a)];
const boil = (t, b, open) => {
  const P = surf.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, boilY(P.getX(i), P.getZ(i), t, b));
  P.needsUpdate = true; surf.geometry.computeVertexNormals(); surf.material.color.lerpColors(...milk, b);
  drift.forEach(([a, f, c, w], i) => {
    const k = (t * w + a) % 1, q = Math.min(98, 74 * Math.sqrt((i * 0.618) % 1) + 34 * k), x = q * Math.sin(f), z = q * Math.cos(f), y = 100 + boilY(x, z, t, b);
    im.rotation.set(0, 0, 0); im.position.set(x, y, z); im.scale.setScalar(b * (1.4 + 5.6 * c * c * a + 1.6 * a) * (k > 0.93 ? 0.001 : Math.min(1, k * 3))).multiply(v3.set(1, 0.7, 1)); im.updateMatrix(); bubbles.setMatrixAt(i, im.matrix);
    if (i < floats.count) { const k2 = (t * w * 0.45 + c) % 1, q2 = 10 + 88 * k2, g = f + 2.4; im.position.set(q2 * Math.sin(g), 0, q2 * Math.cos(g)); im.position.y = 100.6 + boilY(im.position.x, im.position.z, t, b); im.rotation.y = g + a * 6; im.scale.setScalar(Math.max(0.001, b * Math.min(1, k2 * 5, (1 - k2) * 5))); im.updateMatrix(); floats.setMatrixAt(i, im.matrix); }
  });
  bubbles.instanceMatrix.needsUpdate = floats.instanceMatrix.needsUpdate = true;
  steam.forEach((o, i) => { const [a, f, c, w] = drift[i], k = (t * w * 0.35 + i / 24) % 1, q = 70 * Math.sqrt(c); o.visible = open > 0; o.position.set(q * Math.sin(f) + 26 * Math.sin(t * 0.6 + a * 6) * k, 108 + 210 * k, q * Math.cos(f) - 40 * k); o.scale.setScalar(55 + 120 * k); o.material.opacity = open * 0.3 * Math.sin(k * Math.PI); });
};
const v3 = new THREE.Vector3();
const ihMat = new THREE.ShaderMaterial({
  uniforms: { cut: { value: 144 }, em: { value: 0 }, heat: { value: 0 }, conv: { value: 0 }, t: { value: 0 }, wire: { value: ihWire.map(([a, b]) => new THREE.Vector2(a, b)) } },
  transparent: true, vertexShader: "varying vec2 p;void main(){p=position.xy+vec2(0.,80.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader: `varying vec2 p;uniform float cut,em,heat,conv,t;uniform vec2 wire[17];
  float R(float y,float a,float b){float k=clamp((55.-y)/b,0.,1.);return 80.+a*sqrt(1.-k*k);}
  vec3 hot(float x){x=clamp(x,0.,1.);vec3 a=vec3(.62,.63,.65),b=vec3(1.,.72,.25),c=vec3(.92,.16,.05);return x<.4?mix(a,b,x/.4):mix(b,c,(x-.4)/.6);}
  void main(){float r=length(vec2(p.x,cut)),y=p.y;vec2 q=vec2(r,y);
    vec3 c;float al=1.,rr=pow(pow(abs(p.x),3.4)+pow(abs(cut),3.4),1./3.4),k=(y-50.)/100.,b=clamp((-25.-y)/20.,0.,1.),Rb=142.-4.*k*k-14.*b*b,lid=44.*pow(max(0.,1.-pow(min(rr/139.,1.),3.4)),.42);
    if(rr>Rb||y<-45.)discard;
    if(y>=154.){if(rr>139.||y>154.+lid)discard;c=y<159.||y>149.+lid||rr>133.?vec3(.80,.78,.73):vec3(.20,.19,.18);}
    else if(y>150.)discard;
    else if(rr>Rb-5.||y<-40.)c=vec3(.80,.78,.73);
    else{
      bool o=y>0.&&y<145.&&r<R(y,29.,55.),n=y>5.&&r<R(y,24.,50.);
      if(o&&!n){float g=exp(-pow((r-45.)/21.,2.))*step(y,12.)+.42*exp(-pow(length(q-vec2(94.,8.))/15.,2.))+.08;c=hot(g*heat);}
      else if(o){if(y>100.)discard;
        float d=min(y-5.,R(y,24.,50.)-r),h=.9*heat*exp(-d/9.)*(1.-.7*smoothstep(60.,95.,r))+.8*conv*(1.-smoothstep(12.,mix(56.,34.,clamp(y/60.,0.,1.)),r+4.*sin(y*.09-t*2.)));
        c=mix(vec3(.05,.17,.30),vec3(.96,.55,.22),clamp(h,0.,.85))+.05*conv*heat;}
      else{float dw=1e3,A=0.;for(int i=0;i<17;i++){vec2 w=wire[i];dw=min(dw,length(q-w));
          vec2 m=i<9?vec2(w.x,-w.y):w+2.*(9.)*normalize(vec2(80.,55.)-w);A+=log(length(q-m)/max(length(q-w),1.));}
        if(dw<1.35)c=vec3(.95,.55,.25);
        else if(p.x<0.&&cut<7.&&r>19.&&r<63.&&y<-13.5&&y>-20.5)c=vec3(.42,.42,.46);
        else{if(em<.01)discard;float v=A*1.5*r*r/(r*r+500.),w=fwidth(v)+1e-4,l=(1.-smoothstep(.4*w,1.6*w,abs(fract(v)-.5)))*(1.-smoothstep(.35,.7,w));
          c=vec3(.35,.85,.95);al=l*em*(.45+.55*abs(sin(t*2.2)));if(al<.01)discard;}}
    }
    gl_FragColor=vec4(c,al);
    #include <colorspace_fragment>
  }`,
});
const ihCap = new THREE.Mesh(new THREE.PlaneGeometry(290, 270), ihMat); ihCap.position.y = 80; ih.add(ihCap);
// 분리해서 보여줄 단면 세 장: 뒤에서부터 전자장, 열, 대류. 흐름 선이 셋을 이음
const SD = 185, split = [-1, 0, 1].map((k) => { const o = new THREE.Mesh(ihCap.geometry, ihMat.clone()); o.position.y = 80; o.userData.k = k; ih.add(o); return o; });
const links = [-45, 45].map((x) => tube(ih, [[x, 4, -SD], [x, 4, 0], [x, 4, SD]], 2, 7, 40));
// 쌀알: 가마솥처럼 가운데로 올라와 벽을 따라 내려가는 순환 (단면 바로 앞에 표시)
const grains = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6).scale(2.6, 1.05, 1.05), mat(0xf6f1e2, 0.5), 150), grainP = Array.from({ length: 150 }, () => [Math.sqrt(rnd()) * 0.92 + 0.08, rnd() * 6.283, 0.8 + rnd() * 0.4]);
grains.frustumCulled = false; ih.add(grains);
const gm = new THREE.Object3D();
const stir = (t) => { grainP.forEach(([a, f, w], i) => { const q = f - t * w * (1.25 - 0.5 * a), s = i % 2 ? 1 : -1; gm.position.set(s * (54 + a * 42 * Math.cos(q)), 52 + a * 41 * Math.sin(q), 1.6); gm.rotation.z = s * (q + Math.PI / 2); gm.updateMatrix(); grains.setMatrixAt(i, gm.matrix); }); grains.instanceMatrix.needsUpdate = true; };

// 연말 장식: 이 날짜부터는 불러오지 않음. 주소에 ?xmas=on / ?xmas=off 를 붙이면 미리 보기
const XMAS_END = "2027-02-01T00:00:00+09:00", xq = new URLSearchParams(location.search).get("xmas");
let xmas = null;
if (xq === "on" || (xq !== "off" && Date.now() < Date.parse(XMAS_END)))
  import("./xmas.js").then((m) => { xmas = m.default({ THREE, scene, camera, pv, uam, sst, X, drones, M, mat, add, box, cyl, group, logo, tube, glow, canvasTex, ramp }); layout(); }).catch((e) => console.warn("xmas", e));

/* ---------- 라벨 등록 ---------- */
const prog = {};
const inS = (k, a, b) => () => cur === k && prog[k] > a && prog[k] < b;
label(joint, [-0.75, 0, 0], "4번 모듈 뒤 단선", "Break after module 4", inS("pv", 0.3, 0.98), true);
label(rsd, [0, 2.5, 0], "전력 차단", "Power shut down", inS("pv", 0.66, 0.99));
label(sst, [-9, 14.8, -27], "HVDC 송전", "HVDC transmission", inS("sst", 0.06, 0.46));
label(sst, [-2.2, 8.1, -6], "MVDC 배전", "MVDC distribution", inS("sst", 0.06, 0.46));
label(sst, [6.6, 3.5, -4], "LVDC 충전 · 저장", "LVDC charging, storage", inS("sst", 0.06, 0.46));
label(sst, [0.5, 6.7, 0], "반도체변압기(SST)", "Solid-state transformer", inS("sst", 0.1, 0.5), true);
label(dab, [-1.9, 3.55, 1], "1차측 브리지", "Primary bridge", inS("sst", 0.66, 1.01));
label(dab, [1.9, 3.55, 1], "2차측 브리지", "Secondary bridge", inS("sst", 0.66, 1.01));
label(dabF, [-0.2, 3.15, 0.5], "구동 · 제어 보드", "Driver and control board", inS("sst", 0.84, 1.01));
label(dabT, [0, -0.52, 0.9], "코어 삽입형 고주파 변압기", "Insert-core HFT", inS("sst", 0.84, 1.01));
label(dab, [0, -0.35, 1.2], "DAB 셀", "DAB cell", inS("sst", 0.52, 1.01), true);
label(part.cap, [0, 0.5, 0], "입력 커패시터", "Input capacitor", inS("dc", 0.62, 0.99));
label(part.fet, [0, 0.62, 0], "1차측 스위치", "Primary switches", inS("dc", 0.62, 0.99));
label(tr.body, [0, -0.45, 0.5], "고주파 변압기", "High-frequency transformer", inS("dc", 0.66, 0.99));
label(part.sr, [0, -0.1, 1.0], "동기정류기", "Synchronous rectifier", inS("dc", 0.7, 0.99));
label(part.ind, [0.1, 0.5, 0], "출력 인덕터", "Output inductor", inS("dc", 0.74, 0.99));
label(battNew, [0, 0.5, 0], "배터리 교환", "Battery swap", () => cur === "uam" && prog.uam > 0.1 && battNew.visible);
label(stator, [-3.2, 3.4, 1.5], "고정자와 권선", "Stator and windings", inS("motor", 0.5, 0.7));
label(rotor, [0, 2.8, 1.3], "회전자와 영구자석", "Rotor and magnets", inS("motor", 0.5, 0.7));
label(mo, [0, -4.5, 1.6], "자속 분포 개념도", "Flux illustration", inS("motor", 0.84, 1.01));

label(ih, [104, 14, 0], "IH 코일", "IH coil", inS("ih", 0.14, 0.37));
label(ih, [-41, -30, 0], "페라이트", "Ferrite", inS("ih", 0.14, 0.37));
label(ih, [-104, -28, 0], "전자장", "Magnetic field", inS("ih", 0.17, 0.37));
label(ih, [0, -2, 0], "열", "Heat", inS("ih", 0.23, 0.37));
label(ih, [0, 112, 0], "대류", "Convection", inS("ih", 0.29, 0.37));
label(split[0], [0, 136, 0], "전자장", "Magnetic field", inS("ih", 0.43, 0.61));
label(split[1], [0, 136, 0], "열", "Heat", inS("ih", 0.43, 0.61));
label(split[2], [0, 136, 0], "대류", "Convection", inS("ih", 0.43, 0.61));
label(ih, [0, -66, 0], "전자장-열-대류 연동해석", "Coupled field-heat-flow analysis", inS("ih", 0.66, 0.77), true);

/* ---------- 카메라 경로: [구간, 구간 안 위치, 카메라, 바라보는 점] ---------- */
const at = (k, p) => [X[k] + p[0], p[1], p[2]];
const keys = [
  ["hero", 0, "pv", [-25, 12, 30], [11, 0.5, -5]], ["hero", 1, "pv", [-15, 7, 24], [3, 1.5, 0]],
  ["pv", 0, "pv", [-7, 5, 17], [0.5, 1.4, 0]], ["pv", 0.45, "pv", [4.5, 3.6, 14], [3.0, 1, 1.4]], ["pv", 1, "pv", [10, 5.4, 18], [6.6, 1.3, 0.6]],
  ["sst", 0, "dab", [-13, 10, 31], [0.6, 5.2, -5]], ["sst", 0.3, "dab", [-3, 8.6, 32], [0.6, 5.4, -4]], ["sst", 0.5, "dab", [3, 5, 17], [0.5, 3.6, 0]], ["sst", 0.68, "dab", [-6.5, 5.4, 20], [0.5, 2.9, 7.6]], ["sst", 0.86, "dab", [-3, 6.4, 23.6], [0.6, 4, 7.6]], ["sst", 1, "dab", [4, 6.6, 23.4], [0.6, 4, 7.6]],
  ["dc", 0, "dc", [-10, 5.5, 20], [0, 3.4, 0]], ["dc", 0.28, "dc", [-3, 4.6, 12], [0, 3.6, 1.5]], ["dc", 0.62, "dc", [-4.6, 9.4, 16.6], [0.2, 4.7, 6]], ["dc", 1, "dc", [3.6, 8.8, 17], [0.2, 4.7, 6]],
  ["uam", 0, "uam", [-26, 12, 31], [-2, 1, -2]], ["uam", 0.45, "uam", [-19, 7, 21], [-7, 2, 0]], ["uam", 1, "uam", [6, 9, 27], [3, 1.6, -3]],
  ["motor", 0, "motor", [0, 5.2, 21], [0, 4.9, 0]], ["motor", 0.18, "motor", [0, 5.2, 18.5], [0, 4.9, 0]], ["motor", 0.58, "motor", [12, 8.4, 17], [0, 4.6, 1.6]], ["motor", 0.84, "motor", [2.5, 5.8, 18.5], [0, 4.8, 0]], ["motor", 1, "motor", [-1.5, 5.4, 18.5], [0, 4.8, 0]],
  ["ih", 0, "ih", [-9, 13, 25.5], [0.7, 4.9, 0]], ["ih", 0.14, "ih", [-6, 7.5, 23], [0.4, 5, 0]], ["ih", 0.35, "ih", [0.6, 6, 23], [0.6, 5, 0]],
  ["ih", 0.47, "ih", [-34, 12.5, 25], [0.4, 5, 0]], ["ih", 0.58, "ih", [-32, 13.5, 27], [0.4, 5, 0]], ["ih", 0.68, "ih", [1, 6.4, 23], [0.6, 5.2, 0]], ["ih", 0.77, "ih", [2.6, 7.5, 23], [0.6, 5.2, 0]],
  ["ih", 0.9, "ih", [-3.4, 26, 13.6], [0.1, 6.6, -0.4]], ["ih", 1, "ih", [2, 25, 13], [0.1, 6.6, -0.4]],
].map(([s, a, k, c, t]) => ({ s, a, c: new THREE.Vector3(...at(k, c)), t: new THREE.Vector3(...at(k, t)) }));
for (const k of keys) k.d = k.c.clone().sub(k.t), k.y0 = k.t.y;

const stage = $(".st-stage"), story = $("#story"), secs = [...story.querySelectorAll("section")];
let W, H, narrow, cur = "hero", sy = scrollY;
const layout = () => {
  W = stage.clientWidth; H = stage.clientHeight; narrow = W <= 820;
  renderer.setPixelRatio(Math.min(devicePixelRatio, narrow ? 1.5 : 1.75)); renderer.setSize(W, H, false);
  camera.aspect = W / H; camera.fov = narrow ? 60 : Math.max(35, 2 * THREE.MathUtils.radToDeg(Math.atan(0.504 / (W / H)))); // 16:10보다 좁은 창에서는 가로 폭이 같게 보이도록 시야를 넓힘
  if (narrow) camera.setViewOffset(W, H, 0, H * 0.17, W, H); else camera.setViewOffset(W, H, -W * 0.17, 0, W, H);
  camera.updateProjectionMatrix();
  for (const s of secs) s._t = s.getBoundingClientRect().top + scrollY, s._h = s.offsetHeight - H;
  for (const k of keys) { const s = $("#" + k.s); k.y = s._t + k.a * s._h; if (k.s === "sst") k.c.copy(k.d).multiplyScalar(narrow ? 1.35 : 1).add(k.t); if (k.s === "ih" && k.a) { k.t.y = k.y0 - (narrow ? 1.3 : 0); k.c.copy(k.d).multiplyScalar(narrow ? 1.2 : 1).add(k.t); } }
};
addEventListener("resize", layout); layout();

const pos = new THREE.Vector3(), tgt = new THREE.Vector3(), v = new THREE.Vector3(), clock = new THREE.Clock();
const rail = [...document.querySelectorAll(".st-rail a")];

const frame = () => {
  const dt = Math.min(clock.getDelta(), 0.05), t = still ? time : (time += dt);
  sy = still ? scrollY : THREE.MathUtils.lerp(sy, scrollY, 1 - Math.exp(-dt * 7));
  if (story.getBoundingClientRect().bottom < 0) return; // 3D가 가려지면 그리지 않음
  let i = 0; while (i < keys.length - 2 && sy > keys[i + 1].y) i++;
  const A = keys[i], B = keys[i + 1], f = ramp(sy, A.y, B.y);
  pos.lerpVectors(A.c, B.c, f); tgt.lerpVectors(A.t, B.t, f); camera.position.copy(pos); camera.lookAt(tgt);
  for (const s of secs) { prog[s.id] = clamp((sy - s._t) / s._h); if (sy >= s._t - H * 0.5) cur = s.id; }
  sun.target.position.copy(tgt); sun.position.set(tgt.x - 14, 26, tgt.z + 16);
  rail.forEach((a) => a.classList.toggle("on", a.hash === "#" + cur));
  for (const m of flows) m.uniforms.t.value = t * 0.7;

  { // 태양광
    const p = prog.pv, brk = ramp(p, 0.26, 0.34), off = ramp(p, 0.62, 0.68), pulse = 0.65 + 0.35 * Math.sin(t * 6);
    strA.material.uniforms.on.value = 1 - off; strB.material.uniforms.on.value = 1 - Math.max(brk, off);
    joint.visible = brk < 0.05; faultMat.opacity = brk * (1 - off * 0.55) * pulse; faultLight.intensity = 26 * brk * (1 - off * 0.7) * pulse;
    panels.forEach((m, k) => (m.emissiveIntensity = k === 3 ? 0.55 * brk * pulse : 0));
    led.material.color.set(off > 0.5 ? 0x58d68a : 0xffa04a);
  }
  { // SST: 전체 → 셀 하나가 빠져나와 확대
    const p = prog.sst, out = ramp(p, 0.42, 0.52), big = ramp(p, 0.48, 0.66);
    dab.position.lerpVectors(cell0, cell1, big); dab.position.z = Math.max(dab.position.z, 1.6 * out); dab.scale.setScalar(0.3 + 0.7 * big); dabF.position.y = 3.1 * ramp(p, 0.7, 0.84); // 기판과 부스바가 들리며 안쪽 변압기가 보임
    dab.rotation.y = big * 0.22 * Math.sin(t * 0.5); dabLight.intensity = 38 * big;
  }
  { // 전원장치: 랙에서 빠져나와 돌고, 열리고, 떠오름
    const p = prog.dc, out = ramp(p, 0.14, 0.34), turn = ramp(p, 0.3, 0.5), ex = ramp(p, 0.48, 0.7);
    psu.position.set(0, 3.42 + turn * 0.45, 0.12 + out * 4 + turn * 1.9);
    psu.rotation.y = (Math.PI / 2) * (1 - turn) + turn * (0.22 - ramp(p, 0.7, 1) * 0.44);
    const s = THREE.MathUtils.lerp(0.72, 1.32, turn); psu.scale.set(s, s, THREE.MathUtils.lerp(0.225, 1.32, turn));
    for (const k in part) part[k].position.y = base[k] + (lift[k] || 0) * ex;
    const slide = 0.2 - 0.2 * Math.cos(t * 1.1); // 삽입 코어가 오르내리며 누설인덕턴스를 바꿈
    dabTr.insert.position.y = 0.02 + slide; part.tr.scale.setScalar(0.92 + 0.45 * ex); part.tr.position.z = 0.35 * ex;
    psuFaces.visible = ex < 0.1; psuLight.intensity = 60 * turn; fan.rotation.x = t * 9;
  }
  if (cur === "uam" || Math.abs(pos.x - X.uam) < 60) { // 비행 → 배터리 교환 → 복귀
    if (!still) wave(t);
    drones.forEach((d, k) => {
      const r = routes[k ? 1 : 0], c = (t / 15 + 0.15 + k * 0.4) % 1, fly = c < 0.36 ? ramp(c, 0, 0.36) : c < 0.5 ? 1 : c < 0.86 ? 1 - ramp(c, 0.5, 0.86) : 0;
      const air = fly > 0 && fly < 1; r.getPoint(fly, d.g.position); r.getTangent(fly, v); d.g.rotation.y = Math.atan2(v.x, v.z) + (c >= 0.5 ? Math.PI : 0);
      d.g.rotation.x = air ? 0.12 * Math.sin(fly * Math.PI) : 0; d.cargo.visible = c < 0.42 || c > 0.95;
      d.rot.forEach((q, n) => (q.rotation.y += (air ? 28 : 5) * dt * (n % 2 ? 1 : -1)));
      if (!k) {
        const w = clamp((c - 0.86) / 0.14), on = !air && c >= 0.86; battOld.visible = battNew.visible = on;
        battOld.position.copy(pads[0]).add(v.set(-0.4 - 2 * ramp(w, 0, 0.45), 0.35, 0.9)); battNew.position.copy(pads[0]).add(v.set(2.4 - 2 * ramp(w, 0.45, 0.9), 0.35, 0.9));
      }
    });
  }
  { // 전동기: 손그림 → 돌출 → 분해 → 결합 후 자속
    const p = prog.motor, grow = ramp(p, 0.16, 0.36), ex = ramp(p, 0.4, 0.54) * (1 - ramp(p, 0.68, 0.8)), fx = ramp(p, 0.8, 0.88), spin = ramp(p, 0.8, 0.9);
    solid.visible = grow > 0; solid.scale.z = Math.max(grow, 0.001); solid.position.z = 0.02;
    rotor.position.z = ex * 4.6; rotor.rotation.z += dt * 0.5 * spin * (still ? 0 : 1);
    paperMat.opacity = 1 - ramp(p, 0.2, 0.32); paperLogo.material.opacity = paperMat.opacity; paper.visible = paperMat.opacity > 0; paper.position.z = -LZ / 2 * grow - 0.05 + 0.1 * (1 - grow);
    fluxMat.uniforms.op.value = fx * 0.94; flux.visible = fx > 0; fluxMat.uniforms.rot.value = rotor.rotation.z;
  }
  if (cur === "ih" || Math.abs(pos.x - X.ih) < 45) { // IH 밥솥: 자르기 → 전자장 → 열 → 대류 → 셋으로 분리 → 다시 결합 → 뚜껑을 열고 위에서 끓는 모습
    const p = prog.ih, cut = ramp(p, 0.04, 0.14) * (1 - ramp(p, 0.76, 0.83)), c = 144 * (1 - cut), u = ihMat.uniforms, sp = ramp(p, 0.37, 0.47) * (1 - ramp(p, 0.58, 0.67)), open = ramp(p, 0.81, 0.89);
    const em = ramp(p, 0.15, 0.2), heat = ramp(p, 0.21, 0.26), conv = ramp(p, 0.27, 0.32), apart = sp > 0.001, one = 1 - Math.min(1, sp * 2);
    cutP.constant = (c - 300 * sp) * IS; ihCap.position.z = c; ihCap.visible = !apart; u.cut.value = c; u.t.value = t;
    u.em.value = em; u.heat.value = heat; u.conv.value = conv;
    split.forEach((o, i) => { const w = o.material.uniforms; o.visible = apart; o.position.z = o.userData.k * SD * sp; w.cut.value = 0; w.t.value = t; w.em.value = i === 0 ? 1 : one; w.heat.value = i === 1 ? 1 : one; w.conv.value = i === 2 ? 1 : one; });
    links.forEach((o) => { o.visible = sp > 0.3; o.scale.z = sp; });
    grains.visible = c < 1; grains.position.z = SD * sp; stir(t * conv);
    lid.rotation.x = -1.85 * open; boil(t, Math.max(conv * 0.5, open), open);
  }
  if (xmas) xmas(t, still, sy, dt);
  renderer.render(scene, camera);

  for (const l of labels) {
    const on = l.show(); l.el.classList.toggle("on", on); if (!on) continue;
    l.obj.localToWorld(v.copy(l.off)).project(camera);
    const hw = l.el.offsetWidth / 2 + 6;
    l.el.style.transform = `translate(${clamp(((v.x + 1) / 2) * W, hw, W - hw)}px,${((1 - v.y) / 2) * H}px) translate(-50%,-50%)`;
  }
};
renderer.setAnimationLoop(frame);
