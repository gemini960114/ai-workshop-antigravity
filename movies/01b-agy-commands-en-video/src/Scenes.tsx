import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 01b agy-commands — kraft paper + sticky notes (same look as units 00–04). Every `at` is scene seconds (voice starts after lead).
const Y = "#f7dc4a", P = "#f6a8c4", B = "#93d2f0", G = "#bfe08a", O = "#ffbd7a", V = "#cdb6f2";
const handZ = `${hand}, ${cjkFamily}, sans-serif`;
const monoZ = `${mono}, ${cjkFamily}, monospace`;
const INK = "#1d2433";

/* ───────── shared helpers (from unit 02) ───────── */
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

/** Arrow drawn from (x1,y1) to (x2,y2). */
const Arrow: React.FC<{ at: number; x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }> = ({ at, x1, y1, x2, y2, color = C.warn, w = 7 }) => {
  const p = useRamp(at, at + 0.5);
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = (s: number) => `${x2 - 24 * Math.cos(a) + 15 * Math.cos(a + (s * Math.PI) / 2)} ${y2 - 24 * Math.sin(a) + 15 * Math.sin(a + (s * Math.PI) / 2)}`;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 28 }} width={1920} height={1080}>
      <path d={`M ${x1} ${y1} L ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
      <path d={`M ${head(1)} L ${x2} ${y2} L ${head(-1)}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={p >= 1 ? 1 : 0} />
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


/** @-mention / path in a prompt (monospace, accent colour). */
const At: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontFamily: monoZ, color: C.accent2, fontWeight: 700 }}>{children}</span>;
/** Slash command at the head of a prompt (red, bold). */
const Cmd: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontFamily: monoZ, color: C.warn, fontWeight: 800 }}>{children}</span>;
/** User chat bubble. */
const Say: React.FC<{ at: number; x: number; y: number; w: number; text: string; size?: number }> = ({ at, x, y, w, text, size = 34 }) => (
  <In at={at} x={x} y={y} w={w}>
    <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
      fontWeight: 700, fontSize: size, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
      <Typed text={text} at={at + 0.2} dur={0.8} cursor={false} style={{ color: "#fff" }} />
    </div>
  </In>
);

/* ───────── s1 — opening ───────── */
export const Opening: React.FC = () => {
  const t = useIn(0.4, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI Workshop · Unit 01 Supplement</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 92, color: C.text, marginTop: 10, lineHeight: 1.1 }}>Everyday<br />Commands</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 36, color: C.text, marginTop: 8 }}>Commands × Built-in Skills</div>
      </div>
      <Note at={0.9} x={960} y={150} w={430} h={250} color={P} rot={-4} head={<>Changing files before it understands?</>} headSize={38} />
      <Note at={4.9} x={1430} y={190} w={400} h={250} color={B} rot={3} head={<>Repeating yourself in every new chat?</>} headSize={38} />
      <Paper at={8.6} x={150} y={560} w={1100} label="CHAT BOX">
        <div style={{ display: "flex", gap: 56, alignItems: "baseline" }}>
          <Mono size={84} color={C.warn}>+</Mono><Mono size={84} color={C.warn}>@</Mono><Mono size={84} color={C.warn}>/</Mono>
          <div style={{ display: "flex", gap: 0, flexWrap: "wrap", marginLeft: 20 }}>
            <Chip at={9.6} text="/plan" color={Y} size={32} />
            <Chip at={9.9} text="/grill-me" color={B} size={32} />
            <Chip at={10.2} text="/goal" color={G} size={32} />
            <Chip at={10.5} text="/learn" color={O} size={32} />
          </div>
        </div>
      </Paper>
      <Note at={11.0} x={1320} y={580} w={480} h={220} color={G} rot={2} head="Built-in Skills" headSize={42} body="Nothing to install" />
      <Scribble at={12.2} x={190} y={840} size={66}>Every day</Scribble>
    </>
  );
};

/* ───────── s2 — four steps + Open Folder ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="INTRO" title="Four steps" />
    <Note at={1.4} x={130} y={210} w={390} h={330} color={Y} rot={-2} num="1" head="Three symbols" body={<Mono size={34}>+ @ /</Mono>} headSize={40} />
    <Note at={3.8} x={560} y={225} w={390} h={330} color={B} rot={1.5} num="2" head="Slash commands" body={<Mono size={26}>/plan /grill-me /goal</Mono>} headSize={40} />
    <Note at={6.2} x={990} y={210} w={390} h={330} color={G} rot={-1.5} num="3" head="Built-in Skills" body="Nothing to install" headSize={40} />
    <Note at={7.2} x={1420} y={225} w={390} h={330} color={O} rot={2} num="4" head="/learn" body="Save a rule" headSize={40} />
    <Paper at={9.6} x={130} y={600} w={1000} label="OPEN FOLDER: OPEN THIS FOLDER">
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Mono size={40}>01b-ai-workshop-agy-commands</Mono><Check at={11.0} size={50} color={C.accent2} />
      </div>
    </Paper>
    <Note at={13.0} x={1200} y={590} w={610} h={230} color={P} rot={1.5} head="Not the outer folder" headSize={40} body={<Mono size={28}>ai-workshop-antigravity</Mono>} />
  </>
);

/* ───────── s3 — practice files ───────── */
export const Files: React.FC = () => (
  <>
    <Header chapter="INTRO" title="Practice files: meeting notes and rules" />
    <In at={0.5} x={130} y={200} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 30, color: C.text, fontWeight: 700 }}>example/</div>
    </In>
    <Paper at={3.2} x={130} y={260} w={900} label="MEETING NOTES">
      <Mono size={34}>lab_meeting_notes.md</Mono>
      <div style={{ fontSize: 30, marginTop: 8 }}>Weekly lab meeting, 4 to-do items</div>
    </Paper>
    <Scribble at={5.6} x={160} y={478} size={50} rot={-3}>1 missing owner, 1 missing due date</Scribble>
    <Paper at={8.2} x={130} y={610} w={900} label="WEEKLY SUMMARY RULES">
      <Mono size={34}>summary_rules.md</Mono>
      <div style={{ fontSize: 26, marginTop: 8, color: C.muted }}>The .zh-TW.md files are the Chinese versions</div>
    </Paper>
    <Note at={10.6} x={1110} y={230} w={700} h={540} color={Y} rot={1.5} head={<>Command missing after you type <span style={{ fontFamily: monoZ }}>/</span> ?</>} headSize={40}
      body={<>
        <Show at={12.7} style={{ marginTop: 18 }}>1. Update Antigravity</Show>
        <Show at={14.5} style={{ marginTop: 14 }}>2. Or leave the command out and describe what you want in plain words</Show>
      </>} />
  </>
);

/* ───────── s4 — the three symbols ───────── */
const Sym: React.FC<{ at: number; x: number; color: string; rot: number; sym: string; head: string; body: React.ReactNode }> = ({ at, x, color, rot, sym, head, body }) => (
  <Note at={at} x={x} y={210} w={520} h={500} color={color} rot={rot}
    head={<><div style={{ fontFamily: monoZ, fontSize: 110, lineHeight: 1 }}>{sym}</div><div style={{ marginTop: 10 }}>{head}</div></>} headSize={46} body={body} />
);
export const Symbols: React.FC = () => (
  <>
    <Header chapter="THREE SYMBOLS" title="Step 1: Three symbols in the chat box" />
    <Sym at={2.5} x={130} color={Y} rot={-2} sym="+" head="Attach files" body={<Show at={4.2}>A file, image, or PDF<br />from anywhere on<br />your computer</Show>} />
    <Sym at={7.7} x={700} color={B} rot={1.5} sym="@" head="Mention files"
      body={<><Show at={8.3}>A file or folder in the open folder</Show><Show at={10.5}>or an earlier conversation <span style={{ fontFamily: monoZ, fontSize: 26 }}>@conversation</span></Show></>} />
    <Sym at={12.5} x={1270} color={G} rot={-1.5} sym="/" head="Pick a command" body={<><Show at={13.0}>At the very start of a message</Show><Show at={14.6}>A command or a skill</Show></>} />
  </>
);

/* ───────── s5 — + attach ───────── */
export const Plus: React.FC = () => (
  <>
    <Header chapter="THREE SYMBOLS" title="Try it: attach a file with +" />
    <Paper at={1.4} x={130} y={200} w={1100} label="STEPS">
      <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
        <Mono size={44}><span style={{ color: C.warn }}>+</span> → Files</Mono>
        <Show at={3.7}><Mono size={30}>→ example/lab_meeting_notes.md</Mono></Show>
      </div>
    </Paper>
    <Paper at={6.0} x={130} y={400} w={1100} label="PROMPT">
      <div style={{ fontSize: 36, lineHeight: 1.45 }}>
        <Line at={6.1}>Turn the attached meeting notes into a to-do list.</Line>
        <Line at={6.3} mark={7.3}>If an item has no owner or due date, write "Not specified". Do not guess.</Line>
      </div>
    </Paper>
    <Note at={11.7} x={1300} y={210} w={510} h={540} color={G} rot={1.5} head="Expected" headSize={44}
      body={<>
        <div>Four to-do items</div>
        <Show at={12.4} style={{ marginTop: 14 }}>Item 2 due date → "Not specified"</Show>
        <Show at={13.6} style={{ marginTop: 14 }}>Item 3 owner → "Not specified"</Show>
      </>} />
    <Stamp at={10.5} x={520} y={770} text="DO NOT GUESS" size={56} rot={-6} />
  </>
);

/* ───────── s6 — @ mention ───────── */
export const Mention: React.FC = () => (
  <>
    <Header chapter="THREE SYMBOLS" title="Try it: mention files with @" />
    <Paper at={1.0} x={130} y={200} w={1100} label="PROMPT">
      <div style={{ fontSize: 31, lineHeight: 1.45 }}>
        <Line at={1.9}>Following the rules in <At>@example/summary_rules.md</At>,</Line>
        <Line at={2.4}>check <At>@example/lab_meeting_notes.md</At> and list which to-do items are missing information the summary needs.</Line>
        <Line at={2.6} mark={5.6}>Do not change any files.</Line>
      </div>
    </Paper>
    <Note at={7.5} x={1300} y={210} w={510} h={320} color={G} rot={1.5} head="Expected" headSize={44} body={<>Names items 2 and 3<br />Changes nothing</>} />
    <Note at={9.6} x={130} y={640} w={1100} h={200} color={P} rot={-1} head={<><span style={{ fontFamily: monoZ }}>@</span> only finds files in the folder you opened with Open Folder</>} headSize={34}
      body={<Show at={14.5}>Somewhere else (e.g. Downloads)? Use <span style={{ fontFamily: monoZ, fontWeight: 800 }}>+ → Files</span></Show>} />
  </>
);

/* ───────── s7 — /plan ───────── */
const flow: [number, string, string][] = [[5.6, "Reads the files", Y], [7.0, "Proposes a plan", B], [8.6, "No changes until you approve", O]];
export const Plan: React.FC = () => (
  <>
    <Header chapter="SLASH COMMANDS" title="/plan: see the plan before anything changes" />
    <Paper at={0.7} x={110} y={200} w={1160} label="PROMPT">
      <div style={{ fontSize: 29, lineHeight: 1.45 }}>
        <Line at={0.8} mark={12.1}>
          <Cmd>/plan</Cmd> I want to turn <At>@example/lab_meeting_notes.md</At> into a one-page HTML task board saved as <At>output/board.html</At>, with one card per to-do item and any missing information shown in red.
        </Line>
        <Line at={1.0} mark={8.6}>Show me your plan first; do not create any files yet.</Line>
      </div>
    </Paper>
    <Scribble at={1.0} x={130} y={860} size={46} rot={-2}>↑ At the very start, then plain words</Scribble>
    {flow.map(([at, text, color], i) => (
      <Note key={text} at={at} x={1340} y={195 + i * 215} w={470} h={205} color={color} rot={i % 2 ? 1.5 : -1.5} num={String(i + 1)} head={text} headSize={32} />
    ))}
    <Say at={14.7} x={130} y={700} w={600} text="Looks good, go ahead" />
    <Arrow at={16.6} x1={600} y1={745} x2={730} y2={745} />
    <Paper at={16.8} x={760} y={680} w={520} label="OPEN IN YOUR BROWSER">
      <Mono size={34}>output/board.html</Mono>
    </Paper>
  </>
);

/* ───────── s8 — /grill-me ───────── */
export const Grill: React.FC = () => (
  <>
    <Header chapter="SLASH COMMANDS" title="/grill-me: let the AI ask you questions" />
    <Note at={0.5} x={130} y={200} w={540} h={240} color={P} rot={-2} head={<>An idea,<br />but not the details?</>} headSize={42} />
    <Paper at={2.8} x={740} y={200} w={1070} label="PROMPT">
      <div style={{ fontSize: 29, lineHeight: 1.45 }}>
        <Cmd>/grill-me</Cmd> I want a simple page where my lab can see who is doing what this week, but I haven't decided what it should show. Ask me one question at a time.
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 130, top: 510, width: 950 }}>
      <Chip at={3.9} text="The AI interviews you" color={Y} size={34} />
      <Chip at={4.9} text="One question at a time" color={B} size={34} />
      <Chip at={6.8} text="A suggested answer each" color={G} size={34} />
    </div>
    <In at={8.7} x={130} y={690} w={300}>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 34, color: C.text, marginTop: 18 }}>Short on time?</div>
    </In>
    <Say at={10.0} x={420} y={680} w={680} text="Use your suggestions for the rest." size={32} />
    <Note at={12.4} x={1130} y={520} w={680} h={320} color={O} rot={1.5} head="Combine them" headSize={40}
      body={<><Mono size={40}>/plan /grill-me</Mono><Show at={14.8} style={{ marginTop: 12 }}>Interviews you first,</Show><Show at={16.5}>then gives you a plan to approve</Show></>} />
  </>
);

/* ───────── s9 — /goal ───────── */
export const Goal: React.FC = () => (
  <>
    <Header chapter="SLASH COMMANDS" title="/goal: keep going until it's done" />
    <Note at={0.5} x={130} y={200} w={520} h={320} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 60 }}>/goal</span>}
      body={<>Keeps working until done<Show at={3.9}>Checks its own result before it stops</Show></>} />
    <Scribble at={6.4} x={130} y={565} size={48} rot={-3}>Key: what does "done" mean?</Scribble>
    <Paper at={8.9} x={720} y={190} w={1090} label="PROMPT">
      <div style={{ fontSize: 26, lineHeight: 1.42 }}>
        <Line at={9.0}>
          <Cmd>/goal</Cmd> Following <At>@example/summary_rules.md</At>, write a weekly summary of <At>@example/lab_meeting_notes.md</At> and save it as <At>output/weekly_summary.md</At>.
        </Line>
        <div style={{ fontWeight: 900, marginBottom: 14 }}>It is done only when:</div>
        <Line at={9.2} mark={10.6}>the three sections are in the required order,</Line>
        <Line at={9.4} mark={12.8}>every to-do item has an owner and a due date or says "Not specified",</Line>
        <Line at={9.6} mark={16.4}>and the summary is under 200 words.</Line>
        <div>Check each condition yourself and list the results at the end.</div>
      </div>
    </Paper>
    <In at={18.3} x={130} y={680} w={520}>
      <div style={{ background: G, padding: "22px 28px", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK, rotate: "-1.5deg" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Check at={18.5} size={46} /><div style={{ fontWeight: 900, fontSize: 38 }}>Checks each one</div></div>
        <Show at={20.0} style={{ fontWeight: 600, fontSize: 32, marginTop: 8 }}>Fixes what fails</Show>
      </div>
    </In>
  </>
);

/* ───────── s10 — how to choose + /btw ───────── */
const pick: [number, number, string, string, string][] = [[1.4, 3.7, "/plan", "A mistake would be annoying to undo", Y], [4.9, 6.7, "/grill-me", "The task isn't clear yet", B], [7.6, 10.3, "/goal", "You can say what done means", G]];
export const Choose: React.FC = () => (
  <>
    <Header chapter="SLASH COMMANDS" title="Which one to use" />
    {pick.map(([at, cAt, cmd, when, color], i) => (
      <Note key={cmd} at={at} x={130 + i * 435} y={210} w={400} h={340} color={color} rot={i % 2 ? 1.5 : -2} head={when} headSize={36}
        body={<Show at={cAt} style={{ marginTop: 22 }}><Mono size={44} weight={700}>{cmd}</Mono></Show>} />
    ))}
    <Note at={11.0} x={1435} y={210} w={380} h={340} color={O} rot={2} head={<>A quick side question during a long task</>} headSize={32}
      body={<Show at={13.5} style={{ marginTop: 18 }}><Mono size={44} weight={700}>/btw</Mono></Show>} />
    <Paper at={13.8} x={130} y={640} w={1000} label="FOR EXAMPLE">
      <Mono size={36}><span style={{ color: C.warn }}>/btw</span> Which file has the meeting date?</Mono>
      <Show at={15.3} style={{ fontSize: 28, marginTop: 10 }}>Answers without interrupting the main task</Show>
    </Paper>
    <Stamp at={17.0} x={1230} y={700} text="QUESTIONS ONLY" size={48} rot={-6} />
  </>
);

/* ───────── s11 — built-in skills ───────── */
export const Builtin: React.FC = () => (
  <>
    <Header chapter="BUILT-IN SKILLS" title="Step 3: Built-in Skills, nothing to install" />
    <Note at={0.5} x={130} y={200} w={620} h={260} color={Y} rot={-2} head="Skill" headSize={60} body="An operating manual for the AI Agent" />
    <div style={{ position: "absolute", left: 830, top: 220, width: 980 }}>
      <Chip at={2.9} text="Built into Antigravity" color={B} size={34} />
      <Chip at={4.8} text="Nothing to install" color={G} size={34} />
      <Chip at={5.7} text="No need to name them" color={O} size={34} />
      <Chip at={7.7} text="Describe the task → it loads automatically" color={V} size={34} />
    </div>
    <Paper at={12.0} x={130} y={560} w={1400} label="PROMPT">
      <div style={{ fontSize: 34, lineHeight: 1.45 }}>
        <Line at={12.1}>Which Skills can you use right now?</Line>
        <Line at={12.3} mark={13.9}>Split them into built-in skills and skills installed in this folder, with one line on what each is for.</Line>
      </div>
    </Paper>
  </>
);

/* ───────── s12 — four built-in skills ───────── */
const skills: [number, string, string, string, string][] = [
  [2.0, "antigravity-guide", "Answers questions about Antigravity itself", "\"Where does Antigravity keep project rules?\"", Y],
  [6.2, "document_deliverables", "Makes Word, Excel, PowerPoint, or PDF files", "\"Turn output/weekly_summary.md into .docx\"", B],
  [10.1, "agy-customizations", "How to write your own Rules and Skills", "\"I want a skill that formats our meeting notes\"", G],
  [14.2, "conversations", "Lists, renames, and archives past conversations", "\"List my 10 most recent conversations\"", O]];
export const Skills: React.FC = () => (
  <>
    <Header chapter="BUILT-IN SKILLS" title="Four built-in skills worth knowing" />
    {skills.map(([at, name, use, ask, color], i) => (
      <Note key={name} at={at} x={130 + (i % 2) * 850} y={190 + Math.floor(i / 2) * 250} w={810} h={220} color={color} rot={i % 2 ? 1 : -1}
        head={<span style={{ fontFamily: monoZ, fontSize: 36 }}>{name}</span>} headSize={36}
        body={<><div style={{ fontWeight: 700 }}>{use}</div><Show at={at + 1.0} style={{ fontSize: 24, marginTop: 4 }}>{ask}</Show></>} bodySize={28} />
    ))}
    <Paper at={17.3} x={130} y={700} w={1100} label="TRY ONE, THEN ASK">
      <Typed text="Which Skills did you use in this case?" at={19.6} dur={1.0} cursor={false} style={{ fontFamily: sans, fontSize: 40, fontWeight: 700, color: C.cardInk }} />
    </Paper>
  </>
);

/* ───────── s13 — /learn ───────── */
export const Learn: React.FC = () => (
  <>
    <Header chapter="/LEARN" title="Step 4: Save a rule with /learn" />
    <Note at={0.7} x={130} y={200} w={480} h={260} color={P} rot={-2} head={<>Repeating yourself in every new chat?</>} headSize={40} />
    <Paper at={3.4} x={680} y={200} w={1130} label="PROMPT">
      <div style={{ fontSize: 29, lineHeight: 1.45 }}>
        <Cmd>/learn</Cmd> In this folder, whenever you summarize meeting notes, write "Not specified" for a missing owner or due date and never guess. Show me the rule before you save it.
      </div>
    </Paper>
    <Paper at={8.9} x={130} y={520} w={480} label="SAVED AS A RULE">
      <Mono size={36}>.agents/rules/</Mono>
      <Show at={11.9} style={{ fontSize: 28, marginTop: 10, fontWeight: 700 }}>Only after you approve</Show>
    </Paper>
    <Note at={14.4} x={680} y={480} w={1130} h={340} color={G} rot={1} head="Test it: open a new conversation" headSize={40}
      body={<>
        <Mono size={28}>Summarize the to-do items in @example/lab_meeting_notes.md.</Mono>
        <Show at={16.2} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 16, fontWeight: 800 }}>
          <Check at={16.4} size={40} />Writes "Not specified" without being told
        </Show>
      </>} />
  </>
);

/* ───────── s14 — Rule or Skill ───────── */
export const RuleSkill: React.FC = () => (
  <>
    <Header chapter="/LEARN" title="Rule or Skill?" />
    <Note at={1.0} x={130} y={200} w={800} h={600} color={Y} rot={-1.5} head={<span style={{ fontSize: 84 }}>Rule</span>}
      body={<>
        <Show at={1.7} style={{ fontWeight: 800 }}>One thing to always remember</Show>
        <Show at={4.1} style={{ marginTop: 14 }}>"reply in English"</Show>
        <Show at={5.6}>"never edit the data/ folder"</Show>
        <Show at={7.7} style={{ marginTop: 18 }}><span style={{ fontFamily: monoZ, fontWeight: 800 }}>/learn</span> in one sentence</Show>
      </>} />
    <Note at={10.3} x={1000} y={215} w={810} h={585} color={B} rot={1.5} head={<span style={{ fontSize: 84 }}>Skill</span>}
      body={<>
        <div style={{ fontWeight: 800 }}>A multi-step procedure</div>
        <Show at={12.2} style={{ marginTop: 14 }}>with its own rules and scripts</Show>
        <Show at={14.7} style={{ marginTop: 18 }}>Unit 04: save a verified workflow<br />as your own skill</Show>
      </>} />
  </>
);

/* ───────── s15 — other commands + takeaways + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="SUMMARY" title="More commands, and what you learned" />
      <Paper at={0.5} x={130} y={180} w={1680} label="MORE COMMANDS (NOT COVERED IN THIS UNIT)">
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          <Chip at={1.6} text="/swarm → Unit 05" color={Y} size={26} />
          <Chip at={3.4} text="/browser → Unit 06" color={B} size={26} />
          <Chip at={4.0} text="/boost · /teamwork: paid plans" color={P} size={26} />
          <Chip at={4.4} text="/schedule · /run-workflow" color={V} size={26} />
        </div>
      </Paper>
      <In at={5.3} x={130} y={410} w={600}>
        <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 700 }}>REMEMBER THREE THINGS</div>
      </In>
      <Note at={7.3} x={130} y={470} w={400} h={330} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>+ @</span>} body="What the AI looks at" />
      <Note at={10.5} x={570} y={485} w={400} h={330} color={G} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/command</span>} body="How it works" />
      <Note at={13.1} x={1010} y={470} w={400} h={330} color={B} rot={-1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/learn</span>} body="Remembers your rules" />
      <Note at={16.0} x={1450} y={485} w={360} h={330} color={O} rot={2} head="Next: Unit 02" headSize={38}
        body={<Show at={17.7}>Install your first skill:<br /><span style={{ fontFamily: monoZ, fontSize: 26 }}>frontend-design</span></Show>} />
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
