let HERD, GROUNDS, THEME;

/* ---------- shared tools ---------- */
function washed(img, color, strength) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = img.width; c.height = img.height; c.w = img.w; c.h = img.h;
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = strength; g.fillStyle = color; g.fillRect(0, 0, c.width, c.height);
  return c;
}
const beast = (r, draw) => { const ink = sprite(r * 2 + 8, r * 2 + 8, draw); return [{ ink, hit: washed(ink, '#ffffff', 1), ice: washed(ink, '#9adcf0', .72) }]; };
function tile(base, seed, draw) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), K = 1.5;
  c.width = c.height = PLOT * K; g.scale(K, K); g.lineCap = g.lineJoin = 'round';
  g.fillStyle = base; g.fillRect(0, 0, PLOT, PLOT);
  for (const x of [-PLOT, 0, PLOT]) for (const y of [-PLOT, 0, PLOT]) { g.save(); g.translate(x, y); draw(g, seeded(seed)); g.restore(); }
  g.globalAlpha = .4; g.fillStyle = base; g.fillRect(0, 0, PLOT, PLOT);
  const light = [1, 3, 5].reduce((sum, i) => sum + parseInt(base.slice(i, i + 2), 16), 0) / 765;
  g.globalAlpha = Math.min(.42, Math.max(0, (light - .24) * 1.7)); g.fillStyle = SHADE; g.fillRect(0, 0, PLOT, PLOT); g.globalAlpha = 1;
  const p = g.createPattern(c, 'repeat');
  p.setTransform(new DOMMatrix().scale(1 / K));
  return p;
}
const litter = (R, n, draw) => { for (let i = 0; i < n; i++) draw(R() * PLOT, R() * PLOT, i); };
const at = (g, x, y, a, draw) => { g.save(); g.translate(x, y); g.rotate(a); draw(); g.restore(); };

/* ---------- deep sea ---------- */
const SEA = {
  moth: () => beast(17, g => {
    shine(g, 20, '#ff7ad060');
    line(g, '#ff9de0', 1.7, 'M-9 2Q-13 9-8 17M-3 3Q-7 10-2 19M3 3Q7 10 2 19M9 2Q13 9 8 17');
    fill(g, '#d14fb0', 'M-14 4Q-16-16 0-16Q16-16 14 4Q10 0 7 4Q3 0 0 4Q-3 0-7 4Q-10 0-14 4z');
    fill(g, '#ffc0ec', 'M-10-4Q-9-12-1-13Q-6-9-6-3z');
    mirror(g, () => dot(g, '#3a0c33', 4.5, -3, 1.8, 2.4));
  }),
  spider: () => beast(15, g => {
    fill(g, '#d95a1e', 'M-6 0L-15-8L-12 0L-15 8zM-2-7L3-14L7-6z');
    fill(g, '#ff8f3f', 'M-9 0Q-2-11 9-7Q14-3 14 0L8 2L13 5Q8 11 0 9Q-6 7-9 0z');
    fill(g, '#ffd9a8', 'M-5 4Q1 10 9 7Q3 5-1 2z');
    fill(g, '#ffffff', 'M14 0L11.5 3.4L10 1zM13 5L10 2.4L9.5 5z');
    dot(g, '#ffffff', 6, -3, 3); dot(g, '#1c0d05', 7, -3, 1.5);
  }),
  beetle: () => beast(25, g => {
    line(g, '#a82c28', 3.4, 'M-14 7L-23 11M-13 11L-20 19M14 7L23 11M13 11L20 19M-13 0L-20-9M13 0L20-9');
    mirror(g, () => fill(g, '#e2443a', 'M16-7Q13-18 20-24Q19-17 23-16Q28-18 27-23Q31-12 23-6z'));
    dot(g, '#e2443a', 0, 6, 18, 13); dot(g, '#ff7d68', 0, 3, 14, 8);
    line(g, '#a82c28', 1.8, 'M-6 13Q0 16 6 13');
    mirror(g, () => { line(g, '#e2443a', 2.6, 'M6-4V-10'); dot(g, '#ffffff', 6, -11, 3.6); dot(g, '#200807', 6, -11, 1.8); });
  }),
  dragon: () => beast(18, g => {
    line(g, '#c9a83a', 2.4, 'M-6 6Q-11 12-7 19M-2 7Q-4 14-2 20M2 7Q4 14 2 20M6 6Q11 12 7 19');
    fill(g, '#c9a83a', 'M-5-12L-15-5L-7-3zM5-12L15-5L7-3z');
    fill(g, '#f2d860', 'M0-20Q11-9 8 7L-8 7Q-11-9 0-20z');
    fill(g, '#fff3b0', 'M-1-16Q-7-8-5 0Q-3-8-1-16z');
    mirror(g, () => { dot(g, '#ffffff', 4.5, 2, 3); dot(g, '#2a2205', 4.5, 2.4, 1.5); });
  }),
  wasp: () => beast(20, g => {
    fill(g, '#5b47ad', 'M-10 0L-21-10L-17 0L-21 10zM-4-10L0-17L7-10z');
    fill(g, '#8168d8', 'M-13 1Q-8-14 7-12Q17-9 18-2L8 3L18 9Q10 17-2 14Q-11 11-13 1z');
    fill(g, '#ffffff', 'M17-1L14 4L12.5 1zM13 1L10.5 5L9 2.5zM17 9L13 4L12 7zM12 10L9.5 5L8 9z');
    dot(g, '#ffffff', 6, -5, 3.4); dot(g, '#120a2c', 7, -5, 1.7);
    line(g, '#b9a5ff', 1.6, 'M4-12Q8-22 16-17'); g.save(); g.translate(17, -15); shine(g, 7, '#ffe07af0'); dot(g, '#fff7cf', 0, 0, 2.6); g.restore();
  }),
};
const seaHero = view => sprite(40, 48, g => {
  const side = view === 'side';
  if (view === 'back') { fill(g, '#cfc7b0', 'M-9 1Q0-4 9 1L12 12L8 13L8 21L1 21L0 15L-1 21L-8 21L-8 13L-12 12z'); fill(g, '#5f7480', 'M-7 0H-1V13H-7zM1 0H7V13H1z'); line(g, '#a9bcc6', 1.4, 'M-5 2V10M3 2V10'); }
  else if (side) { fill(g, '#5f7480', 'M-11 0H-4V13H-11z'); fill(g, '#cfc7b0', 'M-6 1Q0-3 6 1L9 11L6 13L7 21H1L-1 15L-4 21H-8L-6 12z'); }
  else fill(g, '#cfc7b0', 'M-9 1Q0-4 9 1L12 12L8 13L8 21L1 21L0 15L-1 21L-8 21L-8 13L-12 12z');
  fill(g, '#8b6a3a', side ? 'M-9 19H-3V23H-9zM0 19H9L10 23H0zM-6 9H6V12H-6z' : 'M-9 19H0V23H-10zM0 19H9L10 23H0zM-8 9H8V12H-8z');
  dot(g, '#7a5420', 0, -9, 12.5); dot(g, '#f0b54a', 0, -9, 11); line(g, '#ffe3a0', 1.6, 'M-8-13Q-5-18 0-18.5');
  if (view === 'back') { line(g, '#7a5420', 1.6, 'M-7-9H7M0-16V-2'); dot(g, '#7a5420', 0, -9, 2.6); return; }
  const x = side ? 7 : 0, w = side ? 4.2 : 7.6;
  dot(g, '#7a5420', x, -8.5, w, 7.6); dot(g, '#0f4a5a', x, -8.5, w - 1.6, 6); line(g, '#bdf4ff', 1.8, side ? 'M6-12Q8-12 9-10' : 'M-3-11Q-1.5-13 1.5-13');
});
const seaFloor = [['#22586a', '#2e6c7e', '#e98a72'], ['#1d4a63', '#285b77', '#c77bb8'], ['#2c6464', '#3a7776', '#e8bd6a'], ['#273f68', '#33507e', '#7fd0c0'], ['#1c5055', '#286469', '#e0705f']];
const seaGround = ([base, ripple, coral], n) => tile(base, n * 51 + 7, (g, R) => {
  litter(R, 34, (x, y) => { const w = 18 + R() * 34; line(g, ripple, 2.6, `M${x} ${y}q${w / 4}-7 ${w / 2} 0t${w / 2} 0`); });
  litter(R, 24, (x, y) => dot(g, ripple, x, y, 2 + R() * 4, 1.5 + R() * 2.5));
  litter(R, 7, (x, y) => at(g, x, y, (R() - .5) * .6, () => line(g, coral + '80', 4, 'M0 0V-12M0-5L-7-12V-17M0-7L7-13V-19')));
  litter(R, 9, (x, y) => line(g, '#4f9a6a90', 3, `M${x} ${y}q-5-8 0-15t0-15M${x + 7} ${y}q5-6 0-11t0-11`));
});

/* ---------- neon grid ---------- */
const tube = (g, color, width, path, inside = '#0a0718') => { fill(g, inside, path); line(g, color + '48', width + 5, path); line(g, color, width + .8, path); line(g, '#ffffffd0', width * .4, path); };
const NEON = {
  moth: () => beast(17, g => { tube(g, '#ff6a5a', 2, 'M0-15L13 0L0 15L-13 0z'); tube(g, '#ff6a5a', 1.4, 'M0-6L5 0L0 6L-5 0z', '#ff6a5a'); }),
  spider: () => beast(15, g => { tube(g, '#ffe23f', 2, 'M13 0L-10-11L-5 0L-10 11z'); }),
  beetle: () => beast(25, g => { tube(g, '#ff9a3a', 2.6, 'M0-23L20-11.5V11.5L0 23L-20 11.5V-11.5z'); tube(g, '#ff9a3a', 1.8, 'M0-12L10.5-6V6L0 12L-10.5 6V-6z'); dot(g, '#fff0d8', 0, 0, 3); }),
  dragon: () => beast(18, g => { tube(g, '#ffd0b0', 2, 'M17 0L2-14L6-4L-14-9L-6 0L-14 9L6 4L2 14z'); }),
  wasp: () => beast(20, g => { tube(g, '#ff2f3f', 2, 'M0-19L5-6L19-10L9 0L19 10L5 6L0 19L-5 6L-19 10L-9 0L-19-10L-5-6z'); dot(g, '#ffffff', 0, 0, 3); }),
};
const neonHero = () => sprite(40, 48, g => { shine(g, 20, '#3fe8ff50'); tube(g, '#3fe8ff', 2, 'M0-19L6-4L15 9L6 7L0 15L-6 7L-15 9L-6-4z', '#06202c'); dot(g, '#ffffff', 0, -3, 2.8, 4.5); });
const neonGround = ([base, wire], n) => tile(base, n * 13 + 3, (g, R) => {
  for (let i = 0; i < 7; i++) line(g, wire + (i ? '38' : '80'), i ? 1.2 : 2, `M${i * 60} 0V${PLOT}M0 ${i * 60}H${PLOT}`);
  litter(R, 10, (x, y) => { g.fillStyle = wire + '1c'; g.fillRect(Math.floor(x / 60) * 60 + 2, Math.floor(y / 60) * 60 + 2, 56, 56); });
  litter(R, 16, (x, y) => dot(g, wire + 'a0', Math.round(x / 60) * 60, Math.round(y / 60) * 60, 2.4));
});

/* ---------- paper garden ---------- */
const cut = (g, color, path) => { g.save(); g.shadowColor = '#00000070'; g.shadowBlur = 4; g.shadowOffsetY = 4; line(g, '#fff9ec', 3.4, path); g.restore(); fill(g, color, path); };
const PAPER = {
  moth: () => beast(17, g => {
    mirror(g, () => { cut(g, '#7d5a9c', 'M1 1Q14 3 11 13Q5 15 1 6z'); cut(g, '#a27cc4', 'M1-2Q8-15 17-11Q18 1 1 3z'); dot(g, '#ffe6a0', 11, -6, 2.6); });
    cut(g, '#4b3360', 'M0-9Q3-5 2.5 9Q0 12-2.5 9Q-3-5 0-9z'); line(g, '#4b3360', 1.3, 'M0-9L-5-15M0-9L5-15');
  }),
  spider: () => beast(15, g => {
    line(g, '#2f2b3a', 1.9, 'M-4-2L-11-9L-14-4M-5 1L-14 1M-4 4L-11 9L-13 14M4-2L11-9L14-4M5 1L14 1M4 4L11 9L13 14');
    cut(g, '#474058', 'M0-3Q8-2 7 5Q5 11 0 11Q-5 11-7 5Q-8-2 0-3z'); cut(g, '#5d5470', 'M0-9Q5-8 4-3Q0 0-4-3Q-5-8 0-9z');
    mirror(g, () => dot(g, '#ffffff', 1.8, -5.5, 1.3)); fill(g, '#ff6a5a', 'M0 2L3 5L0 8L-3 5z');
  }),
  beetle: () => beast(25, g => {
    line(g, '#2d2a28', 3, 'M-15-6L-23-11M-17 3L-25 3M-14 12L-21 19M15-6L23-11M17 3L25 3M14 12L21 19');
    cut(g, '#2d2a28', 'M-9-13Q0-25 9-13z'); cut(g, '#d8412f', 'M0-15Q18-14 18 3Q17 20 0 21Q-17 20-18 3Q-18-14 0-15z');
    line(g, '#2d2a28', 1.8, 'M0-15V21'); mirror(g, () => { dot(g, '#2d2a28', 8, -4, 3.6); dot(g, '#2d2a28', 11, 6, 3); dot(g, '#2d2a28', 5, 13, 2.8); dot(g, '#ffffff', 4, -17, 1.6); });
  }),
  dragon: () => beast(18, g => {
    mirror(g, () => { cut(g, '#9fdcd6', 'M1-6Q12-16 18-11Q17-5 1-3z'); cut(g, '#7cc4c0', 'M1-1Q13-3 17 4Q12 7 1 3z'); });
    cut(g, '#1f6f78', 'M0-15Q4-13 3-7L1.8 18Q0 20-1.8 18L-3-7Q-4-13 0-15z'); mirror(g, () => dot(g, '#ff8a5a', 3, -13, 2.4));
  }),
  wasp: () => beast(20, g => {
    mirror(g, () => cut(g, '#e8f1f4', 'M2-4Q14-17 19-9Q17 0 2 1z'));
    cut(g, '#f4b81f', 'M0-12Q8-9 8 1Q7 12 0 19Q-7 12-8 1Q-8-9 0-12z'); fill(g, '#2b2320', 'M-7.8-3H7.8V1H-7.8zM-7.4 5H7.4L5.5 9H-5.5z');
    cut(g, '#2b2320', 'M0-18Q6-17 5-11Q0-8-5-11Q-6-17 0-18z'); mirror(g, () => dot(g, '#ff5a4a', 2.6, -14, 1.6));
  }),
};
const paperHero = view => sprite(40, 48, g => {
  const side = view === 'side';
  cut(g, '#33507a', side ? 'M-5 9H5L8 20H2L0 14L-4 20H-8z' : 'M-6 9H6L7 20H1L0 14L-1 20H-7z'); cut(g, '#d8412f', side ? 'M-5-4Q0-8 5-4L8 12H-9z' : 'M-7-4Q0-8 7-4L11 12H-11z');
  cut(g, view === 'back' ? '#7a4a22' : '#f2c9a0', 'M-6-9Q0-15 6-9Q6-2 0-1Q-6-2-6-9z');
  if (side) { fill(g, '#7a4a22', 'M-6-9Q-2-13-1-9Q-1-4-4-3Q-6-5-6-9z'); dot(g, '#3a2418', 3.4, -6.5, 1.2); fill(g, '#f2c9a0', 'M5-7L8-5L5-4z'); } else if (view === 'front') mirror(g, () => dot(g, '#3a2418', 2.4, -6.5, 1.1));
  cut(g, '#e8bd5a', side ? 'M-10-9Q-5-12-5-14Q-4-21 1-21Q5-21 6-14Q8-12 17-10Q0-6-10-9z' : view === 'front' ? 'M-13-11Q-6-12-6-14Q-5-21 0-21Q5-21 6-14Q6-12 13-11Q0-9-13-11z' : 'M-13-9Q-6-12-6-14Q-5-21 0-21Q5-21 6-14Q6-12 13-9Q0-5-13-9z'); line(g, '#d8412f', 2, 'M-6-12Q0-9.5 6-12');
});
const leaf = 'M0-14Q9-5 0 12Q-9-5 0-14z', bloom = 'M0 0Q-6-9 0-10Q6-9 0 0Q9-6 10 0Q9 6 0 0Q6 9 0 10Q-6 9 0 0Q-9 6-10 0Q-9-6 0 0z';
const paperGround = ([base, shade, tone], n) => tile(base, n * 29 + 11, (g, R) => {
  if (n === 1) for (let i = 0; i < 6; i++) { g.fillStyle = shade + '80'; g.fillRect(i * 70, 0, 35, PLOT); g.fillRect(0, i * 70, PLOT, 35); }
  litter(R, 30, (x, y) => at(g, x, y, R() * TAU, () => fill(g, shade, leaf)));
  litter(R, 12, (x, y) => at(g, x, y, R() * TAU, () => { const k = .6 + R() * .5; g.scale(k, k); g.translate(1, 2.5); fill(g, '#00000028', bloom); g.translate(-1, -2.5); fill(g, tone, bloom); dot(g, '#fff3c4', 0, 0, 2.6); }));
});

/* ---------- haunted library ---------- */
const BOOKS = {
  moth: () => beast(17, g => {
    shine(g, 20, '#e8c27a40');
    mirror(g, () => { fill(g, '#7d2438', 'M0-3Q9-12 18-8L16 9Q8 5 0 11z'); fill(g, '#f3e3bd', 'M0-5Q8-13 16-10L14 6Q7 3 0 8z'); line(g, '#a08a60', 1.1, 'M4-5L12-7M4-1L12-3M4 3L11 1'); });
    line(g, '#4e1422', 2, 'M0-5V10'); mirror(g, () => dot(g, '#1c0d10', 4.5, -2, 1.9, 2.6));
  }),
  spider: () => beast(15, g => {
    fill(g, '#5a63d6', 'M0-14Q4-8 9-9Q8-4 14-1Q8 2 11 8Q5 7 3 13Q-1 8-6 12Q-6 6-13 5Q-8 1-12-5Q-6-4-6-10Q-2-8 0-14z');
    fill(g, '#aab0ff', 'M-5-5Q-2-8 1-7Q-3-5-4-2z'); mirror(g, () => { dot(g, '#ffffff', 3.4, 0, 2.6); dot(g, '#12143a', 3.4, .5, 1.3); });
  }),
  beetle: () => beast(25, g => {
    fill(g, '#2f6b4c', 'M-20 6H20V22H-20z'); fill(g, '#f3e3bd', 'M-16 9H20V19H-16z'); line(g, '#b39c6c', 1.2, 'M-14 12H19M-14 16H19');
    fill(g, '#9a3b2c', 'M-17-9H22V6H-17z'); fill(g, '#f3e3bd', 'M-13-6H22V3H-13z'); line(g, '#b39c6c', 1.2, 'M-11-3H21M-11 0H21');
    fill(g, '#c7923a', 'M-21-23H15V-9H-21z'); fill(g, '#f3e3bd', 'M-17-20H15V-12H-17z');
    mirror(g, () => { dot(g, '#ffffff', 7, 1, 5); dot(g, '#26130c', 7, 2, 2.6); }); line(g, '#26130c', 2.4, 'M-7 13Q0 9 7 13');
  }),
  dragon: () => beast(18, g => {
    fill(g, '#dfe9ff', 'M14-13Q16 4-3 9L-13 18L-5 5Q-7-10 14-13z'); fill(g, '#9fb6e6', 'M14-13Q12 2-3 9L-5 5Q2-5 14-13z');
    line(g, '#40507c', 1.5, 'M12-11Q0-2-13 18'); line(g, '#40507c', 1.1, 'M5-5L9-4M0 0L5 2');
  }),
  wasp: () => beast(20, g => {
    shine(g, 23, '#ffb84a80'); fill(g, '#efe6d2', 'M-9-4Q-9-8 0-8Q9-8 9-4L10 15L5 11L0 17L-5 11L-10 15z'); fill(g, '#c9bb9b', 'M4-7Q9-7 9-4L10 15L5 11z');
    fill(g, '#ff7a1e', 'M0-22Q8-13 4-8H-4Q-8-13 0-22z'); fill(g, '#ffe98c', 'M0-16Q4-11 2-8H-2Q-4-11 0-16z');
    mirror(g, () => dot(g, '#2a160c', 3.6, 0, 1.8, 2.6)); dot(g, '#2a160c', 0, 6, 2, 2.8);
  }),
};
const bookHero = view => sprite(40, 48, g => {
  const side = view === 'side';
  fill(g, '#3d2f6b', side ? 'M-1-13Q6-11 6 0L9 19Q0 23-13 19L-7 0Q-7-11-1-13z' : 'M0-13Q8-11 9 0L13 19Q0 23-13 19L-9 0Q-8-11 0-13z'); fill(g, '#5a479a', side ? 'M-3-9Q-5 4-8 20Q-13 19-13 19L-7 0Q-7-8-3-9z' : 'M0-10Q-6-6-6 4L-8 19Q-13 19-13 19L-9 0Q-8-11 0-13z');
  if (view === 'back') dot(g, '#e9e4d4', 0, -9, 6.5);
  else { dot(g, '#f2c9a0', side ? 2 : 0, -10, 6); fill(g, '#e9e4d4', side ? 'M0-7Q5-4 9-7Q11 1 7 6Q2 2 0-7z' : 'M-5-8Q0-4 5-8Q5 2 0 5Q-5 2-5-8z'); }
  if (side) { dot(g, '#f0c04a', 5, -10.5, 2.4); dot(g, '#1c1430', 5.4, -10.5, 1.3); } else if (view === 'front') mirror(g, () => { dot(g, '#f0c04a', 2.6, -10.5, 2.4); dot(g, '#1c1430', 2.6, -10.5, 1.3); });
  fill(g, '#3d2f6b', 'M-12-13Q0-9 12-13Q6-16 5-22Q0-25-3-22Q-5-16-12-13z'); line(g, '#f0c04a', 1.8, 'M-6-15Q0-13 6-15');
  line(g, '#8a5a2c', 2, 'M13-2V19'); dot(g, '#ffd98a', 13, -5, 3.2); dot(g, '#ffffff', 13, -5, 1.5);
});
const libraryGround = ([base, seam, rug], n) => tile(base, n * 43 + 5, (g, R) => {
  for (let i = 0; i < 10; i++) { line(g, seam, 2, `M0 ${i * 42}H${PLOT}`); const x = (i * 137) % PLOT; line(g, seam, 2, `M${x} ${i * 42}v42M${(x + 210) % PLOT} ${i * 42}v42`); }
  litter(R, 40, (x, y) => line(g, seam + '90', 1.2, `M${x} ${y}q${9 + R() * 14}-3 ${22 + R() * 26} 0`));
  if (n % 2) at(g, 210, 210, 0, () => { fill(g, rug + '70', 'M-110-75H110V75H-110z'); line(g, '#e8c27a60', 3, 'M-98-63H98V63H-98zM0-40L55 0L0 40L-55 0z'); });
  litter(R, 7, (x, y) => at(g, x, y, R() * TAU, () => { fill(g, '#e9d9b250', 'M-11-8H11V8H-11z'); line(g, seam, 1, 'M-7-3H7M-7 1H7M-7 5H3'); }));
});

/* ---------- candy ---------- */
const gloss = (g, path) => fill(g, '#ffffffa8', path);
const CANDY = {
  moth: () => beast(17, g => {
    mirror(g, () => { fill(g, '#2f9fd8', 'M9 0L18-8L16 0L18 8z'); line(g, '#ffffff90', 1.2, 'M11 0L16-3M11 0L16 3'); });
    dot(g, '#46bdf5', 0, 0, 10.5); line(g, '#ffffff', 2.4, 'M-6-7Q0 0-6 7M6-7Q0 0 6 7'); mirror(g, () => dot(g, '#12344a', 3, -1, 1.7, 2.4)); gloss(g, 'M-5-7Q-1-10 3-8Q-2-7-5-4z');
  }),
  spider: () => beast(15, g => {
    fill(g, '#e23c5e', 'M-8-13Q-4-15-2-9H2Q4-15 8-13Q10-8 7-5Q12-3 12 1L8 3Q9 13 4 13L0 9L-4 13Q-9 13-8 3L-12 1Q-12-3-7-5Q-10-8-8-13z');
    gloss(g, 'M-5-6Q-6 0-4 4Q-2-1-2-6z'); mirror(g, () => dot(g, '#4a0d1c', 3, -4, 1.6)); line(g, '#4a0d1c', 1.4, 'M-2 0Q0 2 2 0');
  }),
  beetle: () => beast(25, g => {
    dot(g, '#c98a4b', 0, 0, 24); dot(g, '#ff86bf', 0, -.5, 21); dot(g, '#c98a4b', 0, 1, 9); dot(g, '#7a4a22', 0, 2, 7.4);
    const R = seeded(8); for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 11.5 + R() * 7; at(g, Math.cos(a) * d, Math.sin(a) * d, R() * TAU, () => line(g, ['#ffffff', '#ffe04a', '#5fd8ff', '#8cf07a'][i % 4], 2.2, 'M-1.8 0H1.8')); }
    mirror(g, () => { dot(g, '#ffffff', 7, -9, 4.4); dot(g, '#3a1020', 7, -8, 2.3); });
  }),
  dragon: () => beast(18, g => {
    line(g, '#ffffff', 7, 'M-8 18V-6Q-8-15 1-15Q10-15 10-6V-3'); g.save(); g.setLineDash([4, 5]); g.lineCap = 'butt'; line(g, '#e6283e', 7, 'M-8 18V-6Q-8-15 1-15Q10-15 10-6V-3'); g.restore();
    mirror(g, () => dot(g, '#2a0a10', 3, -15, 1.8));
  }),
  wasp: () => beast(20, g => {
    line(g, '#fff6e6', 3.4, 'M0 6V22'); dot(g, '#8a4be0', 0, -5, 15); g.save(); g.translate(0, -5); spiral(g, '#ffd84a', 4, 2.2, 13.5); g.restore();
    mirror(g, () => { dot(g, '#ffffff', 5, -7, 3.6); dot(g, '#1f0b3a', 4.4, -6.4, 1.9); line(g, '#1f0b3a', 2, 'M2-12L8-11'); }); gloss(g, 'M-11-10Q-7-18 0-18Q-6-14-9-8z');
  }),
};
const candyHero = view => sprite(40, 48, g => {
  const side = view === 'side', body = side ? 'M1-20Q10-20 10-12Q10-7 5-5Q8-1 11 0Q12 4 7 5L10 18Q8 22 3 20L0 13L-5 20Q-10 21-10 16L-6 4Q-10 3-9-1Q-7-3-5-5Q-8-7-8-12Q-8-20 1-20z' : 'M0-20Q9-20 9-12Q9-7 5-5Q14-4 15 1Q14 5 8 4L10 17Q9 22 4 21L0 12L-4 21Q-9 22-10 17L-8 4Q-14 5-15 1Q-14-4-5-5Q-9-7-9-12Q-9-20 0-20z';
  line(g, '#5c2f10', 3, body); fill(g, '#c57a35', body);
  line(g, '#ffffff', 1.8, side ? 'M-9 15Q-7 17-5 16M4 17Q6 18 8 16' : 'M-13 0Q-11 2-9 1M13 0Q11 2 9 1M-8 16Q-6 18-4 17M8 16Q6 18 4 17');
  if (view === 'back') return line(g, '#ffffff', 1.8, 'M-6-15Q0-11 6-15M-5 1Q0 5 5 1');
  if (side) { dot(g, '#2c1405', 5, -13, 1.6); line(g, '#ffffff', 1.7, 'M3-8.5Q6-7 8-9.5'); fill(g, '#e23c5e', 'M3-3L8-6V0zM3-3L-1-6V0z'); dot(g, '#46bdf5', 4, 4, 1.8); dot(g, '#46bdf5', 4, 9, 1.8); return; }
  mirror(g, () => dot(g, '#2c1405', 3.2, -13, 1.6)); line(g, '#ffffff', 1.7, 'M-4-9Q0-6 4-9'); fill(g, '#e23c5e', 'M0-3L6-6V0zM0-3L-6-6V0z'); dot(g, '#46bdf5', 0, 4, 1.9); dot(g, '#46bdf5', 0, 9, 1.9);
});
const candyGround = ([base, swirl, drop], n) => tile(base, n * 37 + 9, (g, R) => {
  litter(R, 15, (x, y) => at(g, x, y, R() * TAU, () => spiral(g, swirl, 4, 1.8, 13 + R() * 16)));
  litter(R, 70, (x, y, i) => at(g, x, y, R() * TAU, () => line(g, [drop, '#ffffffa0', swirl][i % 3], 3, 'M-3 0H3')));
  litter(R, 8, (x, y) => { dot(g, swirl, x, y, 10, 8); });
});

/* ---------- outer space ---------- */
const SPACE = {
  moth: () => beast(17, g => {
    line(g, '#8a3ac0', 3, 'M-8 8Q-13 12-10 18M-3 10Q-5 15-2 19M3 10Q5 15 2 19M8 8Q13 12 10 18'); mirror(g, () => { line(g, '#8a3ac0', 2, 'M5-11L9-18'); dot(g, '#ffd76a', 9, -18, 2.4); });
    fill(g, '#b45cf0', 'M0-14Q14-14 13 0Q12 12 0 12Q-12 12-13 0Q-14-14 0-14z'); fill(g, '#dca0ff', 'M-10-3Q-9-11-2-12Q-7-8-7-1z');
    dot(g, '#ffffff', 0, -1, 6.5); dot(g, '#1c0d30', 0, 0, 3.4); dot(g, '#ffffff', 1.4, -1.6, 1.1);
  }),
  spider: () => beast(15, g => {
    fill(g, '#9ff0e0', 'M-7-2Q-7-13 0-13Q7-13 7-2z'); dot(g, '#2f7a4a', 0, -5, 3.6, 4); mirror(g, () => dot(g, '#ffffff', 1.5, -6, 1.1));
    fill(g, '#ffc24a', 'M-16 2Q-10-5 0-5Q10-5 16 2Q10 9 0 9Q-10 9-16 2z'); fill(g, '#ffe6a0', 'M-13 0Q-7-4 0-4Q7-4 13 0Q6-1 0-1Q-6-1-13 0z'); for (const x of [-9, 0, 9]) dot(g, '#e0502a', x, 4 + (x ? 0 : 1), 2);
  }),
  beetle: () => beast(25, g => {
    fill(g, '#7a5a6a', 'M-10-23L8-24L21-13L24 5L13 21L-7 23L-21 13L-24-6z'); fill(g, '#a07e8a', 'M-9-20L7-21L17-12Q0-14-12-2Q-18 4-18 11L-21-5z');
    for (const [x, y, r] of [[13, -10, 4], [-12, 14, 3.4], [14, 12, 3]]) { dot(g, '#5a3f50', x, y, r); dot(g, '#6a4c5c', x + .8, y + .8, r * .7); }
    mirror(g, () => { dot(g, '#ffe28a', 7, 0, 4.4); dot(g, '#2a1220', 6, .6, 2.2); line(g, '#3a2230', 2.8, 'M2-4L12-8'); }); line(g, '#3a2230', 2.6, 'M-6 11Q0 7 6 11');
  }),
  dragon: () => beast(18, g => {
    line(g, '#3a9a4a', 3.6, 'M-8 6Q-17 6-16 15M-4 9Q-9 13-6 20M4 9Q9 13 6 20M8 6Q17 6 16 15');
    fill(g, '#6fdc6a', 'M0-19Q15-19 13-4Q12 9 0 10Q-12 9-13-4Q-15-19 0-19z'); fill(g, '#b8ffa8', 'M-10-7Q-10-15-3-17Q-7-12-7-5z');
    mirror(g, () => { fill(g, '#12301c', 'M2-2Q3-10 11-10Q11-1 2-2z'); dot(g, '#ffffff', 7.5, -7, 1.3); }); line(g, '#12301c', 1.6, 'M-3 5Q0 7 3 5');
  }),
  wasp: () => beast(20, g => {
    fill(g, '#ff9a3a', 'M-6 14L-3 22L0 15L3 22L6 14z'); mirror(g, () => { fill(g, '#a02040', 'M5-4L20 10L19-6L22-10L21 14L5 12z'); });
    fill(g, '#e83a50', 'M0-21Q9-8 8 14L0 17L-8 14Q-9-8 0-21z'); fill(g, '#ff8a90', 'M-1-17Q-7-6-6 8Q-4-6-1-17z'); dot(g, '#2a0a18', 0, -3, 4.4, 6); dot(g, '#ffd76a', 0, -4, 2.4, 3.6);
  }),
};
const spaceHero = view => sprite(40, 48, g => {
  const side = view === 'side', suit = side ? 'M-5-1Q0-4 6-1L9 10L6 12L8 21H1L-1 15L-4 21H-9L-6 11z' : 'M-9 0Q0-4 9 0L14 10L9 13L9 21H1L0 15L-1 21H-9L-9 13L-14 10z';
  if (side) { fill(g, '#3a4a80', 'M-13-3H-4V13H-13z'); fill(g, '#7f8cff', 'M-13 0H-8V4H-13z'); }
  line(g, '#2a2f5a', 2.6, suit); fill(g, '#f0f3ff', suit); fill(g, '#ff7a3a', side ? 'M-6 9H6V11.5H-6zM-9 18H-3V21H-9zM1 18H8V21H1z' : 'M-9 9H9V11.5H-9zM-9 18H-1V21H-9zM1 18H9V21H1z');
  if (view === 'back') { line(g, '#2a2f5a', 2, 'M-8-2H8V12H-8z'); fill(g, '#7f8cff', 'M-8-2H8V12H-8z'); fill(g, '#3a4a80', 'M-5 1H-1V9H-5zM1 1H5V9H1z'); } else if (!side) { fill(g, '#7f8cff', 'M-4 2H4V7H-4z'); dot(g, '#ff5a6e', -2, 4.5, 1); dot(g, '#8ff0a0', 1.5, 4.5, 1); }
  dot(g, '#2a2f5a', 0, -11, 11.6); dot(g, '#ffffff', 0, -11, 10.3);
  if (view === 'back') { line(g, '#c0c8e8', 1.6, 'M-7-14Q0-18 7-14'); return; }
  const x = side ? 5 : 0, w = side ? 5 : 7.6;
  dot(g, '#ff9a3a', x, -10.5, w, 6.4); dot(g, '#ffd48a', x - w * .1, -12, w * .75, 4); line(g, '#ffffff', 1.8, side ? 'M4-14Q6-15 8-13' : 'M-4-13Q-2.5-15.5 0-15.5');
});
const spaceGround = ([base, cloud, glow], n) => tile(base, n * 61 + 17, (g, R) => {
  litter(R, 7, (x, y, i) => { const r = 60 + R() * 70, f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, (i % 3 ? cloud : glow) + (i % 3 ? '58' : '30')); f.addColorStop(1, (i % 3 ? cloud : glow) + '00'); g.fillStyle = f; g.fillRect(x - r, y - r, r * 2, r * 2); });
  litter(R, 120, (x, y, i) => dot(g, '#ffffff' + ['38', '60', '90'][i % 3], x, y, .6 + R() * .8));
  litter(R, 9, (x, y) => at(g, x, y, 0, () => { const z = 3 + R() * 3; fill(g, glow + 'a0', `M0-${z}Q0 0 ${z} 0Q0 0 0 ${z}Q0 0-${z} 0Q0 0 0-${z}z`); }));
  litter(R, 3, (x, y, i) => at(g, x, y, -.4, () => { const r = 9 + R() * 9; dot(g, cloud, 0, 0, r); dot(g, base + '90', r * .25, r * .25, r * .8); if (i % 2) { g.strokeStyle = glow + '60'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, r * 1.7, r * .45, 0, 0, TAU); g.stroke(); } }));
});

/* ---------- a theme: creatures, hero, grounds, letters, boss names. Menu colours are in index.html under body[data-look] ---------- */
const inkHero = view => sprite(40, 48, g => {
  const shape = { side: figure, front: 'M4-21Q1-17 2-10L10-8Q5-6 3-6L4-3L12 2L9 5L6 4L7 13L9 17L4 15L1 18L-3 15L-8 17L-7 13L-6 4L-10 6L-12 1L-4-3L-3-6Q-6-6-10-8L-3-10Q-2-17 4-21z', back: 'M-4-21Q-1-17 3-10L10-8L4-6L5-3Q9 5 11 16L7 14L5 18L2 15L-1 19L-4 15L-7 18L-8 14L-12 15Q-9 5-5-3L-4-6L-10-8L-3-10Q-4-16-4-21z' }[view];
  line(g, '#ffffff68', 1.6, shape); fill(g, '#000000', shape);
});
const THEMES = {
  ink: { name: 'Black ink', font: 'Macondo,Georgia,serif', tint: '#7d8268', herd: () => INK_HERD, hero: inkHero, grounds: () => INK_GROUNDS, scene: inkScene, bosses: { moth: 'The Bramble', beetle: 'The Black Sun', wasp: 'The Red Eye' } },
  sea: { name: 'Deep sea', font: '"Lilita One",Arial,sans-serif', tint: '#22586a', turn: ['spider', 'wasp'], herd: () => SEA, hero: seaHero, grounds: () => seaFloor.map(seaGround), bosses: { moth: 'Queen Jelly', beetle: 'Old Crab', wasp: 'The Lantern' } },
  space: { name: 'Outer space', font: '"Righteous",Arial,sans-serif', tint: '#1c1c4a', herd: () => SPACE, hero: spaceHero, grounds: () => [['#17183f', '#3f3a9a', '#ff9ad0'], ['#261440', '#7a3a9a', '#7fd8ff'], ['#0f2a3a', '#1f6a7a', '#ffd76a'], ['#33162e', '#8a3a5a', '#ffb35a'], ['#1c2436', '#4a5f8a', '#b8ffd8']].map(spaceGround), bosses: { moth: 'The Big Eye', beetle: 'Planet Breaker', wasp: 'Red Raider' } },
  neon: { name: 'Neon grid', turns: 1, font: '"Chakra Petch",Arial,sans-serif', tint: '#0d1628', turn: ['spider', 'dragon'], herd: () => NEON, hero: neonHero, grounds: () => [['#0d1628', '#3f86c0'], ['#0b1c24', '#3f9aa8'], ['#141630', '#6a74c8'], ['#11191f', '#6f909c'], ['#181a26', '#8088a8']].map(neonGround), bosses: { moth: 'Prism', beetle: 'Mainframe', wasp: 'Killswitch' } },
  paper: { name: 'Paper garden', font: '"Patrick Hand",Arial,sans-serif', tint: '#6f9460', herd: () => PAPER, hero: paperHero, grounds: () => [['#6f9460', '#618552', '#f2a3b0'], ['#8f7a6a', '#80695a', '#f4dfc0'], ['#b08d55', '#9f7d48', '#e87f5a'], ['#5f819e', '#53748f', '#f3e3a0'], ['#87698f', '#785c80', '#f0b56a']].map(paperGround), bosses: { moth: 'Moth Queen', beetle: 'Lady Red', wasp: 'The Stinger' } },
  library: { name: 'Haunted library', font: '"Almendra",Georgia,serif', tint: '#3b2a2a', herd: () => BOOKS, hero: bookHero, grounds: () => [['#4a3028', '#38231d', '#7d2438'], ['#3a2f3f', '#2b2230', '#5a2f6b'], ['#44371f', '#332815', '#2f5b46'], ['#2e3a40', '#212b30', '#6b2f3a'], ['#4a2b30', '#371e23', '#35507a']].map(libraryGround), bosses: { moth: 'The Grimoire', beetle: 'Overdue', wasp: 'The Last Candle' } },
  candy: { name: 'Candy land', font: '"Chewy",Arial,sans-serif', tint: '#6f4a86', herd: () => CANDY, hero: candyHero, grounds: () => [['#6f4a86', '#80599a', '#e6d0f4'], ['#5a9c94', '#6db0a7', '#d6fff0'], ['#8a6bb5', '#9c7fc5', '#ffe08a'], ['#7a5644', '#8b6552', '#ffe3c0'], ['#5c86b8', '#7098c8', '#ffc2dd']].map(candyGround), bosses: { moth: 'Big Wrapper', beetle: 'Donut King', wasp: 'Lolly Pop' } },
};
const heroViews = draw => { const views = { front: draw('front'), back: draw('back'), side: draw('side') }; return { hero: views.front, views }; };
const marked = (looks, core) => { const red = look => Object.fromEntries(Object.entries(look).map(([k, img]) => [k, edged(img, DANGER, core ? 2 : 1.3, core)])); return Object.assign(looks.map(red), looks.big && { big: red(looks.big) }); };
function themeArt(id) {
  const t = THEMES[id];
  return t.made ??= { ...(t.turns ? { hero: t.hero() } : heroViews(t.hero)), herd: Object.fromEntries(Object.entries(t.herd()).map(([kind, v]) => [kind, marked(typeof v === 'function' ? v() : v, id === 'ink' && '#000000')])) };
}
function useTheme(id, original) {
  THEME = THEMES[id];
  const art = themeArt(id);
  HERD = art.herd; ART.keeper = art.hero; ART.views = art.views; GROUNDS = THEME.floor ??= THEME.grounds();
  document.body.dataset.look = id;
  wearSkin(id, original); wearFlight(id);
}
