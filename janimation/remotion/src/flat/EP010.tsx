// EP010 — POV: Apa Jadi Kalau Semua Orang Guna Loghat Perlis? (2D flat).
// Semua masa aksi diikat kepada kata[].mula dalam adegan.json (W(baris, perkataan)), bukan anggaran.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Muka, Orang, Pose, Rupa, Zoom, clamp, eio, eo, headAt, mix, prog, toLocal } from "./kit";
import {
  BukitKapur, Bendang, Debu, FikirGame, Gedung, Gelembung, Gerai, Kelapa, Konfeti, Langit, Matahari, PALET, Pening, Percikan, PulutMangga,
  RumahKampung, TandaSoal, Bau, Awan, Pokok, mixPal, mixC,
} from "./latar";
import { Kepala } from "./kit";

const A_R: Rupa = { skin: "#EDC09A", shirt: "#4FC3F7", corak: "bunga", corakC: "#FFFFFF", pants: "#D7B98E", shoe: "#F4F4F2", hair: "#3B2A20", style: "kemas", kamera: true, beg: "#FF7043" };
const P_R: Rupa = { skin: "#C68A5E", shirt: "#2E7D32", corak: "batik", corakC: "#FFD23F", pants: "#4E342E", shoe: "#6D4C41", hair: "#1C1714", style: "jerami", tuala: true };
const MAKCIK: Rupa = { skin: "#E7B48F", shirt: "#F48FB1", pants: "#6A4C93", shoe: "#5D4037", hair: "#1C1714", style: "tudung", tudung: "#7E57C2" };
const PAKCIK: Rupa = { skin: "#D9A57E", shirt: "#4F8FD6", pants: "#5D4037", shoe: "#3E2723", hair: "#BDBDBD", style: "kopiah", misai: true };
const BUDAK: Rupa = { skin: "#E7B48F", shirt: "#FFB74D", pants: "#2F2F3A", shoe: "#F4F4F2", hair: "#1C1714", style: "spiky" };
const AKAK: Rupa = { ...MAKCIK, tudung: "#26A69A", shirt: "#FFF59D", skin: "#EDBE98" };
const G = 1560;

type Ch = { r: Rupa; x: number; y: number; s: number; flip: 1 | -1; pose: Pose; face: Muka; phase: number; show: boolean };
type Cam = { x: number; y: number; z: number };
type Lok = "bendang" | "kampung" | "nat" | "gedung";

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

export const EP010Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const subs = data.sari_kata as any[];
  const W = (li: number, wi: number) => subs[li].kata[wi].mula;
  const ta = talk("A", T), tp = talk("P", T);
  const punchAt = (t0: number, len = 0.35) => (T >= t0 && T < t0 + len ? 1 - (T - t0) / len : 0);

  const A: Ch = { r: A_R, x: 330, y: G, s: 1, flip: 1, pose: {}, face: { talk: ta }, phase: 0, show: true };
  const P: Ch = { r: P_R, x: 750, y: G, s: 1, flip: -1, pose: {}, face: { talk: tp }, phase: 1.3, show: true };
  const tg = (c: Ch, wx: number, wy: number) => toLocal(c.x, c.y, c.s, c.flip, 0, wx, wy);
  const hd = (c: Ch) => headAt(c.x, c.y, c.s, c.flip, 0, c.pose.lean || 0);
  const closeOn = (c: Ch, z = 2.1, dy = 170) => { const h = hd(c); return { x: h[0] + 40 * c.flip, y: h[1] + dy, z }; };
  const scratch = (c: Ch) => { const h = hd(c); c.pose.nearT = tg(c, h[0] - 10 * c.flip, h[1] - 118 + Math.sin(T * 26) * 8); c.pose.nearHand = "open"; };
  const holdHead = (c: Ch) => { const h = hd(c); c.pose.nearT = tg(c, h[0] + 70 * c.flip, h[1] - 30); c.pose.farT = tg(c, h[0] - 70 * c.flip, h[1] - 40); c.pose.nearHand = "open"; c.pose.farHand = "open"; };
  const wag = (c: Ch) => { c.pose.near = [150 + Math.sin(T * 14) * 10, 18]; c.pose.nearHand = "point"; };

  let lok: Lok = "bendang", cam: Cam = { x: 540, y: 1000, z: 1 };
  let pal = PALET.siang, sun: [number, number] | null = null, tona = 0, warm = 0, gelap = 0, tint = "", shake = 0;
  let qk = 0, qWho: Ch | null = null, pening: Ch | null = null, stink = 0, flash = 0, confetti = 0, bubble: [string, number, number, number, number][] = [];
  let insert: "" | "pulut" = "", fikir = 0, jerit = 0, extras = 0, seller = false, walkA = 0, walkP = 0;
  const sparks: [number, number, number, string][] = [];

  // ---------------- BABAK 1: UII KETIAQ! ----------------
  if (id === "SH01") { const w = eo(prog(lt, 0, 3.2)); A.x = mix(-160, 300, w); walkA = w < 1 ? T * 9 : 0; A.pose = { nearHand: "beg", near: [6, 4] };
    A.face = { eyes: "normal", mouth: "smile", look: [0.2, -0.6] }; const up = eo(prog(T, 3.2, 3.6)); P.x = 720;
    P.pose = up > 0 ? { near: [mix(10, 120, up), mix(10, 40, up) + Math.sin(T * 16) * 14 * up], far: [mix(8, 160, up), 12], nearHand: "open", farHand: "open" } : {}; P.face = { eyes: "happy", mouth: "grin" };
    cam = { x: mix(540, 520, k), y: mix(940, 1000, k), z: mix(1.0, 1.12, eio(k)) }; }
  if (id === "SH02") { A.x = 420; P.x = 640; P.pose = { near: [120, 40 + Math.sin(T * 16) * 14], far: [160, 12], nearHand: "open", farHand: "open" }; P.face = { eyes: "happy", mouth: "grin" };
    const z = eo(prog(T, W(2, 0) - 0.05, W(2, 0) + 0.2)); const h = hd({ ...A, pose: { lean: -12 } } as Ch);
    A.pose = { lean: -12 * z, nearT: tg(A, h[0] + 82, h[1] + 34), farHand: "beg", far: [6, 4] }; A.face = { talk: ta, eyes: "closed", mouth: "frown", green: 0.7 * z, brow: "sad" };
    cam = { x: mix(520, 470, z), y: mix(1000, 1020, z), z: mix(1.15, 2.0, z) * (1 + 0.08 * punchAt(W(2, 1))) }; stink = 1; shake = punchAt(W(2, 0), 0.5) * 14; }
  if (id === "SH03") { A.x = mix(260, 380, k); P.x = mix(720, 820, k); walkA = T * 8; walkP = T * 8; A.pose = { nearT: tg(A, A.x + 150, 1080), nearHand: "fist" };
    A.face = { eyes: "happy", mouth: "grin", look: [0.4, -0.4] }; P.face = { eyes: "normal", mouth: "smile" }; cam = { x: mix(380, 700, eio(k)), y: 980, z: 1.08 };
    flash = punchAt(W(3, 7), 0.25); }
  if (id === "SH04") { A.x = 360; scratch(A); A.face = { eyes: "shock", brow: "up", mouth: "o", sweat: 1 }; cam = closeOn(A, 2.0); qk = prog(lt, 0.1, 0.5); qWho = A; }
  if (id === "SH05") { P.x = 720; P.pose = T < W(5, 4) ? { nearT: [92, -150], nearHand: "thumb", lean: -4 } : {}; if (T >= W(5, 4)) wag(P);
    P.face = { talk: tp, eyes: "half", mouth: "smirk", brow: "up" }; cam = closeOn(P, 1.9 + 0.1 * k); }
  if (id === "SH06") { P.x = 380; P.flip = 1; A.show = false; P.pose = { near: [128, 6], nearHand: "point", lean: 4 }; P.face = { talk: tp, eyes: "happy", mouth: "grin" };
    cam = { x: mix(520, 700, eio(k)), y: mix(1000, 900, eio(k)), z: mix(1.25, 0.95, eio(k)) }; }
  if (id === "SH07") { A.x = 360; A.face = { eyes: "shock", brow: "up", mouth: "o", sweat: 1 }; cam = closeOn(A, 2.3 * (1 + 0.1 * punchAt(W(6, 8)))); shake = punchAt(W(6, 8), 0.4) * 12; qk = prog(lt, 0.1, 0.4); qWho = A; }

  // ---------------- BABAK 2: LAMA TAK KELIH! ----------------
  if (id === "SH08") { lok = "kampung"; const run = eo(prog(lt, 0, 1.1)); A.x = mix(-120, 330, run); walkA = run < 1 ? T * 14 : 0; P.x = 760;
    A.pose = { near: [120, 40 + Math.sin(T * 18) * 16], nearHand: "open", lean: run < 1 ? 8 : 0 }; A.face = { talk: ta, eyes: "happy", mouth: "grin" };
    P.pose = { near: [120, 40 + Math.sin(T * 14) * 14], nearHand: "open" }; P.face = { eyes: "happy", mouth: "smile" }; cam = { x: 540, y: 1000, z: 1.05 }; }
  if (id === "SH09") { lok = "kampung"; wag(P); P.face = { talk: tp, eyes: "half", mouth: "smirk", brow: "flat" }; A.face = { eyes: "normal", mouth: "smile" };
    cam = { x: mix(640, 600, k), y: 1060, z: 1.5 }; }
  if (id === "SH10") { lok = "kampung"; const kel = W(9, 4);
    if (T < kel - 0.05) { const h = hd(P); P.pose = { nearT: tg(P, h[0] + 60 * P.flip, h[1] + 2), nearHand: "point" }; P.face = { talk: tp, eyes: "normal", mouth: "smirk" }; cam = closeOn(P, 1.9); }
    else { A.face = { eyes: "half", brow: "flat", mouth: "flat", sweat: 0.7 }; cam = closeOn(A, 2.4 * (1 + 0.1 * punchAt(kel))); shake = punchAt(kel, 0.35) * 10; } }
  if (id === "SH11") { lok = "kampung"; scratch(A); A.face = { talk: ta, eyes: "shock", brow: "up" }; qk = prog(lt, 0, 0.4); qWho = A;
    cam = closeOn(A, 1.9 * (1 + 0.08 * Math.max(punchAt(W(10, 0)), punchAt(W(10, 4))))); }

  // ---------------- BABAK 3: JOM PI NAT! ----------------
  if (id === "SH12") { lok = "nat"; A.flip = 1; P.flip = 1; P.x = mix(560, 900, k); A.x = P.x - 400; walkA = T * 9; walkP = T * 9; const m = [A.x + 200, 1150 + Math.sin(T * 9) * 6];
    P.pose = { farT: tg(P, m[0] + 10, m[1]), lean: 6 }; A.pose = { nearT: tg(A, m[0] - 10, m[1]), lean: -6 }; P.face = { talk: tp, eyes: "happy", mouth: "grin" }; A.face = { eyes: "shock", mouth: "o" };
    cam = { x: P.x - 160, y: 1000, z: 1.15 }; }
  if (id === "SH13") { lok = "nat"; seller = true; P.x = 620; P.flip = 1; A.show = false; const up = eo(prog(T, W(12, 6) - 0.1, W(12, 6) + 0.3));
    P.pose = { nearT: tg(P, mix(760, 720, up), mix(1290, 1080, up)), nearHand: "open" }; P.face = { talk: tp, eyes: "happy", mouth: "grin" };
    if (up > 0) sparks.push([720, 1030, prog(T, W(12, 6), W(12, 6) + 0.5), "#C5E1A5"]); cam = { x: 700, y: 1060, z: 1.45 }; }
  if (id === "SH14") { lok = "nat"; A.x = 360; A.face = { talk: ta, eyes: T > W(13, 4) ? "happy" : "shock", brow: "up", mouth: T > W(13, 4) ? "grin" : undefined };
    fikir = eo(prog(T, W(13, 4) - 0.1, W(13, 4) + 0.3)); cam = closeOn(A, 1.75, 120); if (fikir === 0) { qk = 1; qWho = A; } }
  if (id === "SH15") { lok = "nat"; if (T < W(14, 4) - 0.05) { P.x = 640; const h = hd(P); P.pose = { nearT: tg(P, h[0] + 70 * P.flip, h[1] + 70), nearHand: "fist" }; P.face = { talk: tp, eyes: "happy", mouth: "grin" }; cam = closeOn(P, 1.9); }
    else insert = "pulut"; }
  if (id === "SH16") { lok = "nat"; P.x = 600; P.flip = 1; A.show = false; const sak = W(15, 5), pain = T >= sak;
    P.pose = { lean: 28, lift: 0.75, nearT: tg(P, 760, 1500 - (pain ? 0 : Math.sin(T * 10) * 10)), nearHand: "kasut", farT: tg(P, 700, 1370), farHand: "open" };
    P.face = pain ? { talk: tp, eyes: "closed", brow: "sad", mouth: "frown", tears: 0.8, sweat: 1 } : { talk: tp, eyes: "normal", brow: "flat", sweat: 0.5 };
    if (pain) sparks.push([700, 1380, prog(T, sak, sak + 0.5), "#FF5252"], [700, 1380, prog(T, sak + 0.25, sak + 0.75), "#FFD23F"]);
    cam = { x: 640, y: 1040, z: 1.35 * (1 + 0.1 * punchAt(sak)) }; shake = punchAt(sak, 0.4) * 12; }

  // ---------------- BABAK 4: BAHASA PERLIS MEMANG LAIN! ----------------
  if (id === "SH17") { lok = "gedung"; A.pose = { near: [128, 0], nearHand: "point", head: -6 }; A.face = { talk: ta, eyes: "normal", brow: "up", look: [0.2, -0.6] }; P.face = { eyes: "half", mouth: "flat" };
    cam = { x: 540, y: 980, z: 1.05 }; }
  if (id === "SH18") { lok = "gedung"; P.pose = { near: [40, -30], nearHand: "thumb" }; P.face = { talk: tp, eyes: "half", mouth: "smirk", brow: "flat" }; cam = closeOn(P, 2.0); }
  if (id === "SH19") { lok = "gedung"; A.face = { talk: ta, eyes: "shock", brow: "up" }; qk = 1; qWho = A; cam = closeOn(A, 2.3 * (1 + 0.1 * punchAt(W(18, 0)))); shake = punchAt(W(18, 0), 0.4) * 12; }
  if (id === "SH20") { lok = "gedung"; P.pose = { near: [70, -50], far: [70, -50], nearHand: "open", farHand: "open", head: 8 }; P.face = { talk: tp, eyes: "half", mouth: "smirk", brow: "up" }; cam = closeOn(P, 1.8); }
  if (id === "SH21") { lok = "gedung"; const h = hd(A); A.pose = { nearT: tg(A, h[0] + 90, h[1] + 70), nearHand: "open" }; A.face = { talk: ta, eyes: "normal", brow: "up", mouth: "o" }; cam = { x: 470, y: 1040, z: 1.55 }; }
  if (id === "SH22") { lok = "gedung"; const wz = eo(prog(T, W(21, 1) + 0.05, W(21, 1) + 0.35)); jerit = prog(T, W(21, 1), W(21, 1) + 0.25);
    P.face = { talk: tp, eyes: "half", mouth: "smirk" }; cam = { x: mix(640, 1010, wz), y: mix(1060, 400, wz), z: mix(1.8, 2.4, wz) }; shake = jerit > 0 ? 10 : 0; }

  // ---------------- BABAK 5: KELAM DAH! ----------------
  const senja = ["SH23", "SH24", "SH25", "SH26"].includes(id);
  if (senja) { pal = PALET.senja; warm = 1; tona = 1; sun = [760, 1000]; tint = "rgba(255,120,60,.14)"; }
  if (id === "SH23") { P.x = 420; P.flip = 1; A.show = false; P.pose = { near: [128, 0], nearHand: "point" }; P.face = { eyes: "normal", mouth: "smile", look: [0.3, -0.5] };
    bubble.push(["NAK KELAM DOH NI! 🌇", 560, 560, eo(prog(lt, 0, 0.25)), -1]); cam = { x: 600, y: 960, z: 1.1 }; }
  if (id === "SH24") { A.face = { talk: ta, eyes: "shock", brow: "up" }; qk = prog(lt, 0.5, 0.8); qWho = A; cam = closeOn(A, 2.0); }
  if (id === "SH25") { P.pose = { head: Math.sin(T * 10) * 5 }; P.face = { talk: tp, eyes: "happy", mouth: "grin" }; cam = closeOn(P, 1.9);
    const g0 = W(23, 3); gelap = T >= g0 && T < g0 + 0.55 ? 0.8 : 0; }
  if (id === "SH26") { const sk = eio(k); sun = [760, mix(980, 1260, sk)]; pal = mixPal(PALET.senja, PALET.malam, sk * 0.6); A.x = 330; P.x = 560; P.flip = 1; P.pose = { near: [118, 0], nearHand: "point" };
    A.face = { eyes: "normal", mouth: "o", look: [0.4, -0.3] }; P.face = { talk: tp, eyes: "happy", mouth: "smile" }; cam = { x: 600, y: 930, z: 0.95 }; }
  if (id === "SH27") { const r = eio(prog(lt, 0.1, d - 0.3)); pal = r < 0.5 ? mixPal(PALET.malam, PALET.subuh, r * 2) : mixPal(PALET.subuh, PALET.siang, (r - 0.5) * 2);
    sun = [300, mix(1260, 560, r)]; tona = mix(0.8, 0, r); warm = mix(0.7, 0, r); gelap = mix(0.35, 0, r); A.x = 600; A.flip = -1; P.x = 860;
    P.pose = { near: [mix(120, 160, r), 0], nearHand: "point" }; P.face = { talk: tp, eyes: "happy", mouth: "grin" }; A.face = { eyes: "shock", mouth: "o", look: [0.3, -0.7] };
    cam = { x: 560, y: 940, z: 0.95 }; }
  if (id === "SH28") { pal = mixPal(PALET.subuh, PALET.siang, 0.6); sun = [300, 540]; holdHead(A); A.face = { talk: ta, eyes: lt > 0.5 ? "swirl" : "shock", brow: "up" }; pening = A; cam = closeOn(A, 1.8); }

  // ---------------- PENUTUP ----------------
  if (id === "SH29") { lok = "kampung"; extras = 1; A.x = 540; A.flip = 1; P.show = false; A.face = { eyes: "swirl", mouth: "o", sweat: 1 }; holdHead(A); pening = A;
    const words = ["KELIH!", "JOM PI NAT!", "JERKOH!", "PETAK!", "PULUIT!", "MENTENAIK!", "KASUIT!"];
    const spots = [[160, 700], [880, 640], [300, 470], [760, 420], [140, 980], [930, 930], [540, 330]];
    words.forEach((w, i) => bubble.push([w, spots[i][0], spots[i][1], eo(prog(lt, 0.25 + i * 0.4, 0.55 + i * 0.4)), i % 2 ? -1 : 1]));
    cam = { x: 540, y: mix(1000, 900, eio(k)), z: mix(1.15, 0.85, eio(k)) }; }
  if (id === "SH30") { holdHead(A); A.x = 420; A.face = { eyes: "swirl", mouth: "o", sweat: 1, tears: 0.5 }; pening = A; P.face = { eyes: "happy", mouth: "grin" }; cam = { x: 480, y: 880, z: 1.6 + 0.15 * k }; }
  if (id === "SH31") { A.x = 370; P.x = 710; const w = Math.sin(T * 8) * 10; A.pose = { near: [125, 45 + w], nearHand: "open", far: [150, 20], farHand: "open" }; P.pose = { near: [125, 45 - w], nearHand: "open", far: [150, 20], farHand: "open" };
    A.face = { talk: ta, eyes: "happy", mouth: "grin", blush: 0.5, look: [-0.5, 0] }; P.face = { talk: tp, eyes: "happy", mouth: "grin", blush: 0.5, look: [-0.5, 0] }; confetti = 1;
    cam = { x: 540, y: 920, z: 1.3 - 0.1 * eio(k) }; }

  // ---- lukis ----
  if (walkA) A.pose.walk = walkA; if (walkP) P.pose.walk = walkP;
  const sx = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sy = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const C: Cam = { x: cam.x + sx / cam.z, y: cam.y + sy / cam.z, z: cam.z };
  const dof = Math.max(0, C.z - 1.1), bi = insert ? 10 : 0;
  const hor = lok === "bendang" ? 1120 : 1050;
  const ground = lok === "bendang" ? "#C9A66B" : lok === "kampung" ? "#8A9099" : lok === "nat" ? "#D9CBB5" : "#CFCFCF";
  const gCol = mixC(ground, "#C2603F", warm * 0.35);
  const extra = (r: Rupa, x: number, ph: number, flip: 1 | -1) => <Orang r={r} x={x} y={1400} s={0.62} flip={flip} t={T} phase={ph}
    pose={{ near: [150 + Math.sin(T * 9 + ph) * 14, 10], nearHand: "open", bob: Math.abs(Math.sin(T * 7 + ph)) * 10 }} face={{ eyes: "happy", mouth: "grin", talk: 0.4 + 0.4 * Math.sin(T * 12 + ph) }} />;
  const chars = [A, P].filter((c) => c.show);
  const qh = qWho ? hd(qWho) : null, ph = pening ? hd(pening) : null;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Langit t={T} gelap={0} warna={pal} glow={sun ? [sun[0], sun[1] - 400] : [880, 260]} glowC={sun ? "#FFB74D" : "#FFF1B8"} />
      <Lay cam={C} p={0.15} blur={1.2 + dof * 2 + bi * 0.3}>
        {!senja && id !== "SH27" && <><Awan x={-200 + ((T * 12) % 400)} y={300} s={1.1} /><Awan x={600 + ((T * 8) % 300)} y={160} s={0.8} /><Awan x={1200 - ((T * 10) % 300)} y={460} s={1.2} /></>}
        <BukitKapur base={hor + 20} tona={tona} />
        {sun && <Matahari x={sun[0]} y={sun[1]} r={110} c={mixC("#FFE082", "#FF7043", warm)} />}
      </Lay>
      <Lay cam={C} p={0.5} blur={0.6 + dof * 3.2 + bi * 0.6}>
        {lok === "bendang" && <><Bendang hor={hor} t={T} k={warm} /><RumahKampung x={-160} y={hor + 60} s={0.5} /><RumahKampung x={1180} y={hor + 70} s={0.55} c="#C98B5E" atap="#5D6D7E" />
          {[-420, 60, 980, 1480].map((x, i) => <Kelapa key={i} x={x} y={hor + 90 + (i % 2) * 30} s={0.75} t={T} lean={i % 2 ? -1 : 1} />)}</>}
        {(lok === "kampung") && <><rect x={-1400} y={hor} width={4000} height={1200} fill="#9CCC65" />
          <RumahKampung x={-60} y={1300} s={0.95} /><RumahKampung x={1060} y={1290} s={0.9} c="#D4A373" atap="#2E7D9A" />
          {[-500, 420, 640, 1500].map((x, i) => <Kelapa key={i} x={x} y={1310} s={0.95} t={T} lean={i % 2 ? -1 : 1} />)}
          <rect x={-1400} y={1300} width={4000} height={14} fill="#FFFFFF" opacity={0.7} /></>}
        {lok === "nat" && <><rect x={-1400} y={hor} width={4000} height={1200} fill="#A5D6A7" />{[-500, 200, 900, 1600].map((x, i) => <Pokok key={i} x={x} y={1200} s={1.1} />)}
          {[[-380, "#E53935", 0], [120, "#1E88E5", 2], [620, "#FB8C00", 1], [1120, "#8E24AA", 3], [1620, "#43A047", 4]].map(([x, c, sd], i) => <Gerai key={i} x={x as number} y={1320} s={0.75} c={c as string} seed={sd as number} />)}</>}
        {lok === "gedung" && <><rect x={-1400} y={hor} width={4000} height={1200} fill="#AED581" />{[-520, 1580].map((x, i) => <Pokok key={i} x={x} y={1260} s={1.3} />)}
          <Gedung x={640} y={1260} jerit={jerit} t={T} lw={4} kepala={<Kepala r={{ ...PAKCIK, style: "spiky", hair: "#3E2723" }} face={{ eyes: "shock", mouth: "o", talk: 1, sweat: 1 }} lw={14} t={T} />} />
          {jerit > 0 && <Gelembung x={775} y={545} teks="AAARGHH!! 😱" k={eo(jerit)} ekor={1} size={58} />}</>}
      </Lay>
      <Lay cam={C} p={1} blur={bi}>
        <rect x={-1400} y={lok === "bendang" ? 1380 : 1330} width={4000} height={2400} fill={gCol} />
        {lok === "bendang" && <>{[...Array(30)].map((_, i) => <path key={i} d={`M ${-1200 + i * 130} 1384 q 10 -40 22 -54 M ${-1200 + i * 130 + 14} 1384 q 4 -50 -6 -64`} stroke={mixC("#6FA84A", "#B5642F", warm * 0.4)} strokeWidth={8} fill="none" strokeLinecap="round" />)}
          <rect x={-1400} y={1380} width={4000} height={10} fill="#000" opacity={0.06} /></>}
        {lok === "kampung" && <rect x={-1400} y={1330} width={4000} height={16} fill="#7CB342" />}
        {lok === "nat" && seller && <><Gerai x={820} y={G - 20} c="#43A047" seed={1} part="belakang" /><Orang r={MAKCIK} x={860} y={G - 40} s={0.95} flip={-1} t={T} phase={2.1} pose={{ near: [40, 40], nearHand: "open" }} face={{ eyes: "happy", mouth: "smile" }} /><Gerai x={820} y={G - 20} c="#43A047" seed={1} part="depan" /></>}
        {extras > 0 && <>{extra(MAKCIK, 120, 0.4, 1)}{extra(PAKCIK, 960, 1.2, -1)}{extra(BUDAK, 250, 2.4, 1)}{extra(AKAK, 830, 3.1, -1)}</>}
        {chars.map((c, i) => <Orang key={i} r={c.r} x={c.x} y={c.y} s={c.s} flip={c.flip} t={T} phase={c.phase} pose={c.pose} face={c.face} />)}
        {stink > 0 && <Bau x={P.x + 60} y={1020} t={T} on={stink} lw={4.6 / C.z} />}
        {qh && <TandaSoal x={qh[0]} y={qh[1] - 165} t={T} k={qk} />}
        {ph && <Pening x={ph[0]} y={ph[1] - 150} t={T} />}
        {fikir > 0 && <FikirGame x={hd(A)[0] + 120} y={hd(A)[1] - 240} k={fikir * 0.7} t={T} />}
        {bubble.map(([w, x, y, kk, e], i) => <Gelembung key={i} x={x} y={y} teks={w} k={kk} ekor={e} size={58} />)}
        {sparks.map(([x, y, q, c], i) => <Percikan key={i} x={x} y={y} k={q} c={c} R={80} />)}
      </Lay>
      {insert === "pulut" && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><PulutMangga t={T} k={eo(prog(T, W(14, 4) - 0.05, W(14, 4) + 0.25))} makan={0} /></svg>}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      {gelap > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(8,10,30,${gelap})` }} />}
      {flash > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${flash * 0.85})` }} />}
      <Konfeti t={T} on={confetti} />
    </AbsoluteFill>
  );
};
