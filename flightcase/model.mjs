// Generates the flight case block model, open, in mm.
//   case.stl     — 3D model (GitHub shows it in an interactive viewer)
//   render.svg   — isometric colour render for the README
// Run: node flightcase/model.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const boxes = [];
// x: left→right, y: front→back, z: up. Coordinates are [min, max] in mm.
const box = (name, x0, x1, y0, y1, z0, z1, color, label) =>
  boxes.push({ name, x0, x1, y0, y1, z0, z1, color, label });

const WOOD = "#c8a26b", WOOD_IN = "#e6d3b0", DECK = "#e0c9a0";

// ---------- bottom shell (outer 810 × 485, seam at z = 104) ----------
for (const [x0, y0] of [[30, 30], [740, 30], [30, 415], [740, 415]]) box("foot", x0, x0 + 40, y0, y0 + 40, 0, 10, "#333333");
box("floor", 0, 810, 0, 485, 10, 19, WOOD);
box("back wall", 0, 810, 475, 485, 19, 104, WOOD);
box("right wall", 800, 810, 10, 475, 19, 104, WOOD);
box("left wall", 0, 10, 10, 475, 19, 104, WOOD);
box("front wall", 0, 810, 0, 10, 19, 104, WOOD);
box("deck", 10, 800, 10, 475, 19, 25, DECK);

// ---------- bottom gear (inner coords + 10) ----------
box("Hapax", 40, 398, 16, 222, 25, 83, "#e8f0fc", "Hapax");
for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++)
  box("pad", 60 + c * 19.5, 74 + c * 19.5, 30 + r * 19, 44 + r * 19, 83, 85, "#9db8e8");
box("DrumBrute", 428, 770, 16, 259, 25, 82, "#e7f4ec", "DrumBrute");
for (let c = 0; c < 8; c++) box("pad", 448 + c * 38, 478 + c * 38, 30, 60, 82, 84, "#7cc4a0");
box("L6max", 40, 324, 310, 424, 25, 71.5, "#fdf1de", "L6max");
for (let c = 0; c < 8; c++) box("fader", 60 + c * 32, 66 + c * 32, 322, 372, 71.5, 76, "#c77800");
box("MS-70CDR+", 382, 461, 310, 443, 25, 86, "#f4ecfb", "MS-70");
box("FX strip", 601, 621, 310, 475, 25, 70, "#e8f0fc");
box("power bay", 621, 800, 310, 475, 19, 70, "#fdecec", "power");

// ---------- lid, open: hinge at back top edge (y 485, z 104), lid stands behind ----------
box("lid back", 0, 810, 605, 614, 104, 589, WOOD);
box("lid left", 0, 10, 485, 614, 104, 589, WOOD);
box("lid right", 800, 810, 485, 614, 104, 589, WOOD);
box("lid top", 0, 810, 485, 614, 579, 589, WOOD);
box("lid bottom", 0, 810, 485, 614, 104, 114, WOOD);
box("lid cheek L", 10, 24, 530, 605, 114, 579, WOOD_IN);
box("lid cheek R", 786, 800, 530, 605, 114, 579, WOOD_IN);

// eurorack face at y = 530 (45 mm behind the lid rim), rails 150HP from x = 24
const HP = 5.08, X0 = 24, PANEL_Y0 = 530, PANEL_Y1 = 533;
// top → hinge: row 1 (empty), row 2 (Proton), 1U (brush panels), row 3 (DFAM + Model D)
const rows = { r1: [437, 570], r2: [303, 437], u1: [258.5, 303], r3: [125, 258.5] };
for (const z of [570, 437, 303, 258.5, 125]) box("rail", X0, X0 + 150 * HP, PANEL_Y0 + 1, PANEL_Y1 + 6, z - 2, z + 2, "#9a9a9a");
const panel = (name, row, hpFrom, hp, color, label) => {
  const [z0, z1] = rows[row];
  box(name, X0 + hpFrom * HP, X0 + (hpFrom + hp) * HP, PANEL_Y0, PANEL_Y1, z0 + 2, z1 - 2, color, label);
};
const knobs = (row, hpFrom, hp, cols, rowsN, color) => {
  const [z0, z1] = rows[row];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rowsN; j++) {
    const cx = X0 + (hpFrom + (i + 0.5) * hp / cols) * HP, cz = z0 + 20 + (j + 0.5) * (z1 - z0 - 40) / rowsN;
    box("knob", cx - 6, cx + 6, PANEL_Y0 - 18, PANEL_Y0, cz - 6, cz + 6, color);
  }
};
const BRUSH = "#555555", BLANK = "#d9d9dc";
panel("row 1 free", "r1", 0, 150, BLANK, "row 1 free");
panel("Proton", "r2", 0, 80, "#e7f4ec", "Proton"); knobs("r2", 0, 80, 8, 3, "#2b2b2b");
panel("blank", "r2", 80, 70, BLANK);
panel("1U free", "u1", 0, 40, BLANK);
panel("1U brush", "u1", 40, 40, BRUSH);
panel("1U free", "u1", 80, 35, BLANK);
panel("1U brush", "u1", 115, 20, BRUSH);
panel("1U free", "u1", 135, 15, BLANK);
panel("DFAM", "r3", 0, 60, "#e7f4ec", "DFAM"); knobs("r3", 0, 60, 6, 3, "#2b2b2b");
panel("Model D", "r3", 60, 70, "#e7f4ec", "Model D"); knobs("r3", 60, 70, 7, 3, "#2b2b2b");
panel("blank", "r3", 130, 20, BLANK);

// ---------- STL ----------
const tri = [];
for (const b of boxes) {
  const v = (i) => [i & 1 ? b.x1 : b.x0, i & 2 ? b.y1 : b.y0, i & 4 ? b.z1 : b.z0];
  const quads = [[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]];
  const normals = [[0, 0, -1], [0, 0, 1], [0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0]];
  quads.forEach((q, k) => {
    tri.push([normals[k], v(q[0]), v(q[1]), v(q[2])]);
    tri.push([normals[k], v(q[0]), v(q[2]), v(q[3])]);
  });
}
const f = (n) => n.toFixed(2);
writeFileSync(join(here, "case.stl"),
  "solid flightcase\n" + tri.map(([n, a, b, c]) =>
    `facet normal ${n.join(" ")}\n outer loop\n${[a, b, c].map((p) => `  vertex ${p.map(f).join(" ")}`).join("\n")}\n endloop\nendfacet`).join("\n") +
  "\nendsolid flightcase\n");

// ---------- isometric SVG: camera front-left, 30° azimuth, 30° elevation ----------
const A = Math.PI / 6, E = Math.PI / 6;
const R = [Math.cos(A), -Math.sin(A), 0];
const D = [Math.sin(A) * Math.cos(E), Math.cos(A) * Math.cos(E), -Math.sin(E)];
const U = [R[1] * D[2] - R[2] * D[1], R[2] * D[0] - R[0] * D[2], R[0] * D[1] - R[1] * D[0]];
const proj = ([x, y, z]) => [x * R[0] + y * R[1] + z * R[2], -(x * U[0] + y * U[1] + z * U[2])];

const shade = (hex, k) => "#" + [1, 3, 5].map((i) =>
  Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
// painter's order: a is drawn before b when a is behind b. The first separating axis decides,
// checked y (depth) → x → z, and only for boxes whose projections overlap.
const behind = (a, b) => {
  if (a.y0 >= b.y1) return true;
  if (b.y0 >= a.y1) return false;
  if (a.x0 >= b.x1) return true;
  if (b.x0 >= a.x1) return false;
  return a.z1 <= b.z0;
};
for (const b of boxes) {
  const c = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => proj([i & 1 ? b.x1 : b.x0, i & 2 ? b.y1 : b.y0, i & 4 ? b.z1 : b.z0]));
  b.sx0 = Math.min(...c.map((p) => p[0])); b.sx1 = Math.max(...c.map((p) => p[0]));
  b.sy0 = Math.min(...c.map((p) => p[1])); b.sy1 = Math.max(...c.map((p) => p[1]));
}
const overlap = (a, b) => a.sx0 < b.sx1 && b.sx0 < a.sx1 && a.sy0 < b.sy1 && b.sy0 < a.sy1;
const order = [], placed = new Set();
let cycles = 0;
while (order.length < boxes.length) {
  const next = boxes.find((b) => !placed.has(b) &&
    boxes.every((o) => o === b || placed.has(o) || !overlap(o, b) || !behind(o, b)));
  if (!next) cycles++;
  const pick = next ?? boxes.find((b) => !placed.has(b));
  placed.add(pick); order.push(pick);
}

let polys = "", labels = "";
const pts = [];
for (const b of order) {
  const faces = [
    [[b.x0, b.y0, b.z1], [b.x1, b.y0, b.z1], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1], 1.0],   // top
    [[b.x0, b.y0, b.z0], [b.x1, b.y0, b.z0], [b.x1, b.y0, b.z1], [b.x0, b.y0, b.z1], 0.88],  // front
    [[b.x0, b.y0, b.z0], [b.x0, b.y1, b.z0], [b.x0, b.y1, b.z1], [b.x0, b.y0, b.z1], 0.74],  // left
  ];
  for (const fc of faces) {
    const p = fc.slice(0, 4).map(proj);
    pts.push(...p);
    polys += `<polygon points="${p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}" fill="${shade(b.color, fc[4])}" stroke="#00000033" stroke-width="0.6"/>\n`;
  }
  if (b.label) {
    const onPanel = b.y1 - b.y0 < 10;
    const c = onPanel ? [(b.x0 + b.x1) / 2, b.y0, b.z0 + 18] : [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.z1];
    const [x, y] = proj(c);
    labels += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="15" font-weight="bold" fill="#1c1c20" stroke="#ffffff" stroke-width="3" paint-order="stroke">${b.label}</text>\n`;
  }
}
const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
const pad = 30, minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad - 30;
const w = Math.max(...xs) - minX + pad, h = Math.max(...ys) - minY + pad;
writeFileSync(join(here, "render.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${minX.toFixed(0)} ${minY.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" font-family="Helvetica, Arial, sans-serif">\n` +
  `<rect x="${minX.toFixed(0)}" y="${minY.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#ffffff"/>\n` +
  `<text x="${(minX + 20).toFixed(0)}" y="${(minY + 30).toFixed(0)}" font-size="18" font-weight="bold" fill="#1c1c20">Flight case, open — block model (mm, ≈ 810 × 485, lid at 90°)</text>\n` +
  polys + labels + "</svg>\n");

console.log(`${boxes.length} boxes, ${tri.length} triangles, ${cycles} sort cycles`);
