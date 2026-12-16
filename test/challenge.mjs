// A challenge link survives a round trip and comes back as a 10 Hz ghost tape.
import assert from "node:assert/strict";
import { encodeChallenge, decodeChallenge } from "../src/challenge.js";
import { sampleGhost } from "../src/ghost.js";

const rec = [];
for (let i = 0; i < 90; i++) rec.push(i * 2.5, Math.sin(i / 8) * 40, i * 0.02);
const packed = encodeChallenge({ track: "monza", cls: "f1", name: "Tester", t: 82.345, rec });
assert.ok(packed.length < 4000, "a lap stays a small link");
const back = decodeChallenge(packed);
assert.equal(back.track, "monza");
assert.equal(back.cls, "f1");
assert.equal(back.name, "Tester");
assert.ok(Math.abs(back.t - 82.345) < 0.001);
assert.equal(sampleGhost(back.rec, 0.2).visible, true);
// 0.5 m quantisation in the link, plus the 10 Hz rebuild
const at = sampleGhost(back.rec, 1);
assert.ok(Math.abs(at.x - 25) < 1.5, `x ${at.x}`);
assert.equal(decodeChallenge("nope"), null);
assert.equal(decodeChallenge("aaa.bbb"), null);

console.log("challenge tests passed");
