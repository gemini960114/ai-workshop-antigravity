import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 07 codebase (English) — kraft paper + sticky notes (same look as units 00–04). Every `at` is scene seconds (voice starts after lead).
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

/** Translucent tape strip. */
const Tape: React.FC<{ x: number; y: number; w?: number; rot?: number; at: number }> = ({ x, y, w = 170, rot = -4, at }) => {
  const p = useIn(at + 0.15, 18);
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: 46, rotate: `${rot}deg`, background: "rgba(250,246,232,0.72)",
    boxShadow: "0 2px 4px rgba(0,0,0,0.12)", opacity: p, zIndex: 32 }} />;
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

/** Chat bubble (user message to the AI). */
const Bubble: React.FC<{ at: number; x: number; y: number; w: number; text: string; size?: number }> = ({ at, x, y, w, text, size = 34 }) => (
  <In at={at} x={x} y={y} w={w}>
    <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "16px 28px", fontFamily: sans,
      fontWeight: 700, fontSize: size, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>{text}</div>
  </In>
);

/** Row with a hand-drawn check in front. */
const CheckRow: React.FC<{ at: number; text: React.ReactNode; size?: number }> = ({ at, text, size = 38 }) => (
  <Show at={at} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18 }}>
    <Check at={at + 0.15} size={size + 6} />
    <div style={{ fontWeight: 800, fontSize: size }}>{text}</div>
  </Show>
);

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontFamily: monoZ, fontSize: 22, color: C.muted, marginBottom: 4 }}>{children}</div>
);

/* ───────── s1 — opening ───────── */
const flow: [number, string, string][] = [[11.0, "Understand", Y], [14.2, "Install", B], [15.1, "Convert", G], [16.9, "Build a tool", O]];
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI WORKSHOP · UNIT 07</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 80, color: C.text, marginTop: 10, lineHeight: 1.1 }}>Understand and Use<br />Someone Else's Code</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 12 }}>Open source × MarkItDown</div>
      </div>
      <Note at={1.0} x={1060} y={140} w={370} h={230} color={G} rot={-4} head={<>Useful<br />open-source tools<br />on GitHub</>} headSize={34} />
      <Note at={3.9} x={1460} y={180} w={350} h={250} color={P} rot={3} head="README" headSize={46} body={<>Written for programmers<Show at={7.0}>Long install steps</Show></>} bodySize={30} />
      {flow.map(([at, text, color], i) => (
        <Note key={text} at={at} x={150 + i * 420} y={560} w={360} h={200} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={text} headSize={44} />
      ))}
      {flow.slice(1).map(([at], i) => <Arrow key={at} at={at - 0.2} x1={515 + i * 420} y1={660} x2={565 + i * 420} y2={660} />)}
      <Scribble at={12.0} x={160} y={810} size={58}>A real open-source project, explained by the AI</Scribble>
    </>
  );
};

/* ───────── s2 — the project ───────── */
const fmts: [number, string, string][] = [[3.8, "PDF", P], [4.44, "Word", B], [5.02, "PowerPoint", O], [5.73, "Excel", G]];
export const Project: React.FC = () => (
  <>
    <Header chapter="OPENING" title="The Project: MarkItDown" />
    <Tape at={0.6} x={480} y={190} rot={-3} />
    <Paper at={0.6} x={130} y={210} w={900} label="AN OPEN-SOURCE PROJECT BY MICROSOFT">
      <Mono size={42}>github.com/microsoft/markitdown</Mono>
    </Paper>
    <div style={{ position: "absolute", left: 140, top: 440, width: 560 }}>
      {fmts.map(([at, text, color]) => <Chip key={text} at={at} text={text} color={color} size={40} />)}
      <Show at={6.1}><div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: C.text }}>…and other files</div></Show>
    </div>
    <Arrow at={6.8} x1={720} y1={560} x2={870} y2={560} />
    <Paper at={7.0} x={900} y={420} w={520} label="MARKDOWN TEXT">
      <Mono size={32}># Heading<br />- Key point<br />| Table | Column |</Mono>
    </Paper>
    <Note at={8.6} x={1480} y={420} w={330} h={220} color={Y} rot={3} head="Easy to hand to an AI" headSize={40} />
    <Stamp at={9.8} x={1160} y={180} text="MIT license" size={60} rot={-6} />
    <Scribble at={11.3} x={900} y={740} size={60}>Free to use</Scribble>
  </>
);

/* ───────── s3 — five steps + challenge ───────── */
const steps: [number, string, string, string, string][] = [
  [3.02, "1", "Understand", "Download, read the README", Y], [3.91, "2", "Install", ".venv virtual environment", B], [4.81, "3", "Try", "Four test files", G],
  [5.71, "4", "Read code", "How PDFs convert", O], [6.93, "5", "Build a tool", "batch_convert.py", V], [8.28, "+", "Challenge", "Run the project's tests", P]];
export const Steps: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Five Steps + One Challenge" />
    {steps.map(([at, num, head, body, color], i) => (
      <Note key={num} at={at} x={110 + i * 287} y={220} w={262} h={300} color={color} rot={i % 2 ? 2 : -2} num={num} head={head} headSize={num === "5" ? 32 : 34}
        body={<span style={{ fontSize: num === "5" ? 21 : 24 }}>{body}</span>} />
    ))}
    <Note at={10.82} x={130} y={620} w={760} h={200} color={P} rot={-1} head="Not inside the course folder" headSize={42} body="Make a separate folder in Documents" bodySize={30} />
    <Paper at={13.68} x={980} y={610} w={820} label="NEW EMPTY FOLDER IN DOCUMENTS">
      <Mono size={44}>Documents/codebase-practice/</Mono>
    </Paper>
    <Scribble at={18.0} x={1020} y={800} size={58} rot={-3}>→ open it with Open Folder</Scribble>
  </>
);

/* ───────── s4 — before you start + choosing a project you can trust ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Before You Start" />
    <Note at={0.6} x={130} y={220} w={620} h={330} color={Y} rot={-2} head="Tools" body={<>Git and uv from Unit 01<Show at={3.01} style={{ fontWeight: 900, marginTop: 16 }}>uv sets up Python by itself</Show></>} />
    <Paper at={5.34} x={850} y={210} w={950} label="CHOOSE A PROJECT YOU CAN TRUST: CHECK THREE THINGS">
      <CheckRow at={8.51} text="A clear license" size={44} />
      <CheckRow at={9.83} text="Recent maintenance" size={44} />
      <CheckRow at={11.37} text="Plenty of users" size={44} />
    </Paper>
    <Stamp at={12.65} x={180} y={680} text="Never run code from an unknown source" size={52} rot={-5} />
  </>
);

/* ───────── s5 — Step 1: clone and understand ───────── */
const asks: [number, string, string][] = [[10.7, "What it does", Y], [11.77, "Where the code is", B], [12.76, "What install needs", G], [15.4, "License", O]];
export const Clone: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1: Download the Project and Understand It" />
    <Paper at={2.6} x={110} y={210} w={1220} label="PROMPT">
      <div style={{ fontSize: 34, lineHeight: 1.42 }}>
        <Line at={2.8} mark={5.38}>
          Use <b style={{ fontFamily: monoZ }}>git clone</b> to download <span style={{ fontFamily: monoZ, fontSize: 29 }}>https://github.com/microsoft/markitdown</span> into this folder.
        </Line>
        <Line at={3.0} mark={3.0}>Don't install or run anything yet.</Line>
        <Line at={7.42}>Read the README and the folder structure, then explain in plain language:</Line>
        <Line at={10.7}>
          <div style={{ fontSize: 29 }}>1. What this tool does and who it is for.<br />2. Which folder holds the main code, and roughly what each part of it does.<br />3. What installing it requires (Python version, optional packages), and what its license is.</div>
        </Line>
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1390, top: 210, width: 430 }}>
      <Chip at={1.42} text="Download only" color={G} size={38} />
      <Chip at={2.85} text="No install, no run" color={P} size={38} />
    </div>
    <div style={{ position: "absolute", left: 1390, top: 470, width: 430 }}>
      {asks.map(([at, text, color]) => <Chip key={text} at={at} text={text} color={color} size={32} />)}
    </div>
  </>
);

/* ───────── s6 — the AI's answer: project structure ───────── */
const Tree: React.FC<{ at: number; mark?: number; depth: number; children: React.ReactNode }> = ({ at, mark, depth, children }) => (
  <div style={{ paddingLeft: depth * 44 }}>
    <Line at={at} mark={mark}><Mono size={38}>{children}</Mono></Line>
  </div>
);
export const Structure: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="The AI's Answer: Project Structure" />
    <Paper at={0.6} x={130} y={210} w={860} label="MARKITDOWN/">
      <Tree at={0.8} depth={0}>packages/</Tree>
      <Tree at={2.4} depth={1} mark={2.6}>markitdown/src/markitdown/</Tree>
      <Tree at={4.6} depth={2} mark={5.6}>converters/</Tree>
      <Tree at={4.9} depth={3}><span style={{ fontSize: 32, color: C.muted }}>one converter per format</span></Tree>
    </Paper>
    <Note at={2.0} x={1060} y={210} w={330} h={200} color={Y} rot={-2} head="Main code" headSize={44} body="lives here" />
    <Note at={4.8} x={1440} y={225} w={370} h={200} color={B} rot={2} head="Each format" headSize={40} body="has its own converter" />
    <Note at={7.44} x={130} y={640} w={560} h={190} color={G} rot={-1.5} head={<span style={{ fontFamily: monoZ }}>Python 3.10–3.14</span>} headSize={42} />
    <Scribble at={10.8} x={1070} y={480} size={54} rot={-3}>Ask about anything unclear</Scribble>
    <Bubble at={13.29} x={1060} y={600} w={780} text="What is Markdown?" />
    <Bubble at={14.47} x={1060} y={720} w={780} text="Why is it easier for an AI to read?" size={32} />
  </>
);

/* ───────── s7 — Step 2: install from source ───────── */
const cmd = { fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" } as const;
export const Install: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="Step 2: Install It by Following the README" />
    <Note at={1.2} x={130} y={210} w={560} h={190} color={Y} rot={-2} head="Install from source" headSize={44} body="the way the README describes" />
    <Note at={4.42} x={760} y={225} w={600} h={190} color={P} rot={1.5} head="The AI runs commands" headSize={40} body="and explains each one before running it" bodySize={28} />
    <Paper at={4.6} x={130} y={470} w={1240} label="TERMINAL">
      <Typed text="$ uv venv --python=3.12 .venv" at={4.8} dur={1.0} cursor={false} style={cmd} />
      <Typed text="$ uv pip install -e 'packages/markitdown[all]'" at={9.06} dur={1.4} cursor={false} style={{ ...cmd, marginTop: 14 }} />
      <Typed text="$ markitdown --version" at={12.2} dur={0.7} cursor={false} style={{ ...cmd, marginTop: 14 }} />
    </Paper>
    <div style={{ position: "absolute", left: 1430, top: 500, width: 400 }}>
      <Chip at={6.3} text="Python 3.12" color={B} size={32} />
      <Chip at={7.4} text="Virtual env .venv" color={G} size={32} />
      <Chip at={10.4} text="[all] option" color={O} size={32} />
      <Chip at={12.4} text="Version number" color={V} size={32} />
    </div>
  </>
);

/* ───────── s8 — why a virtual environment; when install fails ───────── */
const fixes: [number, string, string][] = [[13.27, "AI reads the error", Y], [15.33, "Explains the cause", B], [17.35, "Fixes it once you agree", G]];
export const Venv: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="Why a Virtual Environment?" />
    <Paper at={0.6} x={130} y={210} w={760} label="MARKITDOWN/">
      <div style={{ border: `4px dashed ${C.accent2}`, padding: "18px 24px" }}>
        <Mono size={42}>.venv/</Mono>
        <Show at={3.2} style={{ marginTop: 10, fontSize: 30, fontWeight: 700 }}>Packages are installed only inside this folder</Show>
      </div>
    </Paper>
    <Note at={5.4} x={960} y={215} w={420} h={230} color={B} rot={2} head="Other Python programs" headSize={36}
      body={<Show at={6.2} style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, marginTop: 8 }}><Check at={6.3} size={40} />Not affected</Show>} />
    <Note at={8.73} x={1420} y={225} w={400} h={230} color={O} rot={-2} head="Remove everything?" headSize={36} body={<Show at={10.31}>Just delete the folder</Show>} />
    <Note at={11.77} x={130} y={590} w={420} h={220} color={P} rot={-1.5} head="Install fails?" headSize={46} />
    {fixes.map(([at, text, color], i) => (
      <Note key={text} at={at} x={620 + i * 410} y={600} w={370} h={200} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={text} headSize={32} />
    ))}
  </>
);

/* ───────── s9 — Step 3: try converting the test files ───────── */
const tests: [number, string, string][] = [[3.9, "test.pdf", P], [4.87, "test.docx", B], [5.52, "test.pptx", O], [6.3, "test.xlsx", G]];
const cols = ["File", "Contents", "Tables, headings", "Best?"];
export const TryConvert: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Step 3: Try It on the Test Files" />
    <Paper at={1.32} x={110} y={200} w={480} label="TESTS/TEST_FILES/">
      {tests.map(([at, f]) => <Show key={f} at={at}><Mono size={38}>{f}</Mono></Show>)}
    </Paper>
    <Arrow at={7.6} x1={610} y1={350} x2={720} y2={350} />
    <Paper at={7.78} x={740} y={200} w={560} label="OUTPUT/">
      {tests.map(([, f]) => <Mono key={f} size={38}>{f}<span style={{ color: C.warn }}>.md</span></Mono>)}
    </Paper>
    <Scribble at={9.0} x={1340} y={250} size={46} rot={-4}>Keep the extension</Scribble>
    <Scribble at={10.94} x={1360} y={330} size={42} rot={-4}>No overwriting</Scribble>
    <In at={13.81} x={110} y={560} w={1190}>
      <div style={{ background: C.card, boxShadow: "0 20px 34px rgba(0,0,0,0.3)", padding: "22px 30px", fontFamily: sans, color: C.cardInk }}>
        <div style={{ fontFamily: monoZ, fontSize: 22, letterSpacing: 2, color: C.accent2, marginBottom: 10, fontWeight: 600 }}>COMPARE IN A TABLE</div>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.1fr 1.4fr 0.9fr", borderTop: `3px solid ${C.cardInk}` }}>
          {cols.map((c) => <div key={c} style={{ fontWeight: 900, fontSize: 30, padding: "10px 8px", borderBottom: "2px solid #bbb" }}>{c}</div>)}
          {tests.map(([, f]) => [f, "…", "…", "?"].map((v, j) => (
            <div key={f + j} style={{ fontFamily: j ? sans : monoZ, fontSize: 26, padding: "6px 8px", borderBottom: "1px solid #ddd", color: j ? C.muted : C.cardInk }}>{v}</div>
          )))}
        </div>
      </div>
    </In>
    <Note at={19.15} x={1380} y={560} w={430} h={260} color={Y} rot={2} head="Or use" headSize={40} body={<>the paper from Unit 00,<br />or a PDF of your own</>} />
  </>
);

/* ───────── s10 — Step 4: read some code ───────── */
export const ReadCode: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="Step 4: Understand a Piece of the Code" />
    <Paper at={3.55} x={130} y={210} w={1080} label="PROMPT (EXCERPT)">
      <div style={{ fontWeight: 900, fontSize: 46, lineHeight: 1.3 }}>How does markitdown turn<br />a PDF into text?</div>
    </Paper>
    <div style={{ position: "absolute", left: 1290, top: 230, width: 540 }}>
      <Chip at={6.81} text="Read only" color={P} size={40} />
      <Chip at={8.97} text="File names + line numbers" color={Y} size={36} />
    </div>
    <Paper at={11.48} x={130} y={500} w={720} label="CONVERTERS/">
      <Mono size={46}>_pdf_converter.py</Mono>
    </Paper>
    <Arrow at={14.4} x1={870} y1={590} x2={960} y2={590} />
    <Note at={14.6} x={980} y={470} w={400} h={200} color={B} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 40 }}>pdfminer.six</span>} />
    <Note at={16.5} x={1420} y={490} w={390} h={200} color={G} rot={2} head={<span style={{ fontFamily: monoZ, fontSize: 40 }}>pdfplumber</span>} />
    <Scribble at={17.6} x={1000} y={730} size={58}>Extract text and tables</Scribble>
  </>
);

/* ───────── s11 — scanned PDFs; jump to the code ───────── */
export const Scanned: React.FC = () => {
  const click = useIn(14.6, 10);
  return (
    <>
      <Header chapter="STEP 4" title="Why Scanned PDFs Don't Convert" />
      <Paper at={0.6} x={130} y={210} w={460} label="SCANNED PDF">
        <div style={{ height: 230, background: "#d8d2c4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, color: "#6b6456" }}>Images only</div>
        <Show at={2.49} style={{ fontWeight: 900, fontSize: 34, marginTop: 14, color: C.warn }}>No text</Show>
      </Paper>
      <Stamp at={3.97} x={160} y={590} text="Nothing comes out" size={48} rot={-6} />
      <Arrow at={5.3} x1={610} y1={330} x2={700} y2={330} />
      <Note at={5.5} x={720} y={210} w={480} h={240} color={O} rot={2} head="Run OCR first" headSize={46} body="text recognition" />
      <Note at={9.6} x={1260} y={220} w={550} h={250} color={Y} rot={-2} head="Unit 04" headSize={46} body={<>Scanned invoices<Show at={11.46}>The AI read the images directly</Show></>} />
      <Paper at={13.67} x={860} y={600} w={780} label="IN THE AI'S EXPLANATION">
        <div style={{ position: "relative", display: "inline-block" }}>
          <Mono size={40} color={C.accent}><span style={{ textDecoration: "underline" }}>_pdf_converter.py:line</span></Mono>
          <svg width={40} height={52} viewBox="0 0 20 26" style={{ position: "absolute", left: 320, top: 30, opacity: click, scale: String(interpolate(click, [0, 1], [1.4, 1])) }}>
            <path d="M1 1 L1 20 L6 15 L10 24 L13 23 L9 14 L16 14 Z" fill="#fff" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
          </svg>
        </div>
      </Paper>
      <Scribble at={16.0} x={880} y={790} size={54}>Click to jump straight to the code</Scribble>
    </>
  );
};

/* ───────── s12 — Step 5: your own tool ───────── */
export const Tool: React.FC = () => (
  <>
    <Header chapter="STEP 5" title="Step 5: Build Your Own Small Tool with It" />
    <Paper at={3.6} x={110} y={200} w={1240} label="PROMPT (EXCERPT; FULL VERSION IN THE README)">
      <div style={{ fontSize: 27, lineHeight: 1.4 }}>
        <Line at={3.8} mark={3.9}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/plan</span> Using markitdown's Python interface (<span style={{ fontFamily: monoZ, fontSize: 24 }}>from markitdown import MarkItDown</span>), write <b style={{ fontFamily: monoZ }}>batch_convert.py</b> in this folder, not inside the markitdown folder:
        </Line>
        <Line at={4.1} mark={8.15}><Label>1</Label>Convert every PDF, Word, PowerPoint, and Excel file in a given folder into Markdown in output/, keeping the original extension in the filename.</Line>
        <Line at={4.4} mark={11.8}><Label>2</Label>If a file fails to convert, note it and move on to the next one.</Line>
        <Line at={4.7} mark={14.68}><Label>3</Label>At the end, print the lists of files that succeeded and failed.</Line>
        <Line at={5.0} mark={18.21}>Show me the plan first and write it only after I agree. When it's written, run it with the .venv on the test files.</Line>
      </div>
    </Paper>
    <Note at={18.21} x={1410} y={210} w={400} h={180} color={Y} rot={-2} num="1" head="See the plan" headSize={38} />
    <Note at={19.33} x={1410} y={420} w={400} h={180} color={B} rot={2} num="2" head="Agree" headSize={38} />
    <Note at={20.2} x={1410} y={630} w={400} h={180} color={G} rot={-1.5} num="3" head="Run it once" headSize={38} />
  </>
);

/* ───────── s13 — challenge: run the project's own tests ───────── */
const counts: [number, string, string][] = [[7.2, "Passed", G], [7.96, "Failed", P], [8.5, "Skipped", B]];
export const Challenge: React.FC = () => (
  <>
    <Header chapter="CHALLENGE" title="Challenge: Run the Project's Own Tests (Optional)" />
    <Paper at={0.6} x={110} y={200} w={1060} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.42 }}>
        <Line at={0.8} mark={4.13}>Following the markitdown project's own settings, run the tests that come with packages/markitdown,</Line>
        <Line at={1.1} mark={6.9}>and tell me how many passed, failed, and were skipped.</Line>
        <Line at={1.4} mark={9.49}>For any failures, only explain the cause; don't change any file in the project.</Line>
      </div>
    </Paper>
    {counts.map(([at, text, color], i) => (
      <Note key={text} at={at} x={1220 + i * 205} y={220} w={190} h={200} color={color} rot={i % 2 ? 2 : -2} head={text} headSize={32}
        body={<span style={{ fontFamily: handZ, fontSize: 56 }}>?</span>} />
    ))}
    <Stamp at={11.6} x={1250} y={470} text="No files changed" size={50} rot={-6} />
    <Note at={14.1} x={110} y={630} w={800} h={210} color={O} rot={-1.5} head="Tests that need a network or cloud services" headSize={34} body={<Show at={16.67}>may be skipped or fail</Show>} />
    <Scribble at={18.88} x={980} y={690} size={62}>What matters is understanding why</Scribble>
  </>
);

/* ───────── s14 — takeaways + next unit + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="WRAP-UP" title="What You Learned" />
      <Note at={1.64} x={130} y={210} w={520} h={330} color={Y} rot={-2} head="Understand before you install" headSize={38} body={<Show at={4.14}>Never run code from an unknown source</Show>} />
      <Note at={7.11} x={700} y={225} w={520} h={330} color={B} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 52 }}>.venv</span>}
        body={<>A virtual environment<Show at={8.3}>keeps your computer tidy</Show></>} />
      <Note at={10.24} x={1270} y={210} w={540} h={330} color={G} rot={-1.5} head="Build your own tools" headSize={40}
        body={<Show at={11.86}><span style={{ fontFamily: monoZ, fontSize: 24 }}>from markitdown import MarkItDown</span></Show>} />
      <Note at={15.61} x={1070} y={600} w={740} h={240} color={O} rot={2} head="Next: Unit 08" headSize={44}
        body={<Show at={16.75}>The AI uses Remotion to turn<br />text and data into animated videos</Show>} />
      <Scribble at={19.98} x={180} y={680} size={80}>Give it a try!</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
