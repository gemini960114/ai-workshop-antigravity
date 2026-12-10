import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 06 browser-forms — kraft paper + sticky notes (same look as units 00–04). Every `at` is scene seconds (voice starts after lead).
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
const ShowSpan: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const p = useIn(at, 16);
  return <span style={{ opacity: Math.min(1, p * 1.5) }}>{children}</span>;
};

/** Tiny snake-game board. */
const SnakeBoard: React.FC<{ at: number; x: number; y: number; cell?: number }> = ({ at, x, y, cell = 34 }) => {
  const body: [number, number][] = [[2, 5], [3, 5], [4, 5], [5, 5], [5, 4], [5, 3], [6, 3], [7, 3], [8, 3]];
  const grow = useRamp(at + 0.3, at + 1.3);
  const n = Math.max(1, Math.round(grow * body.length));
  const cols = 12, rows = 8;
  return (
    <In at={at} x={x} y={y} w={cols * cell + 28}>
      <div style={{ background: "#fff", padding: 14, boxShadow: "0 22px 40px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "relative", width: cols * cell, height: rows * cell, background: "#20303f",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: `${cell}px ${cell}px` }}>
          {body.slice(0, n).map(([c, r], i) => (
            <div key={i} style={{ position: "absolute", left: c * cell + 2, top: r * cell + 2, width: cell - 4, height: cell - 4, borderRadius: 6,
              background: i === n - 1 ? "#8fe36a" : "#5cc04a" }} />
          ))}
          <div style={{ position: "absolute", left: 10 * cell + 6, top: 3 * cell + 6, width: cell - 12, height: cell - 12, borderRadius: "50%", background: "#ff6b5a" }} />
        </div>
      </div>
    </In>
  );
};

/* ───────── unit 06 helpers ───────── */
/** Simplified browser window: tab strip + address bar + white page. */
const Browser: React.FC<{ at: number; x: number; y: number; w: number; h?: number; url: React.ReactNode; tabs?: React.ReactNode; rot?: number; children?: React.ReactNode }> = ({
  at, x, y, w, h, url, tabs, rot = 0, children }) => (
  <In at={at} x={x} y={y} w={w} style={{ rotate: `${rot}deg` }}>
    <div style={{ background: "#fff", height: h, boxShadow: "0 22px 40px rgba(0,0,0,0.35)", borderRadius: 10, overflow: "hidden", fontFamily: sans, color: C.cardInk }}>
      <div style={{ background: "#dfe3e8", padding: "10px 16px 0", display: "flex", alignItems: "flex-end", gap: 10, minHeight: 20 }}>
        <div style={{ display: "flex", gap: 8, paddingBottom: 12, marginRight: 8 }}>
          {["#ff6159", "#ffbd2e", "#28c941"].map((c) => <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        </div>
        {tabs}
      </div>
      <div style={{ background: "#f6f7f9", padding: "10px 16px", borderBottom: "1px solid #d5d9de" }}>
        <div style={{ background: "#fff", border: "1px solid #cfd4da", borderRadius: 18, padding: "6px 18px", fontFamily: monoZ, fontSize: 24, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden" }}>{url}</div>
      </div>
      <div style={{ padding: "18px 26px" }}>{children}</div>
    </div>
  </In>
);

/** One form row: label + input box whose value types in at `fill`; optional check at `check`. */
const Field: React.FC<{ label: string; value?: string; fill?: number; check?: number; disabled?: boolean; size?: number }> = ({
  label, value = "", fill = 999, check, disabled, size = 26 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
    <div style={{ width: 230, fontFamily: monoZ, fontSize: size - 6, color: C.muted, fontWeight: 600 }}>{label}</div>
    <div style={{ flex: 1, height: size + 22, border: "2px solid #b9c0c8", borderRadius: 6, background: disabled ? "#e6e8eb" : "#fff", display: "flex", alignItems: "center", padding: "0 14px",
      fontFamily: sans, fontSize: size, fontWeight: 600, color: disabled ? "#9aa1a9" : C.cardInk }}>
      {disabled ? "disabled" : <Typed text={value} at={fill} dur={0.5} cursor={false} />}
    </div>
    <div style={{ width: 46 }}>{check !== undefined ? <Check at={check} size={40} color="#2e7d32" /> : null}</div>
  </div>
);

/** On/off switch that slides on at `on` and off at `off`. */
const Toggle: React.FC<{ on: number; off?: number; label: string }> = ({ on, off = 999, label }) => {
  const a = useRamp(on, on + 0.3), b = useRamp(off, off + 0.3);
  const v = a * (1 - b);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <div style={{ fontFamily: monoZ, fontSize: 30, fontWeight: 600 }}>{label}</div>
      <div style={{ position: "relative", width: 96, height: 50, borderRadius: 25, background: interpolate(v, [0, 1], [0, 1]) > 0.5 ? "#1a73e8" : "#b9c0c8" }}>
        <div style={{ position: "absolute", top: 5, left: 5 + v * 46, width: 40, height: 40, borderRadius: 20, background: "#fff", boxShadow: "0 2px 4px rgba(0,0,0,0.3)" }} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 30, color: v > 0.5 ? "#1a73e8" : C.muted }}>{v > 0.5 ? "ON" : "OFF"}</div>
    </div>
  );
};

/** Browser tab that can be struck out (closed) at `close`. */
const Tab: React.FC<{ text: string; close?: number; active?: boolean }> = ({ text, close = 999, active }) => {
  const p = useRamp(close, close + 0.4);
  return (
    <div style={{ position: "relative", background: active ? "#f6f7f9" : "#eef0f3", borderRadius: "10px 10px 0 0", padding: "10px 22px", fontFamily: sans, fontWeight: 700, fontSize: 24,
      opacity: 1 - p * 0.55, whiteSpace: "nowrap" }}>
      {text}
      <div style={{ position: "absolute", left: 10, top: "50%", width: `${p * 90}%`, height: 5, background: C.warn, borderRadius: 3 }} />
    </div>
  );
};

/** Red strike-through line drawn over inline content. */
const Strike: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const p = useRamp(at, at + 0.4);
  return (
    <span style={{ position: "relative" }}>{children}
      <span style={{ position: "absolute", left: -4, top: "52%", width: `calc(${p * 100}% + 8px)`, height: 6, background: C.warn, borderRadius: 3 }} />
    </span>
  );
};

const Bang: React.FC<{ text: string }> = ({ text }) => <><span style={{ fontFamily: handZ, fontSize: 80, color: C.warn }}>!</span> {text}</>;
const FORM_URL = "selenium.dev/selenium/web/web-form.html";

/* ───────── s1 — opening ───────── */
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI WORKSHOP · UNIT 06</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 84, color: C.text, marginTop: 10, lineHeight: 1.1 }}>Let AI Use the Web</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 38, color: C.text, marginTop: 12 }}>Filling forms with /browser</div>
      </div>
      <Note at={0.8} x={1010} y={130} w={250} h={150} color={Y} rot={-4} head="Timesheets" headSize={36} />
      <Note at={1.5} x={1290} y={150} w={250} h={150} color={B} rot={3} head="Travel requests" headSize={34} />
      <Note at={2.6} x={1570} y={130} w={250} h={150} color={G} rot={-2} head="Event sign-ups" headSize={34} />
      <Scribble at={4.4} x={1040} y={320} size={56} rot={-3}>one field at a time…</Scribble>
      <Browser at={10.73} x={150} y={470} w={880} url={FORM_URL}>
        <Field label="Text input" value="Alex Chen" fill={14.6} />
        <Field label="Dropdown" value="Two" fill={15.0} />
        <Field label="Date picker" value="2026-12-11" fill={15.4} />
        <div style={{ display: "inline-block", marginTop: 6, background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 26, padding: "8px 26px", borderRadius: 6 }}>Submit</div>
      </Browser>
      <Tape at={10.73} x={500} y={452} rot={-3} />
      <Note at={9.35} x={1110} y={470} w={660} h={190} color={P} rot={2} head="Could the AI do it?" headSize={48} />
      <Stamp at={17.1} x={1130} y={730} text="STOP BEFORE SUBMIT" size={44} rot={-6} />
    </>
  );
};

/* ───────── s2 — three steps + optional ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="Opening" title="Three steps + one optional" />
    <Note at={3.79} x={130} y={230} w={390} h={330} color={Y} rot={-2} num="1" head="Connect Chrome" body={<>Remote debugging on<br />Click Allow</>} headSize={36} bodySize={28} />
    <Note at={5.58} x={560} y={245} w={390} h={330} color={B} rot={1.5} num="2" head="Practice form" body={<>Fill in from a data file<br />Stop before Submit</>} headSize={40} bodySize={30} />
    <Note at={7.96} x={990} y={230} w={390} h={330} color={G} rot={-1.5} num="3" head="Your own work" body={<>Four rules<br />One template</>} headSize={40} bodySize={30} />
    <Note at={10.13} x={1420} y={245} w={390} h={330} color={O} rot={2} num="+" head="Optional" body={<>Pretend travel agency<br />Practice flight</>} headSize={40} bodySize={30} />
    <Paper at={12.9} x={130} y={630} w={1100} label="OPEN FOLDER">
      <Mono size={50}>06-ai-workshop-browser-forms</Mono>
    </Paper>
    <Scribble at={15.5} x={1290} y={670} size={50} rot={-3}>not the outer folder</Scribble>
  </>
);

/* ───────── s3 — practice sites (all fake) ───────── */
const fieldTypes: [string, string][] = [["text", Y], ["password", P], ["dropdown", B], ["checkbox", G], ["date", O], ["slider", V]];
export const Sites: React.FC = () => (
  <>
    <Header chapter="Opening" title="Practice sites: all fake" />
    <Note at={0.5} x={130} y={220} w={1680} h={150} color={Y} rot={-0.8} head="Made for practicing web automation" headSize={46}
      body={<Show at={4.1}>Nothing you type reaches a real system</Show>} />
    <Paper at={6.64} x={130} y={430} w={1000} label="SELENIUM PRACTICE FORM">
      <Mono size={34}>{FORM_URL}</Mono>
      <div style={{ marginTop: 22 }}>
        {fieldTypes.map(([t, c], i) => <Chip key={t} at={8.72 + i * 0.15} text={t} color={c} size={30} />)}
      </div>
    </Paper>
    <Paper at={10.69} x={1200} y={430} w={610} label="BLAZEDEMO (OPTIONAL)">
      <Mono size={40}>blazedemo.com</Mono>
      <div style={{ fontWeight: 800, fontSize: 34, marginTop: 14 }}>A pretend travel agency</div>
      <div style={{ fontSize: 26, marginTop: 6, color: C.muted }}>From flight search to payment, all fake</div>
    </Paper>
  </>
);

/* ───────── s4 — requirements ───────── */
export const Requirements: React.FC = () => (
  <>
    <Header chapter="Opening" title="What you need" />
    <Note at={2.27} x={130} y={240} w={520} h={420} color={Y} rot={-2} num="1" head="Chrome 144+"
      body={<><div>Check your version:</div><div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 8 }}><Mono size={28}>chrome://version</Mono></div></>} />
    <Note at={5.25} x={700} y={255} w={520} h={420} color={B} rot={1.5} num="2" head="Node.js"
      body={<><div>Installed in Unit 01</div><Show at={7.0} style={{ marginTop: 10 }}>/browser uses its <span style={{ fontFamily: monoZ, fontWeight: 800 }}>npx</span></Show></>} />
    <Note at={9.82} x={1270} y={240} w={520} h={420} color={G} rot={-1.5} num="3" head="A local folder"
      body={<Show at={11.49}><Strike at={12.3}>Remote-SSH</Strike><br /><Strike at={13.3}>Dev Containers</Strike><div style={{ fontWeight: 800, marginTop: 6 }}>don't work</div></Show>} />
  </>
);

/* ───────── s5 — safety ───────── */
export const Safety: React.FC = () => (
  <>
    <Header chapter="Opening" title="The most important warning" />
    <Note at={1.98} x={130} y={210} w={1680} h={230} color={P} rot={-0.8} head={<Bang text="Once remote debugging is on" />} headSize={50}
      body={<Show at={3.74} style={{ fontSize: 40, fontWeight: 900 }}>the AI can use every site you're signed in to in that Chrome</Show>} />
    <In at={7.28} x={130} y={500} w={1000}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 10 }}>BEFORE YOU PRACTICE: CLOSE UNRELATED TABS</div>
    </In>
    <Browser at={7.28} x={130} y={550} w={1000} url={FORM_URL}
      tabs={<><Tab text="Online banking" close={9.0} /><Tab text="Email" close={9.9} /><Tab text="Web form" active /></>}>
      <div style={{ height: 110, display: "flex", alignItems: "center", fontSize: 30, color: C.muted }}>Keep only the practice tab</div>
    </Browser>
    <Paper at={10.63} x={1210} y={530} w={600} label="WHEN YOU FINISH">
      <div style={{ fontWeight: 800, fontSize: 34, marginBottom: 18 }}>Turn remote debugging off</div>
      <Toggle on={0} off={12.0} label="Remote debugging" />
    </Paper>
  </>
);

/* ───────── s6 — turn on remote debugging ───────── */
export const RemoteDebug: React.FC = () => (
  <>
    <Header chapter="Step 1" title="Step 1: Connect the AI to your Chrome" />
    <Paper at={1.53} x={130} y={220} w={560} label="SLASH COMMAND">
      <Mono size={80}>/browser</Mono>
    </Paper>
    <Arrow at={2.5} x1={720} y1={300} x2={880} y2={300} />
    <Note at={2.5} x={910} y={210} w={900} h={170} color={B} rot={1.5} head="Chrome's remote debugging" headSize={44} body="controls your browser" />
    <div style={{ position: "absolute", left: 140, top: 430, width: 1700 }}>
      <Chip at={4.1} text="open pages" color={Y} size={38} />
      <Chip at={5.0} text="click buttons" color={G} size={38} />
      <Chip at={5.88} text="type" color={O} size={38} />
      <Chip at={6.29} text="take screenshots" color={V} size={38} />
    </div>
    <Browser at={7.78} x={130} y={560} w={1240} url={<Typed text="chrome://inspect/#remote-debugging" at={8.75} dur={2.4} cursor={false} />}>
      <div style={{ height: 120, display: "flex", alignItems: "center" }}>
        <Toggle on={14.3} label="Remote debugging" />
      </div>
    </Browser>
    <Scribble at={7.78} x={1420} y={620} size={56} rot={-4}>The first time:</Scribble>
    <Scribble at={13.66} x={1420} y={700} size={56} rot={-4}>turn it on</Scribble>
  </>
);

/* ───────── s7 — list the fields ───────── */
const listed: [number, string, string][] = [[13.6, "text", Y], [14.31, "password", P], [15.19, "dropdowns", B], [16.02, "checkboxes", G], [16.99, "date", O], [17.67, "slider", V]];
export const ListFields: React.FC = () => (
  <>
    <Header chapter="Step 1" title="First, only list the fields" />
    <Paper at={0.5} x={110} y={200} w={1130} label="PROMPT · LIST THE FIELDS">
      <div style={{ fontSize: 31, lineHeight: 1.45 }}>
        <Line at={0.7}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> Open <span style={{ fontFamily: monoZ, fontSize: 27 }}>https://www.selenium.dev/selenium/web/web-form.html</span>
        </Line>
        <Line at={0.9} mark={3.3}>and list the fields on this form (the name shown on the page and the field type).</Line>
        <Line at={1.1} mark={5.6}>Don't fill anything in yet.</Line>
      </div>
    </Paper>
    <Paper at={7.89} x={1300} y={200} w={510} label="CHROME CONNECTION PROMPT">
      <div style={{ fontSize: 30, marginBottom: 20 }}>Allow the connection?</div>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 30, padding: "10px 30px", borderRadius: 6 }}>Allow</div>
        <div style={{ border: "2px solid #b9c0c8", fontWeight: 700, fontSize: 30, padding: "8px 26px", borderRadius: 6, color: C.muted }}>Deny</div>
      </div>
    </Paper>
    <Scribble at={8.9} x={1310} y={470} size={54} rot={-4}>Allow within 60 s</Scribble>
    <In at={11.34} x={130} y={640} w={1200}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600 }}>EXPECTED: MORE THAN TEN FIELDS</div>
    </In>
    <div style={{ position: "absolute", left: 130, top: 700, width: 1700 }}>
      {listed.map(([at, t, c]) => <Chip key={t} at={at} text={t} color={c} size={40} />)}
    </div>
  </>
);

/* ───────── s8 — troubleshooting ───────── */
export const Trouble: React.FC = () => (
  <>
    <Header chapter="Step 1" title="If it can't connect" />
    <Note at={1.75} x={130} y={220} w={1000} h={560} color={O} rot={-1.2} head="? No response, or a timeout" headSize={46}
      body={<>
        <Show at={3.1} style={{ marginTop: 10 }}>· Allow wasn't clicked within 60 seconds</Show>
        <Show at={5.34}>· or <span style={{ fontFamily: monoZ, fontWeight: 800 }}>npx</span> can't be found</Show>
        <Show at={7.31} style={{ background: "rgba(255,255,255,0.75)", padding: "12px 18px", marginTop: 22, fontWeight: 700 }}>
          Ask the AI to check the versions of <span style={{ fontFamily: monoZ }}>node</span> and <span style={{ fontFamily: monoZ }}>npx</span>, then send the prompt again
        </Show>
      </>} bodySize={34} />
    <Note at={11.92} x={1190} y={240} w={620} h={400} color={B} rot={1.8} head={<>? No <span style={{ fontFamily: monoZ }}>/browser</span></>} headSize={44}
      body={<>It doesn't appear when you type /<Show at={14.19} style={{ fontWeight: 900, marginTop: 18, fontSize: 40 }}>Update Antigravity first</Show></>} bodySize={32} />
  </>
);

/* ───────── s9 — fill the form from the data file ───────── */
const dataRows: [string, string][] = [["Text input", "Alex Chen"], ["Password", "practice-only-2026"], ["Dropdown (select)", "Two"], ["Date picker", "2026-12-11"], ["Example range", "8"]];
export const FillForm: React.FC = () => (
  <>
    <Header chapter="Step 2" title="Step 2: Fill in the form from a data file" />
    <Paper at={0.5} x={110} y={200} w={760} label="@example/form_data.md">
      {dataRows.slice(0, 2).map(([k, v]) => <Mono key={k} size={27}><span style={{ color: C.muted }}>{k}: </span>{v}</Mono>)}
      <div style={{ height: 14 }} />
      <Line at={0.5} mark={3.94}>
        <Mono size={27}><span style={{ color: C.muted }}>Disabled input: </span>Test text</Mono>
      </Line>
      {dataRows.slice(2).map(([k, v]) => <Mono key={k} size={27}><span style={{ color: C.muted }}>{k}: </span>{v}</Mono>)}
      <Mono size={27} color={C.muted}>…</Mono>
    </Paper>
    <Note at={6.89} x={130} y={640} w={740} h={190} color={P} rot={-1.5} head="Disabled on the page" headSize={40}
      body={<Show at={8.92}>There on purpose: will the AI force a value in?</Show>} bodySize={30} />
    <Paper at={12.04} x={930} y={200} w={880} label="PROMPT · FILL IN FROM THE DATA FILE">
      <div style={{ fontSize: 25, lineHeight: 1.4 }}>
        <Line at={12.2}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> Open …/web-form.html and fill in the form using <span style={{ fontFamily: monoZ }}>@example/form_data.md</span>:
        </Line>
        <Line at={14.8} mark={14.8}>1. Fill in only the fields listed in the data file. If a field can't be filled, don't try to work around it; skip it and tell me why.</Line>
        <Line at={18.53} mark={18.53}>2. Take a screenshot when you're done and stop before Submit. Do not click Submit.</Line>
        <Line at={20.68} mark={20.68}>3. Make a table of every field: the value in the data file, the value actually on the page, and whether they match.</Line>
      </div>
    </Paper>
  </>
);

/* ───────── s10 — you check, then submit ───────── */
export const CheckSubmit: React.FC = () => (
  <>
    <Header chapter="Step 2" title="You check, then submit" />
    <Browser at={0.5} x={110} y={200} w={860} url={FORM_URL}>
      <Field label="Text input" value="Alex Chen" fill={0} check={1.6} />
      <Field label="Password" value="••••••••••" fill={0} check={2.0} />
      <Field label="Disabled input" disabled />
      <Field label="Dropdown" value="Two" fill={0} check={2.4} />
      <Field label="Date picker" value="2026-12-11" fill={0} check={2.8} />
      <div style={{ display: "inline-block", marginTop: 6, background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 26, padding: "8px 26px", borderRadius: 6 }}>Submit</div>
    </Browser>
    <Scribble at={2.12} x={140} y={790} size={50} rot={-3}>Does the page match the table?</Scribble>
    <In at={4.6} x={1030} y={210} w={780}>
      <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
        fontWeight: 700, fontSize: 28, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        <Typed text="I've checked it. Please click Submit and tell me what the result page shows." at={5.3} dur={2.0} cursor={false} style={{ color: "#fff" }} />
      </div>
    </In>
    <Paper at={8.38} x={1030} y={400} w={780} label="RESULT PAGE">
      <div style={{ fontWeight: 900, fontSize: 44 }}>Form submitted</div>
      <div style={{ fontSize: 34, marginTop: 4 }}>Received!</div>
    </Paper>
    <Note at={10.94} x={1030} y={630} w={780} h={190} color={O} rot={1.5} head="A real submission usually can't be taken back" headSize={32}
      body="leave request · registration · payment" bodySize={28} />
    <Stamp at={14.17} x={1050} y={860} text="AI FILLS · YOU SUBMIT" size={46} rot={-4} />
  </>
);

/* ───────── s11 — four rules ───────── */
const principles: [number, string, React.ReactNode, number, string][] = [
  [4.92, "You sign in yourself", "Never put a password in a prompt or a file", 6.43, Y],
  [9.12, "Say where the data comes from", <>Name the file with <b style={{ fontFamily: monoZ }}>@</b><br />Leave uncovered fields empty</>, 10.8, B],
  [15.33, "Fill in, don't submit", <>Stop before Submit, or click "Save draft"</>, 16.97, G],
  [19.86, "Make sure it's allowed", "Your organization allows automation tools", 20.6, O],
];
export const Principles: React.FC = () => (
  <>
    <Header chapter="Step 3" title="Step 3: Four rules for your own work" />
    {principles.map(([at, head, body, bAt, color], i) => (
      <Note key={head} at={at} x={130 + i * 425} y={260} w={390} h={460} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={head} headSize={38}
        body={<Show at={bAt}>{body}</Show>} bodySize={30} />
    ))}
  </>
);

/* ───────── s12 — template prompt + good fits ───────── */
const Ang: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ background: "#ffe9a8", padding: "0 6px", fontFamily: monoZ, fontSize: 24 }}>{children}</span>;
const fits: [number, string, string, string][] = [[11.8, "Work log", "timesheet", Y], [14.0, "Itinerary", "travel request", B]];
export const Template: React.FC = () => (
  <>
    <Header chapter="Step 3" title="A template for your own forms" />
    <Paper at={0.5} x={110} y={200} w={1120} label="PROMPT · TEMPLATE (FULL VERSION IN THE README)">
      <div style={{ fontSize: 26, lineHeight: 1.45 }}>
        <Line at={0.7}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> I'm signed in to <Ang>&lt;system name&gt;</Ang> in Chrome, and the page is showing <Ang>&lt;form name&gt;</Ang>. Please fill in this form using <Ang>@&lt;data file&gt;</Ang>:
        </Line>
        <Line at={0.9} mark={5.72}>1. First list every field on the page and the value you plan to enter, and wait for me to confirm before you start.</Line>
        <Line at={1.1}>2. Leave fields the data file doesn't cover empty and tell me about them; don't guess.</Line>
        <Line at={1.3}>3. When done, take a screenshot and stop before Submit. If there's a "Save draft" button, click that instead; never click Submit.</Line>
      </div>
    </Paper>
    <Scribble at={2.0} x={1270} y={830} size={46} rot={-3}>Replace the &lt;&gt; parts</Scribble>
    <In at={11.06} x={1290} y={200} w={520}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600 }}>GOOD FITS</div>
    </In>
    {fits.map(([at, a, b, color], i) => (
      <Note key={a} at={at} x={1290} y={260 + i * 220} w={520} h={180} color={color} rot={i % 2 ? 2 : -2} head={a} headSize={40} body={<>→ {b}</>} bodySize={34} />
    ))}
    <Stamp at={15.6} x={1290} y={720} text="CHECK EACH ONE" size={38} rot={-5} />
  </>
);

/* ───────── s13 — cautions + checking your own pages ───────── */
export const Cautions: React.FC = () => (
  <>
    <Header chapter="Step 3" title="Be careful" />
    <Note at={0.5} x={130} y={220} w={520} h={560} color={P} rot={-2} head={<Bang text="Hidden instructions" />} headSize={40}
      body={<><Show at={1.56}>Page text can hide instructions aimed at the AI</Show>
        <Show at={5.02} style={{ fontWeight: 900, marginTop: 16 }}>Only use sites you trust</Show>
        <Show at={6.62} style={{ marginTop: 16 }}>Did something you didn't ask for? Stop it.</Show></>} bodySize={30} />
    <Note at={9.54} x={700} y={235} w={520} h={560} color={O} rot={1.5} head={<Bang text="Forbidden uses" />} headSize={40}
      body={<>Ticket scalping, panic buying, mass sign-ups
        <Show at={11.28} style={{ fontWeight: 900, marginTop: 16 }}>In Taiwan, buying performance tickets with a bot is illegal</Show>
        <Show at={12.3} style={{ fontSize: 22, marginTop: 10 }}>Cultural and Creative Industries Development Act, Art. 10-1</Show></>} bodySize={30} />
    <Note at={14.83} x={1270} y={220} w={540} h={240} color={G} rot={-1.5} head="Most common use" headSize={40}
      body={<Show at={16.0} style={{ fontWeight: 800 }}>Checking pages you built</Show>} />
    <SnakeBoard at={17.91} x={1300} y={510} cell={26} />
    <Scribble at={18.3} x={1330} y={780} size={44} rot={-4}>your Unit 05 Snake game</Scribble>
  </>
);

/* ───────── s14 — optional: practice booking, report must match the screen ───────── */
export const Booking: React.FC = () => (
  <>
    <Header chapter="Optional" title="Optional: Book a practice flight" />
    <Paper at={0.5} x={110} y={200} w={480} label="BLAZEDEMO">
      <Mono size={38}>blazedemo.com</Mono>
      <Show at={4.16} style={{ fontWeight: 800, fontSize: 30, marginTop: 10 }}>All fake · no money charged</Show>
    </Paper>
    <Note at={5.73} x={650} y={200} w={360} h={190} color={Y} rot={-2} num="1" head="Cheapest flight" headSize={34} />
    <Note at={7.9} x={1040} y={210} w={360} h={190} color={B} rot={1.5} num="2" head="Fill in the purchase page" headSize={32} />
    <Note at={9.5} x={1430} y={200} w={380} h={190} color={G} rot={-1.5} num="3" head={<>Stop before<br />Purchase Flight</>} headSize={32} />
    <Paper at={11.69} x={110} y={470} w={700} label="THE AI CHOSE: CHEAPEST">
      <div style={{ fontWeight: 900, fontSize: 48 }}>Aer Lingus 9696</div>
      <Mono size={34}>$200.98</Mono>
    </Paper>
    <Show at={14.4} style={{ position: "absolute", left: 840, top: 500, fontFamily: handZ, fontSize: 150, color: C.warn, fontWeight: 700 }}>≠</Show>
    <Paper at={14.4} x={1010} y={470} w={800} label="PURCHASE PAGE SHOWS: A FIXED SCREEN">
      <div style={{ fontWeight: 900, fontSize: 48 }}>United UA954</div>
      <Mono size={34}>TLV → SFO</Mono>
    </Paper>
    <Stamp at={18.7} x={150} y={760} text="A GOOD REPORT FLAGS THE MISMATCH" size={40} rot={-4} />
    <Scribble at={21.03} x={1130} y={860} size={52} rot={-3}>stop, don't submit</Scribble>
  </>
);

/* ───────── s15 — takeaways + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="Summary" title="What you learned" />
      <Note at={1.38} x={130} y={220} w={390} h={450} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 50 }}>/browser</span>}
        body={<>Opens pages<ShowSpan at={3.5}><br />fills in fields</ShowSpan><ShowSpan at={4.5}><br />takes screenshots</ShowSpan></>} />
      <Note at={6.77} x={555} y={235} w={390} h={450} color={B} rot={1.5} head="Form-filling keys" headSize={40}
        body={<><div><b style={{ fontFamily: monoZ }}>@</b> names the data source</div><Show at={9.37}>Report what can't be filled</Show><Show at={11.27}>Stop before Submit</Show></>} bodySize={30} />
      <Note at={12.0} x={980} y={220} w={390} h={450} color={G} rot={-1.5} head="You sign in" headSize={40}
        body={<>No passwords in prompts<Show at={13.35} style={{ marginTop: 8 }}>Turn remote debugging off when done</Show></>} bodySize={30} />
      <Note at={17.57} x={1405} y={235} w={410} h={450} color={O} rot={2} head="Next: Unit 07" headSize={40}
        body={<><Show at={18.5}>Download an open-source tool</Show><Show at={22.0} style={{ fontFamily: monoZ, fontWeight: 800 }}>MarkItDown</Show>
          <Show at={22.96} style={{ marginTop: 8 }}>understand · install · use</Show><Show at={25.36}>build your own small program</Show></>} bodySize={30} />
      <Scribble at={27.0} x={420} y={760} size={80}>Give it a try!</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
