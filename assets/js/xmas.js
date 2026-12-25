// 연말 장식: 눈, 산타 드론, 태양광 전기로 켜지는 트리. story.js 가 기간 안에만 불러옴 (기간은 story.js 의 XMAS_END)
export default ({ THREE, scene, camera, pv, uam, sst, X, drones, M, mat, add, box, cyl, group, logo, tube, glow, canvasTex, ramp }) => {
  let seed = 41;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const snow = mat(0xf4f7fb, 0.9), red = mat(0xb5121b, 0.6), gold = mat(0xe0b04a, 0.28, 0.9);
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

  const hero = document.querySelector("#hero .st-txt"), msg = document.createElement("p");
  msg.className = "st-xmas"; msg.innerHTML = Date.now() < Date.parse("2027-01-01T00:00:00+09:00") // 새해부터는 새해 인사만
    ? '<span lang="ko">메리 크리스마스, 새해 복 많이 받으세요</span><span lang="en">Merry Christmas and a Happy New Year</span>'
    : '<span lang="ko">새해 복 많이 받으세요</span><span lang="en">Happy New Year</span>'; hero.prepend(msg);

  const dir = new THREE.Vector3();
  return (t, still) => {
    camera.getWorldDirection(dir); flakes.uniforms.c.value.copy(camera.position).addScaledVector(dir, 16).setY(12);
    flakes.uniforms.t.value = t; flakes.uniforms.h.value = innerHeight * Math.min(devicePixelRatio, 1.75);
    const s = 1 - ramp(camera.position.x, 10.2, 17); // SST 장면에서는 글자 뒤에 비치지 않게 사라짐
    tree.visible = feed.visible = s > 0.01; if (!tree.visible) return;
    tree.scale.setScalar(s);
    const lit = still && t < 3.5 ? 1 : ramp(t, 0.4, 3.5); // 아래에서 위로 켜짐
    for (let i = 0; i < nB; i++) {
      const v = (i / nB < lit * 1.01 ? 1 : 0) * (0.68 + 0.32 * Math.sin(t * 2.2 + i * 1.7));
      bulbs.setColorAt(i, C.copy(dim).lerp(hues[i % 5], v)); C.copy(hues[i % 5]).multiplyScalar(v * 0.7); bg.attributes.color.setXYZ(i, C.r, C.g, C.b);
    }
    bulbs.instanceColor.needsUpdate = true; bg.attributes.color.needsUpdate = true; lamp.intensity = 26 * lit; halo.material.opacity = lit * (0.55 + 0.12 * Math.sin(t * 2)); top.rotation.y = 0.35 * Math.sin(t * 0.5) - 0.35;
  };
};
