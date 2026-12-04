// Latar & prop vektor rata (gaya ilustrasi bersih, tanpa garis luar) + kesan khas.
import React from "react";
import { Kepala, OL, Rupa, Muka, clamp, shade, sparkle, star } from "./kit";

export const Awan: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = "#FFFFFF", o = 0.95 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={20} rx={150} ry={34} fill={c} />
    <circle cx={-60} cy={0} r={48} fill={c} /><circle cx={0} cy={-26} r={64} fill={c} /><circle cx={70} cy={-2} r={46} fill={c} />
  </g>
);

const Menara: React.FC<{ x: number; base: number; h: number; c: string; hi: string }> = ({ x, base, h, c, hi }) => {
  const tiers = [[60, 0.0], [54, 0.42], [46, 0.62], [38, 0.76], [28, 0.86], [18, 0.92]];
  return (<g>
    {tiers.map(([w, f], i) => { const y0 = base - h * f, y1 = base - h * (tiers[i + 1]?.[1] ?? 0.96);
      return <g key={i}><rect x={x - w} y={y1} width={w * 2} height={y0 - y1} fill={c} /><rect x={x - w} y={y1} width={w * 0.55} height={y0 - y1} fill={hi} opacity={0.7} />
        {[...Array(Math.floor((y0 - y1) / 16))].map((_, j) => <rect key={j} x={x - w + 4} y={y1 + 6 + j * 16} width={w * 2 - 8} height={3} fill="#FFFFFF" opacity={0.18} />)}</g>; })}
    <path d={`M ${x - 6} ${base - h * 0.96} L ${x} ${base - h * 1.16} L ${x + 6} ${base - h * 0.96} Z`} fill={c} />
  </g>);
};
/** Langit KL jauh + KLCC (lapisan paralaks jauh). */
export const Skyline: React.FC<{ glow?: number; t: number }> = ({ glow = 0, t }) => {
  const c = "#AFC6E3", c2 = "#C3D5EC";
  const blds = [[-700, 260], [-560, 340], [-430, 220], [-300, 300], [-170, 380], [-40, 250], [80, 320], [200, 230], [330, 290], [480, 250], [980, 300], [1100, 360], [1230, 240], [1350, 320], [1480, 280], [1620, 350], [1760, 260]];
  const kx = 760, base = 860, H = 640;
  return (<g>
    {blds.map(([x, h], i) => <g key={i}><rect x={x} y={base - h} width={110} height={h} fill={i % 2 ? c2 : c} />
      {[...Array(Math.floor(h / 40))].map((_, j) => <rect key={j} x={x + 14} y={base - h + 16 + j * 40} width={82} height={12} fill="#FFFFFF" opacity={0.25} />)}</g>)}
    <Menara x={kx - 78} base={base} h={H} c="#B9CBE2" hi="#E6EEF8" />
    <Menara x={kx + 78} base={base} h={H} c="#B9CBE2" hi="#E6EEF8" />
    <rect x={kx - 30} y={base - H * 0.43} width={60} height={14} fill="#B9CBE2" />
    <path d={`M ${kx - 30} ${base - H * 0.43 + 14} L ${kx} ${base - H * 0.33} L ${kx + 30} ${base - H * 0.43 + 14}`} stroke="#B9CBE2" strokeWidth={8} fill="none" />
    {glow > 0 && <g opacity={glow}>{[[kx - 78, base - H * 1.17, 46], [kx + 78, base - H * 1.17, 46], [kx + 150, base - H * 0.8, 30], [kx - 160, base - H * 0.6, 26]].map(([x, y, R], i) => {
      const k = 0.6 + 0.4 * Math.sin(t * 8 + i * 2); return <path key={i} d={sparkle(x, y, R * k)} fill="#FFF6C8" />; })}
      <circle cx={kx} cy={base - H * 0.7} r={300} fill="url(#klccGlow)" /></g>}
    <defs><radialGradient id="klccGlow"><stop offset="0" stopColor="#FFF3C4" stopOpacity={0.6} /><stop offset="1" stopColor="#FFF3C4" stopOpacity={0} /></radialGradient></defs>
  </g>);
};

export const Pokok: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-12} y={-150} width={24} height={150} fill="#8A6146" />
    <circle cx={0} cy={-200} r={90} fill="#5EAA5E" /><circle cx={-70} cy={-150} r={60} fill="#5EAA5E" /><circle cx={70} cy={-150} r={62} fill="#5EAA5E" />
    <circle cx={-20} cy={-230} r={50} fill="#79C277" /><circle cx={50} cy={-185} r={38} fill="#79C277" />
  </g>
);

export type Jiran = { r: Rupa; face: Muka };
/** Deretan rumah teres dua tingkat. open: 0..1 tingkap atas terbuka (jiran menjenguk). */
export const RumahTeres: React.FC<{ base: number; open: number; t: number; jiran: Jiran[]; lw: number }> = ({ base, open, t, jiran, lw }) => {
  const cols = ["#F6D7C3", "#CFE3F3", "#F3E7B9", "#D5EBCF", "#E6D6F2", "#FBD9B8", "#CDE7E4", "#F6C9CF"];
  const W = 300, x0 = -900;
  return (<g>
    {cols.concat(cols).slice(0, 10).map((c, i) => {
      const x = x0 + i * W, k = clamp(open * 1.8 - ((i * 0.37) % 1) * 0.8), j = jiran[i % jiran.length];
      const wx = x + 150, wy = base - 300;
      return (<g key={i}>
        <path d={`M ${x - 10} ${base - 380} L ${x + 40} ${base - 470} L ${x + W - 40} ${base - 470} L ${x + W + 10} ${base - 380} Z`} fill="#C8694A" />
        <path d={`M ${x + 40} ${base - 470} L ${x + W - 40} ${base - 470} L ${x + W - 30} ${base - 452} L ${x + 30} ${base - 452} Z`} fill="#A9543B" />
        <rect x={x} y={base - 380} width={W} height={380} fill={c} />
        <rect x={x} y={base - 380} width={14} height={380} fill="#000" opacity={0.06} />
        <rect x={x} y={base - 200} width={W} height={14} fill={shade(c, -0.1)} />
        {/* tingkap atas */}
        <rect x={wx - 70} y={wy - 50} width={140} height={110} fill="#3E4E66" />
        {k > 0 && <g transform={`translate(${wx},${wy + 60 + (1 - k) * 60}) scale(0.36)`} opacity={k}><Kepala r={j.r} face={j.face} lw={lw / 0.36} t={t} phase={i} /></g>}
        <rect x={wx - 70} y={wy + 52} width={140} height={20} fill={c} />
        <g transform={`translate(${wx - 70},${wy - 50}) scale(${1 - k * 0.85},1)`}><rect width={70} height={110} fill="#9CC7E8" stroke="#FFFFFF" strokeWidth={6} /><path d="M 35 0 V 110" stroke="#FFFFFF" strokeWidth={4} /></g>
        <g transform={`translate(${wx + 70},${wy - 50}) scale(${-(1 - k * 0.85)},1)`}><rect width={70} height={110} fill="#9CC7E8" stroke="#FFFFFF" strokeWidth={6} /><path d="M 35 0 V 110" stroke="#FFFFFF" strokeWidth={4} /></g>
        <rect x={wx - 80} y={wy + 60} width={160} height={10} fill="#FFFFFF" />
        {/* tingkat bawah: pintu & gril */}
        <rect x={x + 30} y={base - 160} width={90} height={160} fill="#8A5A3C" />
        <rect x={x + 150} y={base - 150} width={120} height={90} fill="#3E4E66" />
        {[...Array(7)].map((_, g) => <rect key={g} x={x + 152 + g * 17} y={base - 150} width={4} height={90} fill="#FFFFFF" opacity={0.85} />)}
        {/* pagar */}
        <rect x={x} y={base - 60} width={W} height={60} fill="#FFFFFF" opacity={0.9} />
        {[...Array(12)].map((_, g) => <rect key={g} x={x + 10 + g * 24} y={base - 56} width={6} height={52} fill="#7D8A99" />)}
      </g>);
    })}
  </g>);
};

export const Jalan: React.FC<{ y: number }> = ({ y }) => (<g>
  <rect x={-1400} y={y} width={4000} height={26} fill="#C9CED6" />
  <rect x={-1400} y={y + 26} width={4000} height={150} fill="#7E8794" />
  {[...Array(24)].map((_, i) => <rect key={i} x={-1400 + i * 180} y={y + 96} width={100} height={10} fill="#F4F4F2" />)}
  <rect x={-1400} y={y + 176} width={4000} height={18} fill="#B7BEC8" />
</g>);

/** Lantai kedai mamak + bumbung kanvas. */
export const Lantai: React.FC<{ y: number }> = ({ y }) => (<g>
  <rect x={-1400} y={y} width={4000} height={2200} fill="#E9DFD2" />
  {[...Array(14)].map((_, i) => <rect key={i} x={-1400} y={y + 40 + i * i * 9 + i * 30} width={4000} height={3} fill="#D6C9B8" />)}
  {[...Array(40)].map((_, i) => <path key={i} d={`M ${-1400 + i * 110} ${y} L ${-1400 + i * 110 + (i * 110 - 1940) * 0.9} ${y + 2200}`} stroke="#D6C9B8" strokeWidth={3} />)}
</g>);
export const Kanvas: React.FC<{ y: number; t: number }> = ({ y, t }) => (<g>
  {[...Array(28)].map((_, i) => <rect key={i} x={-1400 + i * 120} y={y - 400} width={60} height={400} fill={i % 2 ? "#FFFFFF" : "#2E9E6A"} />)}
  {[...Array(56)].map((_, i) => <path key={i} d={`M ${-1400 + i * 60} ${y} q 30 44 60 0 Z`} fill={Math.floor(i / 1) % 2 ? "#FFFFFF" : "#2E9E6A"} />)}
  <rect x={-1400} y={y - 14} width={4000} height={14} fill="#000" opacity={0.08} />
  {[...Array(9)].map((_, i) => { const x = -200 + i * 190, sway = Math.sin(t * 1.5 + i) * 3; return <g key={i}>
    <path d={`M ${x} ${y + 30} L ${x + sway} ${y + 90}`} stroke="#444" strokeWidth={3} />
    <circle cx={x + sway} cy={y + 104} r={16} fill="#FFE9A8" /><circle cx={x + sway} cy={y + 104} r={34} fill="#FFE9A8" opacity={0.25} /></g>; })}
</g>);

export const Meja: React.FC<{ x: number; y: number; shake?: number; t: number }> = ({ x, y, shake = 0, t }) => {
  const sx = shake ? Math.sin(t * 60) * 4 * shake : 0, top = y - 330;
  return (<g transform={`translate(${x + sx},0)`}>
    <rect x={-130} y={top + 30} width={16} height={y - top - 30} fill="#8E98A4" /><rect x={114} y={top + 30} width={16} height={y - top - 30} fill="#8E98A4" />
    <rect x={-100} y={top + 30} width={12} height={y - top - 40} fill="#77818C" /><rect x={88} y={top + 30} width={12} height={y - top - 40} fill="#77818C" />
    <path d={`M ${-170} ${top} L ${170} ${top} L ${150} ${top - 46} L ${-150} ${top - 46} Z`} fill="#E3E8EE" />
    <rect x={-170} y={top} width={340} height={26} fill="#B9C2CC" />
    <path d={`M -120 ${top - 40} L -40 ${top - 40}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />
  </g>);
};
export const TehTarik: React.FC<{ x: number; y: number; lw: number }> = ({ x, y, lw }) => (<g>
  <path d={`M ${x - 22} ${y - 76} L ${x + 22} ${y - 76} L ${x + 17} ${y} L ${x - 17} ${y} Z`} fill="#E9F4FA" fillOpacity={0.8} stroke={OL} strokeWidth={lw} />
  <path d={`M ${x - 20} ${y - 50} L ${x + 20} ${y - 50} L ${x + 16} ${y - 3} L ${x - 16} ${y - 3} Z`} fill="#C98B4E" />
  <path d={`M ${x - 21} ${y - 64} L ${x + 21} ${y - 64} L ${x + 20} ${y - 50} L ${x - 20} ${y - 50} Z`} fill="#F6E7CC" />
</g>);
export const RotiCanai: React.FC<{ x: number; y: number; lw: number }> = ({ x, y, lw }) => (<g>
  <ellipse cx={x} cy={y} rx={70} ry={16} fill="#FFFFFF" stroke={OL} strokeWidth={lw} />
  <ellipse cx={x - 8} cy={y - 6} rx={48} ry={10} fill="#E8B062" /><path d={`M ${x - 40} ${y - 8} q 30 -8 60 0`} stroke="#C98A3E" strokeWidth={4} fill="none" />
  <ellipse cx={x + 44} cy={y - 10} rx={18} ry={8} fill="#FFFFFF" stroke={OL} strokeWidth={lw * 0.8} /><ellipse cx={x + 44} cy={y - 12} rx={13} ry={4} fill="#E0882F" />
</g>);
/** Kerusi plastik mamak (sisi). fall 0..1 = tumbang ke belakang. */
export const Kerusi: React.FC<{ x: number; y: number; flip?: number; fall?: number; c?: string }> = ({ x, y, flip = 1, fall = 0, c = "#E53935" }) => (
  <g transform={`translate(${x},${y}) scale(${flip},1) translate(-70,0) rotate(${-fall * 84}) translate(70,0)`}>
    <rect x={-70} y={-240} width={150} height={20} rx={6} fill={c} />
    <rect x={-74} y={-440} width={22} height={220} rx={8} fill={shade(c, -0.12)} />
    <rect x={-74} y={-430} width={22} height={60} rx={8} fill={shade(c, 0.15)} />
    <path d={`M -64 -220 L -70 0 M 70 -220 L 76 0`} stroke={shade(c, -0.2)} strokeWidth={14} strokeLinecap="round" />
  </g>
);

// ---------- kesan ----------
export const Bau: React.FC<{ x: number; y: number; t: number; on: number; lw: number }> = ({ x, y, t, on, lw }) => on <= 0 ? null : (
  <g opacity={on}>
    {[-60, 0, 60].map((o, i) => { const k = ((t * 0.9 + i * 0.33) % 1); return <path key={i} d={`M ${x + o} ${y - k * 160} q 18 -20 0 -40 q -18 -20 0 -40 q 18 -20 0 -40`} stroke="#8BC34A" strokeWidth={12} fill="none" strokeLinecap="round" opacity={1 - k} />; })}
    {[0, 1, 2].map((i) => { const a = t * (5 + i) + i * 2, fx = x + Math.cos(a) * (110 + i * 20), fy = y - 120 + Math.sin(a * 1.3) * 60;
      return <g key={i}><ellipse cx={fx - 6} cy={fy - 8} rx={8} ry={5} fill="#FFFFFF" opacity={0.8} transform={`rotate(${Math.sin(t * 60) * 30},${fx},${fy})`} /><circle cx={fx} cy={fy} r={7} fill="#222" /></g>; })}
  </g>);
export const AwanHitam: React.FC<{ x: number; y: number; k: number; t: number; lw: number }> = ({ x, y, k, t }) => k <= 0 ? null : (
  <g transform={`translate(${x},${y - (1 - k) * 120}) scale(${0.5 + 0.5 * k})`} opacity={k}>
    <Awan x={0} y={0} s={0.9} c="#5E6675" o={1} />
    {[0, 1].map((i) => { const ph = (t * 1.2 + i * 0.5) % 1; return <path key={i} d={`M ${-30 + i * 60} ${40 + ph * 140} q 10 -16 0 -26 q -10 10 0 26 Z`} fill="#7EC8F2" opacity={1 - ph} />; })}
  </g>);
export const Debu: React.FC<{ x: number; y: number; t: number; on: number; n?: number; r?: number }> = ({ x, y, t, on, n = 10, r = 220 }) => on <= 0 ? null : (
  <g opacity={on}>{[...Array(n)].map((_, i) => { const ph = (t * 1.4 + i / n) % 1, a = (i / n) * Math.PI * 2;
    return <circle key={i} cx={x + Math.cos(a) * r * (0.5 + ph * 0.6)} cy={y + Math.sin(a) * r * 0.3 - ph * 40} r={34 * (1 - ph) + 10} fill="#EDE3D3" opacity={0.9 * (1 - ph)} />; })}</g>);
export const Percikan: React.FC<{ x: number; y: number; k: number; c?: string; R?: number }> = ({ x, y, k, c = "#FFD23F", R = 90 }) => k <= 0 || k >= 1 ? null : (
  <g opacity={1 - k}>{[...Array(8)].map((_, i) => { const a = (i / 8) * Math.PI * 2, r0 = R * (0.3 + k * 0.7), r1 = r0 + 40 * (1 - k);
    return <path key={i} d={`M ${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L ${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
    <path d={star(x, y, R * 0.45 * (1 - k * 0.5), R * 0.2)} fill={c} /></g>);
export const Kilat: React.FC<{ x1: number; x2: number; y: number; t: number }> = ({ x1, x2, y, t }) => {
  const pts = [...Array(7)].map((_, i) => [x1 + ((x2 - x1) * i) / 6, y + (i % 2 ? -1 : 1) * (14 + 10 * Math.sin(t * 40 + i))]);
  return (<g><path d={"M" + pts.map((p) => p.join(" ")).join(" L")} stroke="#FFF59D" strokeWidth={22} fill="none" strokeLinejoin="round" opacity={0.6} />
    <path d={"M" + pts.map((p) => p.join(" ")).join(" L")} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinejoin="round" /></g>);
};

// ---------- latar skrin penuh (tanpa paralaks) ----------
export const PALET: Record<string, string[]> = {
  siang: ["#6EC1F5", "#A9DBFA", "#FFE6C4", "#FFD3A6"], senja: ["#3E3A7E", "#B8527C", "#F4895A", "#FFC46B"],
  subuh: ["#7FA6D9", "#F2B8C6", "#FFD9A0", "#FFF1C9"], malam: ["#141B3A", "#26306B", "#3E4A8A", "#5A5E9E"],
};
const _hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixC = (a: string, b: string, k: number) => "#" + _hx(a).map((v, i) => Math.round(v + (_hx(b)[i] - v) * clamp(k)).toString(16).padStart(2, "0")).join("");
export const mixPal = (a: string[], b: string[], k: number) => a.map((c, i) => mixC(c, b[i], k));
export const Langit: React.FC<{ t: number; gelap?: number; warna?: string[]; glow?: [number, number]; glowC?: string }> = ({ t, gelap = 0, warna = PALET.siang, glow = [880, 260], glowC = "#FFF1B8" }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="lgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={warna[0]} /><stop offset="0.45" stopColor={warna[1]} /><stop offset="0.7" stopColor={warna[2]} /><stop offset="1" stopColor={warna[3]} /></linearGradient>
      <radialGradient id="mthr"><stop offset="0" stopColor="#FFF8DC" /><stop offset="0.25" stopColor={glowC} stopOpacity={0.8} /><stop offset="1" stopColor={glowC} stopOpacity={0} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#lgt)" />
    <circle cx={glow[0]} cy={glow[1]} r={320} fill="url(#mthr)" />
    {gelap > 0 && <rect width={1080} height={1920} fill="#3B4A66" opacity={gelap} />}
  </svg>
);
export const Sinaran: React.FC<{ t: number; c1: string; c2: string; cx?: number; cy?: number }> = ({ t, c1, c2, cx = 540, cy = 820 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill={c1} />
    <g transform={`translate(${cx},${cy}) rotate(${t * 12})`}>{[...Array(18)].map((_, i) => <path key={i} d="M 0 0 L 2400 -210 L 2400 210 Z" fill={c2} transform={`rotate(${i * 20})`} />)}</g>
  </svg>
);
export const GarisLaju: React.FC<{ t: number; c1: string; c2: string; cx?: number; cy?: number }> = ({ t, c1, c2, cx = 540, cy = 860 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><radialGradient id="gl"><stop offset="0" stopColor={c2} /><stop offset="1" stopColor={c1} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#gl)" />
    {[...Array(64)].map((_, i) => { const a = (i * 137.5 * Math.PI) / 180, f = Math.floor(t * 24), r0 = 300 + ((i * 53 + f * 97) % 260), w = 4 + ((i * 7 + f) % 9);
      return <path key={i} d={`M ${cx + Math.cos(a) * r0} ${cy + Math.sin(a) * r0} L ${cx + Math.cos(a - w / 900) * 2000} ${cy + Math.sin(a - w / 900) * 2000} L ${cx + Math.cos(a + w / 900) * 2000} ${cy + Math.sin(a + w / 900) * 2000} Z`} fill="#FFFFFF" opacity={0.55} />; })}
  </svg>
);
export const Konfeti: React.FC<{ t: number; on: number }> = ({ t, on }) => on <= 0 ? null : (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }} opacity={on}>
    {[...Array(70)].map((_, i) => { const x = (i * 157) % 1080 + Math.sin(t * 2 + i) * 30, y = ((t * (260 + (i % 7) * 40) + i * 97) % 2100) - 120;
      return <rect key={i} x={x} y={y} width={18} height={30} rx={4} fill={["#E53935", "#FFD23F", "#4F8FD6", "#59B36A", "#FF7EB6"][i % 5]} transform={`rotate(${t * 200 + i * 40},${x + 9},${y + 15})`} />; })}
  </svg>
);

// ---------- Perlis: bendang, bukit batu kapur, kampung, nat, gedung ----------
/** Matahari (cakera + cahaya) — letak dalam lapisan jauh sebelum bukit supaya boleh "tenggelam". */
export const Matahari: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 120, c = "#FFB74D" }) => (
  <g><circle cx={x} cy={y} r={r * 3.2} fill={c} opacity={0.18} /><circle cx={x} cy={y} r={r * 1.8} fill={c} opacity={0.3} /><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.55} fill="#FFFFFF" opacity={0.25} /></g>
);
/** Banjaran bukit batu kapur Perlis (lapisan jauh). tona: 0 siang .. 1 senja */
export const BukitKapur: React.FC<{ base: number; tona?: number }> = ({ base, tona = 0 }) => {
  const far = mixC("#A7C4B5", "#8A6A8E", tona), near = mixC("#7FAF8C", "#6B4F72", tona), rock = mixC("#C9D3CC", "#A98AA0", tona);
  const hill = (x: number, w: number, h: number, c: string, i: number) => (
    <g key={i}><path d={`M ${x - w} ${base} C ${x - w} ${base - h * 0.7} ${x - w * 0.7} ${base - h} ${x - w * 0.1} ${base - h} C ${x + w * 0.5} ${base - h * 1.02} ${x + w * 0.85} ${base - h * 0.75} ${x + w} ${base} Z`} fill={c} />
      <path d={`M ${x - w * 0.35} ${base - h * 0.85} L ${x - w * 0.42} ${base - h * 0.45} M ${x + w * 0.2} ${base - h * 0.9} L ${x + w * 0.28} ${base - h * 0.5}`} stroke={rock} strokeWidth={10} strokeLinecap="round" opacity={0.7} /></g>);
  return (<g>
    {[[-600, 260, 380], [-180, 220, 520], [260, 300, 430], [760, 240, 560], [1220, 300, 400], [1700, 260, 500]].map(([x, w, h], i) => hill(x, w, h, far, i))}
    {[[-380, 200, 300], [80, 180, 360], [560, 220, 280], [1000, 200, 340], [1450, 220, 300]].map(([x, w, h], i) => hill(x, w, h, near, 10 + i))}
  </g>);
};
export const Kelapa: React.FC<{ x: number; y: number; s?: number; t: number; lean?: number }> = ({ x, y, s = 1, t, lean = 1 }) => {
  const sway = Math.sin(t * 1.3 + x) * 4;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <path d={`M -10 0 C ${-10 + 30 * lean} -200 ${10 + 60 * lean} -380 ${40 * lean} -520 L ${56 * lean} -516 C ${26 + 60 * lean} -380 ${12 + 30 * lean} -200 10 0 Z`} fill="#9C7A54" />
    <g transform={`translate(${48 * lean},-520) rotate(${sway})`}>
      {[-150, -110, -70, -30, 10, 50, 90, 130, 170].map((a, i) => <path key={i} d="M 0 0 Q 90 -40 190 30 Q 100 0 0 14 Z" fill={i % 2 ? "#3F8F4F" : "#4FA35E"} transform={`rotate(${a})`} />)}
      <circle cx={-12} cy={14} r={14} fill="#7A5A2F" /><circle cx={10} cy={18} r={14} fill="#6B4E28" />
    </g>
  </g>);
};
/** Sawah padi hingga ke kaki langit (lapisan tengah). tint: warna senja/subuh bercampur. */
export const Bendang: React.FC<{ hor: number; t: number; tint?: string; k?: number }> = ({ hor, t, tint = "#FF8A50", k = 0 }) => {
  const g1 = mixC("#8CCB5E", tint, k * 0.45), g2 = mixC("#7AB94E", tint, k * 0.5), bat = mixC("#C9A66B", tint, k * 0.4), air = mixC("#BFE3F5", tint, k * 0.7);
  const vx = 540, rows: React.ReactNode[] = [];
  for (let i = 0; i < 16; i++) { const y = hor + 8 + Math.pow(i / 15, 2.2) * 1400; rows.push(<rect key={i} x={-1400} y={y} width={4000} height={4 + i * 2.2} fill={bat} />); }
  return (<g>
    <rect x={-1400} y={hor} width={4000} height={2400} fill={g1} />
    {[...Array(60)].map((_, i) => { const x = -1400 + i * 70; return <path key={i} d={`M ${vx + (x - vx) * 0.02} ${hor} L ${x} ${hor + 1500}`} stroke={g2} strokeWidth={10} />; })}
    {rows}
    <rect x={-1400} y={hor + 40} width={4000} height={18} fill={air} opacity={0.5} />
    {[...Array(26)].map((_, i) => { const x = -1200 + i * 130 + (i % 3) * 20, y = hor + 300 + (i % 4) * 60, w = Math.sin(t * 2 + i) * 4;
      return <path key={i} d={`M ${x} ${y} q ${-8 + w} -40 ${-14 + w} -70 M ${x} ${y} q ${2 + w} -46 ${w} -80 M ${x} ${y} q ${10 + w} -40 ${16 + w} -66`} stroke={g2} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
  </g>);
};
export const RumahKampung: React.FC<{ x: number; y: number; s?: number; c?: string; atap?: string }> = ({ x, y, s = 1, c = "#B9784A", atap = "#A0442E" }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-150, -60, 60, 150].map((px) => <rect key={px} x={px - 8} y={-110} width={16} height={110} fill="#6D4C33" />)}
    <rect x={-180} y={-330} width={360} height={220} fill={c} />
    {[...Array(9)].map((_, i) => <rect key={i} x={-180} y={-322 + i * 24} width={360} height={3} fill="#000" opacity={0.08} />)}
    <path d="M -230 -320 L 0 -470 L 230 -320 Z" fill={atap} /><path d="M -230 -320 L 0 -470 L 0 -440 L -200 -316 Z" fill="#000" opacity={0.1} />
    <rect x={-130} y={-280} width={80} height={100} fill="#2E5D6B" /><rect x={50} y={-280} width={80} height={100} fill="#2E5D6B" />
    <rect x={-148} y={-284} width={18} height={108} fill="#3FA7A0" /><rect x={-50} y={-284} width={18} height={108} fill="#3FA7A0" />
    <rect x={32} y={-284} width={18} height={108} fill="#3FA7A0" /><rect x={130} y={-284} width={18} height={108} fill="#3FA7A0" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-30} y={-104 + i * 22} width={60} height={8} fill="#8A6146" />)}
  </g>
);
const sayur = (x: number, y: number, kind: number, i: number) => kind === 0 ? <circle key={i} cx={x} cy={y} r={20} fill="#E53935" />
  : kind === 1 ? <g key={i}><circle cx={x} cy={y} r={26} fill="#8BC34A" /><path d={`M ${x - 16} ${y} q 16 -14 32 0`} stroke="#689F38" strokeWidth={4} fill="none" /></g>
  : kind === 2 ? <path key={i} d={`M ${x - 10} ${y - 18} L ${x + 10} ${y - 18} L ${x} ${y + 30} Z`} fill="#FB8C00" />
  : kind === 3 ? <path key={i} d={`M ${x - 24} ${y} q 24 30 48 0`} stroke="#FDD835" strokeWidth={14} fill="none" strokeLinecap="round" />
  : <path key={i} d={`M ${x - 18} ${y + 6} q 18 -26 36 -6`} stroke="#C62828" strokeWidth={8} fill="none" strokeLinecap="round" />;
/** Gerai nat (pasar tani) dengan kanopi & longgok sayur. */
export const Gerai: React.FC<{ x: number; y: number; c?: string; s?: number; seed?: number; part?: "belakang" | "depan" }> = ({ x, y, c = "#E53935", s = 1, seed = 0, part }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {part !== "depan" && <>
    <rect x={-170} y={-430} width={12} height={430} fill="#757575" /><rect x={158} y={-430} width={12} height={430} fill="#757575" />
    {[...Array(6)].map((_, i) => <path key={i} d={`M ${-200 + i * 66.6} -430 L ${-200 + (i + 1) * 66.6} -430 L ${-200 + (i + 1) * 66.6} -470 L ${-200 + i * 66.6} -470 Z`} fill={i % 2 ? "#FFFFFF" : c} />)}
    <path d="M -210 -470 L 210 -470 L 170 -540 L -170 -540 Z" fill={c} />
    {[...Array(6)].map((_, i) => <path key={i} d={`M ${-200 + i * 66.6} -430 q 33 34 66.6 0 Z`} fill={i % 2 ? c : "#FFFFFF"} />)}
    </>}
    {part !== "belakang" && <>
    <rect x={-190} y={-190} width={380} height={190} fill="#8D6E63" /><rect x={-200} y={-200} width={400} height={22} fill="#A1887F" />
    {[...Array(14)].map((_, i) => sayur(-160 + (i % 7) * 52, -226 - Math.floor(i / 7) * 34, (i + seed) % 5, i))}
    </>}
  </g>
);
/** Gedung (hospital): bangunan putih bertingkap, papan "H". jerit: 0..1 kepala menjerit di tingkap. */
export const Gedung: React.FC<{ x: number; y: number; jerit?: number; t: number; lw: number; kepala?: React.ReactNode }> = ({ x, y, jerit = 0, t, kepala }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-520} y={-900} width={1040} height={900} fill="#F4F1EA" /><rect x={-520} y={-900} width={1040} height={40} fill="#5C9DD6" />
    <rect x={-520} y={-470} width={1040} height={20} fill="#5C9DD6" />
    {[...Array(4)].map((_, r) => [...Array(7)].map((_, c) => <rect key={`${r}${c}`} x={-470 + c * 140} y={-830 + r * 170} width={90} height={110} fill={r === 1 && c === 4 && jerit > 0 ? "#2E3B55" : "#9CC7E8"} stroke="#FFFFFF" strokeWidth={6} />))}
    {jerit > 0 && <g transform={`translate(${-470 + 4 * 140 + 45},${-830 + 170 + 120}) scale(0.3)`}>{kepala}</g>}
    <rect x={-110} y={-260} width={220} height={260} fill="#9CC7E8" stroke="#FFFFFF" strokeWidth={8} /><rect x={-160} y={-300} width={320} height={40} fill="#5C9DD6" />
    <g transform="translate(360,-1000)"><rect x={-70} y={-70} width={140} height={140} rx={18} fill="#1565C0" /><path d="M -34 -40 V 40 M 34 -40 V 40 M -34 0 H 34" stroke="#FFFFFF" strokeWidth={22} /><rect x={-6} y={70} width={12} height={30} fill="#78909C" /></g>
  </g>
);

// ---------- kesan komedi ----------
export const TandaSoal: React.FC<{ x: number; y: number; t: number; k: number; n?: number }> = ({ x, y, t, k, n = 3 }) => k <= 0 ? null : (
  <g>{[...Array(n)].map((_, i) => { const kk = clamp(k * 1.6 - i * 0.3), dx = (i - (n - 1) / 2) * 120, dy = -Math.abs(Math.sin(t * 5 + i)) * 20 - (i === 1 ? 50 : 0);
    return <text key={i} x={x + dx} y={y + dy} fontFamily="Anton" fontSize={(i === 1 ? 150 : 100) * kk} fill={i === 1 ? "#FFD23F" : "#FFFFFF"} stroke="#1A1220" strokeWidth={8} paintOrder="stroke" textAnchor="middle"
      transform={`rotate(${(i - 1) * 14 + Math.sin(t * 4 + i) * 6},${x + dx},${y + dy})`}>?</text>; })}</g>);
export const Pening: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 150 }) => (
  <g>{[...Array(5)].map((_, i) => { const a = t * 4 + (i / 5) * Math.PI * 2; return <path key={i} d={star(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.3, 28, 12)} fill="#FFD23F" stroke="#1A1220" strokeWidth={4} />; })}</g>);
/** Gelembung kata (koordinat dunia). ekor: -1 kiri, 1 kanan. */
export const Gelembung: React.FC<{ x: number; y: number; teks: string; k: number; ekor?: number; size?: number; c?: string }> = ({ x, y, teks, k, ekor = -1, size = 64, c = "#FFFFFF" }) => {
  if (k <= 0) return null;
  const w = teks.length * size * 0.52 + 60, h = size * 1.5;
  return (<g transform={`translate(${x},${y}) scale(${k})`}>
    <path d={`M ${ekor * w * 0.2} ${h / 2 - 4} L ${ekor * w * 0.38} ${h / 2 + 46} L ${ekor * w * 0.05} ${h / 2 - 4} Z`} fill={c} stroke="#1A1220" strokeWidth={6} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={c} stroke="#1A1220" strokeWidth={6} />
    <rect x={ekor * w * 0.2 - 6 + (ekor > 0 ? -20 : 0)} y={h / 2 - 12} width={46} height={12} fill={c} />
    <text x={0} y={size * 0.36} fontFamily="Anton" fontSize={size} fill="#1A1220" textAnchor="middle">{teks}</text>
  </g>);
};
/** Gelembung fikiran: alat kawalan permainan + "NAT TYPE: STRICT". */
export const FikirGame: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => k <= 0 ? null : (
  <g transform={`translate(${x},${y}) scale(${k})`}>
    <circle cx={-170} cy={250} r={18} fill="#FFFFFF" stroke="#1A1220" strokeWidth={5} /><circle cx={-130} cy={190} r={28} fill="#FFFFFF" stroke="#1A1220" strokeWidth={5} />
    <path d="M -230 40 C -300 -40 -200 -150 -110 -110 C -60 -200 100 -200 140 -110 C 240 -150 300 -20 230 50 C 260 140 120 180 60 140 C 0 190 -140 180 -150 120 C -260 140 -290 80 -230 40 Z" fill="#FFFFFF" stroke="#1A1220" strokeWidth={6} />
    <g transform={`translate(0,-30) rotate(${Math.sin(t * 6) * 4})`}>
      <path d="M -120 -40 C -150 -40 -170 60 -140 70 C -110 80 -90 30 -60 30 L 60 30 C 90 30 110 80 140 70 C 170 60 150 -40 120 -40 Z" fill="#37474F" stroke="#1A1220" strokeWidth={6} />
      <path d="M -100 -6 h 40 M -80 -26 v 40" stroke="#ECEFF1" strokeWidth={12} strokeLinecap="round" />
      <circle cx={80} cy={-16} r={10} fill="#EF5350" /><circle cx={104} cy={4} r={10} fill="#42A5F5" /><circle cx={56} cy={4} r={10} fill="#66BB6A" />
    </g>
    <text x={0} y={100} fontFamily="Anton" fontSize={46} fill="#E53935" textAnchor="middle">NAT TYPE: STRICT ❌</text>
  </g>);
/** Sisipan dekat: pulut + mangga (koordinat skrin). */
export const PulutMangga: React.FC<{ t: number; k: number; makan: number }> = ({ t, k, makan }) => (
  <g transform={`translate(540,820) scale(${0.6 + 0.4 * k})`}>
    <ellipse cx={0} cy={90} rx={420} ry={110} fill="#FFFFFF" stroke="#1A1220" strokeWidth={8} /><ellipse cx={0} cy={80} rx={330} ry={78} fill="none" stroke="#E0E0E0" strokeWidth={6} />
    <path d={`M -260 70 C -260 -40 -40 -80 0 -60 C 40 -80 ${-30 + 0} -60 ${30} -60 C 120 -70 140 40 120 70 Z`} fill="#FFF8E1" stroke="#1A1220" strokeWidth={7} />
    {[...Array(30)].map((_, i) => <ellipse key={i} cx={-230 + (i * 47) % 340} cy={-30 + ((i * 29) % 90)} rx={8} ry={4} fill="#F3E5AB" transform={`rotate(${i * 33},${-230 + (i * 47) % 340},${-30 + ((i * 29) % 90)})`} />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M ${110 + i * 50} 70 C ${100 + i * 50} -40 ${200 + i * 50} -70 ${260 + i * 30} 20 C ${230 + i * 40} 50 ${180 + i * 50} 70 ${110 + i * 50} 70 Z`} fill={i % 2 ? "#FFB300" : "#FFC107"} stroke="#1A1220" strokeWidth={6} />)}
    {makan > 0 && <circle cx={-200} cy={-50} r={70 * makan} fill="#FFFFFF" opacity={0} />}
    {[0, 1, 2].map((i) => { const ph = (t * 0.8 + i * 0.33) % 1; return <path key={i} d={`M ${-120 + i * 100} ${-90 - ph * 120} q 20 -20 0 -40 q -20 -20 0 -40`} stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8 * (1 - ph)} />; })}
  </g>
);

// ---------- Pulau Pinang: kopitiam & kedai nasi kandar ----------
export const Kopitiam: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-1400} y={-600} width={4000} height={1930} fill="#F2E6C8" />
    <rect x={-1400} y={1000} width={4000} height={330} fill="#2E8B73" />
    {[...Array(60)].map((_, i) => <rect key={i} x={-1400 + i * 70} y={1000} width={3} height={330} fill="#FFFFFF" opacity={0.35} />)}
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-1400} y={1000 + i * 82} width={4000} height={3} fill="#FFFFFF" opacity={0.35} />)}
    <rect x={-1400} y={990} width={4000} height={14} fill="#1F6B57" />
    {[[-520, 0], [60, 1], [1000, 2], [1560, 3]].map(([x, i]) => (<g key={i}>
      <path d={`M ${x - 150} 900 V 470 A 150 150 0 0 1 ${x + 150} 470 V 900 Z`} fill="#FFF3C4" />
      <path d={`M ${x - 150} 900 V 470 A 150 150 0 0 1 ${x + 150} 470 V 900 Z`} fill="none" stroke="#7A4E2D" strokeWidth={18} />
      <rect x={x - 228} y={440} width={78} height={460} fill="#2F7F7A" /><rect x={x + 150} y={440} width={78} height={460} fill="#2F7F7A" />
      {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={x - 220} y={456 + j * 74} width={62} height={10} fill="#25635F" />)}
      {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={x + 158} y={456 + j * 74} width={62} height={10} fill="#25635F" />)}
    </g>))}
    <rect x={380} y={760} width={320} height={16} fill="#7A4E2D" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={398 + i * 62} y={690} width={44} height={70} rx={8} fill="#FFFFFF" opacity={0.7} /><rect x={396 + i * 62} y={680} width={48} height={16} rx={4} fill={["#E53935", "#FBC02D", "#43A047", "#E53935", "#1E88E5"][i]} />
      <rect x={404 + i * 62} y={712} width={32} height={44} rx={6} fill={["#8D6E63", "#FFB74D", "#A1887F", "#F48FB1", "#FFE082"][i]} /></g>)}
    <circle cx={540} cy={560} r={58} fill="#FFFFFF" stroke="#7A4E2D" strokeWidth={10} /><path d={`M 540 560 L 540 522 M 540 560 L ${540 + Math.cos(t) * 30} ${560 + Math.sin(t) * 30}`} stroke="#333" strokeWidth={6} strokeLinecap="round" />
    <rect x={-1400} y={-600} width={4000} height={720} fill="#5D4037" /><rect x={-1400} y={110} width={4000} height={18} fill="#3E2723" />
    <g transform="translate(540,190)"><rect x={-6} y={-80} width={12} height={80} fill="#333" /><circle r={22} fill="#455A64" />
      {[0, 1, 2].map((i) => <ellipse key={i} rx={160} ry={18} fill="#6D4C41" transform={`rotate(${t * 400 + i * 120}) translate(90,0)`} opacity={0.85} />)}</g>
  </g>
);
export const MejaMarmar: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},0)`}>
    <path d={`M -30 ${y} L -14 ${y - 300} L 14 ${y - 300} L 30 ${y} Z`} fill="#37474F" /><ellipse cx={0} cy={y} rx={90} ry={16} fill="#263238" />
    <ellipse cx={0} cy={y - 318} rx={200} ry={40} fill="#ECEFF1" /><path d={`M -200 ${y - 318} A 200 40 0 0 0 200 ${y - 318} L 200 ${y - 300} A 200 40 0 0 1 -200 ${y - 300} Z`} fill="#B0BEC5" />
    <path d={`M -120 ${y - 330} q 40 -10 80 6 q 30 10 70 -4 M -60 ${y - 306} q 50 -14 110 2`} stroke="#CFD8DC" strokeWidth={4} fill="none" />
  </g>
);
export const CawanKopi: React.FC<{ x: number; y: number; lw: number }> = ({ x, y, lw }) => (<g>
  <ellipse cx={x} cy={y} rx={46} ry={10} fill="#FFFFFF" stroke={OL} strokeWidth={lw * 0.8} />
  <path d={`M ${x - 26} ${y - 48} L ${x + 26} ${y - 48} L ${x + 20} ${y - 4} L ${x - 20} ${y - 4} Z`} fill="#FFFFFF" stroke={OL} strokeWidth={lw} />
  <path d={`M ${x + 24} ${y - 38} q 22 4 4 26`} stroke={OL} strokeWidth={lw} fill="none" /><ellipse cx={x} cy={y - 46} rx={22} ry={5} fill="#4E342E" />
  <rect x={x - 25} y={y - 34} width={50} height={8} fill="#2E7D32" />
</g>);
/** Pistol prop kartun (hujung oren = prop, bukan senjata sebenar). */
export const Pistol: React.FC<{ x: number; y: number; rot?: number; s?: number; lw: number }> = ({ x, y, rot = 0, s = 1, lw }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -46 L 80 -46 L 80 -18 L -70 -18 Z" fill="#546E7A" stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
    <rect x={80} y={-44} width={16} height={24} fill="#FF7043" stroke={OL} strokeWidth={lw} />
    <path d="M -64 -18 L -26 -18 L -14 30 L -52 30 Z" fill="#6D4C41" stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
    <path d="M -22 -18 q 4 22 26 18 L 10 -18" fill="none" stroke={OL} strokeWidth={lw} />
    <rect x={-60} y={-42} width={120} height={6} fill="#FFFFFF" opacity={0.3} />
  </g>
);
/** Pinggan nasi kandar: nasi + kuah campur banjir. banjir 0..1 = kuah melimpah. */
export const NasiKandar: React.FC<{ x: number; y: number; s?: number; banjir?: number; lw: number; t: number }> = ({ x, y, s = 1, banjir = 0.3, lw, t }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {banjir > 0.6 && <path d={`M -110 4 C -150 20 ${-170 - banjir * 60} 30 ${-160 - banjir * 80} 50 C -120 60 120 62 ${160 + banjir * 80} 48 C ${170 + banjir * 60} 30 150 16 110 4 Z`} fill="#C0702A" opacity={0.9} />}
    <ellipse cx={0} cy={0} rx={120} ry={30} fill="#FFFFFF" stroke={OL} strokeWidth={lw} />
    <path d="M -70 -4 C -70 -54 70 -60 74 -4 Z" fill="#FFF8E7" stroke={OL} strokeWidth={lw * 0.8} />
    <path d={`M ${-86 - banjir * 20} 6 C -80 -30 -20 -${30 + banjir * 10} 30 -26 C 70 -20 ${90 + banjir * 20} -6 ${96 + banjir * 18} 8 C 40 18 -40 18 ${-86 - banjir * 20} 6 Z`} fill="#C8742C" opacity={0.92} />
    <path d="M -40 -16 q 20 -8 50 -4" stroke="#E0A05A" strokeWidth={6} fill="none" opacity={0.8} />
    <path d="M 30 -30 C 30 -60 80 -60 86 -38 L 104 -46 L 108 -36 L 92 -30 C 84 -16 40 -14 30 -30 Z" fill="#B5651D" stroke={OL} strokeWidth={lw * 0.8} />
    <ellipse cx={-38} cy={-30} rx={24} ry={14} fill="#FFFFFF" stroke={OL} strokeWidth={lw * 0.7} /><circle cx={-36} cy={-31} r={8} fill="#FFB300" />
    {[0, 1].map((i) => { const ph = (t * 0.8 + i * 0.5) % 1; return <path key={i} d={`M ${-10 + i * 30} ${-60 - ph * 70} q 12 -12 0 -24 q -12 -12 0 -24`} stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7 * (1 - ph)} />; })}
  </g>
);
export const KedaiNasiKandar: React.FC<{ t: number; langit: string; bulan?: number }> = ({ t, langit, bulan = 0 }) => (
  <g>
    <rect x={-1400} y={-600} width={4000} height={1930} fill="#F5F1E6" />
    {[...Array(60)].map((_, i) => <rect key={i} x={-1400 + i * 64} y={-600} width={2} height={1930} fill="#E2DCCB" />)}
    {[...Array(30)].map((_, i) => <rect key={i} x={-1400} y={-600 + i * 64} width={4000} height={2} fill="#E2DCCB" />)}
    <rect x={-1400} y={880} width={4000} height={40} fill="#1565C0" />
    <rect x={-80} y={560} width={260} height={290} fill={langit} stroke="#8D6E63" strokeWidth={16} />
    {bulan > 0 ? <circle cx={100} cy={640} r={34} fill="#FFF9C4" opacity={bulan} /> : <circle cx={110} cy={650} r={38} fill="#FFD54F" />}
    <path d="M 50 560 V 850 M -80 705 H 180" stroke="#8D6E63" strokeWidth={10} />
    {[[180, "#E53935"], [460, "#FB8C00"], [740, "#43A047"], [1020, "#8E24AA"]].map(([x, c], i) => <g key={i}>
      <rect x={(x as number) - 120} y={360} width={240} height={150} rx={14} fill="#FFFFFF" stroke={c as string} strokeWidth={10} />
      <circle cx={(x as number) - 50} cy={435} r={42} fill="#FFF3E0" /><path d={`M ${(x as number) - 86} 440 Q ${(x as number) - 50} 400 ${(x as number) - 14} 440 Z`} fill={c as string} opacity={0.8} />
      <rect x={(x as number) + 10} y={410} width={86} height={14} rx={7} fill={c as string} /><rect x={(x as number) + 10} y={440} width={60} height={14} rx={7} fill={c as string} opacity={0.6} /></g>)}
    {[...Array(8)].map((_, i) => { const x = -300 + i * 230, sw = Math.sin(t * 1.4 + i) * 3; return <g key={i}><path d={`M ${x} 120 L ${x + sw} 220`} stroke="#444" strokeWidth={3} /><circle cx={x + sw} cy={236} r={18} fill="#FFE9A8" /><circle cx={x + sw} cy={236} r={40} fill="#FFE9A8" opacity={0.25} /></g>; })}
    <rect x={-1400} y={-600} width={4000} height={720} fill="#455A64" />
  </g>
);
/** Kaunter nasi kandar dengan dulang kari (lapisan tengah). */
export const KaunterKari: React.FC<{ y: number; t: number }> = ({ y, t }) => {
  const kari = [["#C62828", 1], ["#F9A825", 0], ["#6D4C41", 1], ["#E65100", 0], ["#558B2F", 1], ["#C62828", 0], ["#F9A825", 1], ["#6D4C41", 0]];
  return (<g>
    <rect x={-1400} y={y - 20} width={4000} height={40} fill="#B0BEC5" />
    {kari.map(([c, ay], i) => { const x = -480 + i * 230; return <g key={i}>
      <ellipse cx={x} cy={y - 24} rx={96} ry={26} fill="#90A4AE" /><ellipse cx={x} cy={y - 30} rx={84} ry={20} fill={c as string} />
      {ay ? [[-30, -36], [10, -40], [40, -32]].map(([dx, dy], j) => <path key={j} d={`M ${x + dx} ${y + dy} c -6 -20 26 -26 28 -8 l 10 -4 l 2 8 l -10 4 c -2 12 -26 14 -30 0 z`} fill="#A0522D" />) : <ellipse cx={x + 20} cy={y - 34} rx={22} ry={8} fill="#FFF3E0" opacity={0.7} />}
      <path d={`M ${x + 50} ${y - 40} l 40 -80`} stroke="#9E9E9E" strokeWidth={8} strokeLinecap="round" /></g>; })}
    <rect x={-1400} y={y + 20} width={4000} height={300} fill="#CFD8DC" /><rect x={-1400} y={y + 20} width={4000} height={120} fill="#BFE3F5" opacity={0.55} />
    <rect x={-1400} y={y + 20} width={4000} height={10} fill="#FFFFFF" opacity={0.8} />
  </g>);
};
export const MejaBesi: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-160} y={y - 300} width={12} height={300} fill="#90A4AE" /><rect x={148} y={y - 300} width={12} height={300} fill="#90A4AE" />
    <path d={`M -200 ${y - 300} L 200 ${y - 300} L 180 ${y - 344} L -180 ${y - 344} Z`} fill="#ECEFF1" /><rect x={-200} y={y - 300} width={400} height={22} fill="#B0BEC5" />
  </g>
);
export const TeksImpak: React.FC<{ x: number; y: number; teks: string; k: number; c?: string; s?: number }> = ({ x, y, teks, k, c = "#E53935", s = 1 }) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x},${y}) scale(${s * (0.6 + 0.6 * Math.min(1, k * 4))}) rotate(-8)`} opacity={k > 0.75 ? (1 - k) * 4 : 1}>
    <path d={star(0, 0, 190, 110, 12)} fill="#FFEB3B" stroke="#1A1220" strokeWidth={8} strokeLinejoin="round" />
    <text x={0} y={36} fontFamily="Anton" fontSize={110} fill={c} stroke="#1A1220" strokeWidth={8} paintOrder="stroke" textAnchor="middle">{teks}</text>
  </g>);
export const Cahaya: React.FC<{ x: number; y: number; t: number; k: number; R?: number; c?: string }> = ({ x, y, t, k, R = 520, c = "#FFE082" }) => k <= 0 ? null : (
  <g opacity={k}><circle cx={x} cy={y} r={R * 0.35} fill={c} opacity={0.45} />
    {[...Array(14)].map((_, i) => <path key={i} d={`M ${x} ${y} L ${x + R} ${y - 34} L ${x + R} ${y + 34} Z`} fill={c} opacity={0.45} transform={`rotate(${i * (360 / 14) + t * 30},${x},${y})`} />)}</g>);
export const Hati: React.FC<{ x: number; y: number; t: number; on: number }> = ({ x, y, t, on }) => on <= 0 ? null : (
  <g opacity={on}>{[0, 1, 2, 3].map((i) => { const ph = (t * 0.7 + i * 0.25) % 1, hx = x + Math.sin(t * 3 + i * 2) * 50 + (i - 1.5) * 50, hy = y - ph * 220, sz = 18 + 10 * (i % 2);
    return <path key={i} d={`M ${hx} ${hy + sz} C ${hx - sz * 1.6} ${hy} ${hx - sz * 0.6} ${hy - sz * 1.1} ${hx} ${hy - sz * 0.3} C ${hx + sz * 0.6} ${hy - sz * 1.1} ${hx + sz * 1.6} ${hy} ${hx} ${hy + sz} Z`} fill="#FF3D6E" opacity={1 - ph} />; })}</g>);

// ---------- Terengganu: pantai kampus ----------
/** Laut + pulau di kaki langit (hor) dan pasir dari pantai (shore). */
export const Pantai: React.FC<{ hor: number; shore: number; t: number }> = ({ hor, shore, t }) => (
  <g>
    <path d={`M 120 ${hor} C 160 ${hor - 60} 240 ${hor - 80} 300 ${hor - 40} C 330 ${hor - 70} 380 ${hor - 60} 420 ${hor} Z`} fill="#7FA8B8" />
    <path d={`M 1300 ${hor} C 1330 ${hor - 40} 1420 ${hor - 50} 1460 ${hor} Z`} fill="#8DB3C2" />
    <rect x={-1400} y={hor} width={4000} height={shore - hor + 40} fill="#2F9FD8" />
    <rect x={-1400} y={hor} width={4000} height={(shore - hor) * 0.35} fill="#5BC0EB" opacity={0.6} />
    {[...Array(26)].map((_, i) => { const y = hor + 12 + ((i * 37) % (shore - hor - 30)), x = -1200 + ((i * 263 + t * 30 * (i % 2 ? 1 : -1)) % 3600);
      return <rect key={i} x={x} y={y} width={60 + (i % 4) * 30} height={5} rx={3} fill="#FFFFFF" opacity={0.45} />; })}
    <path d={`M -1400 ${shore + 10 + Math.sin(t * 1.6) * 8} ${[...Array(41)].map((_, i) => `Q ${-1400 + i * 100 + 50} ${shore - 10 + Math.sin(t * 1.6 + i) * 10} ${-1400 + (i + 1) * 100} ${shore + 10 + Math.sin(t * 1.6) * 8}`).join(" ")} V ${shore + 300} H -1400 Z`} fill="#FFFFFF" opacity={0.9} />
    <path d={`M -1400 ${shore + 30 + Math.sin(t * 1.6) * 8} H 2600 V ${shore + 2600} H -1400 Z`} fill="#F4DDA5" />
    <rect x={-1400} y={shore + 30} width={4000} height={40} fill="#E8CC8A" opacity={0.6} />
    {[...Array(70)].map((_, i) => <circle key={i} cx={-1300 + (i * 173) % 3800} cy={shore + 90 + ((i * 97) % 900)} r={3 + (i % 3)} fill="#D9B978" />)}
  </g>
);
export const KerusiPantai: React.FC<{ x: number; y: number; flip?: number }> = ({ x, y, flip = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${flip},1)`}>
    <path d="M -80 0 L 40 -250 M 110 0 L -10 -250" stroke="#8D6E63" strokeWidth={16} strokeLinecap="round" />
    <path d="M -110 -228 L -60 -470 L -24 -462 L -70 -222 Z" fill="#8D6E63" />
    <path d="M -100 -240 L 120 -240 L 130 -210 L -96 -210 Z" fill="#8D6E63" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-96 + i * 8} ${-236 - i * 38} L ${-70 + i * 8} ${-236 - i * 38} L ${-76 + i * 8} ${-198 - i * 38} L ${-102 + i * 8} ${-198 - i * 38} Z`} fill={i % 2 ? "#FFFFFF" : "#E53935"} />)}
  </g>
);
export const PayungPantai: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x},${y}) rotate(${-6 + Math.sin(t) * 1.5})`}>
    <rect x={-6} y={-560} width={12} height={560} fill="#ECEFF1" />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 0 -580 L ${-300 + i * 100} -470 Q ${-250 + i * 100} -490 ${-200 + i * 100} -470 Z`} fill={i % 2 ? "#FFFFFF" : "#FFB300"} />)}
  </g>
);
export const Camar: React.FC<{ t: number; n?: number }> = ({ t, n = 4 }) => (
  <g>{[...Array(n)].map((_, i) => { const x = ((t * (60 + i * 15) + i * 340) % 1800) - 400, y = 300 + i * 70 + Math.sin(t * 2 + i) * 20, f = Math.sin(t * 9 + i) * 12;
    return <path key={i} d={`M ${x - 26} ${y - f} Q ${x - 12} ${y - 14} ${x} ${y} Q ${x + 12} ${y - 14} ${x + 26} ${y - f}`} stroke="#37474F" strokeWidth={5} fill="none" strokeLinecap="round" />; })}</g>
);
export const Lampu: React.FC<{ x: number; y: number; k: number; w?: number }> = ({ x, y, k, w = 300 }) => k <= 0 ? null : (
  <g opacity={k}><path d={`M ${x - 40} -400 L ${x + 40} -400 L ${x + w} ${y} L ${x - w} ${y} Z`} fill="#FFF8D6" opacity={0.35} /><ellipse cx={x} cy={y} rx={w} ry={50} fill="#FFF8D6" opacity={0.45} /></g>
);

// ---------- Kafe universiti (siri "Dia Bukan Macam Perempuan Lain") ----------
export const KafeUni: React.FC<{ t: number; malap?: number }> = ({ t, malap = 0 }) => (
  <g>
    <rect x={-1400} y={-600} width={4000} height={1930} fill="#F3E3CC" />
    {[...Array(6)].map((_, i) => { const x = -560 + i * 400; return (<g key={i}>
      <rect x={x} y={230} width={320} height={700} rx={12} fill="#BFE6FF" />
      <rect x={x} y={560} width={320} height={370} fill="#CDEFD2" />
      {[0, 1, 2].map((j) => <circle key={j} cx={x + 50 + j * 110} cy={600 - (j % 2) * 30} r={70} fill={j % 2 ? "#7CC48A" : "#5FB070"} />)}
      <rect x={x + 30} y={680} width={260} height={250} fill="#E8EEF5" /><rect x={x + 30} y={680} width={260} height={30} fill="#B0C4DE" />
      {[0, 1, 2, 3].map((j) => <rect key={j} x={x + 50 + j * 62} y={730} width={36} height={50} fill="#9FB6D3" />)}
      <rect x={x} y={230} width={320} height={700} rx={12} fill="#FFFFFF" opacity={0.18} />
      <path d={`M ${x + 40} 260 L ${x + 120} 260 L ${x + 20} 900 L ${x - 60} 900 Z`} fill="#FFFFFF" opacity={0.22} />
      <rect x={x - 14} y={216} width={348} height={728} rx={18} fill="none" stroke="#6D4C41" strokeWidth={26} />
      <path d={`M ${x + 160} 230 V 930`} stroke="#6D4C41" strokeWidth={14} />
    </g>); })}
    <rect x={-1400} y={980} width={4000} height={1600} fill="#B88A5E" />
    {[...Array(70)].map((_, i) => <rect key={i} x={-1400 + i * 60} y={980} width={4} height={1600} fill="#9C7049" />)}
    <rect x={-1400} y={970} width={4000} height={18} fill="#8D6440" />
    <rect x={-1400} y={-600} width={4000} height={760} fill="#5D4037" /><rect x={-1400} y={150} width={4000} height={16} fill="#3E2723" />
    {[...Array(7)].map((_, i) => { const x = -420 + i * 330, sw = Math.sin(t * 1.2 + i) * 2; return (<g key={i}>
      <path d={`M ${x} 160 L ${x + sw} 300`} stroke="#3E2723" strokeWidth={4} />
      <path d={`M ${x + sw - 44} 340 Q ${x + sw} 290 ${x + sw + 44} 340 Z`} fill="#2E2E2E" />
      <circle cx={x + sw} cy={350} r={18} fill="#FFE9A8" /><circle cx={x + sw} cy={360} r={120} fill="#FFE9A8" opacity={0.18} /></g>); })}
    {[...Array(5)].map((_, i) => <path key={i} d={`M ${-300 + i * 420} 240 L ${-120 + i * 420} 240 L ${200 + i * 420} 1330 L ${-60 + i * 420} 1330 Z`} fill="#FFF3D6" opacity={0.13} />)}
    {malap > 0 && <rect x={-1400} y={-600} width={4000} height={2000} fill="#1A1430" opacity={malap} />}
  </g>
);
export const MejaKafe: React.FC<{ x: number; y: number; lw: number }> = ({ x, y, lw }) => (
  <g transform={`translate(${x},0)`}>
    <rect x={-10} y={y - 300} width={20} height={300} fill="#3E2723" /><ellipse cx={0} cy={y} rx={80} ry={14} fill="#3E2723" />
    <ellipse cx={0} cy={y - 312} rx={190} ry={36} fill="#FFFFFF" /><path d={`M -190 ${y - 312} A 190 36 0 0 0 190 ${y - 312} L 190 ${y - 296} A 190 36 0 0 1 -190 ${y - 296} Z`} fill="#CFC2B4" />
    {[-90, 70].map((cx, i) => <g key={i}><path d={`M ${cx - 24} ${y - 400} L ${cx + 24} ${y - 400} L ${cx + 18} ${y - 318} L ${cx - 18} ${y - 318} Z`} fill="#FFFFFF" fillOpacity={0.85} stroke={OL} strokeWidth={lw} />
      <path d={`M ${cx - 22} ${y - 372} L ${cx + 22} ${y - 372} L ${cx + 18} ${y - 320} L ${cx - 18} ${y - 320} Z`} fill={i ? "#F48FB1" : "#A0673E"} /><rect x={cx + 2} y={y - 436} width={7} height={40} fill="#E53935" /></g>)}
    <path d={`M 0 ${y - 330} L 40 ${y - 344} L 40 ${y - 320} L 0 ${y - 316} Z`} fill="#FFE0B2" stroke={OL} strokeWidth={lw * 0.8} /><path d={`M 0 ${y - 330} L 40 ${y - 344}`} stroke="#E91E63" strokeWidth={5} />
  </g>
);
/** Sisipan telefon (koordinat skrin): notifikasi mesej boleh dibaca. k: 0..1 telefon naik, n: 0..1 banner turun. */
export const TelefonMesej: React.FC<{ k: number; n: number; t: number; dari: string; mesej: string[]; masa?: string }> = ({ k, n, t, dari, mesej, masa = "10:24" }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="wp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3A1C71" /><stop offset="0.5" stopColor="#D76D77" /><stop offset="1" stopColor="#FFAF7B" /></linearGradient>
      <radialGradient id="glowp"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.35} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="#0E0A16" opacity={0.55 * k} />
    <g transform={`translate(540,${960 + (1 - k) * 1300}) rotate(${(1 - k) * 8 - 3})`}>
      <circle cx={0} cy={0} r={700} fill="url(#glowp)" />
      <rect x={-300} y={-600} width={600} height={1200} rx={70} fill="#15161C" stroke="#3B2626" strokeWidth={6} />
      <rect x={-276} y={-576} width={552} height={1152} rx={52} fill="url(#wp)" />
      <rect x={-70} y={-566} width={140} height={34} rx={17} fill="#0B0B10" />
      <text x={0} y={-330} fontFamily="Inter" fontWeight={300} fontSize={150} fill="#FFFFFF" textAnchor="middle">{masa}</text>
      <text x={0} y={-260} fontFamily="Inter" fontWeight={600} fontSize={34} fill="#FFFFFF" opacity={0.85} textAnchor="middle">Isnin</text><text x={0} y={-230} fontSize={1}></text>
      <g transform={`translate(0,${-170 + (1 - n) * -140}) scale(${0.9 + 0.1 * n})`} opacity={n}>
        <rect x={-252} y={-10} width={504} height={110 + mesej.length * 50} rx={36} fill="#FFFFFF" opacity={0.95} />
        <rect x={-228} y={14} width={64} height={64} rx={16} fill="#25D366" /><path d="M -196 30 a 18 16 0 1 1 -10 30 l -10 6 l 4 -12 a 18 16 0 0 1 6 -24 z" fill="#FFFFFF" />
        <text x={-146} y={44} fontFamily="Inter" fontWeight={800} fontSize={38} fill="#111">{dari}</text>
        <text x={226} y={44} fontFamily="Inter" fontWeight={500} fontSize={26} fill="#777" textAnchor="end">sekarang</text>
        {mesej.map((m, i) => <text key={i} x={-146} y={92 + i * 48} fontFamily="Inter" fontWeight={600} fontSize={36} fill="#222">{m}</text>)}
      </g>
    </g>
    <g transform={`translate(${770},${1260 + (1 - k) * 1300})`}><path d="M -60 -120 C 20 -150 90 -100 100 -20 C 110 80 60 200 20 260 L -140 260 C -160 160 -150 40 -60 -120 Z" fill="#F1C6A5" stroke="#3B2626" strokeWidth={6} />
      <path d="M -30 -90 C 10 -100 40 -80 46 -50" stroke="#D9A07E" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M -64 -118 L -40 -128" stroke="#F06292" strokeWidth={14} strokeLinecap="round" /></g>
  </svg>
);

/** Telefon besar (koordinat skrin) dengan isi skrin bebas (koordinat skrin telefon: x −276..276, y −576..576). */
export const TelefonSkrin: React.FC<{ k: number; t: number; isi: React.ReactNode; tangan?: string; rot?: number; y?: number }> = ({ k, t, isi, tangan = "#F1C6A5", rot = -3, y = 900 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><clipPath id="skrinT"><rect x={-276} y={-576} width={552} height={1152} rx={52} /></clipPath>
      <radialGradient id="glowT"><stop offset="0" stopColor="#FFFFFF" stopOpacity={0.3} /><stop offset="1" stopColor="#FFFFFF" stopOpacity={0} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="#0E0A16" opacity={0.5 * k} />
    <g transform={`translate(540,${y + (1 - k) * 1300}) rotate(${(1 - k) * 8 + rot})`}>
      <circle cx={0} cy={0} r={700} fill="url(#glowT)" />
      <rect x={-300} y={-600} width={600} height={1200} rx={70} fill="#15161C" stroke="#3B2626" strokeWidth={6} />
      <g clipPath="url(#skrinT)"><rect x={-276} y={-576} width={552} height={1152} fill="#101014" />{isi}</g>
      <rect x={-70} y={-566} width={140} height={34} rx={17} fill="#0B0B10" />
    </g>
    <g transform={`translate(${770},${y + 360 + (1 - k) * 1300})`}><path d="M -60 -120 C 20 -150 90 -100 100 -20 C 110 80 60 200 20 260 L -140 260 C -160 160 -150 40 -60 -120 Z" fill={tangan} stroke="#3B2626" strokeWidth={6} />
      <path d="M -30 -90 C 10 -100 40 -80 46 -50" stroke={shade(tangan, -0.15)} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
  </svg>
);
/** Laluan kampus (imbas kembali): langit, bangunan fakulti, pokok, laluan bertiang. */
export const LaluanKampus: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={-1400} y={-600} width={4000} height={1900} fill="#CFE8F5" />
    {[[-500, 520, "#E8D9C4"], [100, 460, "#F1E4D0"], [760, 540, "#E3D2BA"], [1400, 480, "#EFE2CE"]].map(([x, h, c], i) => <g key={i}>
      <rect x={x as number} y={1200 - (h as number)} width={520} height={h as number} fill={c as string} />
      {[...Array(4)].map((_, r) => [...Array(5)].map((_, q) => <rect key={`${r}${q}`} x={(x as number) + 30 + q * 98} y={1200 - (h as number) + 40 + r * 110} width={60} height={70} fill="#9EC3DA" />))}</g>)}
    {[-600, -40, 520, 1100, 1650].map((x, i) => <g key={i}><rect x={x - 12} y={1020} width={24} height={200} fill="#7A5A44" /><circle cx={x} cy={980} r={110} fill="#5FB070" /><circle cx={x + 60} cy={1020} r={80} fill="#4E9E60" /></g>)}
    <rect x={-1400} y={1200} width={4000} height={1200} fill="#D9CFC2" />
    {[...Array(14)].map((_, i) => <rect key={i} x={-1400 + i * 300} y={1060} width={30} height={260} fill="#B7AA98" />)}
    <rect x={-1400} y={1040} width={4000} height={30} fill="#9E8F7C" />
  </g>
);
