# DeskGP

Grand Prix racing in one browser tab. Thirty-eight real circuits, five cars, and your best lap drawn on the track so the next one has something to chase. No account and no install.

**Play: [abhieq31.com/deskgp](https://abhieq31.com/deskgp/)**

![A Formula race at Monza](docs/race.png)

## Quickstart

Open the link, or from this repo:

```
npm install
npm test
npm run build
```

Then open `deskgp.html`.

WASD or the arrow keys drive. Space is boost; on the Roadster it is one jump, and the car comes back down by itself. Enter restarts a solo race. R puts you back on the track, C cycles the camera, Esc pauses. On a phone, steer with the left side of the screen and use the pedals on the right. AGAIN restarts.

`npm test` checks the ghost tape, a challenge link, that the wheel answers, the room-code messaging, and that the AI finishes every circuit in every car.

## How it works

`src/` is plain JavaScript. The build packs it, and three.js, into one file of about 900 KB that makes no further requests. The car model in the browser is the same one the tests drive: grip that builds with slip, downforce that grows with speed, and a jump that is a single impulse rather than flight. A personal best stays on the device and is replayed as a ghost, timed from the start line. A challenge link is that lap, packed into the URL. Multiplayer has no game server. A room code finds the other browsers on public Nostr relays, then the race runs over WebRTC. If a direct link fails, updates fall back to the relays, slower.

The five cars are the Electric GT, the Formula car, the Classic, the Roadster and the Arc Suit.

## Limitations

- The circuits follow published centrelines at full scale. Kerbs, runoff and buildings are simplified. Suzuka has a modelled bridge; the rest of the lap is flat.
- Team and driver names are a tribute, set in plain lettering. DeskGP is not affiliated with Formula 1, any team, or any carmaker.
- The page aims at 60 frames a second and drops shadows and post-effects when a frame stays slow. That is a guard, not a benchmark.
- A host who leaves the tab hidden for about 8 seconds pauses everyone. A short switch away does not.

## Licence

MIT. [three.js](https://threejs.org) and [noble-curves](https://github.com/paulmillr/noble-curves) are MIT. Circuit centrelines come from [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) (MIT, © Tomislav Bacinger). `tools/make-circuits.mjs` regenerates `src/circuits.js` from that file.
