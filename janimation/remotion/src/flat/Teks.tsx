// Sari kata gaya TikTok bersih: huruf besar Anton, bayang lembut, perkataan semasa kuning-oren.
// Dipecah kepada cebisan ≤4 perkataan mengikut masa perkataan (kata[]), jadi teks sentiasa seiring suara.
import React from "react";
import { spring } from "remotion";
import "@fontsource/anton/400.css";

export const ANTON = "Anton, Inter, 'Noto Color Emoji', sans-serif";
type Kata = { w: string; mula: number; tamat: number };
type Sub = { mula: number; tamat: number; teks: string; watak?: string; kata?: Kata[]; sembunyi?: boolean };

const TAG: Record<string, { bg: string; fg: string; label: string }> = {
  A: { bg: "#1D1D24", fg: "#FFFFFF", label: "🧢 BUDAK KL" },
  B: { bg: "#FFD23F", fg: "#B71C1C", label: "😤 MAN SELANGOR" },
};
const SHADOW = "0 5px 0 rgba(20,14,24,.75), 0 0 24px rgba(0,0,0,.45)";

const chunks = (ws: Kata[]) => {
  const out: Kata[][] = []; let cur: Kata[] = [], len = 0;
  for (const w of ws) {
    const brk = cur.length >= 4 || len + w.w.length > 20 || (cur.length >= 2 && /[,.!?…]$/.test(cur[cur.length - 1].w));
    if (cur.length && brk) { out.push(cur); cur = []; len = 0; }
    cur.push(w); len += w.w.length + 1;
  }
  if (cur.length) out.push(cur);
  return out;
};

export const SarikataFlat: React.FC<{ subs: Sub[]; T: number; fps: number; top?: number; tags?: Record<string, { bg: string; fg: string; label: string }> }> = ({ subs, T, fps, top = 1150, tags }) => {
  const i = subs.findIndex((k, j) => !k.sembunyi && T >= k.mula - 0.04 && T < Math.min(subs[j + 1] ? subs[j + 1].mula - 0.02 : 1e9, k.tamat + 0.3));
  if (i < 0) return null;
  const k = subs[i];
  const ws = k.kata && k.kata.length ? k.kata : [{ w: k.teks, mula: k.mula, tamat: k.tamat }];
  const cs = chunks(ws);
  let c = cs.findIndex((ch, j) => T < (cs[j + 1] ? cs[j + 1][0].mula - 0.02 : 1e9));
  if (c < 0) c = cs.length - 1;
  const ch = cs[c];
  const pop = spring({ frame: Math.round((T - ch[0].mula + 0.04) * fps), fps, config: { damping: 14, stiffness: 220 } });
  const tag = k.watak && ((tags || TAG)[k.watak] || (k.watak.includes("+") ? null : TAG[k.watak]));
  return (
    <div style={{ position: "absolute", top, left: 40, width: 1000, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      {tag && <div style={{ background: tag.bg, color: tag.fg, fontFamily: "Inter, 'Noto Color Emoji'", fontWeight: 900, fontSize: 30, padding: "6px 20px", borderRadius: 999, boxShadow: "0 4px 0 rgba(0,0,0,.35)", opacity: pop }}>{tag.label}</div>}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 22, transform: `scale(${0.9 + 0.1 * pop})`, opacity: Math.min(1, pop * 1.4) }}>
        {ch.map((w, j) => {
          const now = T >= w.mula - 0.03 && T < w.tamat, caps = /[A-Z]{3,}/.test(w.w) && w.w === w.w.toUpperCase() && k.teks !== k.teks.toUpperCase();
          const ws2 = spring({ frame: Math.round((T - w.mula + 0.03) * fps), fps, config: { damping: 10, stiffness: 260 } });
          return (
            <span key={j} style={{ fontFamily: ANTON, fontSize: caps ? 118 : 104, lineHeight: 1.12, letterSpacing: 1, color: now ? "#FFB423" : caps ? "#FF6B4A" : "#FFFFFF",
              textShadow: SHADOW, WebkitTextStroke: "3px #1A1220", paintOrder: "stroke fill" as any, display: "inline-block", transform: `scale(${now ? 1 + 0.08 * ws2 : 1})` }}>
              {w.w.toUpperCase()}
            </span>
          );
        })}
      </div>
    </div>
  );
};
