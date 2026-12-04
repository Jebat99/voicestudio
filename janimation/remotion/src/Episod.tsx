import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AbsoluteFill, Audio, Img, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";

// Watak & latar dilukis oleh pustaka kanvas Janimation (alat/animatik/*.js, 03_episod/<ep>/animatik.js).
// Remotion mengawal masa, audio, sari kata karaoke dan teks bertajuk (spring).
type Kata = { w: string; mula: number; tamat: number };
type Sub = { mula: number; tamat: number; teks: string; watak?: string; gaya?: string; kata?: Kata[]; sembunyi?: boolean };

const GLUE = `
window.__drawFrame = function (ctx, T) {
  const S = DATA.scene; let s = S.find(x => T < x.tamat) || S[S.length - 1];
  const lt = T - s.mula, d = s.tamat - s.mula;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
  ctx.save(); (SCENES[s.id] || (() => {}))(ctx, lt, d, T, env); ctx.restore();
  const i = S.indexOf(s), nx = S[i + 1], D = .26;
  if (nx && nx.masuk === "hati" && T > nx.mula - D) heartWipe(ctx, prog(T, nx.mula - D, nx.mula));
  if (s.masuk === "hati" && lt < D) heartWipe(ctx, -1 + prog(lt, 0, D));
};`;

const FONT = "Inter, 'Noto Color Emoji', sans-serif";
const stroke = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px #000`, paintOrder: "stroke fill" as any });
const TAG: Record<string, { bg: string; fg: string; label: string }> = {
  JAMIL: { bg: "#2E8B57", fg: "#FFFFFF", label: "😨 JAMIL" },
  POCONG: { bg: "#F2EFE6", fg: "#2B1E1A", label: "👻 POCONG" },
  CIKGU: { bg: "#F5F5F5", fg: "#1E2A4A", label: "👨‍🏫 CIKGU" },
  PENGULAS: { bg: "#F2C230", fg: "#111111", label: "📣 PENGULAS" },
  LELAKI: { bg: "#556B2F", fg: "#FFFFFF", label: "🪖 ABANG MILO" },
  WARTAWAN: { bg: "#4F8FD6", fg: "#FFFFFF", label: "🎤 WARTAWAN" },
  KETUA: { bg: "#1B1B1F", fg: "#FFD23F", label: "😎 KETUA SAMSENG" },
  A: { bg: "#16161A", fg: "#FFFFFF", label: "🧢 BUDAK KL" },
  B: { bg: "#FFD23F", fg: "#C62828", label: "😤 MAN SELANGOR" },
};
const QUOTE = (w?: string) => !!w && w !== "N" && !w.startsWith("ANCHOR");

export const Sarikata: React.FC<{ subs: Sub[]; T: number; fps: number }> = ({ subs, T, fps }) => {
  const idx = subs.findIndex((k, i) => !k.sembunyi && T >= k.mula - 0.04 && T < Math.min(subs[i + 1] ? subs[i + 1].mula - 0.02 : 1e9, k.tamat + 0.35));
  if (idx < 0) return null;
  const k = subs[idx];
  const pop = spring({ frame: Math.round((T - k.mula + 0.04) * fps), fps, config: { damping: 12, stiffness: 180 } });
  const hi = k.gaya === "seram" ? "#FF4D5E" : "#FFD23F";
  const words = k.kata && k.kata.length ? k.kata : k.teks.split(" ").map((w) => ({ w, mula: k.mula, tamat: k.mula }));
  const tag = k.watak && TAG[k.watak];
  return (
    <div style={{ position: "absolute", top: 1180, left: 70, width: 860, display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
      transform: `scale(${interpolate(pop, [0, 1], [0.85, 1])})`, opacity: pop }}>
      {tag && <div style={{ background: tag.bg, color: tag.fg, fontFamily: FONT, fontWeight: 900, fontSize: 38, padding: "8px 26px", borderRadius: 999, border: "5px solid #000" }}>{tag.label}</div>}
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 64, lineHeight: 1.18, textAlign: "center", color: "#fff", ...stroke(14) }}>
        {QUOTE(k.watak) ? "“" : ""}
        {words.map((w, i) => {
          const said = T >= w.mula, now = T >= w.mula && T < w.tamat;
          return (
            <span key={i} style={{ color: said ? hi : "#FFFFFF", display: "inline-block", transform: `translateY(${now ? -6 : 0}px)`, margin: "0 12px" }}>
              {w.w.replace(/[“”]/g, "")}
            </span>
          );
        })}
        {QUOTE(k.watak) ? "”" : ""}
      </div>
    </div>
  );
};

const HookTitle: React.FC<{ sub: Sub; T: number; fps: number }> = ({ sub, T, fps }) => {
  if (!sub || T > 4.7) return null;
  const words = sub.kata || [];
  const cut = words.findIndex((w) => w.w.toLowerCase().startsWith("kenapa"));
  const line = (ws: Kata[], size: number, color: string) => (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 18px" }}>
      {ws.map((w, i) => {
        const s = spring({ frame: Math.round((T - w.mula) * fps), fps, config: { damping: 10, stiffness: 200 } });
        return <span key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: size, color, display: "inline-block", transform: `scale(${s}) rotate(${(i % 2 ? 3 : -3) * (1 - s)}deg)`, ...stroke(size * 0.18) }}>{w.w.toUpperCase()}</span>;
      })}
    </div>
  );
  return (
    <div style={{ position: "absolute", top: 190, left: 60, width: 900, display: "flex", flexDirection: "column", gap: 10 }}>
      {line(words.slice(0, cut), 62, "#FFFFFF")}
      {line(words.slice(cut), 118, "#FFD23F")}
    </div>
  );
};

const Kad: React.FC<{ T: number; t0: number; fps: number; children: React.ReactNode; top: number }> = ({ T, t0, fps, children, top }) => {
  const s = spring({ frame: Math.round((T - t0) * fps), fps, config: { damping: 11, stiffness: 160 } });
  if (T < t0) return null;
  return <div style={{ position: "absolute", top, left: 0, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${s})` }}>{children}</div>;
};

// ---------- Grafik tindanan generik (adegan.json → "overlay") ----------
type Ov = { jenis: string; mula: number; tamat: number; [k: string]: any };
const sp = (T: number, t0: number, fps: number, damping = 12) => spring({ frame: Math.round((T - t0) * fps), fps, config: { damping, stiffness: 170 } });
const Berita: React.FC<{ o: Ov; T: number; fps: number }> = ({ o, T, fps }) => {
  const a = sp(T, o.mula, fps), b = sp(T, o.mula + 0.35, fps), out = interpolate(T, [o.tamat - 0.3, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tick = ((T - o.mula) * 260) % 2200;
  return (
    <div style={{ opacity: out }}>
      <div style={{ position: "absolute", top: 165, left: 40, display: "flex", gap: 12, alignItems: "center", transform: `translateX(${(1 - a) * -700}px)` }}>
        <div style={{ background: "#D50000", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 54, padding: "10px 26px", border: "6px solid #000", transform: "skewX(-8deg)" }}>{o.kepala}</div>
        <div style={{ background: "#fff", color: "#D50000", fontFamily: FONT, fontWeight: 900, fontSize: 40, padding: "12px 18px", border: "6px solid #000", opacity: 0.6 + 0.4 * Math.abs(Math.sin(T * 4)) }}>● LIVE</div>
      </div>
      <div style={{ position: "absolute", top: 930, left: 0, width: 1080, transform: `translateX(${(1 - b) * 1100}px)` }}>
        <div style={{ margin: "0 40px", background: "linear-gradient(90deg,#FFFFFF,#E3ECF8)", border: "6px solid #000", padding: "12px 24px", fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#0D2A5C" }}>
          <span style={{ background: "#0D2A5C", color: "#FFD23F", padding: "2px 14px", marginRight: 14 }}>JNM 24</span>{o.tajuk}
        </div>
        <div style={{ margin: "0 40px", background: "#FFD23F", borderLeft: "6px solid #000", borderRight: "6px solid #000", borderBottom: "6px solid #000", overflow: "hidden", height: 58 }}>
          <div style={{ whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 800, fontSize: 36, lineHeight: "58px", color: "#111", transform: `translateX(${1000 - tick}px)` }}>{(o.ticker || "").repeat(3)}</div>
        </div>
      </div>
    </div>
  );
};
export const Overlays: React.FC<{ list: Ov[]; T: number; fps: number; flat?: boolean; ep?: string }> = ({ list, T, fps, flat, ep }) => {
  // flat: tipografi gaya Anton + bayang lembut (animasi 2D flat); lalai: Inter tebal bergaris hitam.
  const F_ = flat ? "Anton, Inter, 'Noto Color Emoji', sans-serif" : FONT, W_ = flat ? 400 : 900;
  const ts_ = (px: number): React.CSSProperties => flat ? { textShadow: "0 6px 0 rgba(20,14,24,.75), 0 0 26px rgba(0,0,0,.45)", WebkitTextStroke: `${Math.max(3, px * 0.25)}px #1A1220`, paintOrder: "stroke fill" as any } : stroke(px);
  return (
  <>
    {list.filter((o) => T >= o.mula && T < o.tamat).map((o, i) => {
      if (o.jenis === "teks-hitam") { const bgk = interpolate(T, [o.mula, o.mula + 0.12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (<div key={i} style={{ position: "absolute", inset: 0, background: `rgba(6,4,10,${bgk})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 45%, rgba(200,20,40,.28), rgba(0,0,0,0) 60%)", opacity: bgk }} />
          {o.baris.map((b: any, j: number) => { const t0 = b.masa ?? o.mula; if (T < t0) return null; const k = sp(T, t0, fps, 9), g = T - t0 < 0.25 ? Math.sin(T * 90) * 10 * (1 - (T - t0) / 0.25) : 0;
            return <div key={j} style={{ fontFamily: F_, fontSize: b.saiz || 120, lineHeight: 1.05, color: b.warna || "#FFFFFF", textAlign: "center", transform: `translateX(${g}px) scale(${k})`, textShadow: `${-g * 0.6}px 0 #FF1744, ${g * 0.6}px 0 #00E5FF, 0 0 30px rgba(255,23,68,.45)`, letterSpacing: 2, padding: "0 40px" }}>{b.teks}</div>; })}
        </div>); }
      if (o.jenis === "logo-follow") { const k = sp(T, o.mula, fps, 11), k2 = sp(T, o.mula + 0.35, fps, 10), pulse = 1 + 0.03 * Math.sin((T - o.mula) * 7);
        return (<div key={i} style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 42%, #3a0a12 0%, #0b0608 62%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34, opacity: interpolate(T, [o.mula, o.mula + 0.1], [0, 1], { extrapolateRight: "clamp" }) }}>
          {[...Array(14)].map((_, j) => { const a = (j / 14) * Math.PI * 2 + (T - o.mula) * 0.6; return <div key={j} style={{ position: "absolute", left: 540 + Math.cos(a) * 470 - 6, top: 800 + Math.sin(a) * 470 - 6, width: 12, height: 12, borderRadius: 99, background: j % 2 ? "#FF1744" : "#FFFFFF", opacity: 0.7 * k }} />; })}
          <div style={{ width: 700, height: 700, borderRadius: 999, boxShadow: `0 0 ${60 * pulse}px rgba(255,23,68,.85), 0 0 160px rgba(255,23,68,.45)`, transform: `scale(${k * pulse}) rotate(${(1 - k) * -40}deg)`, overflow: "hidden", border: "8px solid #FF1744" }}>
            {ep && <Img src={staticFile(`${ep}/${o.logo || "logo.png"}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
          </div>
          <div style={{ transform: `scale(${k2})`, background: "linear-gradient(180deg,#FF2D55,#D50032)", color: "#fff", fontFamily: F_, fontSize: 84, padding: "14px 54px", borderRadius: 999, border: "6px solid #fff", boxShadow: "0 10px 0 rgba(0,0,0,.5)", letterSpacing: 2 }}>🔔 FOLLOW JANIMATION</div>
          <div style={{ fontFamily: F_, fontSize: 52, color: "#FFD23F", opacity: k2, textAlign: "center", ...ts_(5) }}>{o.teks}</div>
        </div>); }
      if (o.jenis === "kad-nama") { const k = sp(T, o.mula, fps, 11), out = interpolate(T, [o.tamat - 0.2, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const shine = ((T - o.mula) * 1.4) % 1.6;
        return (<div key={i} style={{ position: "absolute", top: o.y ?? 240, left: 0, width: 1080, display: "flex", justifyContent: "center", opacity: out }}>
          <div style={{ position: "relative", transform: `translateX(${(1 - k) * -900}px) rotate(${(o.rot ?? -3) * k}deg)`, display: "flex", alignItems: "center", gap: 22, background: `linear-gradient(135deg, ${o.warna}, #1A1220 160%)`,
            borderRadius: 30, border: "6px solid #1A1220", boxShadow: "0 12px 0 rgba(26,18,32,.85)", padding: "16px 40px 16px 20px", overflow: "hidden" }}>
            <div style={{ width: 150, height: 150, borderRadius: 999, background: "#FFFFFF", border: "6px solid #1A1220", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F_, fontSize: 92, color: "#1A1220" }}>#{o.no}</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: F_, fontSize: 40, color: "#FFF59D", letterSpacing: 2, ...ts_(4) }}>{o.atas}</div>
              <div style={{ fontFamily: F_, fontSize: 128, lineHeight: 1, color: "#FFFFFF", ...ts_(14) }}>{o.nama}</div>
            </div>
            <div style={{ fontSize: 96, marginLeft: 6 }}>{o.medal}</div>
            <div style={{ position: "absolute", top: -40, bottom: -40, width: 90, left: `${shine * 100 - 20}%`, background: "rgba(255,255,255,.35)", transform: "skewX(-20deg)" }} />
          </div>
        </div>); }
      if (o.jenis === "cop") { const s0 = interpolate(T, [o.mula, o.mula + 0.14], [2.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), out = interpolate(T, [o.tamat - 0.2, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (<div key={i} style={{ position: "absolute", top: o.y ?? 860, left: 0, width: 1080, display: "flex", justifyContent: "center", opacity: Math.min(out, interpolate(T, [o.mula, o.mula + 0.08], [0, 1], { extrapolateRight: "clamp" })) }}>
          <div style={{ transform: `scale(${s0}) rotate(${o.rot ?? -12}deg)`, fontFamily: F_, fontSize: 88, color: o.warna || "#E53935", border: `10px solid ${o.warna || "#E53935"}`, borderRadius: 22, padding: "2px 30px", background: "rgba(255,255,255,.85)", letterSpacing: 3 }}>{o.teks}</div>
        </div>); }
      if (o.jenis === "kamus") { const k = sp(T, o.mula, fps, 10), out = interpolate(T, [o.tamat - 0.2, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (<div key={i} style={{ position: "absolute", top: o.y ?? 250, left: 0, width: 1080, display: "flex", justifyContent: "center", opacity: out }}>
          <div style={{ transform: `scale(${k}) rotate(${o.rot ?? -3}deg)`, background: "#FFFDF3", borderRadius: 26, boxShadow: "0 10px 0 rgba(26,18,32,.85)", border: "6px solid #1A1220", overflow: "hidden", minWidth: 560 }}>
            <div style={{ background: "#2E7D32", color: "#FFF59D", fontFamily: F_, fontSize: 40, padding: "6px 26px", letterSpacing: 2 }}>{o.kepala || "📖 KAMUS PERLIH"}</div>
            <div style={{ padding: "6px 34px 16px", textAlign: "center" }}>
              <div style={{ fontFamily: F_, fontSize: 120, lineHeight: 1.05, color: "#E53935" }}>{o.kata}</div>
              <div style={{ fontFamily: F_, fontSize: 56, color: "#1A1220" }}>= {o.maksud}</div>
            </div>
          </div>
        </div>); }
      if (o.jenis === "letterbox") { const k = Math.min(sp(T, o.mula, fps, 20), interpolate(T, [o.tamat - 0.25, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })); return <React.Fragment key={i}><div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 150 * k, background: "#000" }} /><div style={{ position: "absolute", bottom: 0, left: 0, width: 1080, height: 150 * k, background: "#000" }} /></React.Fragment>; }
      if (o.jenis === "berita") return <Berita key={i} o={o} T={T} fps={fps} />;
      if (o.jenis === "tajuk") return (
        <div key={i} style={{ position: "absolute", top: 230, left: 40, width: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          {o.baris.map((t: string, j: number) => { const k = sp(T, o.masa ? o.masa[j] : o.mula + j * 0.55, fps, 9); return <div key={j} style={{ fontFamily: F_, fontWeight: W_, fontStyle: "italic", fontSize: o.saiz ? o.saiz[j] : j === 0 ? 96 : j === 1 ? 84 : 112, color: (o.warna || ["#FFFFFF", "#FFD23F", "#FF4D8D"])[j % (o.warna || [0, 0, 0]).length], transform: `scale(${k}) rotate(${(j % 2 ? 2 : -2) * (1 - k)}deg)`, textAlign: "center", ...ts_(16) }}>{t}</div>; })}
        </div>);
      if (o.jenis === "nota") return <div key={i} style={{ position: "absolute", top: 172, right: 40, background: "rgba(0,0,0,.55)", color: "#fff", fontFamily: F_, fontWeight: 800, fontSize: 30, padding: "6px 16px", borderRadius: 12 }}>{o.teks}</div>;
      if (o.jenis === "babak") { const k = sp(T, o.mula, fps, 14), out = interpolate(T, [o.tamat - 0.3, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (<div key={i} style={{ position: "absolute", top: o.y ?? 700, left: 0, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", opacity: out, transform: `translateX(${(1 - k) * -1080}px)` }}>
          <div style={{ background: "#FFD23F", color: "#000", fontFamily: F_, fontWeight: W_, fontSize: 46, padding: "6px 30px", border: "6px solid #000" }}>{o.teks}</div>
          <div style={{ marginTop: 10, background: "#000", color: "#fff", fontFamily: F_, fontWeight: W_, fontStyle: "italic", fontSize: 70, padding: "10px 34px", transform: "skewX(-8deg)" }}>{o.sub}</div>
        </div>); }
      if (o.jenis === "live") { const k = sp(T, o.mula, fps);
        return (<div key={i} style={{ position: "absolute", top: 165, left: 40, display: "flex", gap: 12, transform: `translateX(${(1 - k) * -700}px)` }}>
          <div style={{ background: "#D50000", color: "#fff", fontFamily: F_, fontWeight: W_, fontSize: 40, padding: "10px 18px", border: "6px solid #000", opacity: 0.6 + 0.4 * Math.abs(Math.sin(T * 4)) }}>● LIVE</div>
          <div style={{ background: "#fff", color: "#111", fontFamily: F_, fontWeight: W_, fontSize: 32, padding: "14px 18px", border: "6px solid #000" }}>{o.teks}</div>
        </div>); }
      if (o.jenis === "beep") { const k = sp(T, o.mula, fps, 8); return <div key={i} style={{ position: "absolute", top: 380, left: 0, width: 1080, textAlign: "center", fontFamily: F_, fontWeight: W_, fontSize: 120, color: "#FF2D55", transform: `scale(${k}) rotate(-8deg)`, ...ts_(18) }}>*BEEP!* 🤐</div>; }
      if (o.jenis === "pop") { const k = sp(T, o.mula, fps, 8), out = interpolate(T, [o.tamat - 0.25, o.tamat], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return <div key={i} style={{ position: "absolute", top: o.y - 60, left: 0, width: 1080, textAlign: "center", opacity: out }}><span style={{ display: "inline-block", fontFamily: F_, fontWeight: W_, fontSize: 96, color: o.warna, transform: `scale(${k}) rotate(${o.rot || 0}deg)`, ...ts_(18) }}>{o.teks}</span></div>; }
      if (o.jenis === "kilat") { const f = interpolate(T, [o.mula, o.mula + 0.12, o.tamat], [0.9, 0.2, 0], { extrapolateRight: "clamp" });
        return <div key={i} style={{ position: "absolute", inset: 0, background: `rgba(255,255,255,${f})` }}><svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: f > 0.1 ? 1 : 0 }}><polygon points="640,120 520,560 610,560 470,980 760,440 660,440 760,120" fill="#FFE066" stroke="#000" strokeWidth={10} /></svg></div>; }
      if (o.jenis === "besar") return (
        <div key={i} style={{ position: "absolute", top: 300, left: 40, width: 1000, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {o.baris.map((t: string, j: number) => { const k = sp(T, o.mula + j * 0.4, fps, 9); return <div key={j} style={{ fontFamily: F_, fontWeight: W_, fontStyle: "italic", fontSize: j ? 96 : 104, color: j ? "#FFD23F" : "#FFFFFF", transform: `scale(${k}) rotate(${j ? 2 : -2}deg)`, textAlign: "center", ...ts_(18) }}>{t}</div>; })}
        </div>);
      if (o.jenis === "akhir") return (
        <React.Fragment key={i}>
        {o.latar && <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 1920, opacity: sp(T, o.mula, fps, 20), background: "linear-gradient(180deg, rgba(10,10,30,.8), rgba(10,10,30,.35) 60%, rgba(10,10,30,.8))" }} />}
        <div style={{ position: "absolute", top: 330, left: 40, width: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          {o.baris.map((t: string, j: number) => { const k = sp(T, o.mula + j * 0.25, fps, 10); return <div key={j} style={{ fontFamily: F_, fontWeight: W_, fontSize: j === 0 ? 150 : 70, color: j === 0 ? "#FFFFFF" : j === 1 ? "#FFD23F" : "#FF4D8D", transform: `scale(${k})`, textAlign: "center", ...ts_(j === 0 ? 22 : 14) }}>{t}</div>; })}
          <div style={{ marginTop: 40, fontFamily: F_, fontWeight: 700, fontSize: 30, color: "#ddd", textAlign: "center", opacity: sp(T, o.mula + 1, fps) }}>{o.nota}</div>
          <div style={{ marginTop: 20, background: "#FF2D55", color: "#fff", fontFamily: F_, fontWeight: W_, fontSize: 54, padding: "16px 40px", borderRadius: 999, border: "6px solid #000", transform: `scale(${sp(T, o.mula + 1.2, fps, 9)})` }}>🔔 FOLLOW JANIMATION</div>
        </div>
        </React.Fragment>);
      return null;
    })}
  </>
);
};

export const Episod: React.FC<{ ep: string }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = frame / fps;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [data, setData] = useState<any>(null);
  const [handle] = useState(() => delayRender("Memuat pustaka lukisan Janimation"));

  useEffect(() => {
    (async () => {
      const get = (f: string) => fetch(staticFile(`${ep}/${f}`)).then((r) => r.text());
      const [lukis, latar, anim, dataTxt, envTxt] = await Promise.all(["lukis.js", "latar.js", "animatik.js", "adegan.json", "env.json"].map(get));
      const w = window as any;
      if (!w.__drawFrame) {
        const envCode = `const DATA = ${dataTxt}; const ENVV = ${envTxt}; const env = T => { const i = T * 100, a = ENVV[Math.floor(i)] || 0, b = ENVV[Math.floor(i) + 1] || 0; return a + (b - a) * (i % 1); };`;
        for (const code of [lukis, latar, envCode, anim, GLUE]) { const s = document.createElement("script"); s.textContent = code; document.head.appendChild(s); }
        await (document as any).fonts.load("900 60px Inter");
      }
      setData(JSON.parse(dataTxt));
      continueRender(handle);
    })();
  }, [ep, handle]);

  useLayoutEffect(() => {
    if (!data || !canvas.current) return;
    (window as any).__drawFrame(canvas.current.getContext("2d"), T);
  }, [T, data]);

  const subs: Sub[] = data?.sari_kata || [];
  const scenes = data?.scene || [];
  const last = scenes[scenes.length - 1];
  const cta = scenes.find((s: any) => s.tajuk === "Follow!");
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <canvas ref={canvas} width={1080} height={1920} style={{ width: 1080, height: 1920 }} />
      {data && (
        <>
          {data.overlay && <Overlays list={data.overlay} T={T} fps={fps} />}
          {!data.overlay && <HookTitle sub={subs.find((s) => s.sembunyi)} T={T} fps={fps} />}
          {!data.overlay && cta && T >= cta.mula && T < cta.tamat && (
            <Kad T={T} t0={cta.mula + 0.6} fps={fps} top={260}>
              <div style={{ background: "#FF2D55", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 64, padding: "22px 48px", borderRadius: 999, border: "7px solid #000" }}>🔔 FOLLOW JANIMATION</div>
            </Kad>
          )}
          {!data.overlay && last && T >= last.mula && (
            <div style={{ position: "absolute", top: 260, left: 60, width: 960, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              {[["KALAU NAMPAK POCONG,", 74, "#FFFFFF"], ["JANGAN LARI…", 104, "#FFD23F"], ["MUNGKIN DIA CUMA", 74, "#FFFFFF"], ["NAK MINTA TOLONG! 😂", 92, "#FF4D5E"]].map(([t, sz, c], i) => {
                const s = spring({ frame: Math.round((T - last.mula - i * 0.18) * fps), fps, config: { damping: 11 } });
                return <div key={i} style={{ fontFamily: FONT, fontWeight: 900, fontSize: sz as number, color: c as string, transform: `scale(${s})`, ...stroke((sz as number) * 0.16) }}>{t}</div>;
              })}
            </div>
          )}
          <Sarikata subs={subs} T={T} fps={fps} />
        </>
      )}
      <Audio src={staticFile(`${ep}/campuran.wav`)} />
    </AbsoluteFill>
  );
};
