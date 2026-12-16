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

// Sample i is the car at i/10 seconds. A call inside the current tenth does nothing.
// A hitch holds the last point across the missed tenths. Packing the new point into
// the next slot would play every later sample early, and the ghost would finish
// ahead of the lap it recorded.
export function noteSample(rec, recT, lt, x, z, h) {
  if (!(lt >= recT) || !Number.isFinite(lt)) return recT;
  const x1 = +x.toFixed(1), z1 = +z.toFixed(1), h1 = +h.toFixed(2);
  const at = Math.floor(lt * 10 + 1e-6);
  let i = rec.length / 3;
  const known = i > 0;
  const px = known ? rec[rec.length - 3] : x1;
  const pz = known ? rec[rec.length - 2] : z1;
  const ph = known ? rec[rec.length - 1] : h1;
  // A stall longer than a minute is not a frame hitch. One sample keeps the tape bounded.
  const end = Math.min(at, i + 600);
  while (i < end) { rec.push(px, pz, ph); i++; }
  rec.push(x1, z1, h1);
  return +((end + 1) / 10).toFixed(4);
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
