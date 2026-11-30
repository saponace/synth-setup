// Generates the flight case block model, open, in mm:
//   render.svg / case.glb      — the current design (DrumBrute Impact, tight case)
//   render-margin.svg          — the same with a "margin" case for an unknown future drum machine
// case.glb is a glTF binary with colours (open it in any glTF viewer, e.g. 3dviewer.net).
// Run: node flightcase/model.mjs
// Colours and control layouts are approximated from the manufacturers' product photos.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

// EX / EY / EZ: extra inner width / depth / bottom height (mm) over the DrumBrute case (inner 790 × 465, bottom 85).
// The drum machine always sits front-right at x 428, y 16; the extra width and depth open up around it.
const VARIANTS = [
  { file: "render.svg", glb: "case.glb", title: "current case", EX: 0, EY: 0, EZ: 0 },
  // room for a drum box up to ≈ 410 × 285 × 85 mm (the floor marking shows the footprint)
  { file: "render-margin.svg", title: "margin case", EX: 50, EY: 35, EZ: 15, slot: [410, 285] },
];
const LID_ANGLE = 110;

const boxes = [];
// x: left→right, y: front→back, z: up. Coordinates are [min, max] in mm.
const box = (name, x0, x1, y0, y1, z0, z1, color, label) => {
  const b = { name, x0, x1, y0, y1, z0, z1, color, label };
  boxes.push(b);
  return b;
};
// a control sitting on a horizontal top surface at height z, centred on (cx, cy)
const onTop = (name, cx, cy, z, w, d, h, color) =>
  box(name, cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, z, z + h, color);
// a knob on a top surface: dark skirt plus a coloured cap
const capKnob = (cx, cy, z, size, cap) => {
  onTop("knob", cx, cy, z, size, size, 10, "#151515");
  onTop("cap", cx, cy, z + 10, size * 0.7, size * 0.7, 3, cap);
};

// interior: grey carpet lining (hatched in the render) so the black gear stands out against it
const LAMINATE = "#232325", ALU = "#b9bdc3", CHROME = "#dfe2e6", LINING = "#64636a", PLY = "#a5835a";
// eurorack blanks: black, hatched in the render so they read differently from module panels
const BLANK = "#1e1e20";

// eurorack face at y = 530 (45 mm behind the lid rim), rails 150HP from x = 24
const HP = 5.08, X0 = 24, PY = 530, PY1 = 533;

function buildBase() {
  boxes.length = 0;

  // ---------- bottom shell (outer 810 × 485, seam at z = 104), black laminate + aluminium ----------
  for (const [x0, y0] of [[30, 30], [740, 30], [30, 415], [740, 415]]) box("foot", x0, x0 + 40, y0, y0 + 40, 0, 10, "#111111");
  box("floor", 0, 810, 0, 485, 10, 19, LAMINATE);
  box("back wall", 0, 810, 475, 485, 19, 104, LAMINATE);
  box("right wall", 800, 810, 10, 475, 19, 104, LAMINATE);
  box("left wall", 0, 10, 10, 475, 19, 104, LAMINATE);
  box("front wall", 0, 810, 0, 10, 19, 98, LAMINATE);
  box("deck", 10, 800, 10, 475, 19, 25, LINING).hatch = "hatch-carpet";
  // lining on the two inner wall faces the camera sees (back wall front face, right wall left face)
  box("lining wall back", 10, 800, 474, 475, 25, 104, LINING).hatch = "hatch-carpet";
  box("lining wall right", 799, 800, 10, 474, 25, 104, LINING).hatch = "hatch-carpet";
  // aluminium rim on the seam + vertical corner extrusions + ball corners
  box("rim front", 0, 810, -2, 10, 98, 104, ALU);
  box("rim left", -2, 10, 10, 485, 98, 104, ALU);
  box("rim right", 800, 812, 10, 485, 98, 104, ALU);
  for (const x of [-2, 798]) for (const y of [-2, 473]) box("corner", x, x + 14, y, y + 14, 12, 98, ALU);
  for (const x of [-4, 788]) box("ball corner", x, x + 26, -4, 22, 10, 36, CHROME);
  // 3 butterfly latches on the front, recessed handles on the short ends
  for (const x of [150, 390, 630]) box("latch", x, x + 34, -4, 0, 70, 96, CHROME);
  box("handle L", -4, 0, 200, 290, 50, 80, CHROME);

  // ---------- Hapax (black aluminium top, 8 × 16 RGB pads, 2 OLEDs, 9 encoders) ----------
  const HX = 40, HY = 16, HT = 83;
  box("Hapax", HX, HX + 358, HY, HY + 206, 25, HT, "#1b1b1d", "Hapax");
  const padColor = (r, c) => {
    if (r === 5) return "#ece6a4";                          // the lit yellow row
    if (c === 1) return "#f2f2f2";
    const lit = { "1,6": "#8fe0b8", "1,9": "#8fe0b8", "3,13": "#f0c09a", "3,4": "#f0c09a", "6,15": "#d6a6e6",
      "4,14": "#e9dcef", "7,0": "#f08a8a", "7,11": "#f08a8a", "6,4": "#9aa6f0", "6,12": "#9aa6f0" };
    return lit[`${7 - r},${c}`] ?? "#8c8d90";
  };
  for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++)
    onTop("pad", HX + 48 + c * 17.5, HY + 26 + r * 17.5, HT, 13, 13, 1.5, padColor(r, c));
  const sideBtn = ["#d06a6a", "#2a2a2c", "#5fd6a8", "#2a2a2c", "#2a2a2c", "#2a2a2c", "#2a2a2c", "#2a2a2c"];
  for (let r = 0; r < 8; r++) onTop("button", HX + 22, HY + 26 + r * 17.5, HT, 12, 12, 1.5, sideBtn[r]);
  for (let r = 0; r < 8; r++) onTop("button", HX + 336, HY + 26 + r * 17.5, HT, 12, 12, 1.5, r === 7 ? "#5fd6a8" : "#2a2a2c");
  box("screen L", HX + 120, HX + 190, HY + 168, HY + 198, HT, HT + 1, "#30363c");
  box("screen R", HX + 255, HX + 320, HY + 168, HY + 198, HT, HT + 1, "#30363c");
  for (const [x, y] of [[75, 175], [100, 175], [75, 193], [100, 193], [210, 175], [235, 175], [210, 193], [235, 193], [340, 185]])
    onTop("encoder", HX + x, HY + y, HT, 12, 12, 12, "#141414");

  // ---------- L6max (charcoal, top-panel jacks, knobs with orange rings, colour buttons) ----------
  const LX = 40, LY = 310, LT = 71.5;
  box("L6max", LX, LX + 284, LY, LY + 114, 25, LT, "#3a3c40", "L6max");
  for (let i = 0; i < 8; i++) {
    const cx = LX + 16 + i * 24;
    onTop("ring", cx, LY + 18, LT, 17, 17, 0.8, "#d88a3a");
    onTop("knob", cx, LY + 18, LT + 0.8, 11, 11, 11, "#151515");
    onTop("button", cx, LY + 38, LT, 9, 6, 2, "#9a9da2");
  }
  for (let i = 0; i < 4; i++) onTop("combo jack", LX + 16 + i * 24, LY + 92, LT, 17, 17, 2, "#151515");
  for (let i = 0; i < 4; i++) for (const y of [80, 100]) onTop("jack", LX + 112 + i * 18, LY + y, LT, 9, 9, 3, "#a3a6ab");
  for (let i = 0; i < 8; i++) onTop("bus button", LX + 205, LY + 14 + i * 10, LT, 11, 7, 2, i === 7 ? "#d9832b" : "#3d5bd9");
  for (let i = 0; i < 4; i++) onTop("pad button", LX + 220, LY + 50 + i * 9, LT, 9, 7, 2, "#f2a6b0");
  onTop("efx knob", LX + 224, LY + 20, LT, 12, 12, 11, "#3446d0");
  onTop("master knob", LX + 241, LY + 20, LT, 12, 12, 11, "#d42a2a");
  box("screen", LX + 250, LX + 278, LY + 40, LY + 62, LT, LT + 1, "#101418");
  for (let i = 0; i < 4; i++) onTop("out jack", LX + 236 + i * 13, LY + 98, LT, 9, 9, 3, "#a3a6ab");

  // ---------- MS-70CDR+ (blue body, green LCD, 4 knobs, 4 rubber pads) ----------
  const MX = 382, MY = 310, MT = 86;
  box("MS-70CDR+", MX, MX + 79, MY, MY + 133, 25, MT, "#1f86e0", "MS-70");
  box("lcd", MX + 14, MX + 65, MY + 88, MY + 122, MT, MT + 1, "#59e0a6");
  for (let i = 0; i < 4; i++) onTop("knob", MX + 12 + i * 18, MY + 72, MT, 12, 12, 12, "#181818");
  for (const [x, y] of [[20, 18], [59, 18], [20, 46], [59, 46]]) onTop("pad", MX + x, MY + y, MT, 34, 24, 3, "#222224");
  onTop("switch", MX + 39.5, MY + 32, MT, 14, 14, 3, "#2b3fae");
  onTop("switch", MX + 39.5, MY + 32, MT + 3, 7, 7, 3, "#f2f2f2");

  // ---------- power bay: black bricks, white strip and charger ----------
  box("TPS brick", 630, 797, 318, 386, 25, 63, "#151515", "power");
  box("Hapax PSU", 630, 700, 395, 440, 25, 55, "#151515");
  box("DrumBrute PSU", 710, 760, 395, 440, 25, 58, "#151515");
  box("USB-C charger", 770, 797, 395, 440, 25, 55, "#eeeeee");
  box("power strip", 630, 797, 448, 472, 25, 50, "#e8e8e8");

  // ---------- Minilogue XD: on the table left of the case (bought separately, not in the case) ----------
  const KX = -560, KY = 0, KT = 85, xdStart = boxes.length;
  box("Minilogue XD", KX, KX + 500, KY, KY + 300, 0, KT, "#1c1c1e", "Minilogue XD");
  const kx0 = KX + 105, kw = 17.5;                          // 37 slim keys: 22 white, 15 black
  for (let i = 0; i < 22; i++) {
    box("white key", kx0 + i * kw + 0.5, kx0 + (i + 1) * kw - 0.5, KY + 8, KY + 128, KT, KT + 4, "#f2f2f2");
    if (i < 21 && [0, 1, 3, 4, 5].includes(i % 7))
      box("black key", kx0 + (i + 1) * kw - 5.5, kx0 + (i + 1) * kw + 5.5, KY + 60, KY + 128, KT + 4, KT + 11, "#111111");
  }
  onTop("joystick", KX + 50, KY + 60, KT, 22, 22, 4, "#2c2c2e");
  onTop("joystick", KX + 50, KY + 60, KT + 4, 8, 8, 14, "#9a9da2");
  for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) {
    if ((r + c) % 5 === 4) continue;
    onTop("knob", KX + 30 + c * 27, KY + 172 + r * 32, KT, 12, 12, 13, "#151515");
    onTop("indicator", KX + 30 + c * 27, KY + 175 + r * 32, KT + 13, 2, 5, 0.6, "#f2f2f2");
  }
  for (let i = 0; i < 16; i++) onTop("step", KX + 185 + i * 18, KY + 142, KT, 11, 7, 2, "#9a9cf0");
  box("scope", KX + 400, KX + 470, KY + 225, KY + 270, KT, KT + 1, "#2a2f45");
  for (const b of boxes.slice(xdStart)) b.outside = true;

  // ---------- lid: built standing at 90° (hinge at back top edge, y 485, z 104); tilted when projected ----------
  const lidStart = boxes.length;
  box("lid back", 0, 810, 605, 614, 104, 589, LAMINATE);
  box("lid left", 0, 10, 485, 614, 104, 589, LAMINATE);
  box("lid right", 800, 810, 485, 614, 104, 589, LAMINATE);
  box("lid top", 0, 810, 485, 614, 579, 589, LAMINATE);
  box("lid bottom", 0, 810, 485, 614, 104, 114, LAMINATE);
  box("lid rim L", -2, 10, 483, 491, 104, 591, ALU);
  box("lid rim R", 800, 812, 483, 491, 104, 591, ALU);
  box("lid rim T", -2, 812, 483, 491, 579, 591, ALU);
  box("lid cheek L", 10, 24, 530, 605, 114, 579, PLY);
  box("lid cheek R", 786, 800, 530, 605, 114, 579, PLY);

  // top → hinge: row 1 (empty), row 2 (Proton), 1U (pass-through panels), row 3 (DFAM + Model D)
  const rows = { r1: [437, 570], r2: [303, 437], u1: [258.5, 303], r3: [125, 258.5] };
  for (const z of [570, 437, 303, 258.5, 125]) box("rail", X0, X0 + 150 * HP, PY + 1, PY1 + 6, z - 2, z + 2, "#a9adb3");
  const panel = (name, row, hpFrom, hp, color, label) => {
    const [z0, z1] = rows[row];
    const b = box(name, X0 + hpFrom * HP, X0 + (hpFrom + hp) * HP, PY, PY1, z0 + 2, z1 - 2, color, label);
    if (color === BLANK) b.hatch = "hatch-dark";
    return { x0: X0 + hpFrom * HP, w: hp * HP, z0: z0 + 2, h: z1 - z0 - 4 };
  };
  // controls on a panel: fx / fz are fractions of panel width / height from its bottom-left corner
  const knob = (p, fx, fz, size, depth, color) => {
    const cx = p.x0 + fx * p.w, cz = p.z0 + fz * p.h;
    box("knob", cx - size / 2, cx + size / 2, PY - depth, PY, cz - size / 2, cz + size / 2, color);
  };
  // jacks sit just proud of the patchbay overlay (PY − 0.5) so they always draw on top of it
  const jack = (p, fx, fz) => {
    const cx = p.x0 + fx * p.w, cz = p.z0 + fz * p.h;
    box("jack", cx - 3.5, cx + 3.5, PY - 3.5, PY - 0.5, cz - 3.5, cz + 3.5, "#3b3d42");
  };
  // 1U pass-through panels (where the loom comes out): whole panel grey
  const passThrough = (hpFrom, hp) => panel("1U pass-through", "u1", hpFrom, hp, "#8d9096");

  panel("row 1 free", "r1", 0, 150, BLANK, "row 1 free");

  // Proton: royal-blue panel, black knobs, white buttons, navy patchbay on the right
  const pro = panel("Proton", "r2", 0, 80, "#2a5fc4", "Proton");
  box("patchbay", pro.x0 + 0.655 * pro.w, pro.x0 + pro.w - 2, PY - 0.5, PY, pro.z0 + 3, pro.z0 + pro.h - 3, "#1b2f6e");
  for (let c = 0; c < 9; c++) for (let r = 0; r < 4; r++)
    if ((c + r) % 4 === 3) knob(pro, 0.04 + c * 0.072, 0.16 + r * 0.22, 8, 5, "#f2f2f2");
    else knob(pro, 0.04 + c * 0.072, 0.16 + r * 0.22, 11, 14, "#141414");
  for (let c = 0; c < 5; c++) for (let r = 0; r < 8; r++) jack(pro, 0.68 + c * 0.034, 0.08 + r * 0.115);
  for (let c = 0; c < 3; c++) for (let r = 0; r < 8; r++) jack(pro, 0.89 + c * 0.04, 0.08 + r * 0.115);
  panel("blank", "r2", 80, 70, BLANK);

  // 1U: blanks with two pass-through panels
  panel("1U blank", "u1", 0, 40, BLANK);
  passThrough(40, 40);
  panel("1U blank", "u1", 80, 35, BLANK);
  passThrough(115, 20);
  panel("1U blank", "u1", 135, 15, BLANK);

  // DFAM: black panel, big silver knobs, 8-step sequencer, patchbay on the right
  const df = panel("DFAM", "r3", 0, 60, "#1c1c1c", "DFAM");
  for (const fz of [0.82, 0.6]) for (const fx of [0.07, 0.22, 0.33, 0.53, 0.64, 0.75])
    knob(df, fx, fz, 15, 18, "#d6d7d9");
  for (let i = 0; i < 8; i++) for (const fz of [0.35, 0.15]) knob(df, 0.24 + i * 0.069, fz, 8, 10, "#161616");
  knob(df, 0.1, 0.3, 12, 14, "#d6d7d9");
  knob(df, 0.09, 0.12, 8, 6, "#e02a2a");
  for (let c = 0; c < 3; c++) for (let r = 0; r < 8; r++) jack(df, 0.83 + c * 0.065, 0.1 + r * 0.11);

  // Model D: black panel, silver-capped knobs, red / blue / white rocker switches, MIDI DINs top-left
  const md = panel("Model D", "r3", 60, 70, "#262628", "Model D");
  knob(md, 0.06, 0.86, 13, 4, "#0d0d0d"); knob(md, 0.12, 0.86, 13, 4, "#0d0d0d");
  const mdKnobs = [[0.10, 0.70], [0.06, 0.45], [0.14, 0.45], [0.06, 0.18], [0.14, 0.18],
    [0.25, 0.70], [0.32, 0.70], [0.39, 0.70], [0.25, 0.45], [0.32, 0.45], [0.39, 0.45], [0.25, 0.20], [0.32, 0.20], [0.39, 0.20],
    [0.46, 0.70], [0.46, 0.45], [0.46, 0.20], [0.57, 0.58], [0.57, 0.30],
    [0.70, 0.70], [0.76, 0.70], [0.83, 0.70], [0.70, 0.42], [0.76, 0.42], [0.83, 0.42], [0.70, 0.16], [0.76, 0.16], [0.83, 0.16],
    [0.91, 0.70], [0.91, 0.18]];
  for (const [fx, fz] of mdKnobs) knob(md, fx, fz, 13, 16, "#cfd0d2");
  const rocker = (fx, fz, color) => knob(md, fx, fz, 9, 6, color);
  for (const fz of [0.74, 0.61, 0.48, 0.35, 0.22]) rocker(0.52, fz, "#e0262a");
  rocker(0.61, 0.38, "#e0262a"); rocker(0.96, 0.70, "#e0262a"); rocker(0.91, 0.45, "#e0262a");
  for (const fz of [0.8, 0.68, 0.56, 0.44]) rocker(0.645, fz, "#2a5fd0");
  for (const fz of [0.3, 0.18]) rocker(0.645, fz, "#f2f2f2");
  rocker(0.195, 0.62, "#2a5fd0"); rocker(0.195, 0.18, "#2a5fd0");
  panel("blank", "r3", 130, 20, BLANK);

  for (const b of boxes.slice(lidStart)) b.lid = true;
}

// grow the base case: everything right of the Hapax column moves by EX, the back row by EY,
// the shell walls get EZ taller, and the lid follows (it is as tall as the case is deep)
function resize({ EX, EY, EZ }) {
  for (const b of boxes) {
    if (b.outside) continue;
    if (b.lid) {
      if (b.x0 >= 786) { b.x0 += EX; b.x1 += EX; } else if (b.x1 >= 800) b.x1 += EX;
      if (b.z0 >= 579) { b.z0 += EY; b.z1 += EY; } else if (b.z1 >= 579) b.z1 += EY;
      b.y0 += EY; b.y1 += EY; b.z0 += EZ; b.z1 += EZ;
      continue;
    }
    if (b.x0 >= 418) { b.x0 += EX; b.x1 += EX; } else if (b.x1 >= 798) b.x1 += EX;
    if (b.y0 >= 295) { b.y0 += EY; b.y1 += EY; } else if (b.y1 >= 473) b.y1 += EY;
    const shell = /wall|rim|corner|latch/.test(b.name) && !/ball/.test(b.name);
    if (!shell) continue;
    if (b.name === "latch" || b.z0 >= 96) { b.z0 += EZ; b.z1 += EZ; } else if (b.z1 >= 96) b.z1 += EZ;
  }
  // wider case: fill the lid between the 150HP rails and the moved right cheek
  if (EX > 0) Object.assign(box("lid filler", X0 + 150 * HP, 786 + EX, PY + EY, PY1 + EY, 125 + EZ, 570 + EZ, BLANK), { lid: true, hatch: "hatch-dark" });
}

// ---------- drum machines, placed front-right with their back-left corner at (x0, y0) ----------
const DRUMS = {
  // DrumBrute Impact: black, orange front strip, 8 pads, knob columns, grey buttons (342 × 243 × 57)
  "DrumBrute Impact": (DX, DY) => {
    const DT = 82;
    box("DrumBrute", DX, DX + 342, DY, DY + 243, 25, DT, "#1c1c1e", "DrumBrute");
    box("orange strip", DX, DX + 342, DY, DY + 16, DT, DT + 0.8, "#e2702a");
    for (let i = 0; i < 8; i++) {
      const cx = DX + 92 + i * 32.5;
      onTop("pad frame", cx, DY + 50, DT, 28, 28, 3, "#a7aab0");
      onTop("pad", cx, DY + 52, DT + 3, 20, 20, 1, "#2a2a2c");
      for (const [j, y] of [[0, 94], [1, 122], [2, 150]]) {
        onTop("knob", cx, DY + y, DT, 13, 13, 13, "#252527");
        onTop("indicator", cx, DY + y + 3, DT + 13, 2, 6, 0.6, "#f2f2f2");
        if (i % 2 === 1 && j === 2) break;
      }
    }
    onTop("shift", DX + 30, DY + 48, DT, 18, 18, 1, "#36b4e6");
    onTop("shift", DX + 30, DY + 48, DT + 1, 13, 13, 5, "#2c2c2e");
    onTop("color", DX + 30, DY + 24, DT + 0.8, 22, 8, 3, "#2c2c2e");
    onTop("mute", DX + 30, DY + 76, DT, 20, 9, 4, "#b9bcc0");
    onTop("solo", DX + 30, DY + 92, DT, 20, 9, 4, "#a9a6f0");
    onTop("metro", DX + 30, DY + 122, DT, 14, 14, 14, "#252527");
    for (const [x, y] of [[22, 170], [48, 170], [35, 205]]) onTop("knob", DX + x, DY + y, DT, 13, 13, 13, "#252527");
    ["#b9bcc0", "#b9bcc0", "#b9bcc0", "#f0857a", "#b9bcc0"].forEach((col, i) => onTop("mode", DX + 92 + i * 34, DY + 222, DT, 24, 11, 4, col));
    for (let i = 0; i < 16; i++) onTop("step", DX + 82 + i * 16, DY + 197, DT, 11, 9, 3, i === 0 ? "#f0857a" : "#b9bcc0");
  },
};

// ---------- lid tilt about the hinge axis (x through y = hingeY, z = hingeZ): 90° → LID_ANGLE, top goes back ----------
const tilt = ((LID_ANGLE - 90) * Math.PI) / 180, ct = Math.cos(tilt), st = Math.sin(tilt);
let hingeY = 485, hingeZ = 104;
const world = (b, [x, y, z]) => b.lid
  ? [x, hingeY + (y - hingeY) * ct + (z - hingeZ) * st, hingeZ - (y - hingeY) * st + (z - hingeZ) * ct] : [x, y, z];
const worldN = (b, [x, y, z]) => b.lid ? [x, y * ct + z * st, -y * st + z * ct] : [x, y, z];
const corner = (b, i) => world(b, [i & 1 ? b.x1 : b.x0, i & 2 ? b.y1 : b.y0, i & 4 ? b.z1 : b.z0]);

// ---------- glTF binary (GLB) with per-box vertex colours ----------
// glTF is Y-up, metres: (x, y, z) mm → (x, z, −y) / 1000. Colours are converted sRGB → linear.
function writeGlb(file) {
  const toGl = ([x, y, z]) => [x / 1000, z / 1000, -y / 1000];
  const lin = (c) => { const s = c / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  const rgb = (hex) => [1, 3, 5].map((i) => lin(parseInt(hex.slice(i, i + 2), 16)));
  const pos = [], nor = [], col = [], idx = [];
  for (const b of boxes) {
    const v = (i) => corner(b, i);
    const quads = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
    const normals = [[0, 0, -1], [0, 0, 1], [0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0]];
    const c = rgb(b.color);
    quads.forEach((q, k) => {
      const base = pos.length / 3;
      for (const i of q) { pos.push(...toGl(v(i))); nor.push(...toGl(worldN(b, normals[k])).map((n) => n * 1000)); col.push(...c); }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    });
  }
  const f32 = (a) => Buffer.from(new Float32Array(a).buffer);
  const posBuf = f32(pos), norBuf = f32(nor), colBuf = f32(col);
  const idxBuf = Buffer.from(new Uint32Array(idx).buffer);
  const bin = Buffer.concat([posBuf, norBuf, colBuf, idxBuf]);
  const mins = [0, 1, 2].map((k) => Math.min(...pos.filter((_, i) => i % 3 === k)));
  const maxs = [0, 1, 2].map((k) => Math.max(...pos.filter((_, i) => i % 3 === k)));
  const nv = pos.length / 3;
  let off = 0;
  const view = (buf, target) => { const v = { buffer: 0, byteOffset: off, byteLength: buf.length, target }; off += buf.length; return v; };
  const gltf = {
    asset: { version: "2.0", generator: "flightcase/model.mjs" },
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: "flight case" }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1, COLOR_0: 2 }, indices: 3, material: 0 }] }],
    materials: [{ pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.8 }, doubleSided: true }],
    bufferViews: [view(posBuf, 34962), view(norBuf, 34962), view(colBuf, 34962), view(idxBuf, 34963)],
    accessors: [
      { bufferView: 0, componentType: 5126, count: nv, type: "VEC3", min: mins, max: maxs },
      { bufferView: 1, componentType: 5126, count: nv, type: "VEC3" },
      { bufferView: 2, componentType: 5126, count: nv, type: "VEC3" },
      { bufferView: 3, componentType: 5125, count: idx.length, type: "SCALAR" },
    ],
    buffers: [{ byteLength: bin.length }],
  };
  const pad4 = (buf, fill) => Buffer.concat([buf, Buffer.alloc((4 - (buf.length % 4)) % 4, fill)]);
  const json = pad4(Buffer.from(JSON.stringify(gltf)), 0x20), body = pad4(bin, 0);
  const chunk = (type, data) => { const h = Buffer.alloc(8); h.writeUInt32LE(data.length, 0); h.writeUInt32LE(type, 4); return Buffer.concat([h, data]); };
  const glbBody = Buffer.concat([chunk(0x4e4f534a, json), chunk(0x004e4942, body)]);
  const glbHead = Buffer.alloc(12);
  glbHead.writeUInt32LE(0x46546c67, 0); glbHead.writeUInt32LE(2, 4); glbHead.writeUInt32LE(12 + glbBody.length, 8);
  writeFileSync(join(here, file), Buffer.concat([glbHead, glbBody]));
}

// ---------- isometric SVG: camera front-left, 30° azimuth, 30° elevation ----------
const A = Math.PI / 6, E = Math.PI / 6;
const R = [Math.cos(A), -Math.sin(A), 0];
const D = [Math.sin(A) * Math.cos(E), Math.cos(A) * Math.cos(E), -Math.sin(E)];
const U = [R[1] * D[2] - R[2] * D[1], R[2] * D[0] - R[0] * D[2], R[0] * D[1] - R[1] * D[0]];
const proj = ([x, y, z]) => [x * R[0] + y * R[1] + z * R[2], -(x * U[0] + y * U[1] + z * U[2])];

const shade = (hex, k) => "#" + [1, 3, 5].map((i) =>
  Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * k)).toString(16).padStart(2, "0")).join("");
const lum = (hex) => [1, 3, 5].reduce((s, i, k) => s + parseInt(hex.slice(i, i + 2), 16) * [0.3, 0.59, 0.11][k], 0) / 255;

// painter's order: a is drawn before b when a is behind b. The first separating axis decides,
// checked y (depth) → x → z in each box's own frame, only for boxes whose projections overlap.
// The lid lies entirely behind the hinge plane, so it is drawn first, then the bottom half.
const behind = (a, b) => {
  if (a.y0 >= b.y1) return true;
  if (b.y0 >= a.y1) return false;
  if (a.x0 >= b.x1) return true;
  if (b.x0 >= a.x1) return false;
  return a.z1 <= b.z0;
};
const overlap = (a, b) => a.sx0 < b.sx1 && b.sx0 < a.sx1 && a.sy0 < b.sy1 && b.sy0 < a.sy1;

function writeRender(file, title) {
  for (const b of boxes) {
    const c = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => proj(corner(b, i)));
    b.sx0 = Math.min(...c.map((p) => p[0])); b.sx1 = Math.max(...c.map((p) => p[0]));
    b.sy0 = Math.min(...c.map((p) => p[1])); b.sy1 = Math.max(...c.map((p) => p[1]));
  }
  let cycles = 0;
  const topo = (list) => {
    const n = list.length, indeg = new Array(n).fill(0), next = list.map(() => []);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
      if (!overlap(list[i], list[j])) continue;
      if (behind(list[i], list[j])) { next[i].push(j); indeg[j]++; }
      else if (behind(list[j], list[i])) { next[j].push(i); indeg[i]++; }
    }
    const out = [], done = new Array(n).fill(false);
    let queue = [...Array(n).keys()].filter((i) => indeg[i] === 0);
    while (out.length < n) {
      if (!queue.length) { cycles++; queue = [done.findIndex((d) => !d)]; }
      const i = queue.shift();
      if (done[i]) continue;
      done[i] = true; out.push(list[i]);
      for (const j of next[i]) if (--indeg[j] === 0 && !done[j]) queue.push(j);
    }
    return out;
  };
  const order = [...topo(boxes.filter((b) => b.lid)), ...topo(boxes.filter((b) => !b.lid && !b.outside)),
    ...topo(boxes.filter((b) => b.outside))];

  let polys = "", labels = "";
  const pts = [];
  for (const b of order) {
    const faces = [
      [[b.x0, b.y0, b.z1], [b.x1, b.y0, b.z1], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1], 1.0],   // top
      [[b.x0, b.y0, b.z0], [b.x1, b.y0, b.z0], [b.x1, b.y0, b.z1], [b.x0, b.y0, b.z1], 0.86],  // front
      [[b.x0, b.y0, b.z0], [b.x0, b.y1, b.z0], [b.x0, b.y1, b.z1], [b.x0, b.y0, b.z1], 0.7],   // left
    ];
    const edge = lum(b.color) < 0.3 ? "#ffffff2e" : "#0000003a";
    for (const fc of faces) {
      const p = fc.slice(0, 4).map((q) => proj(world(b, q)));
      pts.push(...p);
      const pts2 = p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
      polys += `<polygon points="${pts2}" fill="${shade(b.color, fc[4])}" stroke="${edge}" stroke-width="0.5"/>\n`;
      if (b.hatch) polys += `<polygon points="${pts2}" fill="url(#${b.hatch})"/>\n`;
    }
    if (b.label) {
      const onPanel = b.y1 - b.y0 < 10;
      const c = onPanel ? [b.x0 + 30, b.y0, b.z1 - 14] : [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.z1 + 8];
      const [x, y] = proj(world(b, c));
      labels += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${onPanel ? "start" : "middle"}" font-size="14" font-weight="bold" fill="#ffffff" stroke="#000000" stroke-width="3" paint-order="stroke">${b.label}</text>\n`;
    }
  }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const pad = 30, minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad - 30;
  const w = Math.max(...xs) - minX + pad, h = Math.max(...ys) - minY + pad;
  writeFileSync(join(here, file),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(0)} ${minY.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" font-family="Helvetica, Arial, sans-serif">\n` +
    `<rect x="${minX.toFixed(0)}" y="${minY.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#ffffff"/>\n` +
    `<defs>\n` +
    `<pattern id="hatch-carpet" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="5" stroke="#000000" stroke-opacity="0.22" stroke-width="1.6"/></pattern>\n` +
    `<pattern id="hatch-dark" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.6"/></pattern>\n` +
    `</defs>\n` +
    `<text x="${(minX + 20).toFixed(0)}" y="${(minY + 30).toFixed(0)}" font-size="18" font-weight="bold" fill="#1c1c20">${title}</text>\n` +
    polys + labels + "</svg>\n");
  return cycles;
}

for (const v of VARIANTS) {
  buildBase();
  resize(v);
  DRUMS["DrumBrute Impact"](428, 16);
  if (v.slot) {                                              // floor marking: largest drum box footprint
    const [w, d] = v.slot, x0 = 428, y0 = 16, c = "#e8e8e8";
    box("slot", x0, x0 + w, y0 - 4, y0, 25, 27, c); box("slot", x0, x0 + w, y0 + d, y0 + d + 4, 25, 27, c);
    box("slot", x0 - 4, x0, y0, y0 + d, 25, 27, c); box("slot", x0 + w, x0 + w + 4, y0, y0 + d, 25, 27, c);
  }
  hingeY = 485 + v.EY; hingeZ = 104 + v.EZ;
  const outer = `${810 + v.EX} × ${485 + v.EY} × ${235 + v.EZ}`;
  if (v.glb) writeGlb(v.glb);
  const cycles = writeRender(v.file, `Flight case, ${v.title} — outer ≈ ${outer} mm closed, lid at ${LID_ANGLE}° · Minilogue XD on the table, left`);
  console.log(`${v.file}: ${boxes.length} boxes, ${cycles} sort cycles, outer ${outer}`);
}
