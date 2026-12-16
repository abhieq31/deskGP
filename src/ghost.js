// Best-lap ghost. Pure functions so the chase can be tested without a browser.
// A lap is stored as 10 Hz samples of [x, z, heading], one sample per tenth of a second
// measured from the start line (not from the lights).

const ang = (d) => d - Math.round(d / (2 * Math.PI)) * 2 * Math.PI;

// Lap clock in seconds. Negative until the car has reached the start line on the opening lap.
export function lapClock(raceT, lapStart, lapsDone, lineAt) {
  if (lapsDone > 0) return raceT - lapStart;
  if (lineAt == null) return -1;
  return raceT - lineAt;
}

// Record at most one sample per call. A hitch must not fill the tape with copies of one point,
// or the ghost freezes on the next lap.
export function noteSample(rec, recT, lt, x, z, h) {
  if (!(lt >= recT)) return recT;
  rec.push(+x.toFixed(1), +z.toFixed(1), +h.toFixed(2));
  return +(lt + 0.1).toFixed(4);
}

// Where the ghost car is at `lapTime` seconds into the recorded lap.
export function sampleGhost(rec, lapTime) {
  const n = (rec?.length || 0) / 3;
  if (n < 2 || !(lapTime >= 0)) return { visible: false };
  const k = lapTime * 10;
  const i = Math.floor(k);
  if (i >= n - 1) return { visible: false };
  const u = k - i, a = i * 3, b = a + 3;
  const x = rec[a] + (rec[b] - rec[a]) * u;
  const z = rec[a + 1] + (rec[b + 1] - rec[a + 1]) * u;
  const h = rec[a + 2] + ang(rec[b + 2] - rec[a + 2]) * u;
  const speed = Math.hypot(rec[b] - rec[a], rec[b + 1] - rec[a + 1]) * 10;
  return { visible: true, x, z, h, speed };
}
