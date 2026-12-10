import React from "react";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import timeline from "./timeline.json";
import { Backdrop, ChapterBar, Shell, SourceTag, Warp } from "./ui";
import * as S from "./Scenes";

// Map timeline ids to scene components. Every scene in timeline.json needs an entry here.
const COMPONENTS: Record<string, React.FC> = {
  s1: S.Opening, s2: S.Steps, s3: S.Sites, s4: S.Requirements, s5: S.Safety, s6: S.RemoteDebug, s7: S.ListFields, s8: S.Trouble,
  s9: S.FillForm, s10: S.CheckSubmit, s11: S.Principles, s12: S.Template, s13: S.Cautions, s14: S.Booking, s15: S.Summary,
};

type Scene = { id: string; name: string; chapter?: string; lead: number; audio: number; tail: number; cueAudio?: number };
export const sceneFrames = (fps: number) => {
  let from = 0;
  return (timeline.scenes as Scene[]).map((s) => {
    const dur = Math.round((s.lead + s.audio + s.tail) * fps);
    const r = { ...s, from, dur };
    from += dur;
    return r;
  });
};
export const totalFrames = (fps: number) => sceneFrames(fps).reduce((a, s) => a + s.dur, 0);

export const ExplainerVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const scenes = sceneFrames(fps);
  const chapters: { label: string; from: number }[] = [];
  for (const s of scenes) if (s.chapter && (!chapters.length || chapters[chapters.length - 1].label !== s.chapter)) chapters.push({ label: s.chapter, from: s.from });
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Backdrop />
      {scenes.map((s) => {
        const Scene = COMPONENTS[s.id];
        return (
          <Sequence key={s.id} name={`${s.id} ${s.name}`} from={s.from} durationInFrames={s.dur} premountFor={30}>
            <Warp.Provider value={{ lead: s.lead, k: s.audio / (s.cueAudio ?? s.audio) }}>
              <Shell>
                <SourceTag />
                <Scene />
              </Shell>
            </Warp.Provider>
            <Sequence name={`VO ${s.id}`} from={Math.round(s.lead * fps)}>
              <Audio src={staticFile(`vo/${s.id}.wav`)} />
            </Sequence>
          </Sequence>
        );
      })}
      {chapters.length > 2 ? <ChapterBar chapters={chapters} total={totalFrames(fps)} /> : null}
    </AbsoluteFill>
  );
};
