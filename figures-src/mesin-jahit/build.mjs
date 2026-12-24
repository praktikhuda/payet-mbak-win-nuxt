// Figur: satu jahitan lockstitch, potongan zona jarum. Satuan dunia = 1 mm (ilustrasi).
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const KIT = process.env.ANATOMY_KIT || "/opt/data/skills/creative/anatomy";   // kit skill anatomy (pin 1482e84)
const k = await import(`${KIT}/kit/iso-kit.mjs`);
const G = await import(`${KIT}/kit/lathe.mjs`);
const { kitScript } = await import(`${KIT}/scripts/inline-kit.mjs`);

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.FIG_OUT || HERE;   // hasil mentah (tema light/dark); jangan taruh di public/
const theme = process.argv.includes("--light") ? "light" : "dark";
const WIDTH = 600, HEIGHT = 560;

// ---------- model (satu sumber: build dan halaman) ----------
const M = {
  R: 12, L: 30, ZC: 115, S0: 40,        // engkol, batang hubung, sumbu engkol, tinggi stud di atas ujung jarum
  TIP_BDC: 33, EYE: 3.5,                  // ujung jarum di titik mati bawah; mata jarum di atas ujung
  PLATE_TOP: 44, PLATE_BOT: 40, FAB_TOP: 46.4,
  ZH: 24.5, HOOK_R: 14.5, LOOP_R: 12.2, BOB_R: 10,   // sumbu pengait (z), jari-jari ujung pengait, gelung, bobin
  CATCH: 206, RATIO: 2, STITCH: 4,      // sudut tangkap (derajat engkol), putaran pengait per engkol, panjang jahitan
};
// ujung jarum di atas titik mati bawah: 0 .. 2R  (slider-crank: pin di atas, batang hubung ke bawah)
const lift = (th) => M.R * Math.cos(th) - Math.sqrt(M.L ** 2 - (M.R * Math.sin(th)) ** 2) + M.L + M.R;

const P = k.fitProjection(
  [[-48, -42, -10], [48, 14, -10], [-48, 14, 0], [48, -42, 0], [-22, 6, 136], [22, -16, 136], [-17.5, 4.5, 162], [0, 14, 60]],
  WIDTH, HEIGHT, { pad: 30, azimuth: 62, elevation: 24 },
);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const D = (pts, style) => k.dotsSvg(pts, style);
const seg = (a, b) => k.segment(a, b, P);
const slab = (x, y, w, d, z, h, tone, extra = {}, r = 0.6, steps = 3, bevel = 0.4) =>
  S(k.slabOf({ x, y, w, d, r }, z, h, P, steps, bevel), { tone, ...extra });

const BASE = { x: -48, y: -42, w: 96, d: 56, r: 8 };
const BASE_H = 10, FOOT_H = 5;
const ZC = M.ZH;

// ---------- statis ----------
function base() {
  const o = [`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`];
  const cs = [...k.corners(BASE, 14)].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
  for (const [x, y] of cs) {
    o.push(S(k.cylinder(x, y, 6, -BASE_H - FOOT_H, 1.4, P, 24), { tone: "lo" }));
    o.push(S(k.cylinder(x, y, 4.6, -BASE_H - FOOT_H + 1.4, FOOT_H - 1.4, P, 24), { tone: "mid" }));
  }
  o.push(S(k.slabOf(BASE, -BASE_H, BASE_H, P, 8, 1.4), { tone: "mid" }));
  o.push(L(k.planOutline(k.insetPlan(BASE, 4), 0, P), { tone: "lo" }));
  const sc = k.corners(BASE, 8);
  o.push(L(sc.map(([x, y]) => k.ring(x, y, 2, 0, P, 16)).join(""), { tone: "lo" }));
  o.push(D(sc.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  const strip = { x: -40, y: 6, w: 80, d: 5, r: 0.8 };
  o.push(S(k.slabOf(strip, 0, 0.6, P, 3), { tone: "lo", crease: "none" }));
  const t = k.topTicks(strip.x + 3, strip.x + strip.w - 3, 4, 5, strip.y + 0.6, 0.6, [1.8, 3.2], P);
  o.push(L(t.minor, { tone: "lo" }), L(t.major, { tone: "mid" }));
  return o.join("");
}

function wall() {   // pelat belakang tipis + pilar kiri (lebih jauh dari pengait)
  const o = [];
  o.push(slab(-40, -34, 80, 6, 0, 40, "mid", {}, 1.5, 3, 0.8));
  o.push(slab(-40, -34, 10, 30, 0, 40, "mid", {}, 1.5, 3, 0.8));
  o.push(D([at([-35, -4, 6]), at([-35, -4, 34])], { size: 0.45 }));
  return o.join("");
}
function pillarRight() {
  return slab(30, -34, 10, 30, 0, 40, "mid", {}, 1.5, 3, 0.8) + D([at([35, -4, 6]), at([35, -4, 34])], { size: 0.45 });
}

// modul pengait: cincin pacu, bobin, hub (sumbu +y, menempel di muka dinding y = -8)
const HF = G.frameAlong([0, -8, ZC], [0, 1, 0]);
function hookModule() {
  const o = [];
  const SH = G.frameAlong([0, -28, ZC], [0, 1, 0]);
  o.push(S(G.disc(0, 2, 6, SH, P), { tone: "lo" }));
  o.push(S(G.disc(2, 20, 3.2, SH, P), { tone: "mid", crease: "none" }));
  o.push(S(G.disc(0, 3, 15.5, HF, P), { tone: "mid" }));
  o.push(L(G.circleOf(HF, 3, 13.4, P, 44), { tone: "faint" }));
  o.push(D(G.dotsOf(HF, 3, 14.5, 8, P, { all: true }), { size: 0.4, tone: "lo" }));
  o.push(S(G.disc(3, 6.8, M.BOB_R, HF, P), { tone: "hi", crease: "lo" }));
  o.push(L(G.circleOf(HF, 6.8, M.BOB_R - 1, P, 40), { tone: "mid" }));
  o.push(L(G.circleOf(HF, 6.8, M.BOB_R - 3, P, 32), { tone: "lo" }));
  o.push(L(G.circleOf(HF, 6.8, M.BOB_R - 5, P, 24), { tone: "faint" }));
  o.push(S(G.disc(6.8, 7.8, 2.6, HF, P), { tone: "mid" }));
  o.push(L(seg([0, -0.7, ZC + M.BOB_R], [0, 0, M.PLATE_BOT]), { tone: "mid" }));
  return o.join("");
}

// pelat jarum (potongan di y = 1): kiri, blok belakang, lantai, sisi kanan
const YC = 1;
function plateSvg() {
  const o = [];
  const z0 = M.PLATE_BOT, h = M.PLATE_TOP - M.PLATE_BOT;
  o.push(slab(-40, -34, 38.6, 35, z0, h, "mid", {}, 1, 3, 0.5));               // kiri
  o.push(slab(3, -34, 19, 29, z0 + 1, h - 1, "mid", {}, 0.6, 3, 0.4));          // blok belakang (belakang takik)
  o.push(slab(3, -34, 19, 35, z0, 1, "lo", { crease: "none" }, 0.4, 2, 0));    // lantai takik
  o.push(slab(1.4, -34, 1.6, 35, z0, h, "mid", {}, 0.4, 2, 0.3));              // pipi kanan lubang
  o.push(slab(22, -34, 18, 35, z0, h, "mid", {}, 1, 3, 0.5));                   // kanan
  // kepala sekrup pelat
  o.push(D([at([-34, YC, 42]), at([34, YC, 42])], { size: 0.45 }));
  return o.join("");
}
function columnSvg() {
  const o = [];
  o.push(slab(-14, -34, 28, 6, M.PLATE_TOP, HZ0 - M.PLATE_TOP, "mid", {}, 1, 3, 0.6));
  o.push(D([at([-9, -28, 50]), at([9, -28, 50]), at([-9, -28, 68]), at([9, -28, 68])], { size: 0.45 }));
  return o.join("");
}
function dogSvg() {  // gigi pengumpan (dalam takik), dibangun pada x awal; digerakkan dengan translateAlong
  const o = [slab(8, -4.5, 12, 5.2, 41, 3.2, "mid", {}, 0.5, 2, 0.2)];
  const teeth = []; for (let x = 9.2; x <= 18.8; x += 2) teeth.push(k.lineOnTop([x, -4], [x, 0.2], 44.2, P));
  o.push(L(teeth.join(""), { tone: "lo" }));
  return o.join("");
}
function fabricSvg() {
  const o = [];
  for (const [z, tone] of [[M.PLATE_TOP, "hi"], [M.PLATE_TOP + 1.2, "lo"]]) for (const [x, w] of [[-40, 38.6], [1.4, 38.6]]) o.push(slab(x, -28, w, 29, z, 1.2, tone, { crease: "faint" }, 0.5, 2, 0.15));
  return o.join("");
}
const toe = (x, w) => slab(x, -8, w, 9, M.FAB_TOP, 3, "hi", { crease: "lo" }, 0.6, 2, 0.3);
function footStem() {
  const o = [];
  o.push(S(k.cylinder(9, -4, 2.4, M.FAB_TOP + 3, 71 - M.FAB_TOP - 3 + 3, P, 20), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(9, -4, 3.4, 62, 4, P, 20), { tone: "mid" }));
  o.push(L(k.knurl(9, -4, 3.4, 62, 66, 14, P, 0.12), { tone: "lo" }));
  o.push(L(k.sideArc(9, -4, 2.4, 56, P, 14), { tone: "faint" }));
  return o.join("");
}

// batang jarum (dibangun pada titik mati bawah; digerakkan naik)
const BAR_LEN = 55;
function needleSvg() {
  const t = M.TIP_BDC, o = [];
  o.push(S(k.cylinder(0, 0, 1.4, t + 20, BAR_LEN - 20, P, 16), { tone: "hi", crease: "none", lit: true }));
  o.push(S(k.cylinder(0, 0, 2.7, t + 14, 6, P, 20), { tone: "hi", lit: true }));
  o.push(L(k.knurl(0, 0, 2.7, t + 14, t + 20, 14, P, 0.12), { tone: "lo" }));
  o.push(S(G.solidOf([[0, 0], [2.6, 0.95], [14, 0.95], [14, 1.2], [20, 1.2]], G.frameAlong([0, 0, t], [0, 0, 1]), P), { tone: "hi", crease: "none", lit: true }));
  return o.join("");
}
function studSvg() {   // stud keluar dari celah kepala sampai bidang batang hubung
  return slab(-1.8, 0, 3.6, 9.4, M.TIP_BDC + M.S0 - 2.2, 4.4, "hi", { lit: true }, 0.5, 2, 0.2);
}

const HEAD = { x: -20, y: -30, w: 40, d: 33, r: 3 };
const HZ0 = 74, HZ1 = 132, HF3 = 3;
function headSvg() {
  const o = [];
  o.push(S(k.slabOf(HEAD, HZ0, HZ1 - HZ0, P, 4, 0.8), { tone: "mid" }));
  o.push(L(k.planOutline(k.insetPlan(HEAD, 3), HZ1, P, 4), { tone: "faint" }));
  const a = [-2.6, HF3, 76], b = [2.6, HF3, 76], c = [2.6, HF3, 112], d = [-2.6, HF3, 112];
  o.push(L(seg(a, b) + seg(b, c) + seg(c, d) + seg(d, a), { tone: "faint" }));
  o.push(D([at([-16, HF3, 80]), at([16, HF3, 80]), at([-16, HF3, 126]), at([16, HF3, 126])], { size: 0.45 }));
  // braket pemandu benang (atas dan bawah) di sisi kiri muka kepala
  o.push(slab(-19, HF3, 3, 2.6, 128, 8, "mid", {}, 0.5, 2, 0.2));
  o.push(slab(-19, HF3, 3, 3.6, 70, 4, "mid", {}, 0.5, 2, 0.2));
  return o.join("");
}
const SP = [-6, -5], TD = [-14, -1];
function spoolSvg() {
  const o = [], zb = HZ1;
  o.push(S(k.cylinder(SP[0], SP[1], 1.3, zb, 22, P, 14), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(SP[0], SP[1], 6.4, zb + 2, 1.6, P, 32), { tone: "lo" }));
  o.push(S(k.cylinder(SP[0], SP[1], 4.2, zb + 3.6, 12, P, 28), { tone: "hi", crease: "lo" }));
  o.push(L([6, 8.4, 10.8, 13.2].map((z) => k.sideArc(SP[0], SP[1], 4.2, zb + z, P, 20)).join(""), { tone: "lo" }));
  o.push(S(k.cylinder(SP[0], SP[1], 6.4, zb + 15.6, 1.6, P, 32), { tone: "lo" }));
  o.push(S(k.cylinder(TD[0], TD[1], 1.2, zb, 10, P, 12), { tone: "mid", crease: "none" }));
  o.push(S(k.cylinder(TD[0], TD[1], 3.6, zb + 3.6, 1.1, P, 24), { tone: "mid" }));
  o.push(S(k.cylinder(TD[0], TD[1], 3.6, zb + 5.9, 1.1, P, 24), { tone: "mid" }));
  o.push(S(k.cylinder(TD[0], TD[1], 2.6, zb + 7.2, 3, P, 20), { tone: "hi" }));
  o.push(L(k.knurl(TD[0], TD[1], 2.6, zb + 7.2, zb + 10.2, 16, P, 0.12), { tone: "lo" }));
  return o.join("");
}
const CF = G.frameAlong([0, HF3, M.ZC], [0, 1, 0]);
function crankSvg() {
  const o = [];
  o.push(S(G.disc(0, 3, 15, CF, P), { tone: "hi", crease: "lo" }));
  o.push(L(G.circleOf(CF, 3, 12.6, P, 44), { tone: "faint" }));
  return o.join("");
}
const LINK_Y = 6.6;

const EYELET_TOP = [-17.5, 4.5, 134], GUIDE_LOW = [-17.5, 5.2, 71];
const _d = [TD[0] - SP[0], TD[1] - SP[1]], _n = Math.hypot(_d[0], _d[1]);
const TENS_PT = [TD[0], TD[1], HZ1 + 5.3];
const SPOOL_PT = [SP[0] + (4.2 * _d[0]) / _n, SP[1] + (4.2 * _d[1]) / _n, HZ1 + 9.6];

const body = [
  base(),
  wall(),
  hookModule(),
  pillarRight(),
  `<path data-part="loop" class="iso-line" data-tone="lit" data-free="both" d="" style="stroke-width:1.7"/>`,
  `<path data-part="hookarm" class="iso-line" data-tone="lit" data-free="start" d="" style="stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round"/>`,
  `<g data-part="hooktip"></g>`,
  plateSvg(),
  columnSvg(),
  `<g data-part="dog">${dogSvg()}</g>`,
  fabricSvg(),
  `<g data-part="stripes"></g>`,
  `<path data-part="seam" class="iso-line" data-tone="lit" data-free="start" d=""/>`,
  `<g data-part="holes"></g>`,
  toe(-14, 12.2),
  toe(1.8, 14.2),
  footStem(),
  `<g data-part="needle">${needleSvg()}</g>`,
  headSvg(),
  spoolSvg(),
  `<g data-part="stud">${studSvg()}</g>`,
  crankSvg(),
  `<g data-part="crankmarks"></g>`,
  `<path data-part="link" class="iso-line" data-tone="lit" d="" style="stroke-width:2;stroke-linecap:round"/>`,
  `<g data-part="pins"></g>`,
  `<path data-part="thread" class="iso-line" data-tone="lit" d="" style="stroke-width:1.2"/>`,
  `<g data-part="eyes"></g>`,
];

const svg = k.figureSvg({
  width: WIDTH, height: HEIGHT,
  label: "Potongan zona jarum mesin jahit lockstitch. Jarum membawa benang atas turun menembus kain dan pelat jarum. Saat jarum naik, ujung pengait di bawah pelat menangkap gelung benang dan membawanya mengitari bobin. Benang atas lalu ditarik rapat, dan gigi pengumpan menggeser kain sepanjang satu jahitan. Satu putaran engkol sama dengan satu jahitan.",
  body,
});

// ---------- halaman ----------
const live = `
const P = ${JSON.stringify(P)};
const M = ${JSON.stringify(M)};
const ZC = ${ZC}, HF3 = ${HF3}, LINK_Y = ${LINK_Y}, YC = ${YC};
const EYELET_TOP = ${JSON.stringify(EYELET_TOP)}, GUIDE_LOW = ${JSON.stringify(GUIDE_LOW)}, SPOOL_PT = ${JSON.stringify(SPOOL_PT)}, TENS_PT = ${JSON.stringify(TENS_PT)};
const stage = document.querySelector(".iso-stage");
const root = stage.querySelector("svg");
const q = (n) => root.querySelector('[data-part="' + n + '"]');
const el = { needle: q("needle"), stud: q("stud"), dog: q("dog"), link: q("link"), pins: q("pins"), marks: q("crankmarks"), eyes: q("eyes"), thread: q("thread"), loop: q("loop"), hook: q("hookarm"), hooktip: q("hooktip"), seam: q("seam"), holes: q("holes"), stripes: q("stripes") };
const readout = document.querySelector("[data-readout]");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const RAD = Math.PI / 180, TAU = Math.PI * 2;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const lift = (th) => M.R * Math.cos(th) - Math.sqrt(M.L * M.L - (M.R * Math.sin(th)) ** 2) + M.L + M.R;
const at = (p) => iso(p, P);
const seg = (a, b) => segment(a, b, P);
// jendela pengumpan: ujung jarum di atas kain (> FAB_TOP + 0.6)
let thW = 0; for (let t = 0; t < Math.PI; t += 0.0005) if (M.TIP_BDC + lift(t) < M.FAB_TOP + 0.6) { thW = t; break; }
const W2 = 2 * thW;
// kemajuan kain terkumpul (mm): satu langkah halus di dalam jendela tiap putaran
function feedOf(th) {
  const s = th + thW, n = Math.floor(s / TAU), r = s - n * TAU;
  return { F: M.STITCH * (n + ease(r / W2)), r, n };
}
let theta = 0.4, lastCycle = 0, count = 0;
function draw() {
  const th = theta, deg = (((th / RAD) % 360) + 360) % 360;
  const lf = lift(th), tip = M.TIP_BDC + lf;
  const dz = lf;
  const xl = translateAlong(P, [0, 0, dz]);
  el.needle.setAttribute("transform", xl); el.stud.setAttribute("transform", xl);
  // engkol, pin, batang hubung, stud
  const pin = [M.R * Math.sin(th), LINK_Y, M.ZC + M.R * Math.cos(th)];
  const stud = [0, LINK_Y, M.ZC + M.R * Math.cos(th) - Math.sqrt(M.L * M.L - (M.R * Math.sin(th)) ** 2)];
  el.link.setAttribute("d", seg(pin, stud));
  const rim = []; for (let i = 0; i < 12; i++) { const a = th + (i * TAU) / 12; rim.push(at([14 * Math.sin(a), HF3 + 3, M.ZC + 14 * Math.cos(a)])); }
  const hub = [0, LINK_Y, M.ZC];
  el.marks.innerHTML = dotsSvg(rim, { size: 0.5, tone: "lo" }) + '<path class="iso-line" data-tone="lit" d="' + seg(hub, pin) + '"/>' + dotsSvg([at(hub)], { size: 1.3, tone: "hi" });
  el.pins.innerHTML = dotsSvg([at(pin), at(stud)], { size: 1.5, tone: "lit" });
  // pengumpan dan kain
  const f = feedOf(th), inWin = f.r < W2;
  const u = clamp(f.r / W2, 0, 1);
  let dx, dl;
  if (inWin) { dx = -M.STITCH * ease(u); dl = 1.6 * Math.sin(Math.PI * u); }
  else { const back = clamp((f.r - W2) / (60 * RAD), 0, 1); dx = -M.STITCH * (1 - ease(back)); dl = 0; }
  el.dog.setAttribute("transform", translateAlong(P, [dx, 0, dl]));
  // lubang jahitan: dibuat saat jarum menembus (titik mati bawah); bergeser mengikuti kain
  const pierced = th >= Math.PI ? Math.floor((th - Math.PI) / TAU) + 1 : 0;
  const hp = []; let xLast = null;
  for (let j = pierced - 1; j > pierced - 14; j--) { const x = -(f.F - M.STITCH * (j + 1)); if (x < -38) break; if (x > 0.2) continue; if (xLast === null) xLast = x; hp.push(at([x, 0, M.FAB_TOP + 0.05])); }
  el.holes.innerHTML = dotsSvg(hp, { size: 1, tone: "lit" });
  const x1 = xLast === null ? null : Math.min(xLast - 0.3, -2);
  el.seam.setAttribute("d", x1 === null ? "" : lineOnTop([-40, 0], [x1, 0], M.FAB_TOP, P));
  const sp = []; const pitch = 10, span = pitch * 9;
  for (let i = 0; i < 9; i++) { let x = -45 + ((((i * pitch - f.F) % span) + span) % span); if (x < -38.5 || x > 38.5 || Math.abs(x) < 2.6) continue; const op = clamp(Math.min(x + 38.5, 38.5 - x) / 5, 0, 1); sp.push('<path class="iso-line" data-tone="faint" opacity="' + op.toFixed(2) + '" d="' + lineOnTop([x, -28], [x, 1], M.FAB_TOP, P) + '"/>'); }
  el.stripes.innerHTML = sp.join("");
  // pengait berputar mengitari bobin; gelung dibawa penuh lalu ditarik rapat
  const ang = M.RATIO * (deg - M.CATCH) * RAD;
  const pt = (r, a) => [r * Math.sin(a), 0, ZC + r * Math.cos(a)];
  const beak = [pt(4.5, ang), pt(9.4, ang), pt(M.HOOK_R, ang + 0.11), pt(M.HOOK_R + 0.2, ang + 0.27)];
  el.hook.setAttribute("d", seg(beak[0], beak[1]) + seg(beak[1], beak[2]) + seg(beak[2], beak[3]));
  const tipH = beak[3];
  el.hooktip.innerHTML = dotsSvg([at(tipH)], { size: 1.8, tone: "lit" });
  const E = [0, 0, tip + M.EYE], H = [0, 0, M.PLATE_BOT - 0.4];
  const dd = ((deg - M.CATCH) % 360 + 360) % 360;
  let loopD = "";
  if (dd <= 215) {
    const done = Math.min(M.RATIO * dd * RAD, TAU);
    const shrink = dd > 168 ? ease((dd - 168) / 47) : 0;
    const off = done >= TAU - 1e-6;
    const rim = (a) => pt(M.LOOP_R, a);
    const endP = off ? rim(TAU) : tipH;
    const arc = []; const n = Math.max(2, Math.ceil(done / (12 * RAD)));
    for (let i = 0; i <= n; i++) arc.push(rim((done * i) / n));
    const sc = (p) => [H[0] + (p[0] - H[0]) * (1 - shrink), 0, H[2] + (p[2] - H[2]) * (1 - shrink)];
    const body = (list) => (shrink > 0 ? list.map(sc) : list);
    const A = [E, ...body([H, endP])], B = body([H, ...arc, endP]);
    for (let i = 0; i < A.length - 1; i++) loopD += seg(A[i], A[i + 1]);
    for (let i = 0; i < B.length - 1; i++) loopD += seg(B[i], B[i + 1]);
  }
  stage.dataset.wrap = (dd <= 215 ? Math.min(M.RATIO * dd * RAD, TAU) / TAU : 0).toFixed(2);
  el.loop.setAttribute("d", loopD);
  // benang atas: pemandu kepala, kerah jarum, mata jarum
  const G2 = [0, 2.4, tip + 17];
  el.thread.setAttribute("d", seg(SPOOL_PT, TENS_PT) + seg(TENS_PT, EYELET_TOP) + seg(EYELET_TOP, GUIDE_LOW) + seg(GUIDE_LOW, G2) + seg(G2, E));
  el.eyes.innerHTML = dotsSvg([at(SPOOL_PT), at(TENS_PT), at(EYELET_TOP), at(GUIDE_LOW), at(G2)], { size: 1.1, tone: "hi" }) + dotsSvg([at(E)], { size: 1.7, tone: "hi" });
  const cyc = Math.floor(th / TAU); if (cyc !== lastCycle) { count += cyc - lastCycle; lastCycle = cyc; }
  const rel = tip - M.PLATE_TOP;
  const text = "jahitan " + Math.max(0, count) + " · ujung jarum " + (rel >= 0 ? "+" : "−") + Math.abs(rel).toFixed(1).replace(".", ",") + " mm";
  if (readout.textContent !== text) readout.textContent = text;
  stage.setAttribute("aria-valuenow", String(Math.round(deg)));
  stage.setAttribute("aria-valuetext", text);
}
const OMEGA = TAU / 4.2;
let frame = 0, last = 0, visible = false, holding = false, idle = 0, auto = !still.matches, dragX = null;
function tick(now) {
  const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60; last = now;
  if (auto && !holding) theta += OMEGA * dt;
  draw();
  frame = visible && auto && !holding ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
const resumeLater = () => { clearTimeout(idle); idle = setTimeout(() => { auto = !still.matches; run(); }, 3600); };
new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) run(); }, { rootMargin: "120px 0px" }).observe(stage);
stage.addEventListener("pointerdown", (e) => { holding = true; auto = false; dragX = e.clientX; stage.setPointerCapture(e.pointerId); });
stage.addEventListener("pointermove", (e) => { if (!holding) return; theta += (e.clientX - dragX) * 0.022; dragX = e.clientX; draw(); });
const release = () => { holding = false; dragX = null; resumeLater(); };
stage.addEventListener("pointerup", release); stage.addEventListener("pointercancel", release);
stage.addEventListener("keydown", (e) => {
  const step = (e.shiftKey ? 45 : 15) * RAD; let d = 0;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") d = step; else if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = -step;
  else if (e.key === "Home") { theta = Math.floor(theta / TAU) * TAU; d = 1e-9; } else if (e.key === "End") { theta = Math.floor(theta / TAU) * TAU + Math.PI; d = 1e-9; }
  else return;
  e.preventDefault(); auto = false; theta += d; draw(); resumeLater();
});
draw();
`;

const stage = `<div class="iso-stage" tabindex="0" role="slider" aria-label="Zona jarum mesin jahit: seret atau tekan panah kiri dan kanan untuk memutar engkol" aria-valuemin="0" aria-valuemax="360" aria-valuenow="0" style="touch-action:pan-y;cursor:grab">${svg}</div>`;
const bodyHtml = k.plateHtml({
  fig: "Fig 1",
  title: "Satu jahitan, potongan zona jarum",
  hint: "Seret untuk memutar engkol",
  readout: "jahitan 0 · ujung jarum +0,0 mm",
  keys: [
    { mark: "lit", label: "Jarum, benang atas, dan pengait: bagian yang menjalin satu jahitan" },
    { mark: "raised", label: "Pelat, kain, dan gigi pengumpan: kain bergeser sepanjang satu jahitan" },
  ],
  caption:
    "Potongan melalui bidang jarum. Satu putaran engkol sama dengan satu jahitan: jarum membawa benang atas menembus kain dan pelat, pengait di bawah pelat menangkap gelung benang dan membawanya mengitari bobin, benang atas ditarik rapat, lalu gigi pengumpan menggeser kain. Ukuran dan panjang jahitan pada gambar ini hanya ilustrasi.",
  body: stage,
});
const out = join(OUT_DIR, theme === "light" ? "mesin-jahit-light.html" : "mesin-jahit.html");
writeFileSync(out, k.pageHtml({ title: "Satu jahitan, potongan zona jarum", theme, body: bodyHtml, script: kitScript() + live }));
console.log("wrote", out);
