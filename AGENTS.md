# Agent notes

This repo holds everything about the synth setup: device configs, projects,
and plans. It is not limited to the Hapax card; add new gear or topics as new
top-level folders next to `hapax-sd/`.

- `README.md`: the wiring diagram and the track / mixer strip / MIDI channel /
  CV table. Keep it in sync with every change to routing or gear.
- `hapax-sd/`: the Hapax SD card (see below).

## Editing `.dat` files: use PaxDAT

`hapax-sd/BASE/*.dat`, `settings.dat` and `AUTO.LOAD` are binary. Never
hand-patch bytes. Read and write them with PaxDAT (`~/repos/PaxDAT`,
github.com/saponace/PaxDAT). It decodes every file and writes it back
byte-identically, and its writer output is checked against the real
firmware running in an emulator. Format notes are in `~/repos/PaxDAT/docs/FORMAT.md`.

Node is not on PATH; run it through nix from `~/repos/PaxDAT`:

```sh
cd ~/repos/PaxDAT
PAXDAT="nix shell nixpkgs#nodejs_22 -c node node_modules/.bin/tsx packages/cli/src/cli.ts"
$PAXDAT inspect ~/repos/synth-setup/hapax-sd --brief        # tracks, routing, FX chains
$PAXDAT inspect ~/repos/synth-setup/hapax-sd/BASE --json    # everything, incl. FX params
$PAXDAT diff <project-dir-a> <project-dir-b>                # structural diff
$PAXDAT roundtrip ~/repos/synth-setup/hapax-sd              # parse → write reproduces each file
```

In the JSON, the track list is `.projects[0].project.tracks[]` (0-based:
Hapax track 5 is `tracks[4]`) and FX slots are `.fx.slots[]`.

The CLI is read-only. For a scripted edit, put a `.ts` file under
`packages/cli/src/` so `@paxdat/core` resolves, run it with the same `tsx`
command, then delete it:

```ts
import { readFileSync, writeFileSync } from 'node:fs';
import { readProject, writeProject } from '@paxdat/core';
const f = '/home/saponace/repos/synth-setup/hapax-sd/BASE/project.dat';
const p = readProject(new Uint8Array(readFileSync(f)));
const prm = p.tracks[4].fx.slots[2]!.params.find((x) => x.name === 'LEGATO')!;
prm.value = 1; prm.liveValue = 1;   // set both: stored value and live value
writeFileSync(f, writeProject(p));
```

Notes, automation, patterns, routing and the other files go through
`packages/core/src/edit.ts` (`docFromLoaded`, `serializeDoc`) or the web editor
(`nix shell nixpkgs#nodejs_22 -c npm run dev` in PaxDAT). Do these on the
device instead: changing a track's type, adding or removing FX, and changing
mod routes.

After each edit, diff against the committed project, check that only the
intended fields changed, then run `roundtrip`:

```sh
rm -rf /tmp/old && mkdir /tmp/old
git -C ~/repos/synth-setup archive HEAD hapax-sd/BASE | tar -x -C /tmp/old
$PAXDAT diff /tmp/old/hapax-sd/BASE ~/repos/synth-setup/hapax-sd/BASE
```

## Hapax card layout

- `hapax-sd/AUTO.LOAD` → loads project `BASE`.
- `hapax-sd/BASE/`: `project.dat` (tracks, routing, FX), `notes.dat`,
  `drums.dat`, `mpe.dat`, `autom.dat`.
- `hapax-sd/*.txt`: instrument definitions, one per synth. Each sets
  `OUTPORT`/`OUTCHAN`, which must match the track in `project.dat` and the
  README table. `[COMMENT]` records what the synth responds to.
- `hapax-sd/hapax.bin`: firmware (OS 3.22), git-ignored, sits at the card root.

## Project BASE

For tracks, routing and FX chains, run `$PAXDAT inspect … --brief`. The
README table has the mapping. Facts the files don't show:

- Hapax track numbers match the L6max strips. Strip 2 is the DrumBrute kick
  output, which track 1 already plays, so Hapax track 2 is left empty on
  purpose.
- Track 10 is mostly a buffer for track 1. DrumBrute patterns are edited there
  without changing the pattern that is playing on track 1. It is not a
  separate instrument, so the README table leaves it out. It sends on ch 10,
  not ch 1, on purpose: editing there makes no sound.
- The Proton's Arpeggiator is switched off on purpose; leave it off.
- PaxDAT shows FX values as the raw stored numbers. On/off parameters are
  0/1. List parameters look like 0-based positions in the option lists of the
  Hapax manual (squarp.net/hapax/manual/modefx), so Mono MODE 1 = LAST. This
  is inferred, not confirmed; check on the device when it matters.
