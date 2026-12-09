import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, C, Caption, ClipFrame, CountUp, Header, ImgCard, In, Stat, Tick, Typed, sans, useIn } from "./ui";

// Example scenes — replace content, keep the patterns.
// Every `at` is seconds from scene start; the voice starts after the scene's lead (timeline.json).
// Put each element on the phrase that names it: run scripts/phrases.py to see the pauses in scene time.
// Layout grid: margins x 110..1810; header ~y 64..170; content y 200..880; burned-in caption bottom-left.

/* s1 — opening hook: kicker, two-line headline, chips */
export const Opening: React.FC = () => {
  const l1 = useIn(1.2, 14);
  const l2 = useIn(2.6, 14);
  return (
    <>
      <Typed text="NCHC · HANDS-ON DEMO" at={0.6} dur={1.0} cursor={false} style={{ position: "absolute", left: 140, top: 260, fontSize: 34, color: C.accent, letterSpacing: 3 }} />
      <div style={{ position: "absolute", left: 140, top: 330, fontFamily: sans, fontWeight: 900, fontSize: 104, color: C.text, lineHeight: 1.15 }}>
        <div style={{ opacity: l1, translate: `${(1 - l1) * -40}px 0px` }}>Just <span style={{ color: C.accent2 }}>one sentence</span>,</div>
        <div style={{ opacity: l2, translate: `${(1 - l2) * -40}px 0px`, fontSize: 72 }}>and the <span style={{ color: C.accent }}>whole pipeline</span> runs</div>
      </div>
      <Caption text="From **request** to **verified results**" at={4.0} />
    </>
  );
};

/* s2 — image card + numbered points appearing on their phrases */
const Point: React.FC<{ at: number; n: string; title: string; sub: string; y: number }> = ({ at, n, title, sub, y }) => (
  <In at={at} x={1060} y={y} w={760} from="right">
    <div style={{ display: "flex", alignItems: "center", gap: 22, background: C.panel, border: `2px solid ${C.line}`, borderRadius: 16, padding: "18px 24px" }}>
      <div style={{ width: 64, height: 64, borderRadius: 999, background: C.accent, color: C.bg0, fontFamily: sans, fontWeight: 900, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
      <div>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: C.text }}>{title}</div>
        <div style={{ fontFamily: sans, fontSize: 25, color: C.muted }}>{sub}</div>
      </div>
    </div>
  </In>
);
export const ImagePoints: React.FC = () => (
  <>
    <Header chapter="CH.02 · BACKGROUND" title="Why this **matters**" />
    <ImgCard at={0.4} x={110} y={220} w={860} src="img/example.png" from="left" />
    <Point at={2.0} n="1" title="First point" sub="appears as it is spoken" y={240} />
    <Point at={4.0} n="2" title="Second point" sub="one idea per card" y={430} />
    <Point at={6.0} n="3" title="Third point" sub="short and concrete" y={620} />
  </>
);

/* s3 — a source clip (JPEG sequence) with stat callouts on the right */
export const ClipStats: React.FC = () => (
  <>
    <Header chapter="CH.03 · DEMO" title="Live on **the system**" />
    <ClipFrame src="demo" x={110} y={200} w={1290} h={660} at={0.2} playAt={0.5} label="screen recording" />
    <Stat at={2.0} x={1440} y={200} big="128 cores" small="one compute node" />
    <Stat at={4.5} x={1440} y={420} big="15 / 15" small="jobs running" color={C.accent2} />
    <In at={7.0} x={1440} y={640} w={380} from="right">
      <div style={{ background: C.panel, borderLeft: `8px solid ${C.warn}`, borderRadius: 14, padding: "16px 22px" }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 72, color: C.warn, lineHeight: 1 }}><CountUp at={7.0} dur={1.2} from={0} to={-84.6} decimals={1} suffix="%" /></div>
        <div style={{ fontFamily: sans, fontSize: 27, color: C.text, marginTop: 6 }}>residual error</div>
      </div>
    </In>
  </>
);

/* s4 — chat exchange with a checklist */
export const Chat: React.FC = () => (
  <>
    <Header chapter="CH.03 · DEMO" title="One sentence to **launch**" />
    <div style={{ position: "absolute", left: 110, top: 220, width: 1080 }}>
      <Bubble at={0.8} who="user" w={900}>“Please run the analysis on this batch.”</Bubble>
      <Bubble at={3.0} who="agent" w={900}>Environment checked · plan ready · waiting for approval</Bubble>
      <Bubble at={5.5} who="user" w={900}>“Run them all at once.”</Bubble>
    </div>
    <div style={{ position: "absolute", left: 1290, top: 240, width: 520 }}>
      <Tick at={3.2} text="Environment check" />
      <Tick at={4.2} text="Execution plan" />
      <Tick at={6.0} text="Submitted to Slurm" />
    </div>
  </>
);

/* s5 — closing: tagline + event card, fade to black (real scene clock, not the warped one) */
export const Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const badge = useIn(3.0, 12);
  return (
    <>
      <Header chapter="CH.04 · SUMMARY" title="Meet us at **the event**" />
      <Typed text="Explore more: **NCHC** at **SC26** · booth **#1446**" at={0.6} dur={2.4} cursor={false} hl={C.accent2} style={{ position: "absolute", left: 110, top: 250, fontSize: 58, fontWeight: 800 }} />
      <ImgCard at={1.6} x={110} y={420} w={600} src="img/event_logo.png" />
      <div style={{ position: "absolute", left: 1410, top: 480, whiteSpace: "nowrap", opacity: badge, scale: String(interpolate(badge, [0, 1], [0.5, 1])), rotate: "-3deg",
        background: C.accent2, color: C.bg0, fontFamily: sans, fontWeight: 900, fontSize: 60, padding: "16px 30px", borderRadius: 14 }}>BOOTH #1446</div>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
