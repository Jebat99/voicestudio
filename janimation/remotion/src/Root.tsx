import React from "react";
import { Composition, staticFile } from "remotion";
import { Episod } from "./Episod";
import { Episod3D } from "./Episod3D";
import { EpisodFlat } from "./EpisodFlat";

const FPS = 30;

const meta = async ({ props }: any) => {
  const d = await fetch(staticFile(`${props.ep}/adegan.json`)).then((r) => r.json());
  return { durationInFrames: Math.ceil(d.scene[d.scene.length - 1].tamat * FPS) };
};

export const Root: React.FC = () => (
  <>
  <Composition
    id="EpisodFlat"
    component={EpisodFlat}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS * 60}
    defaultProps={{ ep: "EP009_kau-orang-selangor" }}
    calculateMetadata={meta}
  />
  <Composition
    id="Episod3D"
    component={Episod3D}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS * 60}
    defaultProps={{ ep: "EP009_kau-orang-selangor" }}
    calculateMetadata={meta}
  />
  <Composition
    id="Episod"
    component={Episod}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS * 60}
    defaultProps={{ ep: "EP007_kenapa-pocong-melompat" }}
    calculateMetadata={async ({ props }) => {
      const d = await fetch(staticFile(`${props.ep}/adegan.json`)).then((r) => r.json());
      const end = d.scene[d.scene.length - 1].tamat;
      return { durationInFrames: Math.ceil(end * FPS) };
    }}
  />
  </>
);
