// The car has to answer a key press quickly, at the speeds a race actually uses.
// Bounds are wide on purpose: they catch a broken model, not a tenth of a percent.
import assert from "node:assert/strict";
import { TRACKS, buildTrack } from "../src/track.js";
import { makeCar, stepCar, CLASSES } from "../src/physics.js";

const T = buildTrack(TRACKS[0]);
const dt = 1 / 120;
const pin = (c) => { c.x = T.x[100]; c.z = T.z[100]; c.idx = 100; c.lat = 0; };

for (const cls of [CLASSES.gt, CLASSES.f1, CLASSES.classic]) {
  for (const v0 of [20, 60]) {
    const c = makeCar("t", cls);
    pin(c); c.vx = v0;
    const log = [];
    for (let i = 0; i < 240; i++) { stepCar(c, { steer: 1, thr: 0.5, brk: 0 }, dt, T, { damage: 0 }); pin(c); log.push(c.w); }
    const ss = log[log.length - 1];
    const t50 = log.findIndex((w) => w >= 0.5 * Math.max(ss, 1e-6)) * dt;
    assert.ok(ss > 0.05, `${cls.id} at ${v0} m/s never yaws`);
    assert.ok(t50 < 0.2, `${cls.id} at ${v0} m/s takes ${(t50 * 1000).toFixed(0)} ms to reach half yaw`);
  }
  const c = makeCar("t", CLASSES[cls.id]);
  pin(c);
  let t = 0;
  while (t < 12 && c.speed < 27.8) { stepCar(c, { steer: 0, thr: 1 }, dt, T, { damage: 0 }); pin(c); t += dt; }
  assert.ok(c.speed >= 27.8, `${cls.id} did not reach 100 km/h`);
  assert.ok(t < 8, `${cls.id} 0-100 took ${t.toFixed(2)} s`);
}

console.log("handling tests passed");
