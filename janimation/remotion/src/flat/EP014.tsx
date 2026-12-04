// EP014 — Siri "Dia Bukan Macam Perempuan Lain", Episod 2: Jangan Percaya Dia! (2D ANIME CEL-SHADE).
// Pergerakan dilicinkan: setiap perubahan pose/ekspresi diadun (eo/eio), kamera sentiasa bergerak perlahan.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Kepala, Muka, Orang, Pose, Rupa, Zoom, clamp, eio, eo, headAt, mix, prog, toLocal } from "./kit";
import { GarisLaju, KafeUni, Kerusi, LaluanKampus, MejaKafe, Percikan, TelefonSkrin } from "./latar";
import { BELLA, HAZIQ, MIRA } from "./EP013";

const AMIR: Rupa = { skin: "#E0A37A", shirt: "#43A047", lengan: "panjang", pants: "#5D4037", shoe: "#FAFAFA", hair: "#5D4037", style: "anime", mata: "#3E2723", badan: "l" };
const RAKAN: Rupa = { skin: "#D6A17A", shirt: "#FFB74D", pants: "#455A64", shoe: "#FAFAFA", hair: "#2B1D16", style: "kemas", mata: "#3E2723", badan: "l" };
const G = 1560;
type Ch = { r: Rupa; x: number; y: number; s: number; flip: 1 | -1; sit: number; pose: Pose; face: Muka; phase: number; show: boolean; back?: boolean };
type Cam = { x: number; y: number; z: number };
const mixT = (a: [number, number], b: [number, number], k: number): [number, number] => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

export const EP014Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T: Treal, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => Treal < x.tamat) || S[S.length - 1]; const id = sh.id;
  const subs = data.sari_kata as any[];
  const W = (li: number, wi = 0) => subs[li].kata[wi].mula;
  const FREEZE = W(24, 1); // freeze frame wajah Bella
  const T = id === "SH28" && Treal >= FREEZE ? FREEZE : Treal;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const tb = talk("B", T), th = talk("H", T), tm = talk("M", T), ta = talk("A", T);
  const hit = (t0: number, len = 0.35) => (T >= t0 && T < t0 + len ? 1 - (T - t0) / len : 0);
  const ease = (t0: number, t1: number) => eio(prog(T, t0, t1));

  const B: Ch = { r: BELLA, x: 430, y: G, s: 1, flip: 1, sit: 1, pose: {}, face: { talk: tb, mouth: "smile" }, phase: 0, show: true };
  const H: Ch = { r: HAZIQ, x: 700, y: G, s: 1, flip: -1, sit: 1, pose: {}, face: { talk: th, mouth: "flat" }, phase: 1.3, show: true };
  const M: Ch = { r: MIRA, x: 990, y: G + 20, s: 1.02, flip: -1, sit: 0, pose: {}, face: { talk: tm, mouth: "smile" }, phase: 2.1, show: false };
  const A: Ch = { r: AMIR, x: 980, y: 1820, s: 1.3, flip: -1, sit: 0, pose: {}, face: { talk: ta, mouth: "flat" }, phase: 0.9, show: false };
  const tg = (c: Ch, wx: number, wy: number) => toLocal(c.x, c.y, c.s, c.flip, c.sit, wx, wy);
  const hd = (c: Ch) => headAt(c.x, c.y, c.s, c.flip, c.sit, c.pose.lean || 0);
  const closeOn = (c: Ch, z = 2.1, dy = 130) => { const h = hd(c); return { x: h[0] + 30 * c.flip, y: h[1] + dy, z }; };
  const restTable = (c: Ch) => { c.pose.nearT = tg(c, c.x + c.flip * 160, 1236); c.pose.farT = tg(c, c.x + c.flip * 120, 1242); };
  [B, H].forEach(restTable);

  let cam: Cam = { x: 565, y: 1060, z: 1.2 }, shake = 0, malap = 0, tint = "", vignette = 0.3, laju = 0, flash = 0, fb = false, freeze = 0;
  let phoneIsi: React.ReactNode = null, phoneK = 0;
  const sparks: [number, number, number, string][] = [];
  const handHold = () => { const m: [number, number] = [565, 1220]; B.pose.nearT = tg(B, m[0] - 6, m[1]); H.pose.nearT = tg(H, m[0] + 6, m[1] + 4); };

  // ---------------- BABAK 1: BELLA MULA BERMAIN KOTOR ----------------
  if (id === "SH01") { B.face = { eyes: "half", brow: "angry", mouth: "smirk", look: [0.3, 0.2] }; B.pose.head = -3; cam = closeOn(B, mix(2.8, 2.45, eio(k)), 110); vignette = 0.45; }
  if (id === "SH02") { phoneK = eo(prog(lt, 0, 0.45));
    phoneIsi = (<g>
      <rect x={-276} y={-576} width={552} height={1152} fill="#FDE7EF" />
      <rect x={-240} y={-420} width={480} height={640} rx={26} fill="#BFE6FF" />
      <rect x={-240} y={-40} width={480} height={260} fill="#CDEFD2" />
      <g transform="translate(-95,-130) scale(1.05)"><Kepala r={HAZIQ} face={{ eyes: "happy", mouth: "grin", blush: 0.3 }} lw={4} t={T} /></g>
      <g transform="translate(110,-120) scale(-1.0,1.0)"><Kepala r={MIRA} face={{ eyes: "happy", mouth: "grin", blush: 0.5 }} lw={4} t={T} /></g>
      {[[-10, -300], [40, -340]].map(([x, y], i) => <path key={i} d={`M ${x} ${y + 18} C ${x - 30} ${y} ${x - 12} ${y - 22} ${x} ${y - 6} C ${x + 12} ${y - 22} ${x + 30} ${y} ${x} ${y + 18} Z`} fill="#FF4F81" />)}
      <text x={0} y={300} fontFamily="Inter" fontWeight={800} fontSize={40} fill="#5D3550" textAnchor="middle">Haziq & Mira 💕</text>
      <text x={0} y={350} fontFamily="Inter" fontWeight={500} fontSize={28} fill="#8C6A80" textAnchor="middle">Galeri · 2 bulan lalu</text>
      <rect x={-276} y={-576} width={552} height={1152} fill="#6A1B4D" opacity={0.12 * prog(lt, 1.2, 2.2)} />
    </g>); }
  if (id === "SH03") { M.show = true; M.x = mix(1150, 900, eio(k)); M.y = 1430; M.s = 0.72; M.pose = { walk: T * 8, nearT: [86, -120], farT: [64, -112], nearHand: "open", farHand: "open" }; M.face = { eyes: "happy", mouth: "smile" };
    const w = ease(W(1, 6) - 0.3, W(1, 6) + 0.4); B.face = w < 0.5 ? { eyes: "half", brow: "angry", mouth: "smirk", look: [1, 0] } : { eyes: "normal", brow: "sad", mouth: "frown", look: [0.8, 0] };
    cam = { x: mix(560, 640, eio(k)), y: 1070, z: 1.45 }; }
  if (id === "SH04") { const lean = ease(sh.mula, sh.mula + 0.6); B.pose.lean = 14 * lean; H.back = true; H.x = 900; H.y = 1960; H.s = 1.3; H.sit = 0;
    B.face = { talk: tb, eyes: "normal", brow: "sad", mouth: "smile", look: [0.6, 0] }; const hb = hd(B); B.pose.nearT = tg(B, hb[0] + 80, hb[1] + 110); B.pose.nearHand = "open";
    cam = { x: 560, y: 1080, z: 1.6 + 0.12 * eio(k) }; }
  if (id === "SH05") { H.face = { talk: th, eyes: "shock", brow: "up", mouth: "o" }; cam = closeOn(H, mix(2.0, 2.2, eio(k)), 130); }
  if (id === "SH06") { const hb = hd(B); B.pose.nearT = tg(B, hb[0] + 30, hb[1] + 230); B.pose.nearHand = "open"; B.pose.head = 6;
    B.face = { talk: tb, eyes: "sad", brow: "sad", mouth: "frown", look: [0.3, 0.7], blush: 0.3 }; cam = closeOn(B, mix(1.9, 2.15, eio(k)), 140); }
  if (id === "SH07") { const touch = ease(sh.mula + 0.3, sh.mula + 1.0); B.pose.lean = 10; B.pose.nearT = mixT(tg(B, 590, 1236), tg(B, 640, 1140), touch); B.pose.nearHand = "open";
    B.face = { talk: tb, eyes: "normal", brow: "sad", mouth: "smile" }; H.face = { eyes: "half", brow: "angry", mouth: "flat" }; cam = { x: 565, y: 1060, z: mix(1.4, 1.5, eio(k)) }; }

  // ---------------- BABAK 2: FITNAH YANG DIRANCANG ----------------
  if (id === "SH08") { fb = true; B.show = false; H.show = false; M.show = true; M.x = mix(220, 560, k); M.y = 1600; M.flip = 1; M.pose = { walk: T * 8, nearT: [80, -120], farT: [60, -110] };
    M.face = { eyes: "happy", mouth: "grin", talk: 0.3 * Math.abs(Math.sin(T * 6)) }; cam = { x: mix(420, 600, k), y: 1080, z: 1.25 }; }
  if (id === "SH09") { B.face = { talk: tb, eyes: "half", brow: "sad", mouth: "frown", look: [0.6, 0.3] }; B.pose.lean = 8; cam = closeOn(B, mix(2.0, 2.3, eio(k)), 130); }
  if (id === "SH10") { const g = ease(sh.mula, sh.mula + 0.5); H.pose.nearT = mixT(tg(H, 540, 1236), tg(H, H.x - 120, 1080), g); H.pose.nearHand = "telefon"; H.face = { eyes: "half", brow: "angry", mouth: "frown", look: [0, 0.6] };
    cam = closeOn(H, mix(1.8, 2.0, eio(k)), 170); }
  if (id === "SH11") { H.pose.nearT = tg(H, H.x - 120, 1080); H.pose.nearHand = "telefon"; H.face = { talk: th, eyes: "half", brow: "sad", mouth: "flat", look: [-0.8, 0] }; cam = closeOn(H, 2.1, 140); }
  if (id === "SH12") { B.face = { talk: tb, eyes: "normal", brow: "up", mouth: "smile", blush: 0.6, look: [0.7, -0.1] }; const hb = hd(B);
    sparks.push([hb[0] + 150, hb[1] - 120, (T * 0.9) % 1, "#FFFFFF"], [hb[0] - 140, hb[1] - 60, (T * 0.9 + 0.5) % 1, "#FFD1E3"]); cam = closeOn(B, mix(2.1, 2.3, eio(k)), 140); }
  if (id === "SH13") { const smug = ease(W(10, 6) - 0.1, W(10, 6) + 0.3) * (1 - ease(sh.tamat - 0.5, sh.tamat - 0.1));
    B.pose.head = mix(8, 0, smug); B.face = smug > 0.5 ? { talk: tb, eyes: "half", brow: "angry", mouth: "smirk", look: [-0.4, 0.2] } : { talk: tb, eyes: "sad", brow: "sad", mouth: "frown", look: [0.2, 0.8] };
    H.pose.nearT = tg(H, H.x - 120, 1100); H.pose.nearHand = "telefon"; H.face = { eyes: "half", brow: "angry", mouth: "flat", look: [0, 0.8] }; H.pose.head = 8;
    cam = { x: 545, y: 1060, z: 1.5 + 0.25 * smug }; }

  // ---------------- BABAK 3: MIRA DIPERSALAHKAN ----------------
  const B3 = ["SH14", "SH15", "SH16", "SH17", "SH18", "SH19", "SH20"].includes(id);
  if (B3) { M.show = true; H.face = { talk: th, eyes: "half", brow: "angry", mouth: "frown" }; H.pose.head = -3; }
  if (id === "SH14") { const arr = eo(prog(lt, 0, 0.7)); M.x = mix(1200, 980, arr); M.pose = { walk: arr < 1 ? T * 9 : 0, nearT: [86, -120], farT: [64, -112], nearHand: "open", farHand: "open" };
    const conf = ease(sh.mula + 0.8, sh.mula + 1.3); M.face = conf < 0.5 ? { talk: tm, eyes: "happy", mouth: "smile", blush: 0.4 } : { talk: tm, eyes: "normal", brow: "sad", mouth: "frown" };
    cam = { x: mix(900, 850, eio(k)), y: 1060, z: 1.45 }; }
  if (id === "SH15") { H.face = { talk: th, eyes: "angry", brow: "angry", mouth: "frown", vein: 0.6 }; H.pose.lean = -4; cam = closeOn(H, mix(1.9, 2.15, eio(k)), 140); shake = 2; }
  if (id === "SH16") { const ap = W(13, 0), z = eo(prog(T, ap - 0.08, ap + 0.12)); laju = T < ap + 0.6 ? 1 : 0;
    M.face = { talk: tm, eyes: T < ap + 0.6 ? "shock" : "sad", brow: T < ap + 0.6 ? "up" : "angry", tears: prog(T, ap + 0.4, ap + 1.4) * 0.6 }; M.pose = { nearT: [70, -170], nearHand: "open", farT: [60, -110] };
    cam = closeOn(M, mix(1.7, 2.6, z) * (1 + 0.06 * hit(ap)), 140); shake = hit(ap, 0.4) * 12; }
  if (id === "SH17") { const st = ease(sh.mula, sh.mula + 0.45); B.sit = 1 - st; B.x = mix(430, 760, st); B.flip = 1; B.pose = { near: [mix(20, 110, st), mix(20, 40, st)], far: [mix(20, 90, st), 30], nearHand: "open", farHand: "open" };
    B.face = { talk: tb, eyes: "normal", brow: "sad", mouth: "frown", look: [0.6, 0] }; M.x = 1010; cam = { x: 840, y: 1060, z: 1.45 }; }
  if (id === "SH18") { B.sit = 0; B.x = 760; B.flip = 1; B.pose = { near: [100, 50 + Math.sin(T * 3) * 10], nearHand: "open", far: [40, 40] }; B.face = { talk: tb, eyes: "normal", brow: "sad", mouth: "frown", look: [0.7, 0] };
    M.x = 1010; M.face = { eyes: "sad", brow: "angry", mouth: "frown", tears: 0.7 }; cam = { x: mix(780, 820, eio(k)), y: 1060, z: 1.35 }; }
  if (id === "SH19") { B.sit = 0; B.x = 760; M.x = 1010; M.pose = { near: [100, 20], nearHand: "fist", farT: [60, -110] }; M.face = { talk: tm, eyes: "angry", brow: "angry", mouth: "frown", tears: 1, vein: 0.5 };
    cam = closeOn(M, mix(2.0, 2.3, eio(k)), 140); shake = 3 + tm * 5; tint = "rgba(180,40,60,.12)"; }
  if (id === "SH20") { B.sit = 0; B.x = 760; M.x = 1010; const sm = ease(sh.mula + 0.55, sh.mula + 0.85) * (1 - ease(sh.tamat - 0.45, sh.tamat - 0.15));
    B.face = sm > 0.5 ? { eyes: "half", brow: "angry", mouth: "smirk", look: [-0.5, 0.2] } : { eyes: "sad", brow: "sad", mouth: "frown", look: [0.5, 0] };
    cam = closeOn(B, mix(2.2, 2.6, sm), 130); flash = hit(sh.mula + 0.55, 0.15) * 0.4; vignette = 0.3 + 0.3 * sm; }

  // ---------------- BABAK 4: TOPENG BELLA HAMPIR TERBUKA ----------------
  if (id === "SH21") { B.pose.lean = 10; B.face = { talk: tb, eyes: "normal", brow: "sad", mouth: "smile", blush: 0.4, look: [0.6, 0] }; H.face = { eyes: "half", brow: "sad", mouth: "flat", look: [0, 0.6] }; H.pose.head = 6;
    cam = { x: 560, y: 1060, z: mix(1.45, 1.6, eio(k)) }; }
  if (id === "SH22") { const hold = ease(sh.mula + 0.1, sh.mula + 1.2); B.pose.lean = 10; handHold(); if (hold < 1) B.pose.nearT = mixT(tg(B, 590, 1236), B.pose.nearT as [number, number], hold);
    B.face = { talk: tb, eyes: "happy", mouth: "smile", blush: 0.7 }; H.face = { eyes: "normal", brow: "sad", mouth: "smile", blush: 0.2 };
    cam = { x: 565, y: mix(1180, 1110, eio(k)), z: mix(2.0, 1.7, eio(k)) }; }
  if (id === "SH23") { handHold(); B.face = { eyes: "happy", mouth: "smile", blush: 0.6 }; H.face = { talk: th, eyes: "half", brow: "sad", mouth: "smile", look: [-0.6, 0] }; cam = closeOn(H, 1.9, 150); }
  if (id === "SH24") { handHold(); B.face = { eyes: "happy", mouth: "smile", blush: 0.6 }; H.face = { eyes: "normal", mouth: "smile" }; A.show = true;
    A.pose = { nearT: [130, -200], nearHand: "telefon" }; A.face = { eyes: "half", brow: "flat", mouth: "flat", look: [0.5, 0.2] };
    cam = { x: mix(565, 700, eio(k)), y: mix(1060, 1180, eio(k)), z: mix(1.5, 0.95, eio(k)) }; malap = 0.15; }
  if (id === "SH25") { A.show = true; A.x = 640; A.y = G + 20; A.s = 1.05; B.show = false; H.show = false; A.pose = { nearT: [130, -200], nearHand: "telefon" };
    const r = ease(W(21, 2) - 0.2, W(21, 2) + 0.3); A.face = { eyes: r > 0.5 ? "shock" : "half", brow: r > 0.5 ? "up" : "angry", mouth: r > 0.5 ? "o" : "flat", look: [0.5, 0.1] }; cam = closeOn(A, mix(1.9, 2.15, eio(k)), 150); malap = 0.2; vignette = 0.45; }
  if (id === "SH26") { phoneK = eo(prog(lt, 0, 0.45)); const play = prog(lt, 0.6, d);
    phoneIsi = (<g>
      <rect x={-276} y={-576} width={552} height={1152} fill="#000" />
      <g transform="translate(0,-60)">
        <defs><filter id="kaburV" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter></defs>
        <rect x={-276} y={-360} width={552} height={620} fill="#3A2C25" />
        <g filter="url(#kaburV)"><rect x={-276} y={-360} width={552} height={620} fill="#6D5040" /><g transform="translate(-40,250) scale(0.62)"><Orang r={BELLA} x={0} y={0} flip={1} t={T} pose={{ nearT: [140, -260], nearHand: "telefon", lean: 8 }} face={{ eyes: "half", mouth: "smirk" }} /></g>
          <rect x={60} y={-120} width={150} height={240} rx={18} fill="#1B1B22" /></g>
        <rect x={-276} y={-360} width={552} height={620} fill="#000" opacity={0.25} />
        <rect x={20} y={-200} width={240} height={300} fill="#000" opacity={0.85} /><text x={140} y={-40} fontFamily="Anton" fontSize={64} fill="#FF1744" textAnchor="middle">??</text>
        <circle cx={0} cy={-40} r={60} fill="#FFFFFF" opacity={0.85 * (1 - play)} /><path d="M -18 -72 L 30 -40 L -18 -8 Z" fill="#111" opacity={1 - play} />
        <circle cx={-230} cy={-320} r={10} fill="#FF1744" opacity={0.5 + 0.5 * Math.sin(T * 8)} /><text x={-210} y={-310} fontFamily="Inter" fontWeight={800} fontSize={26} fill="#FFFFFF">REC</text>
      </g>
      <rect x={-240} y={300} width={480} height={8} rx={4} fill="#555" /><rect x={-240} y={300} width={480 * (0.18 + play * 0.1)} height={8} rx={4} fill="#FF1744" />
      <text x={-240} y={350} fontFamily="Inter" fontWeight={600} fontSize={26} fill="#BBB">00:{String(9 + Math.floor(play * 4)).padStart(2, "0")} / 00:47</text>
      <text x={0} y={430} fontFamily="Inter" fontWeight={800} fontSize={34} fill="#FFFFFF" textAnchor="middle">VID_malam_tadi.mp4</text>
    </g>); }
  if (id === "SH27") { A.show = true; A.x = 640; A.y = G + 20; A.s = 1.05; B.show = false; H.show = false; const up = ease(sh.mula, sh.mula + 0.5);
    A.pose = { nearT: mixT([140, -120], [130, -200], 1 - up), nearHand: "telefon", head: mix(10, -2, up) }; A.face = { talk: ta, eyes: "angry", brow: "angry", mouth: "frown", look: [-0.3, -0.1] };
    cam = closeOn(A, mix(1.9, 2.4, eio(k)), 140); malap = 0.25; vignette = 0.55; shake = 1.5; }
  if (id === "SH28") { B.face = { eyes: "happy", mouth: "smile", blush: 0.5 }; H.show = false; cam = closeOn(B, 2.5, 120); freeze = Treal >= FREEZE ? 1 : 0; flash = freeze ? Math.max(0, 1 - (Treal - FREEZE) / 0.25) * 0.8 : 0; vignette = 0.6; }

  // ---- lukis ----
  const sx = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sy = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const settle = 0.97 + 0.03 * eo(prog(lt, 0, 0.6)); // kamera "mendarat" licin setiap syot
  const C: Cam = { x: cam.x + sx / cam.z, y: cam.y + sy / cam.z, z: cam.z * settle };
  const dof = Math.max(0, C.z - 1.1), lw = 3.6 / C.z;
  const all = [B, H, M, A].filter((c) => c.show);
  const draw = (c: Ch, i: number) => <Orang key={i} r={c.r} x={c.x} y={c.y} s={c.s} flip={c.flip} t={T} phase={c.phase} pose={{ ...c.pose, sit: c.sit }} face={c.face} belakang={c.back} />;
  const kafe = !fb && !laju;
  const seated = B.sit > 0.5 || H.sit > 0.5 || id === "SH24";
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#1A1220", filter: fb ? "saturate(0.45) contrast(1.05) blur(1.4px)" : freeze ? "saturate(0.25) contrast(1.25)" : undefined }}>
      {laju ? <GarisLaju t={T} c1="#4A148C" c2="#FF8A80" cx={540} cy={760} />
        : fb ? <Lay cam={C} p={0.5} blur={1.5}><LaluanKampus t={T} /></Lay>
        : <Lay cam={C} p={0.4} blur={0.8 + dof * 3.2}><KafeUni t={T} malap={malap} /></Lay>}
      <Lay cam={C} p={1}>
        {kafe && <><rect x={-1400} y={1330} width={4000} height={2400} fill="#C99A6B" />
          {[...Array(26)].map((_, i) => <rect key={i} x={-1400} y={1330 + i * i * 6 + i * 22} width={4000} height={4} fill="#A87B4F" />)}
          {seated && <><Kerusi x={430} y={G} c="#8D6E63" /><Kerusi x={700} y={G} flip={-1} c="#8D6E63" /></>}
          {!seated && B3 && <><Kerusi x={430} y={G} c="#8D6E63" /><Kerusi x={700} y={G} flip={-1} c="#8D6E63" /></>}
          <MejaKafe x={565} y={G} lw={lw} /></>}
        {fb && <Orang r={RAKAN} x={mix(60, 400, k)} y={1610} s={1} flip={1} t={T} phase={0.4} pose={{ walk: T * 8, nearT: [90, -140], farT: [70, -120] }} face={{ eyes: "happy", mouth: "grin", talk: 0.3 * Math.abs(Math.sin(T * 7 + 1)) }} />}
        {all.filter((c) => c !== A).map(draw)}
        {A.show && draw(A, 9)}
        {sparks.map(([x, y, q, c], i) => <Percikan key={i} x={x} y={y} k={q} c={c} R={46} />)}
      </Lay>
      {kafe && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[...Array(5)].map((_, i) => <path key={i} d={`M ${-100 + i * 260} -40 L ${10 + i * 260} -40 L ${380 + i * 260} 1920 L ${180 + i * 260} 1920 Z`} fill="#FFF8E1" opacity={(malap ? 0.03 : 0.07) * (0.6 + 0.4 * Math.sin(T * 0.8 + i))} />)}
      </svg>}
      {fb && <><div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(0,0,0,0) 45%, rgba(120,0,40,.55) 100%)" }} />
        <div style={{ position: "absolute", top: 260, left: 0, width: 1080, textAlign: "center" }}><span style={{ background: "rgba(0,0,0,.6)", color: "#FFD1E3", fontFamily: "Anton", fontSize: 50, padding: "8px 28px", borderRadius: 14, letterSpacing: 2 }}>IMBAS KEMBALI · VERSI BELLA 👀</span></div></>}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 55%, rgba(10,4,20,${vignette}) 100%)` }} />
      {freeze ? <div style={{ position: "absolute", inset: 30, border: "10px solid rgba(255,255,255,.85)", boxShadow: "0 0 0 2000px rgba(0,0,0,.25)" }} /> : null}
      {flash > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${flash})` }} />}
      {phoneIsi && <TelefonSkrin k={phoneK} t={T} isi={phoneIsi} tangan={id === "SH26" ? AMIR.skin : BELLA.skin} />}
    </AbsoluteFill>
  );
};
