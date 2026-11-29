# Flight case

Clamshell case. When open, the lid stands up behind the desktop gear and is all eurorack (Proton / Model D / DFAM, left-aligned, blanks for expansion). The bottom holds Hapax, DrumBrute Impact, L6max, MS-70CDR+ and all the power. One 120 V cable goes in.

## Size

| | inner | outer (7 mm board + extrusion) |
| --- | --- | --- |
| width | 730 | ≈ 750 |
| depth | 550 | ≈ 570 |
| height closed | 85 bottom + 120 lid | ≈ 235 incl. feet |
| open footprint | | ≈ 700 deep × 675 tall |
| weight, loaded | | ≈ 18–22 kg (estimate) |

The bottom half sets the size, not the eurorack:

- **Width 730**: front row is 30 + Hapax 358 + 30 + L6max 284 + 28 (USB-C plug on the L6max's right side). 730 also fits 140HP rails (711 mm) plus two 9.5 mm cheeks.
- **Depth 550**: Hapax 206 + 45 for rear plugs + DrumBrute 243 + 43 for rear plugs + margins. That depth holds **4 × 3U rows** (4 × 133.35 = 533), so you get a 4th row at no extra size. It's the lowest row and sits partly behind the DrumBrute, so it's the I/O + utility row.
- **Height**: Hapax is the tallest at 58 mm, so the bottom is 85 inside. The L6max has its jacks on its top panel, so use right-angle plugs there. The lid is 120 inside: 45 in front of the panels for knobs and for patch cables you leave plugged in, plus 70 behind the panels for module depth and the TPS80W.

## Bottom half

![bottom half plan](bottom-plan.svg)

Every edge with jacks gets a hatched clearance strip. Leave those empty, because that's where the plugs and cable bends go. Assumed jack positions: Hapax and DrumBrute on the rear (DrumBrute confirmed by Arturia), MS-70CDR+ in/out on both sides with DC and USB on the rear, and L6max on its top panel with USB-C power and microSD on its right side. You asked for side space on the Hapax, DrumBrute and pedal, so those get 30–35 mm on both sides whether or not they have side jacks. **Measure your own units with plugs inserted before you cut anything.**

### Fixing the machines

The stack, from the bottom up: case floor → **6 mm removable ply deck** (held by threaded inserts, so the whole layout can be redone) → **12 mm ply "template" layer** glued on top, with one pocket per device (pocket = device + 2 mm, lined with 2 mm EVA foam or felt). The pockets stop sliding. The fixings below stop the gear lifting out when the case is upside down or dropped. The lid is full of eurorack, so you can't press the gear down with lid foam the way normal flight cases do.

| device | size (mm) / weight | pocket clearance | hold-down |
| --- | --- | --- | --- |
| Hapax | 358 × 206 × 58 / 1.86 kg | 30 sides, 45 rear | 2 printed **lip clips** fixed at the rear corners + 1 removable front clip (thumbscrew), plus 2 strips of 3M Dual Lock |
| DrumBrute Impact | 342 × 243 × 57 / 1.84 kg | 30 sides, 43 rear | same as the Hapax: lip clips + 4 Dual Lock patches |
| L6max | 284 × 114 × 46.5 / 0.67 kg | 28 right (USB-C) | **bolted from below** through the deck into the threaded holes on its underside that the Zoom ERL-6 eurorack adapter uses (use the ERL-6 screws or measure the thread). Most solid option, nothing on top |
| MS-70CDR+ | 79 × 133 × 61 / 0.37 kg | 35 both sides + rear | Dual Lock / hook-and-loop, the pedalboard standard. If the base is rubber, stick to bare metal instead |
| bricks / chargers | — | — | ply cradles or cable-tie mounts + hook-and-loop straps. Power strip on keyhole screws |

- **Lip clip**: an L-shaped block screwed into the deck, with a 3 mm lip that hooks over the device's top edge (keep it clear of knobs and jacks). Slide the device under the two fixed rear clips, then lock the front with a clip on a thumbscrew. These are the parts worth ordering printed: **PETG or ASA, not PLA**, because PLA softens in a hot car.
- **Dual Lock** (3M SJ3550 mushroom tape) is far stronger than hook-and-loop. Small patches are enough. Too much makes plastic-bodied gear hard to pull off.
- For hard touring, add a **keeper bar**: a wooden batten with foam on its underside, across the Hapax and DrumBrute, held by thumbscrews into inserts in the side walls.
- Optional: a 10–15 mm wedge under the DrumBrute tilts it toward you. It eats lid clearance, so test it before you commit.

## Lid

![lid front](lid-front.svg)

- Rails: 4 rows of 140HP (711.2 mm), screwed into hardwood cheeks. Build the cheeks, rails and back panel as a separate **pod** that screws into the lid, so it can come out for wiring.
- Proton 80 + 60HP blanks / Model D 70 + 70 / DFAM 60 + 80 / I/O 20 + 120 spare. That's 330HP free.
- The TPS80W busboard is 340 × 80 × 20 mm and mounts on the pod's back panel **behind row 2**. Model D is only 30 mm deep, and from there the ribbons reach rows 1 and 3. Anything you add to row 2 later must be ≤ 45 mm deep. Buy 40–50 cm ribbons for the Proton.

## Side section, closed and open

![side section](side-section.svg)

- Piano hinge along the full back edge, plus **2 lid stays** (one per side) set to 95–100°.
- Stability [estimate]: the open lid hangs about 130 mm behind the back edge. That's roughly 7 kg in the lid against about 12 kg in the bottom, with the bottom's weight centred about 285 mm in front of the hinge, so it won't tip at ≤ 110°. Check it with the real gear before trusting it on a stage.
- Put the side handles and 3 front butterfly latches on the **bottom** shell. Most of the weight is there.
- Don't run it closed. The bricks need air. Drill a few vent holes in the power-bay wall.

## Power

"5 V up to the lid" doesn't work. Eurorack runs on ±12 V (+5 V optional). What goes up through the hinge is the **15 V DC from one brick**, and the eurorack busboard in the lid makes the rails.

| module | HP | depth | +12 V | −12 V | source |
| --- | --- | --- | --- | --- | --- |
| Proton | 80 | 45 mm | ≈ 800 mA | 0 | [ModularGrid](https://modulargrid.net/e/behringer-proton-) (manual: 12 V 1 A standalone PSU) |
| Model D | 70 | 30 mm | 583 mA | 0 | [ModularGrid](https://modulargrid.net/e/behringer-model-d) |
| DFAM | 60 | 26 mm | 230 mA | 0 | [Moog support](https://inmusicsupport.freshdesk.com/en/support/solutions/articles/69000840755) |
| **total** | 210 | | **1.61 A** | 0 | |

All three run on +12 V only, so that rail is the one that matters. Small DC busboards (4ms Row Power 40, TPS30) are rated 1.5 A, which isn't enough. **Intellijel TPS80W**: +12 V 3 A / −12 V 3 A / +5 V 1.5 A, 20 headers, powered by a 15 V 90 W Mean Well brick (GSM90A15, 2.5 × 5.5 mm barrel). That leaves 1.4 A on +12 V for expansion.

```mermaid
flowchart LR
    WALL["120 V wall"] --> INLET["recessed inlet<br/>right wall"] --> STRIP["power strip"]
    STRIP --> B90["15 V 90 W brick"]
    B90 -- "15 V DC, 16–18 AWG<br/>across hinge" --> TPS["TPS80W (lid)"]
    TPS --> PROTON["Proton"] & MODELD["Model D"] & DFAM["DFAM"] & EXP["expansion"]
    STRIP --> BH["Hapax PSU 15 V 1.2 A"] --> HAPAX["Hapax"]
    STRIP --> BD["DrumBrute PSU"] --> DBI["DrumBrute Impact"]
    STRIP --> USB["2-port USB-C charger"] --> L6["L6max (5 V 1 A)"] & FX["MS-70CDR+ (USB bus power)"]
```

- **Mains, no hand-wiring**: either a power strip whose cord exits through a recessed cable-port dish, or a C14 panel-mount extension (a C14 male socket screwed into a recessed dish, with a C13 lead on the inside) feeding a power strip that has a C14 input. Both are off-the-shelf. Keep mains on the right side and audio on the left.
- **DC across the hinge**: put a 2.5 mm barrel jack on the I/O tile and run a short cable down to the brick, with a service loop at the hinge pivot. The lid then unplugs from the bottom.
- The L6max and MS-70CDR+ both run on USB-C 5 V, so one charger replaces two wall warts. That leaves 4 plugs on the strip.

## Hinge loom

Patch cables can't cross the seam when the lid shuts. Signals between the halves go through the **I/O tile** (row 4, homemade 20HP aluminium or printed panel). Short patch cables run on the front to the modules, and permanent wiring behind the tile goes down through the hinge to the bottom:

```mermaid
flowchart LR
    subgraph LID["lid: I/O tile"]
        A1["audio out 1–4"]
        C1["CV / gate in 1–4"]
        M1["MIDI in"]
        P1["DC in + switch"]
    end
    subgraph BOTTOM["bottom"]
        L6["L6max inputs"]
        HX["Hapax CV / gate / MIDI outs"]
        BR["15 V brick"]
    end
    A1 -- "loom, left side" --> L6
    HX -- "loom, left side" --> C1
    HX -- "loom" --> M1
    BR -- "right side, apart from audio" --> P1
```

- The loom crosses at the centre-left (the blue arrow in the plan) and runs down the channel between the Hapax and the DrumBrute. Use thin flexible cable in braided sleeve, and cross as close to the hinge axis as you can so the loom doesn't stretch when the lid swings.
- To make the lid fully detachable later, put one DB25 connector (8 audio/CV lines) at the hinge edge instead of a fixed loom.
- Current routing (main README): Hapax CV 1 → Model D cutoff, Gate 1 → DFAM ADV/CLOCK. Both go through the tile.
- **The L6max is full.** It has 8 strips, and the main README already uses all 8 (DrumBrute mix + kick, DFAM, Model D, XD, Shruthi, Donner, FX return). The Proton needs one. Free one by leaving an external synth at home when the case goes out, or by mixing DFAM + Proton in a eurorack mixer in the spare row.
- External I/O panel on the left wall: main L/R out, MIDI out to the thru box, and inputs for the external synths. Use Neutrik D-size feed-through jacks.

## Custom cables

Yes, making your own cables is normal, and in a case like this it's the right call. Exact lengths and right-angle plugs are what make the 30–45 mm clearances work.

- **¼" mono (TS)** for synth → mixer and the FX loop: solderless kits (George L's .155, Evidence Audio SIS, D'Addario solderless pedalboard kit). Cut, screw, done. Less robust than soldered plugs.
- **¼" TRS / balanced** and anything that has to last: solder Neutrik right-angle plugs (NP2RX-B mono, NP3RX-B stereo) onto Canare GS-6 or Mogami 2524.
- **MIDI**: solder 5-pin DIN plugs onto 2-core shielded cable (pins 4 and 5, shield on pin 2). Right-angle DIN plugs save a lot of depth behind the Hapax. Hapax also has TRS MIDI (Type A on the input), so a short 3.5 mm TRS-to-TRS cable can replace a DIN where both ends are TRS.
- **3.5 mm eurorack patch cables**: buy them in fixed lengths (10–30 cm) instead of making them.
- Tools: a temperature-controlled iron, heat shrink, a good stripper, and a cable tester (e.g. Behringer CT100). Test every cable before it goes into the loom.

## Check before cutting

- [ ] Each device with plugs in: real footprint, jack sides, plug protrusion. The Hapax jack layout is assumed, not confirmed.
- [ ] Depths of the Proton and of any planned expansion modules (≤ 45 mm in row 2, ≤ 65 mm elsewhere).
- [ ] The L6max underside threads (bring an ERL-6 screw).
- [ ] Lid closed with your patch cables in: nothing touches.
- [ ] Open-lid stability on the real table.
