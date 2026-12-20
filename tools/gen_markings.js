// Marquages au sol français : textures 64x64, modèles, blockstates, recettes et traductions.
// Usage : node tools/gen_markings.js   (_1 à _3 = _0 tourné de 90°, 180°, 270° sens horaire)
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const RES = path.join(__dirname, '..', 'src', 'main', 'resources');
const A = path.join(RES, 'assets', 'flenixroads');
const N = 64;

// ---------------- formes (coordonnées 0..64, y=0 = vers l'avant)
const rect = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
const poly = (...p) => (x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
  const [a, b] = p[i], [d, e] = p[j]; if ((b > y) != (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
const any = (...s) => (x, y) => s.some(f => f(x, y));
const mod = (a, n) => ((a % n) + n) % n;
const mirror = f => (x, y) => f(64 - x, y);
const stroke = (w, ...p) => (x, y) => p.slice(1).some((b, i) => { const a = p[i], dx = b[0] - a[0], dy = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy) <= w / 2; });
/** Pointe de flèche : sommet (x,y), direction (dx,dy). */
const head = (x, y, dx, dy, len = 14, half = 10) => { const l = Math.hypot(dx, dy); dx /= l; dy /= l;
  const bx = x - dx * len, by = y - dy * len; return poly([x, y], [bx - dy * half, by + dx * half], [bx + dy * half, by - dx * half]); };

const up = any(rect(29, 14, 35, 64), head(32, 1, 0, -1));
const left = any(rect(15, 31, 35, 37), head(3, 34, -1, 0));
const shaft = rect(29, 31, 35, 64);
const merge = any(stroke(7, [42, 66], [42, 46], [24, 22]), head(16, 11, -3, -4));
const uturn = any(rect(41, 24, 47, 64), (x, y) => y < 24 && Math.abs(Math.hypot(x - 32, y - 24) - 12) <= 3,
  rect(17, 24, 23, 38), head(20, 52, 0, 1));

const F5 = { S: '01111,10000,10000,01110,00001,00001,11110', T: '11111,00100,00100,00100,00100,00100,00100',
  O: '01110,10001,10001,10001,10001,10001,01110', P: '11110,10001,10001,11110,10000,10000,10000',
  B: '11110,10001,10001,11110,10001,10001,11110', U: '10001,10001,10001,10001,10001,10001,01110',
  A: '01110,10001,10001,11111,10001,10001,10001', X: '10001,10001,01010,00100,01010,10001,10001',
  I: '111,010,010,010,010,010,111', 0: '01110,10001,10001,10001,10001,10001,01110',
  2: '01110,10001,00001,00010,00100,01000,11111', 3: '11110,00001,00001,01110,00001,00001,11110',
  5: '11111,10000,11110,00001,00001,10001,01110' };
const F3 = { L: '100,100,100,100,111', I: '111,010,010,010,111', V: '10001,10001,01010,01010,00100', R: '110,101,110,101,101',
  A: '010,101,111,101,101', S: '011,100,010,001,110', O: '111,101,101,101,111', N: '1001,1101,1011,1001,1001' };
function word(text, font = F5) {
  const g = [...text].map(c => font[c].split(','));
  const units = g.reduce((s, l) => s + l[0].length, 0) + g.length - 1;
  const sx = Math.min(4, (units > 30 ? 62 : 56) / units), x0 = 32 - units * sx / 2, sy = 48 / g[0].length;
  return (x, y) => { let u = (x - x0) / sx; const r = Math.floor((y - 8) / sy);
    for (const l of g) { const w = l[0].length; if (u >= 0 && u < w) return r >= 0 && r < l.length && l[r][Math.floor(u)] == '1'; u -= w + 1; }
    return false; };
}

// ---------------- blocs : [id, [fr, en, forme, jaune?] x4]
const BLOCKS = [
  ['marking_crossing', [
    ['Passage piéton', 'Pedestrian crossing', rect(16, 0, 48, 64)],
    ['Ligne de stop', 'Stop line', rect(0, 26, 64, 38)],
    ['Ligne de cédez-le-passage', 'Give way line', (x, y) => y >= 29 && y < 35 && mod(x, 32) >= 6 && mod(x, 32) < 26],
    ['Triangles de cédez-le-passage', 'Give way triangles', any(poly([4, 16], [28, 16], [16, 48]), poly([36, 16], [60, 16], [48, 48]))]]],
  ['marking_arrow', [
    ['Flèche tout droit ou gauche', 'Straight or left arrow', any(up, left, shaft)],
    ['Flèche tout droit ou droite', 'Straight or right arrow', any(up, mirror(left), shaft)],
    ['Flèche gauche ou droite', 'Left or right arrow', any(left, mirror(left), shaft)],
    ['Flèche trois directions', 'Three way arrow', any(up, left, mirror(left), shaft)]]],
  ['marking_merge', [
    ['Flèche de rabattement à gauche', 'Merge left arrow', merge],
    ['Flèche de rabattement à droite', 'Merge right arrow', mirror(merge)],
    ['Flèche demi-tour', 'U-turn arrow', uturn],
    ['Triangles de ralentisseur', 'Speed bump triangles', any(poly([6, 56], [26, 56], [16, 8]), poly([38, 56], [58, 56], [48, 8]))]]],
  ['marking_word', [
    ['STOP', 'STOP', word('STOP')], ['BUS', 'BUS', word('BUS')], ['TAXI', 'TAXI', word('TAXI')],
    ['Livraison', 'Delivery', word('LIVRAISON', F3), true]]],
  ['marking_speed', [
    ['Limitation 20', 'Speed limit 20', word('20')], ['Limitation 30', 'Speed limit 30', word('30')],
    ['Limitation 50', 'Speed limit 50', word('50')],
    ['Borne de recharge', 'Charging point', any(stroke(4, [12, 8], [40, 8], [40, 56], [12, 56], [12, 8]),
      poly([30, 14], [17, 35], [25, 35], [21, 51], [35, 28], [27, 28]), stroke(4, [40, 40], [50, 40], [52, 24]), rect(46, 14, 58, 26))]]],
  ['marking_area', [
    ['Zébras hachurés', 'Hatched area', (x, y) => mod(x + y, 32) < 12],
    ['Chevrons', 'Chevrons', (x, y) => mod(y - Math.abs(x - 32), 32) < 12],
    ['Zigzag d\'arrêt de bus', 'Bus stop zigzag', (x, y) => Math.abs(x - (18 + 28 * (1 - Math.abs(y - 32) / 32))) < 4, true],
    ['Traversée vélo', 'Cycle crossing', (x, y) => mod(y, 32) >= 8 && mod(y, 32) < 24 && ((x >= 4 && x < 20) || (x >= 44 && x < 60))]]],
  ['marking_parking', [
    ['Ligne pointillée', 'Dashed line', (x, y) => x >= 29 && x < 35 && mod(y, 32) >= 6 && mod(y, 32) < 26],
    ['Angle de stationnement', 'Parking corner', any(rect(29, 29, 35, 64), rect(29, 29, 64, 35))],
    ['T de stationnement', 'Parking tee', any(rect(0, 29, 64, 35), rect(29, 32, 35, 64))],
    ['Pointillés de piste cyclable', 'Cycle lane dashes', (x, y) => x >= 29 && x < 35 && mod(y, 16) >= 4 && mod(y, 16) < 12]]],
];

// ---------------- PNG
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc = b => { let c = ~0; for (const v of b) c = crcT[(c ^ v) & 255] ^ (c >>> 8); return (~c) >>> 0; };
function chunk(t, d) { const o = Buffer.alloc(12 + d.length); o.writeUInt32BE(d.length, 0); o.write(t, 4); d.copy(o, 8);
  o.writeUInt32BE(crc(o.subarray(4, 8 + d.length)), 8 + d.length); return o; }
function png(px) {
  const h = Buffer.alloc(13); h.writeUInt32BE(N, 0); h.writeUInt32BE(N, 4); h[8] = 8; h[9] = 6;
  const raw = Buffer.alloc(N * (N * 4 + 1));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) Buffer.from(px[y * N + x]).copy(raw, y * (N * 4 + 1) + 1 + x * 4);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
function draw(shape, yellow) {
  const g = Array.from({ length: 64 }, rnd), lerp = (a, b, t) => a + (b - a) * t, G = (i, j) => g[mod(j, 8) * 8 + mod(i, 8)];
  const base = yellow ? [232, 214, 8] : [239, 239, 239];
  const px = [];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let cov = 0; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (shape(x + (i + .5) / 4, y + (j + .5) / 4)) cov++;
    if (cov < 8) { px.push([0, 0, 0, 0]); continue; }
    const i = x >> 3, j = y >> 3, fx = (x % 8) / 8, fy = (y % 8) / 8;
    const n = (lerp(lerp(G(i, j), G(i + 1, j), fx), lerp(G(i, j + 1), G(i + 1, j + 1), fx), fy) - .5) * 20 + (rnd() - .5) * 10;
    px.push([...base.map(c => Math.max(0, Math.min(255, Math.round(c + n)))), 255]);
  }
  return px;
}
const rotate = px => px.map((_, k) => { const x = k % N, y = (k / N) | 0; return px[(N - 1 - x) * N + y]; });

// ---------------- ressources
const write = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.isBuffer(o) ? o : JSON.stringify(o, null, 2) + '\n'); };
const lang = { fr_fr: {}, en_us: {} };
for (const [id, designs] of BLOCKS) {
  const tex = id.replace('_', '');
  designs.forEach(([fr, en, shape, yellow], v) => {
    let px = draw(shape, yellow);
    for (let r = 0; r < 4; r++, px = rotate(px)) write(path.join(A, 'textures', 'block', `${tex}_${v * 4 + r}.png`), png(px));
    for (let m = v * 4; m < v * 4 + 4; m++) {
      lang.fr_fr[`block.flenixroads.${id}.${m}`] = 'Peinture : ' + fr;
      lang.en_us[`block.flenixroads.${id}.${m}`] = 'Paint: ' + en;
    }
  });
  for (const l in lang) lang[l][`block.flenixroads.${id}`] = lang[l][`block.flenixroads.${id}.0`];
  write(path.join(A, 'blockstates', id + '.json'), { variants: { '': { model: 'flenixroads:block/' + id } } });
  write(path.join(A, 'models', 'block', id + '.json'), { textures: { particle: `flenixroads:block/${tex}_0` } });
  write(path.join(A, 'models', 'item', id + '.json'), { parent: 'flenixroads:block/' + id });
  write(path.join(RES, 'data', 'flenixroads', 'recipes', id + '.json'), { type: 'minecraft:stonecutting',
    ingredient: { item: designs.every(d => d[3]) ? 'minecraft:yellow_dye' : 'minecraft:white_dye' }, result: 'flenixroads:' + id, count: 4 });
}
// traductions : ajout en fin de fichier, sans reformater l'existant
for (const l in lang) {
  const f = path.join(A, 'lang', l + '.json'), cur = fs.readFileSync(f, 'utf8'), old = JSON.parse(cur);
  const add = Object.entries(lang[l]).filter(([k]) => !(k in old)).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
  if (add.length) fs.writeFileSync(f, cur.replace(/\s*}\s*$/, ',\n' + add.join(',\n') + '\n}\n'));
  JSON.parse(fs.readFileSync(f, 'utf8'));
}

// planche de contrôle : chaque motif répété 2x2 sur fond asphalte
if (process.argv[2]) {
  const read = require('./pngread.js'), S = 132, W = S * 8, H = S * 4, out = [];
  BLOCKS.forEach(([id], b) => { for (let v = 0; v < 4; v++) {
    const t = read(path.join(A, 'textures', 'block', `${id.replace('_', '')}_${v * 4}.png`)), col = b < 4 ? v : v + 4, row = b % 4;
    for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const p = t.px[(y % 64) * 64 + x % 64];
      out[(row * S + y) * W + col * S + x] = p[3] ? p : [70, 70, 70, 255]; } } });
  const h = Buffer.alloc(13); h.writeUInt32BE(W, 0); h.writeUInt32BE(H, 4); h[8] = 8; h[9] = 6;
  const raw = Buffer.alloc(H * (W * 4 + 1));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) Buffer.from(out[y * W + x] || [255, 0, 255, 255]).copy(raw, y * (W * 4 + 1) + 1 + x * 4);
  fs.writeFileSync(process.argv[2], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
}
console.log(BLOCKS.length * 16 + ' textures');
