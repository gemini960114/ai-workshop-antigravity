import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, cjkFamily, hand, mono, sans, useIn, useRamp, useSceneFrame } from "./ui";

// 09 sound-localization (English) — kraft paper + sticky notes (same look as units 00–05). Every `at` is scene seconds (voice starts after lead).
const Y = "#f7dc4a", P = "#f6a8c4", B = "#93d2f0", G = "#bfe08a", O = "#ffbd7a", V = "#cdb6f2";
const handZ = `${hand}, ${cjkFamily}, sans-serif`;
const monoZ = `${mono}, ${cjkFamily}, monospace`;
const INK = "#1d2433";

/* ───────── shared helpers (from units 02/05) ───────── */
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

/* ───────── unit-09 helpers ───────── */
/** Tiny phone icon (microphone phone, or the "coughing pig" phone when `pig`). */
const Phone: React.FC<{ x: number; y: number; at: number; pig?: boolean; size?: number }> = ({ x, y, at, pig, size = 1 }) => {
  const p = useIn(at, 14);
  return (
    <div style={{ position: "absolute", left: x - 22 * size, top: y - 38 * size, width: 44 * size, height: 76 * size, borderRadius: 9 * size, background: pig ? C.warn : INK,
      boxShadow: "0 6px 10px rgba(0,0,0,0.35)", opacity: Math.min(1, p * 2), scale: String(interpolate(p, [0, 1], [0.4, 1])), zIndex: 26 }}>
      <div style={{ position: "absolute", left: 5 * size, top: 7 * size, right: 5 * size, bottom: 14 * size, borderRadius: 4 * size, background: pig ? "#ffd9d2" : "#9fd6f2" }} />
      <div style={{ position: "absolute", left: "50%", bottom: 4 * size, width: 7 * size, height: 7 * size, marginLeft: -3.5 * size, borderRadius: "50%", background: "#fff" }} />
    </div>
  );
};

/** Sound rings spreading from (cx, cy), repeating from `at`. */
const Rings: React.FC<{ cx: number; cy: number; at: number; max?: number; color?: string }> = ({ cx, cy, at, max = 150, color = C.warn }) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps - at;
  if (t < 0) return null;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 24, pointerEvents: "none" }} width={1920} height={1080}>
      {[0, 0.4, 0.8].map((o) => {
        const q = ((t + 1.2 - o) % 1.2) / 1.2;
        return t < o ? null : <circle key={o} cx={cx} cy={cy} r={20 + q * max} fill="none" stroke={color} strokeWidth={5} opacity={(1 - q) * 0.9} />;
      })}
    </svg>
  );
};

const PENS = ["A1", "A2", "A3", "B1", "B2", "B3"];
/** 2 × 3 taped pens; `hot` pen turns pink at `hotAt`. Returns the grid only; place phones/rings separately. */
const PenGrid: React.FC<{ at: number; x: number; y: number; cell: number; hot?: string; hotAt?: number; labelsAt?: number; labelSize?: number }> = ({
  at, x, y, cell, hot, hotAt = 999, labelsAt, labelSize = 40 }) => {
  const p = useIn(at, 16);
  const h = useRamp(hotAt, hotAt + 0.3);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: cell * 3, height: cell * 2, opacity: Math.min(1, p * 1.5), background: "#fbf6ea",
      boxShadow: "0 18px 30px rgba(0,0,0,0.3)", zIndex: 20 }}>
      {PENS.map((n, i) => (
        <div key={n} style={{ position: "absolute", left: (i % 3) * cell, top: Math.floor(i / 3) * cell, width: cell, height: cell, boxSizing: "border-box",
          border: "5px dashed #c9a24a", background: n === hot ? `rgba(246,168,196,${h})` : undefined }}>
          <Show at={labelsAt ?? at} style={{ position: "absolute", left: 14, top: 8, fontFamily: sans, fontWeight: 900, fontSize: labelSize, color: INK }}>{n}</Show>
        </div>
      ))}
    </div>
  );
};

/** Prompt card with a label; text in mono-ish sans. */
const PromptCard: React.FC<{ at: number; x: number; y: number; w: number; label: string; size?: number; children: React.ReactNode }> = ({ at, x, y, w, label, size = 26, children }) => (
  <Paper at={at} x={x} y={y} w={w} label={label}>
    <div style={{ fontSize: size, lineHeight: 1.5, fontWeight: 500 }}>{children}</div>
  </Paper>
);
const Cmd: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>{children}</span>;
const Path: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ fontFamily: monoZ, fontWeight: 600 }}>{children}</span>;

/* ───────── s1 — opening question ───────── */
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  const gx = 1070, gy = 410, cell = 220;
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI WORKSHOP · UNIT 09</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 92, color: C.text, marginTop: 10, lineHeight: 1.1 }}>Locate a Sound</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: C.text, marginTop: 10 }}>Team Project</div>
      </div>
      <Note at={2.3} x={1010} y={130} w={760} h={200} color={P} rot={-2} head="Which pen is the coughing pig in?" headSize={39} body="Hear a cough: can you tell?" bodySize={32} />
      <Note at={7.2} x={150} y={520} w={780} h={250} color={B} rot={1.5} head="A few phones + one laptop" headSize={44}
        body={<Show at={9.0}>A system that hears where a sound came from</Show>} bodySize={30} />
      <PenGrid at={7.4} x={gx} y={gy} cell={cell} hot="B2" hotAt={12.7} labelSize={36} />
      {[[gx - 30, gy - 30], [gx + 3 * cell + 30, gy - 30], [gx - 30, gy + 2 * cell + 30], [gx + 3 * cell + 30, gy + 2 * cell + 30]].map(([px, py], i) => (
        <Phone key={i} x={px} y={py} at={7.8 + i * 0.15} size={0.9} />
      ))}
      <Phone x={gx + 1.5 * cell} y={gy + 1.5 * cell} at={8.6} pig />
      <Rings cx={gx + 1.5 * cell} cy={gy + 1.5 * cell} at={8.8} max={130} />
      <Scribble at={12.7} x={170} y={800} size={60} rot={-3}>Hear a cough → name the pen</Scribble>
    </>
  );
};

/* ───────── s2 — no fixed steps ───────── */
export const NoSteps: React.FC = () => (
  <>
    <Header chapter="OPENING" title="No Single Right Answer" />
    <Paper at={0.6} x={130} y={220} w={760} label="EVERY EARLIER UNIT">
      <div style={{ fontWeight: 800, fontSize: 38 }}>Step 1 → Step 2 → Expected results</div>
    </Paper>
    <Stamp at={3.3} x={430} y={380} text="NOT THIS ONE" size={50} rot={-6} />
    <In at={4.7} x={960} y={225} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 14 }}>THE HANDBOOK GIVES YOU</div>
    </In>
    <div style={{ position: "absolute", left: 960, top: 280, width: 860 }}>
      <Chip at={5.0} text="The scenario" color={Y} size={36} />
      <Chip at={7.3} text="A paper" color={B} size={36} />
      <Chip at={7.7} text="Clues" color={G} size={36} />
      <Chip at={8.1} text="Cautions" color={O} size={36} />
    </div>
    <Note at={8.8} x={130} y={540} w={620} h={260} color={V} rot={-1.5} head="The method" headSize={44} body={<Show at={9.6}>Your team decides</Show>} />
    <Note at={10.9} x={800} y={555} w={480} h={250} color={Y} rot={1.5} head="Half a day (about 3 h)" headSize={36} body={<span style={{ fontWeight: 900, fontSize: 40 }}>Levels 1–2</span>} />
    <Note at={13.7} x={1330} y={540} w={480} h={250} color={G} rot={-1.5} head="A full day" headSize={36} body={<span style={{ fontWeight: 900, fontSize: 40 }}>Try Levels 3–4</span>} />
  </>
);

/* ───────── s3 — why the AI can't do this ───────── */
export const WhyNotAI: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Why the AI Can't Do This for You" />
    <Note at={0.5} x={130} y={220} w={500} h={260} color={B} rot={-2} head="The AI writes code" headSize={42} body="Phone page, server, locating program" bodySize={28} />
    <Note at={1.9} x={700} y={235} w={520} h={260} color={P} rot={1.5} head="Where did the sound come from?" headSize={40} body={<Show at={3.6}>The AI doesn't know</Show>} />
    <Note at={5.9} x={1290} y={220} w={520} h={260} color={G} rot={-1.5} head="The answer is in the real world" headSize={40} body={<Show at={7.2}>Your phones measure it</Show>} />
    <Paper at={8.7} x={130} y={570} w={1680} label="WHO DOES WHAT">
      <div style={{ display: "flex", gap: 50, alignItems: "center" }}>
        <div style={{ fontWeight: 900, fontSize: 42, whiteSpace: "nowrap" }}>AI: the code</div>
        <div style={{ width: 4, height: 90, background: C.muted }} />
        <Show at={10.1} style={{ fontWeight: 900, fontSize: 33, lineHeight: 1.3, whiteSpace: "nowrap" }}>
          Your team: design experiments<ShowSpan at={12.1}> · collect data</ShowSpan><ShowSpan at={13.2}> · decide what is right</ShowSpan>
        </Show>
      </div>
    </Paper>
  </>
);

/* ───────── s4 — scenario: coughs in a pig barn ───────── */
export const Scenario: React.FC = () => (
  <>
    <Header chapter="SCENARIO" title="The Scenario: Coughs in a Pig Barn" />
    <Note at={1.7} x={130} y={220} w={520} h={280} color={P} rot={-2} head="Coughing" headSize={46} body={<Show at={3.0}>An early sign of respiratory disease</Show>} />
    <Note at={5.2} x={700} y={235} w={520} h={280} color={Y} rot={1.5} head="Pig farms" headSize={46} body="A common problem" />
    <Note at={7.4} x={1270} y={220} w={540} h={280} color={O} rot={-1.5} head="Large barns, many pigs" headSize={37} body={<Show at={8.5}>Nobody can listen all day</Show>} />
    <Paper at={11.0} x={130} y={590} w={1680} label="KU LEUVEN AND OTHER TEAMS · SINCE THE 2000S">
      <div style={{ display: "flex", alignItems: "center", gap: 40, height: 120 }}>
        <Show at={14.6} style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ position: "relative", width: 60, height: 90 }}><Phone x={30} y={45} at={14.6} /></div>
          <div style={{ fontWeight: 900, fontSize: 44, whiteSpace: "nowrap" }}>Microphones in barns</div>
        </Show>
        <Show at={16.6} style={{ fontFamily: handZ, fontSize: 70, color: C.warn }}>→</Show>
        <Show at={16.6} style={{ fontWeight: 900, fontSize: 44, whiteSpace: "nowrap" }}>Computers recognize coughs</Show>
      </div>
    </Paper>
  </>
);

/* ───────── s5 — time difference → which pen ───────── */
const TD_MICS: [number, number][] = [[230, 250], [950, 250], [230, 760], [950, 760]];
export const Tdoa: React.FC = () => {
  const lines = useRamp(2.4, 3.4);
  const src: [number, number] = [720, 430];
  return (
    <>
      <Header chapter="SCENARIO" title="Locating by Arrival-Time Differences" />
      <PenGrid at={0.6} x={270} y={290} cell={220} labelSize={32} hot="A3" hotAt={16.8} />
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 25 }} width={1920} height={1080}>
        {TD_MICS.map(([mx, my], i) => (
          <path key={i} d={`M ${src[0]} ${src[1]} L ${mx} ${my}`} stroke={C.accent2} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={lines} />
        ))}
      </svg>
      {TD_MICS.map(([mx, my], i) => (
        <React.Fragment key={i}>
          <Phone x={mx} y={my} at={1.0 + i * 0.15} />
          <Show at={3.0 + i * 0.25} style={{ position: "absolute", left: mx + (mx < 500 ? -82 : 36), top: my - 20, fontFamily: monoZ, fontWeight: 700, fontSize: 30,
            color: C.text, zIndex: 27 }}>t{i + 1}</Show>
        </React.Fragment>
      ))}
      <Phone x={src[0]} y={src[1]} at={2.0} pig />
      <Rings cx={src[0]} cy={src[1]} at={2.0} max={110} />
      <Note at={7.4} x={1100} y={210} w={710} h={220} color={Y} rot={1.5} head="2007: 7 microphones" headSize={44} body="Hung 1.2 m above the floor" />
      <Note at={10.2} x={1100} y={470} w={710} h={230} color={B} rot={-1.5} head="Average error" headSize={44}
        body={<>Long side: about ±61 cm<br />Short side: about ±34 cm<Show at={14.0} style={{ fontWeight: 800 }}>The authors: good enough</Show></>} bodySize={30} />
      <Scribble at={16.8} x={1080} y={745} size={44} rot={-3}>The pen, not necessarily the pig</Scribble>
    </>
  );
};

/* ───────── s6 — classroom version ───────── */
export const Classroom: React.FC = () => {
  const gx = 150, gy = 250, cell = 230;
  const mics: [number, number, number][] = [[gx - 30, gy - 30, 9.0], [gx + 3 * cell + 30, gy - 30, 9.2], [gx - 30, gy + 2 * cell + 30, 9.4], [gx + 3 * cell + 30, gy + 2 * cell + 30, 9.6]];
  const dim = useIn(2.8, 16);
  return (
    <>
      <Header chapter="CLASSROOM TASK" title="The Classroom Version: 6 Pens" />
      <PenGrid at={1.2} x={gx} y={gy} cell={cell} labelsAt={4.8} hot="B2" hotAt={6.8} labelSize={38} />
      <div style={{ position: "absolute", left: gx, top: gy + 2 * cell + 64, width: cell, textAlign: "center", opacity: dim, fontFamily: monoZ, fontWeight: 700, fontSize: 28, color: C.text, zIndex: 27 }}>
        ← 1.5 m →</div>
      <Show at={2.8} style={{ position: "absolute", left: gx + cell + 20, top: gy + 2 * cell + 60, fontFamily: sans, fontWeight: 700, fontSize: 30, color: C.text, zIndex: 27 }}>
        Each pen 1.5 m × 1.5 m</Show>
      {mics.map(([x, y, at], i) => <Phone key={i} x={x} y={y} at={at} />)}
      <Phone x={gx + 1.5 * cell} y={gy + 1.5 * cell} at={6.8} pig />
      <Rings cx={gx + 1.5 * cell} cy={gy + 1.5 * cell} at={7.0} max={120} />
      <Scribble at={11.1} x={gx + 2 * cell - 80} y={gy + 2 * cell + 100} size={44} rot={-2}>Mic spots: your call</Scribble>
      <Note at={6.8} x={1080} y={200} w={730} h={190} color={P} rot={-1.5} head="One phone = the coughing pig" headSize={38} body="Plays a cough in one pen" bodySize={28} />
      <Note at={9.0} x={1080} y={420} w={730} h={190} color={B} rot={1.5} head="Other phones = microphones" headSize={38} body="Around or above the pens" bodySize={28} />
      <Note at={13.2} x={1080} y={640} w={730} h={200} color={Y} rot={-1.5} head="Laptop: server + result" headSize={38}
        body={<Show at={14.6}>Shows which pen is coughing</Show>} bodySize={28} />
    </>
  );
};

/* ───────── s7 — how it is checked ───────── */
const Tally: React.FC<{ at: number }> = ({ at }) => (
  <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
    {Array.from({ length: 10 }, (_, i) => (
      <Show key={i} at={at + i * 0.12} style={{ width: 34, height: 34, background: "rgba(255,255,255,0.8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Check at={at + i * 0.12 + 0.1} size={24} />
      </Show>
    ))}
  </div>
);
export const Checks: React.FC = () => (
  <>
    <Header chapter="CLASSROOM TASK" title="How It Is Checked" />
    <Note at={2.2} x={130} y={220} w={520} h={560} color={Y} rot={-2} num="10" head="Location test" headSize={44}
      body={<>Pig in a random pen; the system names the pen<Show at={3.4} style={{ fontWeight: 800, marginTop: 10 }}>10 tries:<br />record how many are right</Show><Tally at={5.9} /></>} bodySize={30} />
    <Note at={8.0} x={700} y={235} w={520} h={560} color={B} rot={1.5} num="×" head="Interference test" headSize={44}
      body={<><ShowSpan at={10.8}>Talking, </ShowSpan><ShowSpan at={11.3}>clapping, </ShowSpan><ShowSpan at={11.8}>a door</ShowSpan>
        <Show at={12.3} style={{ fontWeight: 800 }}>must not count as a cough</Show>
        <div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 16, fontSize: 28, fontWeight: 700 }}>Only needed for Level 4</div></>} bodySize={30} />
    <Note at={13.6} x={1270} y={220} w={540} h={560} color={G} rot={-1.5} num="3" head="Minute presentation" headSize={44}
      body={<><Show at={16.1}>How it works</Show><Show at={17.3}>Where it goes wrong most</Show><Show at={19.0}>And why</Show>
        <div style={{ fontSize: 24, marginTop: 16 }}>Bonus: a 1-minute results video with Remotion from Unit 08</div></>} bodySize={30} />
  </>
);

/* ───────── s8 — teams, equipment, cough clips ───────── */
const Item: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Show at={at} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
    <Check at={at + 0.1} size={34} />
    <div style={{ fontWeight: 700, fontSize: 32 }}>{children}</div>
  </Show>
);
export const Equipment: React.FC = () => (
  <>
    <Header chapter="TEAMS" title="Teams, Equipment, and Cough Sounds" />
    <Paper at={0.5} x={110} y={210} w={640} label="TEAMS OF 4–5 PEOPLE, WITH">
      <Item at={2.7}>One phone per person</Item>
      <Show at={3.9} style={{ fontSize: 26, margin: "-6px 0 16px 48px", color: C.cardInk }}>iPhone and Android can mix</Show>
      <Item at={5.3}>One laptop</Item>
      <Item at={6.4}>Tape measure, masking tape</Item>
    </Paper>
    <Paper at={8.4} x={810} y={200} w={1000} label="example/ · FOUR 5-SECOND REAL PIG-BARN COUGH CLIPS">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px" }}>
        {[1, 2, 3, 4].map((i) => (
          <Show key={i} at={8.8 + i * 0.35}>
            <Mono size={22}>pig_cough_0{i}.wav</Mono>
            <Img src={staticFile(`img/wave${i}.png`)} style={{ width: 440, height: 88, display: "block", background: "#f4efe2" }} />
          </Show>
        ))}
      </div>
      <div style={{ fontSize: 21, color: C.muted, marginTop: 14 }}>Excerpted from the aSwine Audio Dataset (CC BY-NC 4.0: no commercial use, credit required)</div>
    </Paper>
    <Note at={12.4} x={810} y={630} w={700} h={200} color={G} rot={-1.5} head="Or test with human coughs" headSize={40} body={<Show at={14.1}>The locating method is the same</Show>} />
  </>
);

/* ───────── s9 — roles + agree on the protocol first ───────── */
const ROLES: [number, string, string, string][] = [
  [1.8, "Phone app", "Listen, detect events|Report time, loudness", Y], [2.8, "Server", "Collect the reports|Match \"the same sound\"", B],
  [3.6, "Locating", "Time gaps or loudness|→ position → pen", G], [4.3, "Display & experiments", "Pen map, results|Positions, experiment log", O]];
export const Protocol: React.FC = () => (
  <>
    <Header chapter="TEAMS" title="Four Roles: Agree on Interfaces First" />
    {ROLES.map(([at, head, body, color], i) => (
      <Note key={head} at={at} x={130 + i * 425} y={200} w={385} h={290} color={color} rot={i % 2 ? 2 : -2} head={head} headSize={36}
        body={<>{body.split("|").map((t) => <div key={t}>{t}</div>)}</>} bodySize={26} />
    ))}
    <Scribble at={5.8} x={140} y={520} size={44} rot={-2}>Each person builds their own part with their own AI</Scribble>
    <Paper at={9.3} x={130} y={620} w={1060} label="BUT FIRST, THE WHOLE TEAM AGREES ON">
      <Show at={10.5} style={{ fontWeight: 800, fontSize: 30 }}>Messages between phones and server (with JSON examples)</Show>
      <Show at={14.2} style={{ marginTop: 10 }}><Mono size={52} color={C.warn}>docs/protocol.md</Mono></Show>
    </Paper>
    <Stamp at={15.9} x={1250} y={700} text="PARTS FIT TOGETHER" size={36} rot={-6} />
  </>
);

/* ───────── s10 — read these first ───────── */
export const ReadFirst: React.FC = () => (
  <>
    <Header chapter="READ FIRST" title="Read These First" />
    <Note at={1.9} x={130} y={210} w={800} h={430} color={Y} rot={-1.5} num="1" head="The BeepBeep paper" headSize={46}
      body={<><Show at={3.2}>Two phones, not time-synchronized,</Show><Show at={5.4}>can still measure distance with sound</Show>
        <Show at={8.5} style={{ fontWeight: 900, marginTop: 6 }}>within about 1–2 cm over ten meters</Show></>} />
    <Stamp at={11.0} x={420} y={680} text="THE KEY IDEA" size={46} rot={-6} />
    <Note at={12.7} x={1000} y={225} w={810} h={430} color={B} rot={1.5} num="2" head={<span style={{ fontFamily: monoZ }}>beep-locator</span>} headSize={44}
      body={<>Simon Willison built it with an AI coding agent to find a mysterious beep, to within about 40 cm
        <Show at={16.3} style={{ fontWeight: 900, marginTop: 8 }}>You may borrow its code;</Show>
        <Show at={18.2} style={{ fontWeight: 900 }}>keep the Apache-2.0 license notice</Show></>} bodySize={30} />
    <Note at={19.2} x={1040} y={710} w={700} h={140} color={P} rot={-1} head="But it finds a beep; you find coughs" headSize={34} />
  </>
);

/* ───────── s11 — suggested levels (staircase) ───────── */
const LEVELS: [number, string, string, string, string, string][] = [
  [2.0, "0", "Getting started", "Join by QR code", "Live loudness", "#ffffff"], [5.0, "1", "The loudest pen", "3 pens, a phone in each", "8 right out of 10", Y],
  [9.1, "2", "Measure a distance", "The BeepBeep way", "Within 10 cm", B], [12.7, "3", "Locate by time difference", "6 pens, fewer mics", "7 right out of 10", G],
  [15.6, "4", "Listen only for coughs", "Ignore other sounds", "Count per pen", O], [17.0, "+", "Bonus", "Auto phone positions", "Heat map, video", V]];
export const Levels: React.FC = () => (
  <>
    <Header chapter="LEVELS" title="Suggested Levels: One at a Time" />
    {LEVELS.map(([at, n, head, a, b, color], i) => {
      const h = 270 + i * 44;
      return (
        <In key={n} at={at} x={130 + i * 280} y={860 - h} w={260} h={h}>
          <div style={{ background: color, height: "100%", padding: "16px 18px", boxSizing: "border-box", boxShadow: "0 14px 22px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
            <div style={{ fontFamily: handZ, fontSize: 64, lineHeight: 0.9 }}>{n}</div>
            <div style={{ fontWeight: 900, fontSize: 27, marginTop: 4, lineHeight: 1.2 }}>{head}</div>
            <div style={{ fontWeight: 500, fontSize: 22, marginTop: 6, lineHeight: 1.35 }}>{a}<br /><b>{b}</b></div>
          </div>
        </In>
      );
    })}
    <Note at={18.1} x={130} y={200} w={830} h={170} color={P} rot={-1.5} head="Level 3 asks the real question" headSize={36}
      body={<Show at={19.5}>Can fewer microphones do the same job?</Show>} bodySize={32} />
  </>
);

/* ───────── s12 — starter prompts ①: understand + requirements ───────── */
export const Prompts1: React.FC = () => (
  <>
    <Header chapter="STARTER PROMPTS" title="Starter Prompts: Understand, Pin Down" />
    <Scribble at={0.5} x={1190} y={168} size={40} rot={-2}>Adapt them to your team first</Scribble>
    <PromptCard at={4.2} x={110} y={250} w={820} label="PROMPT · UNDERSTAND THE PAPER" size={23}>
      <Line at={4.3}>Download <span style={{ fontFamily: monoZ, fontWeight: 600, wordBreak: "break-all" }}>https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf</span> into <Path>papers/</Path>, read it, and explain in plain words:</Line>
      <Line at={4.4}>1. Why can two phones that are not time-synchronized still measure the distance between them? Draw a timeline that explains its formula.<br />
        2. If we want to "find which pen a cough came from", which parts of this method can we use as is, and which must change?</Line>
      <Line at={4.5} mark={8.0}><b>Don't write any code yet.</b></Line>
      <Show at={5.5} style={{ fontSize: 20, color: C.muted }}>Same for beep-locator: git clone it into reference/, read it, don't install or run it</Show>
    </PromptCard>
    <PromptCard at={9.5} x={990} y={250} w={820} label="PROMPT · PIN DOWN THE REQUIREMENTS" size={24}>
      <Line at={9.6}><Cmd>/grill-me</Cmd> Our team wants to use 4 phones and a laptop to build a system that finds "which pen is coughing": 6 pig pens are taped on the classroom floor,
        one phone plays a cough, and the other phones are microphones. Ask me questions one at a time to clarify our requirements and constraints,</Line>
      <Line at={9.7} mark={14.4}>then write them up as <Path>docs/requirements.md</Path>. Don't write any code yet.</Line>
    </PromptCard>
  </>
);

/* ───────── s13 — starter prompts ②: plan, simulate, analyze ───────── */
export const Prompts2: React.FC = () => (
  <>
    <Header chapter="STARTER PROMPTS" title="Starter Prompts: Plan, Simulate, Analyze" />
    <PromptCard at={0.8} x={110} y={200} w={540} label="AGREE ON INTERFACES" size={21}>
      <Line at={0.9}><Cmd>/plan</Cmd> Based on <Path>docs/requirements.md</Path>, propose a system architecture: what the phone web page, the server, and the locating program each do,
        and what messages they send each other. Write the message format (with JSON examples) as <Path>docs/protocol.md</Path>, and list the work each person can do separately.
        Show me the plan first and write the document only after I approve it. Don't write any code yet.</Line>
    </PromptCard>
    <PromptCard at={3.9} x={690} y={200} w={540} label="SIMULATE FIRST" size={21}>
      <Line at={4.0} mark={6.8}>Without phones for now: use Python and <Path>pyroomacoustics</Path> to simulate a 6 m × 4 m classroom, with the 6 pens and 4 microphones placed as in <Path>docs/requirements.md</Path>.
        Play one cough in each pen, run our locating program to compute the pen, and list whether each pen came out right.</Line>
    </PromptCard>
    <PromptCard at={10.8} x={1270} y={200} w={540} label="ANALYZE THE LOG" size={21}>
      <Line at={10.9}>Here is the log of our 10 tests (actual pen, system answer, microphone positions, conditions at the time). Put it in a table, compute the accuracy, analyze which pens are wrong most often and why,</Line>
      <Line at={11.0} mark={14.2}>and suggest the single thing to change next.</Line>
    </PromptCard>
  </>
);

/* ───────── s14 — clues + cautions ───────── */
export const Cautions: React.FC = () => (
  <>
    <Header chapter="CAUTIONS" title="Clues and Cautions" />
    <In at={0.5} x={130} y={190} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>CLUES: OPEN ONLY WHEN STUCK</div>
    </In>
    <Note at={3.0} x={130} y={240} w={560} h={280} color={B} rot={-2} head="Mic won't turn on?" headSize={40}
      body={<>Browsers allow it only on HTTPS pages<br /><span style={{ fontSize: 26 }}>→ Cloudflare Quick Tunnel</span></>} bodySize={30} />
    <Note at={6.5} x={130} y={560} w={560} h={280} color={G} rot={1.5} head="Don't use the phone's clock" headSize={38}
      body={<><Show at={8.6} style={{ fontWeight: 900 }}>1 ms ≈ 34 cm</Show><span style={{ fontSize: 26 }}>Count samples in the recording</span></>} bodySize={32} />
    <In at={12.4} x={780} y={190} w={560}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>CAUTIONS</div>
    </In>
    <Note at={12.9} x={780} y={240} w={500} h={280} color={P} rot={1.5} head="Biosecurity" headSize={42} body="Don't go into a real pig barn to record" bodySize={30} />
    <Note at={15.4} x={1320} y={240} w={490} h={280} color={O} rot={-1.5} head="Licenses" headSize={42}
      body={<>Example clips: CC BY-NC 4.0<Show at={18.2} style={{ fontWeight: 800 }}>No commercial use<ShowSpan at={19.5}>; credit required</ShowSpan></Show></>} bodySize={30} />
    <Note at={20.8} x={780} y={570} w={1030} h={200} color={Y} rot={-1} head="A learning project" headSize={42} body="Leave pigs' health to a veterinarian" />
  </>
);

/* ───────── s15 — what this project practices + fade to black ───────── */
const LESSONS: [number, number, string, string, string][] = [[2.9, 3.6, "Answers come from measurement", "The AI writes code; your team decides what is right", Y],
  [5.9, 7.0, "Read a paper first", "then ask the AI to build it", B], [8.5, 9.2, "Agree on interfaces first", "so each person's AI can work separately", G],
  [10.5, 12.2, "Failures are data too", "change one thing at a time", O]];
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="SUMMARY" title="What This Project Practices" />
      {LESSONS.map(([at, bAt, head, body, color], i) => (
        <Note key={head} at={at} x={130 + (i % 2) * 520} y={210 + Math.floor(i / 2) * 300} w={480} h={265} color={color} rot={i % 2 ? 1.5 : -1.5}
          head={head} headSize={36} body={<Show at={bAt}>{body}</Show>} bodySize={28} />
      ))}
      <Note at={14.1} x={1230} y={225} w={580} h={340} color={V} rot={2} head="The last unit" headSize={44}
        body={<Show at={15.8}>Every prompt from the course is in the <b>Prompt Cheat Sheet</b></Show>} />
      <Scribble at={19.2} x={1240} y={650} size={64} rot={-4}>Have fun building!</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
