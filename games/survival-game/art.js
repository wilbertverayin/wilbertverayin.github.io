const TAU = Math.PI * 2;
function sprite(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w * 3; c.height = h * 3; c.w = w; c.h = h;
  const g = c.getContext('2d');
  g.scale(3, 3); g.translate(w / 2, h / 2); g.lineCap = g.lineJoin = 'round';
  draw(g);
  return c;
}
const fill = (g, color, path) => { g.fillStyle = color; g.fill(new Path2D(path)); };
const line = (g, color, width, path) => { g.strokeStyle = color; g.lineWidth = width; g.stroke(new Path2D(path)); };
const dot = (g, color, x, y, r, ry = r) => { g.fillStyle = color; g.beginPath(); g.ellipse(x, y, r, ry, 0, 0, TAU); g.fill(); };
const mirror = (g, draw) => { draw(); g.save(); g.scale(-1, 1); draw(); g.restore(); };
const DANGER = '#ff2f45', FRIEND = '#3dffd2', SHADE = '#0a0a14';
function edged(img, color, width, core) {
  const k = img.width / img.w, pad = 6, layer = () => { const c = document.createElement('canvas'); c.width = img.width + pad * 2 * k; c.height = img.height + pad * 2 * k; return c; };
  const solid = layer(), s = solid.getContext('2d', { willReadFrequently: true }), rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
  s.drawImage(img, pad * k, pad * k);
  const data = s.getImageData(0, 0, solid.width, solid.height), px = data.data;
  for (let i = 0; i < px.length; i += 4) { px[i] = rgb[0]; px[i + 1] = rgb[1]; px[i + 2] = rgb[2]; px[i + 3] = px[i + 3] > 130 ? 255 : 0; }
  s.putImageData(data, 0, 0);
  const stamp = (g, r) => { for (let i = 0; i < 12; i++) g.drawImage(solid, Math.cos(i / 12 * TAU) * r * k, Math.sin(i / 12 * TAU) * r * k); };
  const c = layer(), g = c.getContext('2d');
  stamp(g, width + 1.1); g.globalCompositeOperation = 'source-in'; g.fillStyle = SHADE; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over';
  stamp(g, width);
  if (core) { const dark = layer(), d = dark.getContext('2d'); stamp(d, width * .5); d.globalCompositeOperation = 'source-in'; d.fillStyle = core; d.fillRect(0, 0, dark.width, dark.height); g.drawImage(dark, 0, 0); }
  g.drawImage(img, pad * k, pad * k);
  g.globalCompositeOperation = 'destination-over'; g.shadowColor = color; g.shadowBlur = 5 * k; g.drawImage(solid, 0, 0);
  c.w = img.w + pad * 2; c.h = img.h + pad * 2; c.low = img.w * .4;
  return c;
}
const glow = (r, color) => sprite(r * 2, r * 2, g => shine(g, r, color));
function shine(g, r, color) {
  const f = g.createRadialGradient(0, 0, 0, 0, 0, r);
  f.addColorStop(0, color); f.addColorStop(1, color.slice(0, 7) + '00');
  dot(g, f, 0, 0, r);
}
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const ragged = (g, seed, n, inner, outer, color) => { const R = seeded(seed); g.fillStyle = color; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, d = i % 2 ? inner * (.85 + R() * .3) : outer * (.7 + R() * .3); g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); g.fill(); };

/* ---------- creatures: lacy ink ferns ---------- */
function fern(g, seed, r, arms, color, px = 1) {
  const R = seeded(seed), dab = (x, y, z = px) => g.fillRect(Math.round(x / px) * px, Math.round(y / px) * px, z, z);
  g.fillStyle = color;
  const twig = (x, y, a, len, deep) => {
    let next = px * (1.6 + R()), side = R() < .5 ? 1 : -1;
    for (let s = 0; s < len; s += px * .7) {
      x += Math.cos(a) * px * .7; y += Math.sin(a) * px * .7; a += (R() - .5) * .09;
      dab(x, y, len - s < px * 2.2 && deep < 2 ? px * 2 : px);
      if (deep && s > next) {
        next = s + px * (deep > 1 ? 2.4 + R() * 1.2 : 1.9 + R()); side = -side;
        twig(x, y, a + side * 1.02, deep > 1 ? Math.min(r * .5, (len - s) * .6 + px * 2) * (.7 + R() * .4) : px * (1.6 + R() * 2.2), deep - 1);
      }
    }
  };
  dot(g, color, 0, 0, r * .2);
  for (let i = 0; i < arms; i++) twig(0, 0, i * TAU / arms + (R() - .5) * .3, r * (.78 + R() * .3), 2);
}
function specks(g, seed, r, n, colors, px = 1.5) {
  const R = seeded(seed);
  for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * r; g.fillStyle = colors[i % colors.length]; g.fillRect(Math.round(Math.cos(a) * d / px) * px, Math.round(Math.sin(a) * d / px) * px, px, px); }
}
const BREED = {
  moth: [17, 8, g => {}],
  beetle: [25, 17, (g, seed, r) => specks(g, seed, r * .62, 46, ['#e01c0c', '#8f0f06', '#ff3a1e'], 1)],
  dragon: [18, 10, (g, seed, r) => { fern(g, seed, r * .5, 7, '#a4d41a', r > 20 ? 1 : 2 / 3); specks(g, seed, r * .55, 14, ['#c6f03c', '#7da012'], 1); }],
  spider: [14, 7, (g, seed, r) => fern(g, seed, r * .36, 5, '#ffffff', r > 20 ? 1 : 2 / 3)],
  wasp: [20, 15, (g, seed, r) => { dot(g, '#000000', 0, 0, r * .62); ragged(g, seed, 26, r * .46, r * .52, '#ff1406'); }],
};
const inkBeast = (kind, k, v, fine = 1) => {
  const [r, arms, heart] = BREED[kind], seed = k * 31 + v * 7 + 5, R = r * fine, w = R * 2 + 8 * fine;
  const body = (g, c) => { if (arms > 12) dot(g, c, 0, 0, R * .68); fern(g, seed, R, fine > 1 ? arms + 7 : arms + 2, c, fine > 1 ? 1 : 2 / 3); };
  const make = draw => { const c = sprite(w, w, draw); c.w /= fine; c.h /= fine; return c; };
  return {
    ink: make(g => { body(g, '#000000'); heart(g, seed + 1, R); }),
    hit: make(g => body(g, '#ffffff')),
    ice: make(g => { body(g, '#9adcf0'); specks(g, seed + 2, R * .7, 20 * fine, ['#ffffff'], 1); }),
  };
};
const INK_HERD = Object.fromEntries(Object.keys(BREED).map((kind, k) => [kind, Object.assign([0, 1, 2, 3, 4].map(v => inkBeast(kind, k, v)), { big: inkBeast(kind, k, 5, 2.4) })]));

const figure = 'M-5-21Q0-18 2-10L9-8Q5-6 3-6L4-2Q7 5 5 13L7 17L3 15L1 18L-3 15L-7 18L-9 14L-17 16Q-9 8-6 0L-4-6L-10-8L-3-10Q-2-16-5-21z';
const fireball = w => sprite(w, w, g => { shine(g, w / 2, '#ff3c00c0'); dot(g, '#ff3a08', 0, 0, w * .31); dot(g, '#ff9226', 0, 0, w * .25); dot(g, '#ffee96', 0, 0, w * .2); });
const blaze = (w, seed) => sprite(w, w, g => { const r = w / 2; shine(g, r, '#ff3c00c0'); ragged(g, seed, 44, r * .76, r * .88, '#ff3a08'); ragged(g, seed + 1, 40, r * .62, r * .72, '#ff8a1e'); ragged(g, seed + 2, 34, r * .46, r * .56, '#ffee96'); });
const sickle = 'M-14-44Q30-22 30 0Q30 22-14 44Q13 20 13 0Q13-20-14-44z', edge = 'M-10-41Q29-21 29 0Q29 21-10 41Q20 20 20 0Q20-20-10-41z';
const orb = (w, a, b) => sprite(w, w, g => { shine(g, w / 2, a + 'c0'); dot(g, a, 0, 0, w / 4); dot(g, b, 0, 0, w / 9); });
const box = (body, edge, halo) => sprite(44, 44, g => { dot(g, halo + '30', 0, 0, 21); line(g, halo + '90', 1.4, 'M0-19A19 19 0 1 1-.1-19'); fill(g, edge, 'M0-15L11 0L0 15L-11 0z'); fill(g, body, 'M0-11L8 0L0 11L-8 0z'); });
const spikes = color => sprite(80, 80, g => {
  const R = seeded(9);
  shine(g, 38, color + '70');
  for (let i = 0; i < 11; i++) { g.save(); g.rotate(i * TAU / 11 + R() * .45); const h = i % 3 ? 14 + R() * 12 : 32 + R() * 7; fill(g, i % 2 ? color : '#ffffff', `M-1.5 0L${(R() * 2 - 1).toFixed(1)}-${h.toFixed(1)}L1.5 0z`); g.restore(); }
  specks(g, 10, 30, 46, ['#ffffff', color], 1); ragged(g, 11, 9, 3, 8, '#ffffff');
});
const cog = (w, seed) => sprite(w, w, g => { const r = w / 2; shine(g, r, '#a8d81060'); ragged(g, seed, 11, r * .7, r * .98, '#a8d810'); ragged(g, seed + 1, 7, r * .16, r * .4, '#2a3608'); specks(g, seed + 2, r * .75, w / 3, ['#d4f64a', '#7da012'], 1); });
const spiral = (g, color, width, turns, r) => { g.strokeStyle = color; g.lineWidth = width; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * turns * TAU, d = i / 60 * r; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.stroke(); };

const ART = {
  keeper: sprite(40, 48, g => { g.strokeStyle = '#ffffff68'; g.lineWidth = 1.6; g.stroke(new Path2D(figure)); fill(g, '#000000', figure); }),
  spark: sprite(26, 26, g => { shine(g, 13, '#6fc6ffc0'); fill(g, '#ffffff', 'M0-9Q1.5-1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5-9 0Q-1.5-1.5 0-9z'); }),
  flies: sprite(34, 34, g => { shine(g, 16, '#7fd0f0a0'); fill(g, '#8fdcf4', 'M2-15Q0-8 6-3Q11 5 5 10Q0 14-5 10Q-11 4-5-2Q0-6 2-15z'); fill(g, '#ffffff', 'M1-4Q5 2 3 7Q0 10-3 7Q-5 3 1-4z'); }),
  flare: fireball(30),
  mote: orb(12, '#3f9dff', '#ffffff'),
  halo: glow(150, '#ffffff1c'),
  ember: glow(20, '#ff7a1ed0'),
  mana1: orb(17, '#3f9dff', '#ffffff'), mana4: orb(23, '#ffb020', '#ffffff'), mana15: orb(32, '#e9dcff', '#ffffff'), life: sprite(34, 34, g => { shine(g, 17, '#ff2a4ac0'); const h = 'M0 10Q-13 0-9-6Q-4-11 0-5Q4-11 9-6Q13 0 0 10z'; line(g, '#ffffff', 3.4, h); fill(g, '#ff1f43', h); fill(g, '#ffffff', 'M-6-5Q-4-7-3-4Q-5-3-6-1Q-8-3-6-5z'); }),
  ward: orb(34, '#8fe6ff', '#ffffff'), frenzy: orb(34, '#ff9a2e', '#fff0d0'), greed: orb(34, '#ffd21e', '#ffffff'), cleanse: orb(34, '#ffffff', '#ffffff'),
  chest: box('#ffffff', '#000000', '#ffffff'), black: box('#000000', '#ff3b2a', '#ff3b2a'),
  pot: blaze(36, 3), star: sprite(60, 60, g => { shine(g, 30, '#ff3c00c0'); ragged(g, 31, 16, 17, 26, '#ff7a12'); ragged(g, 32, 12, 14, 19, '#ffd63c'); ragged(g, 33, 10, 11, 14, '#5a1c08'); specks(g, 34, 10, 22, ['#ff9a2e', '#000000']); }),
  puff: sprite(48, 38, g => { shine(g, 19, '#ff3c0090'); fill(g, '#ff4a12', 'M-12 0Q-10-12 2-12Q8-14 21-9Q15-5 22-1Q15 3 20 9Q8 13 1 12Q-10 12-12 0z'); fill(g, '#ff9a2e', 'M-9 0Q-7-8 2-8Q8-8 14-4Q9 0 15 5Q6 9 1 8Q-7 8-9 0z'); fill(g, '#ffe98c', 'M-6 0Q-4-5 2-5Q8-2 6 0Q8 3 1 5Q-4 5-6 0z'); }),
  blast: blaze(120, 41), streak: sprite(80, 16, g => { const f = g.createLinearGradient(-40, 0, 40, 0); f.addColorStop(0, '#ffffff00'); f.addColorStop(.7, '#ffffff30'); f.addColorStop(1, '#ffffff90'); fill(g, f, 'M-40 0Q20-7 36-7Q40-6 40 0Q40 6 36 7Q20 7-40 0z'); }),
  sickle: sprite(76, 96, g => { g.save(); g.shadowColor = '#ffffff'; g.shadowBlur = 22; fill(g, '#dfe8eac0', sickle); g.restore(); fill(g, '#ffffff', edge); }),
  rime: sprite(180, 180, g => {
    const R = seeded(77), f = g.createRadialGradient(0, 0, 30, 0, 0, 84);
    f.addColorStop(0, '#8fe6ff00'); f.addColorStop(1, '#8fe6ff70'); dot(g, f, 0, 0, 84);
    for (let i = 0; i < 44; i++) { g.save(); g.rotate(i * TAU / 44 + R() * .1); g.translate(0, -70 - R() * 8); const h = 8 + R() * 11, w = 2 + R() * 2.4; fill(g, i % 3 ? '#8fe6ff' : '#ffffff', `M0-${h}L${w} 0L0 ${h * .7}L-${w} 0z`); g.restore(); }
    fern(g, 78, 66, 9, '#c9f3ffb0', 1.4);
  }),
  dust: sprite(80, 80, g => {
    shine(g, 39, '#f4f4f040');
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, d = 21 + i % 3 * 3; dot(g, i % 2 ? '#e4e4de90' : '#f4f4f090', Math.cos(a) * d, Math.sin(a) * d, 11 + i % 2 * 3); }
    dot(g, '#f4f4f0a0', 0, 0, 23); dot(g, '#8c8c86a0', 0, 0, 12);
    for (let i = 0; i < 3; i++) { g.save(); g.rotate(i * TAU / 3); spiral(g, '#a4a49cb0', 2.2, .7, 31); g.restore(); }
    specks(g, 4, 38, 40, ['#ffffff', '#c4c4bc'], 1);
  }),
  pollen: cog(24, 51),
  hailstone: sprite(26, 26, g => { shine(g, 13, '#9ae4ff90'); fill(g, '#d8f5ff', 'M0-13L4-2L2 13L-2 13L-4-2z'); fill(g, '#ffffff', 'M0-13L1.4-2L0 12L-1.4-2z'); }),
  drop: sprite(56, 60, g => { line(g, '#26c9d860', 14, 'M-2-28Q8-14 8 0Q8 14-2 28'); line(g, '#5ff0ea', 6, 'M2-28Q13-14 13 0Q13 14 2 28'); line(g, '#ffffff', 2, 'M5-27Q16-13 16 0Q16 13 5 27'); specks(g, 6, 24, 26, ['#ffffff', '#5ff0ea']); }),
  paper: sprite(42, 42, g => { shine(g, 21, '#f4f03cc0'); dot(g, '#f6f266', 0, 0, 11); dot(g, '#fffcc4', 0, 0, 8.5); }),
  shot: sprite(30, 12, g => { fill(g, '#ffffffa0', 'M-14 0L4-3.4L14 0L4 3.4z'); fill(g, '#ffffff', 'M-6 0L6-1.8L14 0L6 1.8z'); }),
  burst: spikes('#ffffff'), frostBurst: spikes('#8fe6ff'), gasBurst: cog(80, 61),
  pool: sprite(80, 80, g => { shine(g, 40, '#ff3c0080'); fern(g, 21, 37, 14, '#e03008', 1.2); fern(g, 22, 27, 12, '#ff7a12', 1.2); fern(g, 23, 16, 9, '#ffd63c', 1.2); }),
  sigil: sprite(200, 200, g => {
    const c = '#7cc8e4', at = (i, r) => [Math.cos(i * TAU / 6 - TAU / 4) * r, Math.sin(i * TAU / 6 - TAU / 4) * r], R = seeded(12);
    g.strokeStyle = c;
    for (const [r, w] of [[97, 1.6], [76, 1.2], [72, 1]]) { g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
    g.lineWidth = 1.2;
    for (const from of [0, 1]) { g.beginPath(); for (let i = 0; i < 3; i++) g.lineTo(...at(from + i * 2, 71)); g.closePath(); g.stroke(); }
    for (let i = 0; i < 26; i++) {
      g.save(); g.rotate(i * TAU / 26); g.translate(0, -86.5); g.beginPath();
      const pick = Math.floor(R() * 5), z = 3 + R() * 2.5;
      if (pick === 0) g.arc(0, 0, z * .8, 0, TAU); else if (pick === 1) { g.moveTo(-z, z); g.lineTo(0, -z); g.lineTo(z, z); } else if (pick === 2) { g.moveTo(0, -z); g.lineTo(0, z); g.moveTo(-z * .7, 0); g.lineTo(z * .7, -z * .4); } else if (pick === 3) { g.moveTo(-z * .6, -z); g.lineTo(-z * .6, z); g.moveTo(z * .6, -z); g.lineTo(z * .6, z); } else { g.arc(0, 0, z, 0, TAU / 2); g.moveTo(0, -z); g.lineTo(0, z); }
      g.stroke(); g.restore();
    }
  }),
};

/* ---------- grounds, one after another through the night ---------- */
const PLOT = 420;
const INK_GROUNDS = [['#7e8469', '#70765c', 'grass'], ['#5e5e5c', '#50504e', 'slab'], ['#ab8260', '#97704f', 'crack'], ['#5a5f6d', '#4d5260', 'crack'], ['#54543f', '#474735', 'road']].map(([base, shade, style], n) => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), K = 1.5, tiled = style === 'slab' || style === 'road';
  c.width = c.height = PLOT * K; g.scale(K, K);
  g.fillStyle = base; g.fillRect(0, 0, PLOT, PLOT);
  const scatter = (seed, draw) => { for (const x of [-PLOT, 0, PLOT]) for (const y of [-PLOT, 0, PLOT]) { g.save(); g.translate(x, y); draw(seeded(n * 97 + seed)); g.restore(); } };
  const stain = (R, tone, count, spread) => { const x = R() * PLOT, y = R() * PLOT; g.fillStyle = tone; for (let i = 0; i < count; i++) { const a = R() * TAU, d = R() * spread; g.fillRect(x + Math.cos(a) * d * 1.6, y + Math.sin(a) * d * .7, 2 + R() * 8, 1); } };
  scatter(1, R => { for (let i = 0; i < 70; i++) stain(R, shade, 5, 14); });
  if (tiled) {
    scatter(2, R => { for (let i = 0; i < 9; i++) stain(R, '#00000016', 90, 46); });
    const grout = style === 'slab' ? '#40352c' : '#26261c', R = seeded(n + 40);
    for (let k = 0; k < 3; k++) for (let i = 0; i < PLOT; i += 2) for (const flip of [0, 1]) {
      const at = k * 140 + 70, w = 2.4 + R() * 1.8;
      g.fillStyle = grout; if (flip) g.fillRect(at - w / 2, i, w, 2.4); else g.fillRect(i, at - w / 2, 2.4, w);
      if (R() < .3) { g.fillStyle = ['#3f5a38a0', '#5a3a26a0', grout][Math.floor(R() * 3)]; const off = (R() - .5) * 15; if (flip) g.fillRect(at + off, i, 1.5, 2 + R() * 3); else g.fillRect(i, at + off, 2 + R() * 3, 1.5); }
    }
    if (style === 'road') for (let i = 0; i < PLOT; i += 3) if (R() < .93) { g.fillStyle = R() < .8 ? '#7a7424' : '#625e22'; g.fillRect(i, 222, 3.2, 5 + R() * 1.4); }
  }
  scatter(3, R => {
    for (let i = 0; i < (tiled ? 16 : 40); i++) {
      const x = R() * PLOT, y = R() * PLOT;
      if (style === 'grass') { g.fillStyle = '#1b1c14'; for (let k = 0; k < 3 + R() * 4; k++) g.fillRect(x + R() * 15, y + R() * 4, 1, 1 + R() * 3.4); }
      else { g.strokeStyle = style === 'crack' && i % 3 === 0 ? '#2a1e1890' : shade; g.lineWidth = .8; let px = x, py = y, a = R() * .9 - .45; g.beginPath(); g.moveTo(px, py); for (let k = 0; k < 6; k++) { a += (R() - .5) * 1.1; g.lineTo(px += Math.cos(a) * (3 + R() * 6), py += Math.sin(a) * 5); if (R() < .35) { g.lineTo(px + 3, py - 4); g.moveTo(px, py); } } g.stroke(); }
    }
  });
  const p = g.createPattern(c, 'repeat');
  p.setTransform(new DOMMatrix().scale(1 / K));
  return p;
});

/* ---------- Black ink title: teal dusk, dead trees, the horde coming over the hill ---------- */
function inkScene(w, h, floor) {
  const c = document.createElement('canvas'), k = 2, g = c.getContext('2d'), R = seeded(20), hill = x => floor + Math.pow((x - w / 2) / (w * .62), 2) * 46 + Math.sin(x * .045) * 3;
  c.width = w * k; c.height = h * k; g.scale(k, k); g.lineCap = g.lineJoin = 'round';
  const f = g.createLinearGradient(0, 0, 0, floor + 40);
  f.addColorStop(0, '#0d4a4c'); f.addColorStop(.55, '#1f8580'); f.addColorStop(1, '#5fd6bd'); g.fillStyle = f; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 230; i++) { const y = R() * floor; g.fillStyle = R() < .5 ? '#0b3c4030' : '#8ff0d62a'; g.fillRect(R() * w - 30, y, 20 + R() * 80, 1 + R() * 1.6); }
  const branch = (x, y, a, len, wide, color) => {
    for (let s = 0; s < len; s += 5) {
      const nx = x + Math.cos(a) * 5, ny = y + Math.sin(a) * 5; g.strokeStyle = color; g.lineWidth = Math.max(.6, wide * (1 - s / len)); g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke();
      x = nx; y = ny; a += (R() - .5) * .3;
      if (wide > .9 && s > len * .3 && R() < .26) branch(x, y, a + (R() < .5 ? 1 : -1) * (.6 + R() * .5), (len - s) * .55, wide * (1 - s / len) * .6, color);
    }
  };
  for (let i = 0; i < 9; i++) branch((i + R()) * w / 9, floor + 20, -TAU / 4 + (R() - .5) * .16, floor * (.37 + R() * .33), 4, '#17706e');
  for (const [x, lean, len, wide] of [[.03, .06, .66, 13], [.2, -.05, .4, 6], [.83, .06, .44, 7], [.98, -.07, .7, 14]]) branch(x * w, floor + 40, -TAU / 4 + lean, floor * len * 1.6, wide, '#000000');
  g.fillStyle = '#000000'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 4; x += 4) g.lineTo(x, hill(x) + R() * 1.5); g.lineTo(w, h); g.fill();
  for (let x = 0; x < w; x += 2.2) { g.lineWidth = .9; g.strokeStyle = '#000000'; g.beginPath(); g.moveTo(x, hill(x) + 2); g.lineTo(x + (R() - .5) * 5, hill(x) - 2 - R() * 8); g.stroke(); }
  c.w = w; c.h = h; c.floor = floor; c.hill = hill;
  return c;
}

/* ---------- the same drawing in another colour, for shaped and fused spells ---------- */
const HUES = ['#ffc21e', '#ffffff', '#ff7a3c'], FUSED = '#9a5cff', ULTRA = '#22eaff';
function dyed(img, tint) {
  const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), rgb = [1, 3, 5].map(i => parseInt(tint.slice(i, i + 2), 16));
  c.width = img.width; c.height = img.height; c.w = img.w; c.h = img.h;
  g.drawImage(img, 0, 0);
  const data = g.getImageData(0, 0, c.width, c.height), px = data.data;
  for (let i = 0; i < px.length; i += 4) if (px[i + 3]) {
    const l = (px[i] * .4 + px[i + 1] * .45 + px[i + 2] * .15) / 255, dim = Math.min(1, .35 + l), pale = Math.max(0, l - .8) * 2;
    for (let k = 0; k < 3; k++) px[i + k] = rgb[k] * dim * (1 - pale) + 255 * pale;
  }
  g.putImageData(data, 0, 0);
  return c;
}

/* ---------- menu pictures, printed as rough ink: one tint that pales upwards, or the drawing's own colours when no tint is given ---------- */
function inked(img, tint) {
  const N = 60, a = document.createElement('canvas'), g = a.getContext('2d', { willReadFrequently: true }), k = Math.min(56 / img.width, 56 / img.height), R = seeded(img.width + img.height);
  a.width = a.height = N;
  g.drawImage(img, (N - img.width * k) / 2, (N - img.height * k) / 2, img.width * k, img.height * k);
  const from = g.getImageData(0, 0, N, N), to = g.createImageData(N, N), rgb = tint && [1, 3, 5].map(i => parseInt(tint.slice(i, i + 2), 16));
  const px = from.data, lum = i => (px[i] * .4 + px[i + 1] * .45 + px[i + 2] * .15) / 255, seen = i => px[i + 3] > 110, dark = i => seen(i) && lum(i) < .19;
  let all = 0, black = 0;
  for (let i = 0; i < px.length; i += 4) if (seen(i)) { all++; if (lum(i) < .15) black++; }
  const gap = tint && black < all * .4 ? .15 : 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const sx = Math.max(0, Math.min(N - 2, x + (R() < .16 ? (R() < .5 ? 1 : -1) : 0))), i = (Math.min(N - 2, y) * N + sx) * 4, o = (y * N + x) * 4;
    const ink = c => { for (let k = 0; k < 3; k++) to.data[o + k] = c[k]; to.data[o + 3] = 255; };
    if (!tint && !seen(i) && y > 0 && y < N - 1 && [i - 4, i + 4, i - N * 4, i + N * 4].some(dark)) { ink([150, 160, 172]); continue; }
    if (!seen(i) || lum(i) < gap) continue;
    const seam = [i + 4, i + N * 4].some(k => seen(k) && Math.abs(px[k] - px[i]) + Math.abs(px[k + 1] - px[i + 1]) + Math.abs(px[k + 2] - px[i + 2]) > 60);
    if (R() >= (seam ? tint ? .12 : .6 : tint ? lum(i) < .4 ? .84 : .95 : .985)) continue;
    const pale = .6 * Math.max(0, 1 - y / N * 1.6);
    ink(tint ? rgb.map(c => c + (255 - c) * pale) : dark(i) ? [px[i] * .5 + 44, px[i + 1] * .5 + 48, px[i + 2] * .5 + 62] : [px[i], px[i + 1], px[i + 2]]);
  }
  g.putImageData(to, 0, 0);
  return a;
}
const icon = draw => sprite(30, 30, draw);
const strokes = (...list) => icon(g => list.forEach(l => typeof l === 'string' ? fill(g, '#ffffff', l) : line(g, '#ffffff', l[0], l[1])));
const rays = (n, draw) => icon(g => { for (let i = 0; i < n; i++) { g.save(); g.rotate(i * TAU / n); draw(g, i); g.restore(); } });
Object.assign(ART, {
  i_bolt: strokes('M13-13L5 1L-1-5z', [2.4, 'M1-1L-12 12'], [1.4, 'M-3-3L-12 5M3 3L-5 12']),
  i_fire: icon(g => { fill(g, '#ffffff', 'M13-14Q9-3 8 5Q6 13-2 13Q-11 13-11 4Q-11-3-2-7Q7-10 13-14z'); dot(g, '#000000', -2, 4, 5); }),
  i_thunder: strokes('M5-15L-8 2H-1L-5 15L9-3H2z'),
  i_shock: strokes([2.4, 'M-14-8L-6-4L-8 3L2 0L0 8L13 5'], [1.4, 'M-6-4L0-12M2 0L10-9M-8 3L-12 10M0 8L4 14']),
  i_meteor: icon(g => { dot(g, '#ffffff', -4, 5, 8); dot(g, '#000000', -6, 4, 2.4); dot(g, '#000000', -2, 8, 1.6); line(g, '#ffffff', 2, 'M1-3L9-14M5 1L14-9M-3-6L2-14'); }),
  i_cyclone: icon(g => { for (let i = 0; i < 6; i++) line(g, '#ffffff', 2, `M${-12 + i * 1.9} ${-11 + i * 4.6}Q0 ${-7 + i * 4.6} ${12 - i * 1.9} ${-11 + i * 4.6}`); }),
  i_energy: rays(3, g => { line(g, '#ffffff', 1.8, 'M0-13A13 13 0 0 1 10-8'); dot(g, '#ffffff', 0, -5, 3.6); }),
  i_flame: strokes('M1-15Q12-3 8 6Q5 13 0 13Q-7 13-9 6Q-10-2-4-6Q-2-1 0-3Q3-8 1-15z'),
  i_hail: strokes('M-13-5Q-13-11-6-11Q-2-16 4-12Q13-13 13-6Q13-3 9-3H-9Q-13-3-13-5z', [1.8, 'M-8 0L-10 8M-2 0L-5 13M4 0L1 9M10 0L6 13']),
  i_wave: strokes([3, 'M-10-12Q8-9 8 0Q8 9-10 12'], [2.2, 'M-3-14Q14-9 14 0Q14 9-3 14'], [1.6, 'M-13-7Q1-6 1 0Q1 6-13 7']),
  i_spirit: icon(g => { fill(g, '#ffffff', 'M3-15Q1-8 7-2Q12 6 5 11Q0 15-6 11Q-12 5-5-2Q1-6 3-15z'); dot(g, '#000000', -2.6, 5, 1.7); dot(g, '#000000', 3, 5, 1.7); }),
  i_sat: icon(g => { dot(g, '#ffffff', 0, 0, 5); line(g, '#ffffff', 1.5, 'M0-12A12 12 0 1 1-.1-12'); dot(g, '#ffffff', 9, -8, 3.4); dot(g, '#ffffff', -9, 8, 3.4); }),
  i_lava: strokes('M-14 12Q-10 6-5 8Q0 3 5 8Q10 6 14 12z', 'M-7 4Q-10-2-6-7Q-2-1-7 4zM1 1Q-4-7 2-15Q7-6 1 1zM9 4Q6-2 9-7Q13-1 9 4z'),
  i_ray: strokes([4, 'M-13 13L13-13'], [1.4, 'M-13 4L5-14M-4 13L14-5']),
  i_zone: icon(g => { line(g, '#ffffff', 2, 'M0-13A13 13 0 1 1-.1-13'); fill(g, '#ffffff', 'M2-9L-6 2H-1L-3 9L6-2H1z'); }),
  i_nova: rays(6, g => line(g, '#ffffff', 2, 'M0 0V-14M0-8L-4-12M0-8L4-12')),
  i_flash: rays(8, (g, i) => fill(g, '#ffffff', i % 2 ? 'M-1.4-4L0-10L1.4-4z' : 'M-2-3L0-15L2-3z')),
  i_shield: strokes([2.4, 'M0-13L11-9Q12 6 0 13Q-12 6-11-9z'], [1.5, 'M0-8V8M-7-2H7']),
  i_cloak: strokes('M-2-14Q7-13 7-5L13 13L5 9L0 14L-5 9L-13 13L-7-4Q-7-11-2-14z'),
  i_circle: rays(6, g => { fill(g, '#ffffff', 'M0-15Q4-9 0-6Q-4-9 0-15z'); line(g, '#ffffff', 1.2, 'M0-6L5-3'); }),
  i_purge: rays(12, g => { line(g, '#ffffff', 1.8, 'M0-9V-14'); dot(g, '#ffffff', 0, 0, 5); }),
});
ART.thorn = sprite(26, 26, g => { shine(g, 13, '#ff2a1ad0'); dot(g, '#000000', 0, 0, 7); line(g, '#ff4a3a', 2, 'M0-7A7 7 0 1 1-.1-7'); dot(g, '#ffffff', 0, 0, 2.4); });
