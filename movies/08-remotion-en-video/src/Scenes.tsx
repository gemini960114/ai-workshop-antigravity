import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 08 remotion (English) — kraft paper + sticky notes (same look as units 00–05). Every `at` is scene seconds (voice starts after lead).
const Y = "#f7dc4a", P = "#f6a8c4", B = "#93d2f0", G = "#bfe08a", O = "#ffbd7a", V = "#cdb6f2";
const handZ = `${hand}, ${cjkFamily}, sans-serif`;
const monoZ = `${mono}, ${cjkFamily}, monospace`;
const INK = "#1d2433";

/* ───────── shared helpers (from units 02–05) ───────── */
/** Sticky note with a heading and optional body, left-aligned. */
const Note: React.FC<{ at: number; x: number; y: number; w: number; h?: number; color?: string; rot?: number; head?: React.ReactNode; body?: React.ReactNode;
  headSize?: number; bodySize?: number; num?: string; from?: "up" | "down" | "left" | "right" | "none" }> = ({
  at, x, y, w, h, color = Y, rot = -2, head, body, headSize = 46, bodySize = 32, num, from = "up" }) => (
  <In at={at} x={x} y={y} w={w} from={from} style={{ rotate: `${rot}deg` }}>
    <div style={{ background: color, height: h, padding: "28px 32px", boxSizing: "border-box", boxShadow: "0 18px 24px rgba(0,0,0,0.28)",
      fontFamily: sans, color: INK }}>
      {num ? <div style={{ fontFamily: handZ, fontSize: 90, lineHeight: 0.9, color: INK }}>{num}</div> : null}
      {head ? <div style={{ fontWeight: 900, fontSize: headSize, lineHeight: 1.2 }}>{head}</div> : null}
      {body ? <div style={{ fontWeight: 500, fontSize: bodySize, lineHeight: 1.45, marginTop: head ? 12 : 0 }}>{body}</div> : null}
    </div>
  </In>
);

/** Red handwriting that writes itself left to right (CJK-capable). */
const Scribble: React.FC<{ at: number; x: number; y: number; size?: number; rot?: number; color?: string; children: React.ReactNode }> = ({
  at, x, y, size = 64, rot = -4, color = C.warn, children }) => {
  const p = useRamp(at, at + 0.7);
  return <div style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, fontFamily: handZ, fontWeight: 700, fontSize: size, color,
    paddingRight: 40, clipPath: p >= 1 ? undefined : `inset(-30px ${100 - p * 100}% -30px -30px)`, whiteSpace: "nowrap", zIndex: 35 }}>{children}</div>;
};

/** White paper card (prompt / terminal / file). */
const Paper: React.FC<{ at: number; x: number; y: number; w: number; h?: number; rot?: number; children: React.ReactNode; label?: string }> = ({
  at, x, y, w, h, rot = 0, children, label }) => (
  <In at={at} x={x} y={y} w={w} style={{ rotate: `${rot}deg` }}>
    <div style={{ background: C.card, height: h, boxSizing: "border-box", padding: "30px 38px", boxShadow: "0 20px 34px rgba(0,0,0,0.3)", color: C.cardInk, fontFamily: sans }}>
      {label ? <div style={{ fontFamily: monoZ, fontSize: 22, letterSpacing: 2, color: C.accent2, marginBottom: 12, fontWeight: 600 }}>{label}</div> : null}
      {children}
    </div>
  </In>
);

/** Small pill tag. */
const Chip: React.FC<{ at: number; text: string; color?: string; size?: number }> = ({ at, text, color = Y, size = 34 }) => {
  const p = useIn(at, 14);
  return <div style={{ display: "inline-block", marginRight: 18, marginBottom: 18, opacity: Math.min(1, p * 2), scale: String(interpolate(p, [0, 1], [0.6, 1])),
    background: color, padding: "10px 24px", fontFamily: sans, fontWeight: 800, fontSize: size, color: INK, boxShadow: "0 8px 14px rgba(0,0,0,0.22)", rotate: "-1deg" }}>{text}</div>;
};

/** Prompt block that slides in; `mark` draws a red box around it. */
const Line: React.FC<{ at: number; mark?: number; children: React.ReactNode }> = ({ at, mark, children }) => {
  const p = useIn(at, 16);
  const m = useRamp(mark ?? 999, (mark ?? 999) + 0.5);
  return (
    <div style={{ position: "relative", opacity: Math.min(1, p * 1.6), translate: `${(1 - p) * 20}px 0px`, marginBottom: 26 }}>
      {children}
      {mark !== undefined ? (
        <svg style={{ position: "absolute", left: -16, top: -10, width: "calc(100% + 32px)", height: "calc(100% + 20px)", overflow: "visible" }}>
          <rect x={0} y={0} width="100%" height="100%" rx={10} fill="none" stroke={C.warn} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - m} />
        </svg>
      ) : null}
    </div>
  );
};

/** Hand-drawn check mark (the fonts here have no ✓ glyph). */
const Check: React.FC<{ at: number; size?: number; color?: string }> = ({ at, size = 56, color = INK }) => {
  const p = useRamp(at, at + 0.35);
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" style={{ overflow: "visible", display: "block" }}>
      <path d="M 8 32 L 24 48 L 54 12" fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1}
        strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};

const Mono: React.FC<{ size?: number; color?: string; children: React.ReactNode; weight?: number }> = ({ size = 30, color, children, weight = 600 }) => (
  <div style={{ fontFamily: monoZ, fontSize: size, fontWeight: weight, color, lineHeight: 1.45 }}>{children}</div>
);

/** Fades its children in at `at` (keeps hooks out of JSX expressions). */
const Show: React.FC<{ at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, children, style }) => {
  const p = useIn(at, 16);
  return <div style={{ opacity: Math.min(1, p * 1.5), ...style }}>{children}</div>;
};
const ShowSpan: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const p = useIn(at, 16);
  return <span style={{ opacity: Math.min(1, p * 1.5) }}>{children}</span>;
};


/** User chat bubble with typed text. */
const Say: React.FC<{ at: number; x: number; y: number; w: number; text: string; size?: number; dur?: number }> = ({ at, x, y, w, text, size = 34, dur = 1.0 }) => (
  <In at={at} x={x} y={y} w={w}>
    <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
      fontWeight: 700, fontSize: size, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
      <Typed text={text} at={at + 0.2} dur={dur} cursor={false} style={{ color: "#fff" }} />
    </div>
  </In>
);

/** Film strip: every frame drawn by code (bars grow frame by frame). */
const FilmStrip: React.FC<{ at: number; x: number; y: number }> = ({ at, x, y }) => {
  const heights = [20, 38, 56, 74, 92];
  return (
    <In at={at} x={x} y={y} w={800}>
      <div style={{ background: "#1d2433", padding: "22px 24px 16px", boxShadow: "0 22px 40px rgba(0,0,0,0.35)", display: "flex", gap: 16 }}>
        {heights.map((h, i) => (
          <Show key={i} at={at + 0.3 + i * 0.25}>
            <div style={{ width: 134, height: 100, background: "#2c3a4f", position: "relative", border: "2px solid #4a5a72" }}>
              <div style={{ position: "absolute", left: 22, bottom: 10, width: 26, height: h * 0.8, background: Y }} />
              <div style={{ position: "absolute", left: 56, bottom: 10, width: 26, height: h * 0.55, background: B }} />
              <div style={{ position: "absolute", left: 90, bottom: 10, width: 26, height: h * 0.35, background: P }} />
            </div>
            <div style={{ fontFamily: mono, fontSize: 20, color: "#cfd6e2", textAlign: "center", marginTop: 6 }}>frame {i}</div>
          </Show>
        ))}
      </div>
    </In>
  );
};

/* ───────── s1 — opening ───────── */
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI Workshop · Unit 08</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 76, color: C.text, marginTop: 10, lineHeight: 1.1 }}>Make Animated Videos<br />with Code</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 44, color: C.text, marginTop: 10 }}>Remotion</div>
      </div>
      <div style={{ position: "absolute", left: 1100, top: 150, width: 740 }}>
        <Chip at={2.2} text="Web pages" color={B} size={36} />
        <Chip at={2.8} text="Excel" color={G} size={36} />
        <Chip at={4.1} text="Slides" color={O} size={36} />
      </div>
      <Note at={4.6} x={1100} y={260} w={680} h={190} color={P} rot={-2} head="An animated video?" headSize={54} />
      <FilmStrip at={9.7} x={150} y={520} />
      <Scribble at={10.7} x={170} y={760} size={64}>every frame is drawn by code</Scribble>
      <div style={{ position: "absolute", left: 1100, top: 540, width: 740 }}>
        <Chip at={12.1} text="Exact numbers" color={Y} size={40} />
        <Chip at={13.8} text="Easy to change" color={B} size={40} />
        <Chip at={15.7} text="New data = new video" color={G} size={40} />
      </div>
    </>
  );
};

/* ───────── s2 — five steps + two challenges ───────── */
const steps: [number, string, string, string][] = [
  [1.7, "Install skill", "official", Y], [4.7, "New project", "open preview", B], [7.1, "Intro", "10 seconds", G], [9.2, "Data animation", "CSV → video", O], [13.1, "Export", "MP4", V]];
export const Steps: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Five steps + two challenges" />
    {steps.map(([at, head, body, color], i) => (
      <Note key={head} at={at} x={130 + i * 335} y={230} w={310} h={300} color={color} rot={i % 2 ? 1.5 : -2} num={String(i + 1)} head={head} body={body} headSize={38} />
    ))}
    <Note at={14.5} x={130} y={620} w={800} h={210} color={P} rot={-1} head="Challenges (optional)" headSize={44}
      body={<>A&nbsp; Turn slides into a video<br />B&nbsp; Save it as your own skill</>} />
    <Paper at={17.1} x={1010} y={630} w={790} label="OPEN FOLDER">
      <Mono size={40}>08-ai-workshop-remotion/</Mono>
    </Paper>
  </>
);

/* ───────── s3 — why code ───────── */
const Bullet: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Show at={at} style={{ display: "flex", gap: 14, marginBottom: 12 }}><span style={{ fontWeight: 900 }}>•</span><span>{children}</span></Show>
);
export const Why: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Why make videos with code" />
    <Note at={1.4} x={130} y={210} w={800} h={450} color={P} rot={-1.5} head="AI-generated video" headSize={48}
      body={<div style={{ marginTop: 14 }}>
        <Bullet at={9.9}>Numbers and text not guaranteed correct</Bullet>
        <Bullet at={11.6}>Every change gives a different result</Bullet>
        <Bullet at={12.2}>New data: start over</Bullet>
        <Show at={12.6} style={{ marginTop: 22, fontSize: 27, background: "rgba(255,255,255,0.7)", padding: "8px 16px" }}>Good for: atmospheric shots, real-world scenes</Show>
      </div>} />
    <Note at={13.5} x={990} y={220} w={800} h={450} color={G} rot={1.5} head="Remotion: the AI writes code that makes the video" headSize={40}
      body={<div style={{ marginTop: 14 }}>
        <Bullet at={17.1}>Data shown exactly</Bullet>
        <Bullet at={18.9}>Change only what you want</Bullet>
        <Bullet at={21.2}>Same template + new data = new video</Bullet>
        <Show at={21.6} style={{ marginTop: 22, fontSize: 27, background: "rgba(255,255,255,0.7)", padding: "8px 16px" }}>Good for: data, teaching, slides, intros</Show>
      </div>} />
    <Scribble at={5.1} x={640} y={770} size={64} rot={-2}>they suit different jobs</Scribble>
  </>
);

/* ───────── s4 — before you start ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="BEFORE YOU START" title="Before you start: version and space" />
    <Note at={1.9} x={130} y={220} w={760} h={320} color={Y} rot={-2} head={<span style={{ fontSize: 60 }}>Node.js</span>}
      body={<><Show at={2.3}>20.19 or later (or 22.13 or later)</Show><Show at={6.2} style={{ marginTop: 12, fontWeight: 800 }}>Not sure? Ask the AI</Show></>} />
    <Note at={8.4} x={950} y={235} w={840} h={330} color={B} rot={1.5} head={<span style={{ fontSize: 52 }}>About 700 MB per project</span>}
      body={<><Show at={12.2}>First export downloads a rendering browser</Show><Show at={15.0} style={{ marginTop: 12, fontWeight: 800 }}>Classroom computers: create a project in advance</Show></>} />
    <Paper at={18.2} x={130} y={650} w={1660} label="PROMPT · YOUR OWN COMPUTER: INSTALL WHAT IS MISSING">
      <div style={{ fontSize: 29, lineHeight: 1.45 }}>
        In this unit I will make videos with Remotion. Please install the tools I am missing: ffmpeg, LibreOffice, Poppler (pdftoppm), and the Noto Sans TC font; if Node.js is older than 20.19, update it too. …
      </div>
    </Paper>
  </>
);

/* ───────── s5 — license ───────── */
export const License: React.FC = () => (
  <>
    <Header chapter="BEFORE YOU START" title="License: check before using it at work" />
    <Note at={0.5} x={130} y={190} w={1660} h={150} color={O} rot={-0.8}
      head={<><span style={{ fontFamily: handZ, fontSize: 80, color: C.warn, marginRight: 22 }}>!</span><ShowSpan at={2.0}>Remotion does not use a typical free open-source license</ShowSpan></>} headSize={46} />
    <Note at={5.3} x={130} y={400} w={520} h={340} color={G} rot={-2} head="Free" headSize={50}
      body={<>Individuals, companies of up to 3 people, non-profit organizations
        <Show at={10.9} style={{ fontSize: 24, marginTop: 10, lineHeight: 1.35 }}>Also free to try while evaluating whether it fits (before commercial use)</Show></>} />
    <Note at={14.5} x={700} y={415} w={520} h={300} color={P} rot={1.5} head="Buy a license" headSize={50} body="Companies with 4 or more people" />
    <Note at={18.6} x={1270} y={400} w={520} h={340} color={B} rot={-1.5} head="Written permission first" headSize={42}
      body={<>Government bodies, <ShowSpan at={20.0}>public-sector organizations, </ShowSpan><ShowSpan at={21.6}>educational institutions</ShowSpan></>} />
    <Paper at={26.8} x={130} y={800} w={640} label="READ THE LICENSE">
      <Mono size={36}>remotion.dev/license</Mono>
    </Paper>
    <Say at={28.0} x={830} y={815} w={980} text="Does my organization need to pay to use Remotion?" size={32} dur={1.3} />
  </>
);

/* ───────── s6 — Step 1: install the skill ───────── */
export const Skill: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1: install the official Remotion skill" />
    <Paper at={0.8} x={130} y={200} w={1660} label="RUN IN THE TERMINAL">
      <Typed text="$ npx skills add remotion-dev/skills@remotion-best-practices" at={1.5} dur={1.4} cursor={false}
        style={{ fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
      <Typed text="    -a antigravity -a claude-code --copy -y" at={2.9} dur={0.9} cursor={false}
        style={{ fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "pre" }} />
    </Paper>
    <In at={6.6} x={140} y={440} w={900}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>THE OFFICIAL SKILL TEACHES THE AI TO</div>
    </In>
    <div style={{ position: "absolute", left: 140, top: 490, width: 1700 }}>
      <Chip at={8.3} text="Create projects" color={Y} />
      <Chip at={9.3} text="Lay out text" color={B} />
      <Chip at={10.3} text="Animate" color={G} />
      <Chip at={10.9} text="Preview" color={O} />
      <Chip at={11.7} text="Export" color={V} />
    </div>
    <Note at={12.2} x={130} y={610} w={720} h={220} color={G} rot={-1.5} head="After installing" headSize={42}
      body={<Show at={12.9}>Start a new AI Agent conversation</Show>} />
    <Note at={16.5} x={910} y={600} w={890} h={190} color={P} rot={1.5} head="Its description is one line" headSize={40}
      body={<span style={{ fontFamily: monoZ, fontSize: 30 }}>"Router for all Remotion skills"</span>} />
    <Scribble at={19.2} x={940} y={830} size={60} rot={-2}>write "Remotion" in your prompt</Scribble>
  </>
);

/* ───────── s7 — Step 2: project + Studio ───────── */
const Studio: React.FC<{ at: number; x: number; y: number; urlAt: number; dragAt: number }> = ({ at, x, y, urlAt, dragAt }) => {
  const head = useRamp(dragAt, dragAt + 1.6);
  return (
    <In at={at} x={x} y={y} w={760}>
      <div style={{ background: "#fff", boxShadow: "0 22px 40px rgba(0,0,0,0.35)" }}>
        <div style={{ background: "#e6e2d6", padding: "12px 18px", display: "flex", alignItems: "center", gap: 14 }}>
          {[P, Y, G].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <div style={{ background: "#fff", flex: 1, padding: "6px 16px", fontFamily: mono, fontSize: 24, color: C.cardInk }}>
            <Typed text="localhost:3000" at={urlAt} dur={0.6} cursor={false} style={{ fontFamily: mono, color: C.cardInk }} />
          </div>
        </div>
        <div style={{ padding: 18 }}>
          <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 22, color: C.muted, marginBottom: 10 }}>Remotion Studio</div>
          <div style={{ height: 270, background: "#20303f", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: sans, fontSize: 28, color: "#8796ab" }}>preview</div>
          <div style={{ position: "relative", height: 56, marginTop: 14, background: "#efece2" }}>
            {Array.from({ length: 13 }).map((_, i) => (
              <div key={i} style={{ position: "absolute", left: 10 + i * 55, top: 8, width: 2, height: i % 3 === 0 ? 24 : 14, background: "#a8a291" }} />
            ))}
            <div style={{ position: "absolute", left: 10 + head * 560, top: -6, width: 5, height: 68, background: C.warn }} />
          </div>
        </div>
      </div>
    </In>
  );
};
export const Project: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="Step 2: create a project, open the preview" />
    <Paper at={1.0} x={110} y={200} w={900} label="PROMPT">
      <div style={{ fontSize: 31, lineHeight: 1.45 }}>
        <Line at={1.2} mark={4.9}>Use Remotion to create a new video project in video/ inside this folder (blank template, no Tailwind).</Line>
        <Line at={1.4} mark={7.5}>When it is installed, start Remotion Studio and give me the preview URL.</Line>
      </div>
    </Paper>
    <Paper at={8.1} x={110} y={620} w={900} label="THE AI RUNS">
      <Mono size={23}>npx create-video@latest --yes --blank --no-tailwind video</Mono>
      <Mono size={23}>npx remotion studio</Mono>
    </Paper>
    <Studio at={8.1} x={1060} y={210} urlAt={9.8} dragAt={11.5} />
    <Scribble at={15.6} x={1040} y={800} size={56} rot={-3}>change the code → picture updates</Scribble>
  </>
);

/* ───────── intro mock (the Step 3 target), title appears word by word ───────── */
const TITLE = "Put AI Agents to Work";
const SUB = "Unit 08: Make Animated Videos with Code";
const IntroMock: React.FC<{ titleAt: number; subAt: number; fadeAt?: number; size?: number; still?: "t0" | "t3" | "t9" }> = ({ titleAt, subAt, fadeAt, size = 1, still }) => {
  const words = TITLE.split(" ");
  const live = useRamp(titleAt, titleAt + words.length * 0.35);
  const fadeLive = useRamp(fadeAt ?? 999, (fadeAt ?? 999) + 1.2);
  const subLive = useIn(subAt, 16);
  const fade = still === "t9" ? 0.55 : still ? 0 : fadeLive;
  const n = still === "t0" ? 1 : still ? words.length : Math.round(live * words.length);
  const sub = still === "t3" || still === "t9" ? 1 : still ? 0 : Math.min(1, subLive * 1.5);
  return (
    <div style={{ width: 480 * size, height: 270 * size, background: "linear-gradient(135deg, #1a1f3a, #3a2457)", position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px rgba(0,0,0,0.35)" }}>
      <div style={{ opacity: 1 - fade, textAlign: "center" }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 36 * size, color: "#fff", minHeight: 44 * size }}>{words.slice(0, n).join(" ")}</div>
        <div style={{ fontFamily: sans, fontSize: 19 * size, color: "#d8cff0", marginTop: 10 * size, opacity: sub }}>{SUB}</div>
      </div>
    </div>
  );
};

/* ───────── s8 — Step 3: intro prompt ───────── */
export const Intro: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Step 3: make a 10-second intro" />
    <Paper at={0.5} x={110} y={200} w={1140} label="PROMPT">
      <div style={{ fontSize: 31, lineHeight: 1.45 }}>
        <Line at={0.7}>Use Remotion to make a 10-second intro, 1920×1080 at 30 frames per second:</Line>
        <Line at={0.9} mark={5.3}>1. A dark background with a slowly shifting gradient.</Line>
        <Line at={1.1} mark={8.2}>2. The title "Put AI Agents to Work" appears one word at a time, and at 3 seconds the subtitle "Unit 08: Make Animated Videos with Code" appears.</Line>
        <Line at={1.3} mark={13.2}>3. The whole picture fades out in the last 2 seconds.</Line>
        <Line at={1.5} mark={16.7}>Text must be clear and easy to read. Preview it for me in Remotion Studio when it is done.</Line>
      </div>
    </Paper>
    <In at={5.3} x={1310} y={230} w={500}>
      <div style={{ fontFamily: monoZ, fontSize: 22, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 12 }}>THE INTRO</div>
      <IntroMock titleAt={8.2} subAt={11.0} fadeAt={13.2} size={1.04} />
      <Show at={14.3} style={{ fontFamily: handZ, fontWeight: 700, fontSize: 46, color: C.warn, marginTop: 10 }}>fades out in the last 2 s</Show>
    </In>
    <Note at={4.1} x={1320} y={700} w={480} h={200} color={Y} rot={2} head="Three things" headSize={40} body="background · title order · fade-out" />
  </>
);

/* ───────── s9 — check + revise ───────── */
const Boxes: React.FC = () => (
  <span style={{ display: "inline-flex", gap: 6, verticalAlign: "middle", margin: "0 8px" }}>
    {[0, 1, 2].map((i) => <span key={i} style={{ display: "inline-block", width: 30, height: 36, border: `4px solid ${INK}` }} />)}
  </span>
);
const thumbs: [number, string, "t0" | "t3" | "t9"][] = [[2.3, "0 s", "t0"], [2.6, "3 s", "t3"], [3.2, "9 s", "t9"]];
export const Revise: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Check the order; ask for changes in words" />
    {thumbs.map(([at, label, still], i) => (
      <In key={label} at={at} x={130 + i * 560} y={210} w={500}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.text, fontWeight: 700, marginBottom: 10 }}>{label}</div>
        <IntroMock titleAt={0} subAt={0} still={still} size={1.04} />
      </In>
    ))}
    <Scribble at={4.1} x={1220} y={580} size={60} rot={-3}>in the right order?</Scribble>
    <Say at={9.7} x={130} y={690} w={880} text="Make the title a bit larger and slower to appear, and have the subtitle slide in from below." size={30} dur={1.4} />
    <Note at={12.9} x={1080} y={700} w={720} h={250} color={P} rot={1.5} head={<>Chinese titles show as<Boxes />?</>} headSize={38}
      body={<Show at={15.1}>Ask the AI to load Noto Sans TC<br />with <span style={{ fontFamily: monoZ, fontSize: 28 }}>@remotion/google-fonts</span></Show>} />
  </>
);

/* ───────── s10 — Step 4: CSV data animation ───────── */
export const Data: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="Step 4: turn the CSV into a data animation" />
    <Paper at={0.5} x={110} y={185} w={1180} label="PROMPT">
      <div style={{ fontSize: 25, lineHeight: 1.4 }}>
        <Line at={0.7} mark={2.0}>Use Remotion to turn example/<i>(the PMI and NMI CSV)</i> into a 30-second data animation, 1920×1080:</Line>
        <Line at={0.9} mark={4.5}>1. First compute the annual average PMI and NMI from the CSV with code. Treat months where NMI is "-" as missing, not 0. 2012 and 2026 are partial years and must be labeled as such. Show me the table of annual averages first, and make the video only after I confirm it.</Line>
        <Line at={1.1} mark={17.6}>2. Draw the two lines slowly from left to right, with a dashed line at 50 labeled "Expansion/contraction line".</Line>
        <Line at={1.3} mark={21.7}>3. Mark the years with the highest and lowest PMI and show their values.</Line>
        <Line at={1.5}>4. In the last 5 seconds, summarize the recent trend in one sentence.</Line>
        <Line at={1.7}>Read the numbers in the video from the CSV; do not hard-code them. Preview it for me in Remotion Studio when it is done.</Line>
      </div>
    </Paper>
    <Paper at={1.1} x={1340} y={185} w={470} label="SAME DATA AS UNIT 03">
      <div style={{ fontWeight: 800, fontSize: 30 }}>Monthly PMI · NMI</div>
      <div style={{ fontSize: 26, marginTop: 6 }}>2012/07 – 2026/09</div>
    </Paper>
    <Note at={4.5} x={1350} y={420} w={460} h={200} color={Y} rot={2} head="Compute first, you confirm" headSize={36} body={<Show at={8.2}>then make the video</Show>} />
    <Note at={9.6} x={1350} y={650} w={460} h={230} color={P} rot={-1.5} head={<>"-" is missing, not 0</>} headSize={36}
      body={<Show at={14.3}>2012 & 2026: partial years</Show>} />
  </>
);

/* ───────── s11 — check the numbers ───────── */
const checks: [number, string, React.ReactNode, string, number][] = [
  [5.2, "Compute two years yourself", "Open the CSV in Excel, or compare with pmi.xlsx", Y, 5.7],
  [7.8, "NMI starts in 2014", <>It does not shoot<br />up from 0</>, B, 8.6],
  [10.2, "Partial years labeled", "2012 and 2026", G, 10.8],
  [15.1, "Read from the CSV", "not hard-coded", O, 16.2]];
export const CheckNums: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="Numbers in a video can be wrong too" />
    <Note at={2.5} x={130} y={190} w={860} h={130} color={P} rot={-1} head="Check against the source data" headSize={44} />
    {checks.map(([at, head, body, color, bodyAt], i) => (
      <In key={head} at={at} x={130 + i * 420} y={370} w={390} style={{ rotate: `${i % 2 ? 2 : -2}deg` }}>
        <div style={{ background: color, height: 340, padding: "24px 26px", boxSizing: "border-box", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
          <Check at={at + 0.25} />
          <div style={{ fontWeight: 900, fontSize: 35, marginTop: 12, lineHeight: 1.2 }}>{head}</div>
          <Show at={bodyAt} style={{ fontWeight: 500, fontSize: 27, marginTop: 10, lineHeight: 1.35 }}>{body}</Show>
        </div>
      </In>
    ))}
    <Say at={12.5} x={130} y={770} w={960} text="Are the numbers in the video read from the CSV, or hard-coded in the program?" size={30} dur={1.4} />
    <Stamp at={17.2} x={1140} y={790} text="NEW CSV = NEW VIDEO" size={40} rot={-6} />
  </>
);

/* ───────── s12 — Step 5: export ───────── */
const FileCard: React.FC<{ at: number; name: string; color: string }> = ({ at, name, color }) => (
  <In at={at} w={300} style={{ display: "inline-block", marginRight: 30, position: "relative" }}>
    <div style={{ background: "#fff", padding: "18px 22px", boxShadow: "0 14px 24px rgba(0,0,0,0.3)", borderTop: `14px solid ${color}` }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.cardInk }}>MP4</div>
      <Mono size={26} color={C.cardInk}>{name}</Mono>
    </div>
  </In>
);
const outChecks: [number, string][] = [[13.8, "Length"], [13.9, "Text"], [14.8, "Animation = preview"]];
export const Export: React.FC = () => (
  <>
    <Header chapter="STEP 5" title="Step 5: export MP4" />
    <Paper at={1.5} x={110} y={190} w={1000} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.45 }}>
        Export the intro and the data animation as separate MP4 files in output/ (for example output/intro.mp4 and output/pmi.mp4). When done, tell me the length and file size of each video.
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1170, top: 200, width: 760 }}>
      <FileCard at={3.8} name="intro.mp4" color={B} />
      <FileCard at={4.0} name="pmi.mp4" color={G} />
    </div>
    <Note at={5.2} x={1170} y={390} w={640} h={300} color={O} rot={2} head="First export is slower" headSize={40} bodySize={29}
      body={<>Downloads the rendering browser first<Show at={9.4} style={{ fontWeight: 800, marginTop: 8 }}>30-second video: one to several minutes</Show></>} />
    <In at={12.6} x={130} y={520} w={1000}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 14 }}>OPEN THE MP4 AND CHECK</div>
      <div style={{ display: "flex", gap: 22 }}>
        {outChecks.map(([at, text]) => (
          <div key={text} style={{ display: "flex", alignItems: "center", gap: 12, background: G, padding: "14px 24px", boxShadow: "0 12px 18px rgba(0,0,0,0.25)" }}>
            <Check at={at + 0.2} size={40} />
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: INK }}>{text}</div>
          </div>
        ))}
      </div>
    </In>
    <Paper at={16.7} x={130} y={720} w={1680} label="ONE COMPLETE VIDEO (USES FFMPEG)">
      <Typed text={'"Put the intro in front of the data animation and export it as output/full.mp4"'} at={18.3} dur={1.3} cursor={false}
        style={{ fontFamily: sans, fontSize: 34, fontWeight: 700, color: C.cardInk }} />
    </Paper>
  </>
);

/* ───────── s13 — challenges ───────── */
export const Challenges: React.FC = () => (
  <>
    <Header chapter="CHALLENGES" title="Two optional challenges" />
    <Paper at={2.6} x={110} y={190} w={860} label="CHALLENGE A: TURN SLIDES INTO A VIDEO">
      <div style={{ fontSize: 25, lineHeight: 1.4 }}>
        <Line at={2.8}><span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/plan</span> Use Remotion to turn example/slides.pptx into a video:</Line>
        <Line at={3.0} mark={5.0}>1. Convert the slides to PDF with LibreOffice, then turn each page into an image.</Line>
        <Line at={3.2} mark={6.1}>2. Show each page for 6 seconds, with a crossfade between pages.</Line>
        <Line at={3.4} mark={7.8}>3. Use each slide's speaker notes as captions at the bottom of the picture.</Line>
        <Line at={3.6}>Show me the plan first and start only after I approve it. Export the result as output/slides.mp4.</Line>
      </div>
    </Paper>
    <Note at={10.0} x={130} y={800} w={760} h={130} color={O} rot={-1.5} head="Click animations → only the final state" headSize={34} />
    <Stamp at={13.4} x={600} y={900} text="EXPECTED" size={40} rot={-8} />
    <Paper at={14.5} x={1020} y={190} w={790} label="CHALLENGE B: SAVE IT AS YOUR OWN SKILL">
      <div style={{ fontSize: 25, lineHeight: 1.4 }}>
        Turn the workflow we just used, "CSV to data animation video", into a skill in this folder named <b style={{ fontFamily: monoZ, color: C.warn }}>csv-to-video</b>. The rules must include: compute the numbers and have me confirm them before making the video, always read numbers from the data file and never hard-code them, never treat missing values as 0, and export videos to output/. …
      </div>
    </Paper>
    <In at={19.2} x={1020} y={690} w={790}>
      <div style={{ fontFamily: monoZ, fontSize: 22, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 10 }}>TRY IT IN A NEW CONVERSATION</div>
      <div style={{ background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "16px 26px", fontFamily: sans, fontWeight: 700, fontSize: 25,
        lineHeight: 1.4, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        Use csv-to-video to make a 20-second video from example/<i>(the PMI and NMI CSV)</i> using only data from 2020 onward.
      </div>
    </In>
  </>
);

/* ───────── s14 — takeaways + next unit + fade to black ───────── */
const takeaways: [number, number, string, string, string][] = [
  [1.2, 2.9, "Code draws every frame", "New data = new video", Y], [4.5, 6.5, "Studio previews instantly", "Just say what to change", B],
  [8.2, 9.1, "Check the numbers", "Read from the data file, not hard-coded", G], [10.1, 11.5, "Check the license", "Before using it at work", O]];
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="SUMMARY" title="What you learned" />
      {takeaways.map(([at, bodyAt, head, body, color], i) => (
        <Note key={head} at={at} x={130 + i * 420} y={200} w={390} h={310} color={color} rot={i % 2 ? 1.5 : -2} head={head} headSize={38}
          body={<Show at={bodyAt}>{body}</Show>} />
      ))}
      <Note at={13.3} x={130} y={590} w={1150} h={280} color={V} rot={-1} head={'Next: Unit 09 · team project "hear where a sound came from"'} headSize={38}
        body={<><Show at={15.7}>Use a few phones to build the system</Show><Show at={19.1} style={{ fontWeight: 800 }}>Find which pen the coughing pig is in</Show></>} />
      <Scribble at={20.0} x={1330} y={720} size={76}>Give it a try!</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
