// EP009 — POV: Kau Orang Selangor (3D). Koreografi kamera & watak per syot, dipacu masa suara.
import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Awan, Bau, Debu, KLCC, Kerusi, MejaMamak, Pokok, Rumah, Rupa, Toon, Watak, skyTexture } from "../three/kit";

const A: Rupa = { skin: "#E0A37A", shirt: "#16161A", pants: "#2B4F8C", shoe: "#F4F4F2", hair: "#1C1714", style: "cap", cap: "#C62828", chain: true };
const B: Rupa = { skin: "#C98B5E", shirt: "#FFD23F", shirt2: "#E53935", jersey: true, pants: "#3E3E48", shoe: "#F4F4F2", hair: "#1C1714", style: "messy" };
const PAKCIK: Rupa = { skin: "#D9A57E", shirt: "#4F8FD6", pants: "#5D4037", shoe: "#3E2723", hair: "#DDDDDD", style: "cap", cap: "#FAFAFA" };
const BUDAK: Rupa = { skin: "#E7B48F", shirt: "#59B36A", pants: "#2F2F3A", shoe: "#F4F4F2", hair: "#1C1714", style: "spiky" };

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const eo = (t: number) => 1 - Math.pow(1 - t, 3);
const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const L = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const sn = (t: number, k = 1) => Math.sin(t * 37.1 * k) * 0.5 + Math.sin(t * 91.7 * k + 1.3) * 0.3;

// kamera dekat muka: d = jarak, off = sudut sisi (rad), mengikut arah watak menghadap
const fc = (x: number, rot: number, sitting: boolean, d = 3.1, off = 0, dy = 0.05, fov = 38) => {
  const h = sitting ? 1.46 : 1.88, a = rot + off; return { pos: [x + Math.sin(a) * d, h + dy + 0.08, 0.1 + Math.cos(a) * d], look: [x, h - 0.06, 0.1], fov };
};
const Cam: React.FC<{ pos: number[]; look: number[]; fov: number }> = ({ pos, look, fov }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  cam.position.set(pos[0], pos[1], pos[2]); cam.fov = fov; cam.near = 0.1; cam.far = 400; cam.updateProjectionMatrix(); cam.lookAt(look[0], look[1], look[2]);
  return null;
};

export const EP009: React.FC<{ T: number; data: any; talk: (who: string, T: number) => number }> = ({ T, data, talk }) => {
  const S = data.scene as any[]; const sh = S.find((x) => T < x.tamat) || S[S.length - 1]; const id = sh.id; const lt = T - sh.mula, d = sh.tamat - sh.mula, k = clamp(lt / d);
  const kk = data.kata_kunci, doT: number[] = data.do_times;
  const ta = talk("A", T), tb = talk("B", T);
  const punch = doT.reduce((m, t0) => Math.max(m, T >= t0 && T < t0 + 0.35 ? 1 - (T - t0) / 0.35 : 0), 0);
  const sky = useMemo(() => skyTexture([[0, "#5BB8F5"], [0.55, "#9FD8FF"], [0.8, "#FFE0B0"], [1, "#FFC98A"]]), []);

  // nilai lalai
  let cam = { pos: [0, 2.2, 6], look: [0, 1.4, 0], fov: 45 };
  let sit = true, ax = -1.1, bx = 1.1, aRot = 0.75, bRot = -0.75;
  let aPose: any = {}, bPose: any = {}, aFace: any = { talk: ta }, bFace: any = { talk: tb };
  let azOff = 0, bzOff = 0, atTable = false;
  let shake = 0, dust = 0, stink = 0, cloud = 0, chairFall = 0, windows = 0, light = 1, tint = "#FFF4E0", aBob = 0, bBob = 0, extras = 0;

  const after = (t: number) => T >= t;
  if (id === "SH01") { const z = eo(prog(lt, 0, 0.45)); const e = fc(-1.1, 0.75, true, 3.0, -0.2); cam = { pos: L([0, 2.6, 10], e.pos, z), look: L([0, 1.4, 0], e.look, z), fov: 50 + (40 - 50) * z }; aPose = { rArm: [1.3, 0.25, 0.05], lArm: [0.2, 0.3, 0.6] }; aFace = { talk: ta, brow: "up", eyes: "shock" }; shake = (1 - z) * 0.06 + ta * 0.02; }
  if (id === "SH02") { cam = fc(1.1, -0.75, true, 3.0, 0.22); bFace = { talk: tb, eyes: "half", mouth: "flat" }; bPose = { rArm: [0.9, 0.1, 1.6] }; }
  if (id === "SH03") { cam = { pos: L([-3.2, 2.2, 6.6], [-2.2, 2.1, 6.9], eio(k)), look: [0, 1.35, 0], fov: 46 }; aPose = { lean: 0.22, rArm: [1.0, 0.5, 0.6 + Math.sin(T * 6) * 0.3] }; aFace = { talk: ta, eyes: "half", mouth: "grin", brow: "up" }; bFace = { eyes: "half", mouth: "flat" }; }
  if (id === "SH04") { const tk = kk.takde; cloud = prog(T, tk - 0.2, tk + 0.3); cam = { pos: L([0, 2.6, 8], [0, 2.4, 6.8], eio(k)), look: [0, 1.4, 0], fov: 48 };
    aFace = { talk: ta, eyes: after(tk) ? "happy" : "normal", mouth: "grin" }; aPose = { rArm: [0.8, 0.3, 1.2] };
    bFace = after(tk) ? { eyes: "half", brow: "angry", mouth: "frown" } : { eyes: "normal", mouth: "flat" }; light = after(tk) ? 0.75 : 1; shake = after(tk) && T < tk + 0.4 ? 0.04 : 0; }
  if (id === "SH05") { stink = 1; const z = 1 - punch * 0.12; cam = { pos: [0, 2.2, 7 * z], look: [-0.3, 1.4, 0], fov: 48 * z };
    ax = -1.1 - eo(prog(lt, 0, 0.6)) * 0.6; aPose = { lean: -0.3, lArm: [1.7, 0.15, 2.3], rArm: [0.6, 0.8, 0.3] }; aFace = { talk: ta, eyes: "closed", mouth: "frown", green: 0.4 }; bFace = { eyes: "half", brow: "angry", mouth: "frown" }; }
  if (id === "SH06") { sit = false; ax = -0.85; bx = 0.85; aRot = 1.35; bRot = -1.35; azOff = 0.42; bzOff = -0.42; cam = { pos: [0, 1.9, 6.2], look: [0, 1.4, 0], fov: 46 };
    const ext = eo(prog(lt, 0.6, 1.4)); aPose = { rArm: [ext * 1.35, 0.1, 0.1] }; bPose = { rArm: [ext * 1.35, 0.1, 0.1] }; aFace = { talk: ta, eyes: "normal", mouth: "grin", brow: "up" }; bFace = { eyes: "normal", mouth: "smile" }; }
  if (id === "SH07") { sit = false; ax = -0.78; bx = 0.78; aRot = 1.35; bRot = -1.35; azOff = 0.42; bzOff = -0.42; const sw = Math.sin(lt * 5);
    cam = { pos: [0.15, 1.42, 1.55], look: [0.07, 1.12, 0.17], fov: 40 }; aPose = { rArm: [1.4 + sw * 0.08, 0.15, 0.15 + Math.max(0, sw) * 0.4] }; bPose = { rArm: [1.4 - sw * 0.08, 0.15, 0.15 + Math.max(0, -sw) * 0.4] };
    aFace = { eyes: "normal" }; bFace = { talk: tb, eyes: "shock", mouth: "o" }; }
  if (id === "SH08") { sit = false; ax = -0.95; bx = 0.95; aRot = 1.2; bRot = -1.0; cam = fc(0.95, -1.0, false, 3.2 - k * 0.3, 0.35);
    bPose = { rArm: [1.1, 0.5, 0.3 + Math.sin(T * 8) * 0.15], lArm: [0.4, 0.4, 1.4] }; bFace = { talk: tb, eyes: "normal", brow: "angry", mouth: "frown" }; }
  if (id === "SH09") { sit = false; ax = -0.95; bx = 0.95; aRot = 0.9; bRot = -1.2; cam = fc(-0.95, 0.9, false, 3.3 - k * 0.5, -0.25, -0.05);
    aPose = { lean: 0.08, nod: 0, lArm: [0.05, 0.05, 0.1], rArm: [0.05, 0.05, 0.1] }; aFace = { talk: ta, eyes: "closed", brow: "sad", mouth: "frown", tears: clamp(lt / 0.8) }; light = 0.55; tint = "#AFC4FF"; }
  if (id === "SH10") { sit = false; ax = -0.95; bx = 0.95; aRot = 0.8; bRot = -1.0; const flex = eo(prog(lt, 0, 0.5)), wrestle = after(sh.mula + 3.4);
    const z = 1 - punch * 0.25; cam = wrestle ? { pos: [0, 1.45, 4.4], look: [0, 1.2, 0], fov: 46 } : fc(-0.95, 0.8, false, 3.6 * z, -0.45, -0.25, 44 * z);
    aPose = wrestle ? { lean: 0.22, rArm: [1.3, 0.05, 1.0 + Math.sin(T * 14) * 0.15] } : { rArm: [0.2, 1.45, 2.3], lArm: [0.2, 1.0, 2.0], muscle: flex };
    aFace = { talk: ta, eyes: "normal", brow: "angry", mouth: "grin" }; bPose = wrestle ? { lean: 0.22, rArm: [1.3, 0.05, 1.0 - Math.sin(T * 14) * 0.15] } : { lArm: [1.2, 0, 1.5] };
    bFace = wrestle ? { eyes: "angry", brow: "angry", mouth: "flat", sweat: 1 } : { eyes: "shock", mouth: "o" }; shake = wrestle ? 0.025 : punch * 0.03; dust = wrestle ? 0.6 : 0; if (wrestle) { ax = -0.75; bx = 0.75; aRot = 1.3; bRot = -1.3; atTable = true; } }
  if (id === "SH11") { sit = false; ax = -0.95; bx = 1.0; aRot = 0.5; bRot = -1.0; cam = { pos: [-0.95 + Math.sin(0.5) * 2.8, 0.6, 0.1 + Math.cos(0.5) * 2.8], look: [-0.95, 2.0, 0.1], fov: 52 };
    aPose = { rArm: [0.2, 1.5, 2.3], lArm: [0.2, 1.5, 2.3], muscle: 1 }; aFace = { talk: ta, eyes: "normal", brow: "up", mouth: "grin" }; light = 1.2; tint = "#FFE2A0"; }
  if (id === "SH12") { sit = false; ax = -0.95; bx = 1.0; aRot = 1.0; bRot = -1.1; chairFall = eo(prog(lt, 0, 0.4)); cam = fc(1.0, -1.1, false, 3.2, 0.35);
    bPose = { rArm: [1.1, 0.3, 2.0], lArm: [1.1, 0.3, 2.0] }; bFace = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown" }; shake = 0.02; }
  if (id === "SH13" || id === "SH14") { sit = false; ax = -0.46; bx = 0.46; aRot = 1.45; bRot = -1.45; const ang = id === "SH13" ? -0.25 + k * 0.45 : 0.2 - k * 0.5;
    cam = { pos: [Math.sin(ang) * 4.4, 1.95, Math.cos(ang) * 4.4], look: [0, 1.75, 0], fov: 46 }; aPose = { lean: 0.15, rArm: [1.1, 0.35, 2.0], lArm: [1.1, 0.35, 2.0] }; bPose = { lean: 0.15, rArm: [1.1, 0.35, 2.0], lArm: [1.1, 0.35, 2.0] };
    aFace = { talk: ta, eyes: "angry", brow: "angry", mouth: "frown" }; bFace = { talk: tb, eyes: "angry", brow: "angry", mouth: "frown", sweat: id === "SH14" ? 1 : 0 }; dust = 1; shake = 0.012 + (ta + tb) * 0.02; aBob = Math.abs(Math.sin(T * 9)) * 0.06; bBob = Math.abs(Math.sin(T * 9 + 1)) * 0.06; }
  if (id === "SH15") { sit = false; ax = -0.5; bx = 0.5; aRot = 1.4; bRot = -1.4; windows = clamp(lt / 3); extras = eo(prog(lt, 1.2, 2.6)); const peace = lt > d - 1.1;
    cam = { pos: L([0, 6.5, 16], [0, 4.6, 12], eio(k)), look: [0, 1.6, -2], fov: 50 }; dust = peace ? 0 : 0.8;
    aPose = peace ? { rArm: [1.35, 0.1, 0.1] } : { rArm: [1.1, 0.35, 2.0], lArm: [1.1, 0.35, 2.0] }; bPose = aPose; aFace = peace ? { eyes: "happy", mouth: "grin" } : { eyes: "angry", brow: "angry" }; bFace = aFace;
    aBob = peace ? 0 : Math.abs(Math.sin(T * 9)) * 0.06; bBob = peace ? 0 : Math.abs(Math.sin(T * 9 + 1)) * 0.06; }
  if (id === "SH16" || id === "SH17") { sit = false; ax = -0.42; bx = 0.42; aRot = 0.25; bRot = -0.25; windows = 1; extras = 1;
    cam = id === "SH16" ? { pos: L([0, 1.95, 6.0], [0, 1.9, 5.0], eio(k)), look: [0, 1.5, 0], fov: 46 } : { pos: [Math.sin(lt * 0.4) * 6, 2.4, Math.cos(lt * 0.4) * 6], look: [0, 1.5, 0], fov: 46 };
    aPose = { rArm: [0.3, 1.45, 1.4], lArm: [0.3, 0.6, 0.3] }; bPose = { lArm: [0.3, 1.45, 1.4], rArm: [1.6 + Math.sin(T * 8) * 0.2, 0.4, 0.3] }; aFace = { eyes: "happy", mouth: "grin", blush: 0.6 }; bFace = { eyes: "happy", mouth: "grin", blush: 0.6, talk: tb }; }

  const cz = sit || atTable ? 0.1 : 1.1;
  if (!sit && !atTable) { cam.pos = [cam.pos[0], cam.pos[1], cam.pos[2] + 1.0]; cam.look = [cam.look[0], cam.look[1], cam.look[2] + 1.0]; }
  const sx = shake ? sn(T, 1) * shake : 0, sy = shake ? sn(T + 9, 1.3) * shake : 0;
  return (
    <>
      <Cam pos={[cam.pos[0] + sx, cam.pos[1] + sy, cam.pos[2]]} look={cam.look} fov={cam.fov} />
      <primitive attach="background" object={sky} />
      <fog attach="fog" args={["#CFE6F7", 40, 320]} />
      <hemisphereLight args={["#FFFFFF", "#7A8A6A", 0.9 * light]} />
      <directionalLight position={[6, 12, 8]} intensity={2.0 * light} color={tint} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}
        shadow-camera-left={-12} shadow-camera-right={12} shadow-camera-top={12} shadow-camera-bottom={-12} />
      <ambientLight intensity={0.25 * light} />
      {/* tanah & jalan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[400, 400]} /><meshToonMaterial color="#8DBE6A" /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1]} receiveShadow><planeGeometry args={[60, 7]} /><meshToonMaterial color="#7D8590" /></mesh>
      {[-24, -16, -8, 0, 8, 16, 24].map((x) => <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.02, 1]}><planeGeometry args={[3, 0.2]} /><meshBasicMaterial color="#F4F4F2" /></mesh>)}
      <KLCC pos={[12, -4, -230]} s={1.7} />
      {[-30, -18, 22, 34].map((x, i) => <mesh key={i} position={[x * 2, 10 + i * 3, -170]}><boxGeometry args={[9, 22 + i * 6, 9]} /><meshStandardMaterial color="#B9CFE0" /></mesh>)}
      {[["#F7C8C8", -10.5, "#E7B48F"], ["#C8E3F7", -6.8, "#C98B5E"], ["#F7EBC0", -3.1, "#F2C9A5"], ["#D3F0D0", 3.1, "#D9A57E"], ["#E6D3F7", 6.8, "#E0A37A"], ["#FFD9B3", 10.5, "#C68A5E"]].map(([c, x, kp], i) => (
        <Rumah key={i} pos={[x as number, 0, -7]} color={c as string} open={clamp(windows * 1.6 - i * 0.12)} kepala={kp as string} />))}
      {[-14, -8.7, 8.7, 14].map((x) => <Pokok key={x} pos={[x, 0, -4]} s={1.2} />)}
      <Awan pos={[-12, 14, -40]} s={3} /><Awan pos={[14, 18, -50]} s={3.5} /><Awan pos={[2, 22, -70]} s={4} />
      {cloud > 0 && <group position={[bx, 3.3 + (1 - cloud) * 2, 0]} scale={cloud}><Awan pos={[0, 0, 0]} s={0.55} dark />
        {[-0.3, 0, 0.3].map((x, i) => <mesh key={i} position={[x, -0.6 - ((T * 3 + i * 0.3) % 1) * 0.8, 0]}><sphereGeometry args={[0.04, 6, 5]} /><meshBasicMaterial color="#7EC8F2" /></mesh>)}</group>}
      {/* meja & kerusi */}
      <MejaMamak pos={[0, 0, -0.2]} shake={id === "SH10" && T > sh.mula + 3.4 ? 1 : 0} />
      <Kerusi pos={[-1.15, 0, 0.05]} rotY={0.75 + Math.PI / 2 - 1.57} />
      <Kerusi pos={[1.15, 0, 0.05]} rotY={-0.75} fall={id === "SH12" || id === "SH13" || id === "SH14" ? chairFall || 1 : 0} />
      {/* watak */}
      <Watak r={A} pos={[ax, 0, cz + azOff]} rotY={aRot} pose={{ ...aPose, sit }} face={aFace} bob={aBob} />
      <Watak r={B} pos={[bx, 0, cz + bzOff]} rotY={bRot} pose={{ ...bPose, sit }} face={bFace} bob={bBob} />
      <Bau t={T} on={stink} pos={[bx, 2.2, cz]} />
      <group position={[0, 0, cz]}><Debu t={T} on={dust} n={70} r={2.6} /></group>
      {extras > 0 && <>
        <Watak r={PAKCIK} pos={[-3.8, 0, -2.6 + (1 - extras) * -2]} rotY={0.5} pose={{ rArm: [2.6, 0.2, 0.3 + Math.sin(T * 8) * 0.3] }} face={{ eyes: "happy", mouth: "o" }} scale={0.95} />
        <Watak r={BUDAK} pos={[3.6, 0, -2.4 + (1 - extras) * -2]} rotY={-0.5} pose={{ rArm: [2.8, 0.3, 0.2], lArm: [2.8, 0.3, 0.2] }} face={{ eyes: "star", mouth: "o" }} scale={0.75} bob={Math.abs(Math.sin(T * 10)) * 0.15} />
      </>}
      {(id === "SH16" || id === "SH17") && [...Array(40)].map((_, i) => { const x = ((i * 1.37) % 6) - 3, y = 4 - ((T * (0.8 + (i % 5) * 0.15) + i * 0.37) % 4.5), z = ((i * 2.11) % 3) - 1.5;
        return <mesh key={i} position={[x, y, z]} rotation={[T * 3 + i, T * 2, 0]}><boxGeometry args={[0.08, 0.14, 0.01]} /><meshBasicMaterial color={["#E53935", "#FFD23F", "#4F8FD6", "#59B36A", "#FFFFFF"][i % 5]} /></mesh>; })}
    </>
  );
};
