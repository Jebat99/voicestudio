// EP013 — Siri "Dia Bukan Macam Perempuan Lain", Episod 1: Aku Bukan Macam Perempuan Lain (2D ANIME CEL-SHADE).
// Masa aksi diikat kepada kata[].mula (W(baris, perkataan)) yang diukur oleh alat/selaras_kata.py.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Muka, Orang, Pose, Rupa, Zoom, clamp, eio, eo, headAt, mix, prog, toLocal } from "./kit";
import { GarisLaju, KafeUni, Kerusi, MejaKafe, Percikan, TelefonMesej } from "./latar";

export const BELLA: Rupa = { skin: "#F1C6A5", shirt: "#F8BBD0", lengan: "kembung", pants: "#7FA1D6", shoe: "#FFFFFF", hair: "#3B2219", style: "panjang", mata: "#8D5524", bulumata: true, badan: "p" };
export const MIRA: Rupa = { skin: "#EBC3A0", shirt: "#F5F0E6", jaket: "#9FA8DA", skirt: "#3F51B5", pants: "#3F51B5", shoe: "#5D4037", hair: "#2B1D16", style: "tudung", tudung: "#B39DDB", mata: "#5D4037", bulumata: true, badan: "p" };
export const HAZIQ: Rupa = { skin: "#D9A273", shirt: "#FFFFFF", jaket: "#4A78B0", pants: "#2E3440", shoe: "#FAFAFA", hair: "#1A1210", style: "anime", mata: "#4E342E", badan: "l" };
const KAWAN1: Rupa = { skin: "#C98B5E", shirt: "#263238", pants: "#37474F", shoe: "#FAFAFA", hair: "#1C1714", style: "cap", cap: "#E53935", mata: "#3E2723" };
const KAWAN2: Rupa = { skin: "#E0A37A", shirt: "#43A047", lengan: "panjang", pants: "#5D4037", shoe: "#FAFAFA", hair: "#5D4037", style: "anime", mata: "#3E2723" };
const GADIS: Rupa = { skin: "#EDBE98", shirt: "#FFE082", lengan: "panjang", pants: "#795548", skirt: "#795548", shoe: "#5D4037", hair: "#1C1714", style: "tudung", tudung: "#F48FB1", mata: "#4E342E", bulumata: true };
const G = 1560;

type Ch = { r: Rupa; x: number; y: number; s: number; flip: 1 | -1; sit: number; pose: Pose; face: Muka; phase: number; show: boolean; back?: boolean };
type Cam = { x: number; y: number; z: number };

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

export const EP013Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const subs = data.sari_kata as any[];
  const W = (li: number, wi = 0) => subs[li].kata[wi].mula;
  const tb = talk("B", T), th = talk("H", T), tm = talk("M", T);
  const hit = (t0: number, len = 0.35) => (T >= t0 && T < t0 + len ? 1 - (T - t0) / len : 0);

  const B: Ch = { r: BELLA, x: 400, y: G, s: 1, flip: 1, sit: 1, pose: {}, face: { talk: tb, mouth: "smile" }, phase: 0, show: true };
  const H: Ch = { r: HAZIQ, x: 720, y: G, s: 1, flip: -1, sit: 1, pose: {}, face: { talk: th, mouth: "smile" }, phase: 1.3, show: true };
  const M: Ch = { r: MIRA, x: 990, y: G + 20, s: 1.02, flip: -1, sit: 0, pose: {}, face: { talk: tm, mouth: "smile" }, phase: 2.1, show: false };
  const K1: Ch = { r: KAWAN1, x: 175, y: 1480, s: 0.88, flip: 1, sit: 1, pose: {}, face: { eyes: "happy", mouth: "grin" }, phase: 0.7, show: true };
  const K2: Ch = { r: KAWAN2, x: 945, y: 1480, s: 0.88, flip: -1, sit: 1, pose: {}, face: { eyes: "happy", mouth: "grin" }, phase: 2.6, show: true };
  const tg = (c: Ch, wx: number, wy: number) => toLocal(c.x, c.y, c.s, c.flip, c.sit, wx, wy);
  const hd = (c: Ch) => headAt(c.x, c.y, c.s, c.flip, c.sit, c.pose.lean || 0);
  const closeOn = (c: Ch, z = 2.1, dy = 120) => { const h = hd(c); return { x: h[0] + 30 * c.flip, y: h[1] + dy, z }; };
  const restTable = (c: Ch) => { c.pose.nearT = tg(c, c.x + c.flip * 160, 1236); c.pose.farT = tg(c, c.x + c.flip * 120, 1242); };
  const hairPlay = (c: Ch) => { const h = hd(c); c.pose.nearT = tg(c, h[0] + 92 * c.flip, h[1] + 40 + Math.sin(T * 4) * 18); c.pose.nearHand = "open"; };
  const crossArms = (c: Ch) => { c.pose.nearT = [-24, -128]; c.pose.farT = [70, -120]; };
  const laugh = (c: Ch) => { const h = hd(c); c.pose.nearT = tg(c, h[0] + 96 * c.flip, h[1] + 96); c.pose.nearHand = "open"; c.face = { ...c.face, eyes: "happy", mouth: "grin", blush: 0.5 }; c.pose.bob = Math.abs(Math.sin(T * 14)) * 4; };
  [B, H, K1, K2].forEach(restTable);

  let cam: Cam = { x: 540, y: 1000, z: 1 }, shake = 0, malap = 0, tint = "", laju = 0, vignette = 0.25, chairB = 400, girl = false;
  let phone: { k: number; n: number } | null = null, hearts = 0;
  const sparks: [number, number, number, string][] = [];

  // ---------------- BABAK 1 ----------------
  if (id === "SH01") { laugh(B); laugh(K1); laugh(K2); H.face = { eyes: "happy", mouth: "grin" }; cam = closeOn(B, mix(2.7, 2.3, eio(k)), 110); }
  if (id === "SH02") { hairPlay(B); B.face = { talk: tb, eyes: "half", brow: "up", mouth: "smirk", blush: 0.3 }; cam = closeOn(B, mix(1.7, 2.35, eio(k)), 140); }
  if (id === "SH03") { const scoot = eo(prog(T, W(4, 5) - 0.4, W(4, 5) + 0.2)); B.x = mix(400, 450, scoot); chairB = B.x; restTable(B); hairPlay(B);
    B.face = { talk: tb, eyes: "happy", mouth: "grin", blush: 0.5 }; K1.face = { eyes: "happy", mouth: "grin", talk: 0.3 * Math.abs(Math.sin(T * 9)) }; K2.face = K1.face; H.face = { eyes: "normal", mouth: "smile", blush: 0.3 };
    cam = { x: 560, y: 1080, z: mix(1.05, 1.15, eio(k)) }; }
  if (id === "SH04") { B.x = 450; chairB = 450; restTable(B); H.face = { talk: th, eyes: "normal", brow: "up", mouth: "smile" }; cam = closeOn(H, 2.1, 120); }
  if (id === "SH05") { B.x = 450; chairB = 450; girl = true; const glance = T >= W(6, 9) - 0.2;
    B.pose.near = [70, 60 + Math.sin(T * 5) * 14]; B.pose.nearHand = "open"; B.pose.nearT = undefined;
    B.face = glance ? { talk: tb, eyes: "half", brow: "flat", mouth: "smirk", look: [-1, 0.2] } : { talk: tb, eyes: "normal", brow: "up", mouth: "smile" };
    if (glance) B.pose.head = -5; cam = glance ? { x: mix(420, 250, eo(prog(T, W(6, 9) - 0.2, W(6, 9) + 0.4))), y: 1090, z: 1.6 } : closeOn(B, 1.9, 150); }

  // ---------------- BABAK 2 ----------------
  const B2 = ["SH06", "SH07", "SH08", "SH09", "SH10", "SH11", "SH12"].includes(id);
  if (B2 || ["SH13", "SH14", "SH15", "SH16", "SH17", "SH18"].includes(id)) { B.x = 450; chairB = 450; restTable(B); M.show = true; }
  if (id === "SH06") { const turn = W(7, 0) - 0.05;
    const wk = eo(prog(lt, 0, 0.8)); M.x = mix(1250, 990, wk); M.pose = { walk: wk < 1 ? T * 9 : 0, nearT: [86, -120], farT: [64, -112], nearHand: "open", farHand: "open" };
    M.face = { talk: tm, eyes: "happy", mouth: "smile", blush: 0.3 }; cam = { x: mix(900, 860, wk), y: 1060, z: 1.45 }; void turn; }
  if (id === "SH07") { const lk = prog(lt, 0.2, 1.4); B.face = { talk: tb, eyes: "half", brow: "flat", mouth: "flat", look: [0.6, mix(-0.7, 0.8, Math.sin(lk * Math.PI))] }; B.pose.lean = -6;
    cam = closeOn(B, 1.85, 150); }
  if (id === "SH08") { B.pose.near = [80, 70 + Math.sin(T * 6) * 20]; B.pose.nearHand = "open"; B.pose.nearT = undefined; B.face = { talk: tb, eyes: "half", brow: "up", mouth: "smirk" };
    M.face = { eyes: "shock", brow: "sad", mouth: "flat" }; cam = { x: 640, y: 1060, z: 1.35 }; }
  if (id === "SH09") { const h = hd(M); M.pose = { nearT: tg(M, h[0] - 40, h[1] + 260), nearHand: "fist", head: 10 }; M.face = { talk: tm, eyes: "sad", brow: "sad", mouth: "frown", look: [0, 0.8] }; cam = closeOn(M, 2.0, 150); }
  if (id === "SH10") { B.pose.lean = 10; B.face = { talk: tb, eyes: "happy", brow: "up", mouth: "smile", blush: 0.7 }; H.face = { eyes: "normal", brow: "up", mouth: "smile", sweat: 0.6, blush: 0.2 }; hearts = 1;
    cam = { x: 580, y: 1060, z: 1.5 }; }
  if (id === "SH11") { B.pose.lean = 10; hairPlay(B); B.face = { talk: tb, eyes: "normal", brow: "up", mouth: "smile", blush: 0.6 }; H.face = { eyes: "happy", mouth: "smile" }; cam = { x: 580, y: 1060, z: 1.5 + 0.1 * k }; }
  if (id === "SH12") { M.face = { eyes: "sad", brow: "sad", mouth: "frown", tears: 0.4, look: [-0.3, 0.3] }; cam = closeOn(M, 2.2, 150); tint = "rgba(70,90,170,.16)"; }

  // ---------------- BABAK 3 ----------------
  if (id === "SH13") { B.back = true; B.x = 270; B.y = 2120; B.s = 1.55; B.sit = 0; M.x = 760; M.face = { talk: tm, eyes: "normal", brow: "angry", mouth: "flat" }; M.pose = { farT: [60, -110], farHand: "fist" };
    H.show = false; K1.show = false; K2.show = false; cam = { x: 600, y: 1060, z: 1.25 + 0.06 * k }; tint = "rgba(60,70,140,.10)"; }
  if (id === "SH14") { crossArms(B); B.pose.lean = -10; B.face = { talk: tb, eyes: "half", brow: "up", mouth: "smirk" }; cam = closeOn(B, 1.65, 170); }
  if (id === "SH15") { const ins = W(16, 2); crossArms(B); B.pose.lean = -6; B.face = { talk: tb, eyes: "half", brow: "angry", mouth: "smirk" };
    const z = eo(prog(T, ins - 0.1, ins + 0.15)); laju = T >= ins - 0.1 ? 1 : 0; cam = closeOn(B, mix(1.7, 2.7, z) * (1 + 0.08 * hit(ins)), 100); shake = hit(ins, 0.4) * 12; }
  if (id === "SH16") { const up = eo(prog(lt, 0, 0.35)); H.sit = 1 - up; H.pose = { near: [mix(20, 140, up), mix(20, 40, up)], far: [mix(20, 150, up), 20], nearHand: "open", farHand: "open" };
    H.face = { talk: th, eyes: "normal", brow: "sad", mouth: "frown", sweat: 1 }; M.x = 960; cam = { x: 640, y: 1040, z: 1.25 }; }
  if (id === "SH17") { const h = hd(B); B.pose = { nearT: tg(B, h[0] + 40, h[1] + 220), nearHand: "open", farT: tg(B, B.x + 120, 1242) }; B.face = { talk: tb, eyes: "sad", brow: "sad", mouth: "frown", tears: 0.35, blush: 0.4 };
    [[-130, -120], [140, -90]].forEach(([ox, oy], i) => sparks.push([h[0] + ox, h[1] + oy, (lt * 0.9 + i * 0.4) % 1, "#FFFFFF"])); cam = closeOn(B, 1.9, 150); }
  if (id === "SH18") { M.face = { eyes: "sad", brow: "sad", mouth: "frown", tears: 0.6, look: [0.6, 0] }; M.flip = -1; cam = closeOn(M, 2.0, 150); tint = "rgba(70,90,170,.18)"; }

  // ---------------- BABAK 4 ----------------
  if (id === "SH19") { B.back = true; B.sit = 0; B.x = 540; B.y = mix(1780, 1420, eio(k)); B.s = mix(1.15, 0.78, eio(k)); B.pose = { walk: T * 8, farHand: "begtangan", far: [6, 6] };
    H.show = false; K1.show = false; K2.show = false; cam = { x: 540, y: 1000, z: 1.05 }; malap = 0.15; vignette = 0.45; }
  const luar = ["SH20", "SH21", "SH22", "SH23"].includes(id);
  if (luar) { B.sit = 0; B.x = 520; B.flip = 1; H.show = false; K1.show = false; K2.show = false; malap = 0.32; vignette = 0.55; B.pose = { farHand: "begtangan", far: [6, 6] }; }
  if (id === "SH20") { B.face = { talk: tb * 0.6, eyes: "half", brow: "flat", mouth: "smirk", look: [-0.6, 0.1] }; B.pose.head = -4; cam = closeOn(B, mix(2.0, 2.4, eio(k)), 130); }
  if (id === "SH21") { const ting = sh.mula + 0.05; phone = { k: eo(prog(T, ting, ting + 0.35)), n: eo(prog(T, ting + 0.2, ting + 0.5)) }; shake = hit(ting, 0.3) * 8; cam = closeOn(B, 2.2, 130); }
  if (id === "SH22") { const sm = eo(prog(lt, 0.3, 1.2)); B.pose.nearT = [130, -235]; B.pose.nearHand = "telefon"; B.face = { eyes: sm > 0.5 ? "half" : "normal", brow: sm > 0.5 ? "angry" : "flat", mouth: sm > 0.5 ? "smirk" : "smile", look: [0.4, 0.5] };
    cam = closeOn(B, mix(1.9, 2.6, eio(k)), 120); }
  if (id === "SH23") { B.pose.nearT = [130, -235]; B.pose.nearHand = "telefon"; B.face = { talk: tb, eyes: "half", brow: "angry", mouth: "smirk" }; cam = closeOn(B, 2.4, 120); }
  if (id === "SH24") { M.show = true; M.back = false; M.x = 760; M.y = 1400; M.s = 0.72; M.flip = -1; M.face = { eyes: "half", brow: "angry", mouth: "flat", look: [0.2, 0] }; M.pose = { farT: [60, -110], nearT: [86, -120] };
    B.show = false; H.show = false; K1.show = false; K2.show = false; malap = 0.45; vignette = 0.7; cam = { x: 760, y: mix(1080, 1060, k), z: mix(1.6, 1.9, eio(k)) }; }

  // ---- lukis ----
  const sx = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sy = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const C: Cam = { x: cam.x + sx / cam.z, y: cam.y + sy / cam.z, z: cam.z };
  const dof = Math.max(0, C.z - 1.1), lw = 3.6 / C.z;
  const all = [K1, K2, B, H, M].filter((c) => c.show);
  const back = all.filter((c) => c === K1 || c === K2), front = all.filter((c) => c !== K1 && c !== K2);
  const draw = (c: Ch, i: number) => <Orang key={i} r={c.r} x={c.x} y={c.y} s={c.s} flip={c.flip} t={T} phase={c.phase} pose={{ ...c.pose, sit: c.sit }} face={c.face} belakang={c.back} />;
  const hB = hd(B);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#1A1220" }}>
      {laju ? <GarisLaju t={T} c1="#6A1B9A" c2="#FF80AB" cx={540} cy={760} />
        : <Lay cam={C} p={0.4} blur={0.8 + dof * 3.2}><KafeUni t={T} malap={malap} /></Lay>}
      <Lay cam={C} p={1}>
        {!laju && <>
          <rect x={-1400} y={1330} width={4000} height={2400} fill="#C99A6B" />
          {[...Array(26)].map((_, i) => <rect key={i} x={-1400} y={1330 + i * i * 6 + i * 22} width={4000} height={4} fill="#A87B4F" />)}
          {girl && <><Orang r={GADIS} x={-120} y={1440} s={0.8} flip={1} t={T} phase={3.3} pose={{ sit: 1, nearT: [150, -60], farT: [120, -50] }} face={{ eyes: "normal", mouth: "flat", look: [0.6, 0] }} /></>}
          {back.map(draw)}
          {id !== "SH13" && !luar && id !== "SH19" && id !== "SH24" && <><Kerusi x={chairB} y={G} c="#8D6E63" /><Kerusi x={720} y={G} flip={-1} c="#8D6E63" /><MejaKafe x={585} y={G} lw={lw} /></>}
          {id === "SH19" && <MejaKafe x={160} y={G} lw={lw} />}
        </>}
        {front.map(draw)}
        {hearts > 0 && [0, 1, 2].map((i) => { const ph = (T * 0.7 + i * 0.33) % 1, x = hB[0] + 60 + i * 50 + Math.sin(T * 3 + i) * 20, y = hB[1] - 120 - ph * 200, z = 16 + (i % 2) * 8;
          return <path key={i} d={`M ${x} ${y + z} C ${x - z * 1.6} ${y} ${x - z * 0.6} ${y - z * 1.1} ${x} ${y - z * 0.3} C ${x + z * 0.6} ${y - z * 1.1} ${x + z * 1.6} ${y} ${x} ${y + z} Z`} fill="#FF4F81" opacity={1 - ph} />; })}
        {sparks.map(([x, y, q, c], i) => <Percikan key={i} x={x} y={y} k={q} c={c} R={50} />)}
      </Lay>
      {!laju && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        {[...Array(5)].map((_, i) => <path key={i} d={`M ${-100 + i * 260} -40 L ${10 + i * 260} -40 L ${380 + i * 260} 1920 L ${180 + i * 260} 1920 Z`} fill="#FFF8E1" opacity={(luar || id === "SH24" ? 0.02 : 0.07) * (0.6 + 0.4 * Math.sin(T * 0.8 + i))} />)}
      </svg>}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 45%, rgba(0,0,0,0) 55%, rgba(10,4,20,${vignette}) 100%)` }} />
      {phone && <TelefonMesej k={phone.k} n={phone.n} t={T} dari="Haziq 💙" mesej={["Jangan bagitahu Mira", "apa yang jadi", "malam tadi."]} />}
    </AbsoluteFill>
  );
};
