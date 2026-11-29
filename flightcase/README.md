# Flight case

Clamshell case. When open, the lid stands up behind the desktop gear. The lid is **all eurorack**, including the L6max (in the Zoom ERL-6 adapter). The bottom holds the Hapax and the DrumBrute side by side at the front, with a pedal tray and all the power behind them. One 120 V cable goes in. Donner B1 and Shruthi-1 are out of the setup.

## Size

| | inner | outer (7 mm board + extrusion) |
| --- | --- | --- |
| width | 790 | ≈ 810 |
| depth | 465 | ≈ 485 |
| height closed | 85 bottom + 120 lid | ≈ 235 incl. feet |
| open footprint | | ≈ 615 deep × 590 tall |
| weight, loaded | | ≈ 17–21 kg (estimate) |

- **Width 790**: 30 + Hapax 358 + 30 (one gap shared by both machines) + DrumBrute 342 + 30. That fits 150HP rails (762 mm, cut from 168HP) plus two 14 mm cheeks, which is enough for **Model D + DFAM on one row** (130HP).
- **Depth 465**: front row 295 (DrumBrute 243 + 43 for rear plugs), plus 170 behind it for a row of 4 pedals (133 + 32 for rear DC plugs) and the power bay. That's 3 × 3U rows plus a 1U utility row in the lid.
- **Height**: 85 inside the bottom (the Hapax is 58 mm tall), 120 inside the lid: 45 in front of the panels for knobs and right-angle plugs, 70 behind for modules and the TPS80W.

### Wide vs tall

The previous commit on this branch has the tall layout, with the DrumBrute behind the Hapax.

| | tall (previous) | **wide (this)** |
| --- | --- | --- |
| outer W × D × H | 680 × 570 × 235 | 810 × 485 × 235 |
| closed footprint | 0.39 m² | 0.39 m² |
| open, deep × tall | 700 × 675 | 615 × 590 |
| eurorack face, distance from front edge | ≈ 615 | **≈ 530** |
| DrumBrute | behind the Hapax | **front row, next to the Hapax** |
| pedals | 2 × 2 grid beside the Hapax | row of 4 behind the Hapax |
| eurorack free | 222HP | 174HP + a 1U row |

The footprint is the same, but the wide layout puts both instruments in reach and brings the lid ~8 cm closer and ~8 cm lower. The cost is an 81 cm long box to carry. Put the handles on the short ends.

### Cost of putting the L6max in the lid

- It's ~53 cm from the front edge and vertical. It goes in the lowest 3U row, which is the closest to your hands.
- All its jacks are on its face, so everything plugged into it needs **right-angle ¼" plugs** for the lid to close.
- Its microSD slot and USB-C power port are on its right side. Once racked, the right side is probably behind the panel line (not checked). Leave the card in and pull recordings over USB (the L6max has a file-transfer mode). The hidden USB-C port is useful: it can power the L6max instead of the ERL-6 converter.

## Bottom half

![bottom half plan](bottom-plan.svg)

Every edge with jacks gets a hatched clearance strip. Assumed jack positions: Hapax and DrumBrute on the rear (DrumBrute confirmed by Arturia), MS-70CDR+ in/out on the sides with DC and USB on the rear. The Hapax and DrumBrute get 30 mm on each side, with the gap between them shared. **Measure your own units with plugs inserted before you cut anything.**

### Fixing the machines

The stack, from the bottom up: case floor → **6 mm ply deck** on threaded inserts → **12 mm ply template** with one pocket per device (pocket = device + 2 mm, lined with 2 mm EVA foam or felt). The pockets stop sliding. The fixings below stop lifting, because the lid is full of eurorack and can't press the gear down with foam.

| part | fixed how | hold-down |
| --- | --- | --- |
| Hapax | permanent pocket in the deck, front-left | 2 printed **lip clips** fixed at the rear corners + 1 removable front clip on a thumbscrew + 2 strips of 3M Dual Lock |
| **Drum tray** (DrumBrute today), front-right | removable tray: 6 mm base + 12 mm template, sits on cleats, 4 thumbscrews into inserts | lip clips + Dual Lock, same as the Hapax |
| **Pedal tray**, back-left | removable tray, flat 6 mm ply, 2–3 cable slots | Dual Lock under every pedal, the pedalboard standard. Use pancake (flat right-angle) plugs: the gaps are 30 mm at the sides and 32 mm at the back |
| FX patch strip | aluminium or ply strip of ¼" jacks, standing between the pedals and the power bay | — |
| bricks, strip | power strip on keyhole screws along the back wall; bricks in ply cradles or on cable-tie mounts + hook-and-loop straps | — |

- **Lip clip**: an L-shaped block with a 3 mm lip that hooks over the device's top edge, clear of knobs and jacks. Slide the device under the two rear clips, then lock the front. Order them printed in **PETG or ASA, not PLA** (PLA softens in a hot car).
- Dual Lock (3M SJ3550) is far stronger than hook-and-loop. Small patches are enough.
- Hard touring: add a keeper bar, a foam-lined batten across the Hapax and drum tray on thumbscrews.
- The 38 mm strip between the pedal tray and the front row is the cable channel. The hinge loom lands there.

## Lid

![lid front](lid-front.svg)

- 3 rows of 3U plus 1 row of 1U, 150HP wide. Build cheeks, rails and back panel as a removable **pod** that screws into the lid.
- Proton 80 + 70 free / Model D 70 + DFAM 60 + 20 free / L6max 66 + 84 free / 1U: 30HP brush pass-through + 120HP. That's **174HP of 3U free**, plus the 1U row (Intellijel-format 1U tiles: mults, attenuators, headphone amp, or blank).
- The TPS80W sits behind row 2. Model D (30 mm) and DFAM (26 mm) are both shallow there, and the ribbons reach rows 1 and 3. A module added to row 2's last 20HP must be ≤ 45 mm deep.
- The **brush pass-through** in the 1U row (a blank with a brush slot) is right under the L6max. The hinge loom comes out there to the L6max jacks and the modules. No I/O panel to make.

## Side section, closed and open

![side section](side-section.svg)

- Piano hinge along the full back edge, plus 2 lid stays set to 95–100°. Side handles and 3 butterfly latches go on the **bottom** shell, which carries most of the weight.
- Stability [estimate]: about 7 kg in the lid hanging 130 mm behind the hinge, against about 12 kg in the bottom centred ~240 mm in front of it. It shouldn't tip at ≤ 110°. Check it with the real gear.
- Don't run it closed. Drill vent holes in the power-bay wall.

## L6max channels (8 strips)

With Donner and Shruthi gone, the Proton takes Shruthi's strip and Donner's strip becomes the flex strip. Strips 1–4 are mono XLR/TRS combo inputs (TRS takes up to +24 dBu, so eurorack level is fine). Strips 5–8 are stereo line inputs with a −20 dB pad.

| strip | input | source | via |
| --- | --- | --- | --- |
| 1 | mono | DrumBrute mix | loom |
| 2 | mono | DrumBrute kick | loom |
| 3 | mono | DFAM | short patch cable in the lid |
| 4 | mono | Model D | short patch cable in the lid |
| 5 | stereo, pad | Minilogue XD (external) | I/O panel → loom |
| 6 | stereo, pad | **Proton** (was Shruthi) | short patch cable in the lid |
| 7 | stereo, pad | **flex**: FX return B, or a 9th source (was Donner) | loom |
| 8 | stereo | FX return A (AUX 1) | loom |

The root README, and possibly the Hapax project files in `hapax-sd/`, still describe Donner and Shruthi; they aren't updated here. If a 9th source ever shows up, the worst case is two instruments sharing one strip: put a small eurorack mixer in row 3 (84HP free) and sum, for example, DFAM + a future eurorack drum module into strip 3.

## Pedals (up to 4)

The L6max has **2 mono AUX sends** (pre/post fader selectable). Returns come back on stereo strips. The FX patch strip in the bottom gives you AUX 1, AUX 2, return A L/R and return B L/R as jacks next to the pedals, so re-routing never means touching the L6max.

```mermaid
flowchart LR
    subgraph A["A · one chain, 1 strip"]
        A1["AUX 1"] --> A2["drive / filter"] --> A3["mod"] --> A4["MS-70CDR+<br/>stereo out"] --> A5["strip 8"]
    end
    subgraph B["B · two chains, 2 strips"]
        B1["AUX 1"] --> B2["delay"] --> B3["strip 8"]
        B4["AUX 2"] --> B5["reverb"] --> B6["strip 7"]
    end
    subgraph C["C · insert, 0 strips"]
        C1["DFAM"] --> C2["drive pedal"] --> C3["strip 3"]
    end
```

- **A** is where to start: one serial chain on AUX 1, with each channel's send knob choosing how much of it goes to the pedals. Order: drive/filter → modulation → delay → reverb.
- **B** spends the flex strip so that two independent effects can be sent separately (e.g. delay on the drums only, reverb on the synths).
- **C** puts a pedal in line with one instrument: no strip, no send, but only that instrument gets it. For a lid instrument, the insert needs 2 extra loom cables (down to the pedal and back up).
- Power: one **isolated multi-output pedal supply** in the power bay. The MS-70CDR+ wants 9 V centre-negative and comes with a 500 mA adapter (AD-16), so give it an output rated ≥ 500 mA.

## Power

Eurorack runs on ±12 V. Only **15 V DC** crosses the hinge, and the busboard in the lid makes the rails.

| module | HP | depth | +12 V | source |
| --- | --- | --- | --- | --- |
| Proton | 80 | 45 mm | ≈ 800 mA | [ModularGrid](https://modulargrid.net/e/behringer-proton-) (manual: 12 V 1 A standalone) |
| Model D | 70 | 30 mm | 583 mA | [ModularGrid](https://modulargrid.net/e/behringer-model-d) |
| DFAM | 60 | 26 mm | 230 mA | [Moog support](https://inmusicsupport.freshdesk.com/en/support/solutions/articles/69000840755) |
| L6max via ERL-6 | 66 | 47 mm | ≈ 500 mA | 5 W max (Zoom spec) through the ERL-6's 12 V → 5.6 V converter [estimate] |
| **total** | 276 | | **≈ 2.1 A of 3 A** | none of these use −12 V |

**Intellijel TPS80W** (+12 V 3 A / −12 V 3 A / +5 V 1.5 A, 20 headers), powered by a 15 V 90 W Mean Well brick (GSM90A15, 2.5 × 5.5 mm barrel) through a panel-mount barrel jack on the pod's back. If expansion pushes +12 V past ~2.5 A, either power the L6max from its USB-C port instead (−0.5 A), or daisy-chain a second TPS busboard off the same brick (Intellijel's manual, option three).

```mermaid
flowchart LR
    WALL["120 V wall"] --> INLET["recessed inlet<br/>right wall"] --> STRIP["power strip"]
    STRIP --> B90["15 V 90 W brick"]
    B90 -- "15 V DC across hinge" --> TPS["TPS80W (lid)"]
    TPS --> PROTON["Proton"] & MODELD["Model D"] & DFAM["DFAM"] & L6["L6max via ERL-6"] & EXP["expansion"]
    STRIP --> BH["Hapax PSU 15 V 1.2 A"] --> HAPAX["Hapax"]
    STRIP --> BD["DrumBrute PSU"] --> DBI["DrumBrute Impact"]
    STRIP --> BP["isolated pedal supply"] --> PEDALS["MS-70CDR+ + pedals 2–4"]
```

- **Mains, no hand-wiring**: either a power strip whose cord exits through a recessed cable-port dish, or a C14 panel-mount extension feeding a strip that has a C14 input. Mains on the right side, audio on the left.

## Hinge loom

Patch cables can't cross the seam when the lid shuts, so every connection between the halves runs through the hinge. None of the options below needs a patchbay. In the DB25 option, the joint at the hinge is a ~$10 DB25 female–female adapter, not a patchbay.

| | A · DB25 snakes | B · store-bought cables, bundled | **C · custom-length loom (chosen)** |
| --- | --- | --- | --- |
| what | 4 × (DB25 ↔ 8 × ¼" TRS) snakes, 2 couplers at the hinge, plus separate CV / MIDI / DC | ~17 ready-made right-angle cables in standard lengths (0.5 / 1 m), in braided sleeve | ~17 cables cut to length, made with a solderless kit for ¼" TS, soldered for TRS / 3.5 mm; MIDI and CV bought |
| cost | ≈ $190–390 | ≈ $200–300 | ≈ $120–300 (plugs are most of it) |
| your time | ~1 h | ~1–2 h | ~3–4 h with solderless TS, ~6–8 h if everything is soldered, + 1–2 h sleeving |
| tidiness | snakes come in ~1–3 m lengths, so you coil the excess somewhere in the case | 10–30 cm of slack per cable to tuck in | exact lengths, thinnest bundle (~25–30 mm) |
| removing the lid | 2 DB25s + CV / MIDI / DC | unplug ~17 ends on the lid side, pull the bundle through the brush slot (~5 min) | same as B |
| reliability | factory-made | factory-made | as good as your plugs. Test every cable |
| re-routing | lines fixed by the snake channel | replug at the devices | replug at the devices |

**Chosen: C.** It's the cheapest, the tidiest, and the most flexible. The snakes only win if you plan to remove the lid often, and they leave you coiling 1–3 m of excess cable. B is the fallback for any cable whose standard length happens to fit, and for MIDI and 3.5 mm CV, which aren't worth making.

### Loom cable list

The lengths assume the wide layout: bottom device → back of the case → hinge loop (~15 cm) → brush slot in the 1U row → jack in the lid. Measure each run with string on the built case and add 10 cm.

| # | from (bottom) | to (lid) | ends | ≈ length |
| --- | --- | --- | --- | --- |
| 1 | DrumBrute mix out | L6max strip 1 | ¼" TS ↔ ¼" TS | 0.9 m |
| 2 | DrumBrute kick out (3.5 mm) | L6max strip 2 | 3.5 TS ↔ ¼" TS | 0.9 m |
| 3–4 | I/O panel, XD L/R | L6max strip 5 | ¼" TS ↔ ¼" TS | 1.0 m |
| 5–6 | FX strip, return A L/R | L6max strip 8 | ¼" TS ↔ ¼" TS | 0.5 m |
| 7–8 | FX strip, return B L/R (later) | L6max strip 7 | ¼" TS ↔ ¼" TS | 0.5 m |
| 9–10 | FX strip, AUX 1/2 send | L6max AUX 1/2 | ¼" ↔ ¼" | 0.5 m |
| 11–12 | I/O panel, main L/R | L6max master out | ¼" TRS ↔ ¼" TRS | 1.0 m |
| 13–16 | Hapax CV/gate 1–2 | Model D cutoff, DFAM ADV/CLOCK, 2 spare | 3.5 ↔ 3.5 (bought) | 1.0 m |
| 17 | Hapax MIDI out | Proton / Model D MIDI in | DIN or TRS-A (bought) | 1.1 m |
| — | 15 V brick | TPS80W barrel jack | DC, 16–18 AWG | 1.0 m |

- Every plug on the L6max face must be right-angle. The lid has 45 mm of clearance in front of the panels.
- Use thin, flexible cable (~5 mm outer diameter) for the loom: it flexes at the hinge every time you open the lid. Cross close to the hinge axis, put the whole bundle in braided sleeve with a service loop, and clamp it on both sides of the hinge so the plugs never take the strain.
- Label both ends of every cable (heat-shrink labels).

## Upgrade paths

| change | what to do |
| --- | --- |
| DrumBrute → another hardware drum box | cut a new 12 mm template for the drum tray. Fits anything ≤ 345 × 245 × 60. Re-use loom cables 1–2, and add cables if it has more outputs |
| DrumBrute → eurorack drums | modules go in rows 1–3 (70 + 20 + 84HP free) and patch straight into strips 1–2 in the lid. Loom cables 1–2 are then free, and the drum tray becomes a second pedal tray or a spot for another desktop box |
| more pedals | Dual Lock on the pedal tray (4 MS-size slots in a row, or fewer larger pedals), a spare output on the pedal supply, routing per A/B/C above |
| more eurorack | 174HP of 3U + the 1U row free; watch +12 V (≈ 0.9 A left) and keep row 2 ≤ 45 mm deep |
| 9th sound source | sum two sources in a small eurorack mixer in row 3 |

## Custom cables

Yes, making your own cables is normal, and it's what makes the 30–45 mm clearances work.

- **¼" mono (TS)**, most of the loom and pedal-to-pedal: solderless kits (George L's .155, Evidence Audio SIS, D'Addario solderless pedalboard kit) with pancake plugs. About 5 minutes per end.
- **¼" TRS** (main outs) and anything that must last: solder Neutrik right-angle plugs (NP2RX-B mono, NP3RX-B stereo) onto thin instrument cable. About 10 minutes per end.
- **MIDI**: buy right-angle DIN cables in standard lengths. To make your own, solder 5-pin DIN onto 2-core shielded cable (pins 4 and 5, shield on pin 2). Hapax also has TRS MIDI.
- **3.5 mm CV**: buy patch cables in standard lengths.
- Tools: a temperature-controlled iron, heat shrink, a stripper, and a cable tester (e.g. Behringer CT100).

## Budget

Estimates in USD, excluding tax, shipping, tools and the gear you already own. The prices come from a few retailer pages in Nov 2026 (ERL-6 ≈ $131 at zZounds, Hosa DB25 snakes ≈ $78–85, Strymon Ojai $169, Intellijel TPS80W up to $239, Tiptop 126HP rails $82 CAD per pair). Everything else is a rough estimate.

| item | bought / DIY | low | high |
| --- | --- | --- | --- |
| case shell: ply, laminate or paint, glue, rivets | DIY | 120 | 250 |
| flight-case hardware: extrusions, ball corners, 3–4 latches, 2 handles, piano hinge, 2 lid stays, feet | bought | 250 | 450 |
| eurorack rails, 4 pairs (3 × 3U + 1U), 168HP cut to 150HP, + sliding nuts | bought | 120 | 300 |
| pod: ply cheeks, back panel, ribbons, barrel jack, wire | DIY + bought parts | 20 | 40 |
| Intellijel TPS80W + 90 W brick | bought | 240 | 240 |
| blanks (174HP + 1U row) + brush pass-through | DIY (cut 2 mm aluminium) or bought | 40 | 250 |
| Zoom ERL-6 | bought | 130 | 130 |
| deck, trays, templates, EVA foam, keeper bar | DIY | 60 | 120 |
| 3M Dual Lock | bought | 20 | 35 |
| printed lip clips + brick cradles | ordered printed (PETG/ASA) | 30 | 80 |
| power strip, recessed cable port / inlet | bought | 40 | 90 |
| isolated pedal supply (Ojai → Cioks DC7) | bought, can wait | 170 | 300 |
| hinge loom: plugs, thin cable, sleeve, labels; CV + MIDI cables bought | DIY + bought parts | 120 | 300 |
| FX patch strip + external I/O panel (D-size feed-throughs, plate) | DIY + bought parts | 60 | 150 |
| cables inside the bottom (pedal chain, Hapax ↔ DrumBrute MIDI), solderless kit, tester | DIY + bought parts | 150 | 300 |
| **total** | | **≈ 1,570** | **≈ 3,040** |

Cheaper ways to do it, roughly −$370 to −$600 off the realistic middle (≈ $2,100):

- Wait on the pedal supply until there's a 2nd pedal. Keep the AD-16 for now (−$170–300).
- Cut the blanks from aluminium sheet yourself (−$100–200).
- Use generic rails instead of Tiptop (−$100).

For comparison, a road-case shop quote for a custom case this size with fitted interior runs several hundred to over $1,000 [rough, not quoted]. That's for the shell and interior only, before any of the eurorack, power or loom parts.

## Check before cutting

- [ ] Each device with plugs in: real footprint, which sides have jacks, plug protrusion. The Hapax jack layout is assumed.
- [ ] L6max in the ERL-6: depth behind the panel, whether its right side (microSD, USB-C) is reachable, plug height on its face.
- [ ] Proton depth, and the depth of any planned modules (≤ 45 mm in row 2, ≤ 65 mm elsewhere).
- [ ] Lid closed with all plugs in: nothing touches.
- [ ] Your reach to the L6max in the lid during a set (mock it up with a cardboard lid before building).
- [ ] Open-lid stability on the real table.
