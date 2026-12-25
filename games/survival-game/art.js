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
const glow = (r, color) => sprite(r * 2, r * 2, g => shine(g, r, color));
function shine(g, r, color) {
  const f = g.createRadialGradient(0, 0, 0, 0, 0, r);
  f.addColorStop(0, color); f.addColorStop(1, color.slice(0, 7) + '00');
  dot(g, f, 0, 0, r);
}
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- creatures: ink that branches like frost ---------- */
function bramble(g, seed, r, arms, color, px = 1.5) {
  const R = seeded(seed);
  g.fillStyle = color;
  const grow = (x, y, a, len) => {
    for (let s = 0; s < len; s += px * .8) {
      x += Math.cos(a) * px * .8; y += Math.sin(a) * px * .8; a += (R() - .5) * .35;
      g.fillRect(Math.round(x / px) * px, Math.round(y / px) * px, px, px);
      if (len > 3 && R() < .42) grow(x, y, a + (R() < .5 ? 1.05 : -1.05), (len - s) * .55);
    }
  };
  for (let i = 0; i < arms; i++) grow(0, 0, i * TAU / arms + R() * .4, r * (.75 + R() * .3));
}
function specks(g, seed, r, n, colors, px = 1.5) {
  const R = seeded(seed);
  for (let i = 0; i < n; i++) { const a = R() * TAU, d = Math.sqrt(R()) * r; g.fillStyle = colors[i % colors.length]; g.fillRect(Math.round(Math.cos(a) * d / px) * px, Math.round(Math.sin(a) * d / px) * px, px, px); }
}
const BREED = {
  moth: [17, 9, 4, ['#6f6f66']],
  beetle: [25, 26, 26, ['#4c4c46', '#8a8a80']],
  dragon: [18, 7, 16, ['#a6e22e', '#6fa51c']],
  spider: [15, 6, 3, ['#ffffff']],
  wasp: [20, 11, 0, []],
};
const HERD = Object.fromEntries(Object.entries(BREED).map(([kind, [r, arms, n, tones]], k) => [kind, [0, 1, 2].map(v => {
  const seed = k * 31 + v * 7 + 5, w = r * 2 + 8, body = (g, c) => { if (arms > 20) dot(g, c, 0, 0, r * .72); bramble(g, seed, r, arms, c); };
  return {
    ink: sprite(w, w, g => { body(g, '#000000'); specks(g, seed + 1, r * .8, n, tones); if (kind === 'wasp') { dot(g, '#000000', 0, 0, 9); dot(g, '#ff1a0a', 0, 0, 6); } }),
    hit: sprite(w, w, g => body(g, '#ffffff')),
    ice: sprite(w, w, g => { body(g, '#9adcf0'); specks(g, seed + 2, r * .7, 14, ['#ffffff']); }),
  };
})]));

const figure = 'M4-24L7-13L14-10L6-9L6-5L9 2L13 14L8 12L7 18L3 14L0 19L-3 14L-9 18L-8 12L-15 13L-8 4L-5-5L-5-8L-12-8L-3-13z';
const fireball = w => sprite(w, w, g => { shine(g, w / 2, '#ff3c00c0'); dot(g, '#ff4a12', 0, 0, w * .3); dot(g, '#ff9a2e', 0, 0, w * .245); dot(g, '#ffe98c', 0, 0, w * .18); });
const ragged = (g, seed, n, inner, outer, color) => { const R = seeded(seed); g.fillStyle = color; g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, d = i % 2 ? inner * (.85 + R() * .3) : outer * (.7 + R() * .3); g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); g.fill(); };
const blaze = (w, seed) => sprite(w, w, g => { const r = w / 2; shine(g, r, '#ff3c00b0'); ragged(g, seed, 15, r * .52, r * .92, '#e8380c'); ragged(g, seed + 1, 13, r * .4, r * .72, '#ff8a1e'); ragged(g, seed + 2, 11, r * .24, r * .5, '#ffe98c'); });
const sickle = 'M-14-44Q30-22 30 0Q30 22-14 44Q13 20 13 0Q13-20-14-44z', edge = 'M-10-41Q29-21 29 0Q29 21-10 41Q20 20 20 0Q20-20-10-41z';
const orb = (w, a, b) => sprite(w, w, g => { shine(g, w / 2, a + 'c0'); dot(g, a, 0, 0, w / 4); dot(g, b, 0, 0, w / 9); });
const box = (body, edge, halo) => sprite(44, 44, g => { dot(g, halo + '30', 0, 0, 21); line(g, halo + '90', 1.4, 'M0-19A19 19 0 1 1-.1-19'); fill(g, edge, 'M0-15L11 0L0 15L-11 0z'); fill(g, body, 'M0-11L8 0L0 11L-8 0z'); });
const spikes = color => sprite(80, 80, g => {
  const R = seeded(9);
  shine(g, 26, color + '90');
  for (let i = 0; i < 15; i++) { g.save(); g.rotate(i * TAU / 15 + R() * .3); fill(g, i % 3 ? color : '#ffffff', `M-1.8 0L0-${(18 + R() * 20).toFixed(1)}L1.8 0z`); g.restore(); }
  dot(g, '#ffffff', 0, 0, 5);
});
const spiral = (g, color, width, turns, r) => { g.strokeStyle = color; g.lineWidth = width; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * turns * TAU, d = i / 60 * r; g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.stroke(); };

const ART = {
  keeper: sprite(40, 48, g => { g.strokeStyle = '#ffffff59'; g.lineWidth = 2; g.stroke(new Path2D(figure)); fill(g, '#000000', figure); }),
  spark: sprite(26, 26, g => { shine(g, 13, '#6fc6ffc0'); fill(g, '#ffffff', 'M0-9Q1.5-1.5 9 0Q1.5 1.5 0 9Q-1.5 1.5-9 0Q-1.5-1.5 0-9z'); }),
  flies: sprite(34, 34, g => { shine(g, 16, '#7fd0f0a0'); fill(g, '#8fdcf4', 'M2-15Q0-8 6-3Q11 5 5 10Q0 14-5 10Q-11 4-5-2Q0-6 2-15z'); fill(g, '#ffffff', 'M1-4Q5 2 3 7Q0 10-3 7Q-5 3 1-4z'); }),
  flare: fireball(30),
  mote: orb(12, '#3f9dff', '#ffffff'),
  halo: glow(150, '#ffffff1c'),
  ember: glow(20, '#ff7a1ed0'),
  mana1: orb(17, '#3f9dff', '#ffffff'), mana4: orb(23, '#ff9320', '#ffffff'), mana15: orb(32, '#ff3b6b', '#ffffff'), life: sprite(34, 34, g => { shine(g, 17, '#ff2a4ac0'); const h = 'M0 10Q-13 0-9-6Q-4-11 0-5Q4-11 9-6Q13 0 0 10z'; line(g, '#ffffff', 3.4, h); fill(g, '#ff1f43', h); fill(g, '#ffffff', 'M-6-5Q-4-7-3-4Q-5-3-6-1Q-8-3-6-5z'); }),
  ward: orb(34, '#8fe6ff', '#ffffff'), frenzy: orb(34, '#ff2a1a', '#ffd0a0'), greed: orb(34, '#ffd21e', '#ffffff'), cleanse: orb(34, '#ffffff', '#ffffff'),
  chest: box('#ffffff', '#000000', '#ffffff'), black: box('#000000', '#ff3b2a', '#ff3b2a'),
  pot: blaze(36, 3), star: sprite(60, 60, g => { shine(g, 30, '#ff3c00c0'); ragged(g, 31, 16, 17, 26, '#ff7a12'); ragged(g, 32, 12, 14, 19, '#ffd63c'); ragged(g, 33, 10, 11, 14, '#5a1c08'); specks(g, 34, 10, 22, ['#ff9a2e', '#000000']); }),
  puff: sprite(48, 38, g => { shine(g, 19, '#ff3c0090'); fill(g, '#ff4a12', 'M-12 0Q-10-12 2-12Q8-14 21-9Q15-5 22-1Q15 3 20 9Q8 13 1 12Q-10 12-12 0z'); fill(g, '#ff9a2e', 'M-9 0Q-7-8 2-8Q8-8 14-4Q9 0 15 5Q6 9 1 8Q-7 8-9 0z'); fill(g, '#ffe98c', 'M-6 0Q-4-5 2-5Q8-2 6 0Q8 3 1 5Q-4 5-6 0z'); }),
  blast: blaze(120, 41), streak: sprite(80, 16, g => { const f = g.createLinearGradient(-40, 0, 40, 0); f.addColorStop(0, '#ffffff00'); f.addColorStop(.7, '#ffffff30'); f.addColorStop(1, '#ffffff90'); fill(g, f, 'M-40 0Q20-7 36-7Q40-6 40 0Q40 6 36 7Q20 7-40 0z'); }),
  sickle: sprite(76, 96, g => { g.save(); g.shadowColor = '#ffffff'; g.shadowBlur = 22; fill(g, '#dfe8eac0', sickle); g.restore(); fill(g, '#ffffff', edge); }),
  rime: sprite(180, 180, g => {
    const R = seeded(77), f = g.createRadialGradient(0, 0, 30, 0, 0, 84);
    f.addColorStop(0, '#8fe6ff00'); f.addColorStop(1, '#8fe6ff70'); dot(g, f, 0, 0, 84);
    for (let i = 0; i < 44; i++) { g.save(); g.rotate(i * TAU / 44 + R() * .1); g.translate(0, -70 - R() * 8); const h = 8 + R() * 11, w = 2 + R() * 2.4; fill(g, i % 3 ? '#8fe6ff' : '#ffffff', `M0-${h}L${w} 0L0 ${h * .7}L-${w} 0z`); g.restore(); }
    bramble(g, 78, 66, 9, '#c9f3ffb0', 1.8);
  }),
  dust: sprite(80, 80, g => { shine(g, 38, '#dfe8ea70'); for (let i = 0; i < 3; i++) { g.save(); g.rotate(i * TAU / 3 + .5); spiral(g, '#5d666a90', 5, .7, 36); g.restore(); } for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * TAU / 4); spiral(g, i % 2 ? '#ffffffb0' : '#c9d4d8a0', 2.6, .8, 37); g.restore(); } specks(g, 4, 36, 60, ['#ffffff', '#dfe8ea', '#000000']); }),
  pollen: sprite(24, 24, g => { shine(g, 12, '#b6ff2ec0'); dot(g, '#c8ff3c', 0, 0, 5.5); dot(g, '#ffffff', 0, 0, 2.6); }),
  hailstone: sprite(26, 26, g => { shine(g, 13, '#9ae4ff90'); fill(g, '#d8f5ff', 'M0-13L4-2L2 13L-2 13L-4-2z'); fill(g, '#ffffff', 'M0-13L1.4-2L0 12L-1.4-2z'); }),
  drop: sprite(56, 60, g => { line(g, '#26c9d860', 14, 'M-2-28Q8-14 8 0Q8 14-2 28'); line(g, '#5ff0ea', 6, 'M2-28Q13-14 13 0Q13 14 2 28'); line(g, '#ffffff', 2, 'M5-27Q16-13 16 0Q16 13 5 27'); specks(g, 6, 24, 26, ['#ffffff', '#5ff0ea']); }),
  paper: sprite(42, 42, g => { shine(g, 21, '#ffee9ac0'); dot(g, '#fff2a8', 0, 0, 11); dot(g, '#ffffff', 0, 0, 6.5); }),
  shot: sprite(30, 12, g => { fill(g, '#ffffffa0', 'M-14 0L4-3.4L14 0L4 3.4z'); fill(g, '#ffffff', 'M-6 0L6-1.8L14 0L6 1.8z'); }),
  burst: spikes('#ffffff'), frostBurst: spikes('#8fe6ff'), gasBurst: spikes('#b6ff2e'),
  pool: sprite(80, 80, g => { shine(g, 40, '#ff3c0080'); bramble(g, 21, 37, 22, '#d4260a', 1.6); bramble(g, 22, 27, 18, '#ff7a12', 1.6); bramble(g, 23, 16, 13, '#ffd63c', 1.6); }),
  sigil: sprite(200, 200, g => {
    const c = '#8fdcf4', at = (i, r) => [Math.cos(i * TAU / 7 - TAU / 4) * r, Math.sin(i * TAU / 7 - TAU / 4) * r];
    dot(g, c + '16', 0, 0, 97);
    for (const [r, w] of [[97, 1.8], [80, 1.2], [36, 1.2]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }
    g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 7; i++) g.lineTo(...at(i * 3, 80)); g.stroke();
    const R = seeded(12);
    for (let i = 0; i < 36; i++) { g.save(); g.rotate(i * TAU / 36); g.translate(0, -88.5); g.beginPath(); for (let k = 0; k < 4; k++) g.lineTo((R() - .5) * 8, (R() - .5) * 9); g.stroke(); g.restore(); }
  }),
};

/* ---------- grounds, one after another through the night ---------- */
const PLOT = 420;
const GROUNDS = [['#7d8268', '#6d725a', 'grass'], ['#5c5c5c', '#525250', 'slab'], ['#a87f5f', '#96694a', 'crack'], ['#5a5f6d', '#4d5260', 'crack'], ['#75706a', '#68625c', 'grass']].map(([base, shade, style], n) => {
  const c = document.createElement('canvas'), g = c.getContext('2d'), K = 1.5;
  c.width = c.height = PLOT * K; g.scale(K, K);
  g.fillStyle = base; g.fillRect(0, 0, PLOT, PLOT);
  const scatter = draw => { for (const x of [-PLOT, 0, PLOT]) for (const y of [-PLOT, 0, PLOT]) { g.save(); g.translate(x, y); draw(seeded(n * 97 + 3)); g.restore(); } };
  const smear = (R, x, y) => { g.fillStyle = shade; for (let i = 0; i < 5; i++) g.fillRect(x + (R() - .5) * 30, y + (R() - .5) * 9, 3 + R() * 9, 1.4); };
  if (style === 'slab') {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = i * 140, y = j * 140; g.strokeStyle = '#4a4038'; g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, y); g.lineTo(PLOT, y); const s = j % 2 ? 0 : 70; g.moveTo(x + s, y); g.lineTo(x + s, y + 140); g.stroke(); }
    scatter(R => { for (let i = 0; i < 260; i++) { const along = R() * PLOT, row = Math.floor(R() * 3) * 140, off = (R() - .5) * 13; g.fillStyle = ['#3c5a36', '#4a3a30', '#4f4640'][i % 3]; g.fillRect(along, row + off, 1.5 + R() * 3, 1.5); } for (let i = 0; i < 26; i++) smear(R, R() * PLOT, R() * PLOT); });
  } else scatter(R => {
    for (let i = 0; i < 46; i++) smear(R, R() * PLOT, R() * PLOT);
    for (let i = 0; i < 34; i++) {
      const x = R() * PLOT, y = R() * PLOT;
      if (style === 'grass') { g.strokeStyle = '#15160f'; g.lineWidth = 1; for (let k = 0; k < 5; k++) { const p = x + k * 3.2 + R() * 2; g.beginPath(); g.moveTo(p, y); g.lineTo(p + (R() - .5) * 4, y - 1 - R() * 5); g.stroke(); } }
      else { g.strokeStyle = shade; g.lineWidth = 1.3; let px = x, py = y; g.beginPath(); g.moveTo(px, py); for (let k = 0; k < 4; k++) g.lineTo(px += 4 + R() * 9, py += (R() - .5) * 9); g.stroke(); }
    }
  });
  const p = g.createPattern(c, 'repeat');
  p.setTransform(new DOMMatrix().scale(1 / K));
  return p;
});

/* ---------- the same drawing in another colour, for shaped and fused spells ---------- */
const HUES = ['#ffc21e', '#3df09a', '#ff86d2'], FUSED = '#b066ff', ULTRA = '#22eaff';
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

/* ---------- menu pictures: any drawing, reprinted as rough ink ---------- */
function inked(img, tint) {
  const N = 60, a = document.createElement('canvas'), g = a.getContext('2d', { willReadFrequently: true }), k = Math.min(56 / img.width, 56 / img.height), R = seeded(img.width + img.height);
  a.width = a.height = N;
  g.drawImage(img, (N - img.width * k) / 2, (N - img.height * k) / 2, img.width * k, img.height * k);
  const from = g.getImageData(0, 0, N, N), to = g.createImageData(N, N), rgb = [1, 3, 5].map(i => parseInt(tint.slice(i, i + 2), 16));
  const px = from.data, lum = i => (px[i] * .4 + px[i + 1] * .45 + px[i + 2] * .15) / 255, seen = i => px[i + 3] > 110;
  let all = 0, black = 0;
  for (let i = 0; i < px.length; i += 4) if (seen(i)) { all++; if (lum(i) < .15) black++; }
  const gap = black < all * .4 ? .15 : 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const sx = Math.max(0, Math.min(N - 2, x + (R() < .16 ? (R() < .5 ? 1 : -1) : 0))), i = (Math.min(N - 2, y) * N + sx) * 4, o = (y * N + x) * 4;
    if (!seen(i) || lum(i) < gap) continue;
    const seam = [i + 4, i + N * 4].some(k => seen(k) && Math.abs(px[k] - px[i]) + Math.abs(px[k + 1] - px[i + 1]) + Math.abs(px[k + 2] - px[i + 2]) > 60);
    if (R() < (seam ? .12 : lum(i) < .4 ? .84 : .95)) { to.data[o] = rgb[0]; to.data[o + 1] = rgb[1]; to.data[o + 2] = rgb[2]; to.data[o + 3] = 255; }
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
