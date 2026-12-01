// EP009 — POV: Kau Orang Selangor (2D flat). Kamera 2D berlapis (paralaks + kedalaman medan),
// watak vektor & koreografi per syot dipacu masa suara.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Muka, OL, Orang, Pose, Rupa, Zoom, back, clamp, eio, eo, headAt, mix, prog, toLocal } from "./kit";
import { AwanHitam, Bau, Debu, GarisLaju, Jalan, Jiran, Kanvas, Kerusi, Kilat, Konfeti, Langit, Lantai, Meja, Percikan, RotiCanai, RumahTeres, Sinaran, Skyline, TehTarik, Awan, Pokok } from "./latar";

const A_R: Rupa = { skin: "#E3A77E", shirt: "#1F1F26", pants: "#2F5597", shoe: "#F4F4F2", hair: "#1C1714", style: "cap", cap: "#D32F2F", chain: true };
const B_R: Rupa = { skin: "#C98B5E", shirt: "#FFD23F", shirt2: "#E53935", jersey: true, pants: "#3E3E48", shoe: "#F4F4F2", hair: "#1C1714", style: "messy" };
const PAKCIK: Rupa = { skin: "#D9A57E", shirt: "#4F8FD6", pants: "#5D4037", shoe: "#3E2723", hair: "#BDBDBD", style: "kopiah", misai: true };
const MAKCIK: Rupa = { skin: "#E7B48F", shirt: "#F48FB1", pants: "#6A4C93", shoe: "#5D4037", hair: "#1C1714", style: "tudung", tudung: "#7E57C2" };
const BUDAK: Rupa = { skin: "#E7B48F", shirt: "#59B36A", pants: "#2F2F3A", shoe: "#F4F4F2", hair: "#1C1714", style: "spiky" };
const AKAK: Rupa = { ...MAKCIK, tudung: "#F06292", skin: "#EDBE98" };
const G = 1560;

type Ch = { r: Rupa; x: number; y: number; s: number; flip: 1 | -1; sit: number; pose: Pose; face: Muka; phase: number };
type Cam = { x: number; y: number; z: number };

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

// Tangan besar untuk syot sisipan "salam petik" (koordinat skrin).
const TanganBesar: React.FC<{ x: number; y: number; flip: number; skin: string; sleeve: string; crooked?: boolean; snap: number; t: number }> = ({ x, y, flip, skin, sleeve, crooked, snap, t }) => {
  const lw = 7, cap = (pts: number[][], w: number, c: string) => { const d = "M" + pts.map((p) => p.join(" ")).join(" L"); return <><path d={d} stroke={OL} strokeWidth={w + lw * 2} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>; };
  const wob = crooked ? Math.sin(t * 30) * 6 * snap : 0;
  return (<g transform={`translate(${x},${y}) scale(${flip},1)`}>
    {cap([[-330, 560], [-40, 90]], 150, skin)}
    {cap([[-380, 640], [-250, 430]], 190, sleeve)}
    {/* jari tengah */}
    {crooked ? cap([[30, -30], [70, -110], [40 + wob, -150], [90 + wob, -200]], 44, skin) : cap([[30, -30], [70 + snap * 10, -150 + snap * 60]], 44, skin)}
    {crooked && <g transform={`translate(${62 + wob},-128) rotate(-30)`}><rect x={-34} y={-14} width={68} height={28} rx={10} fill="#F3D1A6" stroke={OL} strokeWidth={5} /><circle cx={-8} cy={0} r={3} fill="#C49A6C" /><circle cx={8} cy={0} r={3} fill="#C49A6C" /></g>}
    <ellipse cx={0} cy={0} rx={100} ry={92} fill={skin} stroke={OL} strokeWidth={lw} />
    {[-50, -10, 30].map((o, i) => <path key={i} d={`M ${o + 20} 60 Q ${o + 44} 74 ${o + 60} 56`} stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />)}
    {/* ibu jari */}
    {cap([[-40, -40], [40 - snap * 10, -110 + snap * 20]], 50, skin)}
  </g>);
};

export const EP009Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const kk = data.kata_kunci, doT: number[] = data.do_times;
  const ta = talk("A", T), tb = talk("B", T);
  const punch = doT.reduce((m, t0) => Math.max(m, T >= t0 && T < t0 + 0.35 ? 1 - (T - t0) / 0.35 : 0), 0);

  const A: Ch = { r: A_R, x: 300, y: G, s: 1, flip: 1, sit: 1, pose: {}, face: { talk: ta }, phase: 0 };
  const B: Ch = { r: B_R, x: 780, y: G, s: 1, flip: -1, sit: 1, pose: {}, face: { talk: tb }, phase: 1.7 };
  const tg = (c: Ch, wx: number, wy: number) => toLocal(c.x, c.y, c.s, c.flip, c.sit, wx, wy);
  const hd = (c: Ch) => headAt(c.x, c.y, c.s, c.flip, c.sit, c.pose.lean || 0);
  const stand = (c: Ch, x: number) => { c.sit = 0; c.x = x; };
  const rest = () => { A.pose = { ...A.pose, nearT: tg(A, 445, 1198), farT: tg(A, 405, 1206) }; B.pose = { ...B.pose, nearT: tg(B, 635, 1198), farT: tg(B, 675, 1206) }; };

  let cam: Cam = { x: 540, y: 960, z: 1 };
  let bg: "biasa" | "sinaran" | "laju" = "biasa", gelap = 0, tint = "", rain = 0, windows = 0, extras = 0, shake = 0, stink = 0, cloud = 0, dust = 0, glow = 0, confetti = 0;
  let chairB = 0, tableShake = 0, insert = false, bGlass = false, hideSet = false, kilat = false, cheer = 0;
  const sparks: [number, number, number, string?][] = [];

  if (id === "SH01") { rest(); const z = eo(prog(T, kk.weh - 0.12, kk.weh + 0.28)); cam = { x: mix(540, 470, z), y: mix(960, 1030, z), z: mix(1, 1.35, z) }; bGlass = true;
    if (T > kk.weh - 0.12) { A.pose = { ...A.pose, lean: 6 * z, nearT: tg(A, 560, 990), nearHand: "point" }; A.face = { talk: ta, eyes: "shock", brow: "up" }; }
    else { A.face = { eyes: "normal", mouth: "smile", look: [-0.5, 0] }; }
    B.pose = { ...B.pose, nearT: tg(B, 700, 1090), nearHand: "glass" }; B.face = { eyes: "half", mouth: "flat" }; shake = (T > kk.weh - 0.12 ? (1 - z) * 10 : 0) + ta * 4; }
  if (id === "SH02") { rest(); bGlass = true; cam = { x: 690, y: 1100, z: 2.0 + k * 0.08 };
    A.pose = { ...A.pose, nearT: tg(A, 560, 990), nearHand: "point" };
    B.pose = { ...B.pose, nearT: tg(B, 690, 1092 - Math.max(0, 1 - lt / 0.3) * 60), nearHand: "glass", head: -3 }; B.face = { talk: tb, eyes: "half", mouth: "smirk", brow: "flat" }; }
  if (id === "SH03") { rest(); cam = { x: 390, y: 1080, z: 1.85 + 0.15 * eio(k) };
    A.pose = { ...A.pose, lean: -5, nearT: [92, -150], nearHand: "thumb", head: -4 }; A.face = { talk: ta, eyes: "half", mouth: "smirk", brow: "up" };
    if (T > kk.budak) { const q = (T - kk.budak) * 1.6; const h = hd(A); [[-150, -120], [150, -170], [180, 60]].forEach(([ox, oy], i) => sparks.push([h[0] + ox, h[1] + oy, (q + i * 0.3) % 1, "#FFE66D"])); } }
  if (id === "SH04") { rest(); const tk = kk.takde;
    if (T < tk) { cam = { x: 520, y: 900 - k * 20, z: 1.08 + 0.1 * eio(prog(lt, 0, tk - sh.mula)) }; glow = eo(prog(lt, 0.2, 0.8));
      A.pose = { ...A.pose, lean: -4, near: [150, 6], nearHand: "point" }; A.face = { talk: ta, eyes: "normal", mouth: "grin", brow: "up", look: [0.4, -0.7] }; B.face = { eyes: "half", mouth: "flat" }; }
    else { cam = { x: 700, y: 1080, z: 1.9 + 0.1 * prog(T, tk, sh.tamat) }; cloud = eo(prog(T, tk - 0.05, tk + 0.35)); gelap = 0.22; tint = "rgba(60,70,95,.18)";
      A.face = { talk: ta, eyes: "happy", mouth: "grin" }; B.face = { eyes: "half", brow: "angry", mouth: "frown", vein: prog(T, tk + 0.3, tk + 0.5) }; shake = T < tk + 0.35 ? 8 : 0; } }
  if (id === "SH05") { rest(); stink = 1; cam = { x: 540, y: 1030, z: 1.35 * (1 + 0.1 * punch) }; const back_ = eo(prog(lt, 0, 0.5));
    A.x = 300 - 40 * back_; A.pose = { lean: -12 * back_, farT: tg(A, 405, 1206) }; const h = hd(A);
    A.pose.nearT = tg(A, h[0] + 82, h[1] + 34); A.pose.far = [100 + Math.sin(T * 22) * 22, 40]; A.pose.farHand = "open"; A.pose.farT = undefined;
    A.face = { talk: ta, eyes: "closed", mouth: "frown", green: 0.6, brow: "sad" }; B.face = { eyes: "half", brow: "angry", mouth: "frown", vein: 1 }; shake = punch * 10; }
  if (id === "SH06") { stand(A, 290); stand(B, 790); cam = { x: 540, y: 1020, z: 1.15 };
    const ext = eo(prog(lt, 0, 0.35)), apart = eo(prog(lt, 0.9, 1.2)), shk = lt > 0.35 && lt < 0.9 ? Math.sin((lt - 0.35) * 34) * 16 : 0;
    const mx = 540, my = 1150 + shk;
    A.pose = { nearT: tg(A, mix(A.x + 60, mx - 14 - apart * 70, ext), mix(1230, my - apart * 60, ext)), nearHand: apart > 0.5 ? "snap" : "fist" };
    B.pose = { nearT: tg(B, mix(B.x - 60, mx + 14 + apart * 70, ext), mix(1230, my - apart * 60, ext)), nearHand: apart > 0.5 ? "snap" : "fist" };
    A.face = { talk: ta, eyes: "normal", mouth: "grin", brow: "up" }; B.face = { eyes: lt > 0.35 ? "happy" : "normal", mouth: "smile" }; }
  if (id === "SH07") { stand(A, 290); stand(B, 790);
    if (lt < 1.45) { insert = true; cam = { x: 540, y: 1100, z: 2.6 * (1 + 0.08 * punch) }; }
    else { cam = { x: 700, y: 1040, z: 1.8 }; B.pose = { near: [100, 6], nearHand: "point", lean: -6 }; B.face = { talk: tb, eyes: "shock", brow: "up", mouth: "frown", green: 0.15 }; } }
  if (id === "SH08") { stand(A, 290); stand(B, 790); cam = { x: 690, y: 1040, z: 1.65 }; const q = (lt * 1.15) % 1;
    B.pose = { nearT: tg(B, B.x - 190, 950 + Math.max(0, 0.25 - q) * 60), nearHand: "snap", farT: [-70, -24] }; B.face = { talk: tb, eyes: "angry", brow: "angry" };
    if (T < kk.klik) sparks.push([B.x - 210, 900, q, "#FFE66D"]); }
  if (id === "SH09") { stand(A, 330); stand(B, 790); cam = { x: 360, y: 1000, z: 2.0 + 0.2 * k }; gelap = 0.35; tint = "rgba(70,100,220,.22)"; rain = 1;
    A.pose = { lean: 6, head: 10, near: [3, 4], far: [3, 4] }; A.face = { talk: ta, eyes: "closed", brow: "sad", mouth: "frown", tears: clamp(lt / 0.6) }; }
  if (id === "SH10") { const wr = T >= sh.mula + 3.4;
    if (!wr) { stand(A, 360); stand(B, 790); const fl = eo(prog(lt, 0, 0.45)); cam = { x: 420, y: 1030, z: 1.55 * (1 + 0.14 * punch) };
      A.pose = { near: [mix(8, 94, fl), mix(10, 86, fl)], farT: [-70, -24], muscle: fl * (1 + 0.3 * punch), lean: -4 }; A.face = { talk: ta, eyes: "angry", brow: "angry", mouth: "grin", vein: 0.9 };
      doT.forEach((t0) => { if (T >= t0 && T < t0 + 0.5) sparks.push([A.x + 150, 980, (T - t0) / 0.5, "#FFE66D"]); }); shake = punch * 12; }
    else { const wob = Math.sin(T * 9) * 16, m = [540 + wob, 1060];
      A.pose = { lean: 5, nearT: tg(A, m[0] - 14, m[1]), farT: tg(A, 420, 1206) }; B.pose = { lean: 5, nearT: tg(B, m[0] + 14, m[1]), farT: tg(B, 660, 1206) };
      A.face = { talk: ta, eyes: "angry", brow: "angry", mouth: "grin", sweat: 1, vein: 1 }; B.face = { eyes: "angry", brow: "angry", mouth: "grin", sweat: 1 };
      cam = { x: 540, y: 1060, z: 1.8 }; dust = 0.8; tableShake = 1; shake = 5; } }
  if (id === "SH11") { bg = "sinaran"; hideSet = true; stand(A, 470); stand(B, 1400); cam = { x: 520, y: 1010, z: 1.45 + 0.08 * k };
    const pl = 1 + 0.12 * Math.abs(Math.sin(T * 7)); A.pose = { near: [94, 86], farT: [-70, -24], muscle: pl, lean: -4 }; A.face = { talk: ta, eyes: "normal", brow: "up", mouth: "grin", blush: 0.4 };
    [[-170, -260], [230, -320], [240, 40], [-200, 60]].forEach(([ox, oy], i) => sparks.push([A.x + ox, 900 + oy, (lt * 1.3 + i * 0.27) % 1, "#FFFFFF"])); }
  if (id === "SH12") { rest(); const up = eo(prog(lt, 0, 0.3)); B.sit = 1 - up; chairB = back(prog(lt, 0.05, 0.5)); cam = { x: 720, y: 1040, z: 1.7 };
    const h = hd(B); B.pose = { nearT: tg(B, mix(635, h[0] - 120, up), mix(1198, h[1] + 120, up)), farT: tg(B, mix(675, h[0] - 70, up), mix(1206, h[1] + 160, up)), lean: 6 * up };
    B.face = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown", vein: 1 }; A.face = { eyes: "shock", brow: "up", mouth: "o" }; shake = lt > 0.45 && lt < 0.7 ? 9 : 2; }
  if (id === "SH13" || id === "SH14") { bg = "laju"; hideSet = true; stand(A, 350); stand(B, 730); chairB = 1; const s13 = id === "SH13";
    A.pose = { lean: 12, near: [14, 24], far: [10, 20], bob: Math.abs(Math.sin(T * 9)) * 6 }; B.pose = { lean: 12, near: [14, 24], far: [10, 20], bob: Math.abs(Math.sin(T * 9 + 1)) * 6 };
    A.face = { talk: ta, eyes: "angry", brow: "angry", mouth: "frown", vein: 1 }; B.face = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown", sweat: s13 ? 0.4 : 1, vein: s13 ? 0 : 1 };
    const h = hd(A); cam = { x: s13 ? 520 - 20 * k : 560 + 20 * k, y: h[1] + 110, z: 2.0 + 0.15 * k }; kilat = true; shake = 3 + (ta + tb) * 5; }
  if (id === "SH15") { stand(A, 360); stand(B, 720); chairB = 1; const z = eio(prog(lt, 0, 2.6)); cam = { x: 540, y: mix(960, 920, z), z: mix(1.25, 0.8, z) };
    windows = prog(lt, 0.5, 3.0); extras = eo(prog(lt, 0.9, 2.4));
    if (lt < 2.6) { A.pose = { lean: 10, bob: Math.abs(Math.sin(T * 9)) * 6, near: [14, 24] }; B.pose = { lean: 10, bob: Math.abs(Math.sin(T * 9 + 1)) * 6, near: [14, 24] }; A.face = { eyes: "angry", brow: "angry", mouth: "frown" }; B.face = A.face; dust = 0.7; }
    else if (lt < 4.0) { A.face = { eyes: "shock", brow: "up", mouth: "smile", sweat: 1, look: [-0.6, -0.8] }; B.face = A.face; }
    else { const m = eo(prog(lt, 4.0, 4.5)); A.pose = { nearT: tg(A, mix(A.x + 60, 528, m), mix(1230, 1150, m)), nearHand: lt > 4.6 ? "snap" : "fist" }; B.pose = { nearT: tg(B, mix(B.x - 60, 552, m), mix(1230, 1150, m)), nearHand: lt > 4.6 ? "snap" : "fist" };
      A.face = { eyes: "happy", mouth: "grin", blush: 0.5 }; B.face = A.face; if (lt > 4.6) sparks.push([540, 1110, prog(lt, 4.6, 5.2), "#FFE66D"]); confetti = prog(lt, 4.6, 5.0) * 0.6; } }
  if (id === "SH16" || id === "SH17") { stand(A, 430); stand(B, 650); chairB = 1; windows = 1; extras = 1; cheer = 1; confetti = 1;
    cam = id === "SH16" ? { x: 540, y: 1010 - 20 * k, z: 1.3 + 0.05 * eio(k) } : { x: 540, y: 990, z: 1.35 - 0.12 * eio(k) };
    const w = Math.sin(T * 8) * 10; A.pose = { near: [165 + w, 10], nearHand: "open", far: [20, 20] }; B.pose = { near: [165 - w, 10], nearHand: "open", far: [20, 20] };
    A.face = { eyes: "happy", mouth: "grin", blush: 0.6, talk: ta }; B.face = { eyes: "happy", mouth: "grin", blush: 0.6, talk: tb }; }

  // gegaran kamera (deterministik)
  const sx = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sy = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const C: Cam = { x: cam.x + sx / cam.z, y: cam.y + sy / cam.z, z: cam.z };
  const dof = Math.max(0, C.z - 1.1);
  const blurMain = insert ? 9 : 0;
  const jiran: Jiran[] = ([
    { r: MAKCIK, face: { eyes: "shock", mouth: "o" } }, { r: PAKCIK, face: { eyes: "half", mouth: "smirk" } }, { r: BUDAK, face: { eyes: "star", mouth: "o" } },
    { r: AKAK, face: { eyes: "happy", mouth: "grin" } }, { r: { ...BUDAK, shirt: "#FF8A65", style: "messy" } as Rupa, face: { eyes: "shock", mouth: "o" } },
  ] as Jiran[]).map((j) => (cheer ? { ...j, face: { eyes: "happy", mouth: "grin" } as Muka } : j));
  const ex = (r: Rupa, x0: number, x1: number, flip: 1 | -1, ph: number, s = 0.62) => {
    const x = mix(x0, x1, extras), moving = extras > 0 && extras < 1;
    return <Orang r={r} x={x} y={1352} s={s} flip={flip} t={T} phase={ph} pose={cheer ? { near: [160 + Math.sin(T * 9 + ph) * 15, 10], nearHand: "open", bob: Math.abs(Math.sin(T * 8 + ph)) * 14 } : { walk: moving ? T * 9 + ph : 0 }}
      face={cheer ? { eyes: "happy", mouth: "grin" } : { eyes: "shock", mouth: "o" }} />;
  };

  const chars = [A, B].sort((p, q) => (p === A && ta > 0.05 ? 1 : 0) - (q === A && ta > 0.05 ? 1 : 0));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {bg === "biasa" && <>
        <Langit t={T} gelap={gelap} />
        <Lay cam={C} p={0.15} blur={1.2 + dof * 2 + blurMain * 0.3}>
          <Awan x={-200 + ((T * 12) % 400)} y={300} s={1.1} /><Awan x={560 + ((T * 8) % 300)} y={140} s={0.8} /><Awan x={1200 - ((T * 10) % 300)} y={420} s={1.3} />
          <Skyline glow={glow} t={T} />
        </Lay>
        <Lay cam={C} p={0.5} blur={0.5 + dof * 3.2 + blurMain * 0.6}>
          {[-700, -80, 380, 980, 1600].map((x, i) => <Pokok key={i} x={x} y={1190} s={1.05} />)}
          <RumahTeres base={1185} open={windows} t={T} jiran={jiran} lw={4.6 / (1 + (C.z - 1) * 0.5)} />
        </Lay>
        <Lay cam={C} p={0.8} blur={dof * 1.6 + blurMain * 0.8}><Jalan y={1185} /></Lay>
      </>}
      {bg === "sinaran" && <Sinaran t={T} c1="#FFB300" c2="#FFD54F" cx={540} cy={760} />}
      {bg === "laju" && <GarisLaju t={T} c1="#E8452C" c2="#FFB36B" cx={540} cy={800} />}
      {rain > 0 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{[...Array(60)].map((_, i) => { const x = (i * 97) % 1100, y = ((T * 1400 + i * 211) % 2100) - 100; return <path key={i} d={`M ${x} ${y} l -10 46`} stroke="#DDE8FF" strokeWidth={4} opacity={0.6} />; })}</svg>}
      <Lay cam={C} p={1} blur={blurMain}>
        {!hideSet && <>
          <Lantai y={1330} />
          {extras > 0 && <>{ex(PAKCIK, -260, 110, 1, 0.3)}{ex(BUDAK, -380, 230, 1, 1.1, 0.5)}{ex(MAKCIK, 1340, 960, -1, 2.2)}</>}
          <Kerusi x={300} y={G} c="#E53935" />
          <Kerusi x={780} y={G} flip={-1} fall={chairB} c="#1E88E5" />
          <Meja x={540} y={G} shake={tableShake} t={T} />
          <TehTarik x={470} y={1214} lw={4.6 / C.z} />{!bGlass && <TehTarik x={620} y={1210} lw={4.6 / C.z} />}<RotiCanai x={548} y={1206} lw={4.6 / C.z} />
        </>}
        {!insert && chars.map((c, i) => <Orang key={i} r={c.r} x={c.x} y={c.y} s={c.s} flip={c.flip} t={T} phase={c.phase} pose={{ ...c.pose, sit: c.sit }} face={c.face} shadow={!hideSet || bg !== "biasa"} />)}
        {stink > 0 && (() => { const h = hd(B); return <Bau x={h[0]} y={h[1] + 40} t={T} on={stink} lw={4.6 / C.z} />; })()}
        {cloud > 0 && (() => { const h = hd(B); return <AwanHitam x={h[0]} y={h[1] - 250} k={cloud} t={T} lw={4.6 / C.z} />; })()}
        {dust > 0 && <Debu x={540} y={id === "SH10" ? 1200 : 1500} t={T} on={dust} n={12} r={id === "SH10" ? 260 : 380} />}
        {kilat && (() => { const a = hd(A), b = hd(B); return <Kilat x1={a[0] + 60} x2={b[0] - 60} y={a[1] - 8} t={T} />; })()}
        {sparks.map(([x, y, q, c], i) => <Percikan key={i} x={x} y={y} k={q} c={c} R={70} />)}
      </Lay>
      {bg === "biasa" && !insert && <Lay cam={C} p={1.15}><Kanvas y={150} t={T} /></Lay>}
      {insert && (() => { const sep = 1, snap = eo(prog(lt, 0, 0.12)), fail = prog(lt, 0.08, 0.4), z = 1 + 0.08 * punch;
        return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
          <g transform="translate(540 980) scale(1.3) translate(-540 -940)"><TanganBesar x={350} y={940 + sep * 10} flip={1} skin={A_R.skin} sleeve={A_R.shirt} crooked snap={fail} t={T} />
          <TanganBesar x={740} y={930} flip={-1} skin={B_R.skin} sleeve={B_R.shirt} snap={snap} t={T} /></g>
          <Percikan x={790} y={640} k={prog(lt, 0.05, 0.5)} c="#FFE66D" R={120} />
          {fail > 0 && <g opacity={1 - prog(lt, 1.15, 1.45)}><circle cx={330 + fail * 20} cy={640 - fail * 60} r={40 + fail * 40} fill="#CFCFCF" opacity={0.7 * (1 - fail * 0.5)} />
            <text x={250} y={520} fontFamily="Anton" fontSize={130} fill="#FFFFFF" stroke="#1A1220" strokeWidth={8} paintOrder="stroke" transform={`rotate(-8 250 520)`}>?!</text></g>}
        </g></svg>; })()}
      {tint && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
      <Konfeti t={T} on={confetti} />
    </AbsoluteFill>
  );
};
