// Kit animasi 2D "flat" Janimation: watak vektor SVG bergaris luar bersih (pandangan 3/4),
// warna rata dengan satu ton bayang, latar vektor ringkas. Semua dipacu masa (T), tiada rawak.
import React, { createContext, useContext } from "react";

export let OL = "#2A2030";
/** Gaya lukisan: "flat" (EP009–EP012, arkib) atau "anime" (cel-shade, gaya tetap sejak EP013). */
export let GAYA: "flat" | "anime" = "flat";
export const setGaya = (g: "flat" | "anime") => { GAYA = g; OL = g === "anime" ? "#3B2626" : "#2A2030"; };
export const Zoom = createContext(1); // zum kamera semasa → tebal garisan kekal ~4.5px di skrin
const D2R = Math.PI / 180;
const L1 = 118, L2 = 108;
const SH_N = [56, -200], SH_F = [-44, -206];

export type Rupa = {
  skin: string; shirt: string; shirt2?: string; jersey?: boolean; chain?: boolean; pants: string; shoe: string;
  hair: string; style: "cap" | "messy" | "spiky" | "kopiah" | "tudung" | "kemas" | "jerami" | "anime" | "panjang"; cap?: string; tudung?: string; misai?: boolean;
  mata?: string; bulumata?: boolean; skirt?: string; lengan?: "panjang" | "kembung"; kolar?: string; jaket?: string; badan?: "l" | "p";
  corak?: "bunga" | "batik"; corakC?: string; kamera?: boolean; beg?: string; tuala?: boolean; jerami?: string;
};
export type Muka = {
  eyes?: "normal" | "shock" | "half" | "closed" | "happy" | "angry" | "star" | "sad" | "swirl" | "love";
  brow?: "up" | "angry" | "sad" | "flat"; mouth?: "smile" | "frown" | "flat" | "o" | "grin" | "smirk";
  talk?: number; blush?: number; sweat?: number; tears?: number; green?: number; vein?: number; look?: [number, number]; pipi?: number; kacamata?: number;
};
type Hand = "fist" | "open" | "point" | "thumb" | "glass" | "snap" | "beg" | "kasut" | "tampar" | "tiga" | "cubit" | "dua" | "telefon" | "begtangan" | "cawan";
export type Pose = {
  sit?: number; lean?: number; head?: number; bob?: number; walk?: number;
  near?: [number, number]; far?: [number, number]; nearT?: [number, number]; farT?: [number, number];
  nearHand?: Hand; farHand?: Hand; muscle?: number; lift?: number; handC?: string; perut?: number;
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eo = (t: number) => 1 - Math.pow(1 - t, 3);
export const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const back = (t: number) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const hex = (c: string) => c.startsWith("rgb") ? (c.match(/\d+/g) || ["0", "0", "0"]).slice(0, 3).map(Number) : [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const shade = (c: string, k: number) => { // k<0 gelap, k>0 cerah
  const [r, g, b] = hex(c); const f = (v: number) => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k);
  return `rgb(${f(r)},${f(g)},${f(b)})`;
};

/** IK dua tulang: sudut bahu & siku (darjah, 0 = ke bawah, + = ke depan) untuk capai sasaran. */
export const ik = (sh: number[], t: number[], bend = -1): [number, number] => {
  const dx = t[0] - sh[0], dy = t[1] - sh[1];
  const d = clamp(Math.hypot(dx, dy), 30, L1 + L2 - 0.5);
  const th = Math.atan2(dx, dy);
  const al = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const be = Math.acos(clamp((L2 * L2 + d * d - L1 * L1) / (2 * L2 * d), -1, 1));
  const a = th + bend * al, f = th - bend * be;
  return [a / D2R, (f - a) / D2R];
};

const Limb: React.FC<{ pts: number[][]; w: number; c: string; lw: number }> = ({ pts, w, c, lw }) => {
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  return (<>
    <path d={d} stroke={OL} strokeWidth={w + 2 * lw} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {GAYA === "anime" && w > 20 && <path d={d} stroke={shade(c, -0.2)} strokeWidth={w * 0.34} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${(w * 0.26).toFixed(1)},${(w * 0.12).toFixed(1)})`} />}
  </>);
};

/** Tangan kartun: tapak + 4 jari + ibu jari, dilukis dalam bingkai tempatan (+y = arah lengan bawah). */
const Tangan: React.FC<{ at: number[]; dir: number; kind: Hand; skin: string; lw: number }> = ({ at, dir, kind, skin, lw }) => {
  const [x, y] = at, R = dir * D2R;
  const cap = (p: number[][], w: number, k?: number) => <Limb key={k} pts={p} w={w} c={skin} lw={lw} />;
  const ray = (bx: number, by: number, a: number, L: number) => [[bx, by], [bx + Math.sin(a * D2R) * L, by + Math.cos(a * D2R) * L]];
  const palm = <rect x={-23} y={-8} width={46} height={50} rx={18} fill={skin} stroke={OL} strokeWidth={lw} />;
  const knuck = <path d="M -15 30 V 40 M -4 32 V 42 M 7 31 V 41" stroke={OL} strokeWidth={lw * 0.65} strokeLinecap="round" />;
  const thumbFold = cap([[19, 6], [4, 26]], 13);
  const up = [Math.sin(R), -Math.cos(R)]; // arah "atas dunia" dalam bingkai tempatan
  const local = (g: React.ReactNode) => <g transform={`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(-dir).toFixed(1)})`}>{g}</g>;
  const fist = local(<>{palm}{knuck}{thumbFold}</>);
  if (kind === "open" || kind === "tampar") {
    const spread = kind === "open" ? [-20, -7, 6, 18] : [-3, -1, 1, 3];
    return local(<>{[[-16, 30], [-5.5, 36], [5.5, 35], [16, 28]].map(([bx, L], i) => cap(ray(bx, 34, spread[i], L), 11.5, i))}
      {cap(ray(19, 10, kind === "open" ? 62 : 20, 27), 12.5)}{palm}</>);
  }
  if (kind === "point") return local(<>{cap([[13, 34], [14, 80]], 11.5)}{palm}{knuck}{thumbFold}</>);
  if (kind === "dua") return local(<>{[[-4, 40], [10, 36]].map(([bx, L], i) => cap(ray(bx, 34, (i ? 10 : -6), L), 11.5, i))}{palm}{cap([[19, 6], [-10, 30]], 13)}</>);
  if (kind === "tiga") return local(<>{[[-12, 34], [-1, 40], [10, 36]].map(([bx, L], i) => cap(ray(bx, 34, (i - 1) * 6, L), 11.5, i))}{palm}{cap([[19, 6], [-6, 30]], 13)}</>);
  if (kind === "cubit") return local(<>{cap([[13, 34], [22, 58], [12, 70]], 11)}{cap([[20, 8], [28, 42], [15, 68]], 12)}{palm}{knuck}</>);
  if (kind === "thumb") return local(<>{palm}{knuck}{cap([[16, 14], [16 + up[0] * 36, 14 + up[1] * 36]], 13.5)}</>);
  if (kind === "snap") return local(<>{palm}{knuck}{cap([[18, 10], [26, 40]], 12.5)}{cap([[2, 34], [20, 46]], 11)}</>);
  if (kind === "beg") return (<>
    <path d={`M ${x} ${y} V ${y + 40}`} stroke={OL} strokeWidth={8} />
    <rect x={x - 46} y={y + 38} width={92} height={130} rx={14} fill="#E5533D" stroke={OL} strokeWidth={lw} />
    <path d={`M ${x - 46} ${y + 80} H ${x + 46} M ${x - 46} ${y + 122} H ${x + 46}`} stroke="#B83A28" strokeWidth={6} />
    <circle cx={x - 28} cy={y + 174} r={9} fill="#333" /><circle cx={x + 28} cy={y + 174} r={9} fill="#333" />{fist}</>);
  if (kind === "kasut") return (<><g transform={`translate(${x - 6},${y + 40}) rotate(-20)`}>
    <path d="M -22 -8 Q -26 16 -12 16 L 46 16 Q 60 16 56 2 Q 50 -10 26 -12 L 10 -16 Q -20 -20 -22 -8 Z" fill="#8D6E63" stroke={OL} strokeWidth={lw} strokeLinejoin="round" /></g>{fist}</>);
  if (kind === "telefon") return (<><g transform={`translate(${x},${y}) rotate(${-dir * 0.3})`}>
    <rect x={-26} y={-78} width={52} height={96} rx={10} fill="#22262E" stroke={OL} strokeWidth={lw} /><rect x={-21} y={-72} width={42} height={82} rx={6} fill="#9AD4FF" />
    <rect x={-21} y={-72} width={42} height={82} rx={6} fill="#FFFFFF" opacity={0.25} /></g>{local(<>{palm}{thumbFold}</>)}</>);
  if (kind === "begtangan") return (<>
    <path d={`M ${x - 4} ${y} Q ${x - 40} ${y + 50} ${x - 52} ${y + 92} M ${x + 4} ${y} Q ${x + 40} ${y + 50} ${x + 52} ${y + 92}`} stroke="#8E2C48" strokeWidth={7} fill="none" />
    <path d={`M ${x - 70} ${y + 90} L ${x + 70} ${y + 90} L ${x + 60} ${y + 176} Q ${x} ${y + 190} ${x - 60} ${y + 176} Z`} fill="#D81B60" stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
    <path d={`M ${x - 70} ${y + 90} L ${x + 70} ${y + 90} L ${x + 64} ${y + 120} L ${x - 64} ${y + 120} Z`} fill="#AD1457" />
    <circle cx={x} cy={y + 122} r={9} fill="#FFD54F" stroke={OL} strokeWidth={lw * 0.7} />{fist}</>);
  if (kind === "cawan") return (<>
    <path d={`M ${x - 26} ${y - 80} L ${x + 26} ${y - 80} L ${x + 20} ${y + 14} L ${x - 20} ${y + 14} Z`} fill="#FFFFFF" fillOpacity={0.85} stroke={OL} strokeWidth={lw} />
    <path d={`M ${x - 24} ${y - 50} L ${x + 24} ${y - 50} L ${x + 20} ${y + 12} L ${x - 20} ${y + 12} Z`} fill="#A0673E" /><rect x={x - 6} y={y - 112} width={8} height={40} fill="#E53935" />{fist}</>);
  if (kind === "glass") return (<>
    <path d={`M ${x - 20} ${y - 60} L ${x + 20} ${y - 60} L ${x + 16} ${y + 22} L ${x - 16} ${y + 22} Z`} fill="#E9F4FA" fillOpacity={0.75} stroke={OL} strokeWidth={lw} />
    <path d={`M ${x - 18} ${y - 36} L ${x + 18} ${y - 36} L ${x + 15} ${y + 19} L ${x - 15} ${y + 19} Z`} fill="#C98B4E" />
    <path d={`M ${x - 19} ${y - 48} L ${x + 19} ${y - 48} L ${x + 18} ${y - 36} L ${x - 18} ${y - 36} Z`} fill="#F6E7CC" />
    {fist}
  </>);
  return fist;
};

const Mata: React.FC<{ cx: number; rx: number; ry: number; kind: string; look: number[]; lw: number; skin: string; inner: 1 | -1; id: string }> = ({ cx, rx, ry, kind, look, lw, skin, inner, id }) => {
  if (kind === "closed") return <path d={`M ${cx - rx} -2 Q ${cx} ${ry * 0.5} ${cx + rx} -2`} stroke={OL} strokeWidth={lw * 1.4} fill="none" strokeLinecap="round" />;
  if (kind === "swirl") { const pts = [...Array(40)].map((_, i) => { const a = i * 0.45, r = (i / 40) * rx * 0.95; return `${(cx + Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * ry / rx).toFixed(1)}`; });
    return <g><ellipse cx={cx} cy={0} rx={rx} ry={ry} fill="#FFFFFF" stroke={OL} strokeWidth={lw} /><path d={"M" + pts.join(" L")} stroke={OL} strokeWidth={lw * 1.1} fill="none" /></g>; }
  if (kind === "love") return <path d={`M ${cx} ${ry * 0.55} C ${cx - rx * 1.5} ${-ry * 0.2} ${cx - rx * 0.6} ${-ry * 1.1} ${cx} ${-ry * 0.35} C ${cx + rx * 0.6} ${-ry * 1.1} ${cx + rx * 1.5} ${-ry * 0.2} ${cx} ${ry * 0.55} Z`} fill="#FF3D6E" stroke={OL} strokeWidth={lw} />;
  if (kind === "happy") return <path d={`M ${cx - rx} 8 Q ${cx} ${-ry * 0.9} ${cx + rx} 8`} stroke={OL} strokeWidth={lw * 1.5} fill="none" strokeLinecap="round" />;
  const k = kind === "shock" ? 1.18 : 1, RX = rx * k, RY = ry * k;
  const px = cx + 5 + look[0] * rx * 0.38, py = look[1] * ry * 0.3, pr = kind === "shock" ? 6 : rx * 0.42;
  const lid = kind === "half" ? `M ${cx - RX - 4} ${-RY - 4} H ${cx + RX + 4} V ${-RY * 0.02} H ${cx - RX - 4} Z`
    : kind === "angry" ? `M ${cx - RX - 4} ${-RY - 4} H ${cx + RX + 4} V ${inner > 0 ? -RY * 0.05 : -RY * 0.6} L ${cx - RX - 4} ${inner > 0 ? -RY * 0.6 : -RY * 0.05} Z`
    : kind === "sad" ? `M ${cx - RX - 4} ${-RY - 4} H ${cx + RX + 4} V ${inner > 0 ? -RY * 0.7 : -RY * 0.2} L ${cx - RX - 4} ${inner > 0 ? -RY * 0.2 : -RY * 0.7} Z` : null;
  const lidLine = kind === "half" ? `M ${cx - RX} ${-RY * 0.02} H ${cx + RX}` : kind === "angry" ? `M ${cx - RX} ${inner > 0 ? -RY * 0.6 : -RY * 0.05} L ${cx + RX} ${inner > 0 ? -RY * 0.05 : -RY * 0.6}`
    : kind === "sad" ? `M ${cx - RX} ${inner > 0 ? -RY * 0.2 : -RY * 0.7} L ${cx + RX} ${inner > 0 ? -RY * 0.7 : -RY * 0.2}` : null;
  return (<g>
    <clipPath id={id}><ellipse cx={cx} cy={0} rx={RX} ry={RY} /></clipPath>
    <ellipse cx={cx} cy={0} rx={RX} ry={RY} fill="#FFFFFF" />
    <g clipPath={`url(#${id})`}>
      {kind === "star" ? <path d={star(px, py + 2, rx * 0.75, rx * 0.32)} fill="#FFC531" stroke={OL} strokeWidth={lw * 0.6} />
        : (<><circle cx={px} cy={py} r={pr} fill="#231A1E" /><circle cx={px + pr * 0.35} cy={py - pr * 0.4} r={pr * 0.32} fill="#FFFFFF" /></>)}
      {lid && <path d={lid} fill={skin} />}
    </g>
    {lidLine && <path d={lidLine} stroke={OL} strokeWidth={lw * 1.3} strokeLinecap="round" />}
    <ellipse cx={cx} cy={0} rx={RX} ry={RY} fill="none" stroke={OL} strokeWidth={lw} />
  </g>);
};

/** Mata anime: iris berkecerunan, anak mata, 2 kilauan, garis bulu mata atas tebal (+ bulu mata perempuan). */
const MataAnime: React.FC<{ cx: number; rx: number; ry: number; kind: string; look: number[]; lw: number; skin: string; inner: 1 | -1; id: string; iris: string; bulu?: boolean }> = ({ cx, rx, ry, kind, look, lw, skin, inner, id, iris, bulu }) => {
  const out = -inner; // sisi luar mata
  if (kind === "closed" || kind === "happy") {
    const d = kind === "closed" ? `M ${cx - rx} -4 Q ${cx} ${ry * 0.45} ${cx + rx} -4` : `M ${cx - rx} 10 Q ${cx} ${-ry * 0.8} ${cx + rx} 10`;
    return <g><path d={d} stroke={OL} strokeWidth={lw * 2.4} fill="none" strokeLinecap="round" />{bulu && <path d={`M ${cx + out * rx} ${kind === "closed" ? -4 : 10} l ${out * 14} ${kind === "closed" ? 8 : -10}`} stroke={OL} strokeWidth={lw * 1.6} strokeLinecap="round" />}</g>;
  }
  if (kind === "swirl" || kind === "love" || kind === "star") return <Mata cx={cx} rx={rx} ry={ry} kind={kind} look={look} lw={lw} skin={skin} inner={inner} id={id} />;
  const shock = kind === "shock", RX = rx * (shock ? 1.08 : 1), RY = ry * (shock ? 1.08 : 1);
  const px = cx + 4 + look[0] * rx * 0.3, py = 4 + look[1] * ry * 0.22, ir = shock ? 0.5 : 0.74;
  const lidY = kind === "half" ? -RY * 0.1 : kind === "angry" ? null : kind === "sad" ? null : -RY * 0.62;
  const lid = kind === "half" ? `M ${cx - RX - 6} ${-RY - 6} H ${cx + RX + 6} V ${-RY * 0.1} H ${cx - RX - 6} Z`
    : kind === "angry" ? `M ${cx - RX - 6} ${-RY - 6} H ${cx + RX + 6} V ${inner > 0 ? -RY * 0.1 : -RY * 0.55} L ${cx - RX - 6} ${inner > 0 ? -RY * 0.55 : -RY * 0.1} Z`
    : kind === "sad" ? `M ${cx - RX - 6} ${-RY - 6} H ${cx + RX + 6} V ${inner > 0 ? -RY * 0.62 : -RY * 0.25} L ${cx - RX - 6} ${inner > 0 ? -RY * 0.25 : -RY * 0.62} Z` : null;
  const lash = kind === "half" ? `M ${cx - RX - 2} ${-RY * 0.1} Q ${cx} ${-RY * 0.22} ${cx + RX + 2} ${-RY * 0.1}`
    : kind === "angry" ? `M ${cx - RX - 2} ${inner > 0 ? -RY * 0.55 : -RY * 0.1} L ${cx + RX + 2} ${inner > 0 ? -RY * 0.1 : -RY * 0.55}`
    : kind === "sad" ? `M ${cx - RX - 2} ${inner > 0 ? -RY * 0.25 : -RY * 0.62} L ${cx + RX + 2} ${inner > 0 ? -RY * 0.62 : -RY * 0.25}`
    : `M ${cx - RX - 2} ${-RY * 0.45} Q ${cx} ${-RY * 1.18} ${cx + RX + 2} ${-RY * 0.5}`;
  const ox = cx + out * (RX + 2), oy = kind === "half" ? -RY * 0.1 : kind === "angry" || kind === "sad" ? (out < 0 ? (inner > 0 ? -RY * 0.55 : -RY * 0.1) : -RY * 0.3) : -RY * 0.48;
  return (<g>
    <defs><linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={shade(iris, -0.55)} /><stop offset="0.55" stopColor={iris} /><stop offset="1" stopColor={shade(iris, 0.35)} /></linearGradient></defs>
    <clipPath id={id}><ellipse cx={cx} cy={0} rx={RX} ry={RY} /></clipPath>
    <ellipse cx={cx} cy={0} rx={RX} ry={RY} fill="#FFFFFF" />
    <g clipPath={`url(#${id})`}>
      <ellipse cx={cx} cy={-RY * 0.55} rx={RX * 1.1} ry={RY * 0.45} fill={shade(skin, -0.12)} opacity={0.35} />
      <ellipse cx={px} cy={py} rx={RX * ir} ry={RY * (ir + 0.08)} fill={`url(#${id}i)`} />
      <ellipse cx={px} cy={py + 2} rx={RX * ir * 0.46} ry={RY * ir * 0.52} fill="#160D10" />
      <ellipse cx={px - RX * 0.24} cy={py - RY * 0.3} rx={RX * 0.24} ry={RY * 0.18} fill="#FFFFFF" />
      <circle cx={px + RX * 0.24} cy={py + RY * 0.32} r={RX * 0.1} fill="#FFFFFF" />
      {lid && <path d={lid} fill={skin} />}
    </g>
    <path d={lash} stroke={OL} strokeWidth={lw * 2.6} fill="none" strokeLinecap="round" />
    <path d={`M ${ox} ${oy} l ${out * 12} ${-6}`} stroke={OL} strokeWidth={lw * 2.2} strokeLinecap="round" />
    {bulu && <path d={`M ${ox - out * 6} ${oy - 4} l ${out * 14} ${-14} M ${ox - out * 16} ${oy - 10} l ${out * 10} ${-16}`} stroke={OL} strokeWidth={lw * 1.4} strokeLinecap="round" />}
    <path d={`M ${cx + out * RX * 0.2} ${RY * 0.98} Q ${cx + out * RX * 0.7} ${RY * 0.85} ${cx + out * RX} ${RY * 0.5}`} stroke={OL} strokeWidth={lw * 0.9} fill="none" strokeLinecap="round" />
    {lidY !== null && false}
  </g>);
};

export const star = (x: number, y: number, R: number, r: number, n = 5) =>
  "M" + [...Array(n * 2)].map((_, i) => { const a = (i * Math.PI) / n - Math.PI / 2, q = i % 2 ? r : R; return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; }).join(" L") + " Z";
export const sparkle = (x: number, y: number, R: number) => `M ${x} ${y - R} Q ${x} ${y} ${x + R} ${y} Q ${x} ${y} ${x} ${y + R} Q ${x} ${y} ${x - R} ${y} Q ${x} ${y} ${x} ${y - R} Z`;

let uid = 0;
/** Kepala (pusat 0,0), menghadap kanan 3/4. Boleh dipakai sendiri (jiran di tingkap). */
export const Kepala: React.FC<{ r: Rupa; face: Muka; lw: number; t: number; phase?: number; belakang?: boolean }> = ({ r, face, lw, t, phase = 0, belakang }) => {
  if (belakang) { const sk = r.skin, sk2 = shade(r.skin, -0.14), hairC = r.hair; // kepala dari belakang: tiada muka
    return (<g>
      <ellipse cx={-96} cy={14} rx={19} ry={27} fill={sk} stroke={OL} strokeWidth={lw} /><ellipse cx={104} cy={14} rx={19} ry={27} fill={sk} stroke={OL} strokeWidth={lw} />
      <ellipse cx={4} cy={-4} rx={104} ry={120} fill={sk} stroke={OL} strokeWidth={lw} /><ellipse cx={4} cy={90} rx={60} ry={24} fill={sk2} opacity={0.6} />
      <path d="M -102 34 C -112 -80 -60 -136 4 -138 C 70 -138 118 -80 110 34 C 84 58 -78 58 -102 34 Z" fill={r.style === "tudung" ? r.tudung || "#7E57C2" : hairC} stroke={OL} strokeWidth={lw} />
      <path d="M -50 -100 C -10 -122 40 -120 70 -96" stroke={shade(hairC, 0.3)} strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>); }
  const id = `k${uid++}`;
  const sk = r.skin, sk2 = shade(r.skin, -0.14), hairC = r.hair;
  const blink = ((t + phase) % 3.7) < 0.1 && (!face.eyes || face.eyes === "normal" || face.eyes === "half");
  const eyes = blink ? "closed" : face.eyes || "normal";
  const look = face.look || [0, 0];
  const talk = clamp(face.talk || 0);
  const AN = GAYA === "anime";
  const FACE = AN ? "M -94 -22 C -98 -94 -48 -124 6 -124 C 70 -124 102 -86 100 -22 C 99 24 88 62 64 92 C 44 114 22 124 4 124 C -34 118 -70 98 -88 54 C -95 32 -96 6 -94 -22 Z"
    : "M -96 -20 C -100 -90 -50 -122 4 -122 C 70 -122 104 -84 104 -20 C 104 30 96 70 70 96 C 46 118 10 124 -24 116 C -70 104 -94 60 -96 -20 Z";
  const mx = 50, my = AN ? 74 : 72, mood = face.mouth || "smile";
  const browY = AN ? (face.brow === "up" ? -74 : -66) : face.brow === "up" ? -58 : -50;
  const brow = (cx: number, inner: 1 | -1, w: number) => {
    const ix = cx + inner * w, ox = cx - inner * w;
    const [iy, oy] = face.brow === "angry" ? [browY + 14, browY - 6] : face.brow === "sad" ? [browY - 10, browY + 6] : face.brow === "up" ? [browY - 4, browY] : [browY, browY];
    return <path d={`M ${ox} ${oy} Q ${cx} ${Math.min(iy, oy) - (face.brow === "flat" ? 0 : 7)} ${ix} ${iy}`} stroke={shade(hairC, -0.1)} strokeWidth={AN ? 7 : 11} strokeLinecap="round" fill="none" />;
  };
  let mouth: React.ReactNode;
  if (talk > 0.06 || mood === "o" || mood === "grin") {
    const w = mood === "grin" ? 34 : mood === "o" ? 12 : 22 + talk * 6, h = mood === "o" ? 14 : mood === "grin" ? 18 + talk * 14 : 5 + talk * 26;
    const d = mood === "grin" ? `M ${mx - w} ${my - 8} Q ${mx} ${my - 2} ${mx + w - 2} ${my - 12} Q ${mx + w * 0.6} ${my + h} ${mx - 4} ${my + h} Q ${mx - w * 0.8} ${my + h - 4} ${mx - w} ${my - 8} Z`
      : `M ${mx - w} ${my} Q ${mx} ${my - h * 0.35} ${mx + w} ${my - 2} Q ${mx + w * 0.7} ${my + h} ${mx} ${my + h} Q ${mx - w * 0.8} ${my + h} ${mx - w} ${my} Z`;
    mouth = (<g>
      <clipPath id={`${id}m`}><path d={d} /></clipPath>
      <path d={d} fill="#5B1F28" />
      <g clipPath={`url(#${id}m)`}>
        <rect x={mx - w - 4} y={my - 20} width={w * 2 + 8} height={mood === "grin" ? 14 + 8 : 9 + h * 0.15} fill="#FFFFFF" />
        <ellipse cx={mx + 2} cy={my + h + 4} rx={w * 0.6} ry={Math.max(4, h * 0.45)} fill="#E86A7A" />
      </g>
      <path d={d} fill="none" stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
    </g>);
  } else {
    const d = mood === "frown" ? `M ${mx - 22} ${my + 8} Q ${mx} ${my - 10} ${mx + 22} ${my + 6}` : mood === "flat" ? `M ${mx - 18} ${my + 2} L ${mx + 18} ${my}`
      : mood === "smirk" ? `M ${mx - 20} ${my + 4} Q ${mx + 4} ${my + 8} ${mx + 22} ${my - 8}` : `M ${mx - 24} ${my - 4} Q ${mx} ${my + 16} ${mx + 24} ${my - 6}`;
    mouth = <path d={d} stroke={OL} strokeWidth={lw * 1.2} fill="none" strokeLinecap="round" />;
  }
  const capC = r.cap || "#C62828";
  return (
    <g>
      {r.style === "tudung" && <path d="M -128 -10 C -134 -120 -60 -160 6 -158 C 90 -156 134 -100 128 -8 C 126 60 120 120 150 190 L -150 190 C -126 120 -126 60 -128 -10 Z" fill={r.tudung || "#7E57C2"} stroke={OL} strokeWidth={lw} />}
      {r.style === "messy" && <path d="M -102 10 C -118 -40 -104 -110 -40 -134 C 20 -152 96 -128 108 -60 L 100 -10 L -70 -10 Z" fill={hairC} stroke={OL} strokeWidth={lw} />}
      <clipPath id={`${id}f`}><path d={FACE} /></clipPath>
      <path d={FACE} fill={sk} />
      <g clipPath={`url(#${id}f)`}>
        <ellipse cx={-118} cy={10} rx={52} ry={150} fill={sk2} />
        {face.green ? <path d={FACE} fill="#7CB342" opacity={clamp(face.green) * 0.55} /> : null}
        {r.style === "cap" && <ellipse cx={10} cy={-66} rx={120} ry={16} fill={sk2} opacity={0.6} />}
        {AN && (r.style === "anime" || r.style === "panjang") && <path d="M -100 -56 C -40 -76 40 -80 110 -54 L 110 -30 C 60 -52 0 -54 -40 -40 C -60 -34 -80 -34 -100 -30 Z" fill={sk2} />}
        {AN && <path d="M 30 112 C 50 100 70 84 80 70 L 120 140 L 0 140 Z" fill={sk2} opacity={0.8} />}
      </g>
      <path d={FACE} fill="none" stroke={OL} strokeWidth={lw} />
      {(r.style === "cap" || r.style === "kopiah" || r.style === "kemas" || r.style === "jerami" || r.style === "anime") && <path d="M -100 -44 C -106 0 -98 34 -84 50 L -60 40 C -66 6 -64 -24 -56 -52 Z" fill={hairC} />}
      {/* telinga */}
      {r.style !== "tudung" && r.style !== "panjang" && <g><ellipse cx={-64} cy={16} rx={19} ry={27} fill={sk} stroke={OL} strokeWidth={lw} /><path d="M -68 6 Q -58 16 -66 28" stroke={sk2} strokeWidth={6} fill="none" strokeLinecap="round" /></g>}
      {/* rambut / topi */}
      {r.style === "cap" && (<g>
        <path d="M -98 -50 C -132 -56 -162 -40 -174 -22 C -154 -16 -124 -22 -96 -30 Z" fill={shade(capC, -0.2)} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -104 -40 C -110 -112 -40 -140 10 -138 C 72 -136 106 -104 101 -66 C 60 -86 -40 -82 -104 -40 Z" fill={capC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -60 -100 C -30 -126 30 -128 60 -110" stroke={shade(capC, 0.25)} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M 8 -136 C 2 -110 -2 -90 -4 -76" stroke={shade(capC, -0.25)} strokeWidth={lw} fill="none" />
        <circle cx={10} cy={-136} r={8} fill={shade(capC, -0.2)} stroke={OL} strokeWidth={lw * 0.8} />
      </g>)}
      {r.style === "messy" && (<g>
        <path d="M -98 -6 C -110 -70 -80 -130 -10 -136 C 54 -142 108 -110 106 -44 L 96 -52 L 98 -28 L 78 -48 L 72 -30 L 54 -56 L 34 -40 L 22 -62 L -4 -44 L -24 -64 L -44 -34 L -62 -46 L -68 -8 L -80 -20 Z"
          fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -40 -150 L -22 -128 L -8 -158 L 8 -132 L 30 -152 L 30 -126" fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -40 -112 C -10 -128 30 -126 60 -110" stroke={shade(hairC, 0.25)} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>)}
      {r.style === "spiky" && (<path d="M -98 -14 C -108 -70 -84 -122 -20 -132 L -6 -160 L 14 -132 L 40 -152 L 46 -124 L 78 -132 L 72 -104 C 100 -90 108 -64 104 -40 L 84 -50 L 76 -30 L 54 -54 L 20 -46 L -10 -60 L -40 -40 L -66 -50 L -72 -10 Z"
        fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />)}
      {r.style === "anime" && (<g>
        <path d="M -104 -6 C -118 -96 -58 -150 10 -150 C 84 -150 122 -98 108 -18 L 96 -46 L 92 -16 L 70 -54 L 60 -22 L 40 -62 L 26 -28 L 8 -66 L -10 -32 L -28 -66 L -44 -30 L -64 -58 L -72 -14 L -86 -40 Z"
          fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -60 -144 L -40 -176 L -20 -142 L 6 -184 L 22 -146 L 52 -172 L 56 -136" fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -96 -40 C -80 -110 -10 -136 60 -120" stroke={shade(hairC, -0.35)} strokeWidth={10} fill="none" opacity={0.5} />
        <path d="M -44 -118 C -14 -132 24 -132 54 -118" stroke={shade(hairC, 0.45)} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M -30 -104 C -6 -112 18 -112 40 -104" stroke={shade(hairC, 0.45)} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>)}
      {r.style === "panjang" && (<g>
        <path d="M -108 -4 C -122 -100 -56 -150 10 -150 C 86 -150 122 -96 110 -6 C 104 -40 92 -62 70 -76 C 60 -56 40 -42 20 -38 C 34 -54 40 -70 38 -86 C 10 -64 -30 -54 -70 -52 C -84 -40 -96 -24 -108 -4 Z"
          fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -104 -20 C -118 30 -116 90 -100 150 C -94 120 -88 60 -80 20 Z" fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M 102 -30 C 114 10 116 60 106 110 C 100 80 96 40 92 0 Z" fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -70 -120 C -30 -138 30 -138 72 -118" stroke={shade(hairC, 0.5)} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M -54 -104 C -20 -116 20 -116 54 -104" stroke={shade(hairC, 0.5)} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>)}
      {r.style === "kemas" && (<g>
        <path d="M -102 -4 C -112 -82 -60 -134 6 -136 C 72 -138 110 -98 104 -38 C 96 -62 74 -76 44 -72 C 22 -90 -14 -96 -42 -82 C -64 -70 -82 -44 -86 -2 Z" fill={hairC} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -20 -124 C 10 -110 40 -100 70 -96" stroke={shade(hairC, 0.3)} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>)}
      {r.style === "jerami" && (() => { const jc = r.jerami || "#E8C872"; return (<g>
        <ellipse cx={-6} cy={-70} rx={196} ry={40} fill={shade(jc, -0.08)} stroke={OL} strokeWidth={lw} transform="rotate(-4,-6,-70)" />
        {[-150, -100, -50, 0, 50, 100, 150].map((o, i) => <path key={i} d={`M ${o - 6} ${-70 + Math.abs(o) * 0.04 - 30} L ${o * 1.08 - 6} ${-70 + 30}`} stroke={shade(jc, -0.25)} strokeWidth={3} opacity={0.6} />)}
        <path d="M -96 -74 C -100 -150 -50 -172 4 -172 C 60 -172 104 -150 100 -78 Z" fill={jc} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
        <path d="M -98 -86 C -40 -100 50 -100 100 -90 L 100 -76 C 50 -86 -40 -86 -98 -72 Z" fill="#8D3B2B" />
        <path d="M -60 -150 C -20 -162 30 -162 64 -150" stroke={shade(jc, 0.3)} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>); })()}
      {r.style === "kopiah" && (<g>
        <path d="M -100 0 C -104 -40 -96 -60 -86 -66 L -80 10 Z" fill={hairC} />
        <path d="M -90 -64 C -84 -128 74 -132 96 -66 C 40 -80 -40 -80 -90 -64 Z" fill="#FAFAFA" stroke={OL} strokeWidth={lw} />
        <path d="M -70 -90 h 140 M -60 -106 h 110" stroke="#D8D8D8" strokeWidth={4} />
      </g>)}
      {r.style === "tudung" && <path d="M -100 -30 C -96 -110 -40 -128 10 -126 C 70 -124 104 -88 104 -30 C 70 -66 -40 -70 -100 -30 Z" fill={r.tudung || "#7E57C2"} stroke={OL} strokeWidth={lw} />}
      {/* muka */}
      <g transform="translate(0,-4)">
        {AN ? <>
          <MataAnime cx={4} rx={29} ry={r.bulumata ? 38 : 34} kind={eyes} look={look} lw={lw} skin={sk} inner={1} id={`${id}a`} iris={r.mata || "#6D4C41"} bulu={r.bulumata} />
          <MataAnime cx={68} rx={23} ry={r.bulumata ? 35 : 31} kind={eyes} look={look} lw={lw} skin={sk} inner={-1} id={`${id}b`} iris={r.mata || "#6D4C41"} bulu={r.bulumata} />
        </> : <>
        <Mata cx={6} rx={25} ry={30} kind={eyes} look={look} lw={lw} skin={sk} inner={1} id={`${id}a`} />
        <Mata cx={64} rx={20} ry={28} kind={eyes} look={look} lw={lw} skin={sk} inner={-1} id={`${id}b`} /></>}
      </g>
      {brow(6, 1, 24)}{brow(64, -1, 18)}
      {AN ? <path d="M 92 22 Q 100 32 90 38" stroke={OL} strokeWidth={lw * 0.9} fill="none" strokeLinecap="round" />
        : <path d="M 86 12 C 106 14 108 40 88 42" fill={sk} stroke={OL} strokeWidth={lw} strokeLinecap="round" />}
      {r.misai && <path d="M 30 50 Q 52 40 80 50 Q 56 60 30 50 Z" fill="#E0E0E0" stroke={OL} strokeWidth={lw * 0.7} />}
      {AN ? <g transform={`translate(${mx},${my}) scale(0.7) translate(${-mx},${-my})`}>{mouth}</g> : mouth}
      {face.kacamata ? <g transform={`translate(0,${-(1 - clamp(face.kacamata)) * 360})`}>
        <path d="M -30 -22 H 100 M -30 -22 L -50 -30" stroke="#111" strokeWidth={8} strokeLinecap="round" />
        <path d="M -24 -22 H 36 C 36 18 -20 26 -24 -22 Z" fill="#141414" stroke="#111" strokeWidth={4} /><path d="M 46 -22 H 96 C 96 14 50 20 46 -22 Z" fill="#141414" stroke="#111" strokeWidth={4} />
        <path d="M -12 -16 L 6 -16 M 54 -16 L 66 -16" stroke="#FFFFFF" strokeWidth={5} opacity={0.6} strokeLinecap="round" /></g> : null}
      {face.blush ? <g opacity={face.blush * 0.8}><ellipse cx={-14} cy={44} rx={22} ry={11} fill="#FF7E8E" /><ellipse cx={84} cy={46} rx={13} ry={9} fill="#FF7E8E" />
        {AN && [-26, -14, -2].map((bx) => <path key={bx} d={`M ${bx} 50 l 8 -12`} stroke="#E25570" strokeWidth={3} strokeLinecap="round" />)}</g> : null}
      {face.tears ? <g opacity={clamp(face.tears)}>{[6, 64].map((x, i) => <path key={i} d={`M ${x - 9} 26 Q ${x - 14 + Math.sin(t * 20 + i) * 4} 90 ${x - 8} 170 L ${x + 8} 170 Q ${x + 12 + Math.sin(t * 20 + i) * 4} 90 ${x + 9} 26 Z`} fill="#7EC8F2" stroke={OL} strokeWidth={lw * 0.6} />)}</g> : null}
      {face.sweat ? <g opacity={clamp(face.sweat)}>{[0, 1].map((i) => { const y = -70 + ((t * 1.6 + i * 0.5) % 1) * 90;
        return <path key={i} d={`M ${-80 + i * 160} ${y - 22} Q ${-66 + i * 160} ${y} ${-80 + i * 160} ${y + 6} Q ${-94 + i * 160} ${y} ${-80 + i * 160} ${y - 22} Z`} fill="#BFE6FF" stroke={OL} strokeWidth={lw * 0.7} />; })}</g> : null}
      {face.pipi ? <g transform="translate(-6,44) rotate(-12)" opacity={clamp(face.pipi)}><ellipse rx={36} ry={24} fill="#FF5252" opacity={0.75} />{[-18, -6, 6, 18].map((fx) => <rect key={fx} x={fx - 4} y={-30} width={8} height={30} rx={4} fill="#FF5252" opacity={0.75} />)}</g> : null}
      {face.vein ? <g transform="translate(-40,-104)" opacity={face.vein}><path d="M -16 -4 Q -4 -4 -4 -16 M 4 -16 Q 4 -4 16 -4 M 16 4 Q 4 4 4 16 M -4 16 Q -4 4 -16 4" stroke="#E53935" strokeWidth={7} fill="none" strokeLinecap="round" /></g> : null}
    </g>
  );
};

const LEG = {
  stand: { n: [[18, 0], [20, 165], [22, 314]], f: [[-22, 0], [-26, 165], [-30, 314]] },
  sit: { n: [[22, 0], [168, 8], [176, 232]], f: [[-16, 0], [128, 4], [134, 228]] },
};
const Kasut: React.FC<{ at: number[]; c: string; lw: number }> = ({ at, c, lw }) => (
  <g transform={`translate(${at[0]},${at[1]})`}>
    <path d="M -22 -8 Q -26 16 -12 16 L 46 16 Q 60 16 56 2 Q 50 -10 26 -12 L 10 -16 Q -20 -20 -22 -8 Z" fill={c} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
    <path d="M -18 10 L 52 10" stroke={shade(c, -0.18)} strokeWidth={5} />
  </g>
);

/** Watak penuh. (x,y) = titik kaki di lantai; flip -1 = menghadap kiri. */
export const Orang: React.FC<{ r: Rupa; x: number; y: number; s?: number; flip?: 1 | -1; pose?: Pose; face?: Muka; t: number; phase?: number; shadow?: boolean; sx?: number; belakang?: boolean }> = ({ r, x, y, s = 1, flip = 1, pose = {}, face = {}, t, phase = 0, shadow = true, sx = 1, belakang }) => {
  const zoom = useContext(Zoom);
  const AN = GAYA === "anime";
  const lw = (AN ? 3.6 : 4.6) / (s * zoom);
  const st = clamp(pose.sit || 0), hipH = 330 - 80 * st, bob = pose.bob || 0;
  const idle = AN ? Math.sin((t + phase) * 1.3) * 1.3 + Math.sin((t + phase) * 0.7) * 0.6 : 0; // goyang hidup perlahan (anime)
  const lean = (pose.lean || 0) + idle * (1 - st * 0.5);
  const P = AN && r.badan === "p", Lg = AN && r.badan === "l";
  const w = pose.walk || 0, sw = Math.sin(w) * (1 - st);
  const legs = (k: "n" | "f", sgn: number) => { const q = k === "n" ? Math.max(st, clamp(pose.lift || 0)) : st;
    return LEG.stand[k].map((p, i) => [mix(p[0], LEG.sit[k][i][0], q) + sgn * sw * [0, 26, 46][i], mix(p[1], LEG.sit[k][i][1], q) - (i === 2 ? Math.max(0, sgn * sw) * 20 : 0) - (k === "n" ? (q - st) * 60 * (i ? 1 : 0) : 0)]); };
  const nl = legs("n", 1), fl = legs("f", -1);
  const breathe = 1 + Math.sin((t + phase) * 2.4) * 0.008;
  const arm = (sh: number[], ang?: [number, number], tgt?: [number, number]) => {
    let [a, e] = ang || [8, 10];
    if (tgt) { const c = Math.cos(-lean * D2R), si = Math.sin(-lean * D2R); [a, e] = ik(sh, [tgt[0] * c - tgt[1] * si, tgt[0] * si + tgt[1] * c]); }
    const el = [sh[0] + Math.sin(a * D2R) * L1, sh[1] + Math.cos(a * D2R) * L1];
    const wr = [el[0] + Math.sin((a + e) * D2R) * L2, el[1] + Math.cos((a + e) * D2R) * L2];
    return { el, wr, dir: a + e, a };
  };
  const N = arm(SH_N, pose.near, pose.nearT), F = arm(SH_F, pose.far, pose.farT);
  const skF = shade(r.skin, -0.12);
  const drawArm = (A: typeof N, sh: number[], kind: Hand, far: boolean) => {
    const skin = far ? skF : r.skin, shirt = far ? shade(r.shirt, -0.15) : r.shirt;
    const mid = [sh[0] + (A.el[0] - sh[0]) * 0.5, sh[1] + (A.el[1] - sh[1]) * 0.5];
    const m = pose.muscle && !far ? pose.muscle : (pose.muscle && far ? pose.muscle * 0.8 : 0);
    const nx = -Math.cos(A.a * D2R), ny = Math.sin(A.a * D2R); // normal sisi atas lengan
    const bx = sh[0] + (A.el[0] - sh[0]) * 0.66, by = sh[1] + (A.el[1] - sh[1]) * 0.66 - 18 * m;
    const slv = r.jaket ? (far ? shade(r.jaket, -0.15) : r.jaket) : shirt;
    return (<g>
      <Limb pts={[sh, A.el, A.wr]} w={36} c={skin} lw={lw} />
      {r.lengan === "panjang" || r.jaket ? <Limb pts={[sh, A.el, [A.wr[0] - Math.sin(A.dir * D2R) * 8, A.wr[1] - Math.cos(A.dir * D2R) * 8]]} w={46} c={slv} lw={lw} /> : <Limb pts={[sh, mid]} w={52} c={shirt} lw={lw} />}
      {r.lengan === "kembung" && <ellipse cx={(sh[0] + mid[0]) / 2} cy={(sh[1] + mid[1]) / 2} rx={44} ry={36} fill={shirt} stroke={OL} strokeWidth={lw} />}
      {m > 0 && <ellipse cx={bx} cy={by} rx={(16 + 26 * m) * 1.25} ry={16 + 26 * m} transform={`rotate(${90 - A.a},${bx},${by})`} fill={skin} stroke={OL} strokeWidth={lw} />}
      {r.jersey && <path d={`M ${mid[0]} ${mid[1]} L ${sh[0] + (mid[0] - sh[0]) * 0.9} ${sh[1] + (mid[1] - sh[1]) * 0.9}`} stroke={r.shirt2} strokeWidth={50} strokeLinecap="butt" opacity={0.9} />}
      <Tangan at={A.wr} dir={A.dir} kind={kind} skin={pose.handC ? (far ? shade(pose.handC, -0.12) : pose.handC) : skin} lw={lw} />
    </g>);
  };
  const TORSO = P ? "M -72 14 C -76 -24 -58 -72 -58 -112 C -60 -150 -76 -176 -74 -198 C -72 -218 -54 -226 -32 -228 L 42 -228 C 68 -226 86 -214 86 -196 C 86 -174 68 -150 66 -112 C 64 -72 84 -24 80 14 Z"
    : Lg ? "M -64 14 C -70 -50 -88 -130 -90 -186 C -90 -214 -66 -228 -38 -230 L 50 -230 C 82 -228 102 -214 102 -186 C 100 -130 86 -50 76 14 Z"
    : "M -66 14 C -74 -60 -84 -140 -82 -186 C -80 -212 -60 -222 -36 -224 L 44 -224 C 74 -222 92 -206 92 -180 C 90 -120 80 -50 72 14 Z";
  const tid = `t${uid++}`;
  return (
    <g transform={`translate(${x},${y - bob}) scale(${s * flip * sx},${s})`}>
      {shadow && <ellipse cx={st * 70} cy={0} rx={120 + st * 40} ry={18} fill="#000" opacity={0.13} />}
      <g transform={`translate(0,${-hipH})`}>
        <Limb pts={fl} w={P ? 44 : 52} c={shade(r.pants, -0.18)} lw={lw} /><Kasut at={fl[2]} c={shade(r.shoe, -0.1)} lw={lw} />
        <ellipse cx={st * 20} cy={4} rx={P ? 76 : 72} ry={34} fill={r.pants} stroke={OL} strokeWidth={lw} />
        <Limb pts={nl} w={P ? 48 : 56} c={r.pants} lw={lw} /><Kasut at={nl[2]} c={r.shoe} lw={lw} />
        {AN && !r.skirt && st < 0.5 && <path d={`M ${nl[1][0] - 14} ${nl[1][1] - 6} q 12 8 26 0`} stroke={shade(r.pants, -0.3)} strokeWidth={lw} fill="none" />}
        {r.skirt && (st < 0.5 ? (() => { const sx2 = sw * 18; return (<g>
          <path d={`M -74 -16 L 80 -16 L ${130 + sx2} 300 Q ${30} 318 ${-120 + sx2} 300 Z`} fill={r.skirt} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
          <path d={`M -74 -16 L -20 -16 L ${-40 + sx2} 306 L ${-120 + sx2} 300 Z`} fill={shade(r.skirt, -0.18)} />
          <path d={`M 10 40 L ${20 + sx2 * 0.6} 300 M 54 30 L ${80 + sx2 * 0.6} 296`} stroke={shade(r.skirt, -0.25)} strokeWidth={lw} fill="none" /></g>); })()
          : <g><path d="M -76 -20 L 120 -16 L 200 30 L 196 150 Q 150 170 120 150 L 110 60 L -70 40 Z" fill={r.skirt} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
            <path d="M -76 20 L 100 30 L 110 60 L -70 40 Z" fill={shade(r.skirt, -0.18)} /></g>)}
        <g transform={`rotate(${lean}) scale(1,${breathe})`}>
          {r.beg && <rect x={-150} y={-214} width={96} height={170} rx={30} fill={r.beg} stroke={OL} strokeWidth={lw} />}
          {r.style === "panjang" && !belakang && <g transform={`translate(16,-246) rotate(${pose.head || 0}) translate(8,-112)`}>
            <path d={`M -112 -70 C -150 30 -150 190 -122 286 C -106 300 -92 292 -86 278 C -70 300 -50 304 -36 288 C -18 304 6 300 16 284 L 30 120 L 60 -60 Z`} fill={shade(r.hair, -0.12)} stroke={OL} strokeWidth={lw} strokeLinejoin="round" />
            <path d="M -120 40 C -126 120 -120 200 -104 260" stroke={shade(r.hair, 0.3)} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
          {belakang && r.style === "panjang" && <g transform={`translate(16,-246) translate(8,-112)`}><path d="M -116 -40 C -150 60 -140 200 -110 290 L 120 290 C 140 200 146 60 112 -40 Z" fill={r.hair} stroke={OL} strokeWidth={lw} /></g>}
          {drawArm(F, SH_F, pose.farHand || "fist", true)}
          {/* leher */}
          {AN ? <path d="M -6 -262 L 32 -262 L 34 -214 L -8 -214 Z" fill={shade(r.skin, -0.16)} stroke={OL} strokeWidth={lw} />
            : <rect x={-14} y={-250} width={50} height={40} fill={shade(r.skin, -0.16)} stroke={OL} strokeWidth={lw} />}
          <clipPath id={tid}><path d={TORSO} /></clipPath>
          <path d={TORSO} fill={r.shirt} />
          <g clipPath={`url(#${tid})`}>
            {r.jersey && <><rect x={-100} y={-160} width={210} height={34} fill={r.shirt2} /><rect x={-100} y={-112} width={210} height={12} fill={r.shirt2} /><rect x={-100} y={-40} width={210} height={12} fill={r.shirt2} /></>}
            {r.corak === "bunga" && [[-40, -190], [30, -170], [70, -120], [-20, -110], [40, -60], [-60, -40], [10, -20], [-50, -150]].map(([fx, fy], i) => (
              <g key={i} transform={`translate(${fx},${fy}) rotate(${i * 40})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-11} rx={8} ry={12} fill={r.corakC || "#FFFFFF"} transform={`rotate(${a})`} />)}<circle r={6} fill="#FFD23F" /></g>))}
            {r.corak === "batik" && [-200, -150, -100, -50, 0].map((fy, i) => <path key={i} d={`M -100 ${fy} q 25 -22 50 0 t 50 0 t 50 0 t 50 0`} stroke={r.corakC || "#FFD23F"} strokeWidth={7} fill="none" opacity={0.8} />)}
            {AN ? <><path d="M -100 -240 L -40 -240 C -52 -170 -50 -80 -30 30 L -100 30 Z" fill={shade(r.jaket || r.shirt, -0.22)} />
              <path d="M -40 -236 Q 14 -196 70 -236 L 70 -214 Q 14 -176 -40 -214 Z" fill={shade(r.shirt, -0.25)} opacity={0.8} /></>
              : <rect x={-100} y={-240} width={44} height={270} fill="#000" opacity={0.16} />}
            {r.jaket && <><path d="M -100 -240 L -6 -230 L 4 30 L -100 30 Z" fill={r.jaket} /><path d="M 56 -232 L 120 -232 L 120 30 L 46 30 Z" fill={r.jaket} />
              <path d="M -100 -240 L -40 -240 C -52 -170 -50 -80 -30 30 L -100 30 Z" fill={shade(r.jaket, -0.22)} />
              <path d="M -6 -230 L 4 30 M 46 30 L 56 -232" stroke={OL} strokeWidth={lw} /></>}
            {r.kolar && <path d="M -20 -232 L 14 -186 L 50 -232 L 30 -238 L 14 -210 L -2 -238 Z" fill={r.kolar} stroke={OL} strokeWidth={lw * 0.8} />}
          </g>
          <path d={TORSO} fill="none" stroke={OL} strokeWidth={lw} />
          {AN && <g stroke={shade(r.jaket || r.shirt, -0.32)} strokeWidth={lw} fill="none" strokeLinecap="round">
            <path d={P ? "M 30 -128 q 14 8 22 -4" : "M 34 -160 q 16 22 8 50"} /><path d={P ? "M -20 -60 q 22 10 46 2" : "M -24 -70 q 24 12 52 4"} />
            {!r.jaket && <path d="M 60 -40 q -6 24 6 46" />}</g>}
          {AN && !r.skirt && <><rect x={-70} y={-6} width={150} height={16} fill={shade(r.pants, -0.15)} stroke={OL} strokeWidth={lw * 0.8} />{Lg && <rect x={2} y={-8} width={26} height={20} rx={3} fill="#B0BEC5" stroke={OL} strokeWidth={lw * 0.7} />}</>}
          {pose.perut ? (() => { const p = pose.perut, rx = 74 + 70 * p, ry = 64 + 56 * p, cx = 26 + 30 * p, cy = -74 + 10 * p; return (<g>
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={r.shirt} stroke={OL} strokeWidth={lw} />
            <ellipse cx={cx - rx * 0.45} cy={cy} rx={rx * 0.5} ry={ry * 0.95} fill="#000" opacity={0.1} />
            <ellipse cx={cx + rx * 0.35} cy={cy - ry * 0.4} rx={rx * 0.25} ry={ry * 0.18} fill="#FFFFFF" opacity={0.25} /></g>); })() : null}
          {!belakang && <>
          <path d="M -10 -224 Q 14 -196 40 -224" stroke={r.jersey ? r.shirt2 : shade(r.shirt, 0.18)} strokeWidth={r.jersey ? 12 : 8} fill="none" />
          <path d="M -12 -222 Q 14 -194 42 -222" stroke={OL} strokeWidth={lw} fill="none" />
          </>}
          {r.beg && <path d="M 64 -214 C 70 -150 66 -90 58 -40" stroke={shade(r.beg, -0.2)} strokeWidth={16} fill="none" strokeLinecap="round" />}
          {r.kamera && <g><path d="M -14 -220 Q 20 -150 50 -218" stroke="#333" strokeWidth={5} fill="none" /><rect x={-10} y={-160} width={62} height={44} rx={8} fill="#37474F" stroke={OL} strokeWidth={lw} /><circle cx={21} cy={-138} r={14} fill="#90A4AE" stroke={OL} strokeWidth={lw * 0.8} /><circle cx={21} cy={-138} r={6} fill="#263238" /></g>}
          {r.tuala && <path d="M 70 -226 C 96 -230 104 -200 96 -150 L 92 -100 L 62 -100 L 66 -170 C 66 -200 50 -222 70 -226 Z" fill="#FAFAFA" stroke={OL} strokeWidth={lw} />}
          {r.tuala && <path d="M 64 -118 L 94 -118" stroke="#E53935" strokeWidth={7} />}
          {r.chain && <><path d="M -12 -218 Q 14 -160 44 -218" stroke="#F2C230" strokeWidth={7} fill="none" /><circle cx={15} cy={-170} r={11} fill="#F2C230" stroke={OL} strokeWidth={lw * 0.8} /></>}
          <g transform={`translate(16,-246) rotate(${(pose.head || 0) + (AN ? Math.sin((t + phase) * 1.1 + 1) * 1.6 : 0)})`}><g transform="translate(8,-112)"><Kepala r={r} face={face} lw={lw} t={t} phase={phase} belakang={belakang} /></g></g>
          {drawArm(N, SH_N, pose.nearHand || "fist", false)}
        </g>
      </g>
    </g>
  );
};

/** Kedudukan dunia pusat kepala (untuk kamera & kesan). */
export const headAt = (x: number, y: number, s: number, flip: number, sit = 0, lean = 0) => {
  const hipH = 330 - 80 * sit, L = 358, a = lean * D2R;
  return [x + flip * s * (24 + Math.sin(a) * L), y - s * (hipH + Math.cos(a) * L)];
};
/** Tukar titik dunia → koordinat pinggul tempatan watak (untuk sasaran tangan IK). */
export const toLocal = (x: number, y: number, s: number, flip: number, sit: number, wx: number, wy: number): [number, number] =>
  [((wx - x) / s) * flip, (wy - y) / s + (330 - 80 * sit)];
