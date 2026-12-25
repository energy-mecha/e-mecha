// 연말 장식: 눈, 산타 드론, 태양광 전기로 켜지는 트리. story.js 가 기간 안에만 불러옴 (기간은 story.js 의 XMAS_END)
export default ({ THREE, scene, camera, pv, uam, sst, X, drones, M, mat, add, box, cyl, group, logo, tube, glow, canvasTex, ramp }) => {
  let seed = 41;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const snow = mat(0xf4f7fb, 0.9), red = mat(0xb5121b, 0.6), gold = mat(0xe0b04a, 0.28, 0.9), green = mat(0x1c6b3c, 0.6);
  const many = (parent, geo, m, list) => { // [x, y, z, 크기]
    const o = new THREE.InstancedMesh(geo, m, list.length), e = new THREE.Object3D();
    list.forEach(([x, y, z, s], i) => { e.position.set(x, y, z); e.scale.setScalar(s); e.updateMatrix(); o.setMatrixAt(i, e.matrix); });
    o.frustumCulled = false; parent.add(o); return o;
  };

  /* 내리는 눈: 카메라 앞 상자 안에서 되풀이됨 */
  const N = innerWidth <= 820 ? 700 : 1500, geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(Array.from({ length: N * 3 }, () => rnd() * 100), 3));
  geo.setAttribute("k", new THREE.Float32BufferAttribute(Array.from({ length: N }, rnd), 1));
  const flakes = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, c: { value: new THREE.Vector3() }, h: { value: 900 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float k;uniform float t,h;uniform vec3 c;varying float a;void main(){vec3 B=vec3(46.,26.,46.),p=position;
      p.y-=t*(1.1+k);p.x+=.7*sin(t*.5+k*40.)+t*.25;p.z+=.5*cos(t*.4+k*70.);p=mod(p-c,B)-B*.5+c;
      vec4 v=viewMatrix*vec4(p,1.);float d=-v.z;gl_Position=projectionMatrix*v;gl_PointSize=min(h*(.05+.07*k)/max(d,.1)*1.5,h*.016);a=smoothstep(2.,6.,d)*(1.-smoothstep(26.,40.,d));}`,
    fragmentShader: "varying float a;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,1.,1.,a*.8*smoothstep(.5,.12,r));}",
  });
  const fall = new THREE.Points(geo, flakes); fall.frustumCulled = false; scene.add(fall);

  /* 쌓인 눈: 태양광 모듈 윗변과 아랫변, SST 랙 위, 섬 꼭대기 */
  const strip = new THREE.CapsuleGeometry(0.075, 2.05, 4, 10).rotateZ(Math.PI / 2);
  for (const g of pv.children) if (g.isGroup && Math.abs(g.rotation.x) > 0.5) { add(g, strip, snow, 0, 1.84, 0.05); const s = add(g, strip, snow, 0, -1.88, 0.02); s.scale.set(1, 0.6, 0.6); }
  for (const [x, y, z, w] of [[-5.4, 8.57, -11.4, 7.2], [0.5, 6.17, 0.6, 5.4]]) add(sst, new THREE.CapsuleGeometry(0.1, w - 0.1, 4, 10).rotateZ(Math.PI / 2), snow, x, y, z);
  uam.traverse((o) => {
    if (!o.isMesh || !o.material.vertexColors) return;
    const p = o.geometry.attributes.position, c = o.geometry.attributes.color; o.geometry.computeBoundingBox(); const top = o.geometry.boundingBox.max.y;
    for (let i = 0; i < p.count; i += 3) { const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3 / top, f = ramp(y, 0.4, 0.62) * 0.92; for (let j = i; j < i + 3; j++) c.setXYZ(j, c.getX(j) + (0.86 - c.getX(j)) * f, c.getY(j) + (0.9 - c.getY(j)) * f, c.getZ(j) + (0.95 - c.getZ(j)) * f); }
    c.needsUpdate = true;
  });

  /* 산타 드론: 모자와 선물 상자 */
  for (const { g, cargo } of drones) {
    const h = group(g, 0, 1.02, 0.12); h.rotation.x = 0.12;
    add(h, new THREE.TorusGeometry(0.2, 0.065, 10, 28).rotateX(Math.PI / 2), snow, 0, 0.03, 0);
    const pts = [[0, 0.02, 0], [0, 0.24, 0], [0.05, 0.42, 0], [0.2, 0.5, 0], [0.32, 0.4, 0]].map((q) => new THREE.Vector3(...q)), cv = new THREE.CatmullRomCurve3(pts);
    const hat = new THREE.TubeGeometry(cv, 24, 0.2, 16), P = hat.attributes.position, v = new THREE.Vector3(), q = new THREE.Vector3(); // 끝으로 갈수록 가늘게
    for (let i = 0; i < P.count; i++) { const u = Math.floor(i / 17) / 24; cv.getPointAt(u, q); v.fromBufferAttribute(P, i).sub(q).multiplyScalar(1 - 0.85 * u).add(q); P.setXYZ(i, v.x, v.y, v.z); }
    hat.computeVertexNormals(); add(h, hat, red); add(h, new THREE.SphereGeometry(0.075, 14, 10), snow, 0.33, 0.37, 0);
    cargo.material = red;
    box(cargo, 0.09, 0.37, 0.506, gold, 0, 0.002, 0); box(cargo, 0.506, 0.37, 0.09, gold, 0, 0.002, 0);
    for (const s of [-1, 1]) { const b = add(cargo, new THREE.TorusGeometry(0.075, 0.022, 8, 20), gold, s * 0.08, 0.23, 0); b.rotation.z = s * 0.5; }
  }

  /* 트리: 태양광에서 온 전기가 나선을 타고 올라가며 전구가 켜짐 */
  const tree = group(scene, X.pv + 14, 0, -5), H = 9.4, R = 3.3, rad = (y) => R * (1 - (y - 1) / (H - 0.6));
  const feed = tube(scene, [[9.3, 0.12, 3.2], [11, 0.12, 1.6], [12.8, 0.12, -0.6], [14, 0.12, -2.4]], 0.08, 4);
  cyl(tree, 0.3, 1.4, mat(0x4a3322, 0.9), 0, 0.6, 0, 16);
  const G = new THREE.Color(0x17502f), W = new THREE.Color(0xe9f0f4), C = new THREE.Color(), needle = mat(0xffffff, 0.92, 0, { vertexColors: true, side: THREE.DoubleSide, flatShading: true });
  for (let k = 0; k < 8; k++) {
    const y0 = 1 + k * 0.98, r = rad(y0) * 1.04 + 0.12, hh = 1.75, n = 34, p = [], col = [], ix = [], S = 6;
    for (let j = 0; j <= S; j++) for (let i = 0; i <= n * 2; i++) {
      const u = j / S, a = (i / (n * 2)) * Math.PI * 2 + k * 0.4, jag = i % 2 ? 0.8 : 1 + 0.08 * Math.sin(i * 5.1 + k), q = r * u * (1 - u * u * (1 - jag)), y = y0 + hh * (1 - u) ** 1.15 - (i % 2 ? 0 : 0.16) * u * u;
      p.push(q * Math.cos(a), y, q * Math.sin(a)); C.copy(G).multiplyScalar(0.7 + 0.6 * u).lerp(W, u > 0.95 && i % 2 === 0 ? 0.8 : u > 0.8 && i % 2 === 0 ? 0.25 : 0); col.push(C.r, C.g, C.b);
      if (j && i) { const b = j * (n * 2 + 1) + i, d = b - n * 2 - 1; ix.push(d - 1, d, b, d - 1, b, b - 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(ix); g.computeVertexNormals(); add(tree, g, needle);
  }
  const on = (y, a, o = 0.1) => [(rad(y) + o) * Math.cos(a), y, (rad(y) + o) * Math.sin(a)];
  tube(tree, Array.from({ length: 90 }, (_, i) => on(1.05 + (i / 89) * (H - 2.1), 1.57 + (i / 89) * 6 * Math.PI * 2, 0.16)), 0.035, 16, 700);
  const nB = 230, list = Array.from({ length: nB }, (_, i) => { const y = 1 + (H - 1.9) * (1 - Math.sqrt(1 - (i + 0.5) / nB)); return [...on(y, i * 2.39996, 0.14), 0.085 + rnd() * 0.03]; });
  const bulbs = many(tree, new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false }), list);
  const bg = new THREE.BufferGeometry(); bg.setAttribute("position", new THREE.Float32BufferAttribute(list.flatMap((q) => [q[0] * 1.03, q[1], q[2] * 1.03]), 3)); bg.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(nB * 3), 3));
  const soft = canvasTex(64, 64, (g) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "#fff"); q.addColorStop(0.3, "#777"); q.addColorStop(1, "#000"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  tree.add(new THREE.Points(bg, new THREE.PointsMaterial({ size: 0.85, map: soft, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }))); // 전구 빛 번짐
  const hues = [0xffc46b, 0xff4a3d, 0x57e08a, 0x5ab8ff, 0xffe3a8].map((c) => new THREE.Color(c)), dim = new THREE.Color(0x3a3026);
  many(tree, new THREE.SphereGeometry(1, 18, 12), red, Array.from({ length: 26 }, (_, i) => [...on(1.3 + i * 0.27, i * 2.1 + 0.6, 0.02), 0.17])).castShadow = true;
  many(tree, new THREE.SphereGeometry(1, 18, 12), gold, Array.from({ length: 26 }, (_, i) => [...on(1.4 + i * 0.27, i * 2.1 + 2.4, 0.02), 0.15])).castShadow = true;
  const top = group(tree, 0, H + 0.45, 0); logo(top, "mark", 1.9, 0, 0, 0.05); logo(top, "mark", 1.9, 0, 0, -0.05, 0, Math.PI);
  add(top, new THREE.TorusGeometry(0.74, 0.06, 10, 48), gold);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: 0xffd9a0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); halo.scale.setScalar(4.6); halo.position.z = -0.2; top.add(halo);
  const mound = add(tree, new THREE.SphereGeometry(1, 40, 14, 0, Math.PI * 2, 0, Math.PI / 2), snow, 0, -0.05, 0); mound.scale.set(4.2, 0.4, 4.2);
  for (const [x, z, w, h, m, n, a] of [[-2.2, 2.4, 1, 0.8, red, gold, 0.3], [-0.9, 3.1, 0.7, 0.6, M.white, red, -0.2], [1.7, 2.7, 0.9, 1.0, gold, red, 0.5], [2.8, 1.7, 0.7, 0.6, red, M.white, -0.4]]) {
    const g = group(tree, x, 0.2 + h / 2, z); g.rotation.y = a; box(g, w, h, w, m); box(g, w * 0.16, h + 0.01, w + 0.01, n); box(g, w + 0.01, h + 0.01, w * 0.16, n);
    for (const s of [-1, 1]) { const b = add(g, new THREE.TorusGeometry(w * 0.15, w * 0.04, 8, 20), n, s * w * 0.15, h / 2 + w * 0.12, 0); b.rotation.z = s * 0.5; }
  }
  const lamp = new THREE.PointLight(0xffb870, 0, 9, 1.5); lamp.position.set(-1, 4.5, 5); tree.add(lamp);

  /* 산타 썰매: 스크롤하면 전선을 따라 앞장서 날아감. 앞쪽이 +x */
  const sleigh = group(scene), skin = mat(0xe8b48f, 0.8), fur = mat(0x7a5236, 0.9), legs = [];
  {
    const side = new THREE.Shape(); side.moveTo(-1, 0.3); side.lineTo(0.75, 0.3); side.quadraticCurveTo(1.15, 0.4, 1.1, 0.95); side.quadraticCurveTo(0.85, 0.7, 0.35, 0.72); side.lineTo(-0.35, 0.72); side.quadraticCurveTo(-0.75, 0.85, -0.95, 1.3); side.quadraticCurveTo(-1.35, 0.8, -1, 0.3);
    add(sleigh, new THREE.ExtrudeGeometry(side, { depth: 0.9, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), red, 0, 0, -0.45);
    const line = (pts, r, m) => add(sleigh, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 40, r, 8), m);
    for (const z of [-0.42, 0.42]) {
      line([[-1.25, 0.04, z], [0, 0.02, z], [1.1, 0.04, z], [1.5, 0.3, z], [1.35, 0.55, z], [1.2, 0.42, z]], 0.035, gold); for (const x of [-0.7, 0, 0.7]) box(sleigh, 0.05, 0.3, 0.05, gold, x, 0.17, z);
      line([[-0.95, 1.33, z * 1.15], [-0.72, 0.9, z * 1.15], [-0.35, 0.76, z * 1.15], [0.35, 0.76, z * 1.15], [0.85, 0.74, z * 1.15], [1.1, 0.98, z * 1.15]], 0.035, gold);
      logo(sleigh, "plate", 1.25, -0.1, 0.51, Math.sign(z) * 0.487, 0, z < 0 ? Math.PI : 0);
      line([[1.15, 0.75, z * 0.4], [2, 0.85, z * 0.9], [3, 1, z * 0.9], [3.6, 1.05, z * 0.5], [4.7, 1.08, z * 0.35]], 0.012, gold); line([[0.42, 1.18, z * 0.6], [1.3, 1, z * 0.6], [2.4, 1.15, z]], 0.012, gold);
    }
    const ball = (r, m, x, y, z = 0, sy = 1) => { const o = add(sleigh, new THREE.SphereGeometry(r, 20, 14), m, x, y, z); o.scale.y = sy; return o; };
    ball(0.36, red, -0.05, 1.05, 0, 1.15); add(sleigh, new THREE.TorusGeometry(0.35, 0.045, 8, 28).rotateX(Math.PI / 2), M.black, -0.05, 0.98, 0);
    ball(0.21, skin, 0, 1.58); ball(0.2, snow, 0.09, 1.48, 0, 1.1); ball(0.05, skin, 0.21, 1.6); for (const z of [-0.08, 0.08]) ball(0.026, M.black, 0.185, 1.66, z);
    add(sleigh, new THREE.TorusGeometry(0.19, 0.055, 8, 24).rotateX(Math.PI / 2), snow, -0.02, 1.72, 0); const hat = add(sleigh, new THREE.ConeGeometry(0.19, 0.46, 20), red, -0.09, 1.93, 0); hat.rotation.z = 0.35; ball(0.07, snow, -0.18, 2.15);
    for (const z of [-0.33, 0.33]) { const a = add(sleigh, new THREE.CapsuleGeometry(0.09, 0.34, 4, 10), red, 0.2, 1.2, z); a.rotation.z = 1.25; ball(0.09, snow, 0.42, 1.18, z * 0.85); }
    ball(0.42, mat(0x8a6a42, 0.95), -0.68, 1.15, 0, 1.15); box(sleigh, 0.3, 0.3, 0.3, gold, -0.6, 1.62, 0.16).rotation.y = 0.5; box(sleigh, 0.24, 0.24, 0.24, green, -0.82, 1.6, -0.16).rotation.y = 0.2;
    for (const [x, z, nose] of [[2.6, -0.36], [2.6, 0.36], [4.3, 0, 1]]) { // 순록
      const g = group(sleigh, x, 0.18, z), part = (geo, m, a, b, c, rz = 0) => { const o = add(g, geo, m, a, b, c); o.rotation.z = rz; return o; };
      part(new THREE.CapsuleGeometry(0.2, 0.62, 6, 14), fur, 0, 0.8, 0, Math.PI / 2); part(new THREE.CapsuleGeometry(0.1, 0.36, 4, 12), fur, 0.5, 1.08, 0, -0.55); part(new THREE.CapsuleGeometry(0.105, 0.2, 4, 12), fur, 0.74, 1.32, 0, -1.25);
      part(new THREE.SphereGeometry(nose ? 0.075 : 0.05, 12, 8), nose ? new THREE.MeshBasicMaterial({ color: 0xff3020 }) : M.black, 0.95, 1.27, 0); part(new THREE.SphereGeometry(0.08, 10, 8), snow, -0.52, 0.92, 0);
      part(new THREE.TorusGeometry(0.21, 0.035, 8, 20).rotateY(Math.PI / 2), red, 0.24, 0.82, 0);
      for (const s of [-1, 1]) {
        for (const q of [[[0.66, 1.4, 0.05], [0.56, 1.62, 0.2], [0.62, 1.88, 0.27]], [[0.57, 1.62, 0.2], [0.72, 1.72, 0.22], [0.8, 1.84, 0.2]], [[0.62, 1.52, 0.13], [0.46, 1.64, 0.2], [0.4, 1.78, 0.22]]]) part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q.map((e) => new THREE.Vector3(e[0], e[1], e[2] * s))), 8, 0.022, 6), gold, 0, 0, 0);
        for (const e of [-0.3, 0.32]) { const l = group(g, e, 0.7, s * 0.11); cyl(l, 0.042, 0.62, fur, 0, -0.32, 0, 8); l.userData = { a: (e > 0 ? 0 : Math.PI) + s * 0.35 + x, e }; legs.push(l); }
      }
    }
  }
  // 전선이 지나는 자리의 z, 그리고 장면별 썰매 자리 [구역, 진행, x, 높이, 앞뒤로 비켜섬]
  const wz = [[-30, 2], [9, 3.2], [17, 3], [24, 0.4], [38, 1], [48, 4.4], [76, 4.6], [92, 9], [108, 13], [140, 13], [160, 11], [180, 6], [196, 0.6], [220, 2], [240, 3], [256, 0.5], [290, 0]];
  const wireZ = (x) => { let i = 0; while (i < wz.length - 2 && x > wz[i + 1][0]) i++; const [a, b] = [wz[i], wz[i + 1]]; return a[1] + (b[1] - a[1]) * ramp(x, a[0], b[0]); };
  const stops = [["hero", 0, 16, 1, 2], ["hero", 1, 11, 1.6, 1.5], ["pv", 0, 3, 4.6, -3], ["pv", 0.45, 6.5, 4.6, -4], ["pv", 1, 12, 3.6, 0],
    ["sst", 0, 25, 1.2, 5], ["sst", 0.3, 32, 0.6, 5], ["sst", 0.5, 33, 6.2, -3], ["sst", 0.68, 35, 6.4, -3], ["sst", 1, 34, 7.2, 0],
    ["dc", 0, 62, 1, 2], ["dc", 0.28, 65, 1.4, 0], ["dc", 0.5, 66.5, 0.5, 3], ["dc", 1, 67, 0.5, 3],
    ["uam", 0, 126, 1, 0], ["uam", 0.45, 128, 1, 0], ["uam", 1, 138, 1, -3], ["motor", 0, 208, 9, 3], ["motor", 0.3, 208, 9, 3], ["motor", 0.42, 208, 11, -3], ["motor", 1, 208, 11, -3],
    ["ih", 0, 273, 11.5, -3], ["ih", 0.35, 273, 10, -3], ["ih", 0.47, 272, 10, -3], ["ih", 0.58, 272, 10, -3], ["ih", 0.77, 273, 10, -3], ["ih", 1, 274, 8, -5]];
  const at = new THREE.Vector3(), old = new THREE.Vector3(), nd = new THREE.Vector3(); let yaw = 0, pace = 0, first = true, gallop = 0, back = 0, was = 0;
  const drive = (t, still, sy, dt) => {
    for (const s of stops) { const e = (s.e ||= document.getElementById(s[0])); s.y = e._t + s[1] * e._h; }
    let i = 0; while (i < stops.length - 2 && sy > stops[i + 1].y) i++;
    const A = stops[i], B = stops[i + 1], f = ramp(sy, A.y, B.y), mix = (k) => A[k] + (B[k] - A[k]) * f, x = mix(2);
    at.set(x, 0.12 + mix(3), wireZ(x) + mix(4));
    const narrow = innerWidth <= 820, far = at.distanceTo(camera.position), k = Math.min(1, far / 36) * (narrow ? 0.9 : 0.95);
    nd.copy(at).project(camera); // 화면 밖으로 나가거나 글자를 가리지 않게 함
    nd.x = Math.min(narrow ? 0.42 : nd.y < -0.35 ? 0.74 : 0.62, Math.max(narrow ? -0.6 : -0.12, nd.x)); nd.y = Math.min(0.72, Math.max(narrow ? -0.1 : -0.72, nd.y)); at.copy(nd.unproject(camera));
    if (first) { old.copy(at); was = sy; first = false; }
    const dx = at.x - old.x, dy = at.y - old.y; old.copy(at);
    const speed = dt ? Math.abs(dx) / dt : 0; pace += (Math.min(1, speed / 12) - pace) * Math.min(1, dt * 4);
    if (Math.abs(sy - was) > 1.5) back = sy < was ? Math.PI : 0; was = sy; yaw += (back - yaw) * Math.min(1, dt * 5); // 위로 스크롤하면 돌아섬
    sleigh.position.copy(at); sleigh.position.y += still ? 0 : 0.12 * Math.sin(t * 1.7) * k; sleigh.scale.setScalar(k);
    sleigh.rotation.set(0, -yaw + 0.22, 0.04 * Math.sin(t * 1.7 + 1) + Math.max(-0.25, Math.min(0.25, dt ? (dy / dt) * 0.03 : 0)));
    if (!still) gallop += dt * (3 + 11 * pace); for (const l of legs) l.rotation.z = Math.sin(gallop + l.userData.a) * (0.3 + 0.35 * pace);
  };

  const hero = document.querySelector("#hero .st-txt"), msg = document.createElement("p");
  msg.className = "st-xmas"; msg.innerHTML = Date.now() < Date.parse("2027-01-01T00:00:00+09:00") // 새해부터는 새해 인사만
    ? '<span lang="ko">메리 크리스마스, 새해 복 많이 받으세요</span><span lang="en">Merry Christmas and a Happy New Year</span>'
    : '<span lang="ko">새해 복 많이 받으세요</span><span lang="en">Happy New Year</span>'; hero.prepend(msg);

  const dir = new THREE.Vector3();
  return (t, still, sy, dt) => {
    drive(t, still, sy, dt);
    camera.getWorldDirection(dir); flakes.uniforms.c.value.copy(camera.position).addScaledVector(dir, 16).setY(12);
    flakes.uniforms.t.value = t; flakes.uniforms.h.value = innerHeight * Math.min(devicePixelRatio, 1.75);
    const s = 1 - ramp(camera.position.x, 10.2, 17); // SST 장면에서는 글자 뒤에 비치지 않게 사라짐
    tree.visible = feed.visible = s > 0.12; if (!tree.visible) return;
    tree.scale.setScalar(s);
    const lit = still && t < 3.5 ? 1 : ramp(t, 0.4, 3.5); // 아래에서 위로 켜짐
    for (let i = 0; i < nB; i++) {
      const v = (i / nB < lit * 1.01 ? 1 : 0) * (0.68 + 0.32 * Math.sin(t * 2.2 + i * 1.7));
      bulbs.setColorAt(i, C.copy(dim).lerp(hues[i % 5], v)); C.copy(hues[i % 5]).multiplyScalar(v * 0.7); bg.attributes.color.setXYZ(i, C.r, C.g, C.b);
    }
    bulbs.instanceColor.needsUpdate = true; bg.attributes.color.needsUpdate = true; lamp.intensity = 26 * lit * s * s; halo.material.opacity = lit * (0.55 + 0.12 * Math.sin(t * 2)); top.rotation.y = 0.35 * Math.sin(t * 0.5) - 0.35;
  };
};
