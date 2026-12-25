/* Spells in flight, per theme. Sizes match the ink drawings in art.js, so hit areas stay true. Black ink uses art.js as it is. */
const around = (g, n, r, draw, turn = 0) => { for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * TAU + turn); g.translate(0, -r); draw(i); g.restore(); } };
const thing = (look, name, size, halo, colours, turn = 0) => sprite(size * 3.4, size * 3.4, g => { shine(g, size * 1.7, halo); g.rotate(turn); g.scale(size / 14, size / 14); drawPicture(g, look, name, colours); });
const hoop = (g, color, width, r) => { g.strokeStyle = color; g.lineWidth = width; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); };
const poly = (g, n, r) => { g.beginPath(); for (let i = 0; i < n; i++) g.lineTo(Math.cos((i + .5) / n * TAU) * r, Math.sin((i + .5) / n * TAU) * r); g.closePath(); };
const blob = (g, seed, n, r, wob) => { const R = seeded(seed), p = Array.from({ length: n }, (_, i) => { const a = i / n * TAU, d = r * (1 - R() * wob); return [Math.cos(a) * d, Math.sin(a) * d]; }), mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.beginPath(); g.moveTo(...mid(p[n - 1], p[0])); p.forEach((q, i) => g.quadraticCurveTo(...q, ...mid(q, p[(i + 1) % n]))); g.closePath(); };
const inside = (g, color) => { g.fillStyle = color; g.fill(); };
const outline = (g, color, width) => { g.strokeStyle = color; g.lineWidth = width; g.lineJoin = 'round'; g.stroke(); };
const bead = (g, color, x, y, r) => { dot(g, color, x, y, r); dot(g, '#ffffffd0', x - r * .3, y - r * .35, r * .3); };
const twinkle = 'M0-7Q1.2-1.2 7 0Q1.2 1.2 0 7Q-1.2 1.2-7 0Q-1.2-1.2 0-7z';
const SWEETS = ['#ff6fae', '#5fd8ff', '#ffd76a', '#8ce07a', '#ffffff'];

const BURSTS = {
  space: (g, r, c, pale) => { shine(g, r, c); g.save(); g.scale(1, .42); hoop(g, pale + 'c0', r * .08, r * .84); g.restore(); around(g, 10, 0, i => { const h = r * (i % 2 ? .86 : .62); fill(g, i % 2 ? pale : c, `M0 ${-h}L${r * .09} 0H${-r * .09}z`); }); shine(g, r * .5, '#ffffff'); specks(g, 19, r * .8, 36, ['#ffffff', pale, c]); },
  sea: (g, r, c, pale) => { shine(g, r, c + '90'); hoop(g, pale + 'c0', r * .07, r * .62); around(g, 14, r * .74, i => bead(g, i % 2 ? c : pale, 0, i % 3 * r * .08, r * (.07 + i % 3 * .025))); around(g, 9, r * .36, i => bead(g, i % 2 ? pale : c, 0, 0, r * .11), .2); },
  neon: (g, r, c, pale) => { shine(g, r, c + '80'); poly(g, 8, r * .8); outline(g, c, r * .05); poly(g, 8, r * .5); outline(g, pale, r * .035); around(g, 8, r * .65, i => { g.fillStyle = i % 2 ? c : pale; g.fillRect(-r * .05, -r * .05, r * .1, r * .1); }); around(g, 16, r * .3, () => line(g, c, r * .03, `M0 0V${-r * .12}`)); },
  paper: (g, r, c, pale) => { ragged(g, 5, 13, r * .6, r * .88, '#fff9ec'); ragged(g, 5, 13, r * .53, r * .79, c); ragged(g, 6, 11, r * .34, r * .54, pale); dot(g, '#fff9ec', 0, 0, r * .2); },
  library: (g, r, c, pale) => { shine(g, r, c + 'b0'); ragged(g, 8, 12, r * .3, r * .6, c + 'c0'); hoop(g, pale + 'b0', r * .03, r * .66); around(g, 10, r * .7, i => { g.scale(r / 50, r / 50); if (i % 2) fill(g, pale, twinkle); else { fill(g, '#f3e3bd', 'M-5-7H5V7H-5z'); line(g, '#7a5130', 1, 'M-3-3H3M-3 0H3M-3 3H1'); } }); around(g, 5, r * .22, () => { g.scale(r / 60, r / 60); fill(g, '#ffffff', twinkle); }); },
  candy: (g, r, c, pale) => { blob(g, 9, 18, r * .84, .34); inside(g, '#4a1636'); blob(g, 9, 18, r * .77, .34); inside(g, c); blob(g, 10, 12, r * .45, .3); inside(g, pale); const R = seeded(3); around(g, 16, r * .62, i => { g.rotate(R() * 3); line(g, SWEETS[i % 5], r * .06, `M0 ${-r * .07}V${r * .07}`); }); },
};
const burst = (look, w, c, pale) => sprite(w, w, g => { g.lineCap = 'round'; BURSTS[look](g, w / 2, c, pale); });

const frostRing = (c, bit, n = 18) => sprite(180, 180, g => {
  const f = g.createRadialGradient(0, 0, 26, 0, 0, 82);
  f.addColorStop(0, c + '00'); f.addColorStop(1, c + '78'); dot(g, f, 0, 0, 82);
  g.lineCap = 'round'; around(g, n, 73, i => bit(g, i));
});
const streaked = draw => sprite(80, 16, g => { g.lineCap = 'round'; draw(g); });
const blade = draw => sprite(76, 96, g => { g.lineCap = g.lineJoin = 'round'; draw(g); });

const AIR = {
  space: {
    tint: { bolt: '#ffe28a', fire: '#ff9a4a', thunder: '#ffb35a', meteor: '#ff8f5a', cyclone: '#c79bff', shock: '#7fd8ff', energy: '#8ff0d0', flame: '#7fc8ff', hail: '#b8ecff', wave: '#c79bff', spirit: '#ffffff', sat: '#ffc27a', ray: '#ffc24a', zone: '#a88bff', nova: '#d8e4ff', lava: '#ff7a3a', flash: '#fff0c0', shield: '#7fd8ff' },
    make: () => ({
      spark: thing('space', 'star', 9, '#ffe28ab0', ['#ffe28a', '#fff', '#fff']), pot: thing('space', 'sun', 14, '#ff9a4ab0', ['#ffb84a', '#ff7a3a', '#fff']), star: thing('space', 'asteroid', 25, '#ff7a3ac0', ['#b07a5a', '#7a4a3a', '#fff']),
      hailstone: sprite(26, 34, g => { shine(g, 13, '#9ae4ffa0'); fill(g, '#6fb8ff90', 'M0-17Q7 0 6 7H-6Q-7 0 0-17z'); fill(g, '#c8f0ff', 'M0-9Q5 1 4 7H-4Q-5 1 0-9z'); dot(g, '#ffffff', 0, 8, 6); dot(g, '#a8d8f8', 1.5, 9, 3.4); }),
      pollen: thing('space', 'probe', 9, '#8ff0d0a0', ['#8ff0d0', '#c0fff0', '#fff']),
      puff: sprite(48, 38, g => { shine(g, 19, '#5fb0ff80'); fill(g, '#4a7aff', 'M-14 0Q-8-13 6-11Q16-8 24 0Q16 8 6 11Q-8 13-14 0z'); fill(g, '#8fe0ff', 'M-10 0Q-5-8 5-7Q12-5 18 0Q12 5 5 7Q-5 8-10 0z'); fill(g, '#ffffff', 'M-7 0Q-3-4 3-3.5L10 0L3 3.5Q-3 4-7 0z'); }),
      drop: sprite(56, 60, g => { shine(g, 27, '#c79bff50'); fill(g, '#7a4ad8c0', 'M-8-27Q14-20 15 0Q14 20-8 27Q4 12 4 0Q4-12-8-27z'); fill(g, '#f0b0ff', 'M0-23Q15-14 15 0Q15 14 0 23Q9 10 9 0Q9-10 0-23z'); const R = seeded(14); for (let i = 0; i < 9; i++) { g.save(); g.translate(8 + R() * 14, (R() - .5) * 44); g.scale(.3 + R() * .35, .3 + R() * .35); fill(g, '#ffffff', twinkle); g.restore(); } }),
      flies: thing('space', 'rocket', 12, '#ffffff80', ['#f4f6ff', '#ff7090', '#ffc24a']), shot: thing('space', 'rocket', 10, '#ffffff80', ['#f4f6ff', '#ff7090', '#ffc24a'], TAU / 4), paper: thing('space', 'planet', 13, '#ffc27a90', ['#ffb060', '#e87a4a', '#ffe8b0']),
      blast: burst('space', 120, '#ff8f3a', '#ffe28a'), burst: burst('space', 80, '#ffd48a', '#ffffff'), frostBurst: burst('space', 80, '#7fc8ff', '#e8f8ff'), gasBurst: burst('space', 80, '#4fc8a0', '#d0ffe8'),
      rime: frostRing('#9ab8ff', (g, i) => { g.scale(i % 2 ? .8 : 1.35, i % 2 ? .8 : 1.35); fill(g, i % 3 ? '#ffffff' : '#c79bff', twinkle); }, 20),
      dust: sprite(80, 80, g => { shine(g, 39, '#8a5af080'); g.lineCap = 'round'; around(g, 4, 0, i => spiral(g, ['#c79bff', '#ff9ad8', '#8fb8ff', '#ffffff'][i], i === 3 ? 1.6 : 5, .75, 36)); specks(g, 15, 37, 60, ['#ffffff', '#ffe28a', '#c79bff']); shine(g, 13, '#fff4d0'); dot(g, '#ffffff', 0, 0, 4); }),
      pool: sprite(80, 80, g => { shine(g, 40, '#ff6a2a70'); blob(g, 81, 17, 37, .16); inside(g, '#5a3a48'); blob(g, 82, 15, 29, .16); inside(g, '#c8401e'); blob(g, 83, 12, 20, .2); inside(g, '#ff9a3a'); dot(g, '#ffe28a', -4, -3, 8, 5); for (const [x, y, r] of [[-31, -6, 3], [28, 14, 3.6], [12, -31, 2.8], [-14, 30, 3.2]]) dot(g, '#8a6070', x, y, r); }),
      sigil: sprite(200, 200, g => { dot(g, '#7f8cff14', 0, 0, 97); for (const [r, w] of [[94, 1.6], [84, 9], [70, 3], [48, 1.4]]) hoop(g, r === 84 ? '#e8c88a70' : '#c0c8ffa0', w, r); [[94, .2, 7, '#7fd8ff'], [94, 3.4, 5, '#ff7090'], [70, 1.7, 8, '#ffb060'], [70, 4.9, 5, '#8ff0d0'], [48, 2.9, 6, '#c79bff']].forEach(([r, a, z, c]) => { dot(g, '#080720', Math.cos(a) * r, Math.sin(a) * r, z + 1.6); bead(g, c, Math.cos(a) * r, Math.sin(a) * r, z); }); }),
      streak: streaked(g => { const f = g.createLinearGradient(-40, 0, 40, 0); f.addColorStop(0, '#ffffff00'); f.addColorStop(1, '#ffffffb0'); fill(g, f, 'M-40 0L30-6Q40-5 40 0Q40 5 30 6z'); }),
      sickle: blade(g => { g.save(); g.shadowColor = '#ffe28a'; g.shadowBlur = 18; fill(g, '#fff0c0', sickle); g.restore(); fill(g, '#e8c88a', 'M-14-44Q13-20 13 0Q13 20-14 44Q18 22 18 0Q18-22-14-44z'); for (const [x, y, r] of [[22, -9, 2.8], [23, 6, 3.6], [16, 21, 2.4], [15, -23, 2]]) dot(g, '#d0ac70', x, y, r); }),
    }),
  },
  sea: {
    tint: { bolt: '#c8f6ff', fire: '#ff9a4a', thunder: '#fff2a0', meteor: '#ffcf5a', cyclone: '#7fe0f0', shock: '#ffe45a', energy: '#ff8ac0', flame: '#d8f8ff', hail: '#a8e8ff', wave: '#5ff0ea', spirit: '#a8f0ff', sat: '#ffb0e0', ray: '#fff0a8', zone: '#ffe45a', nova: '#e8f2ff', lava: '#ff8a5a', flash: '#ffd45a', shield: '#6fe08a' },
    make: () => ({
      spark: sprite(30, 30, g => { shine(g, 15, '#c8f6ffb0'); dot(g, '#ffffff50', 0, 0, 10); hoop(g, '#ffffff', 2, 10); line(g, '#ffffff', 2.4, 'M-6-2Q-5-6-1-7'); dot(g, '#ffffff', 4, 4, 1.6); }),
      pot: thing('sea', 'urchin', 15, '#ff9a4ab0', ['#ffa040', '#ffe0a0', '#ff6a3a']), star: thing('sea', 'anchor', 25, '#ffcf5a90', ['#dfe8ea', '#ffcf5a', '#8a9aa8']),
      hailstone: sprite(26, 32, g => { shine(g, 13, '#9ae4ffa0'); fill(g, '#5fc0f0', 'M0-14Q9 1 7 6Q5 12 0 12Q-5 12-7 6Q-9 1 0-14z'); fill(g, '#e8faff', 'M0-8L3 2L0 8L-3 2z'); }),
      pollen: thing('sea', 'squid', 9, '#ff8ac0a0', ['#ff8ac0', '#ffd0e6', '#fff'], TAU / 4),
      puff: sprite(48, 38, g => { shine(g, 19, '#d8f8ff70'); for (const [x, y, r] of [[-12, 1, 5], [-5, -6, 6], [-3, 6, 7], [5, 0, 9], [14, -7, 5.5], [15, 6, 6], [21, 0, 3]]) { dot(g, '#e8fbff70', x, y, r); hoop2(g, '#ffffffd0', 1.4, x, y, r); } }),
      drop: sprite(56, 60, g => { fill(g, '#1f9fc0b0', 'M-10-27Q9-24 14-8Q17 6 10 16Q4 25-10 28Q2 14 1 0Q0-14-10-27z'); fill(g, '#6fe8f0', 'M-2-26Q13-20 16-6Q18 8 10 18Q13 4 10-6Q7-18-2-26z'); for (const [x, y, r] of [[13, -17, 4.5], [18, -8, 4], [19, 2, 4.5], [16, 12, 4], [8, -24, 3.5]]) dot(g, '#ffffff', x, y, r); }),
      flies: thing('sea', 'fish', 12, '#a8f0ffb0', ['#d8f8ff', '#7fd0f0', '#ffffff']), shot: thing('sea', 'fish', 10, '#a8f0ffa0', ['#ffffff', '#8fdcf4', '#c8f6ff']), paper: thing('sea', 'jelly', 13, '#ffe0f0b0', ['#fff0b8', '#ffd0e6', '#ffffff']),
      blast: burst('sea', 120, '#ff9a4a', '#ffe8c0'), burst: burst('sea', 80, '#9fe8ff', '#ffffff'), frostBurst: burst('sea', 80, '#5fc8ff', '#e8faff'), gasBurst: burst('sea', 80, '#5a3f9a', '#ff9ad0'),
      rime: frostRing('#a8e0ff', (g, i) => bead(g, i % 3 ? '#e8f2ff' : '#ffd0e6', 0, 0, i % 3 ? 5 : 8)),
      dust: sprite(80, 80, g => { dot(g, '#0f5f80a0', 0, 0, 37); g.lineCap = 'round'; around(g, 4, 0, i => spiral(g, i % 2 ? '#ffffffd0' : '#6fe8f0', i % 2 ? 2 : 5, .9, 37)); around(g, 9, 33, i => dot(g, '#ffffff', 0, 0, 1.5 + i % 3)); dot(g, '#063548', 0, 0, 5); }),
      pool: sprite(80, 80, g => { shine(g, 40, '#ff6a4a80'); blob(g, 21, 16, 36, .25); inside(g, '#c8402ec0'); blob(g, 22, 14, 27, .25); inside(g, '#ff8a5a'); const R = seeded(4); for (let i = 0; i < 13; i++) { const a = R() * TAU, d = R() * 27; hoop2(g, '#ffe8c0', 1.6, Math.cos(a) * d, Math.sin(a) * d, 1.6 + R() * 3.6); } }),
      sigil: sprite(200, 200, g => { dot(g, '#7fd0f018', 0, 0, 97); for (const r of [96, 78, 60, 42]) hoop(g, '#a8f0ff', r > 90 ? 3 : 1.6, r); around(g, 12, 87, i => { g.scale(.55, .55); drawPicture(g, 'sea', i % 2 ? 'shell' : 'bubble', ['#a8f0ff', '#4fb0d0', '#fff']); }); }),
      streak: streaked(g => { for (let i = 0; i < 9; i++) dot(g, '#ffffff' + (40 + i * 12).toString(16), -34 + i * 8.4, Math.sin(i * 2.3) * 4, 1 + i * .32); }),
      sickle: blade(g => { for (const y of [-36, -18, 0, 18, 36]) { const x = 14 - Math.abs(y) * .5; line(g, '#04202c', 7, `M${x - 34} ${y}H${x + 6}`); line(g, '#ffe8b0', 3.6, `M${x - 34} ${y}H${x + 6}`); g.save(); g.translate(x + 8, y); line(g, '#04202c', 4, 'M12 0L-4-7L0 0L-4 7z'); fill(g, '#ffd45a', 'M12 0L-4-7L0 0L-4 7z'); g.restore(); } }),
    }),
  },
  neon: {
    tint: { bolt: '#3fe8ff', fire: '#ff3fa4', thunder: '#ffe23f', meteor: '#ff8a2a', cyclone: '#b06bff', shock: '#3fe8ff', energy: '#3fff9a', flame: '#ff8a2a', hail: '#3fe8ff', wave: '#3fff9a', spirit: '#ffe23f', sat: '#ff3fa4', ray: '#ff3fa4', zone: '#3fff9a', nova: '#3fe8ff', lava: '#3fff9a', flash: '#ffe23f', shield: '#3fe8ff' },
    make: () => ({
      spark: sprite(26, 26, g => { shine(g, 13, '#3fe8ffb0'); g.fillStyle = '#3fe8ff'; g.fillRect(-9, -2.5, 18, 5); g.fillRect(-2.5, -9, 5, 18); g.fillStyle = '#ffffff'; g.fillRect(-3, -3, 6, 6); }),
      pot: thing('neon', 'flame', 15, '#ff3fa490', ['#ff3fa4', '#ffe23f', '#fff']), star: thing('neon', 'target', 25, '#ff8a2a90', ['#ff8a2a', '#ffe23f', '#ffffff']),
      hailstone: thing('neon', 'pixel', 10, '#3fe8ffa0', ['#3fe8ff', '#ffffff', '#b06bff']), pollen: thing('neon', 'node', 9, '#3fff9aa0', ['#3fff9a', '#3fe8ff', '#ffe23f']),
      puff: sprite(48, 38, g => { shine(g, 19, '#ff8a2a70'); g.lineJoin = 'miter'; for (const [x, c, w] of [[-10, '#ff3fa4', 3], [0, '#ff8a2a', 3.6], [11, '#ffe23f', 4]]) line(g, c, w, `M${x - 6}-${8 + x * .3}L${x + 6} 0L${x - 6} ${8 + x * .3}`); }),
      drop: sprite(56, 60, g => { for (const [x, c, w, h] of [[-8, '#3fff9a50', 3, 27], [1, '#3fff9aa0', 4, 25], [11, '#3fff9a', 5, 22], [12, '#ffffff', 1.8, 21]]) line(g, c, w, `M${x - 8}-${h}Q${x + 9} 0 ${x - 8} ${h}`); }),
      flies: thing('neon', 'wing', 12, '#ffe23f90', ['#ffe23f', '#ff8a2a', '#fff']), shot: thing('neon', 'rocket', 10, '#ffe23f90', ['#ffe23f', '#ff3fa4', '#ffffff'], TAU / 4), paper: thing('neon', 'drone', 13, '#ff3fa490', ['#ff3fa4', '#3fe8ff', '#ffffff']),
      blast: burst('neon', 120, '#ff3fa4', '#ffe23f'), burst: burst('neon', 80, '#ffe23f', '#ffffff'), frostBurst: burst('neon', 80, '#3fe8ff', '#ffffff'), gasBurst: burst('neon', 80, '#3fff9a', '#d0ffe8'),
      rime: frostRing('#3fe8ff', (g, i) => { poly(g, 6, i % 2 ? 6 : 9); outline(g, i % 2 ? '#ffffff' : '#3fe8ff', 2); }, 16),
      dust: sprite(80, 80, g => { shine(g, 38, '#b06bff80'); g.lineJoin = 'miter'; for (let i = 0; i < 4; i++) { g.save(); g.rotate(i * .32); g.strokeStyle = ['#b06bff', '#3fe8ff', '#ff3fa4', '#ffffff'][i]; g.lineWidth = 2.6 - i * .3; const r = 26 - i * 6; g.strokeRect(-r, -r, r * 2, r * 2); g.restore(); } around(g, 8, 32, i => { g.fillStyle = i % 2 ? '#ffffff' : '#b06bff'; g.fillRect(-2.5, -2.5, 5, 5); }); }),
      pool: sprite(80, 80, g => { shine(g, 40, '#3fff9a80'); poly(g, 8, 36); inside(g, '#04281ac0'); outline(g, '#3fff9a', 3); g.save(); poly(g, 8, 34); g.clip(); line(g, '#3fff9a90', 1.4, [-24, -12, 0, 12, 24].map(k => `M${k}-40V40M-40 ${k}H40`).join('')); g.restore(); poly(g, 8, 17); outline(g, '#d0ffe8', 2.4); }),
      sigil: sprite(200, 200, g => { dot(g, '#b06bff14', 0, 0, 97); g.setLineDash([46, 14]); hoop(g, '#3fe8ff', 4, 94); g.setLineDash([4, 6]); hoop(g, '#ff3fa4', 7, 80); g.setLineDash([]); hoop(g, '#3fe8ff', 1.4, 66); poly(g, 6, 64); outline(g, '#ff3fa4', 1.6); around(g, 4, 46, () => line(g, '#ffffff', 2.4, 'M-8 6L0-4L8 6')); }),
      streak: streaked(g => { const f = g.createLinearGradient(-40, 0, 40, 0); f.addColorStop(0, '#ffffff00'); f.addColorStop(1, '#ffffffc0'); line(g, f, 2, 'M-40-4H36M-40 4H36'); line(g, f, 3, 'M-20 0H38'); }),
      sickle: blade(g => { for (const [w, c] of [[13, '#ffe23f40'], [6, '#ffe23f'], [2, '#0a0718']]) line(g, c, w, 'M-10-41L20-24L30 0L20 24L-10 41'); line(g, '#ff3fa4', 2.4, 'M-14-28L6-14L12 0L6 14L-14 28'); }),
    }),
  },
  paper: {
    tint: { bolt: '#e58a2c', fire: '#ee7a22', thunder: '#f4b81f', meteor: '#d8412f', cyclone: '#7fb060', shock: '#f4b81f', energy: '#ea7f9a', flame: '#ee7a22', hail: '#b0793e', wave: '#4f9fd0', spirit: '#f4b81f', sat: '#ffc83a', ray: '#ffd23c', zone: '#f4b81f', nova: '#a8d4ea', lava: '#c8304a', flash: '#dfe6ea', shield: '#a87848' },
    make: () => ({
      spark: thing('paper', 'seed', 10, '#fff9ec60', ['#f0a040', '#8a5230', '#fff']), pot: thing('paper', 'pumpkin', 15, '#fff9ec50', ['#ee8a2c', '#d06a1a', '#5b9a58']), star: thing('paper', 'apple', 25, '#fff9ec40', ['#d8412f', '#5b9a58', '#8a5230']),
      hailstone: thing('paper', 'acorn', 11, '#fff9ec60', ['#c98a48', '#7a4a22', '#5b9a58']), pollen: thing('paper', 'flower', 9, '#fff9ec60', ['#ea7f9a', '#f4b81f', '#fff']),
      puff: sprite(48, 38, g => { const f = 'M-14 0Q-8-12 6-11Q4-7 21-9Q14-4 23 0Q14 4 21 9Q4 7 6 11Q-8 12-14 0z'; line(g, '#fff9ec', 4, f); fill(g, '#e2562a', f); fill(g, '#f4b81f', 'M-9 0Q-4-7 6-6L14-3L10 0L14 3L6 6Q-4 7-9 0z'); fill(g, '#fff3c8', 'M-5 0Q0-3.5 6 0Q0 3.5-5 0z'); }),
      drop: sprite(56, 60, g => { const a = 'M-8-26Q-1-28 0-20Q9-20 7-11Q15-8 11 0Q15 8 7 11Q9 20 0 20Q-1 28-8 26Q2 0-8-26z'; line(g, '#fff9ec', 5, a); fill(g, '#3f86b0', a); fill(g, '#8fcbe8', 'M0-16Q6-15 5-9Q10-6 7 0Q10 6 5 9Q6 15 0 16Q6 0 0-16z'); }),
      flies: thing('paper', 'bee', 12, '#fff9ec60', ['#f4b81f', '#8a5230', '#fff']), shot: thing('paper', 'bee', 9, '#fff9ec60', ['#f4b81f', '#8a5230', '#fff'], TAU / 4), paper: thing('paper', 'butterfly', 13, '#fff3a0d0', ['#ffb81f', '#ff7a2a', '#fff']),
      blast: burst('paper', 120, '#e2562a', '#f4b81f'), burst: burst('paper', 80, '#f4b81f', '#fbe6a0'), frostBurst: burst('paper', 80, '#6fa8cc', '#cfe8f4'), gasBurst: burst('paper', 80, '#5b9a58', '#f2a3b0'),
      rime: frostRing('#cfe8f4', (g, i) => { const z = i % 2 ? 6 : 9, p = `M0-${z}V${z}M-${z * .87}-${z / 2}L${z * .87} ${z / 2}M${z * .87}-${z / 2}L-${z * .87} ${z / 2}`; line(g, '#7fb4d0', 5, p); line(g, '#ffffff', 2.4, p); }, 16),
      dust: sprite(80, 80, g => { dot(g, '#fff9ec28', 0, 0, 36); for (const [n, r, z] of [[9, 29, .62], [6, 16, .5]]) around(g, n, r, i => { g.scale(z, z); g.rotate(.8); const c = [['#5b9a58', '#2f6b45'], ['#e58a2c', '#8a5230'], ['#d8412f', '#8a2a1a']][i % 3]; drawPicture(g, 'paper', 'leaf', [...c, '#fff']); }); }),
      pool: sprite(80, 80, g => { blob(g, 31, 15, 38, .22); inside(g, '#fff9ec'); blob(g, 31, 15, 34.5, .22); inside(g, '#a8203a'); blob(g, 33, 13, 24, .25); inside(g, '#d84a5e'); for (const [x, y] of [[-12, -8], [9, -13], [14, 6], [-5, 12], [0, 0]]) dot(g, '#f8c0b8', x, y, 2.6, 1.7); }),
      sigil: sprite(200, 200, g => { dot(g, '#5b9a5826', 0, 0, 92); g.setLineDash([9, 8]); hoop(g, '#fff9ecb0', 2.4, 72); g.setLineDash([]); around(g, 14, 84, i => { g.scale(i % 2 ? .62 : .85, i % 2 ? .62 : .85); drawPicture(g, 'paper', 'mushroom', [i % 2 ? '#e58a2c' : '#d8412f', '#fff', '#f3e3bd']); }); }),
      streak: streaked(g => { g.setLineDash([7, 8]); line(g, '#ffffffa0', 2.6, 'M-34 0H34'); }),
      sickle: blade(g => { const b = 'M-24-6L8-44Q24-34 6-14L-8 0L6 14Q24 34 8 44L-24 6z'; line(g, '#fff9ec', 6, b); fill(g, '#a9b8c0', b); fill(g, '#dfe8ec', 'M-20-4L9-40Q16-33 2-17L-14 0L2 17Q16 33 9 40L-20 4z'); dot(g, '#5a4a40', -15, 0, 4); }),
    }),
  },
  library: {
    tint: { bolt: '#dcb8ea', fire: '#ffb04a', thunder: '#ffe08a', meteor: '#7fb8e0', cyclone: '#f3e3bd', shock: '#e8c27a', energy: '#ff8a7a', flame: '#ff8a3a', hail: '#b8c0ff', wave: '#7a86f0', spirit: '#a8b8d8', sat: '#e87a6a', ray: '#ffe6a0', zone: '#c8a0ff', nova: '#a8e0e8', lava: '#8ae06a', flash: '#ff7a6a', shield: '#e8c27a' },
    make: () => ({
      spark: thing('library', 'quill', 11, '#dcb8eaa0', ['#f4e8ff', '#e8c27a', '#fff']), pot: thing('library', 'candle', 15, '#ffb04ab0', ['#ffb04a', '#c7923a', '#fff']), star: thing('library', 'globe', 25, '#7fb8e090', ['#6fa8d8', '#7ac07a', '#e8c27a']),
      hailstone: thing('library', 'crystal', 11, '#b8c0ffb0', ['#a8b0ff', '#c7923a', '#ffffff']), pollen: thing('library', 'card', 9, '#ff8a7a80', ['#c8463e', '#c8463e', '#fff']),
      puff: sprite(48, 38, g => { shine(g, 19, '#ff6a1e90'); fill(g, '#c83a1e', 'M-14 0Q-6-14 10-12Q4-8 22-10Q12-4 24 0Q12 4 22 10Q4 8 10 12Q-6 14-14 0z'); fill(g, '#ffa03a', 'M-9 0Q-3-8 8-7Q6-3 16 0Q6 3 8 7Q-3 8-9 0z'); line(g, '#fff0b0', 2, 'M-4 0Q0-4 4 0Q2 3 0 1'); }),
      drop: sprite(56, 60, g => { fill(g, '#4a55e0', 'M-9-27Q14-22 15-3Q17 4 11 9Q14 14 8 17Q8 24-9 27Q3 14 2 0Q2-14-9-27z'); fill(g, '#b8c0ff', 'M0-23Q11-16 12-3Q13 4 8 9Q8 0 6-7Q5-16 0-23z'); for (const [x, y, r] of [[19, -10, 2.6], [21, 3, 2], [17, 14, 2.8], [11, 23, 2]]) dot(g, '#8a94ff', x, y, r); }),
      flies: thing('library', 'raven', 12, '#c8d8ffb0', ['#3a4468', '#7a8ac0', '#ffc94a']), shot: thing('library', 'raven', 10, '#c8d8ffa0', ['#3a4468', '#7a8ac0', '#ffc94a']), paper: thing('library', 'book', 13, '#ffd9a0a0', ['#c8463e', '#e8c27a', '#fff']),
      blast: burst('library', 120, '#ff7a2a', '#ffe6a0'), burst: burst('library', 80, '#e8c27a', '#ffffff'), frostBurst: burst('library', 80, '#8a94ff', '#e0e4ff'), gasBurst: burst('library', 80, '#c8463e', '#ffd0a0'),
      rime: frostRing('#a8e0e8', (g, i) => { if (i % 2) return fill(g, '#ffffff', twinkle); dot(g, '#e8f8ff', -2, 5, 4.2, 3.2); line(g, '#e8f8ff', 2, 'M2 5V-8Q4-4 8-3'); }),
      dust: sprite(80, 80, g => { shine(g, 38, '#f3e3bd50'); for (const [n, r, z] of [[8, 28, .62], [5, 14, .5]]) around(g, n, r, i => { g.scale(z, z); g.rotate(.5 + i % 3 * .3); drawPicture(g, 'library', 'page', [i % 2 ? '#c7923a' : '#b3403a', '#e8c27a', '#fff']); }); }),
      pool: sprite(80, 80, g => { shine(g, 40, '#8ae06a80'); blob(g, 41, 16, 36, .26); inside(g, '#2f6a2ad0'); blob(g, 42, 13, 26, .26); inside(g, '#8ae06a'); for (const [x, y, r] of [[-12, -7, 4.5], [8, -12, 3], [13, 6, 5], [-4, 13, 3.4], [1, 0, 2.4]]) bead(g, '#c8ffa0', x, y, r); g.save(); g.translate(-22, 14); fill(g, '#fff', twinkle); g.restore(); }),
      sigil: sprite(200, 200, g => { dot(g, '#e8c27a16', 0, 0, 97); hoop(g, '#e8c27a', 2.4, 96); hoop(g, '#e8c27a', 1.4, 76); g.fillStyle = '#ffe6a0'; g.font = '17px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; around(g, 24, 86, i => g.fillText('ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ'[i], 0, 0)); for (const t of [0, .5]) { g.save(); g.rotate(t * TAU / 4); g.strokeStyle = '#e8c27a'; g.lineWidth = 1.4; g.strokeRect(-53, -53, 106, 106); g.restore(); } hoop(g, '#ffe6a0', 1.4, 34); }),
      streak: streaked(g => { for (let i = 0; i < 6; i++) { g.save(); g.translate(-32 + i * 13, Math.sin(i * 2) * 3); g.scale(.35 + i * .1, .35 + i * .1); g.globalAlpha = .3 + i * .12; fill(g, '#ffffff', twinkle); g.restore(); } }),
      sickle: blade(g => { for (const y of [-34, -17, 0, 17, 34]) { const x = 24 - Math.abs(y) * .55; g.save(); g.translate(x, y); const b = 'M10-6.5H-34L-27 0L-34 6.5H10z'; line(g, '#1a0e0b', 3.6, b); fill(g, Math.abs(y) % 34 ? '#e8c27a' : '#c8463e', b); fill(g, '#ffffff70', 'M10-6.5H-28L-26-3H10z'); dot(g, '#fff0c8', 5, 0, 2.2); g.restore(); } }),
    }),
  },
  candy: {
    tint: { bolt: '#ffd76a', fire: '#ff6fae', thunder: '#8fe8ff', meteor: '#e0a050', cyclone: '#ffb0d8', shock: '#8ce07a', energy: '#a86bf0', flame: '#e08a3a', hail: '#b0f4e0', wave: '#ff8ab8', spirit: '#ff7a8a', sat: '#c8a0ff', ray: '#ff5a7a', zone: '#ffe07a', nova: '#c0ecff', lava: '#b0683a', flash: '#e8a850', shield: '#ffd0e4' },
    make: () => ({
      spark: sprite(26, 26, g => { shine(g, 13, '#ffd76a90'); g.lineCap = 'round'; line(g, '#4a1636', 9, 'M-6 0H6'); line(g, '#ff6fae', 6, 'M-6 0H6'); line(g, '#ffffffb0', 1.8, 'M-6-1.5H4'); }),
      pot: thing('candy', 'gumdrop', 14, '#ff6fae90', ['#ff6fae', '#fff', '#ffd76a']), star: thing('candy', 'cookie', 25, '#ffd76a70', ['#d89848', '#8a5230', '#5a2f18']),
      hailstone: thing('candy', 'mint', 10, '#b0f4e0b0', ['#4fd0a8', '#fff', '#fff']), pollen: thing('candy', 'jellybean', 9, '#c8a0ffa0', ['#a86bf0', '#ffc2f0', '#fff']),
      puff: sprite(48, 38, g => { blob(g, 51, 13, 17, .3); outline(g, '#4a1636', 3); inside(g, '#c8702a'); blob(g, 52, 10, 11, .3); inside(g, '#f0a850'); dot(g, '#ffffffa0', -4, -6, 4, 2); bead(g, '#e08a3a', 18, -6, 4); bead(g, '#e08a3a', 19, 6, 3); }),
      drop: sprite(56, 60, g => { const w = 'M-8-26Q12-22 14-4Q16 14-8 27Q3 12 2 0Q1-13-8-26z'; line(g, '#4a1636', 4, w); fill(g, '#ff5a9a', w); for (const [x, y, r] of [[4, -23, 5], [12, -14, 5.5], [16, -3, 5.5], [14, 9, 5.5], [6, 19, 5]]) dot(g, '#ffffff', x, y, r); for (const [x, y] of [[4, -8], [7, 3], [4, 11]]) dot(g, '#ffd0e4', x, y, 1.6); }),
      flies: thing('candy', 'bear', 12, '#ff7a8a90', ['#ff5a6e', '#ffb0b8', '#fff']), shot: thing('candy', 'bear', 9, '#ff7a8a90', ['#ff5a6e', '#ffb0b8', '#fff'], TAU / 4), paper: thing('candy', 'macaron', 13, '#c8a0ff90', ['#c8a0ff', '#fff0fa', '#fff']),
      blast: burst('candy', 120, '#ff6fae', '#ffe0ee'), burst: burst('candy', 80, '#ffd76a', '#fff6d8'), frostBurst: burst('candy', 80, '#5fd8c0', '#f0fffa'), gasBurst: burst('candy', 80, '#a86bf0', '#f0d8ff'),
      rime: frostRing('#d8f4ff', (g, i) => { const c = ['#ffffff', '#ffc8e0', '#c0ecff'][i % 3]; dot(g, '#7a4a6a80', 0, 1, 9.5, 7.5); dot(g, c, 0, 2, 8.5, 5.5); dot(g, c, 0, -2, 6, 4.5); dot(g, '#ffffff', 0, -6, 3); }, 16),
      dust: sprite(80, 80, g => { blob(g, 61, 13, 38, .14); inside(g, '#ff9accc0'); g.lineCap = 'round'; around(g, 3, 0, i => spiral(g, ['#ffffff', '#ffd0e8', '#8fdcff'][i], 5, 1, 34)); }),
      pool: sprite(80, 80, g => { blob(g, 71, 15, 38, .2); inside(g, '#4a1a10'); blob(g, 71, 15, 35, .2); inside(g, '#a05a2c'); blob(g, 72, 12, 24, .2); inside(g, '#c8803e'); line(g, '#ffe0b0a0', 3, 'M-20-14Q-12-24 0-24'); dot(g, '#ffe0b0', 10, 6, 4, 2.4); dot(g, '#ffe0b0', -9, 11, 3, 2); }),
      sigil: sprite(200, 200, g => { hoop(g, '#4a1636c0', 30, 80); hoop(g, '#d89848', 26, 80); hoop(g, '#ff8ec0', 18, 80); g.lineCap = 'round'; const R = seeded(8); around(g, 40, 80, i => { g.translate(0, (R() - .5) * 11); g.rotate(R() * 3); line(g, SWEETS[i % 5], 2.8, 'M0-3V3'); }); }),
      streak: streaked(g => { const R = seeded(6); for (let i = 0; i < 9; i++) { g.save(); g.translate(-34 + i * 8.5, (R() - .5) * 9); g.rotate(R() * 3); line(g, '#ffffff' + (60 + i * 14).toString(16), 2.4, 'M-2 0H2'); g.restore(); } }),
      sickle: blade(g => { line(g, '#4a1636', 6, sickle); fill(g, '#e8a850', sickle); g.save(); g.clip(new Path2D(sickle)); line(g, '#a8642a', 2.6, 'M-20-40L36 16M-20-24L36 32M-20-8L36 48M-20 8L20 48M-20 40L36-16M-20 24L36-32M-20 8L36-48M-20-8L20-48'); g.restore(); line(g, '#ff8ec0', 5, 'M-8-40Q28-20 28 0Q28 20-8 40'); }),
    }),
  },
};
function hoop2(g, color, width, x, y, r) { g.strokeStyle = color; g.lineWidth = width; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); }

const SOLID = new Set(['spark', 'pot', 'star', 'hailstone', 'pollen', 'flies', 'shot', 'paper', 'sickle', 'drop']);
const INK_AIR = {};
function wearFlight(look) {
  const mine = AIR[look] && (AIR[look].art ??= AIR[look].make());
  for (const key of Object.keys(AIR.sea.art || (AIR.sea.art = AIR.sea.make()))) { INK_AIR[key] ??= ART[key]; ART[key] = mine ? mine[key] : INK_AIR[key]; }
}
function trimmed(img, tint) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = img.width; c.height = img.height; c.w = img.w; c.h = img.h;
  g.drawImage(img, 0, 0);
  g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .38; g.fillStyle = tint; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-over'; g.globalAlpha = 1; g.shadowColor = tint; g.shadowBlur = 9;
  for (let i = 0; i < 2; i++) g.drawImage(img, 0, 0);
  return c;
}
const recolour = (name, c) => AIR[LOOK] && SOLID.has(name) ? trimmed(ART[name], c) : dyed(ART[name], c);

/* ---------- lines drawn live: lightning, aura, shield ---------- */
const CORDS = {
  space: (go, c, w) => { go(c + '40', w * 4.6); go(c, w * 1.6); go('#ffffff', w * .5); go('#ffffff', w * 1.7, [w * 1.4, w * 8]); },
  sea: (go, c, w) => { go(c, w * 2.2); go('#ffffff', w * 1.2, [.1, w * 3.2]); },
  neon: (go, c, w) => { go(c + '48', w * 4); go(c, w * 1.9); go('#0a0718', w * .8); },
  paper: (go, c, w) => { go('#fff9ec', w * 3); go(c, w * 1.7); },
  library: (go, c, w) => { go(c + '48', w * 3.6); go(c, w * .8); go('#fff6d8', w * 1.8, [.1, w * 3.8]); },
  candy: (go, c, w) => { go('#4a1636', w * 3); go('#ffffff', w * 2.2); go(c, w * 2.2, [w * 2.4, w * 2.4], 'butt'); },
};
function cord(g, color, w) {
  g.lineJoin = LOOK === 'paper' || LOOK === 'neon' ? 'miter' : 'round';
  CORDS[LOOK]((c, width, dash = [], cap = 'round') => { g.lineCap = cap; g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = width; g.stroke(); }, color, w);
  g.setLineDash([]); g.lineCap = g.lineJoin = 'round';
}
/* ---------- beams: a shape filled in layers, then trimmed inside it ---------- */
const BEAMS = {
  space: { layers: c => [[c + '38', 3.2], ['#ff7a3a90', 2.1], [c, 1.4], ['#fffbe8', .7]], trim: (g, len, w, t) => { g.lineWidth = 2; g.lineCap = 'round'; for (const k of [-1, 1]) { g.strokeStyle = '#fff0b0'; g.beginPath(); for (let x = 0; x < len; x += 12) g.lineTo(x, k * w * (.55 + Math.sin(x * .05 - t * 14 + k) * .3)); g.stroke(); } } },
  sea: { layers: c => [[c + '40', 3], [c + '70', 1.9], ['#fffbe0c0', .9]], trim: (g, len, w, t) => { for (let x = 10; x < len; x += 26) { const p = (x + t * 160) % len; hoop2(g, '#ffffff', 1.6, p, Math.sin(x) * w * .5, 2.5 + x % 3 * 1.4); } } },
  neon: { layers: c => [[c + '40', 2.6], [c, 1.5], ['#0a0718', 1.1], [c, .5], ['#ffffff', .2]] },
  paper: { layers: c => [['#fff9ec', 1.9], [c, 1.4]], trim: (g, len, w) => { g.fillStyle = '#fff3c8'; for (let x = 8; x < len; x += 30) g.fillRect(x, -w * .22, 17, w * .44); } },
  library: { layers: c => [[c + '38', 3], [c + '80', 1.8], ['#fff8dc', .6]], trim: (g, len, w, t) => { for (let x = 8; x < len; x += 30) { g.save(); g.translate((x + t * 90) % len, Math.sin(x * 1.7) * w * .6); g.scale(.8, .8); fill(g, '#ffffff', twinkle); g.restore(); } } },
  candy: { layers: () => [['#4a1636', 1.9], ['#ffffff', 1.5]], trim: (g, len, w, t, c) => { g.strokeStyle = c; g.lineWidth = 11; g.lineCap = 'butt'; g.beginPath(); for (let x = -w * 2 + t * 90 % 26; x < len + w; x += 26) { g.moveTo(x, w); g.lineTo(x + w * 2, -w); } g.stroke(); } },
};
function paintBeam(g, color, w, len, t, lens) {
  const b = BEAMS[LOOK], layers = b.layers(color);
  for (const [c, k] of layers) { g.fillStyle = c; lens(w * k); }
  if (!b.trim) return;
  g.save(); g.clip(lens(w * (LOOK === 'candy' ? 1.5 : 1.9), 1)); b.trim(g, len, w, t, color); g.restore();
}
