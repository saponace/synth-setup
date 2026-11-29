# Flight case

Clamshell case. When open, the lid stands up behind the desktop gear. The lid is **all eurorack**: Proton, DFAM, Model D, and a free row for whatever comes next. The bottom holds everything you touch while performing: the Hapax and DrumBrute side by side at the front, and behind them the L6max, the pedals and all the power. One 120 V cable goes in. Donner B1 and Shruthi-1 are out of the setup.

## Size

| | inner | outer (7 mm board + extrusion) |
| --- | --- | --- |
| width | 790 | ≈ 810 |
| depth | 465 | ≈ 485 |
| height closed | 85 bottom + 120 lid | ≈ 235 incl. feet |
| open footprint | | ≈ 615 deep × 590 tall |
| weight, loaded | | ≈ 17–21 kg (estimate) |

- **Width 790**: 30 + Hapax 358 + 30 (one gap shared by both machines) + DrumBrute 342 + 30. That fits 150HP rails (762 mm, cut from 168HP) plus two 14 mm cheeks, which is enough for **DFAM + Model D on one row** (130HP).
- **Depth 465**: the front row is 295 (DrumBrute 243 + 43 for rear plugs). Behind it is a 165 mm row for the L6max (114 + cables off its top jacks), 2 pedals, the FX patch strip and the power bay. That depth gives 3 × 3U rows plus a 1U row in the lid.
- **Height**: 85 inside the bottom (the Hapax is the tallest at 58 mm; the L6max at 46.5 + right-angle plugs fits), 120 inside the lid: 45 in front of the panels for knobs and patch cables, 70 behind for modules and the TPS80W. If you expect a taller drum machine later, build the bottom at 100 inside now: +15 mm on the whole case (≈ 250 closed), and it allows gear up to ≈ 85 mm.
- Carrying: an 81 cm long box. Put the handles on the short ends.

## L6max: top or bottom

What decides it is how many cables have to cross the hinge.

| | L6max in the lid | **L6max in the bottom (chosen)** |
| --- | --- | --- |
| audio across the hinge today | DrumBrute ×2, XD ×2, AUX sends ×2, pedal returns ×2–4, main out ×2 → **10–12** | DFAM, Model D, Proton (×1–2) → **3–4** |
| CV / MIDI / DC across | Hapax CV ×4, Hapax MIDI to the eurorack and to the L6max, DC | Hapax CV ×4, MIDI ×2, DC |
| **total today** | **≈ 17** | **≈ 10–11** |
| + 1 future eurorack instrument | +0 | +1, or +0 summed in a eurorack mixer |
| + eurorack FX on AUX 2 | +0 | +3 (send up, stereo return down) |
| total with both | ≈ 17 | ≈ 13–14 |
| where the mixer is | ~53 cm away, vertical | ~30–41 cm away (behind the Hapax), flat |
| extra parts | ERL-6 (~$130), right-angle plugs on all 12 inputs | none |

With the L6max in the bottom, there are fewer crossings even after the future additions you expect up top. It's also closer to your hands and needs no ERL-6. The price is pedal space: the back row holds **2 pedals** instead of 4. Pedal 3+ goes to eurorack FX in row 3 (where you expect sends to end up anyway). Or, once the DrumBrute is replaced by eurorack, the drum tray becomes a 4-pedal tray.

## Bottom half

![bottom half plan](bottom-plan.svg)

Every edge with jacks gets a hatched clearance strip. Assumed jack positions: Hapax and DrumBrute on the rear (DrumBrute confirmed by Arturia), MS-70CDR+ in/out on the sides with DC and USB on the rear, L6max on its top panel, with USB-C power and microSD on its right side. The Hapax and DrumBrute get 30 mm on each side, with the gap between them shared. **Measure your own units with plugs inserted before you cut anything.**

### Fixing the machines

The stack, from the bottom up: case floor → **6 mm ply deck** on threaded inserts → **12 mm ply template** with one pocket per device (pocket = device + 2 mm, lined with 2 mm EVA foam or felt). The pockets stop sliding. The fixings below stop lifting, because the lid is full of eurorack and can't press the gear down with foam.

| part | where, fixed how | hold-down |
| --- | --- | --- |
| Hapax | front-left, permanent pocket | 2 printed **lip clips** fixed at the rear corners + 1 removable front clip on a thumbscrew + 2 strips of 3M Dual Lock |
| **Drum tray** (DrumBrute today) | front-right; removable tray: 6 mm base + 12 mm template, sits on cleats, 4 thumbscrews into inserts | lip clips + Dual Lock, same as the Hapax |
| L6max | back-left, permanent pocket | **bolted from below** into the threaded holes on its underside (the ones the ERL-6 adapter uses). Measure the thread |
| **Pedal tray** (2 slots) | back-centre; removable tray, flat 6 mm ply, cable slots | Dual Lock under every pedal. Pancake (flat right-angle) plugs: the gaps are 30 mm at the sides and 32 mm at the back. If the MS-70CDR+ leaves for eurorack FX, the tray just stays empty: a free ≈ 250 × 165 mm spot |
| FX patch strip | ¼" jacks on a strip standing between the pedals and the power bay | — |
| power bay | back-right: compact 4-outlet strip on keyhole screws; bricks in ply cradles or on cable-tie mounts + hook-and-loop straps | tight at 179 × 165 mm. Lay your real bricks out before cutting |

- **Lip clip**: an L-shaped block with a 3 mm lip that hooks over the device's top edge, clear of knobs and jacks. Slide the device under the two rear clips, then lock the front. Order them printed in **PETG or ASA, not PLA** (PLA softens in a hot car).
- Dual Lock (3M SJ3550) is far stronger than hook-and-loop. Small patches are enough.
- Hard touring: add a keeper bar, a foam-lined batten across the Hapax and drum tray on thumbscrews.
- The strip between the front row and the back row is the cable channel: Hapax rear ↔ L6max ↔ loom.

## Lid

![lid front](lid-front.svg)

- 3 rows of 3U plus 1 row of 1U, 150HP wide. Build cheeks, rails and back panel as a removable **pod** that screws into the lid.
- Row 1: Proton 80 + 4HP MIDI hole blank + 66 free. Row 2: **DFAM 60 (left) + 4HP MIDI hole blank + Model D 70 (right)** + 16 free. Row 3: **150HP free** for the next instrument, eurorack FX on AUX 2, or a small mixer to share a strip. 1U row: loom panel 20HP + 130HP free (Intellijel-format 1U tiles, or blank). That's **232HP of 3U free**.
- The TPS80W sits behind row 2. DFAM (26 mm) and Model D (30 mm) are both shallow there, and the ribbons reach rows 1 and 3. A module added to row 2's last 16HP must be ≤ 45 mm deep.
- **Loom panel**: a homemade 1U aluminium plate with 12 × 3.5 mm jacks, wired from behind to the hinge loom. Everything in the lid patches to it with ordinary eurorack patch cables, so re-routing a module to a different L6max strip means moving a patch cable, not touching the loom.

### MIDI to the lid synths

Yes, once racked, MIDI can only get in through the front panel:

| | front panel, racked | lost when racked (rear panel) | MIDI channel once racked |
| --- | --- | --- | --- |
| Model D | **MIDI In**, MIDI Thru (5-pin DIN), USB-B, in its MIDI section at the left end of the panel | ¼" outputs, MIDI channel switches | defaults to **ch 1**. Change it with SysEx over the front USB (the manual's MIDI-OX procedure). The README has Model D on ch 4 and DrumBrute on ch 1, so do this or they'll clash |
| Proton | **MIDI In** (5-pin DIN) only | MIDI Thru, USB, channel DIP switches, ¼" main out, phones | set the channel (DIPs or the SynthTribe app) **before racking**; the switches and USB are gone afterwards [whether an app setting survives is unverified] |

- **Your plan works.** Two DIN cables come up the loom, run behind the panels (cable clips on the pod's back panel, clear of the TPS80W headers), and come out through a **4HP blank with one hole** right next to each synth's MIDI In. Make the cables yourself: thread the cable through the hole first, then solder the DIN plug on. The hole then only has to fit the cable (~8 mm, rubber grommet), not a moulded plug (~17 mm).
- Model D's MIDI section is at its left end, so its hole blank goes between DFAM and Model D (60 + 4 + 70 = 134HP, fits the 150HP row). For the Proton, put the hole blank on whichever side its MIDI In is.
- With Donner and Shruthi gone, the thru box has outputs free: thru box → Model D and thru box → Proton are the two loom MIDI lines. Daisy-chaining through Model D's front Thru is the alternative, with one less loom line but one more front-panel cable.
- **Proton audio**: its ¼" main out is on the rear panel, so it's gone once racked. Take audio from **VCA 1 out** (and VCA 2 for a second voice) on the Out patchbay. The main output level knob doesn't act on those.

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
| 5 | stereo, pad | Minilogue XD (external) | I/O panel, local |
| 6 | stereo, pad | **Proton** (was Shruthi), VCA 1 / VCA 2 outs | loom |
| 7 | stereo, pad | **flex** (was Donner): next eurorack instrument, or the return of eurorack FX on AUX 2 | loom (L/R, spare until used) |
| 8 | stereo | FX return A: pedals on AUX 1 | local |

When both the next instrument and eurorack FX turn up, strip 7 is contested. Put a small eurorack mixer in row 3 and sum two lid sources into one strip, e.g. DFAM + the new drum module → strip 3. The root README, and possibly the Hapax project files in `hapax-sd/`, still describe Donner and Shruthi; they aren't updated here.

## Effects

The L6max has **2 mono AUX sends** (pre/post fader selectable), and returns come back on stereo strips. The plan:

- **AUX 1 → pedals (bottom) → strip 8.** One serial chain on the FX patch strip: drive/filter → mod → MS-70CDR+ (stereo out). Each channel's send knob sets how much of it goes to the pedals.
- **AUX 2 → eurorack FX (row 3, later) → strip 7.** Through the loom panel: AUX 2 goes up, and the stereo return comes down on the strip 7 lines.
- **Insert**: a pedal in line with one bottom instrument (e.g. DrumBrute mix → drive → strip 1). No strip and no send are used, but only that instrument gets it. For lid instruments, use eurorack FX in the patch instead.

```mermaid
flowchart LR
    subgraph BOTTOM["bottom"]
        A1["AUX 1"] --> P1["pedal 2"] --> P2["MS-70CDR+"] --> S8["strip 8"]
    end
    subgraph LID["lid, row 3 (later)"]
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
| **total** | 210 | | **1.61 A of 3 A** | none of these use −12 V; 1.4 A left for row 3 |

**Intellijel TPS80W** (+12 V 3 A / −12 V 3 A / +5 V 1.5 A, 20 headers), powered by a 15 V 90 W Mean Well brick (GSM90A15, 2.5 × 5.5 mm barrel) through a panel-mount barrel jack on the pod's back.

```mermaid
flowchart LR
    WALL["120 V wall"] --> INLET["recessed inlet<br/>right wall"] --> STRIP["4-outlet strip"]
    STRIP --> B90["15 V 90 W brick"]
    B90 -- "15 V DC across hinge" --> TPS["TPS80W (lid)"]
    TPS --> PROTON["Proton"] & DFAM["DFAM"] & MODELD["Model D"] & EXP["row 3"]
    STRIP --> BH["Hapax PSU 15 V 1.2 A"] --> HAPAX["Hapax"]
    STRIP --> BD["DrumBrute PSU"] --> DBI["DrumBrute Impact"]
    STRIP --> USB["2-port USB-C charger"] --> L6["L6max (5 V 1 A)"] & FX["MS-70CDR+"]
```

- **Mains, no hand-wiring**: either a power strip whose cord exits through a recessed cable-port dish, or a C14 panel-mount extension feeding a strip that has a C14 input. Mains on the right side, audio on the left.

## Hinge loom

Patch cables can't cross the seam when the lid shuts. With the L6max in the bottom, only ~14 cables cross. None of the options below needs a patchbay.

| | DB25 snakes | store-bought cables through a brush slot | **custom loom → 1U loom panel (chosen)** |
| --- | --- | --- | --- |
| what | DB25 ↔ 8 × ¼" snakes + couplers, separate CV / MIDI / DC | ready-made cables in standard lengths, plugged straight into the modules | cables cut to length: ¼" plugs at the L6max (solderless kit), soldered to 3.5 mm jacks on a 1U panel at the lid end |
| cost | ≈ $190–390 | ≈ $150–250 | ≈ $100–180 |
| your time | ~1 h | ~1 h | ~4–6 h (panel drilling + ~26 solder joints + plugs + sleeving) |
| tidiness | 1–3 m snakes to coil | slack per cable, plugs dangling across the lid face | exact lengths, nothing dangling |
| re-routing in the lid | move snake ends | move cable ends | **move a patch cable** |
| removing the lid | 2 DB25 + CV / MIDI / DC | ~14 plugs | unplug ~10 ends at the bottom + DC, unscrew the 1U panel, pull it through |

### How the DB25 option fans out

There's no patchbay. A DB25 "snake" is a fan-out cable: one DB25 connector at one end, 8 separate tails at the other (TASCAM analog pinout: each channel gets its own hot / cold / ground pins). The build would be:

- **Each half** gets one fan-out snake. Its DB25 end sits on a small plate at the hinge edge, and its 8 tails plug straight into the devices on that side.
- **Across the hinge**, a short DB25 male–male jumper, or a female–female coupler if the two snake ends meet directly. That's the only part that crosses, and it unplugs.
- **Mapping**: channel *n* on one side's tails is channel *n* on the other side's. Labelling the tails is all the "dispatching" there is.

Where it gets awkward for this setup:

- **Plug types.** Off-the-shelf tails are ¼" TRS (or XLR), and their lengths are fixed. That's fine at the L6max. In the lid, every eurorack jack is 3.5 mm, so you'd need ¼" → 3.5 mm adapter cables, or a homemade jack panel, which is the soldering the loom already needs.
- **MIDI.** I'm not aware of ready-made DB25 snakes with DIN tails. DIN MIDI uses 2 wires + shield (pins 4 and 5, shield on pin 2), so one DB25 channel can carry one MIDI link, but you'd solder that breakout yourself.
- **Fully custom** DB25 breakouts (solder-cup DB25 + whatever plugs you want) work, but that's ~50 solder joints in tiny cups per side, which is more work than the loom.

So DB25 only pays off if the lid comes off often. Otherwise the loom does the same job with fewer parts.

### Loom cable list

The lengths assume the L6max is back-left, right next to where the loom crosses. Measure each run with string on the built case and add 10 cm.

| # | lid: loom panel jack | bottom end | plug at the bottom | ≈ length |
| --- | --- | --- | --- | --- |
| 1 | "L6 3" (DFAM) | L6max strip 3 | ¼" TS, right-angle | 0.5 m |
| 2 | "L6 4" (Model D) | L6max strip 4 | ¼" TS, right-angle | 0.5 m |
| 3–4 | "L6 6 L/R" (Proton VCA 1 / VCA 2) | L6max strip 6 | ¼" TS, right-angle | 0.5 m |
| 5–6 | "L6 7 L/R" (spare: next instrument / FX return) | L6max strip 7 | ¼" TS, right-angle | 0.5 m |
| 7 | "AUX 2" (to eurorack FX) | L6max AUX 2 send | ¼" TS | 0.5 m |
| 8 | spare | — (coiled, labelled) | — | 0.8 m |
| 9–12 | "CV 1–4" | Hapax CV/gate 1–2 outs | 3.5 mm TS | 0.8 m |
| 13–14 | none: behind the panels, out through the 4HP hole blanks | thru box → Model D MIDI In, thru box → Proton MIDI In | 5-pin DIN, homemade (soldered after threading) | 1.0 / 1.3 m |
| — | DC | 15 V brick → TPS80W barrel jack | DC, 16–18 AWG | 1.0 m |

- Use thin, flexible cable (~5 mm outer diameter). The bundle flexes every time you open the lid. Cross close to the hinge axis, put it in braided sleeve with a service loop, and clamp it on both sides of the hinge.
- On the loom panel, use Thonkiconn-style 3.5 mm jacks, 2 solder joints each. Label both ends of every line.

## Upgrade paths

| change | what to do |
| --- | --- |
| DrumBrute → another hardware drum box | cut a new 12 mm template for the drum tray. As drawn it fits ≤ 345 × 245 mm; up to ≈ 370 wide if it has no side jacks. Height ≤ ≈ 70 mm including knobs (≈ 85 if the bottom is built at 100 inside). Deeper than ~250 doesn't fit: the power bay is behind the drum tray. Swapping it with the Hapax doesn't help: the bottom is the same height everywhere, and on the left side the L6max is directly behind. It stays local to the L6max, so no loom change |
| DrumBrute → eurorack drums | modules go in row 3 and reach strips 1–2 over the loom (add 2 lines, or sum through a mixer onto strip 7). The drum tray becomes a **4-pedal tray** |
| MS-70CDR+ leaves | replaced by eurorack FX in row 3 on AUX 2 (loom line 7 up, strip 7 back down); the pedal tray stays as an empty ≈ 250 × 165 spot. A new pedal goes there on AUX 1 → strip 8 |
| more pedals | 2 slots now. More: eurorack FX in row 3 on AUX 2, or the drum tray once the DrumBrute leaves |
| next eurorack instrument | row 3 (150HP), out through "L6 7" on the loom panel; +12 V has 1.4 A left |
| 9th sound source | sum two lid sources in a small eurorack mixer in row 3 → one loom line → one strip |

## Custom cables

Yes, making your own cables is normal, and it's what makes the 30–45 mm clearances work.

- **¼" mono (TS)**, the loom's L6max ends and pedal-to-pedal: solderless kits (George L's .155, Evidence Audio SIS, D'Addario solderless pedalboard kit) with pancake plugs. About 5 minutes per end.
- **¼" TRS** (main outs) and anything that must last: solder Neutrik right-angle plugs (NP2RX-B mono, NP3RX-B stereo) onto thin instrument cable. About 10 minutes per end.
- **Loom panel side**: solder each line to a 3.5 mm panel jack (tip + sleeve).
- **MIDI**: solder 5-pin DIN onto 2-core shielded cable (pins 4 and 5, shield on pin 2). For the two lid MIDI lines, thread the cable through the hole blank before soldering the plug. Right-angle DIN plugs save space behind the Hapax, which also has TRS MIDI.
- **3.5 mm patch cables** for the lid: buy them.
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
| blanks (232HP of 3U incl. 2 hole blanks + 130HP of 1U) | DIY (cut 2 mm aluminium) or bought | 40 | 250 |
| deck, trays, templates, EVA foam, keeper bar | DIY | 60 | 120 |
| 3M Dual Lock | bought | 20 | 35 |
| printed lip clips + brick cradles | ordered printed (PETG/ASA) | 30 | 80 |
| 4-outlet strip, recessed cable port / inlet, 2-port USB-C charger | bought | 55 | 110 |
| isolated pedal supply, only once there's a 2nd pedal | bought, can wait | 0 | 300 |
| hinge loom + 1U loom panel: cable, plugs, jacks, DIN plugs, grommets, sleeve | DIY + bought parts | 100 | 180 |
| FX patch strip + external I/O panel (D-size feed-throughs, plate) | DIY + bought parts | 60 | 150 |
| cables inside the bottom (pedal chain, DrumBrute → L6max, Hapax MIDI), solderless kit, tester | DIY + bought parts | 150 | 300 |
| **total** | | **≈ 1,270** | **≈ 2,800** |

Cheaper ways to do it: cut the blanks from aluminium sheet yourself (−$100–200) and use generic rails instead of Tiptop (−$100). For comparison, a road-case shop quote for a custom case this size with fitted interior runs several hundred to over $1,000 [rough, not quoted]. That's for the shell and interior only, before any of the eurorack, power or loom parts.

## Check before cutting

- [ ] Each device with plugs in: real footprint, which sides have jacks, plug protrusion. The Hapax jack layout is assumed.
- [ ] L6max: the underside thread, and the height of right-angle plugs on its top jacks (must stay under 85 mm with the lid closed).
- [ ] Your real power bricks and strip fit in 179 × 165 mm.
- [ ] Proton depth, the position of its MIDI In on the panel, and the depth of any planned modules (≤ 45 mm in row 2's free 16HP, ≤ 65 mm elsewhere).
- [ ] Proton MIDI channel set before racking; Model D channel set over USB after racking.
- [ ] Lid closed with all patch cables in: nothing touches.
- [ ] Reach to the L6max over the Hapax during a set (mock it up with cardboard).
- [ ] Open-lid stability on the real table.
