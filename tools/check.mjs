// npm test: syntax, physics sanity, fair draws, and that every value claim in the shop is true.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as D from '../src/data.js';
import budget from '../src/budget.js';
import { level, worldOf, COUNT } from '../src/levels.js';
import { WORLDS, SIZE } from '../src/worlds.js';
import { Run, play } from '../src/run.js';
import { W, H, R, TOP, WILD, BOMB } from '../src/sim.js';

const src = new URL('../src/', import.meta.url);
for (const f of readdirSync(src)) execFileSync(process.execPath, ['--check', fileURLToPath(new URL(f, src))]);

// Shop claims
const per = p => p.coins / p.price;
D.PACKS.reduce((a, b) => { assert(per(b) > per(a), `${b.name} must be better value than ${a.name}`); return b; });
assert(D.PIGGY.min * D.RATE > D.PIGGY.price, 'the piggy bank must beat the smallest pack from its minimum');
assert(D.STARTER.coins * D.RATE > D.STARTER.price, 'the starter pack must beat its parts');
for (const k of [D.CONTINUE, D.LIVES]) assert((k.coins ?? k.refill) <= D.PACKS[0].coins, 'the smallest pack must cover a continue and a refill');
assert(Math.max(...D.SKINS.map(s => s.coins)) <= D.PACKS.at(-1).coins);
assert.equal(D.SEASON.length, 20);

// Every world has its own feel, and levels past 60 keep cycling through worlds
assert.equal(COUNT, WORLDS.length * SIZE);
assert.equal(new Set(WORLDS.map(w => JSON.stringify({ ...w, name: 0, beast: 0, pest: 0, note: 0 }))).size, WORLDS.length);
for (let n = 1; n < 300; n++) assert(WORLDS[worldOf(n)] && ((level(n).time || level(n).drops) < 99), `level ${n}`);
for (const n of [5, 10]) for (const k of Object.keys(D.MILES(n))) assert(k === 'coins' || k in D.TOOLS);

// Draws follow the stated odds, whatever is on the board
const run = new Run({ ...level(11), spawn: 5 }, 5), seen = [0, 0, 0, 0, 0];
for (let i = 0; i < 60000; i++) seen[run.pick()]++;
const odd = new Run({ ...level(11), wild: 0.1, bomb: 0.05 }, 6), got = { [WILD]: 0, [BOMB]: 0 };
for (let i = 0; i < 60000; i++) got[odd.pick()]++;
assert(Math.abs(got[WILD] / 60000 - 0.1) < 0.01 && Math.abs(got[BOMB] / 60000 - 0.05) < 0.01, 'odds of stars and bombs');
[5, 4, 3, 2, 1].forEach((o, i) => assert(Math.abs(seen[i] / 60000 - o / 15) < 0.01, `odds of size ${i}`));

// Physics: nothing escapes, nothing is lost, the pit settles
assert.equal(budget.length, COUNT);
for (const n of [1, 7, 10, 23, 26, 31, 44, 60, 65, 71, 72, 75, 81, 86, 90, 97, 100, 130]) {
  const r = play(level(n), n);
  for (const b of r.sim.bodies) {
    assert(Number.isFinite(b.x + b.y) && b.t <= TOP);
    assert(b.x > b.R * 0.5 && b.x < W - b.R * 0.5 && b.y < H, `level ${n}: jelly outside the pit`);
  }
}
const calm = new Run({ ...level(1), goals: [[9, 1]], drops: 12 }, 3);
for (let t = 0; t < 1200; t++) { if (t % 40 === 0) calm.drop(40 + (t * 7) % 280); calm.update(1 / 60); }
assert(Math.max(...calm.sim.bodies.map(b => Math.hypot(b.vx, b.vy))) < 25, 'pit does not settle');
const kept = calm.sim.bodies.length; calm.resume(5); assert.equal(calm.left, 5); assert.equal(calm.sim.bodies.length, kept);
calm.grow(calm.sim.bodies[0]); assert.equal(calm.sim.bodies[0].R, R[calm.sim.bodies[0].t]);
console.log('All checks passed');
