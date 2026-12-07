import * as THREE from 'three';

/* ====== EDIT ME ====== */
const CONFIG = {
  bannerText: '❤️ Happy Birthday Babe ❤️',
  left:  ['images/1.jpeg', 'images/2.jpeg', 'images/3.jpeg', 'images/4.jpeg'],
  right: ['images/5.jpeg', 'images/6.jpeg', 'images/7.jpeg', 'images/8.jpeg'],
  big:   'images/big.jpeg',
  brightness: 1.2,
  music: 'music.mp3',   // put your mp3 in the same folder as index.html with this name
  // the letter carried on a cat's back (press F near that cat to read it)
  letter: {
    cat: 0,   // 0 = orange cat, 1 = black cat, 2 = grey cat
    to: 'My dearest Tanha,',
    body: [
      "Dear baby, I wish you the happiest birthday, I wish you get all you dream of, a lot of money, your own house, a cool-looking ahh sofa that you can sit on comfortably. I'm so happy you came into my life, I don't know if I say this enough but I'll say it as many times as it comes to mind because it's trueee. I wish I could be there to celebrate with you but I am not so you get this very well-made room all on your laptop and the food, and the cats they sound weird but it's okay I could not get it to sound better, those damn cats. They look cute thooo, I think. Not as cute as you. Anyway, I hope you likeee it. This is my second letter for your birthday, so I might be repeating myself a little, it's fine, I get to say to it a lot cause I love you and I love you some more. I hope you have a great day, that you enjoy it well and that on the next birthday I'll be there with youuu to cover you with love. I miss you so much babyyyyy, I'll come with my PJ next time watchhhh"
    ],
    from: 'Your corny ahh boyfriend that you love so much 💛',
  },
};
/* ===================== */

const W = 13, L = 40, H = 8;            // room size (width, length, height)
const HW = W / 2, ENTRY = L / 2 - 3, FA = 12, BY = 3.9;   // half width, where the door glide ends, frame spread, frame height
const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = CONFIG.brightness;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x15110e);
scene.fog = new THREE.Fog(0x4a3558, 30, 90);
const camera = new THREE.PerspectiveCamera(70, 1, 0.1, 200);
camera.rotation.order = 'YXZ';
camera.position.set(0, 1.65, L / 2 + 14);

/* ---------- helpers ---------- */
const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, ...o });
const add = (geo, mat, x, y, z, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; };
const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const plane = (w, h, m, p, r) => { const x = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); x.position.set(...p); x.rotation.set(...r); scene.add(x); };
const cover = (t, fa) => {
  const ia = t.image.width / t.image.height, r = fa / ia;
  if (ia > fa) { t.repeat.set(r, 1); t.offset.set((1 - r) / 2, 0); }
  else { t.repeat.set(1, 1 / r); t.offset.set(0, (1 - 1 / r) / 2); }
};

/* ---------- room ---------- */
const gold = std(0xd9a93f, { metalness: .3, roughness: .35, emissive: 0x3a2a08 });
const dgold = std(0x9c7424, { metalness: .3, roughness: .4, emissive: 0x241804 });
const wood = std(0x2a1a12, { roughness: .5 });
const rep = (t, x, y) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(x, y); return t; };
const damask = (w, h) => std(0xffffff, { roughness: .95, map: rep(canvasTex(128, 128, (g, s) => {
  g.fillStyle = '#8c2b44'; g.fillRect(0, 0, s, s); g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(64, 4); g.lineTo(124, 64); g.lineTo(64, 124); g.lineTo(4, 64); g.closePath(); g.stroke();
  g.fillStyle = 'rgba(255,200,200,.06)'; g.beginPath(); g.arc(64, 64, 12, 0, 7); g.fill();
}), w / 1.2, h / 1.2) });
const gilded = (w, h) => std(0xffffff, { roughness: .7, side: THREE.DoubleSide, map: rep(canvasTex(256, 256, g => {
  g.fillStyle = '#8a2840'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#d2a94f'; g.lineWidth = 4;
  [[64, 64], [192, 192]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 40, 0, 5); g.stroke(); g.beginPath(); g.arc(x, y, 16, 0, 7); g.stroke(); });
  [[192, 64], [64, 192]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 28, 1, 6); g.stroke(); });
}), w / 2.6, h / 2.6) });

// chevron parquet floor
const floorTex = canvasTex(256, 256, g => {
  for (let k = 0, y = -128; y < 256; y += 32, k++) {
    const t = k % 2 ? 0 : 8;
    g.fillStyle = `hsl(35,58%,${62 + t}%)`; g.beginPath(); g.moveTo(0, y); g.lineTo(128, y + 128); g.lineTo(128, y + 160); g.lineTo(0, y + 32); g.fill();
    g.fillStyle = `hsl(33,55%,${52 + t}%)`; g.beginPath(); g.moveTo(128, y + 128); g.lineTo(256, y); g.lineTo(256, y + 32); g.lineTo(128, y + 160); g.fill();
    g.strokeStyle = 'rgba(90,50,10,.35)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, y); g.lineTo(128, y + 128); g.lineTo(256, y); g.stroke();
  }
});
plane(W, L, std(0xffffff, { map: rep(floorTex, 3, L / 3), roughness: .35 }), [0, 0, 0], [-Math.PI / 2, 0, 0]);
plane(L, H, damask(L, H), [-W / 2, H / 2, 0], [0, Math.PI / 2, 0]);
plane(L, H, damask(L, H), [W / 2, H / 2, 0], [0, -Math.PI / 2, 0]);
plane(W, H, damask(W, H), [0, H / 2, -L / 2], [0, 0, 0]);
/* ---------- exterior + entrance ---------- */
function rnd0() { return Math.random(); }
const T = H + .3, FZ = L / 2 + .12, DZ = L / 2 + .06, PZ = L / 2 + 9.3;
const blocks = (w, h, c = '#d8ceb9') => std(0xffffff, { roughness: .9, map: rep(canvasTex(128, 128, g => {
  g.fillStyle = c; g.fillRect(0, 0, 128, 128); g.strokeStyle = 'rgba(80,60,40,.28)'; g.lineWidth = 2;
  for (let r = 0; r < 4; r++) { g.beginPath(); g.moveTo(0, r * 32); g.lineTo(128, r * 32); g.stroke();
    for (let x = r % 2 ? 32 : 0; x < 128; x += 64) { g.beginPath(); g.moveTo(x, r * 32); g.lineTo(x, r * 32 + 32); g.stroke(); } }
}), w / 2, h / 2) });
const doorWall = (w, h, mat) => {
  const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(w / 2, h); sh.lineTo(-w / 2, h);
  const hole = new THREE.Path(); hole.moveTo(-1.2, 0); hole.lineTo(1.2, 0); hole.lineTo(1.2, 3.6); hole.absarc(0, 3.6, 1.2, 0, Math.PI, false);
  sh.holes.push(hole);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 24), mat); scene.add(m); return m;
};
const inner = doorWall(W, H, damask(1, 1)); inner.position.z = L / 2; inner.rotation.y = Math.PI;
const facade = doorWall(W + .6, T, blocks(1, 1)); facade.position.z = FZ;
plane(L + .24, T, blocks(L + .24, T), [-W / 2 - .3, T / 2, 0], [0, -Math.PI / 2, 0]);
plane(L + .24, T, blocks(L + .24, T), [W / 2 + .3, T / 2, 0], [0, Math.PI / 2, 0]);
plane(W + .6, T, blocks(W + .6, T), [0, T / 2, -FZ], [0, Math.PI, 0]);
const stone = std(0xc9bda4, { roughness: .9 });
add(new THREE.BoxGeometry(W + 1.4, .3, L + 1.8), stone, 0, T + .15, 0);                       // roof
const lanternMat = new THREE.MeshBasicMaterial({ color: 0xffe9bf });
add(new THREE.BoxGeometry(3.8, .8, L - 5), lanternMat, 0, T + .7, 0); // glass lantern
add(new THREE.BoxGeometry(3.95, .08, L - 4.85), gold, 0, T + 1.12, 0);
const ps = new THREE.Shape(); ps.moveTo(-W / 2 - .5, 0); ps.lineTo(W / 2 + .5, 0); ps.lineTo(0, 1.7);
const ped = new THREE.Mesh(new THREE.ExtrudeGeometry(ps, { depth: .5, bevelEnabled: false }), blocks(1, 1)); ped.position.set(0, T + .3, FZ - .1); scene.add(ped);
add(new THREE.CircleGeometry(.45, 24), gold, 0, T + .95, FZ + .41);
[-1, 1].forEach(s => {                                                                       // columns
  add(new THREE.CylinderGeometry(.3, .34, T, 24), stone, s * (HW + .05), T / 2, FZ + .35);
  add(new THREE.BoxGeometry(.8, .2, .8), stone, s * (HW + .05), .1, FZ + .35);
  add(new THREE.BoxGeometry(.8, .2, .8), gold, s * (HW + .05), T - .1, FZ + .35);
  add(new THREE.BoxGeometry(.18, 3.6, .2), gold, s * 1.2, 1.8, DZ);
});
add(new THREE.BoxGeometry(3.2, .05, 1.4), stone, 0, .025, FZ + .7);

// sky, ground, plaza, hedges, lamps, trees
const sky = new THREE.Mesh(new THREE.SphereGeometry(110, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, map: canvasTex(8, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); [[0, '#090c26'], [.3, '#241f4a'], [.45, '#7a4668'], [.5, '#4a3558'], [1, '#4a3558']].forEach(([o, c]) => gr.addColorStop(o, c));
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
}) })); scene.add(sky);
const sp = []; for (let i = 0; i < 260; i++) { const a = rnd0() * 6.28, e = .12 + rnd0() * 1.3; sp.push(Math.cos(a) * Math.cos(e) * 100, Math.sin(e) * 100, Math.sin(a) * Math.cos(e) * 100); }
const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)), new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false, fog: false })); scene.add(stars);
plane(220, 220, std(0x2b3d2a, { roughness: 1 }), [0, -.01, 0], [-Math.PI / 2, 0, 0]);
plane(17, 18.4, blocks(17, 18.4, '#bfb5a3'), [0, .01, PZ], [-Math.PI / 2, 0, 0]);
const hedge = std(0x23402a, { roughness: 1 });
[-8.35, 8.35].forEach(x => add(new THREE.BoxGeometry(.7, .9, 18.4), hedge, x, .45, PZ));
add(new THREE.BoxGeometry(17.4, .9, .7), hedge, 0, .45, PZ + 9.55);
[[-5.5, L / 2 + 6], [5.5, L / 2 + 6], [-5.5, L / 2 + 15], [5.5, L / 2 + 15]].forEach(([x, z], i) => {
  add(new THREE.CylinderGeometry(.05, .07, 3.2, 8), wood, x, 1.6, z);
  add(new THREE.SphereGeometry(.2, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }), x, 3.3, z);
  if (i < 2) { const p = new THREE.PointLight(0xffd9a0, 40, 14, 2); p.position.set(x, 3.2, z); scene.add(p); }
});
[[-12, 29], [12, 29], [-12, 10], [12, 10], [-12, -10], [12, -10], [-12, -26], [12, -26], [-15, 37], [15, 37]].forEach(([x, z]) => {
  add(new THREE.CylinderGeometry(.18, .25, 1.6, 8), wood, x, .8, z);
  add(new THREE.ConeGeometry(1.5, 4.2, 10), std(0x1f3a2a, { roughness: 1 }), x, 3.4, z);
});

// gilded arch, glowing fanlight
const arch = new THREE.Mesh(new THREE.TorusGeometry(1.2, .09, 8, 32, Math.PI), gold); arch.position.set(0, 3.6, DZ); scene.add(arch);
const fanTex = canvasTex(256, 256, g => {
  g.fillStyle = '#ffe3a3'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b8863a'; g.lineWidth = 5;
  for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 128 * Math.cos(a), 128 - 128 * Math.sin(a)); g.stroke(); }
  [50, 95].forEach(r => { g.beginPath(); g.arc(128, 128, r, Math.PI, 0); g.stroke(); });
});
const fan = new THREE.Mesh(new THREE.CircleGeometry(1.11, 32, 0, Math.PI), new THREE.MeshBasicMaterial({ map: fanTex, side: THREE.DoubleSide }));
fan.position.set(0, 3.6, DZ); scene.add(fan);

// double doors (click them!)
const leafMat = std(0x4a2814, { roughness: .5, emissive: 0x9a6a20, emissiveIntensity: 0 });
const mkLeaf = s => {
  const p = new THREE.Group(); p.position.set(s * 1.15, 0, DZ); scene.add(p);
  const m = new THREE.Group(); m.position.set(-s * .575, 1.8, 0); p.add(m);
  add(new THREE.BoxGeometry(1.15, 3.6, .08), leafMat, 0, 0, 0, m);
  [-.85, .85].forEach(y => { add(new THREE.BoxGeometry(.82, 1.3, .1), dgold, 0, y, 0, m); add(new THREE.BoxGeometry(.66, 1.14, .11), leafMat, 0, y, 0, m); });
  add(new THREE.SphereGeometry(.06, 12, 12), gold, -s * .45, 0, .08, m);
  add(new THREE.SphereGeometry(.06, 12, 12), gold, -s * .45, 0, -.08, m);
  return p;
};
const leafL = mkLeaf(-1), leafR = mkLeaf(1), doorParts = [leafL, leafR, fan];

// sign + sconces
const signTex = canvasTex(512, 300, (g, w, h) => {
  g.fillStyle = '#1b1210'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d2a94f';
  g.lineWidth = 6; g.strokeRect(16, 16, w - 32, h - 32); g.lineWidth = 2; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = '#e7c880'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '26px Georgia'; if ('letterSpacing' in g) g.letterSpacing = '4px'; g.fillText('PRIVATE EXHIBITION', w / 2, 82);
  g.fillRect(w / 2 - 70, 116, 140, 2);
  if ('letterSpacing' in g) g.letterSpacing = '0px'; g.font = 'italic 54px Georgia'; g.fillText("Tanha's day", w / 2, 176);
  g.font = '28px Georgia'; if ('letterSpacing' in g) g.letterSpacing = '5px'; g.fillText('08/12/2026', w / 2, 238);
});
// freestanding sign in front of the balloon arch (move it with SIGN)
const ARCHZ = FZ + 2.4, SIGN = { x: 2.6, z: FZ + 2.4 + 3.2 };
const RP = { x: 3.5, z: .3, rot: -Math.PI / 4 };   // record player: beside the cake, facing the room
{
  const g = new THREE.Group(); g.position.set(SIGN.x, 0, SIGN.z); g.rotation.y = -.3; scene.add(g);
  [-.95, .95].forEach(x => {
    add(new THREE.CylinderGeometry(.045, .05, 2.3, 10), gold, x, 1.15, 0, g);
    add(new THREE.SphereGeometry(.08, 12, 12), gold, x, 2.32, 0, g);
    add(new THREE.CylinderGeometry(.2, .24, .1, 20), stone, x, .05, 0, g);
  });
  add(new THREE.BoxGeometry(2.14, 1.28, .08), gold, 0, 1.55, 0, g);
  add(new THREE.PlaneGeometry(2, 1.17), new THREE.MeshBasicMaterial({ map: signTex, color: 0xe6e6e6 }), 0, 1.55, .045, g);
}
[-1.9, 1.9].forEach(x => {
  add(new THREE.BoxGeometry(.12, .3, .08), gold, x, 3.3, FZ + .05);
  add(new THREE.SphereGeometry(.07, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffc94d }), x, 3.55, FZ + .12);
  const p = new THREE.PointLight(0xffd9a0, 30, 10, 2); p.position.set(x, 3.6, FZ + .6); scene.add(p);
});


[[L, -W / 2 + .05, 0, Math.PI / 2], [L, W / 2 - .05, 0, Math.PI / 2], [W, 0, -L / 2 + .05, 0]].forEach(([w, x, z, r]) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
  add(new THREE.BoxGeometry(w, .7, .1), wood, 0, .35, 0, g);
  add(new THREE.BoxGeometry(w, .06, .14), gold, 0, .73, 0, g);
});
[-1, 1].forEach(s => [L / 2 - .05].forEach(z => {
  add(new THREE.BoxGeometry(W / 2 - 1.2, .7, .1), wood, s * (W / 4 + .6), .35, z);
  add(new THREE.BoxGeometry(W / 2 - 1.2, .06, .14), gold, s * (W / 4 + .6), .73, z);
}));

// gilded coved ceiling with a glass skylight
plane(W, L, gilded(W, L), [0, H, 0], [Math.PI / 2, 0, 0]);
const CW = HW - 1.7, CA = Math.atan2(1.4, CW), CL = Math.hypot(CW, 1.4), CY = H - 1.4;
[-1, 1].forEach(s => {
  const g = new THREE.Group(); g.position.set(s * (HW + 1.7) / 2, CY + .7, 0); g.rotation.z = s * (Math.PI / 2 - CA); scene.add(g);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(L, CL), gilded(L, CL)); p.rotation.y = Math.PI / 2; g.add(p);
  add(new THREE.BoxGeometry(.2, .16, L), gold, s * (HW - .05), CY, 0);
  add(new THREE.BoxGeometry(.16, .16, L), gold, s * 1.7, H - .08, 0);
});
const skyTex = rep(canvasTex(64, 64, (g, s) => {
  g.fillStyle = '#f5f9ff'; g.fillRect(0, 0, s, s); g.strokeStyle = '#7a7f8a'; g.lineWidth = 4; g.strokeRect(0, 0, s, s);
}), 4, Math.round((L - 6) * 1.1));
const skyMat = new THREE.MeshBasicMaterial({ map: skyTex });
plane(3.4, L - 6, skyMat, [0, H - .01, 0], [Math.PI / 2, 0, 0]);

// benches + brass stanchions
const benches = [8, -8];
// bench footprints [x, z, half-length, half-depth]: solid on foot, but you can jump over them (or land on top)
const BENCH_H = .52;
const benchRects = [[0, 8, 1.15, .33], [0, -8, 1.15, .33], [-6.5, L / 2 + 11, .33, 1.15], [6.5, L / 2 + 11, .33, 1.15]];
const onBench = (x, z) => benchRects.some(([bx, bz, hx, hz]) => Math.abs(x - bx) < hx + .2 && Math.abs(z - bz) < hz + .2);
const hit = (x, z) => Math.hypot(x, z) < 1.25 || (jy < BENCH_H - .08 && onBench(x, z)) || Math.hypot(x - SIGN.x, z - SIGN.z) < 1.1 || Math.hypot(x - RP.x, z - RP.z) < .95;
const velvet = std(0x1d2c52, { roughness: .8 });
const bench = (x, z, ry = 0) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
  [-1, 1].forEach(sx => [-1, 1].forEach(sz => add(new THREE.CylinderGeometry(.025, .04, .3, 8), gold, sx * 1.05, .15, sz * .26, g)));
  add(new THREE.BoxGeometry(2.3, .06, .66), gold, 0, .31, 0, g);
  add(new THREE.BoxGeometry(2.3, .16, .62), velvet, 0, .42, 0, g);
  [-1, 1].forEach(sz => { const c = add(new THREE.CapsuleGeometry(.08, 2.14, 4, 10), velvet, 0, .45, sz * .3, g); c.rotation.z = Math.PI / 2; });
  for (let i = -2; i <= 2; i++) add(new THREE.SphereGeometry(.022, 8, 8), gold, i * .42, .505, 0, g);
};
benches.forEach(z => bench(0, z));
bench(-6.5, L / 2 + 11, Math.PI / 2); bench(6.5, L / 2 + 11, -Math.PI / 2);
for (const s of [-1, 1]) for (let i = 0, z = -15; i <= 12; i++, z = -15 + i * 2.5) {
  add(new THREE.CylinderGeometry(.02, .02, .9, 8), gold, s * (HW - .65), .45, z);
  add(new THREE.CylinderGeometry(.12, .12, .02, 16), gold, s * (HW - .65), .01, z);
  add(new THREE.SphereGeometry(.04, 8, 8), gold, s * (HW - .65), .92, z);
}

/* ---------- lights ---------- */
const hemi = new THREE.HemisphereLight(0xfff1dc, 0x4a3320, 2.4); scene.add(hemi);
const ceilLights = [];
[13, 0, -13].forEach(z => [-2, 2].forEach(x => {
  const p = new THREE.PointLight(0xfff0d8, 200, 32, 2); p.position.set(x, H - 1, z); scene.add(p); ceilLights.push(p);
}));

/* ---------- portraits ---------- */
const placeholder = label => canvasTex(400, 550, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#e9d8c4'); gr.addColorStop(1, '#c9a7a0');
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(90,60,60,.35)';
  g.beginPath(); g.arc(w / 2, h * .38, 70, 0, 7); g.fill(); g.beginPath(); g.ellipse(w / 2, h * .8, 120, 110, 0, 0, 7); g.fill();
  g.fillStyle = '#5a3a3a'; g.font = '32px Georgia'; g.textAlign = 'center'; g.fillText(label, w / 2, h - 36);
});
const pictureSpots = [], barMat = gold.clone();
function frame(w, h, file, p, rotY, label, lamp = true) {
  const g = new THREE.Group(); g.position.set(...p); g.rotation.y = rotY; scene.add(g);
  add(new THREE.BoxGeometry(w + .5, h + .5, .14), gold, 0, 0, 0, g);
  add(new THREE.BoxGeometry(w + .2, h + .2, .18), dgold, 0, 0, 0, g);
  const m = std(0xffffff, { map: placeholder(label), roughness: .6 });
  add(new THREE.PlaneGeometry(w, h), m, 0, 0, .095, g);
  add(new THREE.BoxGeometry(w * .5, .05, .1), barMat, 0, h / 2 + .5, .25, g); // picture light
  if (lamp) {                                                                   // its real light, only on in "mood" mode
    g.updateMatrixWorld(true);
    const sp = new THREE.SpotLight(0xffd9a0, 0, 14, .6, .65, 2); sp.visible = false;
    sp.position.copy(g.localToWorld(new THREE.Vector3(0, h / 2 + .9, .95)));
    sp.target.position.copy(g.localToWorld(new THREE.Vector3(0, -h * .12, .05)));
    scene.add(sp, sp.target); pictureSpots.push(sp);
  }
  new THREE.TextureLoader().load(file, t => { t.colorSpace = THREE.SRGBColorSpace; cover(t, w / h); m.map = t; m.needsUpdate = true; }, undefined, () => {});
}
const frameZs = n => n > 1 ? Array.from({ length: n }, (_, i) => FA - i * 2 * FA / (n - 1)) : [0];
const FRZ = frameZs(Math.max(CONFIG.left.length, CONFIG.right.length));
const side = (files, x, rot) => files.forEach((f, i) => {
  frame(2.6, 3.5, f, [x, BY, frameZs(files.length)[i]], rot, 'Photo ' + (i + 1));
});
side(CONFIG.left, -W / 2 + .06, Math.PI / 2);
side(CONFIG.right, W / 2 - .06, -Math.PI / 2);
frame(3.6, 4.8, CONFIG.big, [0, BY, -L / 2 + .06], 0, 'My favorite person', false);
const spot = new THREE.SpotLight(0xffe6c0, 320, 28, .55, .5, 2);
spot.position.set(0, H - 1, -L / 2 + 6); spot.target.position.set(0, BY, -L / 2); scene.add(spot, spot.target);

/* ---------- cake ---------- */
const burg = std(0x7b2036, { roughness: .85, side: THREE.DoubleSide }), linen = std(0xf6efe3, { roughness: .8, side: THREE.DoubleSide });
add(new THREE.CylinderGeometry(.9, 1.08, .9, 48, 1, true), burg, 0, .45, 0);
add(new THREE.CylinderGeometry(.9, .9, .04, 48), linen, 0, .92, 0);
add(new THREE.CylinderGeometry(.94, .99, .3, 48, 1, true), linen, 0, .75, 0);
[[1.08, .02], [.99, .6]].forEach(([r, y]) => { const t = add(new THREE.TorusGeometry(r, .018, 8, 64), gold, 0, y, 0); t.rotation.x = Math.PI / 2; });
for (let i = 0; i < 14; i++) { const a = i * 2.4, r = .55 + (i % 3) * .1; add(new THREE.SphereGeometry(.035, 8, 6), std(i % 2 ? 0xf4a6b8 : 0xe0556f, { roughness: .6 }), Math.cos(a) * r, .945, Math.sin(a) * r).scale.set(1.4, .35, 1); }
add(new THREE.CylinderGeometry(.5, .5, .03, 40), gold, 0, .955, 0);
add(new THREE.CylinderGeometry(.36, .36, .24, 40), std(0xf5b5c4, { roughness: .5 }), 0, 1.085, 0);
add(new THREE.CylinderGeometry(.25, .25, .2, 40), std(0xfff2e2, { roughness: .5 }), 0, 1.305, 0);
const ring = add(new THREE.TorusGeometry(.36, .03, 10, 40), std(0xffffff), 0, 1.205, 0); ring.rotation.x = Math.PI / 2;
const top = add(new THREE.TorusGeometry(.25, .025, 10, 40), std(0xf5b5c4), 0, 1.405, 0); top.rotation.x = Math.PI / 2;
add(new THREE.SphereGeometry(.05, 16, 16), std(0xb3122b, { roughness: .3 }), 0, 1.43, 0);
const flames = [], cakeFlames = [];
for (let i = 0; i < 7; i++) {
  const a = i / 7 * Math.PI * 2, x = Math.cos(a) * .17, z = Math.sin(a) * .17;
  add(new THREE.CylinderGeometry(.018, .018, .14, 10), std(i % 2 ? 0xff8fb1 : 0xffffff), x, 1.475, z);
  const f = add(new THREE.SphereGeometry(.022, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffc94d }), x, 1.58, z);
  f.scale.y = 1.8; cakeFlames.push(f);
}
const candleLight = new THREE.PointLight(0xffb55a, 6, 6, 2); candleLight.position.set(0, 1.75, 0); scene.add(candleLight);

/* ---------- birthday decorations ---------- */
const rnd = (a, b) => a + Math.random() * (b - a);
const BC = ['#f4a6b8', '#e8c15a', '#f7efe2', '#c9a7e8', '#d94b6a', '#8fd0c4'];
const latex = c => std(c, { roughness: .25 }), foil = c => std(c, { roughness: .2, metalness: .25, emissive: c, emissiveIntensity: .18 });
const bGeo = new THREE.SphereGeometry(.28, 20, 16), kGeo = new THREE.ConeGeometry(.035, .08, 8), strMat = std(0xf5efe6);
const hs = new THREE.Shape(); hs.moveTo(0, -.32); hs.bezierCurveTo(-.5, .05, -.3, .4, 0, .2); hs.bezierCurveTo(.3, .4, .5, .05, 0, -.32);
const ss = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .15 : .34, a = Math.PI / 2 + i * Math.PI / 5; i ? ss.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ss.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
const ext = { depth: .1, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2 };
const heartGeo = new THREE.ExtrudeGeometry(hs, ext), starGeo = new THREE.ExtrudeGeometry(ss, ext);
const swayers = [];
const cluster = (x, z, seed) => {       // weighted balloon bunch: latex + foil heart/star
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); swayers.push([g, seed]);
  add(new THREE.CylinderGeometry(.07, .09, .07, 12), gold, 0, .035, 0, g);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26 + seed, r = .2 + .12 * ((i + seed) % 2), h = 2.7 + ((i * 7 + seed * 3) % 10) / 6, c = BC[(i + seed) % 6];
    const bx = Math.cos(a) * r, bz = Math.sin(a) * r;
    const b = new THREE.Mesh(i === 4 ? (seed % 2 ? heartGeo : starGeo) : bGeo, i === 4 ? foil(c) : latex(c));
    b.position.set(bx, h, bz); if (i < 4) b.scale.y = 1.18; else b.rotation.y = rnd(-.5, .5); g.add(b);
    if (i < 4) add(kGeo, latex(c), bx, h - .34, bz, g).rotation.x = Math.PI;
    const d = new THREE.Vector3(bx, h - .36, bz).sub(new THREE.Vector3(0, .07, 0)), len = d.length();
    const st = add(new THREE.CylinderGeometry(.004, .004, len, 4), strMat, bx / 2, (h - .29) / 2, bz / 2, g);
    st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  }
};
const wax = std(0xf4ead6, { roughness: .6 }), flameGeo = new THREE.SphereGeometry(.022, 8, 8), flameMat = new THREE.MeshBasicMaterial({ color: 0xffc94d });
const candleSet = (x, z) => [[0, .38], [.13, .26], [-.12, .18]].forEach(([dx, h], i) => {
  const px = x + dx, pz = z + (i - 1) * .06;
  add(new THREE.CylinderGeometry(.045, .05, .02, 12), gold, px, .01, pz);
  add(new THREE.CylinderGeometry(.035, .035, h, 12), wax, px, .02 + h / 2, pz);
  const f = add(flameGeo, flameMat, px, .06 + h, pz); f.scale.y = 1.8; flames.push(f);
});
[-1, 1].forEach((s, k) => [16, 8, 0, -8, -16].forEach((z, j) => { cluster(s * (HW - .95), z, j * 2 + k); candleSet(s * (HW - 1.45), z + .6); }));
for (let i = 0; i < 38; i++) {          // balloon garland arch around the big portrait
  const a = -.38 + i / 37 * (Math.PI + .76), r = 3.3 + (i % 2) * .18;
  const b = new THREE.Mesh(bGeo, latex(BC[i % 6])); b.scale.setScalar(rnd(.6, 1));
  b.position.set(Math.cos(a) * r, BY + Math.sin(a) * (r + .1), -L / 2 + .35 + (i % 3) * .05); scene.add(b);
}
for (let i = 0; i < 4; i++) {           // tea lights on the cake table
  const a = i * Math.PI / 2 + .8, x = Math.cos(a) * .75, z = Math.sin(a) * .75;
  add(new THREE.CylinderGeometry(.05, .05, .03, 12), gold, x, .955, z);
  const f = add(flameGeo, flameMat, x, .995, z); f.scale.y = 1.8; cakeFlames.push(f);
}
// fairy lights strung across the room
const bulbs = [];
[17, 12, 7, 2.5, -7, -12, -17].forEach(z => {
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 20 - 1; pts.push(new THREE.Vector3(u * (HW - .05), CY - .8 * (1 - u * u), z)); }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x4a3a28 })));
  for (let i = 1; i < 40; i += 2) bulbs.push(pts[i].clone().add(new THREE.Vector3(0, -.04, 0)));
});
const bulbGeo = new THREE.SphereGeometry(.045, 8, 6), bm2 = [0, 1].map(() => new THREE.MeshBasicMaterial({ color: 0xffffff }));
[0, 1].forEach(p => {
  const m = new THREE.InstancedMesh(bulbGeo, bm2[p], Math.ceil(bulbs.length / 2)), d = new THREE.Object3D(); let n = 0;
  bulbs.forEach((v, k) => { if (k % 2 !== p) return; d.position.copy(v); d.updateMatrix(); m.setMatrixAt(n, d.matrix); m.setColorAt(n++, new THREE.Color([0xffe2a0, 0xffc2d2, 0xfff3d6][k % 3])); });
  m.count = n; scene.add(m);
});
// tissue pom-poms
const pg = new THREE.IcosahedronGeometry(1, 2), pp = pg.attributes.position;
for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i), k = 1 + .1 * Math.sin(x * 9) * Math.sin(y * 11 + 1) * Math.sin(z * 10 + 2); pp.setXYZ(i, x * k, y * k, z * k); }
pg.computeVertexNormals();
[14.5, 9.5, 4.5, -.5, -5.5, -10.5, -15.5].forEach((z, j) => [-1, 1].forEach((s, k) => {
  const x = s * 3.8, top = H - 1.4 * (3.8 - 1.7) / CW, y = 5.3 + ((j * 3 + k * 2) % 4) * .3;
  const m = new THREE.Mesh(pg, std(['#f6c3d0', '#fff1e6', '#e8c15a', '#d96a86', '#d8c4f0'][(j + k * 2) % 5], { roughness: .95, flatShading: true }));
  m.scale.setScalar(.3 + ((j + k) % 3) * .06); m.position.set(x, y, z); scene.add(m);
  add(new THREE.CylinderGeometry(.006, .006, top - y, 4), strMat, x, (top + y) / 2, z);
}));
// wall + floor confetti
const confetti = (n, place) => {
  const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(.09, .045), std(0xffffff, { roughness: .6, side: THREE.DoubleSide }), n), d = new THREE.Object3D(); let c = 0;
  while (c < n) {
    d.rotation.set(0, 0, 0); d.scale.setScalar(rnd(.6, 1.5)); if (!place(d)) continue;
    d.rotateZ(rnd(0, 6.28)); d.updateMatrix(); m.setMatrixAt(c, d.matrix); m.setColorAt(c++, new THREE.Color(BC[(Math.random() * 6) | 0]));
  }
  scene.add(m);
};
const onFrame = z => FRZ.some(f => Math.abs(z - f) < 1.95);
[-1, 1].forEach(s => confetti(420, d => { const z = rnd(-(L / 2 - .7), L / 2 - .7), y = rnd(.95, H - 1.8); if (y > 1.6 && onFrame(z)) return false; d.position.set(s * (HW - .03), y, z); d.rotation.y = -s * Math.PI / 2; return true; }));
confetti(520, d => { d.position.set(rnd(-(HW - 1), HW - 1), .02, rnd(-(L / 2 - 1), L / 2 - 1)); d.rotation.x = -Math.PI / 2; return true; });

/* ---------- banner ---------- */
const bt = canvasTex(1024, 256, (g, w, h) => {
  g.fillStyle = '#f6e7d8'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#b8913a'; g.lineWidth = 8; g.strokeRect(14, 14, w - 28, h - 28);
  g.strokeStyle = '#e8a0b4'; g.lineWidth = 3; g.strokeRect(30, 30, w - 60, h - 60);
  g.fillStyle = '#8a2e45'; g.font = 'italic 96px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(CONFIG.bannerText, w / 2, h / 2 + 4);
});
const banner = new THREE.Group(); banner.position.set(0, 5, -2.5); scene.add(banner);
const bm = new THREE.MeshStandardMaterial({ map: bt, roughness: .8 });
add(new THREE.PlaneGeometry(4.8, 1.2), bm, 0, 0, 0, banner);
add(new THREE.PlaneGeometry(4.8, 1.2), bm, 0, 0, -.01, banner).rotation.y = Math.PI;
[-2.1, 2.1].forEach(x => add(new THREE.CylinderGeometry(.012, .012, H - 5 - .6, 6), gold, x, .6 + (H - 5 - .6) / 2, 0, banner));

/* ---------- entrance balloon arch ---------- */
const archZ = ARCHZ, archRX = 3.4, archRY = 5.2, archB = [];
const latexMats = BC.map(latex), foilMats = BC.map(foil);
const archG = new THREE.Group(); archG.position.set(0, 0, archZ); scene.add(archG);
for (let i = 0, N = 36; i <= N; i++) {
  const a = i / N * Math.PI, bx = Math.cos(a) * archRX, by = .4 + Math.sin(a) * archRY;
  for (let j = 0; j < 3; j++) {
    const star = j === 2 && i % 5 === 0, c = (i + j * 2) % 6;
    const m = new THREE.Mesh(star ? (i % 10 ? heartGeo : starGeo) : bGeo, (star ? foilMats : latexMats)[c]);
    const sc = star ? rnd(.9, 1.2) : rnd(.75, 1.15); m.scale.setScalar(sc);
    const y = Math.max(by + rnd(-.22, .22), .3 * sc + .05);
    m.position.set(bx + rnd(-.22, .22), y, rnd(-.3, .3));
    if (star) m.rotation.y = rnd(-.4, .4);
    archG.add(m); archB.push([m, y, rnd(0, 6.28)]);
  }
}
[-1, 1].forEach(s => add(new THREE.CylinderGeometry(.55, .6, .08, 24), gold, s * archRX, .04, archZ));
{ const p = new THREE.PointLight(0xffd9a0, 30, 12, 2); p.position.set(0, 2.6, archZ + 3); scene.add(p); }

/* ---------- controls ---------- */
let yaw = 0, pitch = 0, drag = null, pad = 0, jy = 0, vy = 0, padJump = false; const keys = {};
canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
addEventListener('pointerup', () => drag = null);
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  yaw -= (e.clientX - drag[0]) * .004;
  pitch = Math.max(-1.2, Math.min(1.2, pitch - (e.clientY - drag[1]) * .004));
  drag = [e.clientX, e.clientY];
});
addEventListener('keydown', e => { keys[e.code] = true; if (e.code === 'Space') { e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } });
addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'Space') e.preventDefault(); });
[['fwd', 1], ['back', -1]].forEach(([id, v]) => {
  const b = document.getElementById(id);
  b.onpointerdown = () => pad = v; b.onpointerup = b.onpointerleave = () => pad = 0;
});
const jumpBtn = document.getElementById('jump');
jumpBtn.onpointerdown = () => padJump = true; jumpBtn.onpointerup = jumpBtn.onpointerleave = () => padJump = false;
const hint = document.getElementById('hint');
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
const overDoor = e => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); return ray.intersectObjects(doorParts, true).length > 0; };
let busy = false, done = false, openT = -1, down = null, from = null;
const region = (x, z) => (Math.abs(x) <= 7.9 && z >= L / 2 + 1.6 && z <= L / 2 + 18.3) ||
  (openT >= 0 && ((Math.abs(x) <= .95 && z >= L / 2 - 1 && z <= L / 2 + 1.7) || (Math.abs(x) <= HW - 1 && Math.abs(z) <= L / 2 - .9)));
const ok = (x, z) => region(x, z) && !hit(x, z);
canvas.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
canvas.addEventListener('pointerup', e => {
  if (down && openT < 0 && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && overDoor(e)) {
    openT = 0; leafMat.emissiveIntensity = 0; canvas.style.cursor = 'grab'; hint.classList.add('gone');
  }
});
canvas.addEventListener('pointermove', e => { if (openT < 0 && !drag) canvas.style.cursor = overDoor(e) ? 'pointer' : 'grab'; });
const ease = x => x * x * (3 - 2 * x);
function doorStep(dt, t) {
  if (openT < 0) { leafMat.emissiveIntensity = .3 + .3 * Math.sin(t * 3); return; }
  openT += dt;
  const e = 1 - Math.pow(1 - Math.min(openT / 1.8, 1), 3);
  leafL.rotation.y = e * 1.62; leafR.rotation.y = -e * 1.62;
  if (openT > 1 && !done) {
    busy = true; from = from || camera.position.clone();
    const g = Math.min((openT - 1) / 4, 1), k = ease(g), r = Math.min(dt * 3, 1);
    const kx = ease(Math.min(k / Math.max((from.z - FZ - .3) / (from.z - ENTRY), .05), 1));
    camera.position.set(from.x * (1 - kx), 1.65, from.z + (ENTRY - from.z) * k);
    yaw *= 1 - r; pitch *= 1 - r;
    if (g >= 1) { busy = false; done = true; yaw = pitch = 0; }
  }
}
const resize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < .8 ? 85 : 70; camera.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

/* ---------- light switch by the door + "mood" lighting ---------- */
const sw = new THREE.Group(); sw.position.set(-2.1, 1.4, L / 2 - .02); sw.rotation.y = Math.PI; scene.add(sw);
add(new THREE.BoxGeometry(.34, .5, .02), gold, 0, 0, 0, sw);
add(new THREE.BoxGeometry(.28, .44, .03), std(0xf3ecdc, { roughness: .5, emissive: 0x2a2418 }), 0, 0, .008, sw);
const lever = new THREE.Group(); lever.position.set(0, -.02, .03); lever.rotation.x = .5; sw.add(lever);
add(new THREE.BoxGeometry(.09, .2, .05), dgold, 0, 0, 0, lever);
const led = new THREE.MeshBasicMaterial({ color: 0x8a7a60 });
add(new THREE.SphereGeometry(.022, 10, 8), led, 0, .17, .03, sw);
const swHit = new THREE.Mesh(new THREE.BoxGeometry(.9, 1, .3), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
swHit.position.set(0, 0, .1); sw.add(swHit);

let mood = false, moodT = 0, tipShown = false;
const C = c => new THREE.Color(c);
const cDay = C(0xfff1dc), cNight = C(0x6e5aa8), cWhite = C(0xffffff), cSkyDark = C(0x1a1f3a), cLan = C(0xffe9bf), cLanDark = C(0x2a2330);
const cE0 = C(0x3a2a08), cE1 = C(0xffd890), cLedOff = C(0x8a7a60), cLedOn = C(0xffb347);
const lightVis = on => { ceilLights.forEach(l => l.visible = !on); pictureSpots.forEach(l => l.visible = on); };
const overSwitch = e => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); return ray.intersectObject(swHit).length > 0; };
const inside = () => openT >= 0 && camera.position.z < L / 2 + .3;
canvas.addEventListener('pointerup', e => {
  if (down && inside() && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8 && overSwitch(e)) { mood = !mood; lightVis(mood); }
});
canvas.addEventListener('pointermove', e => { if (inside() && !drag) canvas.style.cursor = overSwitch(e) ? 'pointer' : 'grab'; });

/* ---------- record player (click to play / pause) ---------- */
const rp = new THREE.Group(); rp.position.set(RP.x, 0, RP.z); rp.rotation.y = RP.rot; scene.add(rp);
const walnut = std(0x5a3420, { roughness: .45 }), walnutD = std(0x3a2216, { roughness: .5 });
const TOP = .8, CAB = TOP + .16;                       // table-top height, cabinet-top height
// little table: top, gold trim, four legs with gold feet
add(new THREE.BoxGeometry(1.3, .05, .92), walnutD, 0, TOP - .025, 0, rp);
add(new THREE.BoxGeometry(1.36, .02, .98), gold, 0, TOP - .06, 0, rp);
[-1, 1].forEach(sx => [-1, 1].forEach(sz => {
  add(new THREE.CylinderGeometry(.028, .04, .74, 10), walnutD, sx * .56, .37, sz * .38, rp);
  add(new THREE.CylinderGeometry(.05, .05, .025, 12), gold, sx * .56, .0125, sz * .38, rp);
}));
// cabinet + trim + knobs
add(new THREE.BoxGeometry(1.1, .16, .86), walnut, 0, TOP + .08, 0, rp);
add(new THREE.BoxGeometry(1.14, .02, .9), gold, 0, TOP + .01, 0, rp);
add(new THREE.BoxGeometry(1.14, .015, .9), gold, 0, CAB, 0, rp);
[-.12, 0, .12].forEach(x => { const k = add(new THREE.CylinderGeometry(.022, .026, .03, 14), gold, x - .3, TOP + .09, .445, rp); k.rotation.x = Math.PI / 2; });
// platter + vinyl
const PC = { x: .14, z: .1 };
add(new THREE.CylinderGeometry(.33, .33, .02, 40), gold, PC.x, CAB + .01, PC.z, rp);
const vinylTop = canvasTex(512, 512, (g, s, h) => {
  g.fillStyle = '#111013'; g.fillRect(0, 0, s, h);
  for (let r = 96, i = 0; r < 250; r += 2.6, i++) { g.strokeStyle = `rgba(255,255,255,${i % 3 ? .035 : .075})`; g.lineWidth = 1; g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke(); }
  try { const c = g.createConicGradient(.6, 256, 256); c.addColorStop(0, 'rgba(255,255,255,0)'); c.addColorStop(.08, 'rgba(255,255,255,.2)'); c.addColorStop(.16, 'rgba(255,255,255,0)'); c.addColorStop(.5, 'rgba(255,255,255,0)'); c.addColorStop(.58, 'rgba(255,255,255,.16)'); c.addColorStop(.66, 'rgba(255,255,255,0)'); c.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = c; g.beginPath(); g.arc(256, 256, 252, 0, 7); g.fill(); } catch (e) {}
  g.fillStyle = '#7b2036'; g.beginPath(); g.arc(256, 256, 84, 0, 7); g.fill();
  g.strokeStyle = '#d9a93f'; g.lineWidth = 4; g.beginPath(); g.arc(256, 256, 72, 0, 7); g.stroke();
  g.fillStyle = '#f3e2b0'; g.textAlign = 'center'; g.font = 'italic 22px Georgia'; g.fillText('Happy Birthday', 256, 236); g.font = 'italic 30px Georgia'; g.fillText('Babe ♥', 256, 292);
  g.fillStyle = '#111013'; g.beginPath(); g.arc(256, 256, 7, 0, 7); g.fill();
});
const vinyl = add(new THREE.CylinderGeometry(.3, .3, .012, 64), [std(0x0c0b0d, { roughness: .35 }), std(0xffffff, { map: vinylTop, roughness: .3, metalness: .25 }), std(0x0c0b0d)], PC.x, CAB + .026, PC.z, rp);
add(new THREE.CylinderGeometry(.008, .008, .03, 8), gold, PC.x, CAB + .04, PC.z, rp);
// tonearm: pivots (swing) and lifts (drop)
const ARMP = { x: .42, z: -.3 }, ARM_L = .46;
add(new THREE.CylinderGeometry(.05, .06, .05, 16), gold, ARMP.x, CAB + .025, ARMP.z, rp);
const armPivot = new THREE.Group(); armPivot.position.set(ARMP.x, CAB + .06, ARMP.z); rp.add(armPivot);
const armLift = new THREE.Group(); armPivot.add(armLift);
const rod = add(new THREE.CylinderGeometry(.007, .007, ARM_L, 8), gold, 0, 0, ARM_L / 2 - .02, armLift); rod.rotation.x = Math.PI / 2;
add(new THREE.BoxGeometry(.05, .014, .06), dgold, 0, -.01, ARM_L - .01, armLift);
add(new THREE.ConeGeometry(.005, .014, 6), gold, 0, -.02, ARM_L + .005, armLift).rotation.x = Math.PI;
const cw = add(new THREE.CylinderGeometry(.022, .022, .04, 12), dgold, 0, 0, -.08, armLift); cw.rotation.x = Math.PI / 2;
// brass horn on a neck, leaning toward the room
const horn = new THREE.Group(); horn.position.set(-.38, CAB + .13, -.3); horn.rotation.set(.62, 0, .3); rp.add(horn);
const HL = .6, hornPts = []; for (let i = 0; i <= 40; i++) { const s = i / 40; hornPts.push(new THREE.Vector2(.028 + .25 * Math.pow(s, 2.3), s * HL)); }
const hornM = std(0xd9a93f, { metalness: .55, roughness: .3, emissive: 0x2a1c05, side: THREE.DoubleSide });
horn.add(new THREE.Mesh(new THREE.LatheGeometry(hornPts, 36), hornM));
const hr = add(new THREE.TorusGeometry(.278, .012, 8, 36), gold, 0, HL, 0, horn); hr.rotation.x = Math.PI / 2;
add(new THREE.CylinderGeometry(.03, .045, .13, 12), gold, -.38, CAB + .065, -.3, rp);
add(new THREE.SphereGeometry(.045, 12, 10), gold, -.38, CAB + .13, -.3, rp);
// click target (generous, includes the horn)
const rpHit = add(new THREE.BoxGeometry(1.8, 1.1, 1.1), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), -.2, TOP + .5, 0, rp);

// music (drop music.mp3 next to index.html)
const music = new Audio(CONFIG.music); music.loop = true; music.preload = 'auto';
let musicMissing = false; music.addEventListener('error', () => musicMissing = true);
let playing = false, swing = 0, drop = 0, spin = 0, spinW = 0, vol = 0, noteT = 0, rpTip = false, hintTimer = 0;
const showHint = (html, ms = 5000) => { hint.innerHTML = html; hint.classList.remove('gone'); clearTimeout(hintTimer); hintTimer = setTimeout(() => hint.classList.add('gone'), ms); };
const overPlayer = e => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); return ray.intersectObject(rpHit).length > 0; };
canvas.addEventListener('pointerup', e => {
  if (!down || !inside() || letterOpen || Math.hypot(e.clientX - down[0], e.clientY - down[1]) >= 8 || !overPlayer(e)) return;
  playing = !playing;
  if (playing) {
    const p = music.play(); if (p && p.catch) p.catch(err => { if (musicMissing || (err && err.name === 'NotSupportedError')) showHint('The music isn’t here yet 🎵<small>add music.mp3 next to index.html</small>', 6000); });
    if (musicMissing) showHint('The music isn’t here yet 🎵<small>add music.mp3 next to index.html</small>', 6000);
  }
});
canvas.addEventListener('pointermove', e => { if (inside() && !drag && overPlayer(e)) canvas.style.cursor = 'pointer'; });

// floating music notes
const noteTex = (kind, col) => canvasTex(96, 96, g => {
  g.fillStyle = g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 4;
  const head = (x, y) => { g.beginPath(); g.ellipse(x, y, 13, 10, -.4, 0, 7); g.fill(); };
  if (kind === 0) { head(34, 70); g.beginPath(); g.moveTo(45, 66); g.lineTo(45, 18); g.quadraticCurveTo(52, 36, 72, 40); g.stroke(); }
  else { head(26, 72); head(60, 62); g.beginPath(); g.moveTo(37, 68); g.lineTo(37, 22); g.lineTo(71, 14); g.lineTo(71, 58); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(37, 24); g.lineTo(71, 16); g.stroke(); }
});
const noteTexs = [0, 1].flatMap(k => ['#e7c880', '#f4a6b8', '#fbe6b0'].map(c => noteTex(k, c)));
const notes = [], _mp = new THREE.Vector3(), _md = new THREE.Vector3(), _q = new THREE.Quaternion();
function spawnNote() {
  horn.updateWorldMatrix(true, false);
  _mp.set(0, HL, 0).applyMatrix4(horn.matrixWorld); horn.getWorldQuaternion(_q); _md.set(0, 1, 0).applyQuaternion(_q);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTexs[Math.floor(Math.random() * noteTexs.length)], transparent: true, depthWrite: false, fog: false, opacity: 0 }));
  sp.position.copy(_mp).add(new THREE.Vector3(rnd(-.12, .12), 0, rnd(-.12, .12)));
  sp.userData = { t: 0, vx: _md.x * .3 + rnd(-.06, .06), vz: _md.z * .3 + rnd(-.06, .06), vy: .28 + rnd(0, .1), ph: rnd(0, 6.28), s: rnd(.17, .26), spin: rnd(-.5, .5) };
  scene.add(sp); notes.push(sp);
}
function recordStep(dt, t) {
  // arm: swing over the record first, then drop; on pause lift first, then swing back
  if (playing) { swing = Math.min(swing + dt * .9, 1); if (swing > .95) drop = Math.min(drop + dt * 3, 1); }
  else { drop = Math.max(drop - dt * 3, 0); if (drop < .05) swing = Math.max(swing - dt * .9, 0); }
  const prog = music.duration > 0 && isFinite(music.duration) ? music.currentTime / music.duration : (t * .004) % 1;
  armPivot.rotation.y = .25 + (-.1 - .2 * prog - .25) * ease(swing);
  armLift.rotation.x = -.14 * (1 - ease(drop));
  spinW += ((playing && drop > .8 ? 3.4 : 0) - spinW) * Math.min(dt * (playing ? 1.6 : 1.1), 1);
  spin += spinW * dt; vinyl.rotation.y = -spin;
  // volume fade (own variable: some phones ignore audio.volume)
  vol += ((playing ? .8 : 0) - vol) * Math.min(dt * (playing ? 1.6 : 3), 1);
  try { music.volume = Math.max(0, Math.min(1, vol)); } catch (e) {}
  if (!playing && vol < .02 && !music.paused) music.pause();
  hornM.emissiveIntensity = 1 + .5 * Math.sin(t * 6) * (spinW > 1 ? 1 : 0);
  // notes
  if (spinW > 1.2) { noteT -= dt; if (noteT <= 0) { spawnNote(); noteT = rnd(.45, .8); } }
  for (let i = notes.length - 1; i >= 0; i--) {
    const n = notes[i], u = n.userData; u.t += dt; const k = u.t / 3;
    if (k >= 1) { scene.remove(n); n.material.dispose(); notes.splice(i, 1); continue; }
    n.position.x += (u.vx + Math.sin(u.t * 2.2 + u.ph) * .12) * dt; n.position.z += u.vz * dt; n.position.y += u.vy * dt * (1 - k * .4);
    n.scale.setScalar(u.s * (.5 + Math.min(k * 4, 1) * .5)); n.material.rotation = Math.sin(u.t * 2 + u.ph) * .35 + u.spin * u.t * .3;
    n.material.opacity = Math.min(u.t / .3, 1) * Math.min((1 - k) / .35, 1) * .95;
  }
  // gentle nudge the first time you wander close
  if (!rpTip && done && tipShown && hint.classList.contains('gone') && Math.hypot(camera.position.x - RP.x, camera.position.z - RP.z) < 5) {
    rpTip = true; showHint('A record player 🎶<small>click it to play the music</small>', 5000);
  }
}

/* ---------- cats ---------- */
const catGeo = {
  body: new THREE.SphereGeometry(.2, 20, 14), head: new THREE.SphereGeometry(.15, 20, 14), ear: new THREE.ConeGeometry(.065, .13, 4),
  eye: new THREE.SphereGeometry(.028, 10, 8), leg: new THREE.CylinderGeometry(.04, .035, .22, 8), paw: new THREE.SphereGeometry(.055, 10, 8),
  tail: new THREE.CylinderGeometry(.03, .04, .3, 8),
};
function makeCat(c) {
  const g = new THREE.Group(), fur = std(c.body, { roughness: .95 }), acc = std(c.accent, { roughness: .95 });
  const eyeM = new THREE.MeshBasicMaterial({ color: c.eye }), nose = std(0xf2a5b5);
  add(catGeo.body, fur, 0, .3, 0, g).scale.set(1, .92, 1.75);
  add(catGeo.body, acc, 0, .25, .3, g).scale.set(.62, .55, .6);                          // chest patch
  const head = new THREE.Group(); head.position.set(0, .45, .38); g.add(head);
  add(catGeo.head, fur, 0, 0, 0, head).scale.set(1.1, .95, 1);
  add(catGeo.head, acc, 0, -.05, .08, head).scale.set(.5, .38, .45);                      // muzzle
  [-1, 1].forEach(s => {
    add(catGeo.ear, fur, s * .085, .16, -.02, head).rotation.z = -s * .25;
    add(catGeo.eye, eyeM, s * .062, .02, .125, head).scale.set(1, 1.25, .6);
  });
  add(catGeo.eye, nose, 0, -.025, .15, head).scale.setScalar(.7);
  const legs = [[.1, .22], [-.1, .22], [.1, -.2], [-.1, -.2]].map(([x, z]) => {
    const p = new THREE.Group(); p.position.set(x, .22, z); g.add(p);
    add(catGeo.leg, fur, 0, -.11, 0, p); add(catGeo.paw, acc, 0, -.21, .015, p).scale.set(1, .7, 1.25); return p;
  });
  const tail = new THREE.Group(); tail.position.set(0, .34, -.32); tail.rotation.x = -.7; g.add(tail);
  add(catGeo.tail, fur, 0, .15, 0, tail);
  const tip = new THREE.Group(); tip.position.set(0, .3, 0); tip.rotation.x = .8; tail.add(tip);
  add(catGeo.tail, fur, 0, .15, 0, tip);
  g.scale.setScalar(1.25);
  return { g, legs, tail, head };
}
const cats = [
  { body: 0xd9822b, accent: 0xf6e8d0, eye: 0x7fd36b, x: -3.5, z: L / 2 + 9 },
  { body: 0x2a2a30, accent: 0x3a3a44, eye: 0xffd23a, x: 3.8, z: L / 2 + 13 },
  { body: 0xb8bcc6, accent: 0xffffff, eye: 0x6ec1ff, x: -1, z: L / 2 + 15.5 },
].map(c => {
  const m = makeCat(c); m.g.position.set(c.x, .02, c.z); scene.add(m.g);
  return Object.assign(m, { h: rnd(0, 6.28), want: 0, wp: [], idle: rnd(.5, 2), ph: rnd(0, 6), gait: 0, amp: 0, spd: rnd(.85, 1.15), look: rnd(0, 6), stuck: 0 });
});
const catHits = cats.map(c => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(.42, 10, 8), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  m.position.set(0, .3, 0); m.userData.cat = c; c.g.add(m); c.pet = 0; c.pk = 0; c.hop = 0; return m;
});
// where cats may walk: the plaza, plus the doorway and hall once the door is open
const catRegion = (x, z) => (Math.abs(x) <= 7.6 && z >= L / 2 + 1.8 && z <= L / 2 + 17.6) ||
  (openT >= 1.2 && ((Math.abs(x) <= .9 && z >= L / 2 - 1 && z <= L / 2 + 1.9) || (Math.abs(x) <= HW - 1.5 && Math.abs(z) <= L / 2 - .9)));
const catBlocked = (x, z) => Math.hypot(x, z) < 1.5 || Math.hypot(x - RP.x, z - RP.z) < 1.3 || benches.some(b => Math.abs(x) < 1.6 && Math.abs(z - b) < .9) ||
  Math.hypot(x - SIGN.x, z - SIGN.z) < 1.35 ||
  [-1, 1].some(s => (Math.abs(x - s * 6.5) < .7 && Math.abs(z - (L / 2 + 11)) < 1.4) || Math.hypot(x - s * 5.5, z - (L / 2 + 6)) < .45 ||
    Math.hypot(x - s * 5.5, z - (L / 2 + 15)) < .45 || Math.hypot(x - s * archRX, z - archZ) < .85);
const catOK = (x, z) => catRegion(x, z) && !catBlocked(x, z);
function pickRoute(c) {
  const p = c.g.position, inside = p.z < L / 2, wantIn = openT >= 1.2 && Math.random() < .6;
  let q = null;
  for (let k = 0; k < 30 && !q; k++) {
    const x = wantIn ? rnd(-4.8, 4.8) : rnd(-7.2, 7.2), z = wantIn ? rnd(-L / 2 + 2, L / 2 - 2.5) : rnd(L / 2 + 2.2, L / 2 + 17);
    if (catOK(x, z)) q = [x, z];
  }
  const wps = [];
  if (q && inside !== wantIn) wps.push(...(wantIn ? [[0, L / 2 + 2.4], [0, L / 2 - 1.8]] : [[0, L / 2 - 1.8], [0, L / 2 + 2.4]]));
  if (q) wps.push(q);
  c.wp = wps; c.stuck = 0;
}
function catStep(dt, t) {
  cats.forEach(c => {
    const p = c.g.position; let moving = false;
    if (c.carries && letterOpen) c.idle = Math.max(c.idle, .5);
    if (c.pet > 0) {   // being petted: stop, turn to face you
      c.pet -= dt; c.idle = Math.max(c.idle, .4);
      const dh = ((Math.atan2(camera.position.x - p.x, camera.position.z - p.z) - c.h + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      c.h += dh * Math.min(dt * 6, 1);
    }
    c.pk += ((c.pet > 0 ? 1 : 0) - c.pk) * Math.min(dt * 8, 1);
    if (c.hop > 0) c.hop = Math.max(0, c.hop - dt);
    if (c.idle > 0) c.idle -= dt;
    else {
      if (!c.wp.length) pickRoute(c);
      const w = c.wp[0];
      if (!w) c.idle = 1;
      else {
        const dx = w[0] - p.x, dz = w[1] - p.z; c.stuck += dt;
        if (Math.hypot(dx, dz) < .3) { c.wp.shift(); if (!c.wp.length) c.idle = rnd(1.5, 5); }
        else if (c.stuck > 30) { c.wp = []; c.idle = .5; }
        else {
          const base = Math.atan2(dx, dz); let ok = false;
          for (const off of [0, .5, -.5, 1, -1, 1.5, -1.5]) {
            const a = base + off;
            if (catOK(p.x + Math.sin(a) * .35, p.z + Math.cos(a) * .35)) { c.want = a; ok = true; break; }
          }
          if (!ok) { c.wp = []; c.idle = rnd(.3, 1); }
          else {
            const dh = ((c.want - c.h + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
            c.h += dh * Math.min(dt * 5, 1);
            const nx = p.x + Math.sin(c.h) * c.spd * dt, nz = p.z + Math.cos(c.h) * c.spd * dt;
            if (catOK(nx, nz)) { p.x = nx; p.z = nz; moving = true; }
          }
        }
      }
    }
    c.amp += ((moving ? .6 : 0) - c.amp) * Math.min(dt * 8, 1);
    if (moving) c.gait += dt * c.spd * 7;
    c.legs.forEach((l, i) => l.rotation.x = Math.sin(c.gait + (i === 1 || i === 2 ? Math.PI : 0)) * c.amp);
    p.y = .02 + Math.abs(Math.sin(c.gait)) * .012 * (c.amp / .6) + Math.sin(c.hop / .35 * Math.PI) * .09;
    c.g.rotation.y = c.h;
    c.tail.rotation.z = Math.sin(t * 2.2 + c.ph) * (moving ? .12 : .3) * (1 - c.pk) + Math.sin(t * 6) * .12 * c.pk;
    c.tail.rotation.x = -.7 - .45 * c.pk;
    c.head.rotation.y = Math.sin(t * .7 + c.look) * (moving ? .1 : .5) * (1 - c.pk);
    c.head.rotation.x = -.2 * c.pk; c.head.rotation.z = Math.sin(t * 9) * .04 * c.pk;
    c.g.scale.setScalar(1.25 * (1 + Math.sin(t * 40) * .012 * c.pk));   // purr rumble
  });
  heartStep(dt);
}



/* ---------- petting: click a cat ---------- */
const heartTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#ff5c8a'; x.beginPath(); x.moveTo(32, 56); x.bezierCurveTo(4, 36, 6, 10, 24, 10); x.bezierCurveTo(30, 10, 32, 16, 32, 18);
  x.bezierCurveTo(32, 16, 34, 10, 40, 10); x.bezierCurveTo(58, 10, 60, 36, 32, 56); x.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const hearts = [];
function spawnHearts(c) {
  const p = c.g.position;
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false }));
    sp.scale.setScalar(rnd(.12, .2)); sp.position.set(p.x + rnd(-.2, .2), p.y + .75, p.z + rnd(-.2, .2));
    sp.userData = { t: -i * .18, vx: rnd(-.08, .08) }; scene.add(sp); hearts.push(sp);
  }
}
function heartStep(dt) {
  for (let i = hearts.length - 1; i >= 0; i--) {
    const h = hearts[i], u = h.userData; u.t += dt;
    if (u.t < 0) { h.material.opacity = 0; continue; }
    h.position.y += dt * .35; h.position.x += u.vx * dt; h.material.opacity = Math.max(0, 1 - u.t / 1.4);
    if (u.t > 1.4) { scene.remove(h); h.material.dispose(); hearts.splice(i, 1); }
  }
}
let actx = null;
function audio() { if (!actx) { const A = window.AudioContext || window.webkitAudioContext; if (A) actx = new A(); } if (actx && actx.state === 'suspended') actx.resume(); return actx; }
function meow(pitch) {   // synthesized: a glide through two vowel-ish formants
  const a = audio(); if (!a) return; const t = a.currentTime, dur = .7 + Math.random() * .15;
  const o = a.createOscillator(); o.type = 'sawtooth';
  o.frequency.setValueAtTime(400 * pitch, t); o.frequency.exponentialRampToValueAtTime(760 * pitch, t + .2); o.frequency.exponentialRampToValueAtTime(440 * pitch, t + dur);
  const vib = a.createOscillator(), vg = a.createGain(); vib.frequency.value = 6; vg.gain.value = 9 * pitch; vib.connect(vg); vg.connect(o.frequency);
  const out = a.createGain(); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.4, t + .06); out.gain.setValueAtTime(.4, t + dur * .55); out.gain.linearRampToValueAtTime(0, t + dur); out.connect(a.destination);
  [[650, 1100, 4], [1700, 2700, 6]].forEach(([f0, f1, q]) => {
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + .25); f.frequency.exponentialRampToValueAtTime(f0 * 1.1, t + dur);
    o.connect(f); f.connect(out);
  });
  o.start(t); vib.start(t); o.stop(t + dur + .05); vib.stop(t + dur + .05);
}
function purr(start, len) {
  const a = audio(); if (!a) return; const t = a.currentTime + start;
  const buf = a.createBuffer(1, a.sampleRate, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(); src.buffer = buf; src.loop = true;
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
  const pg = a.createGain(); pg.gain.value = .5;
  const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 24; lg.gain.value = .5; lfo.connect(lg); lg.connect(pg.gain);
  const env = a.createGain(); env.gain.setValueAtTime(0, t); env.gain.linearRampToValueAtTime(.35, t + .3); env.gain.setValueAtTime(.35, t + len - .5); env.gain.linearRampToValueAtTime(0, t + len);
  src.connect(lp); lp.connect(pg); pg.connect(env); env.connect(a.destination);
  src.start(t); lfo.start(t); src.stop(t + len + .05); lfo.stop(t + len + .05);
}
const overCat = e => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); const h = ray.intersectObjects(catHits, false)[0]; return h ? h.object.userData.cat : null; };
const PITCH = [1, .8, 1.22];
canvas.addEventListener('pointerup', e => {
  if (!down || letterOpen || Math.hypot(e.clientX - down[0], e.clientY - down[1]) >= 8) return;
  const c = overCat(e); if (!c) return;
  c.pet = 2.6; c.hop = .35; c.idle = Math.max(c.idle, 2.6); spawnHearts(c);
  meow(PITCH[cats.indexOf(c)] || 1); if (Math.random() < .7) purr(.55, 1.7);
});
canvas.addEventListener('pointermove', e => {
  if (drag || letterOpen) return;
  if (overCat(e)) canvas.style.cursor = 'pointer'; else if (openT >= 0 && !inside()) canvas.style.cursor = 'grab';
});

/* ---------- the letter on the cat's back ---------- */
const letterCat = cats[CONFIG.letter.cat] || cats[0];
letterCat.carries = true;
const env = new THREE.Group(); env.position.set(0, .497, -.02); env.rotation.y = .25; letterCat.g.add(env);
const paperM = std(0xf8f0dc, { roughness: .8 }), flapM = std(0xeadfc4, { roughness: .8 });
add(new THREE.BoxGeometry(.2, .012, .15), paperM, 0, .006, 0, env);
const flapShape = new THREE.Shape(); flapShape.moveTo(-.1, .075); flapShape.lineTo(.1, .075); flapShape.lineTo(0, 0); flapShape.closePath();
const flap = new THREE.Mesh(new THREE.ShapeGeometry(flapShape), new THREE.MeshStandardMaterial({ color: 0xeadfc4, roughness: .8, side: THREE.DoubleSide }));
flap.rotation.x = -Math.PI / 2; flap.position.y = .0125; env.add(flap);
const seal = add(new THREE.CylinderGeometry(.026, .026, .008, 20), std(0xb3122b, { roughness: .35, emissive: 0x300008 }), 0, .016, 0, env);
add(new THREE.TorusGeometry(.026, .004, 6, 20), gold, 0, .017, 0, env).rotation.x = Math.PI / 2;
const bow = add(new THREE.SphereGeometry(.012, 8, 8), gold, 0, .02, 0, env);

const letterBtn = document.getElementById('letterBtn'), letterEl = document.getElementById('letter');
document.getElementById('lTo').textContent = CONFIG.letter.to;
document.getElementById('lFrom').textContent = CONFIG.letter.from;
CONFIG.letter.body.forEach(t => { const p = document.createElement('p'); p.textContent = t; document.getElementById('lBody').appendChild(p); });
let letterOpen = false, letterK = 1;
const nearLetter = () => Math.hypot(camera.position.x - letterCat.g.position.x, camera.position.z - letterCat.g.position.z) < 2.4;
const toggleLetter = force => {
  const want = force === undefined ? !letterOpen : force;
  if (want && !nearLetter()) return;
  letterOpen = want; letterEl.classList.toggle('show', want);
  if (want) { pad = 0; for (const k in keys) keys[k] = false; }
};
addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.code === 'KeyF') toggleLetter();
  else if (e.code === 'Escape' && letterOpen) toggleLetter(false);
});
letterBtn.addEventListener('click', () => toggleLetter(true));
letterEl.addEventListener('click', () => toggleLetter(false));

/* ---------- blow out the candles ---------- */
const blowBtn = document.getElementById('blow'), wish = document.getElementById('wish');
let lit = true, flameLv = 1;
const smokeGeo = new THREE.SphereGeometry(.03, 8, 6), smokes = [];
function puff() {
  cakeFlames.forEach((f, i) => {
    let m = smokes[i];
    if (!m) { m = smokes[i] = new THREE.Mesh(smokeGeo, new THREE.MeshBasicMaterial({ color: 0xdcdce4, transparent: true, opacity: 0, depthWrite: false })); scene.add(m); }
    m.userData = { t: -i * .04, x: f.position.x, y: f.position.y, z: f.position.z }; m.visible = true;
  });
}
blowBtn.addEventListener('click', () => {
  lit = !lit;
  if (!lit) {
    puff(); wish.classList.add('show'); setTimeout(() => wish.classList.remove('show'), 4000);
    blowBtn.textContent = '🕯️ Relight the candles';
  } else blowBtn.textContent = '🎂 Blow out the candles';
});

/* ---------- loop ---------- */
try { lightVis(true); renderer.compile(scene, camera); lightVis(false); renderer.compile(scene, camera); } catch (err) { lightVis(false); }
const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
  doorStep(dt, t);
  const f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) + pad;
  const s = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0);
  if (!letterOpen && keys.ArrowLeft) yaw += 1.6 * dt;
  if (!letterOpen && keys.ArrowRight) yaw -= 1.6 * dt;
  const sp = 3.6 * dt, sy = Math.sin(yaw), cy = Math.cos(yaw);
  const px = camera.position.x, pz = camera.position.z;
  if (!busy && !letterOpen) {
    const x = px + (-sy * f + cy * s) * sp, z = pz + (-cy * f - sy * s) * sp;
    if (ok(x, z)) { camera.position.x = x; camera.position.z = z; }
    else if (ok(x, pz)) camera.position.x = x;
    else if (ok(px, z)) camera.position.z = z;
  }
  const gy = onBench(camera.position.x, camera.position.z) ? BENCH_H : 0;   // floor height under you
  const grounded = jy <= gy + .001 && vy <= 0;
  if ((keys.Space || padJump) && grounded && !busy) vy = 5.6;
  if (!grounded || vy > 0) { vy -= 18 * dt; jy += vy * dt; if (jy <= gy && vy <= 0) { jy = gy; vy = 0; } }
  else jy = gy;
  if (!busy) camera.position.y = 1.65 + jy;
  camera.rotation.set(pitch, yaw, 0);
  flames.forEach((m, i) => { m.scale.y = 1.8 + Math.sin(t * 18 + i * 2) * .35; m.scale.x = m.scale.z = 1 + Math.sin(t * 14 + i) * .12; });
  flameLv += ((lit ? 1 : 0) - flameLv) * Math.min(dt * (lit ? 4 : 10), 1);
  candleLight.intensity = (6 + Math.sin(t * 17) * .8 + Math.random() * .6) * flameLv * (1 + .6 * moodT);
  cakeFlames.forEach((m, i) => { const k = flameLv < .03 ? 0 : flameLv; m.visible = k > 0; m.scale.set((1 + Math.sin(t * 14 + i) * .12) * k, (1.8 + Math.sin(t * 18 + i * 2) * .35) * k, (1 + Math.sin(t * 14 + i) * .12) * k); });
  banner.rotation.z = Math.sin(t * .8) * .012;
  swayers.forEach(([g, p]) => { g.rotation.z = Math.sin(t * .9 + p) * .025; g.rotation.x = Math.cos(t * .7 + p) * .02; });
  bm2[0].color.setScalar((.7 + .3 * Math.sin(t * 2.3)) * (1 + .6 * moodT)); bm2[1].color.setScalar((.7 + .3 * Math.sin(t * 2.3 + 3)) * (1 + .6 * moodT));
  moodT += ((mood ? 1 : 0) - moodT) * Math.min(dt * 3, 1);
  ceilLights.forEach(l => l.intensity = 200 * (1 - moodT));
  pictureSpots.forEach(l => l.intensity = 170 * moodT);
  hemi.intensity = 2.4 - 1.85 * moodT; hemi.color.lerpColors(cDay, cNight, moodT);
  skyMat.color.lerpColors(cWhite, cSkyDark, moodT); lanternMat.color.lerpColors(cLan, cLanDark, moodT);
  barMat.emissive.lerpColors(cE0, cE1, moodT); barMat.emissiveIntensity = 1 + 1.6 * moodT;
  led.color.lerpColors(cLedOff, cLedOn, moodT); lever.rotation.x += ((mood ? -.5 : .5) - lever.rotation.x) * Math.min(dt * 18, 1);
  if (done && !tipShown) {
    tipShown = true; hint.innerHTML = 'Psst… there’s a light switch by the door 💡<small>turn around and give it a click</small>';
    hint.classList.remove('gone'); setTimeout(() => hint.classList.add('gone'), 7000);
  }
  catStep(dt, t); recordStep(dt, t);
  smokes.forEach(m => {
    const u = m.userData; if (!m.visible) return; u.t += dt;
    if (u.t < 0) { m.material.opacity = 0; return; }
    const k = u.t / 2.4; if (k >= 1) { m.visible = false; return; }
    m.position.set(u.x + Math.sin(u.t * 3 + u.x * 9) * .05 * k, u.y + u.t * .32, u.z + Math.cos(u.t * 2.5 + u.z * 9) * .05 * k);
    m.scale.setScalar(1 + k * 4); m.material.opacity = .5 * (1 - k) * (1 - k);
  });
  archB.forEach(([m, y0, ph]) => { m.position.y = y0 + Math.sin(t * .9 + ph) * .03; });
  blowBtn.classList.toggle('show', done && Math.hypot(camera.position.x, camera.position.z) < 3.6);
  letterK += ((letterOpen ? 0 : 1) - letterK) * Math.min(dt * 5, 1);
  env.visible = letterK > .02; env.scale.setScalar(Math.max(letterK, .001));
  env.position.y = .497 + Math.sin(t * 2.4) * .004; env.rotation.z = Math.sin(t * 1.7) * .03;
  letterBtn.classList.toggle('show', !letterOpen && nearLetter());
  renderer.render(scene, camera);
});
