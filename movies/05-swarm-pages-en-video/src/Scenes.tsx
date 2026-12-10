import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 05 swarm-pages — kraft paper + sticky notes (same look as units 00–04). Every `at` is scene seconds (voice starts after lead).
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


/* ───────── s1 — opening ───────── */
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI WORKSHOP · UNIT 05</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 92, color: C.text, marginTop: 10, lineHeight: 1.15 }}>Team Up &amp; Publish</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 8 }}>/swarm × GitHub Pages</div>
      </div>
      <Note at={1.6} x={1040} y={150} w={400} h={240} color={P} rot={-4} head={<>Only on your<br />own computer?</>} headSize={40} />
      <Note at={5.2} x={1470} y={190} w={360} h={240} color={B} rot={3} head="A team of AI helpers" headSize={40} body="working together" />
      <SnakeBoard at={7.3} x={150} y={480} />
      <Tape at={7.3} x={330} y={458} rot={-3} />
      <Arrow at={9.6} x1={640} y1={650} x2={850} y2={650} />
      <Paper at={9.6} x={880} y={560} w={920} label="GITHUB PAGES">
        <Typed text="https://<username>.github.io/my-snake-game/" at={9.9} dur={1.4} cursor={false}
          style={{ fontFamily: monoZ, fontSize: 33, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
      </Paper>
      <Scribble at={11.3} x={940} y={770} size={62}>One link, and a friend can play</Scribble>
    </>
  );
};

/* ───────── s2 — three steps + challenge ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Three steps + a challenge" />
    <Note at={2.6} x={130} y={230} w={390} h={300} color={Y} rot={-2} num="1" head="/swarm" body="Build Snake as a team" headSize={42} />
    <Note at={4.6} x={560} y={245} w={390} h={300} color={B} rot={1.5} num="2" head="GitHub CLI" body="Install gh, sign in" headSize={42} />
    <Note at={6.9} x={990} y={230} w={390} h={300} color={G} rot={-1.5} num="3" head="Publish" body="GitHub Pages" headSize={42} />
    <Note at={9.5} x={1420} y={245} w={390} h={300} color={O} rot={2} num="+" head="Challenge" body="Optional: extend a flight game" headSize={42} />
    <Note at={11.8} x={130} y={620} w={820} h={200} color={P} rot={-1} head="Not in the course folder" headSize={44} body="The game becomes its own GitHub repo" bodySize={30} />
    <Paper at={14.1} x={1040} y={610} w={760} label="NEW EMPTY FOLDER IN DOCUMENTS">
      <Mono size={44}>Documents/my-snake-game/</Mono>
    </Paper>
    <Scribble at={17.4} x={1080} y={800} size={58} rot={-3}>→ open it with Open Folder</Scribble>
  </>
);

/* ───────── s3 — before you start ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="OPENING" title="Before you start" />
    <Note at={2.9} x={130} y={230} w={520} h={330} color={Y} rot={-2} num="1" head="Tools" body="Git and Node.js from Unit 01" />
    <Note at={4.6} x={700} y={245} w={520} h={330} color={B} rot={1.5} num="2" head="GitHub account"
      body={<>A free account is fine<br /><span style={{ fontFamily: monoZ, fontSize: 28 }}>github.com/signup</span></>} />
    <Note at={6.2} x={1270} y={230} w={520} h={330} color={G} rot={-1.5} num="3" head="Slash commands" body="From the Unit 01 Supplement" />
    <Paper at={8.9} x={130} y={650} w={1000} label="SAME WAY">
      <Typed text="**/swarm** In this folder, build a…" at={9.1} dur={1.0} cursor={false} hl={C.warn}
        style={{ fontFamily: monoZ, fontSize: 38, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
    </Paper>
    <Arrow at={11.1} x1={1330} y1={735} x2={1150} y2={735} />
    <Scribble at={11.1} x={1350} y={690} size={60}>type it first</Scribble>
  </>
);

/* ───────── s4 — what /swarm does ───────── */
const helperX: [number, string][] = [[700, Y], [1080, B], [1460, G]];
export const Swarm: React.FC = () => {
  const lines = useRamp(5.4, 6.2);
  return (
    <>
      <Header chapter="/SWARM" title="/swarm: a team of AI helpers" />
      <Paper at={0.6} x={130} y={250} w={460} label="SLASH COMMAND">
        <Mono size={84}>/swarm</Mono>
      </Paper>
      <Paper at={4.3} x={880} y={230} w={760} label="COORDINATOR">
        <div style={{ fontWeight: 900, fontSize: 42 }}>Splits work · final check</div>
      </Paper>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 5 }} width={1920} height={1080}>
        {helperX.map(([x]) => (
          <path key={x} d={`M 1260 370 L ${x + 160} 560`} stroke={C.accent2} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={lines} />
        ))}
      </svg>
      {helperX.map(([x, color], i) => (
        <Note key={x} at={1.6 + i * 0.35} x={x} y={560} w={320} h={250} color={color} rot={i % 2 ? 2 : -2} head="Helper" headSize={40}
          body={<Show at={9.2 + i * 0.3}><div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 8, fontWeight: 700, fontSize: 28 }}>Own files only</div></Show>} />
      ))}
      <Stamp at={10.8} x={150} y={560} text="No overwriting" size={46} rot={-7} />
    </>
  );
};

/* ───────── s5 — three roles (named in the prompt; otherwise the coordinator decides) ───────── */
const Role: React.FC<{ at: number; x: number; color: string; rot: number; name: string; files: string[]; jobs: React.ReactNode; jobsAt: number }> = ({
  at, x, color, rot, name, files, jobs, jobsAt }) => (
  <Note at={at} x={x} y={430} w={520} h={420} color={color} rot={rot} head={<span style={{ fontFamily: monoZ, fontSize: 50 }}>{name}</span>}
    body={<>
      <div style={{ background: "rgba(255,255,255,0.75)", padding: "8px 16px", margin: "8px 0 14px" }}>
        {files.map((f) => <Mono key={f} size={28}>{f}</Mono>)}
      </div>
      <Show at={jobsAt}>{jobs}</Show>
    </>} />
);
export const Roles: React.FC = () => (
  <>
    <Header chapter="/SWARM" title="Snake: three roles" />
    <Paper at={2.5} x={130} y={190} w={820} label="THIS TIME: NAMED IN THE PROMPT">
      <Mono size={42}>@logic · @ui · @verifier</Mono>
    </Paper>
    <Note at={4.3} x={1010} y={180} w={800} h={215} color={P} rot={1.5} head="If you don't name them" headSize={40}
      body={<Show at={5.4}>the coordinator decides how many helpers, and which files each one owns</Show>} />
    <Role at={11.1} x={130} color={Y} rot={-2} name="@logic" files={["snake.js"]} jobsAt={13.2}
      jobs={<>Movement · food · collisions · score<br /><span style={{ fontSize: 26 }}>no drawing code</span></>} />
    <Role at={16.3} x={700} color={B} rot={1.5} name="@ui" files={["index.html", "style.css", "main.js"]} jobsAt={17.1}
      jobs={<>The screen<br /><span style={{ fontSize: 26 }}>canvas drawing, keys, score</span></>} />
    <Role at={19.2} x={1270} color={G} rot={-1.5} name="@verifier" files={["tests/snake.test.js"]} jobsAt={19.7}
      jobs={<>Tests only<br /><span style={{ fontSize: 26 }}>reads other files, never edits them</span></>} />
    <Stamp at={21.4} x={1150} y={800} text="Report when all pass" size={32} rot={-5} />
  </>
);

/* ───────── s6 — the prompt ───────── */
export const Prompt: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1: build Snake with /swarm" />
    <Paper at={0.7} x={110} y={200} w={1230} label="PROMPT">
      <div style={{ fontSize: 26, lineHeight: 1.42 }}>
        <Line at={0.9} mark={1.3}>
          <div style={{ fontFamily: monoZ, fontSize: 22, color: C.muted, marginBottom: 4 }}>FIRST HALF: THE GAME</div>
          <span style={{ color: C.warn, fontWeight: 800 }}>/swarm</span> In this folder, build a "Snake" game with plain HTML, CSS, and JavaScript: no npm, no Vite, no external CDN.
          It must open by double-clicking index.html, so use regular &lt;script&gt; tags, not ES modules. Arrow keys or WASD steer the snake; eating food makes it longer
          and adds to the score; hitting a wall or itself ends the game. Show the score, the best score (saved in the browser), and a "Play Again" button.
        </Line>
        <Line at={1.4} mark={16.3}>
          <div style={{ fontFamily: monoZ, fontSize: 22, color: C.muted, marginBottom: 4 }}>SECOND HALF: SPLIT THE WORK</div>
          Split the work into named roles; each role may edit only its own files: <b>@logic</b>, <b>@ui</b>, <b>@verifier</b>.
          The coordinator only splits the work and checks the final result. When done, list the files and the test results.
        </Line>
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1385, top: 220, width: 450 }}>
      <Chip at={3.5} text="Plain HTML · CSS · JS" color={Y} size={27} />
      <Chip at={5.5} text="No npm · no CDN" color={P} size={27} />
      <Chip at={8.6} text="Double-click index.html" color={B} size={27} />
      <Chip at={10.5} text="Arrow keys" color={G} size={27} />
      <Chip at={12.9} text="Score · best · Play Again" color={O} size={27} />
    </div>
    <Note at={19.4} x={1390} y={660} w={420} h={170} color={V} rot={2} head="File list + test results" headSize={34} />
  </>
);

/* ───────── s7 — play a round ───────── */
const checks: [number, string, string][] = [[8.3, "Turns", Y], [9.0, "Grows when it eats", B], [10.4, "Stops on a crash", G], [12.0, "Best score kept", O], [14.9, "Play Again works", V]];
export const PlayCheck: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Play a round yourself" />
    <Note at={0.6} x={130} y={220} w={600} h={190} color={P} rot={-2} head="Tests pass ≠ fun" headSize={50} />
    <Paper at={3.0} x={800} y={230} w={640} label="PLAY IT YOURSELF">
      <Mono size={38}>Double-click index.html</Mono>
    </Paper>
    {checks.map(([at, text, color], i) => (
      <In key={text} at={at} x={130 + i * 340} y={460} w={300} style={{ rotate: `${i % 2 ? 2 : -2}deg` }}>
        <div style={{ background: color, height: 220, padding: "24px 26px", boxSizing: "border-box", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
          <Check at={at + 0.25} />
          <div style={{ fontWeight: 900, fontSize: 36, marginTop: 12, lineHeight: 1.15 }}>{text}</div>
        </div>
      </In>
    ))}
    <In at={16.5} x={130} y={750} w={380}>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: C.text, marginTop: 14 }}>Something wrong?</div>
    </In>
    <In at={17.3} x={520} y={740} w={900}>
      <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
        fontWeight: 700, fontSize: 32, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        <Typed text="It doesn't end when it hits itself. Please fix it." at={17.5} dur={1.0} cursor={false} style={{ color: "#fff" }} />
      </div>
    </In>
  </>
);

/* ───────── s8 — Preview ───────── */
export const Preview: React.FC = () => {
  const strike = useRamp(8.5, 9.0);
  return (
    <>
      <Header chapter="STEP 1" title="/swarm is a Preview feature" />
      <Note at={1.4} x={130} y={230} w={560} h={300} color={O} rot={-2} head="Preview" headSize={64}
        body={<Show at={2.9}>Uses your quota faster than a normal conversation</Show>} />
      <Paper at={5.5} x={780} y={230} w={1010} label="NO /swarm WHEN YOU TYPE A SLASH?">
        <div style={{ position: "relative", display: "inline-block" }}>
          <Mono size={40}><span style={{ color: C.warn }}>/swarm</span> In this folder, build…</Mono>
          <div style={{ position: "absolute", left: -6, top: 30, width: 150 * strike, height: 7, background: C.warn, borderRadius: 4 }} />
        </div>
      </Paper>
      <Scribble at={8.5} x={820} y={430} size={58}>delete /swarm from the start</Scribble>
      <Note at={11.4} x={780} y={580} w={720} h={210} color={G} rot={1.5} head="One AI builds it alone" headSize={46} body="the same game" />
    </>
  );
};

/* ───────── s9 — install gh ───────── */
export const InstallGh: React.FC = () => (
  <>
    <Header chapter="GITHUB CLI" title="Step 2: install GitHub CLI" />
    <Paper at={0.6} x={130} y={230} w={880} label="TERMINAL">
      <Typed text="$ gh --version" at={0.9} dur={0.7} cursor={false} style={{ fontFamily: monoZ, fontSize: 40, fontWeight: 600, color: C.cardInk }} />
    </Paper>
    <Note at={2.7} x={1100} y={220} w={690} h={260} color={B} rot={2} head={<span style={{ fontFamily: monoZ, fontSize: 64 }}>gh</span>}
      body={<Show at={3.6}>GitHub's official command-line tool</Show>} />
    <div style={{ position: "absolute", left: 140, top: 430, width: 900 }}>
      <Chip at={7.3} text="Sign in" color={Y} size={40} />
      <Chip at={8.1} text="Create a repo" color={G} size={40} />
      <Chip at={9.5} text="Turn on Pages" color={O} size={40} />
    </div>
    <Note at={10.4} x={130} y={600} w={700} h={210} color={G} rot={-1.5} head="Installed in Unit 01?" headSize={42} body="The AI just reports the version" />
    <Note at={14.7} x={900} y={590} w={890} h={220} color={P} rot={1.5} head="Just installed gh?" headSize={42} body="Quit Antigravity completely, then reopen it" />
  </>
);

/* ───────── s10 — login without a token ───────── */
export const Login: React.FC = () => {
  const strike = useRamp(3.0, 3.5);
  return (
    <>
      <Header chapter="GITHUB CLI" title="Sign in to GitHub: no token" />
      <Paper at={0.6} x={130} y={220} w={880} label="THE AI RUNS">
        <Typed text="$ gh auth login --web" at={0.9} dur={0.8} cursor={false} style={{ fontFamily: monoZ, fontSize: 40, fontWeight: 600, color: C.cardInk }} />
      </Paper>
      <Note at={2.6} x={1100} y={210} w={690} h={190} color={O} rot={2} headSize={40} body="not needed"
        head={<span style={{ position: "relative" }}>Personal Access Token
          <span style={{ position: "absolute", left: 0, top: "52%", width: `${strike * 100}%`, height: 6, background: C.warn }} /></span>} />
      <Paper at={5.0} x={130} y={460} w={560} label="ONE-TIME CODE">
        <Mono size={72}>ABCD-1234</Mono>
      </Paper>
      <Paper at={6.2} x={760} y={460} w={760} label="SIGN-IN LINK">
        <Mono size={44}>github.com/login/device</Mono>
      </Paper>
      <Scribble at={7.1} x={1545} y={520} size={50} rot={-6}>enter · approve</Scribble>
      <In at={10.7} x={130} y={720} w={560}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: G, padding: "16px 26px", boxShadow: "0 12px 18px rgba(0,0,0,0.25)" }}>
          <Check at={10.9} size={44} />
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: INK }}>Signed in</div>
        </div>
      </In>
      <Paper at={12.6} x={760} y={690} w={1030} label="GIT EMAIL">
        <Mono size={30}>&lt;ID&gt;+&lt;username&gt;@users.noreply.github.com</Mono>
      </Paper>
    </>
  );
};

/* ───────── s11 — publish to Pages ───────── */
const pubSteps: [number, string, string, string][] = [
  [7.8, "Check sign-in", "gh auth status", Y], [9.0, "First commit", "git init · commit", B], [11.0, "Public repo", "gh repo create", G], [13.4, "Turn on Pages", "gh api", O]];
export const Publish: React.FC = () => (
  <>
    <Header chapter="PUBLISH" title="Step 3: publish to GitHub Pages" />
    <Note at={3.4} x={130} y={210} w={440} h={220} color={G} rot={-2} head="Plain HTML" headSize={48} body={<Show at={5.2}>no build step</Show>} />
    <Note at={14.4} x={630} y={215} w={500} h={200} color={P} rot={1.5} head="You confirm first" headSize={42} body="the repo name" />
    <Paper at={17.2} x={1180} y={220} w={650} label="LINK">
      <Typed text="<username>.github.io/my-snake-game/" at={17.4} dur={1.0} cursor={false} style={{ fontFamily: monoZ, fontSize: 26, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
    </Paper>
    <Scribble at={18.9} x={1220} y={370} size={48} rot={-3}>live in 1–2 minutes</Scribble>
    <In at={6.0} x={130} y={455} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>THE PROMPT, IN FOUR STEPS</div>
    </In>
    {pubSteps.map(([at, head, body, color], i) => (
      <Note key={head} at={at} x={130 + i * 425} y={510} w={385} h={290} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={head} headSize={40}
        body={<span style={{ fontFamily: monoZ, fontSize: 26 }}>{body}</span>} />
    ))}
  </>
);

/* ───────── s12 — cautions ───────── */
const Bang: React.FC<{ text: string }> = ({ text }) => <><span style={{ fontFamily: handZ, fontSize: 80, color: C.warn }}>!</span> {text}</>;
export const Cautions: React.FC = () => (
  <>
    <Header chapter="PUBLISH" title="Before and after you publish" />
    <Note at={1.3} x={130} y={220} w={520} h={460} color={P} rot={-2} head={<Bang text="Public repo" />}
      body={<>Anyone can see every file<Show at={4.2} style={{ fontWeight: 900, marginTop: 18 }}>Keep passwords, keys, and private data out</Show></>} />
    <Note at={7.4} x={700} y={235} w={520} h={460} color={O} rot={1.5} head={<Bang text="Shared computer" />}
      body={<>Ask the AI to sign out when you're done<Show at={10.1} style={{ background: "rgba(255,255,255,0.75)", padding: "8px 14px", marginTop: 18 }}><Mono size={30}>gh auth logout</Mono></Show></>} />
    <Note at={12.7} x={1270} y={220} w={520} h={460} color={B} rot={-1.5} head={<span style={{ fontSize: 64 }}>Vite</span>}
      body={<>Publishing Memory Match too?<Show at={17.5} style={{ fontWeight: 900, marginTop: 14 }}>Build it first</Show>
        <Show at={19.3} style={{ marginTop: 14 }}>then publish with GitHub Actions</Show></>} />
  </>
);

/* ───────── s13 — challenge: Sky Glider (prompt excerpt from README, roles boxed as they are named) ───────── */
const RoleLine: React.FC<{ at: number; mark: number; name: string; files: string; job: string }> = ({ at, mark, name, files, job }) => (
  <Line at={at} mark={mark}>
    <b style={{ fontFamily: monoZ }}>{name}</b><span style={{ fontFamily: monoZ, fontSize: 22, color: C.muted }}> (only {files})</span>
    <div style={{ marginTop: 2 }}>{job}</div>
  </Line>
);
export const Challenge: React.FC = () => (
  <>
    <Header chapter="CHALLENGE" title="Challenge: extend Sky Glider (optional)" />
    <Paper at={3.6} x={110} y={200} w={1190} label="PROMPT (EXCERPT, FULL VERSION IN THE README)">
      <div style={{ fontSize: 27, lineHeight: 1.38 }}>
        <Line at={3.8}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/swarm</span> Based on the current architecture in <span style={{ fontFamily: monoZ }}>@samples/swarm-sky-glider/</span>,
          add three features without any external packages. <span style={{ fontWeight: 800 }}>Keep the file ownership of the four roles strictly</span> (the coordinator only splits the work and checks the result):
        </Line>
        <RoleLine at={5.9} mark={8.8} name="@world" files="src/terrain_math.js, src/world.js" job="a fourth sky theme, “Aurora”, plus updraft zones high in the sky" />
        <RoleLine at={6.2} mark={9.9} name="@physics" files="src/player.js" job="extra lift and a slight sideways wind inside an updraft" />
        <RoleLine at={6.5} mark={10.6} name="@gameplay" files="src/gameplay.js, src/main.js, index.html" job="a timed challenge with a top-3 best-time leaderboard" />
        <RoleLine at={6.8} mark={12.2} name="@verifier" files="tests/world_math.test.mjs" job="extend the tests; report only after node --test passes" />
      </div>
    </Paper>
    <Paper at={0.6} x={1360} y={200} w={450} label="SKY GLIDER">
      <div style={{ fontWeight: 900, fontSize: 52 }}>Sky Glider</div>
      <Show at={2.8} style={{ fontSize: 28, marginTop: 8 }}>A flight game made for<br />practicing /swarm</Show>
    </Paper>
    <Note at={13.1} x={1360} y={530} w={450} h={290} color={B} rot={2} head="How to play" headSize={40}
      body={<><div style={{ fontWeight: 800 }}>ES modules need<br />a web server</div><Show at={15.0} style={{ marginTop: 10 }}>Ask the AI to start a local server</Show></>} />
  </>
);

/* ───────── s14 — takeaways + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="RECAP" title="What you learned" />
      <Note at={1.4} x={130} y={220} w={520} h={360} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/swarm</span>}
        body={<>Each helper owns its own files<Show at={4.5} style={{ marginTop: 12 }}>reports only after the checks pass</Show></>} />
      <Note at={7.1} x={700} y={235} w={520} h={360} color={B} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>gh</span>}
        body={<>Sign in<ShowSpan at={9.0}> · create a repo</ShowSpan><ShowSpan at={10.5}> · turn on Pages</ShowSpan></>} />
      <Note at={11.6} x={1270} y={220} w={540} h={360} color={O} rot={-1.5} head="Next: Unit 06" headSize={42}
        body={<Show at={13.2}>/browser lets the AI<br />fill in web forms</Show>} />
      <Scribble at={14.6} x={420} y={700} size={80}>Try it yourself!</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
