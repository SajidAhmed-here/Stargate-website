/**
 * Draws the brand book's "windows" as static SVGs in public/drawings:
 * fine line drawings on a flat tone, used in arch, bar and tile shapes.
 *
 *   facade-tall  a college front: gable tower, pinnacles, battlements, lancets
 *   facade-wide  a run of pointed arches, for the sideways bars
 *   grid         a street plan on a tilted grid, with one road through it
 *   contour      topographic rings around one summit
 *   iso          an isometric skyline on a fine lattice
 *   shelves      rows of books
 *   lattice      a diamond lattice under a run of battlement chevrons
 *
 * Every drawing is made in every palette entry: `${kind}-${palette}.svg`.
 * Run: node scripts/drawings.mjs
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "drawings");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const IVORY = "#F7F4EE";
const INK = "#141414";

/* Brand book p.13 highlight tones, plus graphite and paper for the steps. */
const PALETTE = {
  dusk: ["#3E5A6B", IVORY],
  "dusk-light": ["#7E97A8", IVORY],
  sage: ["#8FAE96", IVORY],
  "deep-sage": ["#4F6B57", IVORY],
  gold: ["#C9A24D", IVORY],
  terracotta: ["#C8694A", IVORY],
  brick: ["#A9573B", IVORY],
  graphite: ["#2B2B2B", IVORY],
  paper: ["#ECE6DA", INK],
};

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r1 = (n) => Math.round(n * 10) / 10;
const mix = (hex, to, amt) => {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * amt).toString(16).padStart(2, "0")).join("");
};
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

/* A pointed (lancet) arch opening: springs at y=spring, peak at y=peak. */
function lancet(cx, w, spring, peak, base) {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  return `M${x0} ${base}V${spring}Q${x0} ${peak + (spring - peak) * 0.25} ${cx} ${peak}Q${x1} ${peak + (spring - peak) * 0.25} ${x1} ${spring}V${base}Z`;
}

/* ---------- facade-tall (400 x 600) ---------- */
function facadeTall(bg, L) {
  const W = 400;
  const H = 600;
  let d = "";
  // Gable tower.
  d += "M138 150L200 34L262 150M158 146L200 70L242 146M200 34V16M194 22H206";
  d += "M150 150V262M250 150V262M150 150H250";
  d += lancet(200, 40, 176, 128, 250);
  d += "M200 176V250M180 204H220M180 228H220";
  // Pinnacles.
  for (const x of [72, 328]) d += `M${x - 9} 232L${x} 160L${x + 9} 232ZM${x - 6} 232V262M${x + 6} 232V262`;
  for (const x of [0, 400]) d += `M${x - 8} 236L${x} 176L${x + 8} 236ZM${x - 5} 236V262M${x + 5} 236V262`;
  // Battlements and string courses.
  d += `M0 262H${W}M0 276H${W}M0 290H${W}`;
  for (let x = 2; x < W; x += 15) d += `M${x} 262V250H${x + 8}V262`;
  for (let x = 6; x < W; x += 15) d += `M${x} 276V290`;
  // Bays.
  d += "M133 290V540M267 290V540M1 290V540M399 290V540";
  for (const cx of [66, 334]) {
    d += lancet(cx, 72, 370, 312, 520);
    d += `M${cx - 26} 520V374Q${cx - 26} 334 ${cx} 324Q${cx + 26} 334 ${cx + 26} 374`;
    d += `M${cx} 360V520M${cx - 36} 420H${cx + 36}M${cx - 12} 420V520M${cx + 12} 420V520`;
  }
  d += lancet(200, 58, 398, 350, 520) + "M200 392V520M171 440H229";
  // Base and hatched plinth.
  d += `M0 520H${W}M0 540H${W}`;
  let hatch = "";
  for (let x = -40; x < W; x += 11) hatch += `M${x} ${H}L${x + 40} 540`;
  const circles = [
    [200, 150, 8],
    [66, 342, 11],
    [334, 342, 11],
    [200, 372, 9],
  ]
    .map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`)
    .join("");
  return svg(
    W,
    H,
    `<rect width="${W}" height="${H}" fill="${bg}"/><g fill="none" stroke="${L}" stroke-width="1.6" stroke-linejoin="round"><path d="${d}"/>${circles}<path d="${hatch}" stroke-width="1" opacity="0.8"/></g>`,
  );
}

/* ---------- facade-wide (960 x 120) ---------- */
function facadeWide(bg, L) {
  const W = 960;
  const H = 120;
  let d = "";
  for (let x = 0; x <= W; x += 120) d += `M${x} 0V${H}`;
  for (let x = 0; x < W; x += 120) {
    d += lancet(x + 60, 64, 76, 30, H);
    d += `M${x + 60} 64V${H}`;
  }
  let hatch = "";
  for (let x = -10; x < W; x += 9) hatch += `M${x} ${H}L${x + 8} ${H - 10}`;
  return svg(
    W,
    H,
    `<rect width="${W}" height="${H}" fill="${bg}"/><g fill="none" stroke="${L}" stroke-width="2"><path d="${d}"/><path d="${hatch}" stroke-width="1" opacity="0.7"/></g>`,
  );
}

/* ---------- grid (900 x 900) ---------- */
function grid(bg, L) {
  const S = 900;
  const tint = L === IVORY ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.06)";
  let hatch = "";
  for (let i = 0; i < 7; i++) hatch += `M${70 + i * 6} 74v24`;
  const road = "M-60 700C180 610 420 780 960 640";
  const off = (dy) => road.replace(/(-?\d+) (-?\d+)/g, (_, x, y) => `${x} ${Number(y) + dy}`);
  return svg(
    S,
    S,
    `<defs>
  <pattern id="g" width="140" height="140" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
    <rect x="80" y="10" width="50" height="50" fill="${tint}"/>
    <rect x="14" y="84" width="26" height="26" fill="${tint}"/>
    <rect x="86" y="86" width="40" height="40" fill="none" stroke="${L}" stroke-width="1" opacity="0.7"/>
    <path d="${hatch}" stroke="${L}" stroke-width="1.1" opacity="0.85"/>
    <path d="M0 1H140M0 70H140M1 0V140M70 0V140" stroke="${L}" stroke-width="1.8"/>
  </pattern>
  <mask id="m"><rect width="${S}" height="${S}" fill="#fff"/><path d="${road}" stroke="#000" stroke-width="46" fill="none"/></mask>
</defs>
<rect width="${S}" height="${S}" fill="${bg}"/>
<rect width="${S}" height="${S}" fill="url(#g)" mask="url(#m)"/>
<g fill="none" stroke="${L}"><path d="${off(-23)}" stroke-width="2"/><path d="${off(23)}" stroke-width="2"/><path d="${road}" stroke-width="1.2" stroke-dasharray="14 10" opacity="0.75"/></g>`.replace(/\n\s*/g, ""),
  );
}

/* ---------- contour (900 x 900) ---------- */
function smooth(pts) {
  const n = pts.length;
  const R = Math.round;
  let d = `M${R(pts[0][0])} ${R(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += `C${R(p1[0] + (p2[0] - p0[0]) / 6)} ${R(p1[1] + (p2[1] - p0[1]) / 6)} ${R(p2[0] - (p3[0] - p1[0]) / 6)} ${R(p2[1] - (p3[1] - p1[1]) / 6)} ${R(p2[0])} ${R(p2[1])}`;
  }
  return d + "Z";
}
function contour(bg, L) {
  const S = 900;
  const cx = S * 0.5;
  const cy = S * 0.46;
  let paths = "";
  for (let k = 0; k < 26; k++) {
    const r = 10 + k * 15 + k * k * 0.5;
    const pts = [];
    for (let j = 0; j < 44; j++) {
      const t = (j / 44) * Math.PI * 2;
      const wob =
        1 +
        0.12 * Math.sin(3 * t + 1.2 + k * 0.08) +
        0.07 * Math.sin(5 * t + 0.5 - k * 0.12) +
        0.05 * Math.sin(2 * t + 2.2 + k * 0.05) +
        0.02 * Math.sin(8 * t + k * 0.5);
      pts.push([cx + Math.cos(k * 0.21) * k * 2 + Math.cos(t) * r * wob * 1.1, cy + Math.sin(k * 0.17) * k * 1.6 + Math.sin(t) * r * wob * 0.92]);
    }
    paths += `<path d="${smooth(pts)}" stroke-width="${k % 5 === 4 ? 3.2 : 2}"/>`;
  }
  return svg(S, S, `<rect width="${S}" height="${S}" fill="${bg}"/><g fill="none" stroke="${L}">${paths}</g>`);
}

/* ---------- iso (600 x 800): a skyline of blocks ---------- */
function iso(bg, L) {
  const W = 600;
  const H = 800;
  const c = 0.866;
  const top = L === IVORY ? mix(bg, "#ffffff", 0.14) : mix(bg, "#ffffff", 0.5);
  const right = mix(bg, "#000000", 0.12);
  const P = (p) => `${r1(p[0])} ${r1(p[1])}`;
  const poly = (ps, fill, extra = "") => `<path d="M${ps.map(P).join("L")}Z" fill="${fill}" ${extra}/>`;
  // Front-bottom corner F, footprint a (to the right) by b (to the left), height h.
  const boxes = [
    [470, 300, 70, 60, 260],
    [250, 330, 80, 70, 200],
    [600, 420, 70, 60, 300],
    [120, 450, 74, 66, 170],
    [380, 500, 86, 76, 260],
    [560, 640, 80, 70, 210],
    [230, 650, 84, 74, 150],
    [70, 760, 80, 70, 120],
    [420, 800, 90, 80, 130],
    [640, 860, 80, 70, 150],
  ];
  let out = "";
  for (const [fx, fy, a, b, h] of boxes) {
    const F = [fx, fy];
    const Pa = [fx + b * c, fy - b * 0.5]; // right corner
    const Pb = [fx - a * c, fy - a * 0.5]; // left corner
    const Pk = [Pb[0] + b * c, Pb[1] - b * 0.5]; // back corner
    const up = (p) => [p[0], p[1] - h];
    const leftFace = [Pb, F, up(F), up(Pb)];
    const rightFace = [F, Pa, up(Pa), up(F)];
    const topFace = [up(Pb), up(F), up(Pa), up(Pk)];
    out += poly(leftFace, bg) + poly(rightFace, right) + poly(topFace, top);
    let floors = "";
    for (let t = 12; t < h - 8; t += 10) floors += `M${P([Pb[0], Pb[1] - t])}L${P([F[0], F[1] - t])}`;
    out += `<path d="${floors}" stroke="${L}" stroke-width="1" opacity="0.8"/>`;
    out += `<path d="M${leftFace.map(P).join("L")}ZM${rightFace.map(P).join("L")}ZM${topFace.map(P).join("L")}Z" fill="none" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>`;
  }
  return svg(
    W,
    H,
    `<defs><pattern id="l" width="41.6" height="24" patternUnits="userSpaceOnUse"><path d="M0 0L41.6 24M41.6 0L0 24" stroke="${L}" stroke-width="0.9" opacity="0.45"/></pattern></defs><rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#l)"/>${out}`,
  );
}

/* ---------- shelves (900 x 880, rows of 110) ---------- */
function shelves(bg, L) {
  const W = 900;
  const ROW = 110;
  const ROWS = 8;
  const rand = rng(11);
  let books = "";
  for (let r = 0; r < ROWS; r++) {
    const base = (r + 1) * ROW - 4;
    let x = 4 + rand() * 10;
    let i = 0;
    while (x < W - 20) {
      const w = 9 + Math.floor(rand() * 12);
      const h = 52 + Math.floor(rand() * 44);
      if (rand() < 0.09) {
        const lean = 22;
        books += `M${r1(x)} ${base}L${r1(x + w)} ${base}L${r1(x + w + lean)} ${base - h + 6}L${r1(x + lean)} ${base - h + 6}Z`;
        x += w + lean + 3;
      } else {
        books += `M${r1(x)} ${base}V${base - h}H${r1(x + w)}V${base}`;
        if (rand() < 0.45) books += `M${r1(x)} ${base - h + 8}H${r1(x + w)}M${r1(x)} ${base - h + 13}H${r1(x + w)}`;
        x += w + (rand() < 0.15 ? 8 : 1);
      }
      if (rand() < 0.04) x += 30; // a gap on the shelf
      i++;
    }
  }
  let planks = "";
  for (let r = 1; r <= ROWS; r++) planks += `M0 ${r * ROW - 3}H${W}`;
  return svg(
    W,
    ROW * ROWS,
    `<rect width="${W}" height="${ROW * ROWS}" fill="${bg}"/><g fill="none" stroke="${L}" stroke-linejoin="round"><path d="${books}" stroke-width="1.7"/><path d="${planks}" stroke-width="3.4"/></g>`,
  );
}

/* ---------- lattice (900 x 900) ---------- */
function lattice(bg, L) {
  const S = 900;
  let zig = "M0 14";
  for (let x = 0; x <= S; x += 90) zig += `L${x + 45} 58L${x + 90} 14`;
  return svg(
    S,
    S,
    `<defs><pattern id="d" width="60" height="36" patternUnits="userSpaceOnUse"><path d="M0 0L60 36M60 0L0 36" stroke="${L}" stroke-width="1.1" opacity="0.5"/></pattern></defs><rect width="${S}" height="${S}" fill="${bg}"/><rect width="${S}" height="${S}" fill="url(#d)"/><g fill="none" stroke="${L}" stroke-width="2"><path d="${zig}"/><path d="M450 58V${S}M540 58V${S}M0 4H${S}"/></g>`,
  );
}

const KINDS = { "facade-tall": facadeTall, "facade-wide": facadeWide, grid, contour, iso, shelves, lattice };

let n = 0;
for (const [kind, draw] of Object.entries(KINDS)) {
  for (const [name, [bg, line]] of Object.entries(PALETTE)) {
    writeFileSync(join(OUT, `${kind}-${name}.svg`), draw(bg, line));
    n++;
  }
}
console.log(`Wrote ${n} drawings to ${OUT}`);
