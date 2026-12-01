// Kit 3D Janimation: bahan toon bergaris luar, watak chibi berangka (rig ringkas), set bandar/taman Malaysia.
import React, { useMemo } from "react";
import * as THREE from "three";

// ---------- bahan ----------
let _grad: THREE.DataTexture | null = null;
export const toonGrad = () => {
  if (_grad) return _grad;
  const d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  _grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat); _grad.minFilter = _grad.magFilter = THREE.NearestFilter; _grad.needsUpdate = true; return _grad;
};
const OUT = new THREE.MeshBasicMaterial({ color: "#1d1416", side: THREE.BackSide });

/** Mesh toon dengan garis luar "inverted hull". */
export const Toon: React.FC<{ geo: React.ReactNode; color: string; pos?: [number, number, number]; rot?: [number, number, number]; scale?: number | [number, number, number];
  outline?: number; emissive?: string; shadow?: boolean; opacity?: number }> = ({ geo, color, pos, rot, scale, outline = 0.04, emissive, shadow = true, opacity }) => {
  const s = typeof scale === "number" ? [scale, scale, scale] : scale || [1, 1, 1];
  return (
    <group position={pos} rotation={rot as any} scale={s as any}>
      <mesh castShadow={shadow} receiveShadow>
        {geo}
        <meshToonMaterial color={color} gradientMap={toonGrad()} emissive={emissive || "#000"} transparent={opacity !== undefined} opacity={opacity ?? 1} />
      </mesh>
      {outline > 0 && <mesh scale={1 + outline} material={OUT}>{geo}</mesh>}
    </group>
  );
};
export const Basic: React.FC<{ geo: React.ReactNode; color: string; pos?: any; rot?: any; scale?: any; opacity?: number }> = ({ geo, color, pos, rot, scale, opacity }) => (
  <mesh position={pos} rotation={rot} scale={scale}>{geo}<meshBasicMaterial color={color} transparent={opacity !== undefined} opacity={opacity ?? 1} /></mesh>
);

// ---------- watak ----------
export type Muka = { eyes?: "normal" | "shock" | "half" | "closed" | "happy" | "angry" | "star"; brow?: "normal" | "up" | "angry" | "sad"; talk?: number; mouth?: "smile" | "frown" | "flat" | "o" | "grin";
  blush?: number; sweat?: number; tears?: number; look?: number; green?: number };
export type Pose = { lArm?: [number, number, number]; rArm?: [number, number, number]; lLeg?: number; rLeg?: number; sit?: boolean; lean?: number; turnHead?: number; nod?: number; muscle?: number };
export type Rupa = { skin: string; shirt: string; shirt2?: string; pants: string; shoe: string; hair: string; style: "spiky" | "messy" | "cap"; cap?: string; chain?: boolean; jersey?: boolean };

const Arm: React.FC<{ side: 1 | -1; a: [number, number, number]; shirt: string; skin: string; muscle?: number; long?: boolean }> = ({ side, a, shirt, skin, muscle = 0 }) => {
  // a = [angkat ke depan (x), angkat ke sisi (z), bengkok siku]
  return (
    <group position={[side * 0.43, 1.2, 0]} rotation={[-a[0], 0, side * a[1]]}>
      <Toon geo={<sphereGeometry args={[0.15, 16, 12]} />} color={shirt} />
      <Toon geo={<capsuleGeometry args={[0.095 + muscle * 0.08, 0.26, 6, 12]} />} color={skin} pos={[0, -0.2, 0]} scale={[1 + muscle * 0.6, 1, 1 + muscle * 0.6]} />
      <Toon geo={<cylinderGeometry args={[0.13, 0.12, 0.16, 14]} />} color={shirt} pos={[0, -0.05, 0]} />
      <group position={[0, -0.38, 0]} rotation={[-a[2], 0, 0]}>
        <Toon geo={<capsuleGeometry args={[0.085, 0.24, 6, 12]} />} color={skin} pos={[0, -0.16, 0]} />
        <Toon geo={<sphereGeometry args={[0.11, 16, 12]} />} color={skin} pos={[0, -0.34, 0]} />
      </group>
    </group>
  );
};

export const Watak: React.FC<{ r: Rupa; pose?: Pose; face?: Muka; pos?: [number, number, number]; rotY?: number; scale?: number; bob?: number }> = ({ r, pose = {}, face = {}, pos = [0, 0, 0], rotY = 0, scale = 1, bob = 0 }) => {
  const e = face.eyes || "normal", talk = Math.max(0, Math.min(1, face.talk || 0));
  const sitY = pose.sit ? -0.42 : 0;
  const eyeScaleY = e === "half" ? 0.45 : e === "closed" || e === "happy" ? 0.12 : e === "shock" ? 1.25 : 1;
  const browRot = face.brow === "angry" ? 0.35 : face.brow === "sad" ? -0.35 : 0, browY = face.brow === "up" ? 0.36 : 0.29;
  const skinFace = face.green ? new THREE.Color(r.skin).lerp(new THREE.Color("#8BC34A"), face.green * 0.6).getStyle() : r.skin;
  return (
    <group position={[pos[0], pos[1] + bob, pos[2]]} rotation={[0, rotY, 0]} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}><circleGeometry args={[0.55, 24]} /><meshBasicMaterial color="#000" transparent opacity={0.22} /></mesh>
      {/* kaki */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.15, 0.62 + sitY, 0]} rotation={[pose.sit ? -1.45 : (s < 0 ? pose.lLeg : pose.rLeg) || 0, 0, 0]}>
          <Toon geo={<capsuleGeometry args={[0.12, 0.36, 6, 12]} />} color={r.pants} pos={[0, -0.3, 0]} />
          <group position={[0, -0.58, 0]} rotation={[pose.sit ? 1.45 : 0, 0, 0]}>
            <Toon geo={<capsuleGeometry args={[0.11, 0.2, 6, 12]} />} color={r.pants} pos={[0, pose.sit ? -0.15 : 0, 0]} />
            <Toon geo={<boxGeometry args={[0.24, 0.12, 0.36]} />} color={r.shoe} pos={[0, pose.sit ? -0.36 : -0.2, 0.08]} />
          </group>
        </group>
      ))}
      <group position={[0, sitY, 0]} rotation={[pose.lean || 0, 0, 0]}>
        {/* badan */}
        <Toon geo={<cylinderGeometry args={[0.38, 0.33, 0.66, 20]} />} color={r.shirt} pos={[0, 0.98, 0]} />
        <Toon geo={<sphereGeometry args={[0.38, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />} color={r.shirt} pos={[0, 1.3, 0]} scale={[1, 0.45, 1]} />
        {r.jersey && [0.85, 1.05].map((y) => <Basic key={y} geo={<cylinderGeometry args={[0.386, 0.37, 0.08, 20, 1, true]} />} color={r.shirt2 || "#E53935"} pos={[0, y, 0]} />)}
        {r.chain && <Toon geo={<torusGeometry args={[0.2, 0.025, 8, 24]} />} color="#E1B53C" pos={[0, 1.22, 0.24]} rot={[1.2, 0, 0]} outline={0} />}
        <Arm side={-1} a={pose.lArm || [0.1, 0.12, 0.2]} shirt={r.shirt} skin={r.skin} />
        <Arm side={1} a={pose.rArm || [0.1, 0.12, 0.2]} shirt={r.shirt} skin={r.skin} muscle={pose.muscle} />
        {/* kepala */}
        <group position={[0, 1.88, 0]} rotation={[pose.nod || 0, pose.turnHead || 0, 0]}>
          <Toon geo={<sphereGeometry args={[0.56, 28, 22]} />} color={skinFace} />
          {[-1, 1].map((s) => <Toon key={s} geo={<sphereGeometry args={[0.13, 12, 10]} />} color={r.skin} pos={[s * 0.55, -0.02, 0]} scale={[0.6, 1, 1]} />)}
          {/* rambut */}
          {r.style !== "cap" && <Toon geo={<sphereGeometry args={[0.585, 26, 18, 0, Math.PI * 2, 0, Math.PI * 0.42]} />} color={r.hair} pos={[0, 0.03, -0.02]} />}
          {r.style === "spiky" && [-0.3, -0.1, 0.1, 0.3].map((x, i) => <Toon key={i} geo={<coneGeometry args={[0.12, 0.34, 8]} />} color={r.hair} pos={[x, 0.55, 0.1]} rot={[0.5, 0, -x]} />)}
          {r.style === "messy" && [[-0.35, 0.35], [0, 0.5], [0.35, 0.36], [0.2, 0.25]].map(([x, z], i) => <Toon key={i} geo={<sphereGeometry args={[0.16, 10, 8]} />} color={r.hair} pos={[x, 0.42, z * 0.6]} />)}
          {r.style === "cap" && <>
            <Toon geo={<sphereGeometry args={[0.6, 26, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />} color={r.cap || "#111"} pos={[0, 0.04, 0]} />
            <Toon geo={<cylinderGeometry args={[0.36, 0.36, 0.04, 20, 1, false, 0, Math.PI]} />} color={r.cap || "#111"} pos={[0, 0.2, -0.55]} rot={[0, Math.PI, 0]} />
            <Toon geo={<sphereGeometry args={[0.04, 8, 6]} />} color="#fff" pos={[0, 0.62, 0]} outline={0} /></>}
          {/* muka */}
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.2, 0.04, 0.49]} rotation={[0, s * 0.18, 0]}>
              {e === "star" ? <Basic geo={<octahedronGeometry args={[0.12, 0]} />} color="#FFD23F" /> : <>
                <mesh scale={[0.13, 0.17 * eyeScaleY, 0.06]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color={e === "closed" || e === "happy" ? "#1d1416" : "#ffffff"} /></mesh>
                {eyeScaleY > 0.3 && <Basic geo={<sphereGeometry args={[e === "shock" ? 0.035 : 0.075, 12, 10]} />} color={e === "angry" ? "#7A0018" : "#1d1416"} pos={[(face.look || 0) * 0.04, -0.01, 0.05]} />}
                {eyeScaleY > 0.3 && <Basic geo={<sphereGeometry args={[0.025, 8, 6]} />} color="#ffffff" pos={[-0.03, 0.04, 0.1]} />}
              </>}
              <Basic geo={<boxGeometry args={[0.2, 0.045, 0.03]} />} color={r.hair} pos={[0, browY - 0.04, 0.02]} rot={[0, 0, s * browRot]} />
            </group>
          ))}
          <Toon geo={<sphereGeometry args={[0.07, 12, 10]} />} color={new THREE.Color(r.skin).multiplyScalar(0.88).getStyle()} pos={[0, -0.1, 0.55]} outline={0} />
          {/* mulut */}
          {talk > 0.05 || face.mouth === "o" ? (
            <group position={[0, -0.27, 0.5]}>
              <mesh scale={[0.15 + talk * 0.05, 0.04 + Math.max(talk, face.mouth === "o" ? 0.5 : 0) * 0.13, 0.05]}><sphereGeometry args={[1, 16, 12]} /><meshBasicMaterial color="#5A1020" /></mesh>
              <mesh position={[0, -0.03 - talk * 0.04, 0.02]} scale={[0.09, 0.03 + talk * 0.04, 0.04]}><sphereGeometry args={[1, 12, 10]} /><meshBasicMaterial color="#E86B6B" /></mesh>
            </group>
          ) : (
            <mesh position={[0, face.mouth === "frown" ? -0.32 : -0.22, 0.53]} rotation={[0, 0, face.mouth === "frown" ? 0 : Math.PI]}>
              <torusGeometry args={[face.mouth === "grin" ? 0.15 : 0.1, 0.022, 8, 20, face.mouth === "flat" ? 0.01 : Math.PI]} />
              <meshBasicMaterial color="#1d1416" />
            </mesh>
          )}
          {face.mouth === "flat" && talk <= 0.05 && <Basic geo={<boxGeometry args={[0.18, 0.03, 0.02]} />} color="#1d1416" pos={[0, -0.27, 0.54]} />}
          {(face.blush || 0) > 0 && [-1, 1].map((s) => <Basic key={s} geo={<circleGeometry args={[0.08, 16]} />} color="#FF6F8E" pos={[s * 0.32, -0.15, 0.48]} rot={[0, s * 0.5, 0]} opacity={0.6 * (face.blush || 0)} />)}
          {(face.sweat || 0) > 0 && <Toon geo={<sphereGeometry args={[0.07, 10, 8]} />} color="#9FD8FF" pos={[0.45, 0.28, 0.3]} scale={[0.8, 1.3, 0.8]} outline={0.06} />}
          {(face.tears || 0) > 0 && [-1, 1].map((s) => <Basic key={s} geo={<boxGeometry args={[0.06, 0.5 * (face.tears || 0), 0.02]} />} color="#7EC8F2" pos={[s * 0.2, -0.12 - 0.25 * (face.tears || 0), 0.52]} />)}
        </group>
      </group>
    </group>
  );
};

// ---------- set ----------
export const skyTexture = (stops: [number, string][]) => {
  const c = document.createElement("canvas"); c.width = 4; c.height = 512; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 512); stops.forEach(([p, col]) => gr.addColorStop(p, col)); g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

export const KLCC: React.FC<{ pos: [number, number, number]; s?: number }> = ({ pos, s = 1 }) => {
  const tower = (x: number) => (
    <group position={[x, 0, 0]}>
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[0, 4 + i * 7.2, 0]} castShadow><cylinderGeometry args={[3.4 - i * 0.42, 3.6 - i * 0.42, 7.2, 8]} /><meshStandardMaterial color="#C9D6E3" metalness={0.65} roughness={0.3} /></mesh>)}
      {[0, 1, 2, 3, 4, 5].map((i) => <mesh key={"r" + i} position={[0, 0.6 + i * 7.2 + 3.6, 0]}><cylinderGeometry args={[3.55 - i * 0.42, 3.55 - i * 0.42, 0.25, 8]} /><meshBasicMaterial color="#8FA4BA" /></mesh>)}
      <mesh position={[0, 47, 0]}><coneGeometry args={[0.35, 9, 8]} /><meshStandardMaterial color="#9FB3C8" metalness={0.8} roughness={0.2} /></mesh>
    </group>
  );
  return <group position={pos} scale={s}>{tower(-6)}{tower(6)}<mesh position={[0, 25, 0]}><boxGeometry args={[9, 1, 1.6]} /><meshStandardMaterial color="#9FB3C8" metalness={0.5} /></mesh></group>;
};

export const Rumah: React.FC<{ pos: [number, number, number]; color: string; open?: number; kepala?: string; rotY?: number }> = ({ pos, color, open = 0, kepala, rotY = 0 }) => (
  <group position={pos} rotation={[0, rotY, 0]}>
    <Toon geo={<boxGeometry args={[3.2, 3.2, 3]} />} color={color} pos={[0, 1.6, 0]} outline={0.015} />
    <Toon geo={<cylinderGeometry args={[2.1, 2.1, 3.3, 3, 1]} />} color="#B5543C" pos={[0, 3.75, 0]} rot={[Math.PI / 2, 0, Math.PI / 2]} scale={[1, 1, 0.55]} outline={0.015} />
    <Toon geo={<boxGeometry args={[0.8, 1.5, 0.1]} />} color="#8C5A3C" pos={[-0.7, 0.75, 1.52]} outline={0.02} />
    <Basic geo={<boxGeometry args={[1.0, 0.9, 0.06]} />} color={open > 0.05 ? "#FFE39A" : "#3B5B8C"} pos={[0.7, 1.9, 1.52]} />
    {[-1, 1].map((s) => <group key={s} position={[0.7 + s * 0.5, 1.9, 1.55]} rotation={[0, -s * open * 1.9, 0]}><Toon geo={<boxGeometry args={[0.5, 0.9, 0.06]} />} color="#2E7D5B" pos={[-s * 0.25, 0, 0]} outline={0.03} /></group>)}
    {kepala && open > 0.5 && <group position={[0.7, 1.75, 1.45]} scale={0.7 * Math.min(1, (open - 0.5) * 2)}>
      <Toon geo={<sphereGeometry args={[0.4, 16, 12]} />} color={kepala} />
      {[-1, 1].map((s) => <Basic key={s} geo={<sphereGeometry args={[0.06, 8, 6]} />} color="#1d1416" pos={[s * 0.13, 0.05, 0.37]} />)}
      <Basic geo={<sphereGeometry args={[0.07, 8, 6]} />} color="#5A1020" pos={[0, -0.13, 0.37]} />
    </group>}
    {/* pagar */}
    {[...Array(7)].map((_, i) => <Toon key={i} geo={<boxGeometry args={[0.08, 0.8, 0.08]} />} color="#FAFAFA" pos={[-1.5 + i * 0.5, 0.4, 2.3]} outline={0.05} />)}
    <Toon geo={<boxGeometry args={[3.2, 0.08, 0.08]} />} color="#FAFAFA" pos={[0, 0.75, 2.3]} outline={0.05} />
  </group>
);

export const Pokok: React.FC<{ pos: [number, number, number]; s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    <Toon geo={<cylinderGeometry args={[0.15, 0.22, 1.8, 10]} />} color="#7A5232" pos={[0, 0.9, 0]} />
    {[[0, 2.3, 0, 1], [0.6, 2.0, 0.2, 0.7], [-0.6, 2.0, -0.1, 0.75], [0, 2.9, 0, 0.7]].map(([x, y, z, r], i) => <Toon key={i} geo={<icosahedronGeometry args={[r, 1]} />} color={i % 2 ? "#4E9A4E" : "#5DB25D"} pos={[x, y, z]} />)}
  </group>
);

export const MejaMamak: React.FC<{ pos: [number, number, number]; shake?: number }> = ({ pos, shake = 0 }) => (
  <group position={[pos[0] + Math.sin(shake * 80) * 0.03 * Math.min(1, shake), pos[1], pos[2]]}>
    <Toon geo={<cylinderGeometry args={[0.9, 0.9, 0.07, 32]} />} color="#D5DADF" pos={[0, 1.1, 0]} />
    <Toon geo={<cylinderGeometry args={[0.07, 0.07, 1.1, 10]} />} color="#8A9099" pos={[0, 0.55, 0]} />
    <Toon geo={<cylinderGeometry args={[0.45, 0.45, 0.05, 20]} />} color="#8A9099" pos={[0, 0.03, 0]} />
    {[-0.35, 0.35].map((x) => <group key={x} position={[x, 1.28, 0.15]}>
      <Toon geo={<cylinderGeometry args={[0.1, 0.085, 0.28, 16]} />} color="#D19A5B" opacity={0.92} />
      <Basic geo={<cylinderGeometry args={[0.1, 0.1, 0.05, 16]} />} color="#F7E7C9" pos={[0, 0.15, 0]} />
    </group>)}
  </group>
);

export const Kerusi: React.FC<{ pos: [number, number, number]; rotY?: number; color?: string; fall?: number }> = ({ pos, rotY = 0, color = "#E53935", fall = 0 }) => (
  <group position={pos} rotation={[0, rotY, -fall * 1.4]}>
    <Toon geo={<boxGeometry args={[0.6, 0.06, 0.6]} />} color={color} pos={[0, 0.55, 0]} />
    <Toon geo={<boxGeometry args={[0.6, 0.6, 0.06]} />} color={color} pos={[0, 0.85, -0.28]} />
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <Toon key={i} geo={<cylinderGeometry args={[0.03, 0.03, 0.55, 6]} />} color={color} pos={[a * 0.25, 0.27, b * 0.25]} />)}
  </group>
);

export const Debu: React.FC<{ t: number; n?: number; r?: number; on?: number }> = ({ t, n = 60, r = 3, on = 1 }) => {
  const pts = useMemo(() => [...Array(n)].map((_, i) => ({ a: (i * 2.399) % (Math.PI * 2), d: 0.6 + ((i * 7.31) % 1) * r, h: ((i * 3.7) % 1) * 1.5, s: 0.04 + ((i * 5.1) % 1) * 0.08 })), [n, r]);
  if (on <= 0) return null;
  return <group>{pts.map((p, i) => { const a = p.a + t * (1.5 + (i % 3) * 0.4); return <mesh key={i} position={[Math.cos(a) * p.d, 0.1 + p.h + Math.sin(t * 3 + i) * 0.1, Math.sin(a) * p.d]} scale={p.s * on}><sphereGeometry args={[1, 6, 5]} /><meshBasicMaterial color="#D9C7A8" transparent opacity={0.7} /></mesh>; })}</group>;
};

export const Bau: React.FC<{ t: number; on: number; pos: [number, number, number] }> = ({ t, on, pos }) => {
  if (on <= 0) return null;
  return <group position={pos}>{[0, 1, 2].map((i) => { const k = (t * 0.8 + i / 3) % 1; return <mesh key={i} position={[(i - 1) * 0.5, k * 1.6, 0.2]} rotation={[0, 0, Math.sin(t * 4 + i) * 0.4]} scale={on}><torusGeometry args={[0.18, 0.04, 6, 16, Math.PI * 1.4]} /><meshBasicMaterial color="#7CB342" transparent opacity={1 - k} /></mesh>; })}</group>;
};

export const Awan: React.FC<{ pos: [number, number, number]; s?: number; dark?: boolean }> = ({ pos, s = 1, dark }) => (
  <group position={pos} scale={s}>{[[0, 0, 0, 1], [1, -0.2, 0, 0.8], [-1, -0.2, 0, 0.8], [0.5, 0.4, 0, 0.7]].map(([x, y, z, r], i) => <Toon key={i} geo={<icosahedronGeometry args={[r, 1]} />} color={dark ? "#4A4E69" : "#FFFFFF"} pos={[x, y, z]} outline={0.02} />)}</group>
);
