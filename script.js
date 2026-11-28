// ================================================================ SETTINGS & GRID
const W = 760, H = 1280;
const CW = 7, CH = 13;
const COLS = Math.floor(W / CW); // 108
const ROWS = Math.floor(H / CH); // 98
const VIEW_ROWS = 68; // Was 64    // Was 82 — gives ~360px of clean room below the bouquet
const OX = Math.floor((W - COLS * CW) / 2);
const OY = 4;

const TO_NAME = "You";
const CELEBRATION_TEXT = "HAPPY 2ND!!!";
const SIGNATURE = "HAPPY TWO MONTHS WITH YOU! Here's to more months of love and happiness together. nyam!";
const MESSAGES = [
  "Happy 2nd!! being #broke, i knew na i couldn't get you fresh flowers this time. I hope na you like this virtual bouquet hehehe. I love you! I love YOU. YOU YOU YOU. everything about you. pano ako di maf-fall sayo kung apaka sweet mo, caring, at maeffort! ikaw ah! i love spending time with you. kahit presence mo lang masaya na ako. alam kong lagi mo tinatanong tas sagot ko lng din lagi 'syempre, baby kita. ikaw na yan e' BUT I DOOO MEAN THAT! like, ikaw na yan!!! what is there not to like and love about my babybaby. angsaya ko lagi kapag kasama kita. i love how you think and view the world. i love how thoughtful you are with me and your friends! i love kung pano ka manlambing at magpalambing, kung pano ka tumakbo papunta sakin kapag matagal tayo di nagkita. ramdam ko lagi na gusto mo tlga akong makasama, na gusto mo tlga ako. i love you and tbh words alone cannot encapsulate exactly ung nararamdaman ko sayo. i just love YOU. parang ambilis lang ng dalawang buwan no? here's to many many manyy more pa hehehe.i LOVE YOUU!!!! NYAMNYAM!!!!"
];

// Envelope & Transition Timings
const T_ENVELOPE = 0.1, T_HEART = 0.8;
const DT_FLAP = 0.2, DT_DISSOLVE = 1.2, DT_BOUQUET = 1.85;

// Camera & Bouquet Geometry (centered in the upper stage)
const PIVOT_Y = 0.20;
const TOP_Y = 1.12;
const INV_2PI = 1.0 / (2.0 * Math.PI);
const AMBIENT = 0.36;
const CAM_DIST = 4.6;
const TILT_BASE = 0.26;
const BOUQUET_SCALE = 26.0;      // Was 30.5

const _L = [-0.45, 0.6, 0.66];
const _Ln = Math.hypot(..._L);
const [LX, LY, LZ] = _L.map((v) => v / _Ln);

const CEN = [0.0, 0.14, 0.0];
const DOME = 0.66;
const CORE_R = 0.48;
const NECK = [0.0, -0.10, 0.0];
const STEM_CUT = 0.24;

const Y0 = -0.30, Y1 = 0.30, R0 = 0.05, R1 = 0.44;
const KC = (R1 - R0) / (Y1 - Y0);
const BY = -0.06;

// Flower Types & Meanings
const LILY = 0, SUN = 1, TULIP = 2, DAISY = 3;
const RADIAL = { [LILY]: 1.05, [SUN]: 1.01, [TULIP]: 1.07, [DAISY]: 0.99 };

const FLOWER_INFO = {
  [LILY]: {
    name: "Lily (Green!!!)",
    meaning: "'I dare you to love me.' I remember nung sinabi ko yun while watching the movie tapos umagree ka\nhehehe cute mo. thank you kasi you did dare to",
    accent: "#c5ed77",
  },
  [SUN]: {
    name: "Sunflower",
    meaning: "I like this flower for you kasi to me this alone encompasses ung\nessence ng mga thumbelina bouquets. bright and cheery, like you",
    accent: "#ffd60a",
  },
  [TULIP]: {
    name: "Tulip",
    meaning: "sabi ng google this symbolizes 'affection, care, happiness, and good wishes'\nall of which i feel for you and how i want you to feel din for me.\ntulips are refrigerated, may brace pa para di tumuklap kasi thats how fragile they are\nalam kong sating dalawa ako ung physically fragile but i, too, want\nto treat you with the gentle loving care as people do tulips",
    accent: "#f0adc0",
  },
  [DAISY]: {
    name: "Daisy",
    meaning: "same with the sunflower. its bright and looks like sunshine.\nyou, to me, feels like sunshine. you're warm, attentive, and caring.\ncute mo hehe, nurse x patient daw tau",
    accent: "#ffffff",
  },
};

// Custom Palettes matching your reference flowers
const LILY_GREEN = ["#355e22", "#558c32", "#82bd48", "#b3e067", "#d9f598", "#f3ffd4"];
const LILY_CENTER = ["#24140d", "#3d2216", "#5c3420", "#558c32", "#82bd48"];

const SUN_PETAL = ["#9e5800", "#cc7a00", "#f29f05", "#ffbe0b", "#ffd60a", "#ffea54"];
const SUN_CENTER = ["#1a0d06", "#2e1709", "#4a250e", "#6b3814", "#9c591e"];

const TULIP_PINK = ["#8c3b52", "#b3526e", "#cf6d89", "#e38da6", "#f0adc0", "#fad2de"];

const DAISY_WHITE = ["#9da3ab", "#bfc5cc", "#dce0e6", "#eef0f2", "#f7f8fa", "#ffffff"];
const GOLD_CENTER = ["#9e6f00", "#cc9600", "#f2ba00", "#ffd60a", "#ffe866"];

// Foliage, Wrap & Accents
const GREENS = ["#0f3d1e", "#16592b", "#1e7839", "#289647", "#3bb35a", "#5cd178"];
const EUCALYPTUS = ["#1b4d3e", "#266b56", "#358c71", "#4cad8e", "#6ec9ac", "#93e0c7"];
const CORE_GREEN = ["#0b2e16", "#104220", "#16572b", "#1d6e37"];

const PAPER_PINK = ["#8c4664", "#b55e83", "#d979a2", "#f099be", "#fab9d5", "#ffd9e9"];
const PAPER_LAV = ["#62528c", "#7f6cb3", "#9d88d9", "#bca8f0", "#d8c9fa", "#ebe3ff"];
const PAPER_CREAM = ["#9c8e7b", "#bfb09b", "#decfae", "#f2e5c7", "#faf1dc", "#fffdf7"];
const TISSUE = ["#b8aeb5", "#d4cbd1", "#ebe3e8", "#f7f2f5", "#ffffff"];
const TISSUE_LAV = ["#7e6ea6", "#9d8cc9", "#bca9eb", "#d7c9fa", "#ede6ff"];

const RIBBON = ["#801336", "#a61c48", "#cc295c", "#eb467a", "#ff75a0", "#ffb3cb"];
const HEART_PRINT = ["#b81d4e", "#e02862", "#ff4d85", "#ff85ac"];
const TWINE = ["#6e543b", "#947353", "#ba946e", "#dec09b"];
const TAG_PAL = ["#a89a86", "#cfc1ab", "#ede0ca", "#faf2e3", "#ffffff"];
const CUT_END = ["#82ab79", "#a9cf9f", "#d6f2ce"];

const HEART_COLORS = ["#d92662", "#f23876", "#ff5c93", "#ff85ae", "#ffadc9"];
const PETAL_COLORS = ["#f08ab0", "#f7a8c6", "#ffc4db", "#ffe0ec", "#c5ed77"];
const CONFETTI_PALETTE = [
  "#b3e067", "#d9f598", "#ffd60a", "#ffbe0b",
  "#ff5c93", "#ff85ae", "#bca8f0", "#ffffff", "#6ec9ac"
];
const MSG_COLORS = ["#c5ed77", "#e6f7bd", "#ff85ae", "#ffb3cb", "#ffd60a", "#ffb3cb", "#ff85ae"];

const PAPER_ENV = [0.95, 0.90, 0.84];
const HEART_PINK_ENV = [1.0, 0.40, 0.78];
const VIOLET_ENV = [0.66, 0.40, 1.0];

const LEVELS = [".,:'`", ";-~=+<>", "()[]{}|/\\", "aeonuvxzcsr", "$&8%#@B0QS"];
const SHADE = ".:-=+*%@";
const PETAL_SHADE = ".:+*#%";
const CORE_SHADE = ".:-=+*";
const PETAL_CHARS = ",'`.";
const CONFETTI_CHARS = ["*", "+", "·", "✦", "▪", "~", "°", "♥"];
const HEART = "♥";

// Envelope Dimensions
// Envelope Dimensions
const EC = (COLS - 1) / 2; // 53.5
const ER = 36;             // Vertically balanced in the upper/middle stage
const EW = 37.5;           // Exact half-integer width so left & right borders match symmetrically
const EH = 15;
const TIP = 0.58;

const SPEC = {
  [LILY]: { cr: 0.17, base: 0.56, slope: 0.44, cup: 0.14, petals: 6, cpal: LILY_CENTER },
  [SUN]: { cr: 0.46, base: 0.52, slope: 0.18, cup: 0.10, petals: 20, cpal: SUN_CENTER },
  [DAISY]: { cr: 0.30, base: 0.65, slope: 0.15, cup: 0.10, petals: 16, cpal: GOLD_CENTER },
};
const NTAB = 96;

// ================================================================ HELPERS
function smooth(a, b, x) {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a + 1e-9)));
  return t * t * (3 - 2 * t);
}

function easeOutBack(x) {
  const t = Math.min(1.0, Math.max(0.0, x));
  const c1 = 1.70158;
  const c3 = c1 + 1.0;
  return 1.0 + c3 * Math.pow(t - 1.0, 3) + c1 * Math.pow(t - 1.0, 2);
}

function rgbStr(c, mult = 1) {
  const r = Math.min(255, Math.max(0, Math.round(c[0] * mult * 255)));
  const g = Math.min(255, Math.max(0, Math.round(c[1] * mult * 255)));
  const b = Math.min(255, Math.max(0, Math.round(c[2] * mult * 255)));
  return `rgb(${r},${g},${b})`;
}

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function norm(v) {
  const m = Math.hypot(v[0], v[1], v[2]) || 1.0;
  return [v[0] / m, v[1] / m, v[2] / m];
}

function cross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

function basis(axis) {
  const helper = Math.abs(axis[1]) < 0.9 ? [0.0, 1.0, 0.0] : [1.0, 0.0, 0.0];
  const u = norm(cross(helper, axis));
  return [u, cross(axis, u)];
}

function add(p, d, k) {
  return [p[0] + d[0] * k, p[1] + d[1] * k, p[2] + d[2] * k];
}

function dist3(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function rotVec(v, ca, sa, ct, st) {
  const xr = v[0] * ca - v[2] * sa;
  const zr = v[0] * sa + v[2] * ca;
  return [xr, v[1] * ct - zr * st, v[1] * st + zr * ct];
}

function coneR(y) {
  return Math.max(R0, R0 + KC * (y - Y0));
}

function onCone(xo, y, lift) {
  const rad = coneR(y);
  const phi = Math.max(-1.5, Math.min(1.5, xo / rad));
  const sp = Math.sin(phi), cp = Math.cos(phi);
  return [rad * sp, rad * cp + lift, norm([sp, -KC, cp])];
}

function abs(x) {
  return Math.abs(x);
}

// ================================================================ FLOWER LOOKUP TABLES
function buildTables(kind, petals) {
  const reach = new Float32Array(NTAB);
  const tone = new Float32Array(NTAB);
  for (let i = 0; i < NTAB; i++) {
    const ph = ((i + 0.5) / NTAB) * 2 * Math.PI;
    let r = 1.0, tn = 0.0;
    if (kind === LILY) {
      const lobe = Math.abs(Math.cos(3 * ph));
      r = 0.30 + 0.70 * Math.pow(lobe, 1.15);
      tn = -0.22 * Math.exp(-Math.pow(Math.sin(3 * ph) / 0.20, 2));
    } else if (kind === SUN) {
      const c = Math.abs(Math.cos((petals * ph) / 2));
      r = 0.54 + 0.46 * Math.pow(c, 0.65);
      tn = 0.16 * (c - 0.5);
    } else if (kind === DAISY) {
      const c = Math.abs(Math.cos((petals * ph) / 2));
      r = 0.33 + 0.67 * Math.pow(c, 1.15);
      tn = 0.14 * (c - 0.5);
    }
    reach[i] = r;
    tone[i] = tn;
  }
  return { reach, tone };
}

class Flower {
  constructor(id, kind, pos, axis, pal, R, seed, delay) {
    this.id = id;
    this.kind = kind;
    this.pos = pos;
    this.axis = axis;
    this.pal = pal;
    this.R = R;
    this.seed = seed;
    this.delay = delay;
    [this.u, this.v] = basis(axis);

    const sp = SPEC[kind] || { cr: 0.0, base: 0.5, slope: 0.0, cup: 0.0, petals: 0, cpal: null };
    this.cr = sp.cr;
    this.base = sp.base;
    this.slope = sp.slope;
    this.cup = sp.cup;
    this.cpal = sp.cpal;
    const tables = buildTables(kind, sp.petals);
    this.reach = tables.reach;
    this.tone = tables.tone;
  }
}

// ================================================================ 3D BOUQUET SCENE BUILDER
const LEAF_OFFS = [
  [-0.7, 0.0], [-0.3, -0.45], [-0.3, 0.0], [-0.3, 0.45],
  [0.1, -0.5], [0.1, 0.0], [0.1, 0.5], [0.5, 0.0]
];

function buildBouquetScene() {
  const rnd = mulberry32(21);
  const K = 1.15;
  const n1 = (n) => Math.max(3, Math.floor(n * K));
  const pts = [];

  function P(x, y, z, n, pal, tone = 0.0, two = true, ov = null, zb = 0.0) {
    pts.push({ x, y, z, nx: n[0], ny: n[1], nz: n[2], pal, tone, two, ov, zb });
  }

  // Green Lilies as the main flower (8 large hero blooms) + accent Sunflowers, Pink Tulips & White Daisies
  const wish = [
    [LILY, LILY_GREEN, 0.240],
    [LILY, LILY_GREEN, 0.235],
    [LILY, LILY_GREEN, 0.230],
    [LILY, LILY_GREEN, 0.225],
    [LILY, LILY_GREEN, 0.220],
    [LILY, LILY_GREEN, 0.215],
    [LILY, LILY_GREEN, 0.210],
    [LILY, LILY_GREEN, 0.205],
    [SUN, SUN_PETAL, 0.195],
    [SUN, SUN_PETAL, 0.190],
    [TULIP, TULIP_PINK, 0.138],
    [TULIP, TULIP_PINK, 0.135],
    [TULIP, TULIP_PINK, 0.132],
    [DAISY, DAISY_WHITE, 0.135],
    [DAISY, DAISY_WHITE, 0.132],
    [DAISY, DAISY_WHITE, 0.130],
    [DAISY, DAISY_WHITE, 0.128],
  ];

  const placed = [];
  const slots = [];
  const shi = Math.sin((84 * Math.PI) / 180);

  const sortedIndices = wish.map((_, i) => i).sort((a, b) => wish[b][2] - wish[a][2]);
  for (const idx of sortedIndices) {
    const [kind, pal, R] = wish[idx];
    const slo = Math.sin(((kind === TULIP ? 36 : 14) * Math.PI) / 180);
    let factor = 0.84, pos = [0, 0.5, 0], d = [0, 1, 0];

    for (let attempt = 0; attempt < 520; attempt++) {
      if (attempt > 0 && attempt % 80 === 0) factor *= 0.92;
      const s = slo + rnd() * (shi - slo);
      const c = Math.sqrt(Math.max(0, 1 - s * s));
      const az = rnd() * 2 * Math.PI;
      d = [c * Math.cos(az), s, c * Math.sin(az)];
      pos = add(CEN, d, DOME * RADIAL[kind] * (0.96 + rnd() * 0.06));
      if (placed.every(([q, Rq]) => dist3(pos, q) >= factor * (R + Rq))) break;
    }
    placed.push([pos, R]);
    slots.push({ kind, pal, R, pos, d });
  }

  slots.sort((a, b) => a.d[1] - b.d[1]);

  const flowers = [];
  slots.forEach((slot, rank) => {
    const { kind, pal, R, pos, d } = slot;
    const axis = norm([
      d[0] + (rnd() - 0.5) * 0.32,
      d[1] + (-0.06 + rnd() * 0.24),
      d[2] + (rnd() - 0.5) * 0.32,
    ]);

    const base = add(pos, axis, -0.03);
    if (base[1] > STEM_CUT) {
      const tcut = (base[1] - STEM_CUT) / (base[1] - NECK[1]);
      const ns = n1(22);
      for (let j = 0; j < ns; j++) {
        const tt = (tcut * j) / (ns - 1);
        P(
          base[0] + (NECK[0] - base[0]) * tt,
          base[1] + (NECK[1] - base[1]) * tt,
          base[2] + (NECK[2] - base[2]) * tt,
          [axis[0], 0.0, axis[2]],
          GREENS,
          -0.25
        );
      }
    }
    flowers.push(new Flower(rank + 1, kind, pos, axis, pal, R, rnd() * 6.28, 0.22 + rank * 0.07 + rnd() * 0.09));
  });

  // Eucalyptus sprigs
  function addLeaf(q, e, f, ln, wd, tone) {
    const n = norm(cross(e, f));
    for (const [a, b] of LEAF_OFFS) {
      P(
        q[0] + e[0] * a * ln + f[0] * b * wd,
        q[1] + e[1] * a * ln + f[1] * b * wd,
        q[2] + e[2] * a * ln + f[2] * b * wd,
        n,
        EUCALYPTUS,
        tone - 0.1 + 0.1 * a - 0.05 * Math.abs(b)
      );
    }
  }

  for (let i = 0; i < 10; i++) {
    const az = ((i + rnd() * 0.8) / 10) * 2 * Math.PI;
    const c = Math.cos(az), s = Math.sin(az);
    const d = norm([c, 0.15 + rnd() * 0.55, s]);
    const side = [-s, 0.0, c];
    const base = [0.3 * c, 0.27, 0.3 * s];
    const Ls = 0.42 + rnd() * 0.16;
    const droop = 0.1 + rnd() * 0.12;
    const sp = (u) => [
      base[0] + d[0] * Ls * u,
      base[1] + d[1] * Ls * u - droop * u * u,
      base[2] + d[2] * Ls * u,
    ];

    const nst = n1(12);
    for (let j = 0; j < nst; j++) {
      const p = sp(j / (nst - 1));
      P(p[0], p[1], p[2], [c, 0.3, s], EUCALYPTUS, -0.2);
    }
    for (let k = 0; k < 6; k++) {
      const u = 0.28 + 0.12 * k;
      const p = sp(u);
      const p2 = sp(Math.min(1.0, u + 0.05));
      const tang = norm([p2[0] - p[0], p2[1] - p[1], p2[2] - p[2]]);
      for (const sgn of [-1, 1]) {
        const e = norm([tang[0] + side[0] * sgn * 0.9, tang[1], tang[2] + side[2] * sgn * 0.9]);
        let f = norm(cross(e, [0.0, 1.0, 0.0]));
        if (Math.hypot(...f) < 0.01) f = basis(e)[0];
        addLeaf(add(p, e, 0.03), e, f, 0.062 - (0.012 * k) / 5, 0.034, (rnd() - 0.5) * 0.16);
      }
    }
  }

  // Broad foliage leaves
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * 2 * Math.PI + (rnd() - 0.5) * 0.2;
    const c = Math.cos(a), s = Math.sin(a);
    const base = [0.3 * c, 0.27, 0.3 * s];
    const d = norm([c, 0.3 + (rnd() - 0.5) * 0.25, s]);
    const side = [-s, 0.0, c];
    const n = norm(cross(side, d));
    const Ll = 0.3 + rnd() * 0.1, Wleaf = 0.075;
    const nu = n1(24), nv = n1(9) | 1;

    for (let ti = 0; ti < nu; ti++) {
      const t = ti / (nu - 1);
      const wid = Wleaf * Math.sin(Math.PI * Math.pow(t, 0.85)) * (1 + 0.1 * Math.sin(26 * t));
      for (let wi = 0; wi < nv; wi++) {
        const w = (wi / (nv - 1)) * 2 - 1;
        const rib = wi === Math.floor(nv / 2) ? 0.22 : 0.0;
        P(
          base[0] + d[0] * Ll * t + side[0] * wid * w + n[0] * 0.03 * w * w,
          base[1] + d[1] * Ll * t - 0.16 * t * t + n[1] * 0.03 * w * w,
          base[2] + d[2] * Ll * t + side[2] * wid * w + n[2] * 0.03 * w * w,
          n,
          GREENS,
          rib - 0.28 - 0.15 * Math.abs(w)
        );
      }
    }
  }

  // Lavender filler sprigs
  const twoPi = 2 * Math.PI;
  for (let i = 0; i < 7; i++) {
    const az = (i / 7) * twoPi + (rnd() - 0.5) * 0.6;
    const el = ((48 + rnd() * 32) * Math.PI) / 180;
    const d = [Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az)];
    const [bu, bv] = basis(d);
    const rEnd = 0.94 + rnd() * 0.10;
    const nStem = n1(14);
    for (let j = 0; j < nStem; j++) {
      const q = add(CEN, d, 0.45 + ((rEnd * 0.78 - 0.45) * j) / (nStem - 1));
      P(q[0], q[1], q[2], [d[0], 0.0, d[2]], GREENS, -0.1);
    }
    const nb = n1(16);
    for (let j = 0; j < nb; j++) {
      const rr = rEnd * 0.76 + ((rEnd - rEnd * 0.76) * j) / (nb - 1);
      for (let k = 0; k < 3; k++) {
        const angK = (k / 3) * twoPi + j * 1.7;
        const off = 0.013 * (1 - (0.5 * j) / nb);
        const q = add(add(add(CEN, d, rr), bu, off * Math.cos(angK)), bv, off * Math.sin(angK));
        P(q[0], q[1], q[2], d, TISSUE_LAV, (rnd() - 0.5) * 0.22, false, k ? ";" : ":", 0.01);
      }
    }
  }

  // Wrapping Paper Cone (Pink + Lavender + Cream Cuff)
  const rings = n1(52);
  for (let i = 0; i < rings; i++) {
    const t = i / (rings - 1);
    const r = R0 + (R1 - R0) * t;
    const cnt = Math.max(10, Math.floor(170 * r * K));
    for (let j = 0; j < cnt; j++) {
      const ph = ((j + rnd() * 0.9) / cnt) * twoPi;
      const c = Math.cos(ph), s = Math.sin(ph);
      const cuff = t > 0.9;
      let rr = r * (1.0 + 0.05 * (0.3 + 0.7 * t) * Math.sin(7 * ph + 1.3 * t));
      if (cuff) rr *= 1.0 + (0.08 * (t - 0.9)) / 0.1;
      const y = Y0 + (Y1 - Y0) * t + 0.045 * (Math.abs(Math.sin(5 * ph + 0.3)) - 0.55) * Math.pow(t, 4);
      const d = ((ph - (0.7 + 2.1 * t) + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      let tone = 0.3 + 0.17 * Math.cos(7 * ph + 1.3 * t) - 0.14 * (1 - t);
      let pal;
      if (cuff) {
        pal = PAPER_CREAM;
        tone += 0.1;
      } else if (Math.abs(d) < 0.55) {
        pal = PAPER_LAV;
        if (Math.abs(Math.abs(d) - 0.55) < 0.05) tone += 0.3;
      } else {
        pal = PAPER_PINK;
      }
      P(rr * c, y, rr * s, norm([c, -KC, s]), pal, tone);
    }
  }

  // Heart Print on Wrapping Paper
  for (let k = 0; k < 7; k++) {
    const t = 0.14 + 0.11 * k;
    const r = R0 + (R1 - R0) * t;
    const cnt = Math.max(5, Math.floor(r * 17 * K));
    for (let j = 0; j < cnt; j++) {
      const ph = ((j + 0.5 * (k % 2)) / cnt) * twoPi;
      const d = ((ph - (0.7 + 2.1 * t) + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      if (Math.abs(d) < 0.68) continue;
      const c = Math.cos(ph), s = Math.sin(ph);
      const rr = r * (1.0 + 0.05 * (0.3 + 0.7 * t) * Math.sin(7 * ph + 1.3 * t)) * 1.012;
      P(rr * c, Y0 + (Y1 - Y0) * t, rr * s, norm([c, -KC, s]), HEART_PRINT, 0.3, false, HEART, 0.03);
    }
  }

  // Inner Tissue Collars
  function addCollar(ya, yb, ra, rb, nrings, kCnt, pal, crink, rimAmp, phase) {
    const nr = n1(nrings);
    const slope = (rb - ra) / (yb - ya);
    for (let i = 0; i < nr; i++) {
      const t = i / (nr - 1);
      const r = ra + (rb - ra) * Math.pow(t, 0.8);
      const cnt = Math.max(10, Math.floor(kCnt * r * K));
      for (let j = 0; j < cnt; j++) {
        const ph = ((j + rnd()) / cnt) * twoPi;
        const c = Math.cos(ph), s = Math.sin(ph);
        const rr = r * (1.0 + crink * t * (Math.sin(9 * ph + 3 * t + phase) + 0.5 * Math.sin(23 * ph + phase)));
        const y = ya + (yb - ya) * t + rimAmp * Math.pow(t, 3) * (Math.abs(Math.sin(6.5 * ph + phase)) - 0.5);
        const tone = 0.18 + 0.22 * Math.cos(9 * ph + 3 * t + phase) + 0.1 * Math.sin(23 * ph) - 0.1 * (1 - t);
        P(rr * c, y, rr * s, norm([c, -slope * 0.8, s]), pal, tone);
      }
    }
  }
  addCollar(0.24, 0.45, 0.34, 0.66, 18, 120, TISSUE, 0.07, 0.07, 0.4);
  addCollar(0.24, 0.56, 0.32, 0.50, 14, 100, TISSUE_LAV, 0.06, 0.06, 2.0);

  // Satin Ribbon Band & Bow
  const br = coneR(BY) + 0.012;
  const nb = n1(110);
  for (let j = 0; j < nb; j++) {
    const ph = (j / nb) * twoPi;
    const c = Math.cos(ph), s = Math.sin(ph);
    for (const dy of [-0.016, -0.005, 0.005, 0.016]) {
      const rr = br + KC * dy;
      P(rr * c, BY + dy, rr * s, [c, -0.1, s], RIBBON, 0.28 + 0.12 * Math.sin(3 * ph) + (dy === 0.005 ? 0.12 : 0.0));
    }
  }

  const k0y = BY;
  const k0z = coneR(BY) + 0.03;
  const e1 = [1.0, 0.0, 0.0];
  const e2 = norm([0.0, 1.0, KC]);
  const nB = norm([0.0, -KC, 1.0]);
  const bow = (xx, yy, h) => [
    xx * e1[0] + yy * e2[0] + nB[0] * h,
    k0y + xx * e1[1] + yy * e2[1] + nB[1] * h,
    k0z + xx * e1[2] + yy * e2[2] + nB[2] * h,
  ];

  const Lbow = 0.20, Wbow = 0.075;
  const nuBow = n1(24), nvBow = n1(9);
  for (const side of [-1, 1]) {
    const alpha = 0.42;
    const dx2 = side * Math.cos(alpha), dy2 = Math.sin(alpha);
    const px = -dy2, py = dx2;
    for (let iu = 0; iu < nuBow; iu++) {
      const u = 0.06 + (0.94 * iu) / (nuBow - 1);
      const wv = Wbow * Math.pow(Math.max(0.0, Math.sin(Math.PI * Math.pow(u, 0.8))), 0.8) * Math.min(1.0, 0.35 + u * 1.2);
      for (let iv = 0; iv < nvBow; iv++) {
        const v = (iv / (nvBow - 1)) * 2 - 1;
        const xx = dx2 * Lbow * u + px * wv * v;
        const yy = dy2 * Lbow * u + py * wv * v;
        const tone = 0.26 - 0.34 * (1 - abs(v)) * Math.sin(Math.PI * u) + (Math.abs(v) > 0.8 ? 0.1 : 0.0);
        const p = bow(xx, yy, 0.01);
        P(p[0], p[1], p[2], nB, RIBBON, tone, true, null, 0.01);
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 6; j++) {
      const p = bow(((i / 5) * 2 - 1) * 0.03, ((j / 5) * 2 - 1) * 0.026, 0.02);
      P(p[0], p[1], p[2], nB, RIBBON, 0.4 - (0.08 * j) / 5, true, null, 0.02);
    }
  }

  // Bottom Stems & Twine
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * twoPi + (rnd() - 0.5) * 0.4;
    const ca = Math.cos(a), sa = Math.sin(a);
    const spread = 0.02 + rnd() * 0.05;
    const ey = -0.54 - rnd() * 0.03;
    const ns = n1(26);
    for (let j = 0; j < ns; j++) {
      const t = j / (ns - 1);
      const rad = 0.02 + (spread - 0.02) * t;
      P(rad * ca, Y0 + 0.04 + (ey - Y0 - 0.04) * t, rad * sa, [ca, 0.0, sa], GREENS, 0.0);
    }
    P(spread * ca, ey, spread * sa, [ca, -1.0, sa], CUT_END, 0.2, true, "o", 0.01);
  }
  for (const yy of [-0.43, -0.445]) {
    for (let j = 0; j < 24; j++) {
      const ph = (j / 24) * twoPi;
      P(0.055 * Math.cos(ph), yy, 0.055 * Math.sin(ph), [Math.cos(ph), 0.0, Math.sin(ph)], TWINE, 0.25, true, null, 0.02);
    }
  }

  // Baby's breath, sparkles, and fireflies
  const babies = [];
  for (let i = 0; i < n1(130); i++) {
    const a = rnd() * twoPi;
    const el = 0.15 + rnd() * 1.3;
    const rr = 0.62 + rnd() * 0.24;
    babies.push([rr * Math.cos(a) * Math.cos(el), CEN[1] + rr * Math.sin(el), rr * Math.sin(a) * Math.cos(el), rnd() * 6.28]);
  }
  const sparkles = [];
  for (let i = 0; i < 40; i++) {
    const a = rnd() * twoPi;
    const rr = 0.8 + rnd() * 0.22;
    sparkles.push([rr * Math.cos(a), -0.3 + rnd() * 1.3, rr * Math.sin(a), rnd() * 6.28, 1.5 + rnd() * 2.5]);
  }
  const flies = [];
  for (let i = 0; i < 12; i++) {
    flies.push([0.85 + rnd() * 0.26, -0.2 + rnd() * 1.1, (0.4 + rnd() * 0.5) * (rnd() < 0.5 ? -1 : 1), rnd() * 6.28]);
  }

  return { pts, flowers, babies, sparkles, flies, K };
}

// Dynamic swaying ribbons & hanging heart tag
function getDynamicPoints(t, K) {
  const out = [];
  const nu = Math.max(8, Math.floor(24 * K));
  const nv = Math.max(3, Math.floor(5 * K));

  for (const side of [-1, 1]) {
    for (let i = 0; i < nu; i++) {
      const u = i / (nu - 1);
      const sway = 0.035 * Math.sin(t * 1.7 + side * 0.9 + u * 2.0) * u;
      const xo = side * (0.04 + 0.065 * u) + sway;
      const y = BY - 0.045 - 0.3 * u;
      for (let j = 0; j < nv; j++) {
        const v = (j / (nv - 1)) * 2 - 1;
        if (u > 1 - 0.14 * (1 - Math.abs(v))) continue;
        const [x, z, nn] = onCone(xo + 0.02 * v, y, 0.016);
        out.push({
          x, y, z, nx: nn[0], ny: nn[1], nz: nn[2],
          pal: RIBBON,
          tone: 0.28 + 0.2 * Math.sin(5 * u + side) + 0.08 * (1 - Math.abs(v)),
          two: true, ov: null, zb: 0.015,
        });
      }
    }
  }

  const nc = Math.max(14, Math.floor(28 * K));
  for (let k = 0; k < 4; k++) {
    const side = k % 2 === 0 ? -1 : 1;
    const ph0 = k * 1.3;
    for (let i = 0; i < nc; i++) {
      const u = i / (nc - 1);
      const sway = 0.03 * Math.sin(t * 1.9 + k) * u;
      const xo = side * (0.05 + 0.05 * u + 0.012 * k) + 0.016 * Math.sin(u * Math.PI * 7 + ph0) * (0.3 + u) + sway;
      const y = BY - 0.05 - (0.2 + 0.03 * k) * u;
      const [x, z, nn] = onCone(xo, y, 0.018 + 0.018 * Math.cos(u * Math.PI * 7 + ph0) * u);
      out.push({
        x, y, z, nx: nn[0], ny: nn[1], nz: nn[2],
        pal: RIBBON,
        tone: 0.32 + 0.2 * Math.cos(u * 20 + k),
        two: true, ov: null, zb: 0.02,
      });
    }
  }

  // Hanging Heart Tag
  const th = 0.16 * Math.sin(t * 1.25);
  const ax = Math.sin(th), ay = -Math.cos(th);
  const px = Math.cos(th), py = Math.sin(th);
  const p0x = 0.0, p0y = BY - 0.02, ls = 0.07;
  const tx = p0x + ax * ls, ty = p0y + ay * ls;

  for (let k = 0; k < 6; k++) {
    const u = k / 5;
    const [x, z, nn] = onCone(p0x + ax * ls * u, p0y + ay * ls * u, 0.04);
    out.push({ x, y: p0y + ay * ls * u, z, nx: nn[0], ny: nn[1], nz: nn[2], pal: TWINE, tone: 0.0, two: true, ov: null, zb: 0.01 });
  }
  const hw = 0.05, hh = 0.068;
  const gx = Math.max(5, Math.floor(6 * K)), gy = Math.max(7, Math.floor(8 * K));
  for (let i = 0; i < gx; i++) {
    for (let j = 0; j < gy; j++) {
      const qx = ((i / (gx - 1)) * 2 - 1) * hw;
      const qy = (j / (gy - 1)) * 2 * hh;
      const edge = i === 0 || i === gx - 1 || j === 0 || j === gy - 1;
      const [x, z, nn] = onCone(tx + px * qx + ax * qy, ty + py * qx + ay * qy, 0.046);
      out.push({
        x, y: ty + py * qx + ay * qy, z, nx: nn[0], ny: nn[1], nz: nn[2],
        pal: TAG_PAL, tone: edge ? 0.0 : 0.26, two: true, ov: null, zb: 0.02,
      });
    }
  }
  const [hx, hz, hnn] = onCone(tx + ax * hh, ty + ay * hh, 0.046);
  out.push({ x: hx, y: ty + ay * hh, z: hz, nx: hnn[0], ny: hnn[1], nz: hnn[2], pal: HEART_PRINT, tone: 0.5, two: false, ov: HEART, zb: 0.06 });

  return out;
}

// ================================================================ GRID & HIT-TESTING BUFFERS
const gridChar = Array.from({ length: ROWS }, () => new Array(COLS).fill(" "));
const gridCol = Array.from({ length: ROWS }, () => new Array(COLS).fill(null));
const zBuf = Array.from({ length: ROWS }, () => new Float32Array(COLS));
const flowerIdBuf = Array.from({ length: ROWS }, () => new Int16Array(COLS));

function clearBuffers() {
  for (let r = 0; r < ROWS; r++) {
    gridChar[r].fill(" ");
    gridCol[r].fill(null);
    zBuf[r].fill(-1e9);
    flowerIdBuf[r].fill(-1);
  }
}

function plotZ(col, row, z, ch, color, maxRows = VIEW_ROWS) {
  if (row < 0 || row >= maxRows || col < 0 || col >= COLS) return;
  if (z > zBuf[row][col]) {
    zBuf[row][col] = z;
    gridChar[row][col] = ch;
    gridCol[row][col] = color;
    flowerIdBuf[row][col] = -1;
  }
}

function putEnv(r, c, ch, colArr, onlyEmpty = false) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return;
  if (onlyEmpty && gridChar[r][c] !== " ") return;
  gridChar[r][c] = ch;
  gridCol[r][c] = rgbStr(colArr);
}

// ================================================================ ENVELOPE, CONFETTI & SCENE STATE
const envRand = mulberry32(3);
const noise = Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => envRand()));
const distGrid = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => Math.min(1, Math.hypot((c - EC) / EW, (r - ER) / EH) / 1.45))
);
const birthGrid = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => T_ENVELOPE + (0.9 * (c - EC + EW)) / (2 * EW) + 0.15 * noise[r][c])
);
const velGrid = Array.from({ length: ROWS }, (_, r) =>
  Array.from({ length: COLS }, (_, c) => [
    (c - EC) * 0.07 + (envRand() - 0.5) * 3.0,
    (r - ER) * 0.06 - 1.8 + (envRand() - 0.5) * 3.0,
  ])
);

const stars = Array.from({ length: 160 }, () => ({
  r: Math.floor(envRand() * VIEW_ROWS),
  c: Math.floor(envRand() * COLS),
  ph: envRand() * Math.PI * 2,
  ch: [".", "·", "+", "*"][Math.floor(envRand() * 4)],
}));

const hearts = Array.from({ length: 16 }, () => ({
  x: envRand(),
  y: envRand() * 1.25,
  spd: 0.03 + envRand() * 0.05,
  ph: envRand() * 6.28,
  col: HEART_COLORS[Math.floor(envRand() * HEART_COLORS.length)],
}));

const petals = Array.from({ length: 24 }, () => ({
  x: envRand(),
  y: envRand() * 1.25,
  spd: 0.05 + envRand() * 0.06,
  ph: envRand() * 6.28,
  col: PETAL_COLORS[Math.floor(envRand() * PETAL_COLORS.length)],
}));

// Celebratory Confetti Burst Particles (triggered when heart seal is clicked)
const confetti = [];
function spawnConfettiBurst() {
  confetti.length = 0;
  for (let i = 0; i < 190; i++) {
    const ang = envRand() * Math.PI * 2;
    const speed = 10 + envRand() * 46;
    confetti.push({
      c: EC + (envRand() - 0.5) * 6,
      r: ER + 1.5 + (envRand() - 0.5) * 3,
      vc: Math.cos(ang) * speed * 1.5,
      vr: Math.sin(ang) * speed * 0.85 - 16,
      drag: 0.965 + envRand() * 0.02,
      grav: 14 + envRand() * 12,
      wobbleFreq: 4 + envRand() * 6,
      wobbleAmp: 2 + envRand() * 4,
      ph: envRand() * 6.28,
      ch: CONFETTI_CHARS[i % CONFETTI_CHARS.length],
      col: CONFETTI_PALETTE[i % CONFETTI_PALETTE.length],
      life: 3.6 + envRand() * 2.2,
      age: 0,
    });
  }
}

const bouquetScene = buildBouquetScene();
const flowerById = new Map(bouquetScene.flowers.map((f) => [f.id, f]));

// ================================================================ DRAW ENVELOPE
function drawEnvelopeAndHeart(tNow, clicked, dt) {
  const opening = clicked ? smooth(DT_FLAP, DT_FLAP + 0.9, dt) : 0.0;

  if (!clicked || dt < DT_DISSOLVE + 1.5) {
    const tip = TIP * (1 - 2 * opening);
    for (let r = 0; r < ROWS; r++) {
      const v = (r - (ER - EH)) / (2 * EH);
      for (let c = 0; c < COLS; c++) {
        const u = (c - EC) / EW;
        const absU = Math.abs(u);
        const inside = absU <= 1 && v >= 0 && v <= 1;
        const topEdge = TIP * (1 - absU);
        const bottomEdge = 1 - 0.45 * (1 - absU);

        let flap = false;
        if (tip >= 0) flap = absU <= 1 && v >= 0 && v < tip * (1 - absU);
        else flap = absU <= 1 && v < 0 && v > tip * (1 - absU);

        if (!inside && !flap) continue;
        const age = tNow - birthGrid[r][c];
        if (age < 0) continue;

        let lum = 0.5;
        if (inside && v > bottomEdge) lum = 0.34;
        if (inside && v < topEdge) lum = opening === 0 ? 0.62 : 0.25;
        if (flap) lum = tip >= 0 ? 0.9 : 0.38;
        lum *= 0.85 + 0.3 * noise[r][c];

        const lvl = Math.min(4, Math.max(0, Math.floor(lum * 5)));
        let ch = LEVELS[lvl][Math.floor(noise[r][c] * 997) % LEVELS[lvl].length];

        const fold = inside && Math.abs(v - bottomEdge) * 2 * EH < 0.9 && absU < 0.98;
        const flapEdge = flap && Math.abs(v - tip * (1 - absU)) * 2 * EH < 1.1;
        if (fold || flapEdge) ch = " ";

        const border = inside && (Math.abs(absU - 1) * EW < 0.5 || v * 2 * EH < 0.5 || (1 - v) * 2 * EH < 0.5);
        if (border) {
          ch = "/";
          lum = 0.8;
        }

        let col = [PAPER_ENV[0] * lum, PAPER_ENV[1] * lum, PAPER_ENV[2] * lum];
        if (age < 0.25) {
          ch = LEVELS[4][Math.floor(Math.random() * LEVELS[4].length)];
          col = [HEART_PINK_ENV[0] * 1.4, HEART_PINK_ENV[1] * 1.4, HEART_PINK_ENV[2] * 1.4];
        }

        if (opening > 0.3 && clicked && dt < DT_DISSOLVE + 0.6) {
          const g = smooth(DT_FLAP + 0.2, DT_DISSOLVE, dt) * (1 - smooth(DT_DISSOLVE, DT_DISSOLVE + 0.6, dt));
          if (Math.hypot((c - EC) / EW, (r - (ER - EH)) / EH) < 0.8) {
            col = [
              col[0] + HEART_PINK_ENV[0] * 0.35 * g,
              col[1] + HEART_PINK_ENV[1] * 0.35 * g,
              col[2] + HEART_PINK_ENV[2] * 0.35 * g,
            ];
          }
        }

        if (!clicked) {
          putEnv(r, c, ch, col);
        } else {
          const melt = DT_DISSOLVE + 0.55 * distGrid[r][c] + 0.2 * noise[r][c];
          if (dt < melt) {
            putEnv(r, c, ch, col);
          } else if (dt < melt + 0.75) {
            const a = dt - melt;
            const [vx, vy] = velGrid[r][c];
            const pc = Math.round(c + vx * a * 2.5);
            const pr = Math.round(r + vy * a * 2.5 + 5 * a * a);
            const f = Math.pow(Math.max(0, 1 - a / 0.75), 1.5);
            putEnv(pr, pc, ch, [
              col[0] * f * 1.3 + HEART_PINK_ENV[0] * 0.4 * f * (1 - f),
              col[1] * f * 1.3 + HEART_PINK_ENV[1] * 0.4 * f * (1 - f),
              col[2] * f * 1.3 + HEART_PINK_ENV[2] * 0.4 * f * (1 - f),
            ]);
          }
        }
      }
    }
  }

  // Interactive Heart Seal
  if (tNow >= T_HEART && (!clicked || dt < 1.3)) {
    const appear = smooth(T_HEART, T_HEART + 0.5, tNow);
    const pulse = 1.0 + 0.06 * Math.sin(tNow * 5.0) + (isHoveringHeart && !clicked ? 0.14 : 0);
    const scale = Math.max(0.05, clicked ? 1.15 : appear * pulse);
    const bright = clicked ? 1.8 : isHoveringHeart ? 1.85 : 1.45;

    for (let r = 0; r < ROWS; r++) {
      const y = -(r - (ER + 1.5)) / (6.2 * scale);
      for (let c = 0; c < COLS; c++) {
        const x = (c - EC) / (11.0 * scale);
        const eq = Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y;
        if (eq <= 0) {
          const mix = Math.min(1, Math.max(0, (y + 1) / 2.2));
          const col = [
            (HEART_PINK_ENV[0] * mix + VIOLET_ENV[0] * (1 - mix)) * bright,
            (HEART_PINK_ENV[1] * mix + VIOLET_ENV[1] * (1 - mix)) * bright,
            (HEART_PINK_ENV[2] * mix + VIOLET_ENV[2] * (1 - mix)) * bright,
          ];
          const ch = noise[r][c] > 0.82 ? "♥" : LEVELS[4][Math.floor(noise[r][c] * 997) % LEVELS[4].length];

          if (!clicked || dt < 0.12) {
            putEnv(r, c, ch, col);
          } else {
            const a = dt - 0.12;
            const ang = noise[r][c] * 6.28 + c * 0.3;
            const pc = Math.round(c + Math.cos(ang) * a * 26 * (0.5 + noise[r][c]));
            const pr = Math.round(r + Math.sin(ang) * a * 14 * (0.5 + noise[r][c]) + 10 * a * a);
            const fade = Math.max(0, 1 - a / 1.15);
            putEnv(pr, pc, ch, [col[0] * fade, col[1] * fade, col[2] * fade]);
          }
        }
      }
    }
  }
}

// ================================================================ 3D BOUQUET RASTERIZER
function drawCore(cam) {
  const { ca, sa, ct, st, cx, cy, sxs, scale } = cam;
  const [x, y, z] = CEN;
  const xr = x * ca - z * sa;
  const zr = x * sa + z * ca;
  const yp = y - PIVOT_Y;
  const yt = yp * ct - zr * st;
  const zt = yp * st + zr * ct;
  const f = CAM_DIST / (CAM_DIST - zt);
  const fx = cx + xr * f * sxs, fy = cy - yt * f * scale;
  const rx = CORE_R * f * sxs, ry = CORE_R * f * scale;

  const rStart = Math.max(0, Math.floor(fy - ry) - 1);
  const rEnd = Math.min(VIEW_ROWS, Math.floor(fy + ry) + 2);
  for (let row = rStart; row < rEnd; row++) {
    const dy = (row + 0.5 - fy) / ry;
    const cStart = Math.max(0, Math.floor(fx - rx) - 1);
    const cEnd = Math.min(COLS, Math.floor(fx + rx) + 2);
    for (let col = cStart; col < cEnd; col++) {
      const dx = (col + 0.5 - fx) / rx;
      const q = dx * dx + dy * dy;
      if (q >= 1.0) continue;
      const nzv = Math.sqrt(1.0 - q);
      const zz = zt + CORE_R * nzv;
      if (zz <= zBuf[row][col]) continue;
      const oy = -dy * CORE_R, oz = nzv * CORE_R;
      const yw = CEN[1] + oy * ct + oz * st;
      if (yw < 0.27) continue;

      const ox = dx * CORE_R;
      const zr2 = -oy * st + oz * ct;
      const xo = ox * ca + zr2 * sa;
      const zo = -ox * sa + zr2 * ca;
      const h = (Math.floor((xo + 4) * 20) * 73856093 ^ Math.floor((yw + 4) * 20) * 19349663 ^ Math.floor((zo + 4) * 20) * 83492791) & 7;
      const dot = dx * LX - dy * LY + nzv * LZ;
      let b = 0.3 + 0.35 * Math.max(0.0, dot) + (h - 3.5) * 0.035;
      b = Math.min(0.999, Math.max(0.0, b));

      zBuf[row][col] = zz;
      gridChar[row][col] = CORE_SHADE[Math.floor(b * CORE_SHADE.length)];
      gridCol[row][col] = CORE_GREEN[Math.floor(b * CORE_GREEN.length)];
      flowerIdBuf[row][col] = -1;
    }
  }
}

function drawPoints(plist, cam) {
  const { ca, sa, ct, st, cx, cy, sxs, scale } = cam;
  const ns = SHADE.length;

  for (let i = 0; i < plist.length; i++) {
    const p = plist[i];
    const xr = p.x * ca - p.z * sa;
    const zr = p.x * sa + p.z * ca;
    const yp = p.y - PIVOT_Y;
    const yt = yp * ct - zr * st;
    const zt = yp * st + zr * ct;
    const f = CAM_DIST / (CAM_DIST - zt);
    const col = Math.floor(cx + xr * f * sxs);
    const row = Math.floor(cy - yt * f * scale);

    if (row < 0 || row >= VIEW_ROWS || col < 0 || col >= COLS) continue;
    const zz = zt + p.zb;
    if (zz <= zBuf[row][col]) continue;

    const nxr = p.nx * ca - p.nz * sa;
    const nzr = p.nx * sa + p.nz * ca;
    const nyt = p.ny * ct - nzr * st;
    const nzt = p.ny * st + nzr * ct;
    let dot = nxr * LX + nyt * LY + nzt * LZ;
    if (p.two && dot < 0) dot = -dot * 0.55;

    let b = AMBIENT + 0.7 * (dot > 0.0 ? dot : 0.0) + p.tone;
    b = Math.min(0.999, Math.max(0.0, b));

    zBuf[row][col] = zz;
    gridChar[row][col] = p.ov || SHADE[Math.floor(b * ns)];
    gridCol[row][col] = p.pal[Math.floor(b * p.pal.length)];
    flowerIdBuf[row][col] = -1;
  }
}

function rasterFlower(fl, g, t, cam, isHovered) {
  const { ca, sa, ct, st, cx, cy, sxs, scale } = cam;
  const [x, y, z] = fl.pos;
  const xr = x * ca - z * sa;
  const zr = x * sa + z * ca;
  const yp = y - PIVOT_Y;
  const yt = yp * ct - zr * st;
  const zt = yp * st + zr * ct;
  const f = CAM_DIST / (CAM_DIST - zt);
  const fx = cx + xr * f * sxs, fy = cy - yt * f * scale;
  const hoverBoost = isHovered ? 1.08 : 1.0;
  const R = fl.R * g * hoverBoost * (1.0 + 0.03 * Math.sin(t * 1.6 + fl.seed));
  const dim = -0.35 * (1.0 - Math.min(1.0, Math.max(0.0, (zt + 0.6) / 1.2)));
  const pal = fl.pal;
  const npal = pal.length;
  const Rx = R * f * sxs, Ry = R * f * scale;
  const NP = PETAL_SHADE.length;

  // Custom 3D Tulip Cup
  if (fl.kind === TULIP) {
    const rx = Rx * 0.82, ry = Ry * 1.38;
    if (ry < 0.5) return;
    const rStart = Math.max(0, Math.floor(fy - ry) - 1);
    const rEnd = Math.min(VIEW_ROWS, Math.floor(fy + ry) + 2);
    for (let row = rStart; row < rEnd; row++) {
      const dy = (row + 0.5 - fy) / ry;
      const v = (1 - dy) / 2;
      if (v < 0 || v > 1) continue;
      const hw = 0.64 * Math.sin(Math.PI * 0.5 * Math.min(1.0, v * 1.5 + 0.05));
      if (hw <= 0) continue;

      const cStart = Math.max(0, Math.floor(fx - rx) - 1);
      const cEnd = Math.min(COLS, Math.floor(fx + rx) + 2);
      for (let col = cStart; col < cEnd; col++) {
        const dx = (col + 0.5 - fx) / rx;
        if (Math.abs(dx) > hw) continue;
        const xn = dx / hw;
        if (v > 0.72 + 0.28 * Math.pow(Math.cos(1.5 * Math.PI * xn), 2)) continue;
        if (zt + 0.03 <= zBuf[row][col]) continue;

        const seam = Math.abs(Math.abs(xn) - 0.33) < 0.12 && v > 0.3 ? -0.22 : 0.0;
        const rim = Math.abs(xn) > 0.84 || v < 0.06 ? -0.22 : 0.0;
        const b = Math.min(0.999, Math.max(0.0, 0.56 - 0.28 * xn + 0.12 * v + seam + rim + dim + (isHovered ? 0.18 : 0)));
        zBuf[row][col] = zt + 0.03;
        gridChar[row][col] = PETAL_SHADE[Math.floor(b * NP)];
        gridCol[row][col] = isHovered ? "#ffffff" : pal[Math.floor(b * npal)];
        flowerIdBuf[row][col] = fl.id;
      }
    }
    return;
  }

  // Radial 3D Disc Projection for Green Lilies, Sunflowers & White Daisies
  const [uxr, uyt, uzt] = rotVec(fl.u, ca, sa, ct, st);
  const [vxr, vyt, vzt] = rotVec(fl.v, ca, sa, ct, st);
  const [axr, ayt, azt] = rotVec(fl.axis, ca, sa, ct, st);

  const m11 = uxr * Rx, m12 = vxr * Rx, m21 = -uyt * Ry, m22 = -vyt * Ry;
  const big = Math.max(Math.abs(m11), Math.abs(m12), Math.abs(m21), Math.abs(m22));
  if (big < 0.55) {
    const c0 = Math.floor(fx), r0 = Math.floor(fy);
    if (r0 >= 0 && r0 < VIEW_ROWS && c0 >= 0 && c0 < COLS && zt > zBuf[r0][c0] && big > 0.05) {
      zBuf[r0][c0] = zt;
      gridChar[r0][c0] = "o";
      gridCol[r0][c0] = GREENS[GREENS.length - 1];
      flowerIdBuf[r0][c0] = fl.id;
    }
    return;
  }

  let det = m11 * m22 - m12 * m21;
  const thr = 0.55 * big;
  if (Math.abs(det) < thr) det = det >= 0 ? thr : -thr;
  const inv = 1.0 / det;
  const ex = Math.hypot(m11, m12), ey = Math.hypot(m21, m22);

  const back = azt < -0.08;
  const bl = 0.2 * (axr * LX + ayt * LY + azt * LZ);
  const kz = R * fl.cup * azt;
  const off = (fl.seed + t * 0.25 + (1.0 - Math.min(g, 1.0)) * 2.5) * INV_2PI;

  const rStart = Math.max(0, Math.floor(fy - ey) - 1);
  const rEnd = Math.min(VIEW_ROWS, Math.floor(fy + ey) + 2);
  for (let row = rStart; row < rEnd; row++) {
    const sy = row + 0.5 - fy;
    const shy = (-0.26 * sy) / ey;
    const cStart = Math.max(0, Math.floor(fx - ex) - 1);
    const cEnd = Math.min(COLS, Math.floor(fx + ex) + 2);

    for (let col = cStart; col < cEnd; col++) {
      const sx = col + 0.5 - fx;
      const a = (m22 * sx - m12 * sy) * inv;
      const b2 = (m11 * sy - m21 * sx) * inv;
      const s2 = a * a + b2 * b2;
      if (s2 > 1.0) continue;

      const zc = zt + R * (a * uzt + b2 * vzt) + kz * (1.0 - s2);
      if (zc <= zBuf[row][col]) continue;

      const s = Math.sqrt(s2);
      const u01 = Math.atan2(b2, a) * INV_2PI + off;
      let ti = Math.floor((((u01 % 1.0) + 1.0) % 1.0) * NTAB);
      if (ti >= NTAB) ti = NTAB - 1;
      const rch = fl.reach[ti];
      if (s > rch) continue;

      const sh = shy - (0.2 * sx) / ex;
      let ch, color;

      if (back) {
        if (s < 0.5) {
          const b = Math.min(0.999, Math.max(0.0, 0.3 + sh + dim * 0.5));
          ch = "%";
          color = GREENS[Math.floor(b * GREENS.length)];
        } else {
          const b = Math.min(0.999, Math.max(0.0, 0.3 + sh + dim - (s > rch - 0.1 ? 0.2 : 0.0)));
          ch = PETAL_SHADE[Math.floor(b * NP)];
          color = pal[Math.floor(b * npal)];
        }
      } else if (s < fl.cr) {
        if (fl.kind === SUN) {
          const chk = (Math.floor(s * 9.0) + Math.floor((((u01 % 1.0) + 1.0) % 1.0) * 23.0)) & 1;
          const b = Math.min(0.999, Math.max(0.0, 0.32 + 0.36 * chk + 0.5 * sh + 0.5 * bl + 0.5 * dim));
          ch = chk ? "@" : "o";
          color = fl.cpal[Math.floor(b * fl.cpal.length)];
        } else if (fl.kind === LILY) {
          const stamenAngle = Math.abs(Math.sin(3 * (u01 * Math.PI * 2)));
          const isAnther = s > fl.cr * 0.62 && stamenAngle < 0.34;
          const b = Math.min(0.999, Math.max(0.0, (isAnther ? 0.12 : 0.72) + sh + dim));
          ch = isAnther ? "@" : ":";
          color = fl.cpal[Math.floor(b * fl.cpal.length)];
        } else {
          const b = Math.min(0.999, Math.max(0.0, 0.58 + 1.4 * sh + dim));
          ch = s < fl.cr * 0.55 ? "@" : "o";
          color = fl.cpal[Math.floor(b * fl.cpal.length)];
        }
      } else {
        let b = fl.base + sh + fl.tone[ti] + bl + dim + fl.slope * (s - 0.5) + (isHovered ? 0.16 : 0);
        if (s > rch - 0.1) b -= 0.20;
        b = Math.min(0.999, Math.max(0.0, b));
        ch = PETAL_SHADE[Math.floor(b * NP)];
        color = isHovered && s > rch - 0.14 ? "#ffffff" : pal[Math.floor(b * npal)];
      }

      zBuf[row][col] = zc;
      gridChar[row][col] = ch;
      gridCol[row][col] = color;
      flowerIdBuf[row][col] = fl.id;
    }
  }
}

function drawBouquet3D(tNow, dt, ang) {
  const appear = smooth(DT_BOUQUET, DT_BOUQUET + 0.9, dt);
  if (appear <= 0) return;

  const scale = BOUQUET_SCALE * appear;
  const sxs = scale * 2.0;
  const tilt = TILT_BASE + 0.03 * Math.sin(tNow * 0.5);
  const ca = Math.cos(ang), sa = Math.sin(ang);
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const cx = COLS / 2;
  // Centered vertically between the lowered header and the message block below
const cy = 15.5 + (TOP_Y - PIVOT_Y) * scale; // Was 6.5 + ...
  const cam = { ca, sa, ct, st, cx, cy, sxs, scale };

  const project = (x, y, z) => {
    const xr = x * ca - z * sa;
    const zr = x * sa + z * ca;
    const yp = y - PIVOT_Y;
    const yt = yp * ct - zr * st;
    const zt = yp * st + zr * ct;
    const f = CAM_DIST / (CAM_DIST - zt);
    return [Math.floor(cx + xr * f * sxs), Math.floor(cy - yt * f * scale), zt];
  };

  // 1. Core & Flowers
  drawCore(cam);
  const bTime = Math.max(0, dt - DT_BOUQUET);
  for (const fl of bouquetScene.flowers) {
    const g = easeOutBack((bTime - fl.delay) / 1.1);
    const isHovered = !spinOn && hoveredFlower && hoveredFlower.id === fl.id;
    if (g > 0.02) rasterFlower(fl, g, tNow, cam, isHovered);
  }

  // 2. Wrap, Foliage, Bow & Swaying Ribbons/Tag
  drawPoints(bouquetScene.pts, cam);
  drawPoints(getDynamicPoints(tNow, bouquetScene.K), cam);

  // 3. Baby's breath, sparkles & fireflies
  const show = Math.min(1.0, Math.max(0.0, (bTime - 1.4) / 1.8));
  if (show > 0) {
    const limit = Math.floor(bouquetScene.babies.length * show);
    for (let i = 0; i < limit; i++) {
      const [x, y, z, phase] = bouquetScene.babies[i];
      const [col, row, zt] = project(x, y, z);
      const star = Math.sin(tNow * 2 + phase) > 0.6;
      plotZ(col, row, zt + 0.02, star ? "*" : "·", star ? "#ffffff" : "#dce0e6");
    }
    for (const [x, y, z, phase, speed] of bouquetScene.sparkles) {
      const [col, row, zt] = project(x, y, z);
      const tw = Math.sin(tNow * speed + phase);
      if (tw > 0.85) plotZ(col, row, zt, "*", "#ffffff");
      else if (tw > 0.4) plotZ(col, row, zt, "+", "#ffd9e9");
      else if (tw > 0.0) plotZ(col, row, zt, "·", "#fab9d5");
    }
    for (const [rad, y0, omega, phase] of bouquetScene.flies) {
      const trail = [["*", "#ffe866"], ["+", "#ffd60a"], ["·", "#fab9d5"], ["·", "#d979a2"]];
      trail.forEach(([chh, colr], k) => {
        const a = phase + tNow * omega - k * 0.1 * (omega > 0 ? 1 : -1);
        const yy = y0 + 0.08 * Math.sin(tNow * 0.9 + phase);
        const [col, row, zt] = project(rad * Math.cos(a), yy, rad * Math.sin(a));
        plotZ(col, row, zt + 0.1, chh, colr);
      });
    }
  }
}

// ================================================================ INTERACTION & HUD
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const glowCanvas = document.createElement("canvas");
glowCanvas.width = W / 4;
glowCanvas.height = H / 4;
const glowCtx = glowCanvas.getContext("2d");

let startTime = performance.now();
let lastFrameTime = startTime;
let clickTime = null;
let isHoveringHeart = false;

let ang = 0.0;
let spinOn = true;
let spinMul = 0.45; // Was 1.0 — slows the default rotation to ~45% speed
let msgIdx = 0;
let msgStart = 0;

let mouseCanvasX = 0;
let mouseCanvasY = 0;
let hoveredFlower = null;

const heartCx = OX + EC * CW + CW / 2; // Already lands at exact pixel 380 (760 / 2)!
const heartCy = OY + (ER + 1.5) * CH;

function getCanvasCoords(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return [
    ((clientX - rect.left) / rect.width) * W,
    ((clientY - rect.top) / rect.height) * H,
  ];
}

canvas.addEventListener("mousemove", (e) => {
  const [cx, cy] = getCanvasCoords(e.clientX, e.clientY);
  mouseCanvasX = cx;
  mouseCanvasY = cy;

  if (clickTime === null) {
    isHoveringHeart = Math.hypot((cx - heartCx) / 110, (cy - heartCy) / 95) <= 1.3;
    canvas.style.cursor = isHoveringHeart ? "pointer" : "default";
    hoveredFlower = null;
    return;
  }

  // When paused, inspect the flower under the mouse cursor
  if (!spinOn) {
    const col = Math.floor((cx - OX) / CW);
    const row = Math.floor((cy - OY) / CH);
    if (row >= 0 && row < VIEW_ROWS && col >= 0 && col < COLS) {
      const fid = flowerIdBuf[row][col];
      hoveredFlower = fid !== -1 ? flowerById.get(fid) || null : null;
    } else {
      hoveredFlower = null;
    }
    canvas.style.cursor = hoveredFlower ? "help" : "default";
  } else {
    hoveredFlower = null;
    canvas.style.cursor = "default";
  }
});

canvas.addEventListener("pointerdown", (e) => {
  const [cx, cy] = getCanvasCoords(e.clientX, e.clientY);
  mouseCanvasX = cx;
  mouseCanvasY = cy;

  // 1. Sealed state: open the heart
  if (clickTime === null) {
    if (Math.hypot((cx - heartCx) / 115, (cy - heartCy) / 100) <= 1.35) {
      clickTime = performance.now();
      msgStart = 2.4;
      canvas.style.cursor = "default";
      spawnConfettiBurst();
    }
    return;
  }

  // 2. Opened state: check if tapping a flower
  const col = Math.floor((cx - OX) / CW);
  const row = Math.floor((cy - OY) / CH);
  const fid = (row >= 0 && row < VIEW_ROWS && col >= 0 && col < COLS) ? flowerIdBuf[row][col] : -1;

  if (fid !== -1) {
    // Tapping any flower pauses and shows its meaning
    spinOn = false;
    hoveredFlower = flowerById.get(fid) || null;
  } else {
    // Tapping empty space toggles pause/resume and clears tooltip
    spinOn = !spinOn;
    if (spinOn) hoveredFlower = null;
  }
});

// Keyboard shortcuts
window.addEventListener("keydown", (e) => {
  if (clickTime === null) return;
  if (e.key === " ") {
    e.preventDefault();
    spinOn = !spinOn;
    if (spinOn) {
      hoveredFlower = null;
      canvas.style.cursor = "default";
    }
  } else if (e.key === "+" || e.key === "=") {
    spinMul = Math.min(5.0, spinMul * 1.25);
  } else if (e.key === "-" || e.key === "_") {
    spinMul = Math.max(0.15, spinMul / 1.25);
  } else if (e.key === "r" || e.key === "R") {
    spinMul = -spinMul;
  } else if (e.key === "n" || e.key === "N") {
    if (MESSAGES.length > 1) {
      msgIdx = (msgIdx + 1) % MESSAGES.length;
      msgStart = (performance.now() - clickTime) / 1000;
    }
  }
});

// Respects explicit \n line breaks while wrapping long lines cleanly
function wrapText(text, maxChars) {
  const lines = [];
  for (const para of text.split("\n")) {
    const words = para.trim().split(/\s+/);
    let line = "";
    for (const w of words) {
      if (!w) continue;
      if ((line + " " + w).trim().length > maxChars) {
        if (line) lines.push(line);
        line = w;
      } else {
        line = (line + " " + w).trim();
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

// Celebratory "HAPPY 2ND!!!" Banner Animation upon Heart Seal Click
function drawCelebrationBanner(tNow, dt) {
  if (dt < 0.05 || dt > 4.6) return;

  const pop = easeOutBack(Math.min(1, dt / 0.55));
  const fadeOut = 1.0 - smooth(3.6, 4.6, dt);
  const floatY = -dt * 14;
  const baseY = 175 + floatY;

  ctx.save();
  ctx.globalAlpha = fadeOut;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const letters = CELEBRATION_TEXT.split("");
  const fontSize = Math.round(48 * pop);
  ctx.font = `900 ${fontSize}px "Consolas", "DejaVu Sans Mono", monospace`;

  const spacing = 32 * pop;
  const totalW = (letters.length - 1) * spacing;
  const startX = W / 2 - totalW / 2;

  letters.forEach((ch, idx) => {
    const bounce = Math.sin(dt * 9.0 - idx * 0.55) * 10 * (1 - smooth(2.0, 4.2, dt));
    const lx = startX + idx * spacing;
    const ly = baseY + bounce;
    const color = CONFETTI_PALETTE[(idx + Math.floor(tNow * 8)) % CONFETTI_PALETTE.length];

    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.fillText(ch, lx, ly);
  });

  ctx.restore();
}

// Tooltip Card when Paused & Hovering over a Flower
function drawFlowerTooltip() {
  if (spinOn || !hoveredFlower) return;

  const info = FLOWER_INFO[hoveredFlower.kind];
  if (!info) return;

  const lines = wrapText(info.meaning, 42);
  const boxW = 350;
  const boxH = 44 + lines.length * 18;

  let tx = mouseCanvasX + 16;
  let ty = mouseCanvasY - boxH - 12;
  if (tx + boxW > W - 12) tx = mouseCanvasX - boxW - 16;
  if (tx < 12) tx = 12;
  if (ty < 12) ty = mouseCanvasY + 20;

  ctx.save();
  ctx.fillStyle = "rgba(12, 14, 18, 0.94)";
  ctx.strokeStyle = info.accent;
  ctx.lineWidth = 1.5;
  ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
  ctx.shadowBlur = 14;

  ctx.beginPath();
  ctx.roundRect(tx, ty, boxW, boxH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = 'bold 14px "Consolas", "DejaVu Sans Mono", monospace';
  ctx.fillStyle = info.accent;
  ctx.fillText(`✿ ${info.name}`, tx + 12, ty + 10);

  ctx.font = '12px "Consolas", "DejaVu Sans Mono", monospace';
  ctx.fillStyle = "#e4e8ec";
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, tx + 12, ty + 32 + idx * 17);
  });

  ctx.restore();
}

function drawHUD(tNow, clicked, dt) {
  const baseY = VIEW_ROWS * CH + 12;

  // Lowered header ("To my special girl,") once bouquet opens
  if (clicked && dt >= DT_BOUQUET + 0.6) {
    ctx.save();
    ctx.font = 'bold 21px "Consolas", "DejaVu Sans Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillStyle = "#c5ed77";
    ctx.shadowColor = "rgba(197, 237, 119, 0.65)";
    ctx.shadowBlur = 12;
 ctx.fillText("To my special girl,", W / 2, 160); // Was 44F
 const baseY = 66 * CH; // Keeps your letter starting at y = 872px right under the stems
    ctx.restore();
  }

  // Reading-speed typewriter reveal that stays permanently once complete (no reset)
if (clicked && dt >= 2.4) {
    const tt = Math.max(0, dt - msgStart);
    const msg = MESSAGES[msgIdx];
    const hi = Math.min(msg.length, Math.floor(tt * 16.0)); // Reading speed (~190 WPM)

    const visibleSlice = msg.slice(0, hi);
    const wrapped = wrapText(visibleSlice, 76);

    ctx.save();
    ctx.font = '14px "Consolas", "DejaVu Sans Mono", monospace';
    ctx.textAlign = "center";
    wrapped.forEach((ln, idx) => {
      const col = MSG_COLORS[idx % MSG_COLORS.length];
      ctx.fillStyle = col;
      const isTyping = idx === wrapped.length - 1 && hi < msg.length;
      ctx.fillText(ln + (isTyping ? "_" : ""), W / 2, baseY + 14 + idx * 21);
    });
    ctx.restore();
 } else if (!clicked) {
  ctx.font = '15px "Consolas", "DejaVu Sans Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillStyle = "#ff75a0";
  ctx.fillText("sealed · tap the heart to open", W / 2, (ER + EH + 5) * CH);
}
  // Footer status & keyboard controls positioned at the bottom of the canvas
  const footerY = H - 56;
  ctx.strokeStyle = "rgb(38, 38, 44)";
  ctx.beginPath();
  ctx.moveTo(14, footerY - 14);
  ctx.lineTo(W - 14, footerY - 14);
  ctx.stroke();

  ctx.font = '12px "Consolas", "DejaVu Sans Mono", monospace';
  ctx.textAlign = "center";
  ctx.fillStyle = "rgb(135, 135, 145)";
  ctx.fillText(SIGNATURE, W / 2, footerY + 4);

  if (clicked) {
    ctx.fillStyle = !spinOn ? "#c5ed77" : "rgb(155, 165, 160)";
const statusHint = !spinOn
  ? "PAUSED · tap or hover any flower for its meaning · tap empty space to resume"
  : "tap any flower to inspect  ·  space: pause  ·  +/-: speed  ·  r: reverse";
    ctx.fillText(statusHint, W / 2, footerY + 26);
  }
}

// ================================================================ MAIN LOOP
function frame(now) {
  const tNow = (now - startTime) / 1000;
  const frameDt = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;

  const clicked = clickTime !== null;
  const dt = clicked ? (now - clickTime) / 1000 : 0;

  if (clicked && dt >= DT_BOUQUET && spinOn) {
    ang += 0.55 * spinMul * frameDt;
  }

  clearBuffers();

  // Twinkling stars
  for (const s of stars) {
    const b = 0.16 + 0.14 * Math.sin(2 * tNow + s.ph);
    putEnv(s.r, s.c, s.ch, [b, b, b], true);
  }

  // Floating background hearts & petals once bouquet opens
  if (clicked && dt >= DT_BOUQUET) {
    for (const h of hearts) {
      h.y -= h.spd * frameDt;
      if (h.y < 0) h.y = 1.0;
      const col = Math.floor((((h.x + 0.015 * Math.sin(tNow * 1.2 + h.ph)) % 1) + 1) % 1 * COLS);
      const row = Math.floor(h.y * VIEW_ROWS);
      plotZ(col, row, -50, HEART, h.col);
    }
    for (const p of petals) {
      p.y -= p.spd * frameDt;
      if (p.y < 0) p.y = 1.0;
      const col = Math.floor((((p.x + 0.04 * Math.sin(tNow * 0.9 + p.ph)) % 1) + 1) % 1 * COLS);
      const row = Math.floor(p.y * VIEW_ROWS);
      const ch = PETAL_CHARS[Math.floor(tNow * 2.2 + p.ph * 3) % 4];
      plotZ(col, row, -50, ch, p.col);
    }
  }

  // Draw envelope -> dissolve -> 3D rotating bouquet
  drawEnvelopeAndHeart(tNow, clicked, dt);
  if (clicked && dt >= DT_BOUQUET) {
    drawBouquet3D(tNow, dt, ang);
  }

  // Update & draw celebratory confetti burst in front
  if (clicked && confetti.length > 0) {
    for (let i = confetti.length - 1; i >= 0; i--) {
      const cf = confetti[i];
      cf.age += frameDt;
      if (cf.age >= cf.life) {
        confetti.splice(i, 1);
        continue;
      }
      cf.vc *= cf.drag;
      cf.vr = cf.vr * cf.drag + cf.grav * frameDt;
      cf.c += (cf.vc + Math.sin(cf.age * cf.wobbleFreq + cf.ph) * cf.wobbleAmp) * frameDt;
      cf.r += cf.vr * frameDt;

      const ic = Math.round(cf.c);
      const ir = Math.round(cf.r);
      if (ir >= 0 && ir < VIEW_ROWS && ic >= 0 && ic < COLS) {
        gridChar[ir][ic] = cf.ch;
        gridCol[ir][ic] = cf.col;
      }
    }
  }

  // Render ASCII grid to canvas
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  ctx.font = '12px "Consolas", "DejaVu Sans Mono", "Courier New", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let r = 0; r < ROWS; r++) {
    const py = OY + r * CH + CH / 2;
    for (let c = 0; c < COLS; c++) {
      const ch = gridChar[r][c];
      if (ch === " ") continue;
      ctx.fillStyle = gridCol[r][c];
      ctx.fillText(ch, OX + c * CW + CW / 2, py);
    }
  }

  // Soft Bloom Glow Pass
  glowCtx.clearRect(0, 0, glowCanvas.width, glowCanvas.height);
  glowCtx.filter = "blur(4px)";
  glowCtx.drawImage(canvas, 0, 0, glowCanvas.width, glowCanvas.height);

  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.62;
  ctx.drawImage(glowCanvas, 0, 0, W, H);
  ctx.restore();

  if (clicked) {
    drawCelebrationBanner(tNow, dt);
  }
  drawHUD(tNow, clicked, dt);
  drawFlowerTooltip();

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
