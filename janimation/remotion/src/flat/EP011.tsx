// EP011 — POV: Apa Jadi Kalau Kau Orang Pulau Pinang? (2D flat).
// Masa aksi diikat kepada kata[].mula (W(baris, perkataan)) yang diukur oleh alat/selaras_kata.py.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Muka, Orang, Pose, Rupa, Zoom, clamp, eio, eo, headAt, mix, prog, toLocal } from "./kit";
import {
  Cahaya, CawanKopi, Debu, GarisLaju, Hati, KaunterKari, KedaiNasiKandar, Kerusi, Konfeti, Kopitiam, MejaBesi, MejaMarmar, NasiKandar,
  Pening, Percikan, Pistol, Sinaran, TeksImpak, mixC,
} from "./latar";

const A_R: Rupa = { skin: "#D9A06F", shirt: "#FB8C00", pants: "#37474F", shoe: "#F4F4F2", hair: "#1C1714", style: "spiky" };
const B_R: Rupa = { skin: "#B97A50", shirt: "#263238", corak: "batik", corakC: "#C62828", pants: "#212121", shoe: "#4E342E", hair: "#1C1714", style: "kemas", misai: true, chain: true };
const TUKANG: Rupa = { skin: "#C68A5E", shirt: "#FAFAFA", pants: "#5D4037", shoe: "#3E2723", hair: "#212121", style: "kopiah", misai: true };
const KUNING = "#FFC21A";
const G = 1560;

type Ch = { r: Rupa; x: number; y: number; s: number; flip: 1 | -1; sit: number; pose: Pose; face: Muka; phase: number; show: boolean };
type Cam = { x: number; y: number; z: number };

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

export const EP011Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const subs = data.sari_kata as any[];
  const W = (li: number, wi = 0) => subs[li].kata[wi].mula;
  const ta = talk("A", T), tb = talk("B", T);
  const hit = (t0: number, len = 0.35) => (T >= t0 && T < t0 + len ? 1 - (T - t0) / len : 0);

  const A: Ch = { r: A_R, x: 300, y: G, s: 1, flip: 1, sit: 1, pose: {}, face: { talk: ta }, phase: 0, show: true };
  const B: Ch = { r: B_R, x: 780, y: G, s: 1, flip: -1, sit: 1, pose: {}, face: { talk: tb }, phase: 1.7, show: true };
  const tg = (c: Ch, wx: number, wy: number) => toLocal(c.x, c.y, c.s, c.flip, c.sit, wx, wy);
  const hd = (c: Ch) => headAt(c.x, c.y, c.s, c.flip, c.sit, c.pose.lean || 0);
  const closeOn = (c: Ch, z = 2.0, dy = 170) => { const h = hd(c); return { x: h[0] + 40 * c.flip, y: h[1] + dy, z }; };
  const rest = (c: Ch, tx = 0) => { const bx = c.x + c.flip * 150 + tx; c.pose.nearT = tg(c, bx, 1214); c.pose.farT = tg(c, bx - c.flip * 40, 1220); };
  const crossArms = (c: Ch) => { c.pose.nearT = [-24, -128]; c.pose.farT = [70, -120]; c.pose.nearHand = "fist"; };
  const wag = (c: Ch) => { c.pose.near = [150 + Math.sin(T * 14) * 10, 18]; c.pose.nearHand = "point"; };

  type Lok = "kopitiam" | "kandar";
  let lok: Lok = "kopitiam", cam: Cam = { x: 540, y: 1000, z: 1 };
  let bg: "" | "laju" | "laju2" | "sinaran" = "", shake = 0, tint = "", langit = "#8FD3FF", bulan = 0;
  let pistols = 0, pistolDrop: number[] = [], insert: "" | "banjir" | "pinggan" = "", impak: [number, number, string, number, string?][] = [];
  let pening: Ch | null = null, glowK = 0, glowAt: number[] = [0, 0], hati = 0, hatiAt: number[] = [0, 0], confetti = 0;
  let plateA: { w: number[]; s: number; banjir: number } | null = null, tableKandar = false, tukang = false;
  const sparks: [number, number, number, string][] = [];

  // tampar: B hayun tangan terbuka ke pipi A pada masa ts
  const tampar = (ts: number) => {
    const h = hd(A), wind = [B.x - 30 * B.flip, h[1] - 170], imp = [h[0] + 40, h[1] + 10], fol = [h[0] - 120, h[1] + 120];
    const u1 = eio(prog(T, ts - 0.22, ts)), u2 = eo(prog(T, ts, ts + 0.18)), back = eio(prog(T, ts + 0.45, ts + 0.8));
    const pre = eio(prog(T, ts - 0.45, ts - 0.22)), st = [B.x - 70 * B.flip, 1240];
    const pt = T < ts ? (u1 <= 0 ? [mix(st[0], wind[0], pre), mix(st[1], wind[1], pre)] : [mix(wind[0], imp[0], u1), mix(wind[1], imp[1], u1)])
      : [mix(mix(imp[0], fol[0], u2), st[0], back), mix(mix(imp[1], fol[1], u2), st[1], back)];
    if (T > ts - 0.45) { B.pose.nearT = tg(B, pt[0], pt[1]); B.pose.nearHand = "tampar"; }
    const e = T >= ts ? Math.exp(-(T - ts) * 5) : 0;
    A.pose.head = (A.pose.head || 0) - 30 * e; A.pose.lean = (A.pose.lean || 0) - 10 * e;
    if (T >= ts) { A.face.pipi = 1; impak.push([h[0] + 30, h[1] - 40, "PAK!", prog(T, ts, ts + 0.7)]); sparks.push([h[0] + 20, h[1], prog(T, ts, ts + 0.5), "#FFE66D"]); }
    if (T >= ts && T < ts + 0.7) { A.face.eyes = "swirl"; }
    shake = Math.max(shake, hit(ts, 0.4) * 16);
  };

  // ---------------- BABAK 1: KOPITIAM ----------------
  if (S.findIndex((x) => x.id === id) < S.findIndex((x) => x.id === "SH16")) pistols = T >= W(6, 5) ? 1 : 0;
  if (id === "SH01") { rest(A); crossArms(B); A.face = { eyes: "sad", brow: "sad", mouth: "frown", sweat: 0.4 }; B.face = { eyes: "half", mouth: "flat", brow: "angry" };
    cam = { x: 540, y: 1000, z: mix(1, 1.1, eio(k)) }; }
  if (id === "SH02") { rest(A); crossArms(B); const h = hd(A); A.pose.nearT = tg(A, h[0] + 130, h[1] + 110 + Math.sin(T * 9) * 10); A.pose.nearHand = "cubit";
    A.face = { talk: ta, eyes: "sad", brow: "sad", mouth: "frown" }; cam = closeOn(A, 2.0); }
  if (id === "SH03") { rest(A); crossArms(B); A.pose.near = [95, 30 + Math.sin(T * 6) * 15]; A.pose.nearHand = "open"; A.pose.nearT = undefined;
    A.face = { talk: ta, eyes: "sad", brow: "up" }; B.face = { eyes: "half", mouth: "flat", brow: "angry" }; cam = { x: 540, y: 1060, z: 1.3 }; }
  if (id === "SH04") { crossArms(B); const kan = W(4, 2), kir = W(4, 4), pain = (T >= kan && T < kan + 0.5) || (T >= kir && T < kir + 0.6);
    A.pose = { nearT: T >= kan ? tg(A, A.x + 120, 1300) : [60, -60], nearHand: "cubit", farT: T >= kir ? tg(A, A.x + 80, 1310) : [-10, -40], farHand: "cubit", lean: 10 };
    A.face = pain ? { talk: ta, eyes: "closed", brow: "sad", mouth: "frown", tears: 0.6 } : { talk: ta, eyes: "sad", brow: "sad" };
    if (T >= kan) sparks.push([A.x + 130, 1290, prog(T, kan, kan + 0.5), "#FF5252"]); if (T >= kir) sparks.push([A.x + 90, 1300, prog(T, kir, kir + 0.5), "#FF5252"]);
    cam = { x: 400, y: 1080, z: 1.55 }; }
  if (id === "SH05") { crossArms(B); const up = eo(prog(T, W(6) - 0.2, W(6) + 0.1)); A.sit = 1 - up; A.pose = { near: [mix(20, 96, up), mix(20, 96, up)], muscle: up * 0.6, far: [10, 20] };
    A.face = up > 0.5 ? { talk: ta, eyes: "angry", brow: "angry", mouth: "grin", vein: 1 } : { talk: ta, eyes: "half", brow: "flat" }; B.face = { eyes: "half", brow: "angry", mouth: "flat" };
    cam = { x: 420, y: mix(1060, 1000, up), z: 1.45 }; }
  if (id === "SH06") { A.sit = 0; pistolDrop = [W(6, 5), W(6, 6)]; cam = { x: 540, y: 1150, z: 2.3 * (1 + 0.1 * Math.max(hit(W(6, 5)), hit(W(6, 6)))) }; A.show = false; B.show = false;
    pistolDrop.forEach((t0, i) => { if (T >= t0) impak.push([430 + i * 220, 1010, "DUM!", prog(T, t0, t0 + 0.6), i ? "#FF7043" : "#E53935"]); });
    shake = Math.max(hit(W(6, 5), 0.3), hit(W(6, 6), 0.3)) * 18; }
  if (id === "SH07") { A.sit = 0; A.x = 360; B.x = 640; const ts = sh.mula + 0.28; B.sit = 1 - eo(prog(lt, 0, 0.18)); tampar(ts);
    A.face = { ...A.face, eyes: A.face.eyes || "shock", brow: "up", mouth: "o" }; B.face = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown", vein: 1 };
    cam = { x: 500, y: 1000, z: 1.4 }; }
  if (id === "SH08") { A.sit = 0; A.x = 360; B.x = 640; B.sit = 0; const h = hd(A); A.pose = { nearT: tg(A, h[0] - 10, h[1] + 50), nearHand: "open" };
    A.face = { talk: ta, eyes: "sad", brow: "sad", mouth: "frown", pipi: 1, tears: 0.8 }; cam = closeOn(A, 2.0); }
  if (id === "SH09") { A.sit = 0; A.x = 360; B.x = 640; B.sit = 0; B.pose = { nearT: tg(B, 560, 1170), nearHand: "point", lean: 10 }; B.face = { talk: tb, eyes: "angry", brow: "angry", vein: 1 };
    A.face = { eyes: "sad", brow: "sad", pipi: 1, sweat: 1 }; cam = { x: 560, y: 1080, z: 1.5 }; }
  if (id === "SH10") { A.sit = 0; A.x = 360; B.x = 640; B.sit = 0; wag(B); B.face = { talk: tb, eyes: "angry", brow: "angry", vein: 1 }; tint = `rgba(255,60,40,${0.08 + 0.06 * Math.abs(Math.sin(T * 6))})`;
    cam = closeOn(B, 1.95); shake = 2 + tb * 4; }
  if (id === "SH11") { B.sit = 0; B.x = 640; const mari = W(12, 1); B.pose = T < mari - 0.2 ? { near: [100, 0], nearHand: "point" } : { near: [120, 40 + Math.sin(T * 12) * 20], nearHand: "open" };
    B.face = { talk: tb, eyes: "angry", brow: "angry", vein: 1 }; A.sit = 0;
    if (T < mari) { A.x = mix(380, 900, eo(prog(T, sh.mula, mari))); A.pose = { walk: T * 10 }; A.face = { eyes: "sad", brow: "sad", pipi: 1 }; }
    else { A.flip = -1; A.x = mix(900, 420, eio(prog(T, mari + 0.1, sh.tamat))); A.pose = { walk: T < sh.tamat - 0.05 ? T * 12 : 0 }; A.face = { eyes: "shock", brow: "up", mouth: "o", pipi: 1, sweat: 1 }; }
    cam = { x: 600, y: 1000, z: 1.1 }; }
  if (id === "SH12") { A.sit = 0; B.sit = 0; A.x = 400; B.x = 640; tampar(sh.mula + 0.08); A.face = { ...A.face, eyes: A.face.eyes || (T > sh.mula + 0.8 ? "swirl" : "shock"), pipi: 1, brow: "sad" };
    if (T > sh.mula + 0.7) pening = A; B.face = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown", vein: 1 }; if (T > sh.mula + 0.6) wag(B); cam = { x: 520, y: 1000, z: 1.35 }; }
  if (id === "SH13") { A.sit = 0; B.sit = 0; A.x = 370; B.x = 650; B.pose = { lean: 12 }; B.face = { talk: tb, eyes: "half", brow: "angry", mouth: "smirk", vein: 1 }; A.face = { eyes: "shock", brow: "sad", sweat: 1, pipi: 1 };
    const a = hd(A), b = hd(B); cam = { x: (a[0] + b[0]) / 2, y: a[1] + 160, z: 1.9 }; }
  if (id === "SH14") { A.sit = 0; A.x = 380; B.sit = 0; B.x = 600; A.face = { talk: ta, eyes: "half", brow: "sad", mouth: "frown", sweat: 1, pipi: 1 }; cam = closeOn(A, 2.15); }
  if (id === "SH15") { A.sit = 0; A.x = 380; B.sit = 0; B.x = 600; const aT = W(17) - 0.08;
    if (T < aT) { bg = "laju"; B.pose = { lean: 10, near: [110, 30], nearHand: "open" }; B.face = { talk: tb, eyes: "angry", brow: "angry", vein: 1 }; cam = closeOn(B, 2.3 * (1 + 0.12 * hit(W(16)))); shake = hit(W(16), 0.5) * 18; A.show = false; }
    else { bg = "laju2"; A.pose = { near: [120, 30], far: [120, 30], nearHand: "open", farHand: "open" }; A.face = { talk: ta, eyes: "shock", brow: "up", pipi: 1 }; cam = closeOn(A, 2.2 * (1 + 0.12 * hit(W(17)))); shake = hit(W(17), 0.5) * 14; B.show = false; } }

  // ---------------- BABAK 2: NASI KANDAq ----------------
  const kandar = ["SH16", "SH17", "SH18", "SH19", "SH20", "SH21", "SH22", "SH23", "SH24", "SH25", "SH26", "SH27", "SH28"].includes(id);
  if (kandar) { lok = "kandar"; A.sit = 0; B.sit = 0; B.show = false; }
  if (id === "SH16") { tukang = true; A.x = mix(160, 380, eo(prog(lt, 0, 1.2))); A.pose = { walk: lt < 1.2 ? T * 9 : 0, nearT: tg(A, A.x + 150, 1150), nearHand: "open" }; plateA = { w: [A.x + 160, 1130], s: 0.8, banjir: 0.5 };
    A.face = { talk: ta, eyes: "happy", mouth: "grin", blush: 0.4 }; cam = { x: 500, y: 980, z: 1.2 }; }
  if (id === "SH17") { tableKandar = true; A.sit = 1; A.x = 330; const pagi = W(20, 4), ten = W(20, 5), mal = W(20, 7);
    langit = T < ten ? "#FFD9A0" : T < mal ? "#8FD3FF" : "#1E2A5A"; bulan = T >= mal ? 1 : 0;
    const sz = T < ten ? 0.8 : T < mal ? 1.05 : 1.35;
    if (T < pagi - 0.1) { A.pose = { near: [110, 60], nearHand: "tiga" }; A.face = { talk: ta, eyes: "normal", brow: "up", mouth: "grin" }; }
    else { const h = hd(A), eat = (Math.sin(T * 9) + 1) / 2; A.pose = { nearT: tg(A, mix(560, h[0] + 70, eat), mix(1180, h[1] + 70, eat)), nearHand: "fist", farT: tg(A, 470, 1214) }; A.face = { talk: ta, eyes: "happy", mouth: "grin" }; }
    plateA = { w: [590, 1205], s: sz, banjir: 0.3 + 0.3 * sz }; tint = T < pagi - 0.1 ? "" : T < ten ? "rgba(255,190,110,.16)" : T < mal ? "" : "rgba(30,40,110,.35)"; cam = T < pagi - 0.1 ? closeOn(A, 1.8, 200) : { x: 470, y: 1060, z: 1.4 }; }
  if (id === "SH18") { insert = "banjir"; }
  if (id === "SH19") { tableKandar = true; A.sit = 1; A.x = 330; const p = 0.6; A.pose = { lean: -10, perut: p, farT: tg(A, 470, 1214) };
    A.pose.nearT = tg(A, A.x + 70 + Math.cos(T * 7) * 30, 1200 + Math.sin(T * 7) * 26); A.pose.nearHand = "open";
    A.face = { talk: ta, eyes: "closed", mouth: "grin", blush: 0.7 }; plateA = { w: [600, 1205], s: 1.2, banjir: 0.2 };
    [[-170, -150], [150, -220], [190, 40]].forEach(([ox, oy], i) => sparks.push([hd(A)[0] + ox, hd(A)[1] + oy, (lt * 1.2 + i * 0.3) % 1, "#FFE66D"])); cam = { x: 440, y: 1060, z: 1.5 }; }
  if (id === "SH20") { A.x = 420; const kun = W(24), syu = W(25); const lift = eo(prog(T, kun - 0.15, kun + 0.2));
    A.pose = { near: [mix(60, 150, lift), mix(60, 0, lift)], nearHand: "open", handC: KUNING, perut: 0.3 };
    A.face = { talk: ta, eyes: T >= syu ? "star" : T >= kun ? "shock" : "normal", brow: "up", mouth: T >= kun ? "grin" : undefined };
    if (T >= kun) { bg = "sinaran"; const hx = A.x + 56 + 230 * Math.sin(150 * Math.PI / 180), hy = G - 330 - 200 - 230 * 0.85; glowK = eo(prog(T, kun, kun + 0.3)); glowAt = [hx + 10, hy - 20]; }
    if (T >= syu) [[-90, -60], [100, -90], [60, 90]].forEach(([ox, oy], i) => sparks.push([glowAt[0] + ox, glowAt[1] + oy, (lt * 1.5 + i * 0.3) % 1, "#FFFFFF"]));
    cam = { x: 480, y: 980, z: 1.6 }; }

  // ---------------- BABAK 3 ----------------
  if (["SH21", "SH22", "SH23", "SH24", "SH25", "SH26"].includes(id)) { B.show = true; A.x = 380; B.x = 760; A.pose = { handC: KUNING, perut: 0.3 }; }
  if (id === "SH21") { B.x = mix(1000, 760, eo(prog(lt, 0, 0.6))); B.pose = { walk: lt < 0.6 ? T * 10 : 0, ...(lt > 0.6 ? { nearT: tg(B, 580, 1000), nearHand: "point" } : {}) };
    B.face = { talk: tb, eyes: "shock", brow: "up", mouth: "o" }; A.pose = { ...A.pose, near: [140, 10], nearHand: "open" }; A.face = { eyes: "happy", mouth: "grin" }; cam = { x: 560, y: 1000, z: 1.2 }; }
  if (id === "SH22") { A.pose = { ...A.pose, nearT: tg(A, A.x + 170, 1130), nearHand: "open", far: [100, 70], farHand: "thumb" }; plateA = { w: [A.x + 180, 1110], s: 0.9, banjir: 0.5 };
    A.face = { talk: ta, eyes: "happy", mouth: "grin", brow: "up" }; cam = closeOn(A, 1.7, 140); }
  if (id === "SH23") { B.pose = { near: [100, 0], nearHand: "point" }; B.face = { talk: tb, eyes: "angry", brow: "angry" }; A.pose = { ...A.pose, nearT: tg(A, A.x + 170, 1130), nearHand: "open" };
    plateA = { w: [A.x + 180, 1110], s: 0.9, banjir: 0.5 }; A.face = { eyes: "love", mouth: "grin", blush: 0.8 }; hati = 1; hatiAt = [hd(A)[0], hd(A)[1] - 120]; cam = { x: 560, y: 1020, z: 1.3 }; }
  if (id === "SH24") { const tong = W(30, 3), tam = W(30, 8); const p = mix(0.3, 1.25, eo(prog(T, tong - 0.05, tong + 0.35))) + hit(tong, 0.6) * 0.1;
    A.pose = { ...A.pose, perut: p, ...(T >= tam - 0.1 ? { near: [150, 10], nearHand: "open" } : { nearT: tg(A, A.x + 200, 1180), nearHand: "open" }) };
    plateA = T >= tam - 0.1 ? null : { w: [A.x + 210, 1160], s: 0.8, banjir: 0.4 }; if (T >= tam - 0.1) { const hx = A.x + 56 + 226 * Math.sin(160 * Math.PI / 180); plateA = { w: [hx + 30, 760], s: 0.8, banjir: 0.4 }; }
    A.face = { eyes: "happy", mouth: "grin", blush: 0.6 }; B.pose = { near: [100, 0], nearHand: "point" }; B.face = { talk: tb, eyes: "shock", brow: "angry" }; cam = { x: 560, y: 1020, z: 1.25 }; }
  if (id === "SH25") { A.pose = { ...A.pose, perut: 0.8, nearT: tg(A, A.x + 150, 1090), farT: tg(A, A.x + 110, 1100), nearHand: "open", farHand: "open" }; plateA = { w: [A.x + 160, 1085], s: 0.9, banjir: 0.5 };
    A.face = { talk: ta, eyes: "closed", mouth: "grin", blush: 0.8 }; hati = 1; hatiAt = [hd(A)[0], hd(A)[1] - 120];
    const hb = hd(B); B.pose = { nearT: tg(B, hb[0] - 80, hb[1] + 20), nearHand: "open" }; B.face = { eyes: "closed", brow: "angry", mouth: "frown" }; cam = { x: 560, y: 1020, z: 1.25 }; }
  if (id === "SH26") { const jal = W(33, 4); const hb = hd(B); B.pose = { head: Math.sin(T * 9) * 7, nearT: tg(B, hb[0] - 80, hb[1] + 20), nearHand: "open" };
    B.face = { talk: tb, eyes: "half", brow: "sad", mouth: "frown" };
    if (T >= jal - 0.1) { A.x = mix(380, 140, eio(prog(T, jal - 0.1, sh.tamat))); A.flip = -1; A.pose = { ...A.pose, walk: T * 10, perut: 0.8, nearT: tg(A, A.x - 170, 1100), farT: tg(A, A.x - 130, 1110), nearHand: "open", farHand: "open" };
      plateA = { w: [A.x - 180, 1090], s: 1.6, banjir: 0.6 }; A.face = { eyes: "happy", mouth: "grin", blush: 0.6 }; }
    else { A.pose = { ...A.pose, perut: 0.8 }; A.face = { eyes: "love", mouth: "grin" }; }
    cam = { x: 520, y: 1020, z: 1.15 }; }
  if (id === "SH27") { insert = "pinggan"; }
  if (id === "SH28") { B.show = true; A.x = 380; B.x = 700; const w = Math.sin(T * 8) * 10;
    A.pose = { near: [125, 45 + w], nearHand: "open", far: [150, 20], farHand: "open", handC: KUNING, perut: 0.5 }; B.pose = { near: [125, 45 - w], nearHand: "open", far: [150, 20], farHand: "open" };
    A.face = { talk: ta, eyes: "happy", mouth: "grin", blush: 0.5, look: [-0.5, 0] }; B.face = { talk: tb, eyes: "happy", mouth: "grin", blush: 0.4, look: [-0.5, 0] }; confetti = 1; cam = { x: 540, y: 930, z: 1.3 - 0.08 * eio(k) }; }

  // ---- lukis ----
  const sx = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sy = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const C: Cam = { x: cam.x + sx / cam.z, y: cam.y + sy / cam.z, z: cam.z };
  const dof = Math.max(0, C.z - 1.1), bi = insert ? 10 : 0, lw = 4.6 / C.z;
  const chars = [A, B].filter((c) => c.show).sort((p, q) => (p.face.talk || 0) - (q.face.talk || 0));
  const drop = (t0: number) => (T < t0 - 0.25 ? -1 : T < t0 ? mix(-520, 0, eio(prog(T, t0 - 0.25, t0))) : -Math.abs(Math.sin((T - t0) * 18)) * 30 * Math.exp(-(T - t0) * 8));
  const showPistol = (i: number) => (pistolDrop.length ? T >= pistolDrop[i] - 0.25 : pistols > 0);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#2A2030" }}>
      {bg === "sinaran" ? <Sinaran t={T} c1="#FFB300" c2="#FFE082" cx={glowAt[0] ? 540 + (glowAt[0] - C.x) * C.z : 540} cy={glowAt[1] ? 960 + (glowAt[1] - C.y) * C.z : 700} />
        : bg === "laju" ? <GarisLaju t={T} c1="#D32F2F" c2="#FF8A65" cx={540} cy={820} />
        : bg === "laju2" ? <GarisLaju t={T} c1="#F57C00" c2="#FFE082" cx={540} cy={820} />
        : (<>
          <Lay cam={C} p={0.4} blur={0.6 + dof * 3 + bi * 0.6}>{lok === "kopitiam" ? <Kopitiam t={T} /> : <KedaiNasiKandar t={T} langit={langit} bulan={bulan} />}</Lay>
          {lok === "kandar" && <Lay cam={C} p={0.7} blur={dof * 2 + bi * 0.8}>{tukang && <Orang r={TUKANG} x={540} y={1300} s={0.7} flip={-1} t={T} phase={0.4} pose={{ near: [70, 40], nearHand: "open" }} face={{ eyes: "happy", mouth: "smile" }} />}<KaunterKari y={1230} t={T} /></Lay>}
        </>)}
      <Lay cam={C} p={1} blur={bi}>
        {!bg && <>
          <rect x={-1400} y={1330} width={4000} height={2400} fill={lok === "kopitiam" ? "#E8DCC8" : "#DADFE3"} />
          {[...Array(26)].map((_, i) => <rect key={i} x={-1400} y={1330 + i * i * 6 + i * 20} width={4000} height={3} fill={lok === "kopitiam" ? "#CDBB9E" : "#C2C9CE"} />)}
          {lok === "kopitiam" && <><Kerusi x={300} y={G} c="#6D4C41" /><Kerusi x={780} y={G} flip={-1} c="#6D4C41" /><MejaMarmar x={540} y={G} />
            <CawanKopi x={470} y={1226} lw={lw} /><CawanKopi x={620} y={1222} lw={lw} />
            {showPistol(0) && <Pistol x={480} y={1222 + (pistolDrop.length ? Math.min(0, drop(pistolDrop[0])) : 0)} rot={-8} s={pistolDrop.length ? 1.15 : 0.9} lw={lw} />}
            {showPistol(1) && <Pistol x={610} y={1226 + (pistolDrop.length ? Math.min(0, drop(pistolDrop[1])) : 0)} rot={174} s={pistolDrop.length ? 1.15 : 0.9} lw={lw} />}</>}
          {lok === "kandar" && tableKandar && <><Kerusi x={330} y={G} c="#1E88E5" /><MejaBesi x={600} y={G} /></>}
        </>}
        {glowK > 0 && <Cahaya x={glowAt[0]} y={glowAt[1]} t={T} k={glowK} R={360} c="#FFF59D" />}
        {chars.map((c, i) => <Orang key={i} r={c.r} x={c.x} y={c.y} s={c.s} flip={c.flip} t={T} phase={c.phase} pose={{ ...c.pose, sit: c.sit }} face={c.face} shadow={!bg} />)}
        {plateA && <NasiKandar x={plateA.w[0]} y={plateA.w[1]} s={plateA.s} banjir={plateA.banjir} lw={lw} t={T} />}
        {pening && (() => { const h = hd(pening); return <Pening x={h[0]} y={h[1] - 150} t={T} />; })()}
        <Hati x={hatiAt[0]} y={hatiAt[1]} t={T} on={hati} />
        {sparks.map(([x, y, q, c], i) => <Percikan key={i} x={x} y={y} k={q} c={c} R={80} />)}
        {impak.map(([x, y, t, q, c], i) => <TeksImpak key={i} x={x} y={y} teks={t} k={q} c={c || "#E53935"} s={0.7} />)}
      </Lay>
      {insert === "banjir" && (() => { const b = eo(prog(lt, 0, d * 0.8)); return (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Zoom.Provider value={3}>
          <path d={`M 120 1080 C 60 ${1180 + b * 120} 200 ${1240 + b * 220} 360 ${1200 + b * 260} C 540 ${1260 + b * 300} 760 ${1240 + b * 260} 900 ${1190 + b * 230} C 1020 ${1150 + b * 120} 980 1080 900 1060 Z`} fill="#C0702A" opacity={0.95} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${240 + i * 180} ${1180 + b * 200} q 10 ${60 + b * 160} -4 ${120 + b * 300}`} stroke="#C0702A" strokeWidth={26 - i * 3} fill="none" strokeLinecap="round" />)}
          <NasiKandar x={540} y={960} s={3.2} banjir={0.6 + b * 0.4} lw={1.6} t={T} />
        </Zoom.Provider></svg>); })()}
      {insert === "pinggan" && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Zoom.Provider value={3}>
          <Cahaya x={540} y={1040} t={T} k={0.8} R={700} c="#FFE082" />
          <NasiKandar x={540} y={1080 + Math.sin(T * 2) * 6} s={mix(2.6, 3.4, eio(k))} banjir={0.8} lw={1.5} t={T} />
        </Zoom.Provider></svg>)}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      <Konfeti t={T} on={confetti} />
    </AbsoluteFill>
  );
};
