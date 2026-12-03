// EP012 — 5 Nama Lelaki Terhensem di Universiti Malaysia Terengganu (2D flat).
// Satu watak di pantai kampus; setiap aksi diikat kepada kata[].mula (W(baris, perkataan)).
import React from "react";
import { AbsoluteFill } from "remotion";
import { Muka, Orang, Pose, Rupa, Zoom, clamp, eio, eo, headAt, mix, prog, sparkle } from "./kit";
import { Camar, Kelapa, KerusiPantai, Konfeti, Lampu, Langit, Pantai, PayungPantai, Percikan, Awan } from "./latar";

const ABANG: Rupa = { skin: "#D9A273", shirt: "#00897B", pants: "#263238", shoe: "#F4F4F2", hair: "#1C1714", style: "kemas" };
const MAT: Rupa = { skin: "#E0A37A", shirt: "#1E88E5", pants: "#37474F", shoe: "#F4F4F2", hair: "#1C1714", style: "spiky" };
const MINAH: Rupa = { skin: "#EDBE98", shirt: "#F48FB1", pants: "#5E35B1", shoe: "#F4F4F2", hair: "#1C1714", style: "tudung", tudung: "#EC407A" };
const G = 1560, HOR = 880, SHORE = 1240;
type Cam = { x: number; y: number; z: number };

const Lay: React.FC<{ cam: Cam; p: number; blur?: number; children: React.ReactNode }> = ({ cam, p, blur = 0, children }) => {
  const z = 1 + (cam.z - 1) * p, cx = 540 + (cam.x - 540) * p, cy = 960 + (cam.y - 960) * p;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined }}>
      <Zoom.Provider value={z}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></Zoom.Provider>
    </svg>
  );
};

export const EP012Flat: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id;
  const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const subs = data.sari_kata as any[];
  const W = (li: number, wi = 0) => subs[li].kata[wi].mula;
  const ta = talk("A", T);
  const hit = (t0: number, len = 0.35) => (T >= t0 && T < t0 + len ? 1 - (T - t0) / len : 0);

  let x = 520, sit = 0, flip: 1 | -1 = 1, sx = 1, belakang = false;
  let pose: Pose = {}, face: Muka = { talk: ta };
  let cam: Cam = { x: 540, y: 1000, z: 1 }, shake = 0, dim = 0, spot = 0, confetti = 0, flash = 0, extras = [0, 0];
  const sparks: [number, number, number, string][] = [];
  const head = () => headAt(x, G, 1, flip, sit, pose.lean || 0);
  const closeOn = (z = 2.0, dy = 60) => { const h = head(); return { x: h[0] + 30, y: h[1] + dy, z }; };
  const glam = (t0: number) => { const h = head(); [[-150, -140], [160, -170], [190, 60], [-170, 70]].forEach(([ox, oy], i) => sparks.push([h[0] + ox, h[1] + oy, prog(T, t0 + i * 0.12, t0 + 0.5 + i * 0.12), i % 2 ? "#FFFFFF" : "#FFE66D"])); };
  const ahmad = W(9, 3), syaz = W(11, 4);
  const kac = eo(prog(T, ahmad - 0.35, ahmad - 0.02));
  face.kacamata = T >= ahmad - 0.35 ? kac : 0;

  // Babak duduk: SH03–SH13 di kerusi pantai
  const duduk = ["SH03", "SH04", "SH05", "SH06", "SH07", "SH08", "SH09", "SH10", "SH11", "SH12", "SH13"].includes(id);
  if (duduk) { sit = id === "SH03" ? eio(prog(lt, 0.1, 0.6)) : 1; pose = { lean: -6 * sit, far: [mix(8, 40, sit), mix(10, 70, sit)], farHand: "open" }; }

  if (id === "SH01") { belakang = true; pose = { near: [10, 6], far: [10, 6] }; cam = { x: 540, y: mix(980, 1020, eio(k)), z: mix(1.2, 1.4, eio(k)) }; }
  if (id === "SH02") { const t0 = W(1) - 0.12, u = prog(T, t0 - 0.12, t0 + 0.12); belakang = u < 0.5; sx = Math.max(0.06, Math.abs(1 - 2 * u));
    const wave = eo(prog(T, t0 + 0.12, t0 + 0.4)); pose = wave > 0 ? { near: [mix(10, 120, wave), mix(6, 40, wave) + Math.sin(T * 16) * 14 * wave], far: [mix(10, 150, wave), 18], nearHand: "open", farHand: "open" } : { near: [10, 6], far: [10, 6] };
    face = { talk: ta, eyes: "happy", mouth: "grin", brow: "up" }; extras = [eo(prog(T, W(1, 0), W(1, 0) + 0.3)), eo(prog(T, W(1, 1), W(1, 1) + 0.3))];
    const z = eo(prog(T, t0, t0 + 0.4)); cam = { x: 540, y: 1020, z: mix(1.4, 1.5, z) }; }
  if (id === "SH03") { const five = W(2, 5); pose.near = T >= five - 0.1 && T < five + 1.0 ? [120, 20] : [80, 50 + Math.sin(T * 5) * 12]; pose.nearHand = "open";
    face = { talk: ta, eyes: "half", mouth: "smirk", brow: "up" }; cam = { x: 560, y: mix(1080, 1060, k), z: mix(1.25, 1.4, eio(k)) }; }

  // Lima nama: [announce, siapa] — baris ann = 3 + 2i, siapa = 4 + 2i
  const NAMA = ["SH04", "SH06", "SH08", "SH10", "SH12"], SIAPA = ["SH05", "SH07", "SH09", "SH11", "SH13"];
  const ni = NAMA.indexOf(id), si = SIAPA.indexOf(id);
  if (ni >= 0) { const tn = W(3 + 2 * ni, ni === 0 ? 2 : ni === 4 ? 4 : 3), last = ni === 4;
    pose.near = T < tn - 0.15 ? [150, 0] : [100, 60]; pose.nearHand = T < tn - 0.15 ? "point" : "open";
    face = { talk: ta, eyes: T >= tn ? "star" : "shock", brow: "up", mouth: T >= tn ? "grin" : undefined, kacamata: face.kacamata };
    if (ni === 3 && T >= ahmad - 0.4) face = { talk: ta, eyes: "half", mouth: "smirk", brow: "flat", kacamata: kac };
    if (last) { dim = eo(prog(lt, 0, 0.4)) * 0.62; spot = dim / 0.62; flash = hit(tn, 0.3); if (T >= tn) confetti = 0.7; }
    cam = closeOn(mix(1.5, 2.0, eo(prog(T, tn - 0.2, tn + 0.15))) * (1 + 0.08 * hit(tn)), 60); shake = hit(tn, 0.3) * 10; if (T >= tn) glam(tn); }
  if (si >= 0) { const li = 4 + 2 * si, hens = subs[li].kata.findIndex((w: any) => w.w.toLowerCase().startsWith("hensem")), th = W(li, hens);
    pose.nearT = [150, -150]; pose.nearHand = "point"; face = { talk: ta, eyes: "normal", brow: "up", mouth: "grin", kacamata: face.kacamata };
    if (si === 1) { const dua = W(6, 9); if (T >= dua - 0.25) { pose.nearT = undefined; pose.near = [118, 40]; pose.nearHand = "dua"; face = { talk: ta, eyes: "half", mouth: "smile", sweat: 1, brow: "sad" }; } }
    if (si === 2 && T >= W(8, 7) - 0.1) { pose.nearT = undefined; pose.near = [40, -40]; pose.nearHand = "thumb"; }
    if (si === 3) face = { ...face, eyes: "half", mouth: "smirk", brow: "flat" };
    if (si === 4) { dim = 0.45 * (1 - prog(lt, 0, 0.6)); spot = dim / 0.45; confetti = 1 - prog(lt, 2.0, 3.0); }
    if (T >= th) glam(th);
    cam = { x: 600, y: 1010, z: 1.45 + 0.08 * hit(th) }; }

  if (id === "SH14") { const th = W(13, 8), up = eo(prog(lt, 0, 0.45)); sit = 1 - up; pose = { lean: -6 * (1 - up) };
    if (lt > 0.5) { const c = Math.abs(Math.sin(T * 11)) * 34; pose.nearT = [118 + c, -160]; pose.farT = [98 - c * 0.3, -150]; pose.nearHand = "open"; pose.farHand = "open"; }
    face = { talk: ta, eyes: "happy", mouth: "grin", kacamata: face.kacamata, blush: 0.4 }; if (T >= th) { confetti = 1; glam(th); }
    cam = { x: 560, y: mix(1060, 1000, up), z: 1.35 }; }
  if (id === "SH15") { pose = { nearT: [118, -150], nearHand: "thumb", far: [20, 20] }; face = { talk: ta, eyes: "happy", mouth: "grin", kacamata: face.kacamata, blush: 0.5 };
    const h = head(); sparks.push([h[0] + 70, h[1] + 70, (lt * 1.2) % 1, "#FFFFFF"]); confetti = 0.6;
    cam = { x: 560, y: mix(1020, 980, eio(k)), z: mix(1.5, 1.8, eio(prog(lt, 0, 2.0))) }; }

  const sxs = shake ? (Math.sin(T * 71) + Math.sin(T * 37 + 1)) * shake * 0.5 : 0, sys = shake ? (Math.sin(T * 53 + 2) + Math.sin(T * 29)) * shake * 0.5 : 0;
  const C: Cam = { x: cam.x + sxs / cam.z, y: cam.y + sys / cam.z, z: cam.z };
  const dof = Math.max(0, C.z - 1.1), lw = 4.6 / C.z;
  const extra = (r: Rupa, ex: number, kk: number, fl: 1 | -1, ph: number) => kk <= 0 ? null : (
    <g opacity={kk}><Orang r={r} x={ex} y={1330 + (1 - kk) * 40} s={0.5} flip={fl} t={T} phase={ph} pose={{ near: [120, 40 + Math.sin(T * 12 + ph) * 14], nearHand: "open" }} face={{ eyes: "shock", mouth: "o" }} /></g>);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Langit t={T} gelap={0} />
      <Lay cam={C} p={0.12} blur={1 + dof * 2}>
        <Awan x={-200 + ((T * 12) % 400)} y={300} s={1.1} /><Awan x={620 + ((T * 8) % 300)} y={170} s={0.8} /><Awan x={1200 - ((T * 10) % 300)} y={460} s={1.2} /><Camar t={T} n={5} />
      </Lay>
      <Lay cam={C} p={0.45} blur={0.5 + dof * 3}><Pantai hor={HOR} shore={SHORE} t={T} />
        {[-520, 1580].map((px, i) => <Kelapa key={i} x={px} y={1330} s={1.15} t={T} lean={i ? -1 : 1} />)}</Lay>
      <Lay cam={C} p={1}>
        <rect x={-1400} y={1300} width={4000} height={2400} fill="#F1D79A" opacity={0} />
        <PayungPantai x={830} y={1450} t={T} />
        {extra(MAT, 280, extras[0], 1, 0.3)}{extra(MINAH, 800, extras[1], -1, 1.4)}
        {dim > 0 && <rect x={-2000} y={-2000} width={5000} height={6000} fill="#0B0F24" opacity={dim} />}
        {spot > 0 && <Lampu x={x + 40} y={G} k={spot} w={300} />}
        {(sit > 0.01 || duduk) && <KerusiPantai x={x - 10} y={G} />}
        <Orang r={ABANG} x={x} y={G} flip={flip} sx={sx} belakang={belakang} t={T} pose={{ ...pose, sit }} face={face} />
        {sparks.map(([px, py, q, c], i) => <Percikan key={i} x={px} y={py} k={q} c={c} R={70} />)}
        {face.kacamata && face.kacamata >= 1 && ni === 3 && T >= ahmad && T < ahmad + 0.5 ? (() => { const h = head(); return <path d={sparkle(h[0] + 95, h[1] - 30, 40 * (1 - prog(T, ahmad, ahmad + 0.5)))} fill="#FFFFFF" />; })() : null}
      </Lay>
      {flash > 0 && <div style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${flash * 0.85})` }} />}
      <Konfeti t={T} on={confetti} />
    </AbsoluteFill>
  );
};
