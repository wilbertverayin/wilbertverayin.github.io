{
const $ = id => document.getElementById(id);
const cv = $('view'), cx = cv.getContext('2d');
const FUSIONS_A_NIGHT = 3, OLD_FUSE_LEVELS = [25, 50, 75];
const RUN = 720, DT = 1 / 60, MAX_FOES = 240, MAX_LEVEL = 150, FOREVER = 1e9;
const rand = (a, b) => a + Math.random() * (b - a);
const any = list => list[Math.floor(Math.random() * list.length)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const kept = {};
const store = {
  get(k) { try { return localStorage.getItem(k) ?? kept[k] ?? null; } catch { return kept[k] ?? null; } },
  set(k, v) { kept[k] = v; try { localStorage.setItem(k, v); } catch {} },
};
const PAD = 58, coarse = matchMedia('(pointer: coarse)');
const HARD = [
  { name: 'Easy', hp: .65, dmg: .6, many: .8, speed: .92 },
  { name: 'Medium', hp: 1, dmg: 1, many: 1, speed: 1 },
  { name: 'Hard', hp: 3, dmg: 2, many: 1.4, speed: 1.12 },
  { name: 'Nightmare', hp: 9, dmg: 3.5, many: 1.9, speed: 1.3 },
  { name: 'Doom', hp: 25, dmg: 6, many: 2.5, speed: 1.6 },
  { name: 'Abyss', hp: 70, dmg: 10, many: 3, speed: 1.7 },
  { name: 'Cataclysm', hp: 200, dmg: 16, many: 3.4, speed: 1.8 },
  { name: 'Oblivion', hp: 600, dmg: 25, many: 3.8, speed: 1.9 },
];
/* Past Oblivion every step up doubles enemy health and adds 30% damage, with crowd and speed capped so it stays playable. */
const TOP = HARD.length - 1, MAX_HARD = TOP + 99;
const grade = i => {
  if (HARD[i]) return HARD[i];
  const n = i - TOP, o = HARD[TOP];
  return { name: `${o.name} +${n}`, hp: o.hp * 2 ** n, dmg: o.dmg * 1.3 ** n, many: Math.min(5, o.many + .1 * n), speed: Math.min(2.2, o.speed + .02 * n) };
};
const opts = { look: 'ink', hard: 1, spells: 1, pad: .6 };
try { Object.assign(opts, JSON.parse(store.get('moth-settings')) || {}); } catch {}
if (!THEMES[opts.look]) opts.look = 'ink';
if (!(Number.isInteger(opts.hard) && opts.hard >= 0 && opts.hard <= MAX_HARD)) opts.hard = 1;
const bestKey = hard => hard === 1 ? 'moth-best' : `moth-best-${hard}`;
const BOOST = { prep: true, xp: 3, walk: 1.3 };
const meta = { cells: 0, cls: 'wizard', lv: {}, item: 'free', items: ['free'], res: {} };
try { Object.assign(meta, JSON.parse(store.get('moth-meta')) || {}); } catch {}
const saveMeta = () => store.set('moth-meta', JSON.stringify(meta));
const SAVE_EVERY = 30;
if (BOOST.prep) {
  if (!store.get('moth-meta-before')) store.set('moth-meta-before', JSON.stringify(meta));
  for (const id in CLASSES) meta.lv[id] = 5;
  for (const id in RESEARCH) meta.res[id] = RESEARCH[id][2];
  meta.items = Object.keys(STARTERS);
  saveMeta();
}
const canRename = typeof useNames === 'function';
let theirs = canRename && (store.get('moth-names') ?? document.body.dataset.names) === '1';
const classLevel = id => meta.lv[id] || 1;
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

const FOES = {
  moth:   { hp: 420,  speed: 46, r: 13, dmg: 7,  xp: 1, from: 0,   w: 10 },
  spider: { hp: 330,  speed: 66, r: 12, dmg: 6,  xp: 1, from: 60,  w: 6 },
  beetle: { hp: 2000, speed: 30, r: 19, dmg: 14, xp: 4, from: 45,  w: 2 },
  dragon: { hp: 900,  speed: 92, r: 13, dmg: 9,  xp: 2, from: 120, w: 3 },
  wasp:   { hp: 1300, speed: 70, r: 14, dmg: 12, xp: 3, from: 240, w: 3 },
};
const growth = t => (1 + t / 200) ** 1.6 * Math.exp((t / 255) ** 1.6);
const need = l => Math.max(2, Math.round((5 + l * 2.8 + l * l * .08) / BOOST.xp));

const CD_FLOOR = .25;
const SHOCK = 640, FLASH = 1500;
let G, ST, P, W, H, S, state = 'title', acc = 0, last = 0, stick = null, seen = [];
const keys = {};

const fresh = () => ({ v: 4, t: 0, x: 0, y: 0, dx: 0, dy: 0, ang: TAU / 4, face: 1, walk: 0, still: 0, hp: 100, hurt: 0, lvl: 1, xp: 0, kills: 0, spawn: 0, shake: 0, uid: 1,
  own: { bolt: 1 }, br: {}, fus: [], gone: [], pas: {}, knk: [], items: [], charges: FUSIONS_A_NIGHT, lives: 0, me: null, saves: 5, full: 5, peak: 1, easiest: opts.hard, round: null, rounds: 0, thorns: [], ench: {}, passed: [], ults: [], back: null, hour: 0, swaps: 0, spent: 0, purse: 0, orbs: 0, stack: 0, cells: 0, paid: 0, black: 0, extra: 0, list: 0, tally: 0, nexus: '', casts: {}, note: null, rec: {}, best: 0, took: 0,
  cd: {}, q: [], foes: [], shots: [], zones: [], booms: [], rays: [], drops: [], fx: [], pend: [], offer: null, won: false,
  sa: 0, sh: 0, cl: 0, ci: 0, ward: 0, frenzy: 0, greed: 0, sap: 0, cold: 0, white: 0, next: { orb: 0, chest: 25, rune: 40, elite: 60, boss: 180, shop: 150, relic: 270, holy: 45 } });

/* ---------- build: every owned thing adds its mods ---------- */
const ADD = { atk: 1, amp: 1, all: 1, size: 1, dur: 1, crit: .03, critM: 2, hp: 1, regen: .5, speed: 1, pick: 1, mana: 1, evade: 0, heal: 1, rune: 1, revive: 0, fus: 1, orbs: 1, four: 0,
  burst: 0, spare: .25, cap: 0, boxes: 1, killXp: 1, wild: 0, whirl: 1, foeUp: 1, wake: 0, grow: 0, help: 0, luck: 1 };
const MUL = ['atkX', 'ampX', 'allX', 'sizeX', 'critMX'];
const CUT = ['cd', 'taken', 'foeHp', 'eliteHp', 'slow', 'gear', 'body', 'bossHp', 'bigHp', 'off'];
function apply(mods, self, times = 1) {
  for (const [key, val] of Object.entries(mods || {})) {
    if (key === '_') { apply(val); continue; }
    if (key === 'rule') { ST.rules[val] = 1; continue; }
    const [k, to] = key.split('.');
    if (k in ADD) ST[k] += val * times;
    else if (CUT.includes(k)) ST[k] *= (1 - val) ** times;
    else if (MUL.includes(k)) ST[k] *= val;
    else for (const id of to ? to.split('+') : [self]) {
      const p = P[id];
      if (!p || k.length > 1) continue;
      if ('dnapk'.includes(k)) p[k] += val * times; else if ('mNC'.includes(k)) p[k] *= val; else if (k === 'c') p.c *= (1 - val) ** times; else p[k] *= 1 + val * times;
    }
  }
}
const scaled = (mods, n) => Object.fromEntries(Object.entries(mods).map(([k, v]) => [k, k[0] === 'm' && k[1] === '.' ? 1 + v * n : v * n]));
const lacking = k => SETS[k][1].filter(i => !G.items.includes(i));
const goal = (k, extra) => SETS[k][1].length - (k !== 'opus' && !lacking('opus').length && !SET_KEYS[k]?.some(i => i !== extra && !G.items.includes(i)) ? 1 : 0);
const owned = k => SETS[k][1].length - lacking(k).length;
const made = k => owned(k) >= goal(k);
const suits = f => (!ULTS[f][1] || G.me?.cls === ULTS[f][1]) && G.me?.item === ULTS[f][2];
const up = f => ST.ults.includes(f);
const ultNeeds = f => [ULTS[f][1] && CLASSES[ULTS[f][1]][0], ITEMS[ULTS[f][2]][1]].filter(Boolean).join(' and ');
const hasSet = k => ST.sets.includes(k);
const rule = k => ST.rules[k];
const used = id => G.fus.some(f => FUSIONS[f][1] === id);
const spellLevels = () => Object.values(G.own).reduce((a, b) => a + b, G.spent);
function applyMe(me) {
  CLASSES[me.cls][2].slice(0, me.lvl).forEach((m, i) => { if (i < 4) apply(m); if (m.each) apply(scaled(m.each[1], Math.floor(G.lvl / m.each[0]))); });
  for (const c of me.full) apply(CLASSES[c][2][4]);
  for (const i of me.items) apply(STARTERS[i]);
  for (const [k, l] of Object.entries(me.res)) for (const [stat, v] of Object.entries(RESEARCH[k][3])) apply({ [stat]: Array.isArray(v) ? v[l - 1] : v * l });
}
function recalc() {
  ST = { ...ADD, rules: {}, sets: Object.keys(SETS).filter(made), ults: G.fus.filter(f => ULTS[f] && G.lvl >= ULT_AT && suits(f)) };
  for (const k of [...CUT, ...MUL]) ST[k] = 1;
  P = {};
  for (const id in SPELLS) P[id] = { d: 1, m: 1, n: 0, N: 1, z: 1, t: 1, c: 1, C: 1, a: 0, p: 0, k: 0 };
  if (G.me) applyMe(G.me);
  for (const id in G.own) {
    SPELLS[id].lv.slice(0, G.own[id] - 1).forEach(m => apply(m, id));
    for (const b of G.br[id] || []) apply(forkOf(id, b)[2], id);
  }
  for (const f of G.fus) { const id = FUSIONS[f][1]; apply(FUSIONS[f][6], id); if (P[id]) P[id].fused = 1; }
  for (const f of ST.ults) P[FUSIONS[f][1]].m *= ULTS[f][3];
  for (const id in P) P[id].hue = ST.ults.some(f => FUSIONS[f][1] === id) ? ULTRA : P[id].fused ? FUSED : G.br[id]?.length ? hueOf(id, G.br[id].at(-1)) : '';
  const deep = hasSet('oracle') ? 1.25 : 1;
  for (const k in G.pas) { const [, max, a, b] = PASSIVES[k]; apply(a, null, Math.min(max, G.pas[k]) * deep); if (b && G.pas[k] > max) apply(b, null, G.pas[k] - max); }
  for (const k of G.knk) apply(KNACKS[k][1]);
  for (const k of G.items) apply(ITEMS[k][2]);
  for (const k of ST.sets) apply(SETS[k][2]);
  for (const id in G.ench) apply(BONUS[id], id, G.ench[id] * (rule('fairy') ? 2 : 1));
  if (G.nexus) P[G.nexus].d += hasSet('conflux') ? 3.6 : 2.4;
  derive();
}
function derive() {
  const tier = t => G.items.filter(i => ITEMS[i][0] === t).length, levels = spellLevels();
  const age = ST.grow * Math.floor(G.lvl / 20), line = rule('dna') ? .08 * (1 - .85 ** G.black) / .15 : 0;
  ST.atk += age; ST.hp += age + line; ST.amp += line;
  if (hasSet('android')) { ST.size += .2; ST.heal += 9; }
  if (hasSet('dominus')) ST.fus += .25 * G.fus.length;
  if (fused('overmind')) { ST.amp += .015 * levels; ST.size += .005 * levels; ST.cd *= 1 - Math.min(.5, .003 * levels); }
  if (fused('deus')) { ST.allX *= 1 + .01 * levels; ST.cd *= 1 - Math.min(.3, .001 * levels); }
  if (fused('gateC')) ST.amp += .2 * G.fus.length;
  ST.size *= ST.sizeX;
  if (rule('accel')) ST.cd *= 1 - Math.min(.4, Math.max(0, ST.speed - 1) / 3);
  ST.cd = Math.max(CD_FLOOR, ST.cd);
  if (rule('abyss')) { const half = Math.max(0, ST.mana - 1) / 2; ST.atk += half; if (!hasSet('cosmic')) ST.mana -= half; }
  if (rule('matrix')) { const m = .2 * Math.max(0, ST.size - 1 + ST.dur - 1 + 1 - ST.cd); ST.all += m; if (hasSet('agi')) { ST.atk += m; ST.amp += m; } }
  if (rule('hat')) ST.atk += (1 - ST.cd) / 2;
  if (hasSet('chronos')) ST.amp += (1 - ST.cd) / 3;
  if (hasSet('nuclear')) ST.atk += Math.max(0, ST.size - 1) / 3;
  if (hasSet('monarch')) ST.atk += tier(1) * .01 + tier(2) * .03;
  if (rule('crownL')) ST.amp += tier(3) * .01 + tier(4) * .05;
  if (rule('pyramid')) ST.amp += .03 * ST.sets.length;
  if (rule('aegis')) ST.amp += .3 * Math.max(0, 1 - ST.taken);
  if (rule('akashic')) ST.amp += .005 * G.lvl;
  if (rule('overM')) ST.all += .15 * Object.keys(G.own).filter(id => G.own[id] === SPELLS[id].max).length;
  if (rule('oculus')) ST.crit += Math.max(0, ST.pick - 1) / 30;
  if (rule('carnival')) ST.crit += ST.evade / 3;
  if (rule('widow')) ST.critM += Math.min(1, ST.crit);
  if (hasSet('venom')) ST.foeHp = Math.max(.1, 1 - (1 - ST.foeHp) * 1.15);
  if (rule('occult')) ST.hp += 1 - ST.foeHp;
  if (rule('robot')) P.zone.d += .005 * G.lvl;
  ST.max = Math.max(20, 100 * ST.hp);
  if (rule('gaia')) ST.atk += .03 * ST.max / 10;
  ST.atk *= ST.atkX; ST.all *= ST.allX; ST.critM *= ST.critMX;
  for (const [k, id, v] of [['tentacle', 'ray', .08], ['wand', 'spirit', .1], ['crown', 'hail', .01]]) if (rule(k)) P[id].d += v * stats(id).n;
  ST.heal = Math.max(0, ST.heal);
  ST.pick = Math.max(1, ST.pick);
}
const top = () => ST.max * (rule('necro') && !hasSet('cosmic') ? .5 : 1);
function refresh() {
  const before = ST.max;
  recalc();
  if (ST.max > before) G.hp += ST.max - before;
  G.hp = Math.min(G.hp, top());
  const grown = ST.ults.filter(f => !G.ults.includes(f));
  if (grown.length) { G.ults.push(...grown); G.note = { text: `Ultimate: ${grown.map(f => ULTS[f][0]).join(', ')}`, t: G.t + 6 }; G.white = .5; }
}
const on = id => G.own[id] && (!fused('overmind') || P[id].fused);
const ringOn = () => G.ci > 0 || fused('perpetual');
const forkOf = (id, b) => FORKS[id].map(g => g[b]).find(Boolean);
const br = (id, b) => G.br[id]?.includes(b);
const fused = f => G.fus.includes(f);
const fullWait = id => SPELLS[id].cd * P[id].C + P[id].a;
const stats = id => {
  const s = SPELLS[id], p = P[id];
  return { dmg: s.dmg * p.d * p.m * (p.fused ? ST.fus : 1), cd: Math.max(CD_FLOOR * fullWait(id), (s.cd * p.C * p.c + p.a) * ST.cd * (ringOn() && br('circle', 'calm') ? fused('perpetual') ? .925 : .85 : 1)),
    n: Math.max(1, Math.floor((s.num + p.n) * p.N + .001)), z: p.z * ST.size, dur: (s.dur || 0) * p.t * ST.dur, tick: (s.tick || 0) * (id === 'zone' ? Math.max(CD_FLOOR, p.c) : 1), p: p.p };
};
const ringBoost = () => .25 * P.circle.d * P.circle.m * (fused('perpetual') ? 1 + .1 * Math.max(0, P.circle.t * ST.dur - 1 + 1 - P.circle.c * ST.cd) : 1);
const manaBar = () => Math.min(1, G.xp / need(G.lvl));
const boost = () => ST.ampX * (ST.amp + (ringOn() ? ringBoost() : 0) + (G.frenzy > 0 || hasSet('blood') ? .5 : 0) + (rule('flag') ? hasSet('machine') ? .2 : Math.min(.2, G.still * .02) : 0)
  + (rule('hunter') ? Math.min(.25, G.kills / 10000) : 0) + (rule('jet') && (G.dx || G.dy) ? hasSet('zero') ? .6 : .2 : 0) + (rule('sacro') && G.hp > ST.max * .75 ? .75 : 0)
  + (rule('circuit') ? G.stack * .01 : 0) + (rule('fountain') ? Math.min(.2, G.purse / 20000) : 0) + (rule('merlin') ? .25 * manaBar() : 0) + (rule('bishop') ? .1 * G.sh : 0)
  + (hasSet('paladin') && (G.ward > 0 || G.cl > 0) ? 1 : 0));
const resting = () => fused('destroyer') && G.t % (3 + 5 * ST.cd) > 3;
const auraSize = () => hasSet('avalon') ? 170 : 115;
let power = 1;

/* ---------- finding pests ---------- */
const CELL = 64;
let grid = new Map();
function buildGrid() {
  grid = new Map();
  for (const e of G.foes) {
    const k = Math.floor(e.x / CELL) * 73856093 + Math.floor(e.y / CELL);
    const c = grid.get(k); c ? c.push(e) : grid.set(k, [e]);
  }
}
function near(x, y, r) {
  const out = [], R = r + 48;
  for (let i = Math.floor((x - R) / CELL); i <= Math.floor((x + R) / CELL); i++) for (let j = Math.floor((y - R) / CELL); j <= Math.floor((y + R) / CELL); j++) {
    const c = grid.get(i * 73856093 + j);
    if (c) for (const e of c) { const dx = e.x - x, dy = e.y - y, q = r + e.r; if (e.hp > 0 && dx * dx + dy * dy < q * q) out.push(e); }
  }
  return out;
}
const inView = e => Math.abs(e.x - G.x) < W / 2 + 10 && Math.abs(e.y - G.y) < H / 2 + 10;
const target = i => seen.length ? seen[i % seen.length] : null;
const spot = () => ({ x: G.x + rand(-.46, .46) * W, y: G.y + rand(-.44, .44) * H });
const aimAt = e => e ? Math.atan2(e.y - G.y, e.x - G.x) : rand(0, TAU);

/* ---------- making things ---------- */
const shot = (id, x, y, a, sp, o) => { if (G.shots.length < 520) G.shots.push({ id, x, y, a, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 8, t: 1.4, p: 0, hit: {}, ...o }); };
const zone = (id, x, y, r, o) => { if (G.zones.length < 110) G.zones.push({ id, x, y, r, t: 2, tick: .3, w: 0, vx: 0, vy: 0, ...o }); };
const boom = (id, x, y, r, dmg, o = {}) => { if (G.booms.length < 260) G.booms.push({ id, x, y, r, dmg, wait: 0, ...o }); };
const ray = (id, a, w, dmg, o) => G.rays.push({ id, x: G.x, y: G.y, a, w, dmg, len: Math.hypot(W, H) / 2 + 40, t: .3, life: o.t || .3, every: FOREVER, w8: 0, hit: {}, ...o });
const drop = (k, x, y, v = 0) => { if (G.drops.length < 150 || !k.startsWith('mana')) G.drops.push({ k, x, y, v, pull: 0 }); };
const strew = (k, d1, d2, v) => { const a = rand(0, TAU), d = rand(d1, d2); drop(k, G.x + Math.cos(a) * d, G.y + Math.sin(a) * d, v); };

/* ---------- spells: go(i, n, v, q) runs for each piece of a cast ---------- */
const GO = {
  bolt(i, n, v) {
    const arrow = br('bolt', 'arrow'), rocket = br('bolt', 'rocket'), wild = br('bolt', 'wild'), o = { img: 'spark', r: 7 * v.z, z: .8 * v.z, dmg: v.dmg };
    if (fused('avatar')) o.dmg *= 1 + .33 * v.n;
    if (arrow) Object.assign(o, { p: FOREVER, img: 'shot', z: 1.1 * v.z / 1.6 });
    if (fused('blaster') && (G.count6 = (G.count6 || 0) + 1) % 6 === 0) { o.dmg *= 7; o.z *= 1.5; o.r *= 1.5; }
    if (fused('pyro')) { for (let k = 0; k < (br('bolt', 'twins') ? copies() : 1); k++) { const s = spot(); boom('bolt', s.x, s.y, 44 * v.z, v.dmg * rand(1, 9), { look: 'fire' }); } return; }
    if (rocket) o.boom = 34 * v.z;
    const from = br('bolt', 'twins') ? twins() : [[G.x, G.y]];
    for (const [x, y] of from) for (let k = 0; k < (br('bolt', 'trio') ? 3 : 1); k++) {
      const e = target(i % 2 + k), a = wild || !e ? rand(0, TAU) : Math.atan2(e.y - y, e.x - x);
      for (let j = 0; j < (rocket ? 3 : 1); j++) shot('bolt', x, y, a + (rocket ? (j - 1) * .3 : 0), arrow ? 600 : 340, { ...o, hit: {} });
    }
  },
  fire(i, n, v) {
    const gas = br('fire', 'gas'), first = !i && br('fire', 'big') && !fused('demon') ? 1.5 : 1, r = 40 * v.z * first, dmg = v.dmg * first, again = gas ? 2 : 0;
    if (fused('ghastly')) { shot('fire', G.x, G.y, rand(0, TAU), 120, { img: 'pot', dmg: v.dmg * ST.dur * (1 + 3 * v.p), t: 3.5 * ST.dur, p: FOREVER, every: .5, wander: 1, r: 12, end: r, endM: 3 }); return; }
    if (fused('plague')) { const e = any(seen) || spot(); boom('fire', e.x, e.y, r, dmg * ST.size, { again: 3, swell: 1.12, look: 'gas' }); return; }
    if (br('fire', 'drift')) { shot('fire', G.x, G.y, rand(0, TAU), 70, { img: 'pot', dmg, boom: r, t: 3.5 * ST.dur, p: 1 + v.p, fol: 1, r: 12 }); return; }
    shot('fire', G.x, G.y, fused('demon') ? i / n * TAU : aimAt(target(i)), 290, { img: 'pot', dmg: up('demon') ? dmg * 2 * (i + 1) / (n + 1) : dmg, boom: r, again, p: v.p, r: 10, spin: 6 });
  },
  thunder(i, n, v, q) {
    let r = 34 * v.z, x = {};
    if (br('thunder', 'judge')) { r *= 1 + .2 * n; x.halo = 2.2; x.stun = fused('pillar') ? .8 : 0; }
    if (fused('orbital')) { if (!i || !G.aim) G.aim = any(seen) || spot(); boom('thunder', G.aim.x + rand(-80, 80), G.aim.y + rand(-80, 80), r * 1.35, v.dmg, { look: 'bolt', wait: .05 }); return; }
    const wide = br('thunder', 'wide'), e = !wide && !fused('tempest') && any(seen) || spot();
    boom('thunder', e.x, e.y, r * (wide ? 1.35 : 1), v.dmg, { ...x, look: 'bolt', wait: .05 });
    if (br('thunder', 'clap') && !q.echo) for (let k = 1, m = up('tempest') ? 8 : fused('tempest') ? 4 : Math.floor(rand(0, 3)); k <= m; k++) G.q.push({ id: 'thunder', d: k * (up('tempest') ? .07 : .16), i, n, echo: 1, k: q.k, z: q.z });
  },
  meteor(i, n, v, q) {
    if (fused('flameStorm')) {
      const stage = Math.min(3, i + 1 >> 1), lines = 5 + stage;
      for (let k = 0; k < lines; k++) { const a = k / lines * TAU, d = 55 + i * 190 / (n - 1); boom('meteor', G.x + Math.cos(a) * d, G.y + Math.sin(a) * d, 30 * v.z * (1 + stage * .25), v.dmg * (1 + 5 * stage), { wait: .5, look: 'star' }); }
      return;
    }
    const s = spot(), giant = br('meteor', 'giant'), r = 58 * v.z * (giant ? 1 + .5 * (n - 1) : 1) * (up('climate') ? 2.2 : up('impact') ? 1.8 : 1);
    boom('meteor', s.x, s.y, r, v.dmg * (fused('impact') && !q.echo ? 1.5 : 1), { wait: .7, look: 'star', crater: br('meteor', 'crater'), stun: up('impact') ? 1.5 : 0 });
    if (fused('impact') && !up('impact') && !q.echo) for (const k of [1, 2]) G.q.push({ id: 'meteor', d: k * .45, i, n, echo: 1, k: q.k, z: q.z });
  },
  cyclone(i, n, v) {
    const hollow = br('cyclone', 'hollow'), coil = br('cyclone', 'coil'), o = { dmg: v.dmg, t: v.dur, tick: .3, look: 'dust', grow: .45 };
    let a = aimAt(target(i)), p = { x: G.x, y: G.y }, sp = 85;
    if (hollow) { p = spot(); sp = 0; o.grow = 1.6; }
    if (coil) { o.grow = -.25; o.spit = .22; }
    if (fused('superC')) { zone('cyclone', G.x, G.y, 55 * v.z * (1 + .2 * (n - 1)), { ...o, dmg: v.dmg * n, grow: .05, fol: 1, ramp: 1.5 }); return; }
    if (fused('neutron')) { zone('cyclone', G.x, G.y, 30 * v.z * (1 + .25 * (n - 1)), { ...o, spit: 0, grow: .9, drag: 1, last: up('neutron') ? v.dmg * 4 * v.dur / o.tick : 0, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150 }); return; }
    if (fused('blackhole')) { p = any(seen) || p; zone('cyclone', p.x, p.y, 46 * v.z, { ...o, dmg: v.dmg * (1 + 3 * (n - 1)) * (1 + 3 * Math.max(0, ST.dur - 1)), grow: .5, stag: 1 }); return; }
    if (fused('ruler')) { for (let k = 0; k < 3; k++) zone('cyclone', G.x, G.y, 28 * v.z, { ...o, vx: Math.cos(i / n * TAU + k * .5) * (90 + k * 70), vy: Math.sin(i / n * TAU + k * .5) * (90 + k * 70) }); return; }
    if (up('vortex') && G.casts.cyclone % 2 === 0) { if (!i) zone('cyclone', G.x, G.y, 75 * v.z, { ...o, dmg: v.dmg * n, grow: .05, orb: 0, dist: 90 }); return; }
    if (fused('vortex')) { zone('cyclone', G.x, G.y, 40 * v.z, { ...o, grow: -.06, orb: i / n * TAU, dist: rand(70, 150) }); return; }
    zone('cyclone', p.x, p.y, 28 * v.z, { ...o, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp });
  },
  shock(i, n, v) {
    const seek = br('shock', 'seek'), again = fused('overload') ? Math.floor(rand(2, 7)) : 0;
    const loose = fused('discharge'), surge = br('shock', 'surge');
    let a = seek ? aimAt(target(i)) : rand(0, TAU);
    if (fused('breath')) a = G.ang + rand(-.45, .45);
    for (let k = 0; k <= again; k++) shot('shock', G.x, G.y, k ? rand(0, TAU) : a, SHOCK, { jag: [], r: 11 * v.z, dmg: v.dmg * (surge ? ST.size : 1), t: again ? .8 : loose || surge ? .3 : .6, p: FOREVER, end: loose ? 85 * v.z : surge ? 62 * v.z : 0, scatter: loose ? 4 : 0, line: up('heart') ? 1 : 0, chain: br('shock', 'chain') && !again ? fused('heart') ? 3 : Math.ceil(rand(0, 3)) : 0 });
  },
  energy(i, n, v) {
    const burst = br('energy', 'burst'), react = fused('reaction'), wide = burst || react || fused('spray');
    for (let k = 0; k < (rule('module') && Math.random() < .22 ? 2 : 1); k++) shot('energy', G.x, G.y, wide ? i / n * TAU + G.t + k * .2 : aimAt(target(i % 3)) + rand(-.16, .16), 240 * (br('energy', 'back') ? 1.35 : 1), { img: 'pollen', r: 9 * v.z, z: v.z, dmg: v.dmg, t: fused('origin') ? .35 : v.dur * (burst ? .7 : 1),
      p: FOREVER, every: br('energy', 'buzz') ? .3 : 0, back: br('energy', 'back') && !fused('spray') ? 1 : 0, end: burst ? 34 * v.z : 0, split: up('origin') ? 2 : 0, pop: react ? .5 : 0, pw: .5 });
  },
  flame(i, n, v) {
    const f = br('flame', 'ramp') ? i / n : 0, hot = fused('inferno') ? [30, 2] : [4, 1.5], k = 1 + f * (hot[0] - 1), z = v.z * (1 + f * (hot[1] - 1)), five = fused('dragon');
    const dirs = five ? [0, 1, 2, 3, 4].map(j => j * TAU / 5) : br('flame', 'three') ? [0, 1.57, -1.57] : br('flame', 'pair') ? [-.12, .12] : [0];
    for (const d of dirs) shot('flame', G.x, G.y, G.ang + d + rand(-.2, .2), five ? 330 : 230, { img: 'puff', r: 13 * z, z: .8 * z, grow: 1.2, dmg: v.dmg * k, t: .55, p: FOREVER, end: fused('hellfire') ? 26 * z : 0 });
  },
  hail(i, n, v) {
    const a = rand(0, TAU), d = Math.sqrt(Math.random()) * 185 * (up('genesis') ? 1.4 : 1) * (br('hail', 'fire') ? .7 : 1), fire = br('hail', 'fire');
    for (let k = 0; k < (fused('ether') ? 2 : 1); k++) boom('hail', G.x + Math.cos(a + k) * d, G.y + Math.sin(a + k) * d, 24 * v.z * (fused('winter') ? 1.5 : 1), v.dmg * (fire ? .9 : 1), { wait: br('hail', 'heavy') ? .55 : .3, look: 'hail', again: fire ? 1 : 0, freeze: fire ? 0 : .8 });
    G.cold = .5;
  },
  wave(i, n, v) {
    if (fused('glacium')) { shot('wave', G.x, G.y, i / n * TAU, 250, { img: 'drop', z: v.z, r: 22 * v.z, dmg: v.dmg, t: Math.hypot(W, H) / 500, p: FOREVER, freeze: .9 }); return; }
    const R = Math.hypot(W, H) / 2 + 30, gap = 34 * v.z * (br('wave', 'flood') ? 1.5 : 1), side2 = up('deluge') ? 6 : fused('deluge') ? 2 : 0, side = (i - (n - 1) / 2) * gap, clump = side2 ? 2 : 4;
    const dirs = br('wave', 'cross') ? [0, 1, 2, 3].map(k => TAU / 8 + k * TAU / 4) : br('wave', 'tide') ? [G.ang] : [TAU / 8];
    for (const a of dirs) for (let k = -side2; k <= side2; k++) {
      const b = br('wave', 'tide') || fused('phoenix') ? 90 + Math.abs(k) * 45 : R;
      for (let j = 0; j < clump; j++) {
        const off = side * 1.7 + rand(-.9, .9) * gap * 1.7, d = b + rand(0, 230);
        shot('wave', G.x - Math.cos(a) * d - Math.sin(a) * off, G.y - Math.sin(a) * d + Math.cos(a) * off, a, 250 * rand(.9, 1.12), { img: 'drop', z: .62 * v.z, thin: .55, r: 14 * v.z, dmg: v.dmg / clump * 2.1, t: (d + R) / 250, p: FOREVER, freeze: br('wave', 'cross') ? .9 : 0, trail: fused('phoenix') ? .5 : 0 });
      }
    }
  },
  spirit(i, n, v) {
    const total = P.spirit.n + 1, [x, y] = flies()[i % Math.max(1, Math.min(total, 9))] || [G.x, G.y], e = target(i % 3), queen = br('spirit', 'queen');
    if (!e && !queen) return;
    const a = queen ? i * 2.4 : Math.atan2(e.y - y, e.x - x);
    if (e && br('spirit', 'blade')) {
      const sword = fused('sword'), haste = sword ? Math.max(0, Math.floor((SPELLS.spirit.cd - v.cd) / .15)) : 0, to = sword ? any(seen) : e, dir = Math.atan2(to.y - y, to.x - x), dmg = v.dmg * (1 + haste) * (up('sword') && Math.random() < .125 * (1 + Math.min(1, ST.crit)) ? 5 : 1);
      ray('spirit', dir, 13 * v.z, dmg, { x, y, t: .2, len: sword ? Math.hypot(to.x - x, to.y - y) + 14 : Math.hypot(W, H), look: 'blade' });
      if (sword) for (let k = 0; k < 5 + haste; k++) { const b = dir + k * TAU * .4, d = 26 * v.z; boom('spirit', to.x + Math.cos(b) * d, to.y + Math.sin(b) * d, 34 * v.z, dmg * .15, { wait: .08 + k * .05, look: 'slash', a: b + 1.2 }); }
      return;
    }
    const fast = fused('spear');
    shot('spirit', x, y, a, fast ? 620 : 380, { img: 'shot', z: v.z, r: 7 * v.z, dmg: v.dmg, t: Math.hypot(W, H) / (fast ? 620 : 380), p: FOREVER });
  },
  ray(i, n, v) {
    if (fused('genocide')) { ray('ray', aimAt(target(0)), 12, v.dmg * 4 * n * v.z, { t: v.dur, fol: 1, spin: 8, every: .3 }); return; }
    if (fused('plasmaRay')) { ray('ray', G.t * 1.6 + i / n * TAU, 9, v.dmg * v.z * v.dur * v.n * (up('plasmaRay') ? n : 1), { t: .52, life: .2, fol: 1, spin: up('plasmaRay') ? 1.6 + n * .3 : 1.6, every: .25 }); return; }
    const prism = br('ray', 'prism'), spin = br('ray', 'spin') && !fused('bombard'), o = { t: v.dur, fol: 1, spin: spin ? 5 : 0, every: spin ? .3 : prism ? .5 : FOREVER, turn: fused('terra') ? .5 : 0 };
    const rays = fused('rainbow') ? 3 : 1;
    for (let k = 0; k < rays; k++) {
      const a = prism || fused('bombard') || fused('rainbow') ? rand(0, TAU) : spin ? i / n * TAU : aimAt(target(i));
      ray('ray', a, 9 * v.z, v.dmg, { ...o, hit: {} });
      if (br('ray', 'mirror') && !fused('rainbow')) ray('ray', a + Math.PI, 9 * v.z, v.dmg, { ...o, hit: {} });
    }
  },
  nova(i, n, v) {
    const quake = br('nova', 'quake'), k = br('nova', 'three') && !fused('blossom') ? 1.5 ** i : fused('blossom') ? .98 ** i : 1, p = fused('blossom') && any(seen) || G;
    boom('nova', p.x, p.y, 85 * v.z * k, v.dmg * k * (fused('rift') ? v.z : 1), { look: 'frost', freeze: quake ? 0 : br('nova', 'deep') ? 1.9 : 1.5, stun: quake ? 1.2 : 0, reach: br('nova', 'deep') ? 1.45 : 1, push: fused('rift') ? 320 : 0 });
  },
  lava(i, n, v) {
    const vat = br('lava', 'vat'), sun = fused('sun'), e = any(seen) || spot(), a = i / n * TAU;
    zone('lava', sun ? G.x : e.x, sun ? G.y : e.y, 34 * v.z * (vat ? 1 + .3 * n : 1), { dmg: v.dmg * (sun ? 1 + v.dur : 1), t: v.dur, tick: .5, look: 'wax', grow: fused('furnace') ? .15 : 0, vx: sun ? Math.cos(a) * 45 : 0, vy: sun ? Math.sin(a) * 45 : 0 });
  },
  flash(i, n, v) {
    const many = br('flash', 'many'), rake = br('flash', 'rake'), mid = i - (n - 1) / 2, w = 80 * v.z;
    const send = (x, y, a) => shot('flash', x, y, a, FLASH, { wide: w, r: 24, dmg: v.dmg, t: 874 / FLASH, p: FOREVER, core: br('flash', 'core') ? (fused('exidium') ? .4 : .2) : 0 });
    if (fused('brandish')) { const a = i / n * TAU; shot('flash', G.x, G.y, a, FLASH, { wide: w, r: 24, dmg: v.dmg, t: 506 / FLASH, p: FOREVER, core: .2, only: 1 }); return; }
    if (rake) { const s = spot(), a = rand(0, TAU); for (const k of [-1, 0, 1]) send(s.x - Math.sin(a) * k * w * 1.6 - Math.cos(a) * 200, s.y + Math.cos(a) * k * w * 1.6 - Math.sin(a) * 200, a); return; }
    const a = G.ang + (many ? mid * .22 : 0);
    send(G.x - Math.cos(a) * 60, G.y - Math.sin(a) * 60, a);
  },
};
const UNITE = { genocide: 'ray', superC: 'cyclone', neutron: 'cyclone', blackhole: 'cyclone' };
const MERGE = { thunder: ['judge'], meteor: ['giant'], lava: ['vat'] };
const copies = () => up('avatar') ? 9 : fused('avatar') ? 6 : 3;
const twins = () => Array.from({ length: copies() }, (_, k, m = copies()) => [G.x + Math.cos(G.t * .9 + k * TAU / m) * 46, G.y + Math.sin(G.t * .9 + k * TAU / m) * 46]);
const flies = () => { const m = Math.min(9, P.spirit.n + 1); return Array.from({ length: m }, (_, k) => [G.x + Math.cos(G.t * 1.4 + k * TAU / m) * 34, G.y - 6 + Math.sin(G.t * 1.4 + k * TAU / m) * 26]); };
const hums = () => { const r = 34 * stats('zone').z; return Array.from({ length: 4 }, (_, k) => [G.x + Math.cos(G.t * 3.4 + k * TAU / 4) * r * 2, G.y + Math.sin(G.t * 3.4 + k * TAU / 4) * r * 2, r]); };
const shieldMax = () => 2 + P.shield.n + (br('shield', 'thick') ? 2 : 0) + (br('shield', 'recast') ? 1 : 0);
function moons() {
  const v = stats('sat'), out = [];
  if (up('hyperion')) return [[G.x + Math.cos(G.sa) * 95, G.y + Math.sin(G.sa) * 95, 14 * 1.5 * Math.min(4.2, 1 + (v.n - 1) * .45) * v.z, v.dmg * v.n, 1]];
  if (br('sat', 'moon')) {
    const z = Math.min(4.2, 1 + (v.n - 1) * .45) * v.z;
    for (let k = 0; k < (fused('hyperion') ? 2 : 1); k++) out.push([G.x + Math.cos(G.sa + k * Math.PI) * 95, G.y + Math.sin(G.sa + k * Math.PI) * 95, 14 * z, v.dmg * v.n * (k ? .8 : 1), k]);
    return out;
  }
  const rings = br('sat', 'rings') ? 2 : 1, per = Math.ceil(v.n / rings);
  for (let r = 0; r < rings; r++) for (let k = 0; k < per; k++) { const a = G.sa * (r ? -1 : 1) + k * TAU / per, d = (r ? 118 : 80) * (up('field') ? 1.6 : 1); out.push([G.x + Math.cos(a) * d, G.y + Math.sin(a) * d, (fused('soul') ? 21 : 14) * v.z, v.dmg * (fused('soul') ? 1 + ST.crit + P.sat.k : 1), 0]); }
  return out;
}

function cast(id) {
  const v = stats(id), s = SPELLS[id];
  let n = v.n, gap = s.gap;
  if (MERGE[id]?.some(b => br(id, b))) { G.q.push({ id, d: 0, i: 0, n }); return v.cd + (id === 'lava' ? v.dur : 0); }
  if (G.fus.some(f => UNITE[f] === id)) { G.q.push({ id, d: 0, i: 0, n }); return v.cd + (fused('superC') || fused('blackhole') ? v.dur : 0); }
  const quick = Math.max(0, Math.min(9, Math.floor((5 - v.cd) / .5)));
  if (fused('plasmaRay') && id === 'ray') { n = 4 + Math.max(0, Math.min(3, Math.floor(4 - v.cd))); gap = 0; v.cd = .5; }
  if (fused('brandish') && id === 'flash') n = 7 + quick;
  if (fused('flameStorm') && id === 'meteor') { n += 3; gap = .1; }
  if (fused('avatar') && id === 'bolt') n = 1;
  if (fused('plague') && id === 'fire') n = Math.floor(n * (1 + .5 * v.p));
  if (fused('reaction') && id === 'energy') gap = 0;
  if (id === 'nova') n = up('blossom') ? 36 : fused('blossom') ? 24 : br('nova', 'three') ? 3 : 1, gap = up('blossom') ? .04 : fused('blossom') ? .08 : .28;
  if (id === 'flash' && br('flash', 'rake')) { const [lo, hi] = fused('frenzy') ? [3, 7] : [1, 4]; G.rake = up('frenzy') ? hi + Math.floor(Math.min(1, ST.crit) * 5) : (G.rake || lo) >= hi ? lo : (G.rake || lo - 1) + 1; n = G.rake; }
  if (id === 'spirit') {
    if (br('spirit', 'rush') && !fused('spear')) { v.cd /= 1 + n * .14; gap = v.cd / n; }
    if (br('spirit', 'queen')) { n = Math.min(110, 15 * n); gap = fused('nova9') ? 0 : .025; }
  }
  if (id === 'hail') { gap *= br(id, 'heavy') ? 2 : br(id, 'fire') ? .7 : 1; if (fused('genesis')) { v.cd /= 1 + n * .05; gap = v.cd / n; } else gap = Math.min(gap, v.cd / n); }
  if (id === 'flash' && up('gate')) { v.cd /= 1 + n * .04; gap = v.cd / n; }
  if (id === 'lava' && up('sun')) v.cd *= .6;
  if (id === 'meteor' && fused('climate')) { v.cd /= 1 + n * .12; gap = v.cd / n; }
  if (id === 'ray') { if (br(id, 'spin') || fused('bombard')) gap = 0; if (fused('rainbow')) n = Math.max(5, n); }
  if (id === 'energy' && (br(id, 'burst') || fused('spray'))) gap = 0;
  if (id === 'flame') gap = Math.min(gap, v.cd * .8 / n);
  if (id === 'thunder' && up('wrath') || id === 'hail' && up('genesis')) gap = 0;
  if (id === 'flame' && up('inferno')) gap = .01;
  for (let i = 0; i < n; i++) G.q.push({ id, d: i * gap, i, n });
  return v.cd + (id === 'lava' ? v.dur : 0);
}

const SOUND = { bolt: [760, 420, .06, .014], fire: [240, 90, .14, .03], thunder: [1300, 90, .13, .022, 'sawtooth'], meteor: [140, 50, .4, .05], nova: [900, 300, .3, .03, 'sine'], flash: [300, 900, .35, .04], ray: [620, 580, .2, .02, 'square'] };
function launch(id, extra = 1) {
  const c = G.casts[id] = (G.casts[id] || 0) + 1, from = G.q.length, calm = c % 5;
  const cd = cast(id), least = Math.min(1, CD_FLOOR * fullWait(id) / stats(id).cd);
  let k = extra, z = 1, wait = 1;
  if (id === 'meteor' && rule('gate') && Math.random() < .2) cast(id);
  if (id === 'cyclone' && rule('palm') && c % 6 === 0) { k *= 2; z = 2; }
  if (id === 'meteor' && rule('calendar') && c % 4 === 0) k *= 1.5;
  if (id === 'wave' && rule('flute')) { k *= 1 + .12 * calm; wait *= 1 - .12 * calm; }
  if (hasSet('five') && !calm) k *= 1.5;
  if (rule('fifth') && !calm && !fused('plasmaRay')) wait *= .5;
  if (k !== 1 || z !== 1) for (const q of G.q.slice(from)) { q.k = k; q.z = z; }
  if (SOUND[id]) beep(...SOUND[id]);
  return cd * Math.max(wait, least);
}
const WILD = ['shock', 'fire', 'spirit', 'energy'];
function castAll(dt) {
  for (const id in G.own) if (GO[id] && on(id) && (G.cd[id] = (G.cd[id] ?? .3) - dt) <= 0) G.cd[id] = launch(id);
  for (const q of [...G.q]) if ((q.d -= dt) <= 0) {
    const id = q.id === 'bolt' && Math.random() < ST.wild ? any(WILD) : q.id, v = stats(id);
    v.dmg *= q.k || 1; v.z *= q.z || 1;
    GO[id](q.i, q.n, v, q);
  }
  G.q = G.q.filter(q => q.d > 0);

  if (on('zone') && fused('calibrate')) {
    const v = stats('zone');
    for (const [x, y, r] of hums()) for (const e of near(x, y, r)) if (!(e.zn > G.t)) { e.zn = G.t + v.tick; strike(e, v.dmg, 'zone'); }
  } else if (on('zone')) {
    const v = stats('zone'), r = 62 * v.z, pulse = br('zone', 'pulse'), waves = up('meissner');
    G.cd.zone = (G.cd.zone ?? 0) - dt;
    if (G.cd.zone <= 0 && !resting()) {
      G.cd.zone = v.tick * (pulse ? 3 : waves ? 3 * ST.cd : up('destroyer') ? .55 : 1);
      if (waves) boom('zone', G.x, G.y, r * 1.5, v.dmg * 3, { look: 'pulse', stun: .4, push: 160 });
      else if (pulse) { G.beat = (G.beat || 0) % 4 + 1; const k = fused('frozen') ? G.beat : 1; boom('zone', G.x, G.y, r * 1.35 * (1 + (k - 1) * .25), v.dmg * k, { look: 'pulse', freeze: fused('frozen') ? .5 : 0 }); }
      else for (const e of near(G.x, G.y, r)) {
        e.em = (e.em || 0) + 1;
        const jolt = br('zone', 'stun') && e.em % 4 === 0;
        if (jolt && !e.boss) e.stop = Math.max(e.stop, .7);
        if (jolt && fused('meissner')) shove(e, G.x, G.y, 260);
        strike(e, v.dmg * (jolt && fused('meissner') ? 10 : 1), 'zone');
      }
    }
  }
  if (on('sat')) {
    const moon = br('sat', 'moon'), sling = br('sat', 'sling');
    G.sa += dt * 2.3 * ST.whirl * (moon ? (fused('hyperion') ? .75 : .5) : up('field') ? 3.4 : fused('field') ? 2 : sling ? 2 + Math.sin(G.t * .8) : br('sat', 'rings') ? fused('soul') ? 2.6 * (1 + ST.crit + P.sat.k) : 1.33 : 1);
    for (const [k, [x, y, r, dmg, cold]] of moons().entries()) for (const e of near(x, y, r)) if (!((e.orbs ??= {})[k] > G.t)) { e.orbs[k] = G.t + (moon ? .3 : .4); if (cold && !e.cooled) { e.cooled = 1; chill(e, 1.5); } strike(e, dmg, 'sat'); if (rule('core')) boom('sat', e.x, e.y, 34 * ST.size, dmg * .5, { src: 'x_core' }); }
  }
  if (up('hyperion') && (G.cd.sun = (G.cd.sun ?? 0) - dt) <= 0) { const v = stats('sat'); G.cd.sun = .3; for (const e of seen) strike(e, v.dmg * v.n * .33, 'sat'); }
  if (on('shield') && fused('photon')) {
    G.sh = 0; G.cd.shield = (G.cd.shield ?? 1) - dt;
    if (G.cd.shield <= 0) { const v = stats('shield'), k = 1 + .33 * shieldMax(); G.cd.shield = v.cd; for (let i = 0; i < 4; i++) boom('shield', G.x, G.y, 95 * v.z * k, v.dmg * 24 * k * ST.size, { wait: i * .2, fol: 1, look: 'frost', push: 120 }); }
  } else if (on('shield')) {
    const max = shieldMax();
    if (G.cd.shield === undefined) { G.cd.shield = stats('shield').cd; G.sh = 1; }
    if (G.sh < max && (G.cd.shield -= dt) <= 0) { G.cd.shield = stats('shield').cd; G.sh = Math.min(max, G.sh + (br('shield', 'recast') ? 2 : 1)); }
  }
  if (on('cloak')) {
    G.cd.cloak = (G.cd.cloak ?? 1) - dt;
    if (G.cl > 0 && (G.cl -= dt) <= 0 && br('cloak', 'snap')) boom('cloak', G.x, G.y, 170 * ST.size, stats('cloak').dmg, { look: 'white' });
    if (G.cd.cloak <= 0) { const v = stats('cloak'); G.cd.cloak = v.cd; G.cl = v.dur; if (fused('teleport')) { const n = 7 + Math.max(0, Math.floor(v.dur - 3.8)); for (let i = 0; i < n; i++) { const s = any(seen) || spot(); boom('cloak', s.x, s.y, 95 * ST.size, v.dmg, { wait: (i + .5) * v.dur / n, look: 'white', ghost: 1, again: up('teleport') ? 4 : 0 }); } } }
  } else G.cl = Math.max(0, G.cl - dt);
  if (on('circle')) {
    G.ci -= dt; G.cd.circle = (G.cd.circle ?? 1) - dt;
    if (G.cd.circle <= 0) { const v = stats('circle'); G.cd.circle = v.cd; G.ci = v.dur; if (br('circle', 'gift')) for (let k = 0; k < 5; k++) strew(k ? 'mana' : 'life', 40, 110, any([1, 4, 4])); }
  } else G.ci = Math.max(0, G.ci - dt);
  if (on('purge')) {
    G.cd.purge = (G.cd.purge ?? 3) - dt;
    if (G.cd.purge <= 0) {
      G.cd.purge = stats('purge').cd; G.purges = (G.purges || 0) + 1; G.white = .5;
      wipe('i_purge');
      if (br('purge', 'sap')) { G.sap = 20; for (const e of G.foes) if (!inView(e)) e.hp *= .6; }
      if (br('purge', 'mend') && G.purges % 4 === 0) G.hp = top();
      beep(80, 900, .6, .07);
    }
  }
}
function wipe(src) { G.thorns = []; for (const e of G.foes) if (inView(e)) { if (e.boss || e.elite) wound(e, e.max * .3, 0, src); else wound(e, e.hp, 0, src); } }

/* ---------- damage ---------- */
const chill = (e, t) => { if (!e.boss) { if (rule('moon')) e.slow = .9; e.stop = Math.max(e.stop, t); e.ice = 1; } };
const shove = (e, x, y, f) => { if (e.boss) return; const d = Math.hypot(e.x - x, e.y - y) || 1; e.kx += (e.x - x) / d * f; e.ky += (e.y - y) / d * f; };
const wolfHour = () => rule('desp') && G.hour > 0;
function strike(e, base, id, src = 'i_' + id) {
  if (e.hp <= 0) return;
  const R = ST.rules, full = e.hp > e.max * .75, first = !e.hit, plain = !e.boss && !e.elite;
  e.hit = 1;
  if (plain && R.scythe && first && Math.random() < .08) { wound(e, e.hp, 0, 'x_scythe'); if (hasSet('reaper')) boom('bolt', e.x, e.y, 60, e.max * .75 / power, { src: 'x_scythe' }); return; }
  if (plain && G.list > 0) { G.list--; if (hasSet('requiem')) G.orbs++; wound(e, e.hp, 0, 'x_roster'); return; }
  let dmg = base * power * (1 + (e.vu || 0) + (e.br || 0) + (id === 'sat' ? e.saw || 0 : 0));
  G.hits = (G.hits || 0) + 1;
  const lucky = R.clover && G.hits % 5 === 0;
  const crit = lucky || R.assas && first || Math.random() < ST.crit + P[id].k;
  if (crit) { dmg *= ST.critM; if (lucky && hasSet('trick') || R.joker && Math.random() < .5) dmg *= ST.critM; } else if (R.hammer) dmg *= 1.2;
  if (full) dmg *= 1 + (R.rose ? .1 : 0) + (R.guill ? .15 : 0) + (R.open ? .5 : 0) + (hasSet('sniper') ? .25 : 0);
  if (R.eclipse) dmg *= 1 + .5 * (1 - e.hp / e.max);
  const zeal = hasSet('fanatic') ? 2 : 1;
  if (R.brand && G.t - e.born > 5 / zeal) dmg *= 1 + .15 * zeal;
  if (R.excal && Math.hypot(e.x - G.x, e.y - G.y) < auraSize() + e.r) dmg *= hasSet('avalon') ? 1.375 : 1.25;
  if (e.wave && hasSet('butcher')) dmg *= 1.15;
  if (hasSet('blood') && G.frenzy > 0) dmg *= 1.25;
  if (id === 'lava' && br('lava', 'melt')) e.vu = Math.min(.3, (e.vu || 0) + .05);
  if (id === 'flame' && R.breath) e.br = Math.min(1, (e.br || 0) + .01);
  if (id === 'sat' && R.saw) e.saw = Math.min(.5, (e.saw || 0) + .005);
  if (wolfHour()) dmg *= 1.5;
  if (R.hydra) { if ((e.hy = Math.min(26, (e.hy || 0) + 1)) <= 25) dmg += e.hp * .01; if (hasSet('medusa')) dmg *= 1 + Math.min(25, e.hy) * .01; }
  wound(e, dmg, crit, src);
}
const short = n => n < 1e4 ? String(Math.round(n)) : n < 1e6 ? (n / 1e3).toFixed(n < 1e5 ? 1 : 0) + 'k' : n < 1e9 ? (n / 1e6).toFixed(1) + 'm' : (n / 1e9).toFixed(1) + 'b';
function puff(e) { if (!calm) for (let i = 0; i < 4 && G.fx.length < 110; i++) G.fx.push({ k: 'dust', x: e.x, y: e.y, vx: rand(-70, 70), vy: rand(-80, 30), t: .45, life: .45, c: e.kind }); }
function record(src, dealt, fell) {
  const r = G.rec[src] ??= { d: 0, k: 0, from: G.t };
  r.d += dealt; r.to = G.t; if (fell) r.k++;
  G.best = Math.max(G.best, dealt);
}
function wound(e, dmg, crit, src) {
  if (e.hp <= 0) return;
  const had = e.hp;
  e.hp -= dmg; e.flash = .09;
  if (ST.rules.finish && !e.boss && e.hp < e.max * (hasSet('ego') ? .25 : .2)) e.hp = 0;
  record(src, had - Math.max(0, e.hp), e.hp <= 0);
  if (G.fx.length < 70 || crit && G.fx.length < 90) G.fx.push({ k: 'num', x: e.x + rand(-8, 8), y: e.y - 14, n: short(dmg), c: crit, t: .5, life: .5 });
  if (e.hp > 0) return;
  G.kills++; puff(e);
  gain(e.xp * ST.killXp * (G.cl > 0 && br('cloak', 'feed') ? 1.33 : 1));
  if (G.cl > 0 && br('cloak', 'feed')) heal(ST.max * .001);
  fell(e);
}
function fell(e) {
  const big = hasSet('nightmare');
  if (Math.random() < ST.burst) boom('bolt', e.x, e.y, big ? 90 : 60, e.max * .75 / power * (big && Math.random() < .2 ? 3 : 1), { look: 'fire', src: 'x_maiden' });
  if (rule('countess') && (e.elite || e.boss)) boom('bolt', e.x, e.y, 130, e.max * .3 / power, { look: 'fire', src: 'x_countess' });
  if (hasSet('gilga') && G.kills % 2500 === 0) pickup.greed();
  if (hasSet('deadeye') && G.hour <= 0) G.cd.rdesp = G.t + (G.cd.rdesp - G.t) * .998;
  if (rule('wolf') && G.kills % 2500 === 0) G.frenzy = 8 * ST.rune;
  if (rule('roster') && G.list <= 0 && ++G.tally >= 100) { G.tally = 0; G.list = 50; }
  if (e.boss && G.round && !G.foes.some(o => o.boss && o.hp > 0)) { G.note = { text: `Boss round ${G.round.n} cleared`, t: G.t + 5 }; G.round = null; G.thorns = []; }
  if (e.boss) { drop('black', e.x, e.y); drop('chest', e.x + 45, e.y); drop('cell', e.x - 45, e.y, 25); G.white = .35; }
  else if (e.curse) { if (!G.foes.some(o => o.curse && o.hp > 0)) drop('chest', e.x, e.y); }
  else if (e.elite) { drop('chest', e.x, e.y); drop('cell', e.x + 30, e.y, 5); }
  else if (Math.random() < .006) drop('cell', e.x, e.y, 1);
  else if (hasSet('genie') && Math.random() < .01) drop('mana', e.x, e.y, 15);
}
const heal = n => { if (rule('organic')) G.extra = Math.min(ST.max, G.extra + Math.max(0, G.hp + n - top())); G.hp = Math.min(top(), G.hp + n); };
const gain = n => { G.xp += n * ST.mana; };
function hurtBy(e, f) {
  if (G.hurt > 0 || G.cl > 0 || G.ward > 0) return;
  G.hurt = e.boss ? .9 : .5;
  if (Math.random() < Math.min(.6, ST.evade)) { G.fx.push({ k: 'num', x: G.x, y: G.y - 30, n: 'Missed', t: .6, life: .6 }); return; }
  if (G.sh > 0) {
    G.sh--; G.hurt = .9; beep(1200, 500, .2, .05, 'sine');
    if (br('shield', 'shatter')) { const v = stats('shield'); for (let k = 0; k < 4; k++) boom('shield', G.x, G.y, 95 * v.z, v.dmg, { wait: k * .2, fol: 1, look: 'frost', push: 120 }); }
    return;
  }
  if (ST.rules.force && G.t >= (G.cd.force || 0)) { G.cd.force = G.t + 60 * ST.gear; G.ward = 3; return; }
  let dmg = f.dmg * (e.boss ? 1.6 : e.elite ? 1.3 : 1) * (1 + G.t / 300) * ST.taken * grade(opts.hard).dmg;
  if (ST.rules.cap) dmg = Math.min(dmg, ST.max * .3);
  if (rule('mshield')) dmg *= 1 - .5 * manaBar();
  const soaked = Math.min(G.extra, dmg);
  G.took += dmg; G.extra -= soaked; G.hp -= dmg - soaked; G.shake = .2;
  beep(170, 70, .18, .09, 'square');
  navigator.vibrate?.(30);
}

/* ---------- the night ---------- */
function spawnFoe(rank, kind, wavelet) {
  const t = G.t, open = Object.entries(FOES).filter(([, f]) => f.from <= t);
  if (!kind) { let roll = Math.random() * open.reduce((a, [, f]) => a + f.w, 0); kind = open.find(([, f]) => (roll -= f.w) <= 0)?.[0] || 'moth'; }
  const f = FOES[kind], a = Math.random() * TAU, d = Math.hypot(W, H) / 2 + 30, big = (rank === 'boss' ? 2.7 : rank === 'elite' ? 1.65 : 1) * (hasSet('wonder') ? .91 : 1) * (rank && rule('toy') ? .85 : 1), wave = rank === 'boss' || wavelet;
  const hp = f.hp * growth(t) * grade(opts.hard).hp * ST.foeHp * (G.sap > 0 ? 1 - .4 * G.sap / 20 : 1) * (rank === 'boss' ? 45 : rank === 'elite' ? 16 : 1) * (rank ? ST.eliteHp : 1) * (wave ? ST.bossHp : ST.foeUp) * (f.r > 18 ? ST.bigHp : 1);
  G.foes.push({ kind, id: G.uid++, x: G.x + Math.cos(a) * d, y: G.y + Math.sin(a) * d, hp, max: hp, r: f.r * big, big, boss: rank === 'boss', wave, elite: rank === 'elite', xp: f.xp * (rank === 'boss' ? 60 : rank ? 15 : 1),
    kx: 0, ky: 0, flash: 0, stop: 0, born: t, p: Math.random() * TAU });
}
const ROUND_EVERY = 180, ROUND_LASTS = 60, BOSSES = ['moth', 'beetle', 'wasp'];
function startRound() {
  const n = ++G.rounds, many = Math.ceil(n / 3);
  for (let i = 0; i < many; i++) spawnFoe('boss', BOSSES[(n - 1 + i) % 3]);
  for (let i = 0; i < 8 + G.t / 30; i++) spawnFoe(0, 'spider', 1);
  G.round = { n, until: G.t + ROUND_LASTS };
  G.shake = .4;
}
const thorn = (e, a, v) => { if (G.thorns.length < 160) G.thorns.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 5 }); };
const ATTACKS = {
  moth: { every: 3.4, warn: .7, go(e) { const n = 10 + Math.min(12, G.rounds * 2), turn = rand(0, TAU); for (let i = 0; i < n; i++) thorn(e, turn + i / n * TAU, 120); } },
  beetle: { every: 4.2, warn: .9, aim: 1, go(e) { e.rush = .8; } },
  wasp: { every: 2.8, warn: .5, aim: 1, go(e) { for (let i = -2; i <= 2; i++) thorn(e, e.dir + i * .22, 185); if ((e.turns = (e.turns || 0) + 1) % 3 === 0) for (let i = 0; i < 4; i++) spawnFoe(0, 'wasp', 1); } },
};
function bossMove(e, dt) {
  const act = ATTACKS[e.kind];
  if (e.rush > 0) { e.rush -= dt; e.x += Math.cos(e.dir) * 430 * dt; e.y += Math.sin(e.dir) * 430 * dt; return true; }
  if (e.warn > 0) { e.warn -= dt; if (e.warn <= 0) act.go(e); return true; }
  if ((e.next = (e.next ?? 2.5) - dt) <= 0 && inView(e)) { e.next = act.every; e.warn = act.warn; e.dir = Math.atan2(G.y - e.y, G.x - e.x); }
  return false;
}
function moveThorns(dt) {
  for (const s of G.thorns) {
    s.t -= dt; s.x += s.vx * dt; s.y += s.vy * dt;
    if (Math.hypot(s.x - G.x, s.y - G.y) < 6 + 10 * ST.body) { s.t = 0; hurtBy({}, { dmg: 10 }); }
  }
  G.thorns = G.thorns.filter(s => s.t > 0);
}
const RUNES = ['ward', 'frenzy', 'greed', 'cleanse', 'curse'];
function schedule(dt) {
  G.spawn += dt * Math.min(18, 1.7 + G.t / 60 * 1.45) * grade(opts.hard).many * (G.round ? .35 : 1);
  while (G.spawn > 1) { G.spawn--; if (G.foes.length < MAX_FOES) spawnFoe(); }
  const n = G.next, t = G.t;
  if (t >= n.elite) { n.elite += 45; spawnFoe('elite'); }
  if (t >= n.boss - 5 && n.boss !== n.told) { n.told = n.boss; G.note = { text: `Boss round ${G.rounds + 1} is coming`, t: t + 5 }; beep(110, 80, .8, .07, 'sawtooth'); }
  if (t >= n.boss) { n.boss += ROUND_EVERY; startRound(); }
  if (G.round && t >= G.round.until) G.round = null;
  if (t >= n.chest) { n.chest += 50 / ST.boxes; strew('chest', 220, 380); }
  if (t >= n.relic) { n.relic += 270; strew('relic', 260, 420); }
  if (t >= n.shop) { n.shop += 210; G.drops = G.drops.filter(m => m.k !== 'shop'); strew('shop', 200, 300); }
  n.heart ??= t + 12;
  if (t >= n.heart) { n.heart += 12 / ST.luck; if (G.drops.filter(m => m.k === 'life').length < 4) strew('life', 120, 300); }
  if (t >= n.rune) { n.rune += 38 / ST.luck; strew(any(RUNES), 160, 320); }
  if (t >= n.orb) { n.orb += .5 / ST.orbs; const r = Math.random(); r < .035 * ST.luck ? strew('life', 120, 420) : strew('mana', 90, 420, r > .96 ? 15 : r > .78 || rule('single') ? 4 : 1); }
}
function step(dt) {
  G.easiest = Math.min(G.easiest, opts.hard);
  G.t += dt; G.hurt -= dt; G.ward -= dt; G.frenzy -= dt; G.greed -= dt; G.sap -= dt; G.cold -= dt;
  G.shake = Math.max(0, G.shake - dt); G.white = Math.max(0, G.white - dt);
  const moving = G.dx || G.dy, v = 114 * BOOST.walk * ST.speed * (G.cl > 0 ? 1.35 : 1) * (G.frenzy > 0 ? 1.25 : 1);
  G.x += G.dx * v * dt; G.y += G.dy * v * dt;
  if (moving) { G.walk += dt * 11; G.ang = Math.atan2(G.dy, G.dx); G.still = 0; } else G.still += dt;
  if (Math.abs(G.dx) > .1) G.face = Math.sign(G.dx);
  if (ST.regen) G.hp = Math.min(top(), G.hp + ST.max * ST.regen / 100 * dt);
  if (hasSet('factor')) G.extra = Math.min(ST.max, G.extra + ST.max * ST.regen / 100 * dt);

  schedule(dt);
  buildGrid();
  seen = G.foes.filter(e => e.hp > 0 && inView(e)).map(e => [(e.x - G.x) ** 2 + (e.y - G.y) ** 2, e]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  power = ST.atk * boost() * ST.all;
  castAll(dt);
  itemRules(dt);
  moveFoes(dt);
  moveThorns(dt);
  moveShots(dt);
  moveZones(dt);
  moveRest(dt);

  if (G.hp <= 0) {
    if (G.lives < ST.revive || hasSet('homun') && Math.random() < .3) { if (G.lives < ST.revive) G.lives++; G.hp = top(); G.ward = 3; G.white = .5; for (const e of near(G.x, G.y, 220)) shove(e, G.x, G.y, 600); }
    else return finish('over');
  }
  if (G.t >= RUN && !G.won) { G.won = true; return finish('won'); }
  while (G.xp >= need(G.lvl) && G.lvl < topLevel()) { G.xp -= need(G.lvl); levelUp(); }
  G.xp = Math.min(G.xp, need(G.lvl));
  if (G.pend.length) nextOffer();
}
const topLevel = () => MAX_LEVEL + ST.cap;
function levelUp() {
  if (G.lvl >= topLevel()) return;
  G.lvl++;
  G.pend.push('level');
  if (G.lvl <= G.peak) return refresh();
  G.peak = G.lvl; G.saves = G.full;
  if (rule('digger') && G.lvl % 15 === 0) strew('chest', 120, 240);
  if (ST.wake) { heal(ST.max * ST.wake); boom('nova', G.x, G.y, 120, 1500, { look: 'white', push: 200, src: 'x_starl' }); }
  refresh();
}
function rune(k) {
  if (k === 'curse') { const list = seen.filter(e => !e.boss && !e.elite).slice(0, 6); for (const e of list) { e.elite = e.curse = 1; e.hp *= 6; e.max *= 6; e.r *= 1.4; e.big *= 1.4; e.xp *= 6; } }
  else pickup[k]();
}
function itemRules(dt) {
  const R = ST.rules, every = (k, s) => { if (!R[k] || G.t < (G.cd['r' + k] || 0)) return false; G.cd['r' + k] = G.t + s * ST.gear; return true; };
  if (R.potion && G.hp < ST.max * .25 && every('potion', hasSet('elixir') ? 30 : 50)) heal(ST.max * .5);
  if (every('leaf', 100)) strew('fruit', 60, 120);
  if (every('pandora', 5)) { const from = G.q.length; cast(any(['cyclone', 'meteor', 'wave'])); if (hasSet('chaos')) for (const q of G.q.slice(from)) q.k = 2; }
  if (every('holy', 45)) rune(any(RUNES));
  if (R.circuit && Math.floor(G.t / 5) !== Math.floor((G.t - dt) / 5)) G.stack = 0;
  if (R.bell && G.orbs >= 444 && every('bell', 30)) { G.orbs = 0; G.white = .4; for (const e of near(G.x, G.y, 230)) if (!e.boss && !e.elite) wound(e, e.hp, 0, 'x_bell'); }
  G.hour -= dt;
  if (every('desp', 16)) G.hour = 8;
  if (every('meat', 30)) strew('life', 50, 100);
  if (every('push', 20)) for (const e of near(G.x, G.y, hasSet('gravity') ? 380 : 190)) shove(e, G.x, G.y, 520);
  if (every('stop', 18)) for (const e of near(G.x, G.y, 230)) if (!e.boss) e.stop = Math.max(e.stop, 2);
  if (seen.length && every('spear', 9)) { const god = hasSet('godhand'); for (const e of seen.slice(0, god ? 1 : 5)) boom('thunder', e.x, e.y, god ? 130 : 60, god ? 45000 : 9000, { look: 'bolt', src: 'x_bolt9' }); }
  if (R.sip) G.xp += need(G.lvl) * .01 * dt;
}
function moveFoes(dt) {
  const far = Math.hypot(W, H) * .8, crawl = ST.slow * (br('hail', 'cold') && G.cold > 0 ? .8 : 1);
  for (const e of G.foes) {
    const f = FOES[e.kind];
    let dx = G.x - e.x, dy = G.y - e.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d > far) { e.x = G.x + dx * .8; e.y = G.y + dy * .8; continue; }
    dx /= d; dy /= d;
    e.flash -= dt;
    e.x += e.kx * dt; e.y += e.ky * dt; e.kx *= .9; e.ky *= .9;
    if (e.boss && bossMove(e, dt)) {}
    else if (e.stop > 0) { e.stop -= dt; if (e.stop <= 0) e.ice = 0; }
    else {
      const wob = e.kind === 'moth' ? Math.sin(G.t * 3 + e.p) * .5 : 0;
      const beat = e.kind === 'dragon' ? (Math.sin(G.t * 2.2 + e.p) > 0 ? 1.45 : .3) : e.kind === 'wasp' ? (Math.sin(G.t * 1.6 + e.p) > .6 ? (e.boss ? 1.7 : 2.6) : .6) : 1;
      const v = f.speed * beat * crawl * (e.slow || 1) * (1 + Math.min(.45, G.t / 1600)) * (e.boss ? 1.15 : 1) * grade(opts.hard).speed;
      e.x += (dx - dy * wob) * v * dt; e.y += (dy + dx * wob) * v * dt;
    }
    const c = grid.get(Math.floor(e.x / CELL) * 73856093 + Math.floor(e.y / CELL));
    if (c) for (let j = 0, m = Math.min(c.length, 9); j < m; j++) {
      const o = c[j], ox = o.x - e.x, oy = o.y - e.y, min = (e.r + o.r) * .8, q = ox * ox + oy * oy;
      if (o !== e && q < min * min && q > .01) { const s = Math.sqrt(q), p = (min - s) / s * .12; e.x -= ox * p; e.y -= oy * p; }
    }
    if (d < e.r + 11 * ST.body && e.stop <= 0) { e.near = (e.near || 0) + dt; if (!rule('wraith') || e.near > .3) hurtBy(e, f); } else e.near = 0;
  }
}
const onScreen = s => Math.abs(s.x - G.x) < W / 2 - 16 && Math.abs(s.y - G.y) < H / 2 - 16;
function leap(s) {
  const heart = fused('heart'), split = heart && !up('heart'), k = split ? .8 : 1, count = heart ? split ? 2 : 1 : s.chain;
  const far = e => Math.hypot(e.x - s.x, e.y - s.y) + (s.hit[e.id] ? 1e4 : 0), marks = near(s.x, s.y, 210).sort((a, b) => far(a) - far(b));
  G.fx.push({ k: 'white', id: s.id, x: s.x, y: s.y, r: 16, t: .2, life: .2 });
  for (let i = 0; i < count; i++) shot(s.id, s.x, s.y, marks[i] ? Math.atan2(marks[i].y - s.y, marks[i].x - s.x) : Math.atan2(G.y - s.y, G.x - s.x) + rand(-1.2, 1.2), SHOCK, { jag: [], r: s.r * k, dmg: s.dmg * k, t: .3, p: FOREVER, chain: heart ? s.chain - 1 : 0 });
}
function moveShots(dt) {
  for (const s of G.shots) {
    s.t -= dt;
    if (s.back === 2) { const a = Math.atan2(G.y - s.y, G.x - s.x); s.vx = Math.cos(a) * 420; s.vy = Math.sin(a) * 420; if (Math.hypot(G.x - s.x, G.y - s.y) < 16) s.t = 0; }
    s.x += s.vx * dt + (s.fol ? G.dx * 114 * dt : 0); s.y += s.vy * dt + (s.fol ? G.dy * 114 * dt : 0);
    if (s.wander) { const a = Math.atan2(s.vy, s.vx) + rand(-5, 5) * dt, sp = Math.hypot(s.vx, s.vy); s.vx = Math.cos(a) * sp; s.vy = Math.sin(a) * sp; }
    if (s.pop && (s.pw -= dt) <= 0) { s.pw = s.pop; boom(s.id, s.x, s.y, 40 * s.z, s.dmg, { look: 'pollen' }); s.dmg *= 1.2; }
    if (s.grow) { s.r *= 1 + s.grow * dt; s.z *= 1 + s.grow * dt; }
    if (s.jag) { const j = rand(-7, 7); s.x -= Math.sin(s.a) * j; s.y += Math.cos(s.a) * j; s.jag.push(s.x, s.y); if (s.jag.length > 22) s.jag.splice(0, 2); }
    if (s.every) { s.w = (s.w || 0) - dt; if (s.w <= 0) { s.w = s.every; s.hit = {}; } }
    if (s.trail && (s.tr = (s.tr || 0) - dt) <= 0) { s.tr = s.trail; zone('wave', s.x, s.y, 22, { dmg: s.dmg * .2, t: 1.2, look: 'wax' }); }
    for (const e of near(s.x, s.y, s.wide || s.r)) {
      if (s.hit[e.id]) continue;
      let k = 1;
      if (s.wide) { const px = e.x - s.x, py = e.y - s.y, side = Math.abs(-px * Math.sin(s.a) + py * Math.cos(s.a)); if (Math.abs(px * Math.cos(s.a) + py * Math.sin(s.a)) > s.r + e.r) continue; if (s.core && side < s.wide * s.core) k = 10; else if (s.only) continue; }
      s.hit[e.id] = 1;
      if (s.id === 'fire' && rule('direct')) strike(e, s.dmg * .5, 'fire');
      if (s.boom) boom(s.id, s.x, s.y, s.boom, s.dmg, { again: s.again, swell: 1.35, look: s.again ? 'gas' : 'fire' });
      else { if (s.freeze) chill(e, s.freeze); if (!e.boss && !(s.id === 'flame' && up('inferno'))) { const push = s.jag ? .055 : .12; e.kx += s.vx * push; e.ky += s.vy * push; } strike(e, s.dmg * k, s.id); }
      if (s.p-- <= 0) { s.t = -1; s.end = 0; break; }
    }
    if (s.chain && (s.t <= 0 || !onScreen(s))) { s.t = 0; leap(s); }
    if (s.t <= 0 && s.back === 1) { s.back = 2; s.t = 3; s.hit = {}; }
    if (s.t <= 0 && s.t > -1 && s.split) for (const d of [-.6, .6]) shot(s.id, s.x, s.y, s.a + d, 300, { img: s.img, r: s.r, z: s.z, dmg: s.dmg, t: .25, p: FOREVER, end: s.end, split: s.split - 1 });
    if (s.t <= 0 && s.t > -1) for (let k = 0; k < (s.scatter || 0); k++) shot(s.id, s.x, s.y, rand(0, TAU), SHOCK, { jag: [], r: s.r * .8, dmg: s.dmg * .5, t: .22, p: FOREVER });
    if (s.t <= 0 && s.t > -1 && (s.end || s.boom && s.fol)) boom(s.id, s.x, s.y, s.end || s.boom, s.dmg * (s.endM || (s.id === 'energy' ? 2 : 1)), { look: s.id === 'energy' ? 'pollen' : 'fire' });
  }
  for (const s of G.shots) if (s.t <= 0 && s.jag && G.fx.length < 130) G.fx.push({ k: 'arc', id: s.id, path: s.jag, t: .16, life: .16 });
  G.shots = G.shots.filter(s => s.t > 0);
}
function moveZones(dt) {
  for (const z of G.zones) {
    z.t -= dt; z.w -= dt;
    if (z.orb !== undefined) { z.orb += dt * 2; z.x = G.x + Math.cos(z.orb) * z.dist; z.y = G.y + Math.sin(z.orb) * z.dist; } else if (z.fol) { z.x = G.x; z.y = G.y; } else { z.x += z.vx * dt; z.y += z.vy * dt; if (z.drag) { z.vx *= .97; z.vy *= .97; } }
    z.age = (z.age || 0) + dt;
    if (z.id === 'lava' && rule('sulfur')) z.r *= 1 + .02 * dt;
    if (z.grow) z.r = Math.min(210, z.r * (1 + z.grow * dt));
    if (z.spit && (z.sp = (z.sp || 0) - dt) <= 0) { z.sp = z.spit; shot('cyclone', z.x, z.y, rand(0, TAU), 260, { img: 'spark', z: .7, r: 8, dmg: z.dmg * .5, t: .8, p: 1 }); }
    if (z.w <= 0) { z.w = z.tick; for (const e of near(z.x, z.y, z.r)) { if (z.stag && !e.boss) e.stop = Math.max(e.stop, .35); strike(e, z.dmg * (1 + (z.ramp || 0) * z.age), z.id); } }
  }
  for (const z of G.zones) if (z.last && z.t <= 0) boom(z.id, z.x, z.y, z.r * 1.3, z.last, { look: 'white' });
  G.zones = G.zones.filter(z => z.t > 0);
  for (const r of G.rays) {
    r.t -= dt; r.w8 -= dt;
    if (r.fol) { r.x = G.x; r.y = G.y; }
    if (r.spin) r.a += r.spin * dt;
    if (r.turn && (r.tn = (r.tn ?? r.turn) - dt) <= 0) { r.tn = r.turn; r.a = rand(0, TAU); r.hit = {}; }
    if (r.w8 <= 0) { r.w8 = r.every; r.hit = {}; }
    const c = Math.cos(r.a), n = Math.sin(r.a);
    for (const e of G.foes) {
      if (e.hp <= 0 || r.hit[e.id]) continue;
      const px = e.x - r.x, py = e.y - r.y, along = px * c + py * n;
      if (along > 0 && along < r.len && Math.abs(-px * n + py * c) < r.w + e.r) { r.hit[e.id] = 1; strike(e, r.dmg, r.id); }
    }
  }
  G.rays = G.rays.filter(r => r.t > 0);
  const list = G.booms; G.booms = [];
  for (const b of list) {
    b.wait -= dt;
    if (b.fol) { b.x = G.x; b.y = G.y; }
    if (b.wait > 0) { G.booms.push(b); continue; }
    for (const e of near(b.x, b.y, b.r * Math.max(b.reach || 1, b.halo || 1))) {
      const inside = Math.hypot(e.x - b.x, e.y - b.y) < b.r + e.r;
      if (b.freeze && (inside || b.reach > 1)) chill(e, b.freeze);
      if (b.stun && !e.boss) e.stop = Math.max(e.stop, b.stun);
      if (b.push) shove(e, b.x, b.y, b.push);
      if (inside || b.halo) strike(e, b.dmg * (inside ? 1 : .5), b.id, b.src);
    }
    if (G.fx.length < 160) G.fx.push({ k: b.look || 'fire', x: b.x, y: b.y, r: b.r, t: .34, life: .34, id: b.id, a: b.a });
    if (b.crater) zone('meteor', b.x, b.y, b.r * .8, { dmg: b.dmg * .25, t: 3, tick: .5, look: 'wax' });
    if (b.again) G.booms.push({ ...b, wait: .22, again: b.again - 1, r: b.r * (b.swell || 1) });
  }
}
const pickup = {
  mana(m) { gain(m.v); G.purse += m.v; G.orbs++; G.stack++; if (br('purge', 'eager')) G.cd.purge -= 1; beep(900, 1250, .05, .012, 'sine'); },
  life() { if (rule('eye')) boom('nova', G.x, G.y, 170 * ST.size, 20000, { look: 'white', src: 'x_eye' }); heal(ST.max * .12 * ST.heal); beep(500, 800, .12, .03, 'sine'); },
  chest() { G.pend.push('chest'); if (rule('mimic')) { boom('nova', G.x, G.y, 150, 8000, { look: 'fire', src: 'x_mimic' }); for (let i = 0; i < 10; i++) strew(i % 4 ? 'mana' : 'life', 30, 110, any([4, 4, 15])); } },
  black() { G.pend.push('black'); G.black++; refresh(); }, relic() { G.pend.push('relic'); }, shop() { G.pend.push('shop'); }, fruit() { heal(ST.max * .5); }, cell(m) { G.cells += m.v; }, curse() { rune('curse'); },
  ward() { G.ward = 8 * ST.rune; }, frenzy() { G.frenzy = 8 * ST.rune; }, cleanse() { G.white = .5; wipe('cleanse'); },
  greed() { G.greed = 5 * ST.rune; for (const m of G.drops) if (m.k === 'mana' && m.v < 15) m.pull = 260; },
};
const RUNE_DOES = { ward: 'nothing can hurt you', frenzy: 'stronger and faster', greed: 'mana flies to you', cleanse: 'the field is cleared', curse: 'beat the giants for a chest', fruit: 'half your health back' };
function moveRest(dt) {
  const reach = 46 * ST.pick * (G.greed > 0 ? 3 : 1);
  for (const m of G.drops) {
    const dx = G.x - m.x, dy = G.y - m.y, d = Math.hypot(dx, dy) || 1, light = m.k === 'mana' || m.k === 'life' || m.k === 'cell';
    if (light && d < reach) m.pull = Math.max(m.pull, 110);
    if (m.pull) { m.pull += 520 * dt; m.x += dx / d * Math.min(m.pull * dt, d); m.y += dy / d * Math.min(m.pull * dt, d); }
    if (d < (light ? 16 : 26)) { m.got = 1; pickup[m.k](m); if (m.k in RUNE_DOES && !(G.note && G.t < G.note.t)) G.note = { text: `${runeName(m.k)}: ${RUNE_DOES[m.k]}`, t: G.t + 3 }; if (!light) beep(420, 880, .25, .05); }
    else if (light && d > 900) m.got = 1;
  }
  for (const f of G.fx) { f.t -= dt; if (f.k === 'dust') { f.x += f.vx * dt; f.y += f.vy * dt; } }
  G.drops = G.drops.filter(m => !m.got);
  G.foes = G.foes.filter(e => e.hp > 0);
  G.fx = G.fx.filter(f => f.t > 0);
}

/* ---------- choices ---------- */
function weighted(pool, n) {
  const out = [];
  while (out.length < n && pool.length) {
    let roll = Math.random() * pool.reduce((a, o) => a + o.w, 0);
    const i = Math.max(0, pool.findIndex(o => (roll -= o.w) <= 0));
    out.push(...pool.splice(i, 1));
  }
  return out;
}
const mastered = id => (G.pas[id] || 0) >= PASSIVES[id][1];
const ready = (id, b) => id === 'overmind' ? fused('overmind') : id === 'third' ? G.fus.length === 2 : used(id) ? false : PASSIVES[id] ? mastered(id) : br(id, b) && G.own[id] === SPELLS[id].max;
const canFuse = () => fused('deus') ? [] : Object.entries(FUSIONS).filter(([k, [, a, fa, b, fb]]) => !fused(k) && ready(a, fa) && ready(b, fb) && (k !== 'overmind' || G.fus.some(f => SPELLS[FUSIONS[f][1]]))).map(([k]) => k);
const shapeOpen = (id, b) => id === 'overmind' ? fused('overmind') || stillOpen('overmind') : id === 'third' ? G.fus.length < (fused('overmind') ? 3 : 2) : !G.gone.includes(id) && !used(id) && (PASSIVES[id] || br(id, b) || !FORKS[id].some(g => b in g && Object.keys(g).some(x => br(id, x))));
const stillOpen = f => { const [, a, fa, b, fb] = FUSIONS[f]; return !fused(f) && !fused('deus') && shapeOpen(a, fa) && shapeOpen(b, fb); };
const routes = (id, shape) => Object.keys(FUSIONS).filter(stillOpen).flatMap(f => {
  const [, a, fa, b, fb] = FUSIONS[f];
  return [[a, fa, b, fb], [b, fb, a, fa]].filter(([x, fx]) => x === id && (!shape || fx === shape)).map(([, , mate, need]) => ({ f, mate, need, has: ready(mate, need) ? 2 : G.own[mate] || G.pas[mate] ? 1 : 0 }));
}).sort((x, y) => y.has - x.has);
function wanted() {
  const out = new Set();
  if (G.charges) for (const f of Object.keys(FUSIONS).filter(stillOpen)) { const [, a, fa, b, fb] = FUSIONS[f]; if (ready(a, fa) !== ready(b, fb)) out.add(ready(a, fa) ? b : a); }
  return out;
}
function levelPool() {
  const pool = [], many = Object.keys(G.own).length > 5, most = hasSet('genius') ? 19 : 9, want = wanted();
  for (const id in SPELLS) {
    const l = G.own[id] || 0;
    if (G.gone.includes(id)) continue;
    if (l < SPELLS[id].max) pool.push({ k: 'spell', id, w: l || want.has(id) ? 14 : many ? .25 : 1.1 });
    else if (BONUS[id] && (G.ench[id] || 0) < most) pool.push({ k: 'ench', id, w: .5 });
  }
  for (const id in PASSIVES) if (!G.gone.includes(id)) {
    if (!mastered(id)) pool.push({ k: 'pas', id, w: want.has(id) ? 3 : .8 });
    else if (PASSIVES[id][3] && G.pas[id] < PASSIVES[id][1] + most) pool.push({ k: 'pas', id, w: .3 });
  }
  for (const id in KNACKS) if (!G.knk.includes(id)) pool.push({ k: 'knk', id, w: .13 });
  return pool;
}
function nextOffer() {
  if (G.charges && !G.pend[0]?.startsWith('f') && canFuse().some(f => !G.passed.includes(f))) G.pend.unshift('fuse');
  const type = G.pend.shift();
  if (!type) { G.offer = null; setState('play'); return; }
  let title, opts;
  const items = (odds, n) => weighted(Object.keys(ITEMS).filter(id => !G.items.includes(id) && odds[ITEMS[id][0]]).map(id => ({ k: 'item', id, w: odds[ITEMS[id][0]] / Object.values(ITEMS).filter(x => x[0] === ITEMS[id][0]).length })), n);
  if (type === 'level') {
    { title = 'Select magic'; opts = weighted(levelPool(), (Math.random() < ST.four ? 4 : 3) - (rule('arcanist') ? 1 : 0)); if (!opts.length) { heal(ST.max * .2); return nextOffer(); } if (G.charges) opts.unshift(...canFuse().map(id => ({ k: 'fuse', id, extra: 1 }))); if (G.saves > 0 && !rule('arcanist')) opts.push({ k: 'save' }); }
  } else if (type === 'fuse') { title = 'Fuse two spells'; opts = (G.charges ? canFuse() : []).map(id => ({ k: 'fuse', id })); if (opts.length) opts.push({ k: 'wait' }); }
  else if (type.startsWith('fork')) {
    const [, id, i] = type.split(':');
    title = `Shape ${SPELLS[id].name}`; opts = Object.keys(FORKS[id][i]).map(b => ({ k: 'fork', id, b })); if (G.back?.id === id) opts.push({ k: 'back' });
  } else if (type === 'knack') { title = 'Choose a special passive'; opts = weighted(Object.keys(KNACKS).filter(id => !G.knk.includes(id)).map(id => ({ k: 'knk', id, w: 1 })), 3); }
  else if (type === 'nexus') { title = 'Choose a spell to favour'; opts = Object.keys(G.own).filter(id => GO[id] || id === 'sat' || id === 'zone').slice(0, 5).map(id => ({ k: 'nexus', id })); }
  else if (type === 'shop') { title = 'The merchant'; opts = items({ 1: 20, 2: 30, 3: 30, 4: 14, 5: 6 }, 12).map((o, i) => ({ ...o, k: 'buy', sale: i < 3, price: i < 3 && hasSet('broker') ? 0 : Math.ceil(PRICES[ITEMS[o.id][0]] * ST.off * (i < 3 ? .75 : 1)) })); opts.push({ k: 'leave' }); }
  else {
    const odds = { black: { 5: 1 }, relic: { 4: 1 } }[type] || { 1: 45, 2: 32, 3: 18, 4: 5 };
    title = { black: 'A royal chest', relic: 'A star chest' }[type] || 'You found a chest';
    opts = items(odds, 3);
    if (opts.length && type === 'chest' && G.swaps > 0) opts.push({ k: 'swap' });
  }
  if (!opts.length) return nextOffer();
  G.offer = { title, opts };
  showOffer();
  beep(420, 880, .25, .05);
}
function levelSpell(id) {
  G.own[id] = (G.own[id] || 0) + 1;
  const i = SPELLS[id].forks.indexOf(G.own[id]);
  if (i >= 0) G.pend.unshift(`fork:${id}:${i}`);
}
function perks(m) {
  if (m.chest) for (let i = 0; i < m.chest; i++) strew('chest', 120, 260);
  if (m.relic) strew('relic', 100, 200);
  if (m.levels) for (let i = 0; i < m.levels; i++) levelUp();
  if (m.learn) for (let i = 0; i < m.learn; i++) { const p = levelPool().filter(o => o.k === 'spell'); if (p.length) levelSpell(weighted(p, 1)[0].id); }
  if (m.fusions) G.charges += m.fusions;
  if (m.swaps) G.swaps += m.swaps;
  if (m.saves) { G.saves += m.saves; G.full += m.saves; }
  if (m.purse) G.purse += m.purse;
  if (m.rule === 'stone') for (let i = 0; i < 45; i++) strew('mana', 40, 240, any([1, 4, 4, 15]));
  if (m.rule === 'cube') for (const id in PASSIVES) if (!G.gone.includes(id)) G.pas[id] = (G.pas[id] || 0) + 1;
  if (m.rule === 'tao') for (const id in G.pas) G.pas[id]++;
  if (m.rule === 'unicorn') G.pend.push('knack');
  if (m.rule === 'nexus') G.pend.push('nexus');
  if (m.rule === 'roulette') { const id = any(Object.keys(ITEMS).filter(i => ITEMS[i][0] === 5 && !G.items.includes(i))); if (id) getItem(id); }
}
function getItem(id) {
  const before = Object.keys(SETS).filter(made);
  G.items.push(id);
  const now = Object.keys(SETS).filter(k => made(k) && !before.includes(k));
  if (now.length) G.note = { text: `Synergy: ${now.map(k => SETS[k][0]).join(', ')}`, t: G.t + 6 };
  for (const k of now) for (let i = 0; i < (SETS[k][2].chest || 0); i++) strew('chest', 120, 260);
  refresh();
  perks(ITEMS[id][2]);
}
function take(i) {
  const o = G.offer?.opts[i];
  if (state !== 'pick' || !o) return;
  if (o.k === 'buy') {
    if (G.purse < o.price) return;
    G.purse -= o.price; G.offer.opts.splice(i, 1); getItem(o.id); refresh(); const y = $('pick').scrollTop; showOffer(); $('pick').scrollTop = y;
    return;
  }
  if (o.k === 'back') {
    const { id, offer } = G.back;
    if (!--G.own[id]) delete G.own[id];
    G.back = null; G.offer = offer; refresh(); showOffer();
    return;
  }
  if (o.k === 'spell') { G.back = { id: o.id, offer: G.offer }; levelSpell(o.id); if (!G.pend[0]?.startsWith('fork')) G.back = null; }
  if (o.k === 'ench') G.ench[o.id] = (G.ench[o.id] || 0) + 1;
  if (o.k === 'pas') G.pas[o.id] = (G.pas[o.id] || 0) + 1;
  if (o.k === 'knk') { G.knk.push(o.id); perks(KNACKS[o.id][1]); }
  if (o.k === 'item') getItem(o.id);
  if (o.k === 'nexus') G.nexus = o.id;
  if (o.k === 'swap') { G.swaps--; G.pend.unshift('chest'); }
  if (o.k === 'fork') { (G.br[o.id] ??= []).push(o.b); G.back = null; }
  if (o.k === 'save') { G.saves--; G.lvl--; G.xp += need(G.lvl) * Math.min(1, ST.spare); }
  if (o.k === 'fuse') { if (o.extra) G.pend.unshift('level'); const f = FUSIONS[o.id]; G.fus.push(o.id); G.charges--; perks(f[6]._ || {}); if (f[3] !== 'third') { G.spent += G.own[f[3]] || 0; delete G.own[f[3]]; delete G.br[f[3]]; delete G.pas[f[3]]; delete G.ench[f[3]]; G.gone.push(f[3]); if (G.nexus === f[3]) G.nexus = f[1]; G.q = G.q.filter(q => q.id !== f[3]); } }
  if (o.k === 'wait') G.passed = canFuse();
  refresh();
  nextOffer();
}

/* ---------- words ---------- */
const pct = x => `${Math.round(Math.abs(x) * 1000) / 10}%`, sign = x => x < 0 ? '−' : '+';
const WORDS = { atk: 'attack', amp: 'attack boost', all: 'all damage', size: 'spell size', dur: 'spell duration', crit: 'critical chance', critM: 'critical damage', hp: 'health', speed: 'walking speed', pick: 'pickup range', mana: 'mana gained', evade: 'dodge', heal: 'healing from life orbs', rune: 'rune time', fus: 'fused spell damage', orbs: 'mana orbs on the field', four: 'chance of a fourth choice', burst: 'chance for defeated enemies to burst', spare: 'mana when you skip a level', boxes: 'chests', killXp: 'mana from enemies', whirl: 'orbit speed', foeUp: 'normal enemy health', wake: 'health and a burst at every level', help: 'mana orbs at the start', luck: 'field items', grow: 'attack and health every 20 levels', wild: 'chance for the first spell to fire something else' };
const TIMES = { atkX: 'attack', ampX: 'attack boost', allX: 'all damage', sizeX: 'spell size', critMX: 'critical damage' };
const LESS = { cd: 'cooldowns', taken: 'damage taken', foeHp: 'enemy health', eliteHp: 'giant enemy health', slow: 'enemy speed', gear: 'item cooldowns', body: 'your size', bossHp: 'boss wave health', bigHp: 'heavy enemy health', off: 'merchant prices' };
const named = text => text.replace(/\{(\w+)\}/g, (_, id) => SPELLS[id]?.name || ITEMS[id][1]);
function say(mods, self) {
  const out = [];
  for (const [key, v] of Object.entries(mods || {})) {
    if (key === '_') { out.push(say(v)); continue; }
    if (key === 'rule') { out.push(named(RULES[v])); continue; }
    if (key === 'start') { out.push(Object.entries(v).map(([id, n]) => `+${n} ${SPELLS[id].name} level`).join(', ')); continue; }
    if (key === 'each') { const [n, m] = v; out.push(`${say(Object.fromEntries(Object.entries(m).map(([k, x]) => [k.replace('m.', 'd.'), x])))} every ${n > 1 ? n + ' levels' : 'level'}`); continue; }
    if (key === 'knack') { out.push(say(KNACKS[v][1])); continue; }
    if (key === 'pasUp') { out.push(Object.keys(v).map(id => `+1 ${PASSIVES[id][0]} level`).join(', ')); continue; }
    const [k, to] = key.split('.'), who = to ? to.split('+').map(i => SPELLS[i].name).join(', ') + ': ' : '';
    if (key === 'heal' && v < -1) out.push('life orbs no longer heal');
    else if (WORDS[k]) out.push(`${sign(v)}${pct(v)} ${WORDS[k]}`);
    else if (LESS[k]) out.push(`−${pct(v)} ${LESS[k]}`);
    else if (TIMES[k]) out.push(`${TIMES[k]} ×${v}`);
    else if (k === 'cap') out.push(`+${v} to the level limit`);
    else if (k === 'fusions') out.push(`${v} more fusion${v > 1 ? 's' : ''}`);
    else if (k === 'swaps') out.push(`swap what is in a chest, ${v} times`);
    else if (k === 'saves') out.push('one skip fewer');
    else if (k === 'purse') out.push(`${v} mana to spend at the merchant`);
    else if (k === 'relic') out.push('a star chest appears nearby');
    else if (k === 'regen') out.push(`${sign(v)}${pct(v / 100)} health a second`);
    else if (k === 'revive') out.push(`${v} extra ${v > 1 ? 'lives' : 'life'}`);
    else if (k === 'chest') out.push(`${v} chest${v > 1 ? 's' : ''} appear${v > 1 ? '' : 's'} nearby`);
    else if (k === 'learn') out.push(`${v} random spell levels`);
    else if (k === 'levels') out.push(`${v} levels at once`);
    else if (k.length === 1) out.push(who + ({ d: `${sign(v)}${pct(v)} damage`, m: `damage ×${v}`, n: `+${v} count`, N: `count ×${v}`, z: `${sign(v)}${pct(v)} size`, t: `${sign(v)}${pct(v)} duration`, c: `−${pct(v)} cooldown`, C: `cooldown ×${v}`, a: `+${v} s cooldown`, p: `passes through ${v} more`, k: `+${pct(v)} critical chance` })[k]);
  }
  const s = out.filter(Boolean).join(', ');
  return s && s[0].toUpperCase() + s.slice(1);
}
const both = (a, b) => named([a, b].filter(Boolean).join('. '));
const partName = (id, b) => id === 'overmind' ? FUSIONS.overmind[0] : id === 'third' ? 'third fusion of the night' : PASSIVES[id] ? `${PASSIVES[id][0]} ${PASSIVES[id][1]}` : `${SPELLS[id].name} (${forkOf(id, b)[0]})`;
const partState = (id, b) => ready(id, b) ? 'ready' : id === 'overmind' ? 'not fused' : id === 'third' ? `${G.fus.length} of 2 made before it` : PASSIVES[id] ? `level ${G.pas[id] || 0} of ${PASSIVES[id][1]}` : G.own[id] ? `level ${G.own[id]} of ${SPELLS[id].max}` : 'not learned';
const partPic = id => id === 'overmind' ? 'x_overM' : PASSIVES[id] ? 'x_' + id : 'i_' + id;
const setHint = id => {
  const list = Object.keys(SETS).filter(k => SETS[k][1].includes(id) && !made(k)).map(k => [SETS[k][0], owned(k) + 1, goal(k, id)]).sort((a, b) => b[1] / b[2] - a[1] / a[2]), done = list.filter(s => s[1] >= s[2]);
  return done.length ? `Completes ${done.map(s => s[0]).join(' and ')}` : list.length ? `Synergy: ${list.slice(0, 3).map(s => `${s[0]} ${s[1]} of ${s[2]}`).join(', ')}` : '';
};
function card(o) {
  const l = G.own[o.id] || 0;
  if (o.k === 'spell') { const s = SPELLS[o.id], fork = s.forks.includes(l + 1); return [`${s.name}${l ? ` ${l + 1}` : ''}`, l ? (fork ? 'Choose how it changes' : say(s.lv[l - 1], o.id)) : s.about, 'i_' + o.id, l ? '' : 'New']; }
  if (o.k === 'fork') { const [n, t, m] = forkOf(o.id, o.b); return [n, both(t, say(m, o.id)), 'i_' + o.id]; }
  if (o.k === 'ench') return [`${SPELLS[o.id].name} +${(G.ench[o.id] || 0) + 1}`, say(BONUS[o.id], o.id), 'i_' + o.id, 'Bonus level'];
  if (o.k === 'back') return ['Back', 'Choose something else instead'];
  if (o.k === 'pas') { const [n, max, a, b] = PASSIVES[o.id], p = G.pas[o.id] || 0; return [`${n} ${p + 1}`, say(p < max ? a : b), 'x_' + o.id]; }
  if (o.k === 'knk') return [KNACKS[o.id][0], say(KNACKS[o.id][1]), 'x_' + o.id];
  if (o.k === 'item' || o.k === 'buy') { const [, n, m] = ITEMS[o.id]; return [n, say(m), 'x_' + o.id, o.k === 'buy' ? o.price ? `${o.price} mana${o.sale ? ', on sale' : ''}` : 'Free' : '', setHint(o.id)]; }
  if (o.k === 'nexus') return [SPELLS[o.id].name, `+${hasSet('conflux') ? 360 : 240}% damage`, 'i_' + o.id];
  if (o.k === 'fuse') { const f = FUSIONS[o.id]; return [f[0], `${both(f[5], say(f[6], f[1]))}. ${f[3] === 'third' ? '' : `Uses up ${(SPELLS[f[3]]?.name || PASSIVES[f[3]][0])}`}`, partPic(f[1]), '', ULTS[o.id] ? suits(o.id) ? `Becomes ${ULTS[o.id][0]} at level ${ULT_AT}` : `Ultimate ${ULTS[o.id][0]} needs ${ultNeeds(o.id)}` : '']; }
  if (o.k === 'leave') return ['Walk on', `You have ${G.purse} mana to spend`];
  if (o.k === 'swap') return ['Swap these', `${G.swaps} left`];
  return o.k === 'save' ? ['Take mana', `Skip this and go back to level ${G.lvl - 1}, with ${Math.round(Math.min(1, ST.spare) * 100)}% of the mana to try again. ${G.saves} left for this level`] : ['Not yet', 'It stays among your choices at every level'];
}
const good = why => ({ ok: true, why }), bad = why => ({ ok: false, why });
const FREEZERS = ['nova', 'hail'];
const ownSpell = cls => CLASSES[cls]?.[1][0] === 'i' && CLASSES[cls][1].slice(2);
const helped = id => G.own[id] && on(id) || rule('pandora') && ['cyclone', 'meteor', 'wave'].includes(id);
const only = mods => Object.entries(mods).every(([k, v]) => k === '_' ? only(v) : k.includes('.') || k === 'rule' && (v === 'moon' || spellsIn({ rule: v }).length));
const servedBy = mods => [...spellsIn(mods), ...(mods.rule === 'moon' ? FREEZERS : [])].filter((id, i, all) => all.indexOf(id) === i);
const listed = ids => ids.map(id => SPELLS[id].name).join(', ').replace(/, ([^,]*)$/, ' and $1');
const missing = id => G.gone.includes(id) ? `${SPELLS[id].name} was used up in a fusion` : G.own[id] ? `${SPELLS[id].name} is no longer cast` : `You do not have ${SPELLS[id].name}`;
const finishes = id => Object.keys(SETS).filter(k => SETS[k][1].includes(id) && !made(k) && owned(k) + 1 >= goal(k, id)).filter(k => { const ids = spellsIn(SETS[k][2]); return !ids.length || ids.some(helped); });
const CLASHES = {
  root: () => !ST.heal && 'Life orbs no longer heal you', meat: () => !ST.heal && !rule('eye') && 'Life orbs no longer heal you',
  cyborg: () => { const list = ['root', 'meat'].filter(i => G.items.includes(i)); return list.length && !hasSet('android') && `Cancels ${list.map(i => ITEMS[i][1]).join(' and ')}`; },
  sacro: () => rule('necro') && !hasSet('cosmic') && `Never active, ${ITEMS.necro[1]} keeps your health too low`, necro: () => rule('sacro') && !hasSet('cosmic') && `Switches off ${ITEMS.sacro[1]}`,
  geom: () => rule('arcanist') && 'Your class cannot skip a level', tongue: () => !G.fus.length && 'You have no fused spell yet', pyramid: () => !ST.sets.length && 'You have no synergy yet',
  crownL: () => !G.items.some(i => rankOf(i) === 3 || rankOf(i) === 4) && 'You have no epic or special item yet',
};
const capped = () => ST.cd <= CD_FLOOR;
const atLimit = id => SPELLS[id].cd ? stats(id).cd <= CD_FLOOR * fullWait(id) + .001 : P[id].c <= CD_FLOOR;
const longWait = id => atLimit(id) || P[id].a > 3 * SPELLS[id].cd * P[id].C * P[id].c;
function modAdvice(mods) {
  if (capped() && Object.keys(mods).join() === 'cd') return bad('Cooldowns are at their limit');
  const ids = servedBy(mods), have = ids.filter(helped);
  if (have.length && Object.keys(mods).every(k => k.startsWith('c.')) && have.every(longWait)) return bad(`Barely shortens the wait of your ${listed(have)}`);
  return have.length ? good(`Boosts your ${listed(have)}`) : ids.length && only(mods) ? bad(ids.length > 1 ? `You have none of the spells it helps` : missing(ids[0])) : null;
}
function itemAdvice(id) {
  const sets = finishes(id), clash = CLASHES[id]?.();
  return sets.length ? good(`Completes ${sets.map(k => SETS[k][0]).join(' and ')}`) : clash ? bad(clash) : modAdvice(ITEMS[id][2]);
}
function fuseAdvice(f) {
  const [, main, , spent] = FUSIONS[f], mine = ownSpell(G.me?.cls), helps = id => G.items.filter(i => only(ITEMS[i][2]) && servedBy(ITEMS[i][2]).join() === id).length;
  const idle = Object.keys(G.own).filter(id => !P[id].fused && id !== spent).length;
  if (f === 'deus' && G.charges > 1) return bad('Ends all further fusions');
  if (f === 'overmind' && idle > G.fus.length) return bad(`Stops ${idle} of your spells`);
  if (f === 'photon' && rule('bishop')) return bad('Your class needs the shield charges');
  if (spent === mine) return bad('Uses up your class spell');
  if (SPELLS[spent] && helps(spent) > (SPELLS[main] ? helps(main) : 0)) return bad(`${helps(spent)} of your items only help ${SPELLS[spent].name}`);
  return ULTS[f] && suits(f) ? good('Fits your class and first item') : main === mine ? good('Strengthens your class spell') : null;
}
function spellAdvice(id, shape) {
  const mate = G.charges ? routes(id, shape).find(r => r.has === 2) : null, items = G.items.filter(i => spellsIn(ITEMS[i][2]).includes(id)).length;
  if (mate) return good(`Fuses with your ${SPELLS[mate.mate]?.name || PASSIVES[mate.mate]?.[0] || FUSIONS.overmind[0]} into ${FUSIONS[mate.f][0]}`);
  if (shape) return null;
  if (SPELLS[id] && fused('overmind') && !P[id].fused) return bad('Only fused spells are cast now');
  if (id === 'cd' && capped()) return bad('Cooldowns are at their limit');
  if (!SPELLS[id]) return id === 'fus' && !G.fus.length ? bad('You have no fused spell yet') : null;
  return ownSpell(G.me?.cls) === id ? good('Your class spell') : items ? good(`${items} of your items boost${items > 1 ? '' : 's'} it`) : null;
}
function advice(o) {
  if (o.k === 'item' || o.k === 'buy') return itemAdvice(o.id);
  if (o.k === 'knk') return modAdvice(KNACKS[o.id][1]);
  if (o.k === 'fuse') return fuseAdvice(o.id);
  if (o.k === 'fork') return spellAdvice(o.id, o.b);
  return ['spell', 'ench', 'pas', 'nexus'].includes(o.k) ? spellAdvice(o.id) : null;
}
const SIGNS = { true: 'M4 12.5L10 18L20 6', false: 'M6 6L18 18M18 6L6 18' };
function badge(tip) { const b = el('i', undefined, `badge ${tip.ok ? 'good' : 'bad'}`); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SIGNS[tip.ok]}"/></svg>`; return b; }
const tipLine = tip => el('span', `${tip.ok ? 'Good fit' : 'Not now'}: ${tip.why}`, `tip ${tip.ok ? 'good' : 'bad'}`);
const framed = (canvas, tip) => { const box = el('div', undefined, 'art'); box.append(canvas); if (tip) box.append(badge(tip)); return box; };
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text !== undefined) e.textContent = dress(text); if (cls) e.className = cls; return e; };
const TINTS = ['#ffffff', '#ffffff', '#5fb4ff', '#d08cff', '#ff6456', '#ffd21e'];
const KINDS = { spell: ['Active', '#ff9d3c'], ench: ['Active', '#ff9d3c'], pas: ['Passive', '#a5e08c'], knk: ['Special passive', '#3ddc6a'], fuse: ['Fusion', '#c994ff'] };
const chip = (text, color) => { const e = el('small', text, 'chip'); e.style.background = color; return e; };
const kindTag = k => chip(...KINDS[k]);
const SPELL_INK = { bolt: '#6fc6ff', fire: '#ff6a1e', thunder: '#ffe04a', shock: '#7fb8ff', meteor: '#ff8a2a', cyclone: '#cfdde2', energy: '#b9f02e', flame: '#ff5a1e', hail: '#9ae4ff', wave: '#3fdcd8', spirit: '#8fdcf4', sat: '#ffe07a', lava: '#ff4a1e', ray: '#ffc94a', zone: '#a9b8ff', nova: '#8fe6ff', flash: '#fff0a0', shield: '#7fd0ff', cloak: '#b79cff', circle: '#5fd0f0', purge: '#ffd98a' };
const spellInk = name => LOOK === 'ink' && SPELL_INK[name.slice(2)] || '#ffffff';
const shade = name => { const id = name.slice(2); return name[0] === 'i' ? P?.[id]?.hue || spellInk(name) : ITEMS[id] ? '#e4e0d4' : PASSIVES[id] ? '#a5e08c' : '#ffd21e'; };
const rankOf = id => ITEMS[id][0], rankTag = id => chip(TIERS[rankOf(id)], TINTS[rankOf(id)]);
const ranked = (h, id) => { h.style.color = TINTS[rankOf(id)]; h.append(rankTag(id)); return h; };
const hueOf = (id, b) => HUES[Object.keys(FORKS[id].find(g => b in g)).indexOf(b)];
const inks = {}, dyes = {};
const dye = (name, id) => { const c = P[id].hue; return c ? dyes[LOOK + name + c] ??= recolour(name, c) : ART[name]; };
function pathway(o) {
  if (!['spell', 'ench', 'pas', 'fork'].includes(o.k)) return null;
  const list = routes(o.id, o.b);
  if (!list.length) return null;
  const box = el('div', undefined, o.k === 'fork' ? 'ways full' : 'ways');
  box.append(...list.map(({ f, mate, need, has }) => {
    const chip = el('div', undefined, has ? 'has' : '');
    chip.append(pic(partPic(mate)), el('em', FUSIONS[f][0]));
    if (o.k === 'fork') chip.append(el('span', `with ${partName(mate, need)}, ${partState(mate, need)}`));
    return chip;
  }));
  return box;
}
const pic = (name, tint = shade(name)) => { const c = el('canvas'), a = inks[LOOK + name + tint] ??= skinPicture(name, tint) || inked(ART[name], name[0] === 'x' ? undefined : tint); c.width = a.width; c.height = a.height; c.getContext('2d').drawImage(a, 0, 0); return c; };
const hits = id => GO[id] || id === 'sat' || id === 'zone';
function figures(id) {
  const v = stats(id), wait = v.cd || v.tick;
  return { Damage: hits(id) && short(v.dmg * ST.atk * boost() * ST.all), Count: v.n > 1 && String(v.n), Every: wait && `${+wait.toFixed(2)} s`, Lasts: v.dur && `${+v.dur.toFixed(1)} s`, Size: hits(id) && pct(v.z) };
}
function foresee(o) {
  const id = o.k === 'fuse' ? FUSIONS[o.id][1] : o.id;
  if (!['spell', 'ench', 'fork', 'fuse'].includes(o.k) || !SPELLS[id]) return null;
  const now = G, had = G.own[id] && figures(id);
  G = { ...now, own: { ...now.own }, br: { ...now.br }, ench: { ...now.ench }, pas: { ...now.pas }, fus: [...now.fus] };
  if (o.k === 'spell') G.own[id] = (G.own[id] || 0) + 1;
  if (o.k === 'ench') G.ench[id] = (G.ench[id] || 0) + 1;
  if (o.k === 'fork') G.br[id] = [...(G.br[id] || []), o.b];
  if (o.k === 'fuse') { const spent = FUSIONS[o.id][3]; G.fus.push(o.id); G.spent += G.own[spent] || 0; for (const part of ['own', 'br', 'pas', 'ench']) delete G[part][spent]; if (G.nexus === spent) G.nexus = id; }
  recalc();
  const will = figures(id);
  G = now; recalc();
  const rows = Object.keys(will).filter(k => will[k] && (had ? had[k] !== will[k] : k !== 'Size')).map(k => [k, had && (had[k] || k === 'Count' && '1'), will[k]]);
  return rows.length ? rows : null;
}
function peek(rows) {
  const box = el('div', undefined, 'peek');
  box.append(...rows.map(([name, was, will]) => { const d = el('div'); d.append(el('em', name), el('strong', was ? `${was} → ${will}` : will)); return d; }));
  return box;
}
function showOffer(fusing = false) {
  const fusions = G.offer.opts.filter(o => o.extra).length;
  const shaping = G.offer.opts.find(o => o.k === 'fork');
  $('ptitle').textContent = dress(fusing ? 'Fusion' : shaping ? `Shape ${SPELLS[shaping.id].name}` : G.offer.title);
  $('fusions').hidden = !fusions; $('fusions').textContent = fusing ? 'Back' : `Fusion ${fusions}`;
  $('fusions').onclick = () => showOffer(!fusing);
  $('plevel').textContent = `Current level: ${G.lvl}`;
  $('pick').dataset.fuse = fusing || G.offer.opts.some(o => o.k === 'wait');
  $('cards').replaceChildren(...G.offer.opts.flatMap((o, i) => {
    if (!!o.extra !== fusing) return [];
    const [name, text, art, tag, hint] = card(o), tip = advice(o), b = el('button'), d = el('div'), h = el('b', name);
    if (o.k === 'item') ranked(h, o.id);
    if (o.k === 'buy') h.style.color = TINTS[rankOf(o.id)];
    if (tag) h.append(el('small', tag));
    if (KINDS[o.k]) h.append(kindTag(o.k));
    d.append(h);
    if (o.k === 'buy') d.append(rankTag(o.id));
    d.append(el('span', text));
    const ahead = foresee(o);
    if (ahead) d.append(peek(ahead));
    if (tip) d.append(tipLine(tip));
    if (hint && !(tip?.ok && hint === tip.why)) d.append(el('span', hint, hint[0] === 'C' ? 'syn full' : 'syn'));
    const ways = pathway(o);
    if (ways) d.append(ways);
    if (art) b.append(framed(o.k === 'fuse' ? pic(art, FUSED) : o.k === 'fork' ? pic(art, hueOf(o.id, o.b)) : pic(art), tip)); else b.className = 'plain';
    if (o.k === 'pas') b.className = 'pas';
    b.append(d);
    if (o.price > G.purse) b.disabled = true;
    b.onclick = () => take(i);
    return b;
  }));
  $('pick').dataset.shop = G.offer.opts.some(o => o.k === 'leave');
  setState('pick');
  $('pick').scrollTop = 0;
}
let part = 'stats';
const BUILD = {
  stats() {
    const rows = [
      ['Health', `${Math.ceil(G.hp)} of ${Math.round(ST.max)}`], ['Health a second', pct(ST.regen / 100)], ['Damage taken', pct(ST.taken)], ['Dodge', pct(Math.min(.6, ST.evade))],
      ['Attack', pct(ST.atk * boost() * ST.all)], ['Critical chance', pct(ST.crit)], ['Critical damage', pct(ST.critM)], ['Fused spell damage', pct(ST.fus)],
      ['Spell size', pct(ST.size)], ['Spell duration', pct(ST.dur)], ['Cooldowns', `${pct(ST.cd)}${capped() ? ', the limit' : ''}`], ['Walking speed', pct(ST.speed)], ['Pickup range', pct(ST.pick)], ['Mana gained', pct(ST.mana)],
      ['Enemies defeated', G.kills], ['Boss rounds met', G.rounds], ['Mana to spend', Math.floor(G.purse)], ['Cells', Math.floor(G.cells)], ['Difficulty', grade(opts.hard).name],
    ], list = el('dl');
    list.append(...rows.map(([name, value]) => { const d = el('div'); d.append(el('dt', name), el('dd', value)); return d; }));
    return [list];
  },
  spells() {
    const spells = Object.keys(G.own).map(id => { const f = G.fus.find(k => FUSIONS[k][1] === id), n = (G.br[id] || []).map(b => forkOf(id, b)[0]).join(', ');
      return buildRow('i_' + id, f ? up(f) ? `${ULTS[f][0]}, ultimate` : FUSIONS[f][0] : `${SPELLS[id].name} ${G.own[id]}${G.ench[id] ? ` +${G.ench[id]}` : ''}`, [n, ...Object.entries(figures(id)).filter(([, x]) => x).map(([k, x]) => `${k.toLowerCase()} ${x.replace(' ', '\u00a0')}`), SPELLS[id].cd && atLimit(id) ? 'at the cooldown limit' : ''].filter(Boolean).join(', '), null, f ? 'fuse' : 'spell'); });
    const progress = f => { const [, a, fa, b, fb] = FUSIONS[f]; return [[a, fa], [b, fb]].reduce((n, [id, s]) => n + (ready(id, s) ? 3 : G.own[id] || G.pas[id] ? 1 : 0), 0); };
    const plans = Object.keys(FUSIONS).filter(stillOpen).sort((a, b) => progress(b) - progress(a)).map(f => { const [name, a, fa, b, fb] = FUSIONS[f]; return buildRow(partPic(a), name, [[a, fa], [b, fb]].map(([id, s]) => [partName(id, s), partState(id, s)].filter(Boolean).join(', ')).join(' + ')); });
    return [...group('Spells', spells),
      ...group('Fused minds', G.fus.filter(f => !SPELLS[FUSIONS[f][1]]).map(f => buildRow(partPic(FUSIONS[f][1]), FUSIONS[f][0], FUSIONS[f][5]))),
      ...group('Passives', [...Object.keys(G.pas).map(id => buildRow('x_' + id, `${PASSIVES[id][0]} ${G.pas[id]}`, say(PASSIVES[id][2]), null, 'pas')), ...G.knk.map(id => buildRow('x_' + id, KNACKS[id][0], say(KNACKS[id][1]), null, 'knk'))]),
      ...group(`Fusions, ${G.charges ? `${G.charges} left to make` : 'none left to make'}`, plans)];
  },
  record() {
    const rows = recordRows(), total = el('dl');
    total.append(...[['Damage dealt', short(dealt())], ['Hardest hit', short(G.best)], ['Damage taken', short(G.took)], ['Enemies defeated', G.kills]].map(([name, value]) => { const d = el('div'); d.append(el('dt', name), el('dd', value)); return d; }));
    return rows.length ? [total, ...group('Damage by spell', rows)] : [el('p', 'Nothing hit yet.')];
  },
  items: () => G.items.length ? group('', G.items.map(id => buildRow('x_' + id, ITEMS[id][1], say(ITEMS[id][2]), id))) : [el('p', 'No items yet. Chests and the merchant have them.')],
  synergy() {
    const close = Object.keys(SETS).filter(k => owned(k) && !made(k)).sort((a, b) => goal(a) - owned(a) - goal(b) + owned(b));
    const needs = k => { const l = lacking(k).map(i => ITEMS[i][1]), n = goal(k) - owned(k); return n < l.length ? `${n} of ${l.join(', ')}` : l.join(' and '); };
    const rows = [...group('Active', ST.sets.map(k => buildRow('x_' + SETS[k][1][0], SETS[k][0], both(say(SETS[k][2]), SETS[k][3])))),
      ...group('Started', close.map(k => buildRow('x_' + lacking(k)[0], `${SETS[k][0]} ${owned(k)} of ${goal(k)}`, both(say(SETS[k][2]), SETS[k][3]), undefined, undefined, needs(k))))];
    return rows.length ? rows : [el('p', 'No synergies yet. Matching items start one.')];
  },
};
const SOURCES = { x_maiden: 'Bursting enemies', x_starl: 'Level up bursts' };
const sourceName = src => { const id = src.slice(2), f = src[0] === 'i' && G.fus.find(k => FUSIONS[k][1] === id); return SOURCES[src] || (f ? up(f) ? ULTS[f][0] : FUSIONS[f][0] : src[0] === 'i' ? SPELLS[id].name : src === 'cleanse' ? runeName(src) : ITEMS[id][1]); };
const dealt = () => Object.values(G.rec).reduce((n, r) => n + r.d, 0);
function recordRows(most = Infinity) {
  const all = dealt(), list = Object.entries(G.rec).filter(([, r]) => r.d > 0).sort((a, b) => b[1].d - a[1].d);
  return list.slice(0, most).map(([src, r]) => {
    const row = buildRow(src, sourceName(src), `${short(r.d)}, ${pct(r.d / all)} of all, ${short(r.d / Math.max(10, r.to - r.from))} a second, ${r.k} defeated`), bar = el('i', undefined, 'share');
    bar.style.width = `${r.d / list[0][1].d * 100}%`; row.lastChild.append(bar);
    return row;
  });
}
const buildRow = (art, name, text, item, kind, need) => { const li = el('li'), d = el('div'), h = el('b', name); if (item) ranked(h, item); if (kind) h.append(kindTag(kind)); d.append(h, el('span', text)); if (need) d.append(el('span', `Needs ${need}`, 'need')); li.append(pic(art), d); return li; };
const group = (title, rows) => { if (!rows.length) return []; const u = el('ul'); u.append(...rows); return title ? [el('h3', title), u] : [u]; };
function showBuild() {
  $('fuse').hidden = !(G.charges && canFuse().length);
  for (const b of document.querySelectorAll('#parts button')) b.setAttribute('aria-selected', b.dataset.part === part);
  $('build').replaceChildren(...BUILD[part]());
}
$('fuse').onclick = () => { G.passed = []; nextOffer(); };
/* Adds the cells collected this night that are not paid out yet. */
function bank() {
  const earned = Math.max(0, Math.floor((G.cells + G.kills / 20) * (rule('spacetime') ? 1.24 : 1)) - G.paid);
  G.paid += earned; meta.cells += earned; saveMeta();
  return earned;
}
let ended = 0;
function finish(how) {
  ended = performance.now();
  const secs = Math.floor(G.t), best = Math.max(secs, +store.get(bestKey(G.easiest)) || 0);
  store.set(bestKey(G.easiest), best);
  const earned = bank();
  $('verdict').textContent = { won: 'You survived the night', over: 'You fell', quit: 'You gave up' }[how];
  $('score').textContent = dress(`Lasted ${mmss(secs)}, reached level ${G.lvl}\nDefeated ${G.kills} enemies\nBrought back ${earned} cells\nBest on ${grade(G.easiest).name}: ${mmss(best)}`);
  $('record').replaceChildren(...group('Combat record', recordRows(6)));
  $('onward').hidden = how !== 'won';
  if (how === 'quit') G.hp = 0;
  setState(how === 'won' ? 'won' : 'over');
  beep(how === 'won' ? 500 : 300, how === 'won' ? 1100 : 60, .7, .08);
}
function setState(s) {
  state = s; document.body.dataset.s = s; stick = null; acc = 0;
  if (['play', 'pick', 'pause', 'won'].includes(s)) saveNight();
  if (s === 'over') store.set('moth-night', '');
}

let savedAt = 0;
function saveNight() { savedAt = performance.now(); store.set('moth-night', JSON.stringify({ ...G, fx: [] })); }
function savedNight() {
  try { const n = JSON.parse(store.get('moth-night')); return n?.v === 4 && n.hp > 0 && n.t > 0 ? n : null; } catch { return null; }
}
function restore(saved) {
  try { G = { ...fresh(), peak: saved.lvl, ...saved }; recalc(); power = ST.atk * boost() * ST.all; return true; }
  catch { store.set('moth-night', ''); showTitle(); return false; }
}
function resumeNight() {
  wakeAudio();
  const saved = savedNight();
  if (!saved || !restore(saved)) return;
  G.hurt = Math.max(G.hurt, 1.5);
  G.offer ? showOffer() : G.pend.length ? nextOffer() : setState('play');
}
function newNight() {
  const saved = savedNight();
  if (!saved) return begin();
  if (restore(saved)) askLeave();
}

/* ---------- preparing for the night ---------- */
let tab = 'class', back = 'title';
function spend(cost, done) { if (meta.cells < cost) return; meta.cells -= cost; done(); saveMeta(); showPrep(); }
function prepRow({ art, name, side, item, text, tip, need, more = [], chosen, choose, cost, buy, verb }) {
  const r = el('li'), d = el('div'), h = el('b', name), acts = el('div', undefined, 'acts');
  if (item) ranked(h, item);
  if (side) h.append(el('small', side));
  d.append(h, el('span', text));
  if (tip) d.append(tipLine(tip));
  if (need) more = [`Needs ${need}`, ...more];
  for (const m of more) if (m) d.append(el('span', m, 'need'));
  if (choose) { const b = el('button', chosen ? 'Chosen' : 'Choose'); b.setAttribute('aria-pressed', !!chosen); b.onclick = () => { choose(); saveMeta(); showPrep(); }; acts.append(b); }
  if (buy) { const b = el('button', `${verb}, ${cost} cells`, 'buy'); b.disabled = meta.cells < cost; b.onclick = () => spend(cost, buy); acts.append(b); }
  d.append(acts); r.append(framed(pic(art, art[0] === 'i' ? spellInk(art) : undefined), tip), d);
  if (chosen) r.className = 'chosen';
  return r;
}
const ultLine = test => { const list = Object.keys(ULTS).filter(f => test(ULTS[f])); return list.length ? `Ultimate with first item ${ITEMS[ULTS[list[0]][2]][1]}: ${list.map(f => `${ULTS[f][0]} from ${FUSIONS[f][0]}`).join(', ')}` : ''; };
const starterTip = id => { const mine = ownSpell(meta.cls); return Object.values(ULTS).some(u => u[1] === meta.cls && u[2] === id) ? good(`Opens an ultimate for ${CLASSES[meta.cls][0]}`) : mine && spellsIn(ITEMS[id][2]).includes(mine) ? good(`Boosts ${SPELLS[mine].name}, your class spell`) : null; };
const PREP = {
  class: () => Object.entries(CLASSES).map(([id, [name, art, levels]]) => { const l = classLevel(id); return prepRow({ art, name, side: `Level ${l}`, text: levels.slice(0, l).map(m => say(m)).join('\n'), more: [l < 5 && `Next: ${say(levels[l])}${l === 4 ? ', for every class' : ''}`, ultLine(u => u[1] === id)], chosen: meta.cls === id, choose: () => { meta.cls = id; }, ...(l < 5 && { verb: 'Level up', cost: CLASS_COST[l], buy: () => { meta.lv[id] = l + 1; } }) }); }),
  item: () => Object.entries(STARTERS).map(([id, m]) => { const own = meta.items.includes(id); return prepRow({ art: 'x_' + id, item: id, name: ITEMS[id][1], tip: starterTip(id), text: say(ITEMS[id][2]), more: [!own && `Unlocking adds ${say(m)} for good`, ultLine(u => u[2] === id && !u[1])], chosen: meta.item === id, ...(own ? { choose: () => { meta.item = id; } } : { verb: 'Unlock', cost: STARTER_COST, buy: () => { meta.items.push(id); } }) }); }),
  synergy: () => Object.values(SETS).map(([name, ids, m, note]) => prepRow({ art: 'x_' + ids[0], name, side: `${ids.length} items`, text: both(say(m), note), need: ids.map(i => ITEMS[i][1]).join(', ') })),
  research: () => Object.entries(RESEARCH).map(([id, [name, art, max, m]]) => { const l = meta.res[id] || 0, at = n => say(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, Array.isArray(v) ? v[n - 1] : v * n]))); return prepRow({ art, name, side: `${l} of ${max}`, text: l < max ? `${l ? `${at(l)}. ` : ''}Next: ${at(l + 1)}` : at(l), ...(l < max && { verb: 'Research', cost: researchCost(l), buy: () => { meta.res[id] = l + 1; } }) }); }),
};
function showPrep() {
  $('wallet').replaceChildren(pic('cell25'), String(meta.cells)); $('wallet').setAttribute('aria-label', dress(`${meta.cells} cells`));
  for (const b of document.querySelectorAll('#tabs button')) b.setAttribute('aria-selected', b.dataset.tab === tab);
  $('shelf').replaceChildren(...PREP[tab]());
  if (state !== 'prep') { back = state; setState('prep'); }
}

/* ---------- settings ---------- */
let from = 'title';
const onTitle = () => state === 'title' || state === 'settings' && from === 'title';
const saveOpts = () => store.set('moth-settings', JSON.stringify(opts));
function applyOpts() {
  document.body.style.setProperty('--dim', opts.pad);
  const best = +store.get(bestKey(opts.hard)) || 0;
  $('note').textContent = `${grade(opts.hard).name} night${best ? `, best ${mmss(best)}` : ''}`;
}
function applyLook(id) {
  useTheme(id, theirs); showNames(); chipKey = '';
  if (G) G.note = null;
  for (const [k, art, tint] of [['mana', 'mana1', '#7fbcff'], ['cells', 'cell1', '#1fe0b0']]) { if ($(k).previousElementSibling?.tagName === 'CANVAS') $(k).previousElementSibling.remove(); $(k).before(pic(art, tint)); }
}
function swatch(id) {
  const c = el('canvas'), g = c.getContext('2d'), t = THEMES[id], { hero, herd } = themeArt(id);
  c.width = 260; c.height = 150; g.scale(2, 2);
  g.fillStyle = t.tint; g.fillRect(0, 0, 130, 75);
  const place = (img, x, y) => g.drawImage(img, x - img.w / 2, y - img.h / 2, img.w, img.h);
  place(herd.moth[0].ink, 24, 24); place(herd.beetle[0].ink, 100, 42); place(herd.spider[0].ink, 28, 56); place(hero, 63, 38);
  return c;
}
function showSettings() {
  const choice = (chosen, act, ...inside) => { const b = el('button'); b.setAttribute('aria-pressed', chosen); b.append(...inside); b.onclick = () => { act(); saveOpts(); applyOpts(); showSettings(); }; return b; };
  $('looks').replaceChildren(...Object.keys(THEMES).map(id => choice(opts.look === id, () => { opts.look = id; applyLook(id); }, swatch(id), el('span', THEMES[id].name))));
  $('hards').replaceChildren(...HARD.map((h, i) => choice(i === TOP ? opts.hard >= TOP : opts.hard === i, () => { opts.hard = i; }, h.name)));
  $('beyond').hidden = opts.hard < TOP;
  $('beyondName').textContent = grade(opts.hard).name;
  $('harder').disabled = opts.hard >= MAX_HARD;
  for (const k of ['spells', 'pad']) { $('o-' + k).value = Math.round(opts[k] * 100); $('v-' + k).textContent = pct(opts[k]); }
  if (state !== 'settings') { from = state; setState('settings'); }
}
function closeSettings() { if (from === 'pause') showBuild(); setState(from); }
for (const k of ['spells', 'pad']) $('o-' + k).oninput = e => { opts[k] = e.target.value / 100; $('v-' + k).textContent = pct(opts[k]); saveOpts(); applyOpts(); };
function askLeave() { $('stake').textContent = dress(`You are ${mmss(G.t)} in, at level ${G.lvl}. You keep the cells you found, but the night ends here.`); setState('leave'); }
$('quit').onclick = askLeave;
$('exit').onclick = () => { saveNight(); showTitle(); };
$('continue').onclick = resumeNight;
$('stay').onclick = () => { showBuild(); setState('pause'); };
$('giveUp').onclick = () => finish('quit');
$('home').onclick = showTitle;
$('end').addEventListener('click', e => { if (e.isTrusted && performance.now() - ended < 400) e.stopPropagation(); }, true);
$('settings').onclick = $('settings2').onclick = showSettings;
$('closeSettings').onclick = closeSettings;
for (const [id, by] of [['harder', 1], ['easier', -1]]) $(id).onclick = () => { opts.hard = Math.max(0, Math.min(MAX_HARD, opts.hard + by)); saveOpts(); applyOpts(); showSettings(); };

/* ---------- install and download ---------- */
const online = /^https?:$/.test(location.protocol) && !window.claude;
/* iOS has no install prompt: the Install button there explains Add to Home Screen instead. iPadOS reports itself as a Mac with touch. */
const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
let installer = null;
if (online && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; $('install').hidden = false; });
addEventListener('appinstalled', () => { installer = null; $('install').hidden = true; });
if (ios && online && !installed) $('install').hidden = false;
$('install').onclick = async () => { if (ios) { $('iosHow').hidden = !$('iosHow').hidden; return; } if (!installer) return; installer.prompt(); await installer.userChoice; installer = null; $('install').hidden = true; };
/* Builds one HTML file with every script inside it, so the game runs from a double click with no internet. */
$('download').hidden = !online || ios || installed;
$('download').onclick = async () => {
  const b = $('download'), was = b.textContent;
  b.disabled = true; b.textContent = 'Packing...';
  try {
    const get = async f => { const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); return r.text(); };
    let page = await get('index.html');
    const names = [...page.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
    const code = await Promise.all(names.map(get));
    names.forEach((f, i) => { page = page.replace(`<script src="${f}"></script>`, () => `<script>\n${code[i].replace(/<\/script/gi, '<\\/script')}\n</script>`); });
    const icon = `data:image/svg+xml,${encodeURIComponent(await get('favicon.svg'))}`;
    page = page.replace('href="favicon.svg"', () => `href="${icon}"`).replace(/<link rel="(manifest|apple-touch-icon|canonical)"[^>]*>\n?/g, '');
    const a = el('a');
    a.href = URL.createObjectURL(new Blob([page], { type: 'text/html' }));
    a.download = 'survival-game.html';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4e4);
    b.textContent = 'Saved. Open the file to play';
  } catch { b.textContent = 'Could not pack it, try again'; }
  setTimeout(() => { b.textContent = was; b.disabled = false; }, 4000);
};

/* ---------- sound ---------- */
let audio, muted = store.get('moth-muted') === '1', lastBeep = 0;
function beep(from, to, len, vol = .05, type = 'triangle') {
  if (muted || !audio || audio.currentTime - lastBeep < .03) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = lastBeep = audio.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(audio.destination); o.start(); o.stop(t + len);
}
function wakeAudio() { try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {} }

/* ---------- drawing ---------- */
let dark;
function resize() {
  const d = Math.min(devicePixelRatio || 1, 2);
  cv.width = innerWidth * d; cv.height = innerHeight * d;
  S = Math.sqrt(cv.width * cv.height / (400 * 800)) || 1;
  W = cv.width / S; H = cv.height / S;
  dark = document.createElement('canvas');
  dark.width = Math.ceil(W / 2); dark.height = Math.ceil(H / 2);
  const g = dark.getContext('2d'), f = g.createRadialGradient(W / 4, H / 4, 40, W / 4, H / 4, Math.hypot(W, H) / 4);
  f.addColorStop(0, '#00000000'); f.addColorStop(.6, '#00000010'); f.addColorStop(1, '#00000059');
  g.fillStyle = f; g.fillRect(0, 0, W, H);
}
const put = (img, x, y, sx = 1, sy = sx) => cx.drawImage(img, x - img.w * sx / 2, y - img.h * sy / 2, img.w * sx, img.h * sy);
function spin(img, x, y, a, sx = 1, sy = 1) { cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(sx, sy); put(img, 0, 0); cx.restore(); }
const ringOf = (x, y, r, c, w) => { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.arc(x, y, Math.max(0, r), 0, TAU); cx.stroke(); };
const TINT = { bolt: '#6fc6ff', fire: '#ff6a1e', shock: '#dce8ff', energy: '#c8ff3c', flame: '#ff6a1e', wave: '#5ff0ea', spirit: '#8fdcf4', sat: '#ffe07a', ray: '#ffd97a', flash: '#ffeaa0', hail: '#9ae4ff', thunder: '#e4ecff', meteor: '#ff7a12', nova: '#8fe6ff', cyclone: '#dfe8ea' };
const TRAIL = { spark: [46, .7], shot: [64, .55], pot: [58, 1.5], pollen: [44, .8] };
const tint = id => P[id]?.hue || (AIR[LOOK]?.tint || TINT)[id] || '#ffffff';
const wash = (name, id) => dyes[LOOK + name + tint(id)] ??= dyed(ART[name], tint(id));
const slice = id => LOOK === 'ink' ? wash('sickle', id) : dye('sickle', id);
const lit = draw => { cx.globalCompositeOperation = 'lighter'; draw(); cx.globalCompositeOperation = 'source-over'; };
const trace = path => { cx.beginPath(); for (let i = 0; i < path.length; i += 2) cx.lineTo(path[i], path[i + 1]); };
function jagged(path) {
  const out = [path[0], path[1]];
  for (let i = 2; i < path.length; i += 2) {
    const [x, y, u, v] = [path[i - 2], path[i - 1], path[i], path[i + 1]], n = Math.max(1, Math.round(Math.hypot(u - x, v - y) / 8));
    for (let k = 1; k <= n; k++) { const off = k < n ? Math.sin(k * 91.7 + u * 3.1 + v * 1.7) * .32 : 0; out.push(x + (u - x) * k / n - (v - y) / n * off, y + (v - y) * k / n + (u - x) / n * off); }
  }
  return out;
}
function spark(path, id, q = 1) {
  if (AIR[LOOK]) { trace(path); return cord(cx, tint(id), 2.6 * q); }
  cx.lineJoin = cx.lineCap = 'round'; path = jagged(path);
  lit(() => { cx.strokeStyle = tint(id) + '1c'; cx.lineWidth = 9 * q; trace(path); cx.stroke(); });
  cx.strokeStyle = tint(id); cx.lineWidth = 2.6 * q; cx.stroke();
  cx.lineWidth = q; cx.beginPath();
  for (let i = 6; i < path.length - 4; i += 18) { const n = Math.sin(path[i] * 12.9 + path[i + 1]) * 13, m = Math.cos(path[i + 1] * 7.3) * 13; cx.moveTo(path[i], path[i + 1]); cx.lineTo(path[i] + n, path[i + 1] + m); cx.lineTo(path[i] + n * 1.3 + m * .7, path[i + 1] + m * 1.3 - n * .5); }
  cx.stroke();
  cx.strokeStyle = '#ffffff'; cx.lineWidth = 1.7 * q; trace(path); cx.stroke();
}
function beam(r) {
  const blade = r.look === 'blade', k = blade ? Math.min(1, r.t / r.life * 1.6) : Math.min(1, r.t / r.life * 2.5) * (1 + Math.sin(G.t * 50 + r.a) * .08);
  cx.save(); cx.translate(r.x, r.y); cx.rotate(r.a);
  const lens = w => { cx.beginPath(); if (blade) { cx.moveTo(0, 0); cx.quadraticCurveTo(r.len * .6, -w * 1.5, r.len, 0); cx.quadraticCurveTo(r.len * .6, w * .5, 0, 0); } else { cx.moveTo(0, 0); cx.lineTo(16, -w / 2); cx.lineTo(r.len, -w / 2); cx.lineTo(r.len, w / 2); cx.lineTo(16, w / 2); } cx.closePath(); cx.fill(); };
  if (AIR[LOOK]) { paintBeam(cx, tint(r.id), r.w * k, r.len, G.t, (w, shape) => { if (!shape) return lens(w); const p = new Path2D(); p.rect(0, -w / 2, r.len, w); return p; }); cx.restore(); return; }
  lit(() => { cx.fillStyle = tint(r.id) + '38'; lens(r.w * 3.4 * k); cx.fillStyle = tint(r.id) + '60'; lens(r.w * 2.2 * k); });
  cx.fillStyle = tint(r.id); lens(r.w * 1.1 * k);
  cx.fillStyle = '#ffffff'; lens(r.w * .5 * k);
  if (!blade) lit(() => put(wash('mote', r.id), 0, 0, r.w * .34 * k));
  cx.restore();
}
const LOOKS = { fire: ['blast', .42], star: ['blast', .42], gas: ['gasBurst', .42], pollen: ['gasBurst', .42], hail: ['frostBurst', .42], frost: ['rime', .45], pulse: ['rime', .45], bolt: ['burst', .42], white: ['burst', .42] };

const PRIZES = ['black', 'relic', 'chest', 'shop', 'fruit', 'ward', 'frenzy', 'greed', 'cleanse', 'curse'], MOST_ARROWS = 7;
function drawGround() {
  const at = G.t / 144, n = Math.floor(at), next = Math.max(0, (at - n) * 144 - 140) / 4;
  for (const [i, a] of [[n, 1], [n + 1, next]]) if (a) { cx.globalAlpha = a; cx.fillStyle = GROUNDS[i % GROUNDS.length]; cx.fillRect(G.x - W / 2 - 20, G.y - H / 2 - 20, W + 40, H + 40); }
  cx.globalAlpha = 1;
}
const zig = (x, y, n, w) => { cx.beginPath(); for (let j = 0; j <= n; j++) cx.lineTo(x + (j < n ? Math.sin(j * 127.1 + Math.round(x) * 3.7) * w : 0), y - (n - j) * 34); };
function crackle(x, y, r, T, seed = 0) {
  const hue = P.zone.hue || AIR[LOOK]?.tint.zone || '#f4f4f0', beat = Math.floor(T * (calm ? 3 : 12)), R = seeded(beat * 31 + seed);
  const bolt = (list, w) => { cx.beginPath(); for (const p of list) cx.lineTo(...p); cord(cx, hue, w); };
  const at = (a, d) => [x + Math.cos(a) * d, y + Math.sin(a) * d];
  cx.lineJoin = 'round';
  if (!AIR[LOOK]) {
    cx.lineCap = 'butt';
    for (const [w, dash, wild] of [[1.7, [9, 2, 3, 3], .1], [.9, [2, 4, 6, 5], .2]]) {
      cx.strokeStyle = hue; cx.lineWidth = w; cx.setLineDash(dash); cx.lineDashOffset = beat * 5; cx.beginPath();
      for (let i = 0, n = Math.round(r * .9); i < n; i++) cx.lineTo(...at(i / n * TAU, r * (1 - wild / 2 + R() * wild)));
      cx.closePath(); cx.stroke();
    }
    cx.setLineDash([]); cx.lineCap = 'round';
    return;
  }
  const f = cx.createRadialGradient(x, y, r * .3, x, y, r);
  f.addColorStop(0, hue + '00'); f.addColorStop(1, hue + '38');
  dot(cx, f, x, y, r);
  const steps = Math.max(30, Math.min(64, Math.round(r / 3.5))), edge = Array.from({ length: steps }, (_, i) => at(i / steps * TAU, r * (.93 + R() * .1)));
  bolt([...edge, edge[0]], 1.5);
  for (let k = 0; k < 5; k++) {
    let a = k / 5 * TAU + R() * 1.1;
    const path = [];
    for (let d = r; d > r * .38; d -= r * .11) { path.push(at(a, d)); a += (R() - .5) * .42; }
    bolt(path, 1.2);
  }
}
function drawPad(k) {
  const ox = (stick?.ox ?? innerWidth / 2) * k, oy = (stick?.oy ?? innerHeight - 118) * k, R = PAD * k;
  const dx = stick ? (stick.x - stick.ox) * k : 0, dy = stick ? (stick.y - stick.oy) * k : 0, m = Math.max(1, Math.hypot(dx, dy) / R);
  cx.save();
  cx.setTransform(S, 0, 0, S, 0, 0);
  cx.globalAlpha = stick ? Math.min(1, opts.pad * 1.7) : opts.pad;
  dot(cx, '#00000048', ox, oy, R);
  cx.strokeStyle = '#ffffff70'; cx.lineWidth = 2; cx.beginPath(); cx.arc(ox, oy, R, 0, TAU); cx.stroke();
  for (let q = 0; q < 4; q++) { cx.save(); cx.translate(ox, oy); cx.rotate(q * TAU / 4); cx.translate(R - 10 * k, 0); cx.scale(k, k); fill(cx, '#ffffffb0', 'M5 0L-4-6L-4 6z'); cx.restore(); }
  dot(cx, '#ffffffc8', ox + dx / m, oy + dy / m, 25 * k);
  cx.restore();
}
function drawFoe(e, T) {
  const herd = HERD[e.kind], F = e.stop > 0 ? 0 : T, beat = Math.sin(F * 8 + e.p * 5) * .07, look = (e.big > 1.6 && herd.big || herd[Math.floor(Math.abs(e.p) * 7) % herd.length])[e.flash > 0 ? 'hit' : e.ice ? 'ice' : 'ink'];
  dot(cx, '#00000038', e.x, e.y + look.low * e.big, e.r * .85, 4 * e.big);
  if (e.elite || e.boss) dot(cx, DANGER + (e.boss ? '40' : '30'), e.x, e.y, e.r * 1.9);
  if (e.warn > 0) {
    const act = ATTACKS[e.kind], left = e.warn / act.warn;
    if (act.aim) { cx.strokeStyle = '#ff2a1a80'; cx.lineWidth = e.kind === 'beetle' ? e.r * 1.6 : 6; cx.lineCap = 'butt'; cx.beginPath(); cx.moveTo(e.x, e.y); cx.lineTo(e.x + Math.cos(e.dir) * 340 * (1 - left), e.y + Math.sin(e.dir) * 340 * (1 - left)); cx.stroke(); }
    ringOf(e.x, e.y, e.r * (1.1 + left), '#ff2a1a', 4);
  }
  put(look, e.x, e.y, (1 + beat) * e.big * (THEME.turn?.includes(e.kind) && e.x > G.x ? -1 : 1), (1 - beat) * e.big);
  if ((e.elite || e.boss) && e.max) { const w = e.r * 2; cx.fillStyle = '#000000'; cx.fillRect(e.x - w / 2, e.y - e.r * 1.5 - 4, w, 5); cx.fillStyle = '#ff2a1a'; cx.fillRect(e.x - w / 2 + 1, e.y - e.r * 1.5 - 3, (w - 2) * Math.max(0, e.hp / e.max), 3); }
}
let veil = 1;
const fade = v => { cx.globalAlpha = veil = v; };
let placed = [];
function edgeMark(m, color, img, foe) {
  const u = W / innerWidth, dx = m.x - G.x, dy = m.y - G.y, side = W / 2 - 30, high = H / 2 - (G.foes.some(e => e.boss) ? 200 : 150) * u, low = H / 2 - 32;
  const k = Math.min(side / Math.abs(dx || 1), (dy < 0 ? high : low) / Math.abs(dy || 1));
  if (k >= 1 || Math.abs(dx) < W / 2 - 8 && dy < H / 2 - 8 && dy > 60 * u - H / 2) return false;
  let x = dx * k, y = dy * k;
  const flat = Math.abs(Math.abs(x) - side) > 1;
  for (let i = 1; i < 12 && placed.some(p => Math.hypot(p[0] - x, p[1] - y) < 39); i++) { const off = Math.ceil(i / 2) * 40 * (i % 2 ? 1 : -1); if (flat) x = Math.max(-side, Math.min(side, dx * k + off)); else y = Math.max(-high, Math.min(low, dy * k + off)); }
  placed.push([x, y]);
  cx.save(); cx.translate(G.x + x, G.y + y); cx.lineJoin = 'round';
  const a = Math.atan2(dy - y, dx - x), tip = 'M29 0L14-12L14 12z', plate = foe ? 'M0-20L20 0L0 20L-20 0z' : 'M0-17A17 17 0 1 1-.1-17z';
  cx.rotate(a); line(cx, SHADE, 4, tip); fill(cx, color, tip); cx.rotate(-a);
  line(cx, SHADE, 5, plate); fill(cx, '#0c1220e8', plate); line(cx, color, 2.2, plate);
  cx.clip(new Path2D(plate)); put(img, 0, 0, (foe ? 27 : 38) / Math.max(img.w, img.h));
  cx.restore();
  return true;
}
function arrows() {
  placed = [];
  for (const e of G.foes) if (e.boss) edgeMark(e, DANGER, HERD[e.kind][0].ink, 1);
  const far = m => (m.x - G.x) ** 2 + (m.y - G.y) ** 2, best = [];
  for (const k of G.hp < ST.max * .5 ? ['life', ...PRIZES] : PRIZES) best.push(...G.drops.filter(m => m.k === k).sort((a, b) => far(a) - far(b)).map(m => [k, m]));
  const shown = {};
  let left = MOST_ARROWS;
  for (const [k, m] of best) if (left && (shown[k] || 0) < (k === 'chest' ? 2 : 1) && edgeMark(m, FRIEND, ART[k])) { shown[k] = (shown[k] || 0) + 1; left--; }
}
const heroView = () => Math.abs(Math.cos(G.ang)) > .5 ? 'side' : Math.sin(G.ang) < 0 ? 'back' : 'front';
let scene;
function drawScene(T) {
  const top = ($('continue').hidden ? $('play') : $('continue')).getBoundingClientRect().top, floor = Math.round(top ? Math.min(.6, top / innerHeight - .025) * H : scene?.floor ?? H * .6);
  if (scene?.w !== W || scene.h !== H || scene.floor !== floor) scene = THEME.scene(W, H, floor);
  put(scene, W / 2, H / 2);
  const crowd = Math.round(W / 26);
  for (let i = 0; i < crowd; i++) {
    const x = (i + .5) / crowd * W, off = Math.abs(x - W / 2), herd = HERD[i % 5 === 3 ? 'wasp' : 'moth'];
    if (off > 58) put(herd[i % herd.length].ink, x, scene.hill(x) - 7 + i * 7 % 9 + (calm ? 0 : Math.sin(T * 2 + i) * 1.5), .8 + i * 3 % 5 * .14);
  }
  put(ART.views.side, W / 2, scene.hill(W / 2) - 27, 1.6);
}
function draw(now) {
  veil = 1;
  const T = onTitle() ? now / 1000 : G.t, play = state === 'play', jolt = calm || !play ? 0 : G.shake * 18;
  cx.setTransform(S, 0, 0, S, 0, 0);
  cx.globalAlpha = veil; cx.fillStyle = '#000000'; cx.fillRect(0, 0, W, H);
  if (onTitle() && THEME.scene) return drawScene(T);
  cx.translate(W / 2 - G.x + rand(-jolt, jolt), H / 2 - G.y + rand(-jolt, jolt));
  drawGround();
  put(ART.halo, G.x, G.y + 4, 1.15 + Math.sin(T * 5) * .02);

  fade(opts.spells);
  if (rule('excal') && !onTitle()) ringOf(G.x, G.y, auraSize(), '#fff2a8a0', 2);
  if (ringOn()) spin(dye('sigil', 'circle'), G.x, G.y, T * .25, .62 + Math.sin(T * 3) * .015, .62 + Math.sin(T * 3) * .015);
  if (on('zone') && fused('calibrate')) hums().forEach(([x, y, r], k) => crackle(x, y, r, T, k * 7));
  else if (on('zone') && !resting()) crackle(G.x, G.y, 62 * stats('zone').z, T);
  for (const z of G.zones) {
    cx.globalAlpha = veil * Math.min(1, z.t * 1.5) * .85;
    if (z.look === 'dust') { spin(dye('dust', z.id), z.x, z.y, T * 9, z.r / 36, z.r / 36); spin(dye('dust', z.id), z.x, z.y - z.r * .12, T * 14 + 1, z.r / 58, z.r / 58); }
    else put(dye('pool', z.id), z.x, z.y, z.r / 36 * (1 + Math.sin(T * 9 + z.x) * .04), z.r / 36 * .85);
  }
  cx.globalAlpha = veil;
  fade(1);
  for (const m of G.drops) if (PRIZES.includes(m.k)) { dot(cx, FRIEND + '22', m.x, m.y, 26); ringOf(m.x, m.y, 26 + (calm ? 0 : Math.sin(T * 3 + m.x) * 2), FRIEND + 'b0', 1.6); }
  for (const m of G.drops) put(ART[m.k === 'mana' || m.k === 'cell' ? m.k + m.v : m.k], m.x, m.y + Math.sin(T * 4 + m.x) * 2, m.k in { ward: 1, frenzy: 1, greed: 1, cleanse: 1, curse: 1 } ? 1.1 + Math.sin(T * 5) * .12 : 1);
  fade(opts.spells);
  for (const b of G.booms) if (b.wait > 0 && (b.look === 'star' || b.look === 'hail')) {
    dot(cx, '#00000040', b.x, b.y, b.r * .8, b.r * .5);
    const h = b.wait * 520; if (b.look === 'star') { const z = b.r / 22, x = b.x + h * .35, y = b.y - h; lit(() => spin(wash('streak', b.id), x + z * 11, y - z * 32, 1.906, z * .95, z * 1.9)); spin(dye('star', b.id), x, y, T * 6, z * .8, z * .8); }
    else { const z = Math.max(.7, b.r / 28); lit(() => spin(wash('streak', b.id), b.x, b.y - h - 24 * z, TAU / 4, z * .7, z * .6)); put(dye('hailstone', b.id), b.x, b.y - h, z); }
  }
  fade(1);
  for (const e of G.foes) if (Math.abs(e.x - G.x) < W / 2 + 70 && Math.abs(e.y - G.y) < H / 2 + 70) drawFoe(e, T);

  if (br('bolt', 'twins')) { cx.globalAlpha = veil * .5; for (const [x, y] of twins()) put(ART.keeper, x, y, .7); }
  cx.globalAlpha = G.cl > 0 ? .4 : play && G.hurt > 0 && Math.floor(G.hurt * 16) % 2 ? .45 : 1;
  dot(cx, '#00000040', G.x, G.y + 21, 11, 3.5);
  const bob = G.y + Math.abs(Math.sin(G.walk)) * -3 + Math.sin(T * 2.4) * .8, view = heroView();
  if (ART.views) spin(ART.views[view], G.x, bob, Math.sin(G.walk) * .07 + (view === 'side' && (G.dx || G.dy) ? G.face * .08 : 0), view === 'side' ? G.face : 1);
  else spin(ART.keeper, G.x, bob, G.ang + TAU / 4);
  cx.globalAlpha = veil * .6;
  for (const b of G.booms) if (b.ghost && b.wait < .35) put(ART.keeper, b.x, b.y);
  cx.globalAlpha = veil;
  fade(opts.spells);
  if (G.ward > 0) ringOf(G.x, G.y, 34, '#ffffffc0', 2);
  for (let k = 0; k < G.sh; k++) if (AIR[LOOK]) { cx.beginPath(); cx.arc(G.x, G.y, 28 + k * 6, T * .6, T * .6 + TAU); cord(cx, tint('shield'), 1.3); } else ringOf(G.x, G.y, 28 + k * 4, (P.shield.hue || '#8fe6ff') + 'c0', 1.6);
  fade(1);
  if (!onTitle()) {
    const bar = (y, h, part, c) => { cx.fillStyle = c; cx.fillRect(G.x - 15, y, 30 * Math.max(0, Math.min(1, part)), h); };
    bar(G.y + 28, 4, 1, '#000000'); bar(G.y + 28, 4, G.hp / ST.max, G.hp < ST.max * .35 ? DANGER : FRIEND); if (G.extra > 0) bar(G.y + 33, 3, G.extra / ST.max, '#ffffff');
  }
  fade(opts.spells);
  if (on('spirit')) for (const [x, y] of flies()) put(dye('flies', 'spirit'), x, y, .8);
  if (on('sat')) for (const [x, y, r, , cold] of moons()) { const d = Math.hypot(x - G.x, y - G.y), a0 = Math.atan2(y - G.y, x - G.x); lit(() => { for (let k = 1; k < 5; k++) { cx.globalAlpha = veil * .3 - k * .055; put(wash('mote', 'sat'), G.x + Math.cos(a0 - k * .11) * d, G.y + Math.sin(a0 - k * .11) * d, r / 6 * (1 - k * .13)); } cx.globalAlpha = veil; }); if (fused('soul')) spin(dye('shot', 'sat'), x, y, Math.atan2(y - G.y, x - G.x) + 1.2, r / 7, r / 5); else put(dye('paper', 'sat'), x, y, r / 14); if (cold) dot(cx, '#8fe6ff60', x, y, r); }

  for (const s of G.shots) {
    if (Math.abs(s.x - G.x) > W / 2 + 90 || Math.abs(s.y - G.y) > H / 2 + 90) continue;
    if (s.jag) spark(s.jag, s.id);
    else if (s.wide) { const z = s.wide / 42; lit(() => { cx.globalAlpha = veil * .35; spin(slice(s.id), s.x - Math.cos(s.a) * 30, s.y - Math.sin(s.a) * 30, s.a, 1.5, z * .9); cx.globalAlpha = veil; }); if (!s.only) spin(slice(s.id), s.x, s.y, s.a, 1.2, z); if (s.core) spin(slice(s.id), s.x + 5, s.y, s.a, 1.2, z * Math.max(.25, s.core)); }
    else {
      const tail = G.shots.length < 220 && TRAIL[s.img], z = s.z || 1;
      if (tail) { const a = Math.atan2(s.vy, s.vx), long = tail[0] * z / 80; lit(() => spin(wash('streak', s.id), s.x - Math.cos(a) * 34 * long, s.y - Math.sin(a) * 34 * long, a, long, tail[1] * z)); }
      if (s.img === 'puff') cx.globalAlpha = veil * Math.min(1, s.t * 3); spin(dye(s.img, s.id), s.x, s.y, s.img === 'spark' ? T * 14 : s.spin ? T * s.spin : s.fol ? 0 : s.a, (s.z || 1) * (s.thin || 1), s.z || 1); cx.globalAlpha = veil; }
  }
  cx.lineCap = 'round';
  for (const r of G.rays) {
    beam(r);
  }

  fade(1);
  for (const s of G.thorns) put(ART.thorn, s.x, s.y, 1 + Math.sin(T * 9 + s.x) * .06);

  const dawn = G.won ? 0 : Math.max(0, (G.t - RUN + 45) / 45);
  cx.save(); cx.setTransform(S, 0, 0, S, 0, 0);
  cx.globalAlpha = 1 - dawn * .9; cx.drawImage(dark, 0, 0, W, H);
  if (dawn) { cx.globalAlpha = veil * dawn * .22; cx.fillStyle = '#ffe2b0'; cx.fillRect(0, 0, W, H); }
  if (G.frenzy > 0) { cx.globalAlpha = veil * .14; cx.fillStyle = '#ff1a0a'; cx.fillRect(0, 0, W, H); }
  if (G.white > 0) { cx.globalAlpha = veil * Math.min(.55, G.white * (calm ? .4 : 1.1)); cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, W, H); }
  cx.restore();

  cx.textAlign = 'center';
  for (const f of G.fx) {
    const q = f.t / f.life;
    veil = f.k === 'num' || f.k === 'dust' ? 1 : opts.spells;
    cx.globalAlpha = veil * Math.min(1, q * 1.6);
    if (f.k === 'num') { cx.font = `${f.c ? 19 : 14}px ${THEME.font}`; cx.lineWidth = 3; cx.strokeStyle = '#000000b0'; cx.fillStyle = f.c ? '#ffd21e' : '#ffffff'; cx.strokeText(f.n, f.x, f.y - (1 - q) * 16); cx.fillText(f.n, f.x, f.y - (1 - q) * 16); }
    else if (f.k === 'dust') { cx.strokeStyle = '#ffffff'; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * .11, f.y - f.vy * .11); cx.stroke(); }
    else if (f.k === 'arc') spark(f.path, f.id, q);
    else if (f.k === 'slash') { cx.globalAlpha = veil * Math.min(1, q * 1.5); const z = f.r / 40; spin(slice(f.id), f.x, f.y, f.a + (1 - q) * 1.1, z, z * 1.15); }
    else {
      const [name, part] = LOOKS[f.k], img = f.id ? dye(name, f.id) : ART[name], k = f.r * (1 - q * q * .5) / (img.w * part);
      cx.globalAlpha = veil * Math.min(1, q * 1.2);
      if (name === 'blast') { spin(img, f.x, f.y, f.x, k, k); if (!calm) lit(() => ringOf(f.x, f.y, f.r * (1.15 - q * q * .8), tint(f.id) + '90', 5 * q)); } else put(img, f.x, f.y, k);
      if (f.k === 'bolt' && AIR[LOOK]) { zig(f.x, f.y, 14, 13); cord(cx, tint(f.id), 1.5 + 3.5 * q); }
      else if (f.k === 'bolt') spark(Array.from({ length: 15 }, (_, j) => [f.x + (j < 14 ? Math.sin(j * 127.1 + Math.round(f.x) * 3.7) * 15 : 0), f.y - (14 - j) * 34]).flat(), f.id, .5 + q);
    }
  }
  fade(1);
  if (state === 'play') arrows();
  if (state === 'play' && (stick || coarse.matches)) drawPad(W / innerWidth);
}
const GEAR = ['potion', 'force', 'leaf', 'meat', 'holy', 'pandora', 'push', 'stop', 'spear', 'desp', 'bell', 'circuit', 'roster'];
const COUNT = { bell: () => G.orbs, circuit: () => G.stack, roster: () => G.list };
const LIVE = { cloak: () => G.cl > 0, circle: ringOn, desp: () => G.hour > 0, force: () => G.ward > 0, roster: () => G.list > 0 };
let chips = {}, chipKey = '';
function gauges() {
  const list = Object.keys(G.own).filter(on).map(id => ({ id, art: 'i_' + id, left: SPELLS[id].cd && !(id === 'shield' && G.sh >= shieldMax()) && !(id === 'circle' && fused('perpetual')) ? G.cd[id] || 0 : 0, n: id === 'shield' && !fused('photon') ? G.sh : undefined }));
  for (const k of GEAR) if (rule(k)) list.push({ id: k, art: 'x_' + Object.keys(ITEMS).find(i => ITEMS[i][2].rule === k), left: ((k === 'force' ? G.cd.force : G.cd['r' + k]) || 0) - G.t, n: COUNT[k]?.() });
  if (ST.revive > G.lives) list.push({ id: 'lives', art: 'x_heart', left: 0, n: ST.revive - G.lives });
  const key = list.map(c => c.id + shade(c.art)).join();
  if (key !== chipKey) {
    chipKey = key; chips = {};
    $('gauges').replaceChildren(...list.map(c => { const box = el('div'), b = el('b'); box.append(pic(c.art), el('i'), b); chips[c.id] = { box, b, full: 0, last: 0, part: -1 }; return box; }));
  }
  for (const { id, left, n } of list) {
    const c = chips[id];
    if (left > c.last + .02) c.full = left;
    c.last = Math.max(0, left);
    const part = c.full ? Math.round(c.last / c.full * 50) / 50 : 0;
    if (part !== c.part) c.box.style.setProperty('--left', c.part = part);
    if (n !== c.n) c.b.textContent = (c.n = n) ?? '';
    c.box.classList.toggle('live', !!LIVE[id]?.());
  }
  $('mana').textContent = Math.floor(G.purse); $('cells').textContent = Math.floor(G.cells);
}
function bossBar() {
  const list = G.foes.filter(e => e.boss && e.hp > 0), sum = k => list.reduce((n, e) => n + e[k], 0);
  $('boss').hidden = !list.length;
  if (!list.length) return;
  $('bossName').textContent = [...new Set(list.map(e => THEME.bosses[e.kind]))].join(' and ');
  $('bossHp').style.width = sum('hp') / sum('max') * 100 + '%';
}
function hud() {
  bossBar();
  if (state === 'play' || state === 'pick') gauges();
  $('clock').textContent = mmss(G.t);
  $('lvl').textContent = `Level ${G.lvl}${G.lvl >= topLevel() ? ' max' : ''}`;
  $('notice').textContent = G.note && G.t < G.note.t ? dress(G.note.text) : '';
  $('xp').firstElementChild.style.width = Math.min(100, G.xp / need(G.lvl) * 100) + '%';
}

/* ---------- input and loop ---------- */
function steer() {
  let x = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0), y = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  if (stick) { x = (stick.x - stick.ox) / PAD * 1.4; y = (stick.y - stick.oy) / PAD * 1.4; if (Math.hypot(x, y) < .15) x = y = 0; }
  const m = Math.max(1, Math.hypot(x, y));
  G.dx = x / m; G.dy = y / m;
}
function frame(now) {
  requestAnimationFrame(frame);
  acc += Math.min(.05, (now - last) / 1000) * (rule('spacetime') ? 1.24 : 1); last = now;
  while (acc >= DT) { acc -= DT; if (state === 'play') { steer(); step(DT); } }
  if (state === 'play' && now - savedAt > SAVE_EVERY * 1000) saveNight();
  draw(now); hud();
}
const pause = () => { if (state === 'play') { showBuild(); setState('pause'); } };
function begin() {
  wakeAudio();
  G = fresh();
  const lvl = classLevel(meta.cls);
  G.me = { cls: meta.cls, lvl, item: meta.item, full: Object.keys(CLASSES).filter(c => classLevel(c) === 5), items: [...meta.items], res: { ...meta.res } };
  recalc();
  for (const m of CLASSES[meta.cls][2].slice(0, Math.min(4, lvl))) {
    for (const [id, n] of Object.entries(m.start || {})) for (let i = 0; i < n; i++) levelSpell(id);
    for (const id in m.pasUp || {}) G.pas[id] = (G.pas[id] || 0) + 1;
    if (m.knack) G.knk.push(m.knack);
    if (m.levels) perks({ levels: m.levels });
  }
  getItem(meta.item);
  for (let i = 0; i < 100 * ST.help; i++) strew('mana', 60, 400, 1);
  refresh();
  G.hp = top();
  setState('play');
}

const grab = e => {
  if (state !== 'play' || stick) return;
  try { cv.setPointerCapture(e.pointerId); } catch {}
  stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, x: e.clientX, y: e.clientY };
};
cv.addEventListener('pointerdown', grab);
cv.addEventListener('pointermove', e => {
  if (!stick && e.pointerType === 'touch') grab(e);
  if (stick?.id !== e.pointerId) return;
  stick.x = e.clientX; stick.y = e.clientY;
  const dx = stick.x - stick.ox, dy = stick.y - stick.oy, over = 1 - PAD / Math.hypot(dx, dy);
  if (over > 0) { stick.ox += dx * over; stick.oy += dy * over; }
});
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, e => { if (stick?.id === e.pointerId) stick = null; });
cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (k.startsWith('arrow') && state === 'play') e.preventDefault();
  if (state === 'pick' && '12345'.includes(k)) take(k - 1);
  if (k === 'escape' && state === 'settings') closeSettings();
  else if (k === 'escape' && state === 'leave') $('stay').onclick();
  else if (k === 'escape' || k === 'p') state === 'pause' ? setState('play') : pause();
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
addEventListener('pagehide', pause);
addEventListener('resize', resize);
$('play').onclick = newNight;
$('again').onclick = begin;
$('settings3').onclick = showSettings;
$('hold').onclick = pause;
$('prepare').onclick = $('prepare2').onclick = showPrep;
$('done').onclick = () => setState(back);
for (const b of document.querySelectorAll('#parts button')) b.onclick = () => { part = b.dataset.part; showBuild(); $('pause').scrollTop = 0; };
for (const b of document.querySelectorAll('#tabs button')) b.onclick = () => { tab = b.dataset.tab; showPrep(); $('prep').scrollTop = 0; };
$('resume').onclick = $('onward').onclick = () => { wakeAudio(); G.pend.length ? nextOffer() : setState('play'); };
const showNames = () => { $('naming').hidden = !canRename || LOOK !== 'ink'; for (const b of document.querySelectorAll('#names button')) b.setAttribute('aria-pressed', theirs === (b.dataset.names === '1')); };
for (const b of document.querySelectorAll('#names button')) b.onclick = () => { theirs = b.dataset.names === '1'; store.set('moth-names', b.dataset.names); applyLook(opts.look); };
const showMute = () => { $('waves').style.display = muted ? 'none' : ''; };
$('mute').onclick = () => { muted = !muted; store.set('moth-muted', muted ? '1' : '0'); showMute(); wakeAudio(); };

function showTitle() {
  G = fresh(); recalc(); applyOpts();
  const cast = ['moth', 'moth', 'dragon', 'moth', 'beetle', 'spider', 'wasp'];
  for (let i = 0; i < 16; i++) { const a = -.35 + (i * .618 % 1) * (Math.PI + .7), d = 85 + i * 12, kind = cast[i % 7]; G.foes.push({ kind, x: Math.cos(a) * d * .75, y: Math.sin(a) * d, r: FOES[kind].r, big: 1, stop: 0, flash: 0, p: i }); }
  const saved = savedNight();
  $('continue').hidden = !saved;
  if (saved) $('continue').textContent = `Resume, ${mmss(saved.t)}, level ${saved.lvl}`;
  $('play').textContent = saved ? 'New night' : 'Start';
  $('play').classList.toggle('quiet', !!saved);
  setState('title');
}
function start(saved) {
  resize(); showMute(); showNames();
  applyLook(opts.look); applyOpts();
  if (saved?.v === 3) { saved.v = 4; saved.charges += OLD_FUSE_LEVELS.filter(l => l > saved.lvl).length; }
  if (saved?.v === 4 && saved.hp > 0 && saved.t > 0) { if (restore(saved)) { if (G.offer) showOffer(); else { showBuild(); setState('pause'); } } }
  else showTitle();
  requestAnimationFrame(t => { last = t; frame(t); });
}
window.moth = { get G() { return G; }, get P() { return P; }, get ST() { return ST; }, get state() { return state; }, step, take, begin, recalc, stats, meta, showPrep, canFuse, card, rule, getItem, routes, stillOpen, made, showBuild, nextOffer, opts, showSettings, useTheme: applyLook, HARD, grade, pic, advice, showTitle, showOffer, foresee, get placed() { return placed; } };
const hot = window.claude?.hot;
hot?.snapshot?.(() => state === 'title' ? {} : G);
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
