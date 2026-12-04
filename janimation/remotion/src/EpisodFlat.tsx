import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Overlays } from "./Episod";
import { SarikataFlat } from "./flat/Teks";
import { EP009Flat } from "./flat/EP009";
import { EP010Flat } from "./flat/EP010";
import { EP011Flat } from "./flat/EP011";
import { EP012Flat } from "./flat/EP012";
import { EP013Flat } from "./flat/EP013";
import { EP014Flat } from "./flat/EP014";
import { setGaya } from "./flat/kit";

// Episod 2D "flat": watak & latar vektor SVG (src/flat/), sari kata gaya TikTok (Anton) seiring masa perkataan.
const ADEGAN: Record<string, React.FC<any>> = { "EP009_kau-orang-selangor": EP009Flat, "EP010_loghat-perlis": EP010Flat, "EP011_loghat-penang": EP011Flat, "EP012_hensem-umt": EP012Flat, "EP013_kawan-tikam-belakang-1": EP013Flat, "EP014_kawan-tikam-belakang-2": EP014Flat };

export const EpisodFlat: React.FC<{ ep: string }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = frame / fps;
  const [data, setData] = useState<any>(null);
  const [env, setEnv] = useState<number[]>([]);
  const [handle] = useState(() => delayRender("Memuat data episod 2D"));
  useEffect(() => {
    Promise.all([
      fetch(staticFile(`${ep}/adegan.json`)).then((r) => r.json()),
      fetch(staticFile(`${ep}/env.json`)).then((r) => r.json()),
      (document as any).fonts.load("400 100px Anton"),
      (document as any).fonts.load("900 40px Inter"),
    ]).then(([d, e]) => { setData(d); setEnv(e); continueRender(handle); });
  }, [ep, handle]);
  const talk = (who: string, t: number) => {
    if (!data) return 0;
    for (const k of data.cakap || []) if (k.watak === who && t >= k.mula - 0.02 && t <= k.tamat + 0.02) {
      const i = t * 100, a = env[Math.floor(i)] || 0, b = env[Math.floor(i) + 1] || 0; return a + (b - a) * (i % 1);
    }
    return 0;
  };
  setGaya(data?.episod?.gaya === "anime" ? "anime" : "flat"); // gaya ditetapkan per episod (sebelum lukis)
  const Scene = ADEGAN[ep];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {data && Scene && <Scene T={T} data={data} talk={talk} />}
      {data && <>
        <Overlays list={data.overlay || []} T={T} fps={fps} flat ep={ep} />
        <SarikataFlat subs={data.sari_kata || []} T={T} fps={fps} tags={data.label} />
      </>}
      <Audio src={staticFile(`${ep}/campuran.wav`)} />
    </AbsoluteFill>
  );
};
