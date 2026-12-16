// The best-lap chase: clock starts at the line, a hitch keeps its place in the tape, playback interpolates.
import assert from "node:assert/strict";
import { lapClock, noteSample, sampleGhost } from "../src/ghost.js";

assert.equal(lapClock(3, 0, 0, null), -1, "opening lap hides the ghost until the line");
assert.equal(lapClock(12.4, 0, 0, 8.4), 4, "after the line, the clock is time since the line");
assert.equal(lapClock(40, 30, 1, 8), 10, "later laps use the lap start, which is the line");

const rec = [];
let recT = 0;
recT = noteSample(rec, recT, 0, 0, 0, 0);
const before = rec.length;
for (let i = 0; i < 80; i++) recT = noteSample(rec, recT, 0.05, 1, 0, 0);
assert.equal(rec.length, before, "samples inside the same tenth do not pile up");
recT = noteSample(rec, recT, 5, 50, 0, 0);
assert.equal(rec.length, 51 * 3, "a hitch holds the last point across the missed tenths");
assert.equal(rec[3], 0, "the gap stays on the last real point, not the post-hitch one");
assert.equal(rec[50 * 3], 50, "the new point lands at 5.0s, not in the next slot");
assert.equal(recT, 5.1, "the next sample is due after the hitch");
assert.equal(sampleGhost(rec, 0.4).x, 0, "playback before the hitch is still the old point");
recT = noteSample(rec, recT, 5.2, 70, 0, 0);
assert.ok(Math.abs(sampleGhost(rec, 5).x - 50) < 0.05, "the post-hitch point plays at 5.0s, not early");

const tape = [];
let t = 0;
for (let s = 0; s <= 20; s++) t = noteSample(tape, t, s / 10, s, 0, s * 0.01);
const mid = sampleGhost(tape, 1.05);
assert.equal(mid.visible, true);
assert.ok(Math.abs(mid.x - 10.5) < 0.05, `interpolated x ${mid.x}`);
assert.ok(Math.abs(mid.speed - 10) < 0.2, `speed ${mid.speed}`);
assert.equal(sampleGhost(tape, 100).visible, false, "the ghost leaves once its lap is over");

// heading takes the short way around the wrap
const wrap = sampleGhost([0, 0, Math.PI - 0.1, 1, 0, -Math.PI + 0.1], 0.05);
assert.ok(Math.abs(wrap.h) > 3, `wrapped heading stays near pi, got ${wrap.h}`);

console.log("ghost tests passed");
