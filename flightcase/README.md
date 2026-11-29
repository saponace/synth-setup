# Flight case

Clamshell case. When open, the lid stands up behind the desktop gear. The lid is **all eurorack**, and that now includes the L6max (in the Zoom ERL-6 adapter). The bottom holds the Hapax, a swappable drum tray, a pedal tray and all the power. One 120 V cable goes in. Donner B1 and Shruthi-1 are out of the setup.

## Size

| | inner | outer (7 mm board + extrusion) |
| --- | --- | --- |
| width | 660 | ≈ 680 |
| depth | 550 | ≈ 570 |
| height closed | 85 bottom + 120 lid | ≈ 235 incl. feet |
| open footprint | | ≈ 700 deep × 675 tall |
| weight, loaded | | ≈ 17–21 kg (estimate) |

- **Width 660**: the L6max moved up into the lid, so the front row is only the Hapax (30 + 358 + 30), plus a 242 mm column for the pedals and power. 660 fits 126HP rails (640 mm) plus two 10 mm cheeks. That's 70 mm narrower than with the L6max on the bottom, and the lid goes from 41 % to 56 % used.
- **Depth 550**: Hapax 206 + 45 for rear plugs + DrumBrute 243 + 43 for rear plugs. That holds 4 × 3U rows. It can't get shallower while a ~340 × 245 drum machine sits behind the Hapax. Putting it beside the Hapax needs about 820 mm of width instead.
- **Height**: 85 inside the bottom (the Hapax is 58 mm tall), 120 inside the lid: 45 in front of the panels for knobs and right-angle plugs, 70 behind for modules and the TPS80W.

### Cost of putting the L6max in the lid

- It's ~60 cm from the front edge and vertical, the same reach as the synths. If mixing feels too far away during a set, the fallback is the L6max back on the bottom and a ≈ 750 mm wide case (the previous commit on this branch).
- All its jacks are on its face, so everything plugged into it needs **right-angle ¼" plugs** for the lid to close.
- Its microSD slot and USB-C power port are on its right side. Once racked, the right side is probably behind the panel line (not checked). Leave the card in and pull recordings over USB (the L6max has a file-transfer mode). The hidden USB-C port is useful: it can power the L6max instead of the ERL-6 converter.

## Bottom half

![bottom half plan](bottom-plan.svg)

Every edge with jacks gets a hatched clearance strip. Assumed jack positions: Hapax and DrumBrute on the rear (DrumBrute confirmed by Arturia), MS-70CDR+ in/out on the sides with DC and USB on the rear. As you asked, the Hapax and DrumBrute get 30 mm on both sides regardless. **Measure your own units with plugs inserted before you cut anything.**

### Fixing the machines

The stack, from the bottom up: case floor → **6 mm ply deck** on threaded inserts → **12 mm ply template** with one pocket per device (pocket = device + 2 mm, lined with 2 mm EVA foam or felt). The pockets stop sliding. The fixings below stop lifting, because the lid is full of eurorack and can't press the gear down with foam.

| part | fixed how | hold-down |
| --- | --- | --- |
| Hapax | permanent pocket in the deck | 2 printed **lip clips** fixed at the rear corners + 1 removable front clip on a thumbscrew + 2 strips of 3M Dual Lock |
| **Drum tray** (DrumBrute today) | removable tray: 6 mm base + 12 mm template, sits on cleats, 4 thumbscrews into inserts | lip clips + Dual Lock, same as the Hapax |
| **Pedal tray** | removable tray, flat 6 mm ply, 2–3 cable slots | Dual Lock under every pedal, the pedalboard standard. Use pancake (flat right-angle) plugs, because the side gaps are 25–30 mm |
| FX patch strip | aluminium or ply strip of ¼" jacks, screwed in front of the power bay | — |
| bricks, strip | power strip on keyhole screws; bricks in ply cradles or on cable-tie mounts + hook-and-loop straps | — |

- **Lip clip**: an L-shaped block with a 3 mm lip that hooks over the device's top edge, clear of knobs and jacks. Slide the device under the two rear clips, then lock the front. Order them printed in **PETG or ASA, not PLA** (PLA softens in a hot car).
- Dual Lock (3M SJ3550) is far stronger than hook-and-loop. Small patches are enough.
- Hard touring: add a keeper bar, a foam-lined batten across the Hapax and drum tray on thumbscrews.

## Lid

![lid front](lid-front.svg)

- 4 rows of 126HP. Build cheeks, rails and back panel as a removable **pod** that screws into the lid.
- Proton 80 + 46 free / Model D 70 + 56 / DFAM 60 + 66 / L6max 66 + 6HP brush pass-through + 54. That's **222HP free**.
- The TPS80W sits behind row 2. Model D is only 30 mm deep, and from there the ribbons reach rows 1 and 3. Anything added to row 2 later must be ≤ 45 mm deep. Use 40–50 cm ribbons for the Proton and the L6max.
- The **brush pass-through** (a blank with a brush slot) next to the L6max is where the harness pigtails come out to the L6max jacks and the modules. No I/O panel to make.

## Side section, closed and open

![side section](side-section.svg)

- Piano hinge along the full back edge, plus 2 lid stays set to 95–100°. Side handles and 3 butterfly latches go on the **bottom** shell, which carries most of the weight.
- Stability [estimate]: about 7 kg in the lid hanging 130 mm behind the hinge, against about 12 kg in the bottom centred 285 mm in front of it. It shouldn't tip at ≤ 110°. Check it with the real gear.
- Don't run it closed. Drill vent holes in the power-bay wall.

## L6max channels (8 strips)

With Donner and Shruthi gone, the Proton takes Shruthi's strip and Donner's strip becomes the flex strip. Strips 1–4 are mono XLR/TRS combo inputs (TRS takes up to +24 dBu, so eurorack level is fine). Strips 5–8 are stereo line inputs with a −20 dB pad.

| strip | input | source | via |
| --- | --- | --- | --- |
| 1 | mono | DrumBrute mix | snake A |
| 2 | mono | DrumBrute kick | snake A |
| 3 | mono | DFAM | short patch cable in the lid |
| 4 | mono | Model D | short patch cable in the lid |
| 5 | stereo, pad | Minilogue XD (external) | I/O panel → snake A |
| 6 | stereo, pad | **Proton** (was Shruthi) | short patch cable in the lid |
| 7 | stereo, pad | **flex**: FX return B, or a 9th source (was Donner) | snake A |
| 8 | stereo | FX return A (AUX 1) | snake A |

The root README, and possibly the Hapax project files in `hapax-sd/`, still describe Donner and Shruthi; they aren't updated here. If a 9th source ever shows up, the worst case is two instruments sharing one strip: put a small eurorack mixer in row 4 (54HP free) and sum, for example, DFAM + a future eurorack drum module into strip 3.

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
- **C** puts a pedal in line with one instrument: no strip, no send, but only that instrument gets it. For a lid instrument, the insert goes down and back up on the 4 spare lines of snake B.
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

## Hinge harness

Patch cables can't cross the seam, so everything between the halves goes through the harness. It's all off-the-shelf, nothing to solder:

| line | snake A (DB25 ↔ 8 × ¼" TRS) | snake B (DB25 ↔ 8 × ¼" TRS) |
| --- | --- | --- |
| 1 | DrumBrute mix → strip 1 | AUX 1 send → FX strip |
| 2 | DrumBrute kick → strip 2 | AUX 2 send → FX strip |
| 3–4 | XD L/R → strip 5 | main L/R → I/O panel |
| 5–6 | FX return A L/R → strip 8 | spare (inserts, 2nd drum box outs) |
| 7–8 | FX return B L/R → strip 7 | spare |

- Plus **4 long 3.5 mm patch cables** for Hapax CV/gate (CV 1 → Model D cutoff, Gate 1 → DFAM ADV/CLOCK, 2 spare), **1 MIDI cable** (Hapax → Proton / Model D), and the **15 V DC** lead.
- Each snake is two halves joined by a **DB25 female–female coupler** on a small plate at the hinge. Lid side: TRS pigtails through the brush slot into the L6max. Bottom side: pigtails to the DrumBrute, I/O panel and FX strip. Unplug 2 DB25s, the CV cables, MIDI and DC, and the lid comes off.
- TRS-ended snakes work fine in the TS jacks of unbalanced gear.
- Cross close to the hinge axis, in braided sleeve with a service loop.

## Upgrade paths

| change | what to do |
| --- | --- |
| DrumBrute → another hardware drum box | cut a new 12 mm template for the drum tray. Fits anything ≤ 345 × 245 × 60. Its outs use snake A lines 1–2, plus snake B spares if it has more |
| DrumBrute → eurorack drums | modules go in rows 3/4 (66 + 54HP free) and patch straight into strips 1–2 in the lid. Snake A lines 1–2 are then free, and the drum tray becomes a second pedal tray or a spot for another desktop box |
| more pedals | Dual Lock on the pedal tray (2 × 2 MS-size slots, or 2 larger pedals), a spare output on the pedal supply, routing per A/B/C above |
| more eurorack | 222HP free; watch +12 V (≈ 0.9 A left) and keep row 2 ≤ 45 mm deep |
| 9th sound source | sum two sources in a small eurorack mixer in row 4 |

## Custom cables

Yes, making your own cables is normal, and it's what makes the 25–45 mm clearances work.

- **¼" mono (TS)**, pedal-to-pedal and synth → mixer: solderless kits (George L's .155, Evidence Audio SIS, D'Addario solderless pedalboard kit) with pancake plugs.
- **¼" TRS** and anything that must last: solder Neutrik right-angle plugs (NP2RX-B mono, NP3RX-B stereo) onto Canare GS-6 or Mogami 2524. Every plug on the L6max face must be right-angle.
- **MIDI**: solder 5-pin DIN onto 2-core shielded cable (pins 4 and 5, shield on pin 2). Right-angle DIN plugs save space behind the Hapax, which also has TRS MIDI.
- **Snakes** (DB25 ↔ TRS) and 3.5 mm patch cables: buy them.
- Tools: a temperature-controlled iron, heat shrink, a stripper, and a cable tester (e.g. Behringer CT100).

## Budget

Estimates in USD, excluding tax, shipping, tools and the gear you already own. The prices come from a few retailer pages in Nov 2026 (ERL-6 ≈ $131 at zZounds, Hosa DB25 snakes ≈ $78–85, Strymon Ojai $169, Intellijel TPS80W up to $239, Tiptop 126HP rails $82 CAD per pair). Everything else is a rough estimate.

| item | bought / DIY | low | high |
| --- | --- | --- | --- |
| case shell: ply, laminate or paint, glue, rivets | DIY | 120 | 250 |
| flight-case hardware: extrusions, ball corners, 3–4 latches, 2 handles, piano hinge, 2 lid stays, feet | bought | 250 | 450 |
| eurorack rails, 4 pairs × 126HP + sliding nuts | bought | 100 | 250 |
| pod: ply cheeks, back panel, ribbons, barrel jack, wire | DIY + bought parts | 20 | 40 |
| Intellijel TPS80W + 90 W brick | bought | 240 | 240 |
| blanks (222HP) + brush pass-through | DIY (cut 2 mm aluminium) or bought | 40 | 250 |
| Zoom ERL-6 | bought | 130 | 130 |
| deck, trays, templates, EVA foam, keeper bar | DIY | 60 | 120 |
| 3M Dual Lock | bought | 20 | 35 |
| printed lip clips + brick cradles | ordered printed (PETG/ASA) | 30 | 80 |
| power strip, recessed cable port / inlet | bought | 40 | 90 |
| isolated pedal supply (Ojai → Cioks DC7) | bought, can wait | 170 | 300 |
| harness: 4 DB25 snakes + 2 couplers, CV + MIDI cables | bought | 160 | 380 |
| FX patch strip + external I/O panel (D-size feed-throughs, plate) | DIY + bought parts | 60 | 150 |
| custom cables: right-angle plugs, bulk cable, solderless kit, tester | DIY + bought parts | 200 | 350 |
| **total** | | **≈ 1,650** | **≈ 3,150** |

Cheaper ways to do it, roughly −$500 to −$700 off the realistic middle (≈ $2,200):

- Wait on the pedal supply until there's a 2nd pedal. Keep the AD-16 for now (−$170–300).
- Use a fixed loom of individual cables in sleeve instead of DB25 snakes. The lid is then no longer detachable (−$100–280).
- Cut the blanks from aluminium sheet yourself (−$100–200).
- Use generic rails instead of Tiptop (−$100).

For comparison, a road-case shop quote for a custom case this size with fitted interior runs several hundred to over $1,000 [rough, not quoted]. That's for the shell and interior only, before any of the eurorack, power or harness parts.

## Check before cutting

- [ ] Each device with plugs in: real footprint, which sides have jacks, plug protrusion. The Hapax jack layout is assumed.
- [ ] L6max in the ERL-6: depth behind the panel, whether its right side (microSD, USB-C) is reachable, plug height on its face.
- [ ] Proton depth, and the depth of any planned modules (≤ 45 mm in row 2, ≤ 65 mm elsewhere).
- [ ] Lid closed with all plugs in: nothing touches.
- [ ] Your reach to the L6max in the lid during a set (mock it up with a cardboard lid before building).
- [ ] Open-lid stability on the real table.
