# Flight case

Clamshell case. When open, the lid stands up behind the desktop gear. The lid is **all eurorack**: Proton, DFAM, Model D, and a free row for whatever comes next. The bottom holds everything you touch while performing: the Hapax and DrumBrute side by side at the front, and behind them the L6max, the pedals and all the power. One 120 V cable goes in. Donner B1 and Shruthi-1 are out of the setup.

![3D block model of the open case](render.svg)

Block model to scale (mm), colours from the makers' product photos. Hatched surfaces are the grey carpet lining and the eurorack blank panels, so they read apart from the gear. Rotate it in 3D: [open case.glb in 3dviewer.net](https://3dviewer.net/#model=https://raw.githubusercontent.com/saponace/synth-setup/flightcase/flightcase/case.glb) (free, in the browser), or download [case.glb](case.glb) into any glTF viewer (Windows 3D Viewer, Blender, macOS Preview / Quick Look).

Both files come from `model.mjs`: change a dimension there and run `node flightcase/model.mjs` to regenerate them.

## Size

| | inner | outer (7 mm board + extrusion) |
| --- | --- | --- |
| width | 790 | ≈ 810 |
| depth | 465 | ≈ 485 |
| height closed | 85 bottom + 120 lid | ≈ 235 incl. feet |
| open footprint | | ≈ 615 deep × 590 tall |
| weight, loaded | | ≈ 17–21 kg (estimate) |

- **Width 790**: 30 + Hapax 358 + 30 (one gap shared by both machines) + DrumBrute 342 + 30. That fits 150HP rails (762 mm, cut from 168HP) plus two 14 mm cheeks, which is enough for **DFAM + Model D on one row** (130HP).
- **Depth 465**: the front row is 295 (DrumBrute 243 + 43 for rear plugs). Behind it is a 165 mm row for the L6max (114 + cables off its top jacks), 2 pedals, a 20 mm reserved gap and the power bay. That depth gives 3 × 3U rows plus a 1U row in the lid.
- **Height**: 85 inside the bottom (the Hapax is the tallest at 58 mm; the L6max at 46.5 + right-angle plugs fits), 120 inside the lid: 45 in front of the panels for knobs and patch cables, 70 behind for modules and the TPS80W. If you expect a taller drum machine later, build the bottom at 100 inside now: +15 mm on the whole case (≈ 250 closed), and it allows gear up to ≈ 85 mm.
- Carrying: an 81 cm long box. Put the handles on the short ends.

## L6max: top or bottom

What decides it is how many cables have to cross the hinge.

| | L6max in the lid | **L6max in the bottom (chosen)** |
| --- | --- | --- |
| audio across the hinge today | DrumBrute ×2, XD ×2, AUX sends ×2, pedal returns ×2–4, main out ×2 → **10–12** | DFAM, Model D, Proton → **3** |
| gate / MIDI / DC across | Hapax gate ×1, Hapax MIDI to the eurorack and to the L6max, DC | Hapax gate ×1, MIDI ×2, DC |
| **total today** | **≈ 16** | **7** |
| + 1 future eurorack instrument | +0 | +1, or +0 summed in a eurorack mixer |
| + eurorack FX on AUX 2 | +0 | +3 (send up, stereo return down) |
| total with both | ≈ 16 | ≈ 11 |
| where the mixer is | ~53 cm away, vertical | ~30–41 cm away (behind the Hapax), flat |
| extra parts | ERL-6 (~$130), right-angle plugs on all 12 inputs | none |

With the L6max in the bottom, there are fewer crossings even after the future additions you expect up top. It's also closer to your hands and needs no ERL-6. The price is pedal space: the back row holds **2 pedals** instead of 4. Pedal 3+ goes to eurorack FX in the lid's empty row 1 (where you expect sends to end up anyway). Or, once the DrumBrute is replaced by eurorack, the drum tray becomes a 4-pedal tray.

## Bottom half

![bottom half plan](bottom-plan.svg)

Every edge with jacks gets a hatched clearance strip. Assumed jack positions: Hapax and DrumBrute on the rear (DrumBrute confirmed by Arturia), MS-70CDR+ in/out on the sides with DC and USB on the rear, L6max on its top panel, with USB-C power and microSD on its right side. The Hapax and DrumBrute get 30 mm on each side, with the gap between them shared. **Measure your own units with plugs inserted before you cut anything.**

### Fixing the machines

The stack, from the bottom up: case floor → **6 mm ply deck** on threaded inserts → **12 mm ply template** with one pocket per device (pocket = device + 2 mm, lined with 2 mm EVA foam or felt). The pockets stop sliding. The fixings below stop lifting, because the lid is full of eurorack and can't press the gear down with foam.

**Make the inside a different colour from the gear.** Almost everything here is black, so a black interior makes the edges of the machines hard to see on a dark stage. Cover the deck, the trays and the 12 mm templates (your own plywood) in **mid-grey** carpet / felt / EVA foam, or paint them mid-grey. The shell's walls can stay black. For the eurorack, matte or textured blanks read differently from the modules' printed panels; brushed-aluminium blanks would stand out even more, if you're willing to drop the all-black look.

| part | where, fixed how | hold-down |
| --- | --- | --- |
| Hapax | front-left, permanent pocket | 2 printed **lip clips** fixed at the rear corners + 1 removable front clip on a thumbscrew + 2 strips of 3M Dual Lock |
| **Drum tray** (DrumBrute today) | front-right; removable tray: 6 mm base + 12 mm template, sits on cleats, 4 thumbscrews into inserts | lip clips + Dual Lock, same as the Hapax |
| L6max | back-left, permanent pocket | **bolted from below** into the threaded holes on its underside (the ones the ERL-6 adapter uses). Measure the thread |
| **Pedal tray** (2 slots) | back-centre; removable tray, flat 6 mm ply, cable slots | Dual Lock under every pedal. Pancake (flat right-angle) plugs: the gaps are 30 mm at the sides and 32 mm at the back. If the MS-70CDR+ leaves for eurorack FX, the tray just stays empty: a free ≈ 250 × 165 mm spot |
| power bay | back-right: compact 4-outlet strip on keyhole screws; bricks in ply cradles or on cable-tie mounts + hook-and-loop straps | tight at 179 × 165 mm. Lay your real bricks out before cutting |

- **Lip clip**: an L-shaped block with a 3 mm lip that hooks over the device's top edge, clear of knobs and jacks. Slide the device under the two rear clips, then lock the front. Order them printed in **PETG or ASA, not PLA** (PLA softens in a hot car).
- Dual Lock (3M SJ3550) is far stronger than hook-and-loop. Small patches are enough.
- Hard touring: add a keeper bar, a foam-lined batten across the Hapax and drum tray on thumbscrews.
- The strip between the front row and the back row is the cable channel: Hapax rear ↔ L6max ↔ loom.

### Minilogue XD (on the table, left of the case)

Bought separately and not in the case (500 × 300 × 85 mm, its own 9 V adapter). Its jacks are on its back edge, and the case's I/O panel is on the left wall right next to it:

| what | cable | panel jack | inside the case |
| --- | --- | --- | --- |
| XD MIDI OUT → Hapax (XD as a keyboard / controller) | DIN | MIDI feed-through | → Hapax MIDI IN |
| thru box → XD MIDI IN (Hapax sequences the XD engine) | DIN | MIDI feed-through | ← thru box out |
| XD L / MONO + R audio | **one TRS cable**: a Y (2 × ¼" TS → ¼" TRS) at the XD | ¼" TRS feed-through | Y (¼" TRS → 2 × ¼" TS) into L6max ch 5 L and R |

- **The TRS idea works.** One TRS cable carries both channels unbalanced (left on the tip, right on the ring), which is fine over a couple of metres. It needs a Y at both ends, because the XD has two separate output jacks and the L6max's stereo channel 5 also takes two separate jacks (a single TRS plug in either would only carry one side). The Y cables are cheap, and the one at the L6max end lives inside the case permanently.
- Simpler alternative without any Y: a "dual" cable (two TS leads moulded together, plug pairs at both ends). It's one bundle to plug but two plugs at each end, and the panel needs two jacks instead of one.
- Panel total: main L/R out, 2 × MIDI, 1 × TRS for the XD.

## Lid

![lid front](lid-front.svg)

- From top to hinge: 3U row 1, 3U row 2, **1U row**, 3U row 3. 150HP wide. Build cheeks, rails and back panel as a removable **pod** that screws into the lid.
- Row 1 (top): **150HP free, empty for now**: the next instrument, eurorack FX on AUX 2, or a small mixer to share a strip. Row 2: **Proton 80** + 70 free. 1U row: **2 custom brush panels** + ~90HP free (Intellijel-format 1U tiles, or blank). Row 3 (lowest, closest to your hands): **DFAM 60 (left) + Model D 70 (right)** + 20 free. That's **240HP of 3U free**.
- The TPS80W (20 mm thick) sits behind row 3: DFAM (26 mm) and Model D (30 mm) are shallow enough to clear it, the Proton (45 mm) isn't. The ribbons reach row 2 and the 1U row easily; modules in row 1 need ~50 cm ribbons. A module added to row 3's last 20HP must be ≤ 45 mm deep.
- **1U brush panels**: homemade 1U plates (2 mm aluminium, 39.65 mm tall) with a long slot lined with brush strip. They sit between the Proton and DFAM / Model D, so each loom cable comes out right under or above the jack it plugs into, and the 3U rows keep their full width. The slot is ~16–20 mm tall, enough for a moulded DIN plug. As drawn, the left one (HP 40–80) serves the Proton out + MIDI In, DFAM out + ADV/CLOCK and Model D MIDI In; the right one (HP 115–135) serves Model D's MAIN OUT at its right end. Measure where your jacks really are and cut the panels to match. They're cheap to remake.

### MIDI to the lid synths

Yes, once racked, MIDI can only get in through the front panel:

| | front panel, racked | lost when racked (rear panel) | MIDI channel once racked |
| --- | --- | --- | --- |
| Model D | **MIDI In**, MIDI Thru (5-pin DIN), USB-B, in its MIDI section at the left end of the panel | ¼" outputs, MIDI channel switches | defaults to **ch 1**. Change it with SysEx over the front USB (the manual's MIDI-OX procedure). The README has Model D on ch 4 and DrumBrute on ch 1, so do this or they'll clash |
| Proton | **MIDI In** (5-pin DIN) only | MIDI Thru, USB, channel DIP switches, ¼" main out, phones | set the channel (DIPs or the SynthTribe app) **before racking**; the switches and USB are gone afterwards [whether an app setting survives is unverified] |

- **Your plan works.** The two MIDI cables come up with the loom, run behind the panels (clipped to the pod's back panel, clear of the TPS80W headers), and come out through the 1U brush panel next to each synth's MIDI In. A brush slot lets a moulded DIN plug through, so ready-made MIDI cables are fine.
- Model D's MIDI section is at its left end, right below the left 1U brush panel. DFAM's ADV/CLOCK gate comes out through the same slot.
- With Donner and Shruthi gone, the thru box has outputs free: one to Model D, one to Proton. Daisy-chaining through Model D's front Thru is the alternative, with one less loom cable but one more front-panel cable.
- **Audio outs once racked**: the Proton and DFAM ¼" outs are on their rear panels, so they're gone. **Proton VCA 1 out** (Out patchbay, 3.5 mm) is the end of its whole chain: it's the signal that feeds the ¼" main out, just without the output level knob. That's the permanent loom cable; any other output can be patched in on the fly. DFAM: use its **VCA out**. Model D's 3.5 mm MAIN OUT is on its front panel.

## Side section, closed and open

![side section](side-section.svg)

- Piano hinge along the full back edge, plus 2 lid stays set to 95–100°. Side handles and 3 butterfly latches go on the **bottom** shell, which carries most of the weight.
- Stability [estimate]: about 6 kg in the lid hanging 130 mm behind the hinge, against about 13 kg in the bottom centred ~240 mm in front of it. It shouldn't tip at ≤ 110°. Check it with the real gear.
- Don't run it closed. Drill vent holes in the power-bay wall.

## L6max channels (8 strips)

With Donner and Shruthi gone, the Proton takes Shruthi's strip and Donner's strip becomes the flex strip. Strips 1–4 are mono XLR/TRS combo inputs (TRS takes up to +24 dBu, so eurorack level is fine). Strips 5–8 are stereo line inputs with a −20 dB pad.

| strip | input | source | via |
| --- | --- | --- | --- |
| 1 | mono | DrumBrute mix | local cable |
| 2 | mono | DrumBrute kick | local cable (3.5 mm → ¼") |
| 3 | mono | DFAM | loom |
| 4 | mono | Model D | loom |
| 5 | stereo, pad | Minilogue XD (outside, left) | one TRS cable through the I/O panel, Y to L / R inside |
| 6 | stereo, pad | **Proton** (was Shruthi), VCA 1 out = full chain | loom |
| 7 | stereo, pad | **flex** (was Donner): next eurorack instrument, or the return of eurorack FX on AUX 2 | loom, cable added when used |
| 8 | stereo | FX return A: pedals on AUX 1 | local |

When both the next instrument and eurorack FX turn up, strip 7 is contested. Put a small eurorack mixer in row 1 and sum two lid sources into one strip, e.g. DFAM + the new drum module → strip 3. The root README, and possibly the Hapax project files in `hapax-sd/`, still describe Donner and Shruthi; they aren't updated here.

## Effects

The L6max has **2 mono AUX sends** (pre/post fader selectable), and returns come back on stereo strips. The plan:

- **AUX 1 → pedals (bottom) → strip 8.** One serial chain plugged straight into the L6max: AUX 1 send → drive/filter → mod → MS-70CDR+ (stereo out) → strip 8. Each channel's send knob sets how much of it goes to the pedals.
- **AUX 2 → eurorack FX (row 1, later) → strip 7.** Three cables added to the loom then: AUX 2 send up, stereo return down.
- **Insert**: a pedal in line with one bottom instrument (e.g. DrumBrute mix → drive → strip 1). No strip and no send are used, but only that instrument gets it. For lid instruments, use eurorack FX in the patch instead.

```mermaid
flowchart LR
    subgraph BOTTOM["bottom"]
        A1["AUX 1"] --> P1["pedal 2"] --> P2["MS-70CDR+"] --> S8["strip 8"]
    end
    subgraph LID["lid, row 1 (later)"]
        A2["AUX 2"] -- "loom up" --> E1["eurorack FX"] -- "loom down" --> S7["strip 7"]
    end
```

- Power: for now, the USB-C charger powers the MS-70CDR+ (it supports USB bus power). A 2nd pedal needs an isolated pedal supply. The MS-70CDR+ wants 9 V centre-negative and comes with a 500 mA adapter (AD-16), so give it an output rated ≥ 500 mA.

## Power

Eurorack runs on ±12 V. Only **15 V DC** crosses the hinge, and the busboard in the lid makes the rails.

| module | HP | depth | +12 V | source |
| --- | --- | --- | --- | --- |
| Proton | 80 | 45 mm | ≈ 800 mA | [ModularGrid](https://modulargrid.net/e/behringer-proton-) (manual: 12 V 1 A standalone) |
| DFAM | 60 | 26 mm | 230 mA | [Moog support](https://inmusicsupport.freshdesk.com/en/support/solutions/articles/69000840755) |
| Model D | 70 | 30 mm | 583 mA | [ModularGrid](https://modulargrid.net/e/behringer-model-d) |
| **total** | 210 | | **1.61 A of 3 A** | none of these use −12 V; 1.4 A left for row 1 |

**Intellijel TPS80W** (+12 V 3 A / −12 V 3 A / +5 V 1.5 A, 20 headers), powered by a 15 V 90 W Mean Well brick (GSM90A15, 2.5 × 5.5 mm barrel) through a panel-mount barrel jack on the pod's back.

```mermaid
flowchart LR
    WALL["120 V wall"] --> INLET["recessed inlet<br/>right wall"] --> STRIP["4-outlet strip"]
    STRIP --> B90["15 V 90 W brick"]
    B90 -- "15 V DC across hinge" --> TPS["TPS80W (lid)"]
    TPS --> PROTON["Proton"] & DFAM["DFAM"] & MODELD["Model D"] & EXP["row 1 (future)"]
    STRIP --> BH["Hapax PSU 15 V 1.2 A"] --> HAPAX["Hapax"]
    STRIP --> BD["DrumBrute PSU"] --> DBI["DrumBrute Impact"]
    STRIP --> USB["2-port USB-C charger"] --> L6["L6max (5 V 1 A)"] & FX["MS-70CDR+"]
```

- **Mains, no hand-wiring**: either a power strip whose cord exits through a recessed cable-port dish, or a C14 panel-mount extension feeding a strip that has a C14 input. Mains on the right side, audio on the left.

## Hinge loom

**What it is:** a bundle of ordinary cables, zip-tied together. Each one is a single cable from a jack on a device in the bottom to a jack on a module in the lid, like a long patch cable. No jack panel, no soldering, no patchbay.

```mermaid
flowchart LR
    A["L6max ch 3 input<br/>bottom · ¼-inch right-angle plug"] --> B["cable channel<br/>to the hinge"] --> C["hinge: bundle in sleeve,<br/>service loop, clamped"] --> D["lid: behind the panels,<br/>slack coiled behind empty row 1"] --> E["out through a<br/>1U pass-through panel"] --> F["DFAM VCA out<br/>3.5 mm plug"]
```

- **Adding or removing a cable later**: snip the zip ties, plug it in at both ends through the same path, re-tie. No spares needed now.
- **Removing the lid**: unplug the bottom ends and the DC, and the loom stays with the lid.
- **Lengths**: buy standard 1.5 m / 2 m cables and coil the slack behind empty row 1, where there's room.
- Cross close to the hinge axis, put the bundle in braided sleeve with a service loop, and clamp it on both sides of the hinge so the plugs never take the strain.

### Cables on day one

| # | bottom end | lid end | cable | buy |
| --- | --- | --- | --- | --- |
| 1 | L6max ch 3 | DFAM VCA out | 3.5 mm TS ↔ ¼" TS right-angle | 1.5 m |
| 2 | L6max ch 4 | Model D MAIN OUT | 3.5 mm TS ↔ ¼" TS right-angle | 1.5 m |
| 3 | L6max ch 6 | Proton VCA 1 out (full chain) | 3.5 mm TS ↔ ¼" TS right-angle | 1.5 m |
| 4 | Hapax Gate 1 | DFAM ADV/CLOCK in (via the left 1U brush panel) | 3.5 ↔ 3.5 | 1.5 m |
| 5 | thru box | Model D MIDI In | 5-pin DIN | 1.5 m |
| 6 | thru box | Proton MIDI In | 5-pin DIN | 1.5 m |
| 7 | 15 V brick | TPS80W (barrel jack on the pod's back) | DC lead | 1.5 m |

**6 cables + DC**, a bundle about 15 mm thick. That's the permanent base setup; anything else gets patched on the fly in the lid. The ¼" ends at the L6max must be right-angle so the lid closes. If you can't find 3.5 mm ↔ ¼" right-angle cables, buy 3.5 ↔ 3.5 cables, cut one end off, and fit a solderless right-angle ¼" plug (George L's, Evidence Audio SIS). Still no soldering.

### Other options considered

| | **plain cables, zip-tied (chosen)** | loom → jack panel in the lid |
| --- | --- | --- |
| what | each cable goes device to device | the loom ends on a homemade panel of 3.5 mm sockets in the lid; short patch cables from there to the modules |
| soldering | none | yes: a panel socket has solder tabs, so each loom wire is soldered to its socket (2 joints per line) |
| cost | ≈ $60–120 | ≈ $100–180 |
| what it buys you | simplest, every cable can be swapped alone | tidier lid face, re-patching with short cables |

DB25 snakes are in [Later, maybe](#later-maybe).

The jack panel was only about turning the loom ends into sockets so the lid could be patched with short cables. It isn't worth the soldering here.

## Upgrade paths

| change | what to do |
| --- | --- |
| DrumBrute → another hardware drum box | cut a new 12 mm template for the drum tray. As drawn it fits ≤ 345 × 245 mm; up to ≈ 370 wide if it has no side jacks. Height ≤ ≈ 70 mm including knobs (≈ 85 if the bottom is built at 100 inside). Deeper than ~250 doesn't fit: the power bay is behind the drum tray. Swapping it with the Hapax doesn't help: the bottom is the same height everywhere, and on the left side the L6max is directly behind. It stays local to the L6max, so no loom change |
| DrumBrute → eurorack drums | modules go in row 1; add 2 cables to L6max ch 1–2, or sum through a mixer onto ch 7. The drum tray becomes a **4-pedal tray** |
| MS-70CDR+ leaves | replaced by eurorack FX in row 1 on AUX 2: add 3 cables (AUX 2 send up, stereo return down to ch 7). The pedal tray stays as an empty ≈ 250 × 165 spot; a new pedal goes there on AUX 1 → ch 8 |
| more pedals | 2 slots now. More: eurorack FX in row 1 on AUX 2, or the drum tray once the DrumBrute leaves |
| next eurorack instrument | row 1 (150HP), one more cable to L6max ch 7; +12 V has 1.4 A left |
| 9th sound source | sum two lid sources in a small eurorack mixer in row 1 → one cable → one strip |

### Margin for the next drum machine

You'll change the drums at some point; desktop box or eurorack is open. Eurorack needs no case change: row 1 in the lid is empty (150HP). For a desktop box, the question is how much room to leave in the drum slot (front-right). Two sizes, everything else unchanged (prices from the Road Case Designer calculator, Ready-Made / DIY kit, no wheels, before shipping and tax):

| case | inner W × D (mm) | bottom / lid inside | outer closed (mm) | enter (cm) | drum slot fits up to | price |
| --- | --- | --- | --- | --- | --- | --- |
| **current** | 790 × 465 | 85 / 120 | ≈ 810 × 485 × 235 | 80 × 47 × 21, lid 12 | ≈ 345 × 245 × 70 (≈ 370 wide without side jacks) | $633 / $454 |
| **margin** | 840 × 500 | 100 / 120 | ≈ 860 × 520 × 250 | 84 × 50 × 22, lid 12 | ≈ 380 × 285 × 85 (≈ 410 wide without side jacks) | $653 / $469 |

The margin case is +5 cm wide, +3.5 cm deep, +1.5 cm tall and ≈ $20 more. What fits (makers' published sizes):

| drum machine | W × D × H (mm) | current | margin |
| --- | --- | --- | --- |
| Arturia DrumBrute Impact | 342 × 243 × 57 | yes | yes, 2–4 cm spare around it |
| Elektron Digitakt II | 215 × 176 × 63 | yes | yes |
| Roland TR-8S | 409 × 263 × 58 | no, 4 cm too wide | yes, tight: only if it has no side jacks (check) |
| SOMA Pulsar-23 | 380 × 280 × 80 | no | yes |
| Behringer RD-8 MKII | 498 × 265 × 77 | no | no |
| Vermona DRM1 MKIV desktop | 483 × 225 × 125 | no | no |

![margin case: the light floor marking is the largest drum box footprint](render-margin.svg)

## Later, maybe

Not part of the build now. Worth revisiting if the need shows up.

### FX patch strip

A small strip of ¼" sockets standing between the pedal tray and the power bay: AUX 1 send, AUX 2 send, return A L/R (→ ch 8), return B L/R (→ ch 7). Short permanent cables run behind it to the L6max; pedals plug into its front. It lets you re-wire pedals without reaching into the L6max's crowded top panel. Today the L6max sits right next to the pedals, so pedals plug straight into it instead. The 20 mm gap in the plan is kept free for it. Building it means soldering panel sockets, or using solder-free D-size ¼" feed-through couplers.

### DB25 for the hinge

Only worth it if the lid comes off often: the whole hinge loom would then unplug with one connector. There's no patchbay involved. A DB25 "snake" is a fan-out cable: one DB25 connector at one end, 8 separate tails at the other (TASCAM analog pinout: each channel gets its own hot / cold / ground pins).

- **Each half** gets one fan-out snake. Its DB25 end sits on a small plate at the hinge edge, and its 8 tails plug straight into the devices on that side.
- **Across the hinge**, a short DB25 male–male jumper, or a female–female coupler if the two snake ends meet directly.
- **Mapping**: channel *n* on one side's tails is channel *n* on the other side's. Labelling the tails is all the "dispatching" there is.
- **The catch here**: off-the-shelf tails are ¼" TRS with fixed lengths. In the lid every jack is 3.5 mm, so you'd need adapters. I'm not aware of ready-made DB25 snakes with DIN tails, so MIDI would need a soldered breakout (one DB25 channel can carry one MIDI link on pins 4 / 5 + shield). Cost ≈ $190–390 (Hosa snakes ≈ $78–85 each).

## Custom cables

Yes, making your own cables is normal, and it's what makes the 30–45 mm clearances work.

- **¼" mono (TS)**, pedal-to-pedal and any right-angle ¼" ends you need: solderless kits (George L's .155, Evidence Audio SIS, D'Addario solderless pedalboard kit) with pancake plugs. About 5 minutes per end.
- **¼" TRS** (main outs to the I/O panel) and anything that must last: solder Neutrik right-angle plugs (NP2RX-B mono, NP3RX-B stereo) onto thin instrument cable. About 10 minutes per end.
- **MIDI** and **3.5 mm** cables: buy them. Right-angle DIN plugs save space behind the Hapax, which also has TRS MIDI.
- Tools: a temperature-controlled iron, heat shrink, a stripper, and a cable tester (e.g. Behringer CT100).

## Budget

Estimates in USD, excluding tax, shipping, tools and the gear you already own. The prices come from a few retailer pages in Nov 2026 (Hosa DB25 snakes ≈ $78–85, Strymon Ojai $169, Intellijel TPS80W up to $239, Tiptop 126HP rails $82 CAD per pair). Everything else is a rough estimate.

| item | bought / DIY | low | high |
| --- | --- | --- | --- |
| case shell: ply, laminate or paint, glue, rivets | DIY | 120 | 250 |
| flight-case hardware: extrusions, ball corners, 3–4 latches, 2 handles, piano hinge, 2 lid stays, feet | bought | 250 | 450 |
| eurorack rails, 4 pairs (3 × 3U + 1U), 168HP cut to 150HP, + sliding nuts | bought | 120 | 300 |
| pod: ply cheeks, back panel, ribbons, barrel jack, wire | DIY + bought parts | 20 | 40 |
| Intellijel TPS80W + 90 W brick | bought | 240 | 240 |
| blanks (240HP of 3U + ~90HP of 1U) + 2 custom 1U brush panels | DIY (cut 2 mm aluminium) or bought | 40 | 250 |
| deck, trays, templates, EVA foam, keeper bar | DIY | 60 | 120 |
| 3M Dual Lock | bought | 20 | 35 |
| printed lip clips + brick cradles | ordered printed (PETG/ASA) | 30 | 80 |
| 4-outlet strip, recessed cable port / inlet, 2-port USB-C charger | bought | 55 | 110 |
| isolated pedal supply, only once there's a 2nd pedal | bought, can wait | 0 | 300 |
| hinge loom: 6 ready-made cables (3.5 ↔ ¼" right-angle, 3.5 ↔ 3.5, DIN), DC lead, sleeve, zip ties | bought | 50 | 100 |
| external I/O panel (D-size feed-throughs, plate) | DIY + bought parts | 40 | 100 |
| cables inside the bottom (pedal chain, DrumBrute → L6max, Hapax MIDI), solderless kit, tester | DIY + bought parts | 150 | 300 |
| **total** | | **≈ 1,200** | **≈ 2,670** |

Cheaper ways to do it: cut the blanks from aluminium sheet yourself (−$100–200) and use generic rails instead of Tiptop (−$100).

### Price and effort per part

| part | ≈ USD | ≈ effort [estimate] |
| --- | --- | --- |
| case shell + flight-case hardware | 370–700 | 15–25 h: cut panels, edge extrusions, hinge, stays, latches, handles |
| eurorack pod in the lid (rails, TPS80W, cheeks, blanks, 1U brush panels) | 420–830 | 6–10 h |
| bottom interior (deck, trays, pockets, foam, Dual Lock, printed clips) | 110–235 | 8–12 h, mostly the 12 mm pocket templates |
| power (strip, inlet, USB-C charger; pedal supply later) | 55–410 | 1–2 h |
| cables (hinge loom, I/O panel, local cables) | 240–500 | 4–6 h |
| **total** | **≈ 1,200–2,670** | **≈ 35–55 h** |

### Shell: build it or have it built

The shell is the biggest single job, and the only part a shop can take over without compromise.

- **Shop-built to your dimensions**: custom ATA road-case makers take exact inner dimensions, a hinged clamshell lid, and handle and latch positions. You still build the eurorack pod, deck and trays and screw them in. Price from [Road Case Designer](https://build.roadcasedesigner.com/)'s own price calculator (queried Nov 2026, excluding shipping and tax):

  | build | painted inside, ¼" ply | carpet lined, ¼" ply | painted inside, ½" ply |
  | --- | --- | --- | --- |
  | **Ready-Made** (they build it) | **$631** | $658 | $652 |
  | **DIY** (kit you assemble) | $453 | $472 | $468 |

  Values to enter (Imperial, interior dimensions): **Length 31.25", Width 18.5", Height 8.25", Lid height 4.75"** (= 794 × 470 × 210 mm, lid 121 mm, base ≈ 89 mm), Lid type **Hinge Lid**, Wheels **No Wheels** (casters add ≈ $229), Interior **Black Paint**. The lid range is 3–7", so 4.75" is fine. Lid stays (≈ $30–50) aren't in the configurator; add them yourself. ¼" ply is the standard; screw the eurorack pod through the lid back with T-nuts rather than into the ¼" walls.

  At ≈ $631 ready-made, against $370–700 + 15–25 h for full DIY, the shop-built shell is the obvious choice. [roadcases.com](https://www.roadcases.com/3dcase) is a second place to get a quote (within a business day).

  **Landed in Canada, CAD** (80 × 47 × 21 cm entered in metric: Ready-Made $632.88, DIY kit $454.02; 1 USD ≈ 1.42 CAD, late Nov 2026):

  | | Ready-Made | DIY kit |
  | --- | --- | --- |
  | case | US$633 | US$454 |
  | UPS to Canada [estimate: boxed ≈ 90 × 57 × 32 cm, billed on size ≈ 33 kg; the kit ships flat] | US$150–250 | US$60–120 |
  | in CAD, + 2.5 % card FX fee | C$1,140–1,285 | C$750–835 |
  | duty | C$0 if US-made (CUSMA) | C$0 if US-made |
  | GST/HST on case + shipping | 5 % AB → 15 % Atlantic: C$56–188 | C$37–122 |
  | UPS brokerage fee | C$40–75 | C$30–60 |
  | **total, Alberta (5 %)** | **≈ C$1,240–1,420** | **≈ C$815–935** |
  | **total, Ontario (13 %)** | **≈ C$1,330–1,520** | **≈ C$870–1,000** |
  | **total, Québec / Atlantic (≈ 15 %)** | **≈ C$1,350–1,550** | **≈ C$890–1,020** |

  Before ordering, ask them: do they ship to Canada (the site doesn't say), the real shipping quote, and whether the case is US-made. Cases By Source also manufactures overseas; a non-US-made case pays MFN duty on top, and any Canada–US counter-tariffs in force at the time would apply as well (neither checked).

  **Montréal**: the courier collects GST (5 %) at the door; QST (9.975 %) on imports isn't collected at the border, as far as I know, and is meant to be self-assessed. So expect ≈ **C$1,240–1,420** at delivery for Ready-Made (≈ C$815–935 for the kit), up to ≈ C$1,350–1,550 (C$890–1,020) with QST.

  **Local quotes, no customs or brokerage**: [Creopack](https://creopack.com/en/our-solutions/shipping-cases) (ATA "Creocase" road cases, built in its Montréal plants), [Multi-Caisses](https://multicaisses.com/) (custom road and rack cases, has built for the Canadiens), [Caisse Design](https://caissedesign.ca/en/) (ATA-300 cases since 1994, location not checked). Send them the inner dimensions (790 × 465 × 205 mm, lid 120 mm), hinged clamshell lid, no foam, painted inside, 2 handles on the short ends of the bottom, 3 latches on the front.
- **Stock (off-the-shelf) flight cases**: fixed sizes, and lids are usually shallow (≈ 50–100 mm). The eurorack needs ≈ 115 mm in the lid (45 for knobs + 70 for module depth), so a stock case means a bigger box than needed, or dropping the clamshell idea. Not recommended.
- **Ready-made eurorack performance cases** (e.g. Intellijel 7U Performance, 2 × 3U + 1U at 104HP, $749): eurorack only, and DFAM can't share a 104HP row with the Model D (130HP) or the Proton (140HP). It would also be a second box for the desktop gear. No.

## Check before cutting

- [ ] Each device with plugs in: real footprint, which sides have jacks, plug protrusion. The Hapax jack layout is assumed.
- [ ] L6max: the underside thread, and the height of right-angle plugs on its top jacks (must stay under 85 mm with the lid closed).
- [ ] Your real power bricks and strip fit in 179 × 165 mm.
- [ ] Proton depth, where its MIDI In and VCA 1 out are on the panel (sets the 1U brush panel positions), and the depth of any planned modules (≤ 45 mm in row 3's free 20HP, ≤ 65 mm elsewhere).
- [ ] Proton MIDI channel set before racking; Model D channel set over USB after racking.
- [ ] Lid closed with all patch cables in: nothing touches.
- [ ] Reach to the L6max over the Hapax during a set (mock it up with cardboard).
- [ ] Open-lid stability on the real table.
