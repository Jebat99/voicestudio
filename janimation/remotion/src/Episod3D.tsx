import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Overlays, Sarikata } from "./Episod";
import { EP009 } from "./ep/EP009";

// Episod 3D: babak Three.js (React Three Fiber) + tindanan, sari kata karaoke dan audio yang sama seperti Episod 2D.
const ADEGAN: Record<string, React.FC<any>> = { "EP009_kau-orang-selangor": EP009 };

export const Episod3D: React.FC<{ ep: string }> = ({ ep }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const T = frame / fps;
  const [data, setData] = useState<any>(null);
  const [env, setEnv] = useState<number[]>([]);
  const [handle] = useState(() => delayRender("Memuat data episod 3D"));
  useEffect(() => {
    Promise.all([fetch(staticFile(`${ep}/adegan.json`)).then((r) => r.json()), fetch(staticFile(`${ep}/env.json`)).then((r) => r.json())])
      .then(([d, e]) => { setData(d); setEnv(e); continueRender(handle); });
  }, [ep, handle]);
  const talk = (who: string, t: number) => {
    if (!data) return 0;
    for (const k of data.cakap || []) if (k.watak === who && t >= k.mula - 0.02 && t <= k.tamat + 0.02) {
      const i = t * 100, a = env[Math.floor(i)] || 0, b = env[Math.floor(i) + 1] || 0; return a + (b - a) * (i % 1);
    }
    return 0;
  };
  const Scene = ADEGAN[ep];
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {data && Scene && (
        <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, preserveDrawingBuffer: true }} camera={{ fov: 42, position: [0, 2, 6] }}>
          <Scene T={T} data={data} talk={talk} />
        </ThreeCanvas>
      )}
      {data && <>
        <Overlays list={data.overlay || []} T={T} fps={fps} />
        <Sarikata subs={data.sari_kata || []} T={T} fps={fps} />
      </>}
      <Audio src={staticFile(`${ep}/campuran.wav`)} />
    </AbsoluteFill>
  );
};
