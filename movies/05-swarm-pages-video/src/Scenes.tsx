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
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 05</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 96, color: C.text, marginTop: 10, lineHeight: 1.15 }}>分工與發布</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 8 }}>/swarm × GitHub Pages</div>
      </div>
      <Note at={1.4} x={1000} y={150} w={400} h={240} color={P} rot={-4} head={<>只能在<br />自己電腦上玩？</>} headSize={40} />
      <Note at={3.4} x={1440} y={190} w={380} h={240} color={B} rot={3} head="一組 AI 小幫手" headSize={42} body="分工合作" />
      <SnakeBoard at={5.0} x={150} y={480} />
      <Tape at={5.0} x={330} y={458} rot={-3} />
      <Arrow at={7.0} x1={640} y1={650} x2={850} y2={650} />
      <Paper at={7.0} x={880} y={560} w={920} label="GITHUB PAGES">
        <Typed text="https://<帳號>.github.io/my-snake-game/" at={7.3} dur={1.4} cursor={false}
          style={{ fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
      </Paper>
      <Scribble at={9.9} x={940} y={770} size={66}>給朋友一個網址就能玩</Scribble>
    </>
  );
};

/* ───────── s2 — three steps + challenge ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="開場" title="三個步驟＋一個挑戰" />
    <Note at={1.9} x={130} y={230} w={390} h={290} color={Y} rot={-2} num="1" head="/swarm 分工" body="做貪食蛇" headSize={42} />
    <Note at={3.9} x={560} y={245} w={390} h={290} color={B} rot={1.5} num="2" head="GitHub CLI" body="安裝 gh、登入" headSize={42} />
    <Note at={7.2} x={990} y={230} w={390} h={290} color={G} rot={-1.5} num="3" head="發布上網" body="GitHub Pages" headSize={42} />
    <Note at={8.1} x={1420} y={245} w={390} h={290} color={O} rot={2} num="+" head="挑戰（選做）" body="擴充飛行遊戲" headSize={42} />
    <Note at={10.4} x={130} y={620} w={820} h={200} color={P} rot={-1} head="不在課程資料夾裡操作" headSize={44} body="遊戲會變成獨立的 GitHub repo" bodySize={30} />
    <Paper at={12.9} x={1040} y={610} w={760} label="在「文件」裡新建空資料夾">
      <Mono size={48}>文件/my-snake-game/</Mono>
    </Paper>
    <Scribble at={17.4} x={1080} y={800} size={58} rot={-3}>→ Open Folder 開啟</Scribble>
  </>
);

/* ───────── s3 — before you start ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="開場" title="開始之前" />
    <Note at={2.0} x={130} y={230} w={520} h={330} color={Y} rot={-2} num="1" head="工具" body="單元 01 裝好的 Git、Node.js" />
    <Note at={5.6} x={700} y={245} w={520} h={330} color={B} rot={1.5} num="2" head="GitHub 帳號"
      body={<>免費帳號即可<br /><span style={{ fontFamily: monoZ, fontSize: 28 }}>github.com/signup</span></>} />
    <Note at={7.9} x={1270} y={230} w={520} h={330} color={G} rot={-1.5} num="3" head="斜線指令" body="單元 01 補充學過" />
    <Paper at={10.8} x={130} y={650} w={1000} label="用法一樣">
      <Typed text="**/swarm** 請在這個資料夾用純 HTML…" at={11.0} dur={1.0} cursor={false} hl={C.warn}
        style={{ fontFamily: monoZ, fontSize: 38, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
    </Paper>
    <Arrow at={12.9} x1={1330} y1={735} x2={1150} y2={735} />
    <Scribble at={12.9} x={1350} y={690} size={62}>打在句子最前面</Scribble>
  </>
);

/* ───────── s4 — what /swarm does ───────── */
const helperX: [number, string][] = [[700, Y], [1080, B], [1460, G]];
export const Swarm: React.FC = () => {
  const lines = useRamp(5.0, 5.8);
  return (
    <>
      <Header chapter="/SWARM 分工" title="/swarm：一組 AI 小幫手" />
      <Paper at={0.7} x={130} y={250} w={460} label="斜線指令">
        <Mono size={84}>/swarm</Mono>
      </Paper>
      <Paper at={4.5} x={880} y={230} w={760} label="協調者">
        <div style={{ fontWeight: 900, fontSize: 46 }}>拆工作・最後驗收</div>
      </Paper>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", zIndex: 5 }} width={1920} height={1080}>
        {helperX.map(([x]) => (
          <path key={x} d={`M 1260 370 L ${x + 160} 560`} stroke={C.accent2} strokeWidth={5} strokeDasharray="14 10" fill="none" opacity={lines} />
        ))}
      </svg>
      {helperX.map(([x, color], i) => (
        <Note key={x} at={1.6 + i * 0.35} x={x} y={560} w={320} h={250} color={color} rot={i % 2 ? 2 : -2} head="小幫手" headSize={40}
          body={<Show at={7.4 + i * 0.3}><div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 8, fontWeight: 700, fontSize: 28 }}>只改自己的檔案</div></Show>} />
      ))}
      <Stamp at={10.0} x={150} y={640} text="不互相覆蓋" size={58} rot={-7} />
    </>
  );
};

/* ───────── s5 — three roles (named in the prompt; otherwise the coordinator decides) ───────── */
const Role: React.FC<{ at: number; x: number; color: string; rot: number; name: string; files: string[]; jobs: React.ReactNode; jobsAt: number }> = ({
  at, x, color, rot, name, files, jobs, jobsAt }) => (
  <Note at={at} x={x} y={420} w={520} h={430} color={color} rot={rot} head={<span style={{ fontFamily: monoZ, fontSize: 50 }}>{name}</span>}
    body={<>
      <div style={{ background: "rgba(255,255,255,0.75)", padding: "8px 16px", margin: "8px 0 14px" }}>
        {files.map((f) => <Mono key={f} size={28}>{f}</Mono>)}
      </div>
      <Show at={jobsAt}>{jobs}</Show>
    </>} />
);
export const Roles: React.FC = () => (
  <>
    <Header chapter="/SWARM 分工" title="貪食蛇：三個角色" />
    <Paper at={1.8} x={130} y={190} w={820} label="這次：在 PROMPT 裡指定">
      <Mono size={44}>@logic・@ui・@verifier</Mono>
    </Paper>
    <Note at={4.5} x={1010} y={180} w={800} h={190} color={P} rot={1.5} head="沒指定的話" headSize={40}
      body={<Show at={5.6}>協調者自己決定：派幾個、各管哪些檔案</Show>} />
    <Role at={9.1} x={130} color={Y} rot={-2} name="@logic" files={["snake.js"]} jobsAt={11.3}
      jobs={<>移動・食物・碰撞・計分<br /><span style={{ fontSize: 26 }}>不寫繪圖程式</span></>} />
    <Role at={14.1} x={700} color={B} rot={1.5} name="@ui" files={["index.html", "style.css", "main.js"]} jobsAt={14.7}
      jobs={<>畫面相關<br /><span style={{ fontSize: 26 }}>canvas 繪圖、鍵盤、分數</span></>} />
    <Role at={16.6} x={1270} color={G} rot={-1.5} name="@verifier" files={["tests/snake.test.js"]} jobsAt={17.0}
      jobs={<>只寫測試<br /><span style={{ fontSize: 26 }}>只讀不改其他檔案</span></>} />
    <Stamp at={18.2} x={1290} y={770} text="全部通過才回報" size={42} rot={-6} />
  </>
);

/* ───────── s6 — the prompt ───────── */
export const Prompt: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1：用 /swarm 分工做貪食蛇" />
    <Paper at={0.7} x={110} y={210} w={1220} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.45 }}>
        <Line at={0.9} mark={1.3}>
          <div style={{ fontFamily: monoZ, fontSize: 22, color: C.muted, marginBottom: 4 }}>前半段：遊戲需求</div>
          <span style={{ color: C.warn, fontWeight: 800 }}>/swarm</span> 請在這個資料夾用純 HTML、CSS、JavaScript 做一個「貪食蛇」遊戲：不要用 npm、Vite 或外部 CDN，要能直接雙擊 index.html 開啟。
          用方向鍵或 WASD 控制方向；吃到食物會變長並加分；撞牆或撞到自己就結束。畫面顯示分數、最高分和「再玩一次」按鈕。
        </Line>
        <Line at={1.4} mark={16.4}>
          <div style={{ fontFamily: monoZ, fontSize: 22, color: C.muted, marginBottom: 4 }}>後半段：分工</div>
          請拆成幾個具名角色，每個角色只能改自己的檔案：<b>@logic</b>、<b>@ui</b>、<b>@verifier</b>。協調者只負責分工和最後驗收。完成後列出檔案清單和測試結果。
        </Line>
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1390, top: 220, width: 420 }}>
      <Chip at={2.9} text="純 HTML・CSS・JS" color={Y} size={30} />
      <Chip at={6.7} text="不用 npm・CDN" color={P} size={30} />
      <Chip at={9.5} text="雙擊 index.html" color={B} size={30} />
      <Chip at={12.2} text="方向鍵控制" color={G} size={30} />
      <Chip at={13.6} text="分數・最高分・再玩一次" color={O} size={30} />
    </div>
    <Note at={17.2} x={1390} y={650} w={420} h={170} color={V} rot={2} head="檔案清單＋測試結果" headSize={34} />
  </>
);

/* ───────── s7 — play a round ───────── */
const checks: [number, string, string][] = [[7.6, "方向鍵轉彎", Y], [8.8, "吃到會變長", B], [10.1, "撞到就結束", G], [11.3, "最高分還在", O], [13.7, "再玩一次", V]];
export const PlayCheck: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="自己玩一輪，檢查是否完成" />
    <Note at={0.6} x={130} y={220} w={600} h={190} color={P} rot={-2} head="測試通過 ≠ 好玩" headSize={50} />
    <Paper at={2.5} x={800} y={230} w={640} label="自己玩一輪">
      <Mono size={40}>雙擊 index.html</Mono>
    </Paper>
    {checks.map(([at, text, color], i) => (
      <In key={text} at={at} x={130 + i * 340} y={460} w={300} style={{ rotate: `${i % 2 ? 2 : -2}deg` }}>
        <div style={{ background: color, height: 210, padding: "24px 26px", boxSizing: "border-box", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
          <Check at={at + 0.25} />
          <div style={{ fontWeight: 900, fontSize: 38, marginTop: 14 }}>{text}</div>
        </div>
      </In>
    ))}
    <In at={14.9} x={130} y={740} w={360}>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: C.text, marginTop: 14 }}>哪裡不對？</div>
    </In>
    <In at={15.7} x={430} y={730} w={900}>
      <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
        fontWeight: 700, fontSize: 34, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        <Typed text="撞到自己沒有結束，請幫我修。" at={15.9} dur={1.0} cursor={false} style={{ color: "#fff" }} />
      </div>
    </In>
  </>
);

/* ───────── s8 — Preview ───────── */
export const Preview: React.FC = () => {
  const strike = useRamp(7.7, 8.2);
  return (
    <>
      <Header chapter="STEP 1" title="/swarm 是 Preview 功能" />
      <Note at={0.6} x={130} y={230} w={560} h={300} color={O} rot={-2} head="Preview" headSize={64}
        body={<Show at={3.8}>額度消耗比一般對話快</Show>} />
      <Paper at={5.0} x={780} y={230} w={1010} label="找不到 /swarm？">
        <div style={{ position: "relative", display: "inline-block" }}>
          <Mono size={40}><span style={{ color: C.warn }}>/swarm</span> 請在這個資料夾用純 HTML…</Mono>
          <div style={{ position: "absolute", left: -6, top: 30, width: 150 * strike, height: 7, background: C.warn, borderRadius: 4 }} />
        </div>
      </Paper>
      <Scribble at={7.7} x={820} y={430} size={58}>刪掉開頭的 /swarm</Scribble>
      <Note at={10.1} x={780} y={580} w={720} h={210} color={G} rot={1.5} head="由一個 AI 自己做完" headSize={46} body="同一個遊戲" />
    </>
  );
};

/* ───────── s9 — install gh ───────── */
export const InstallGh: React.FC = () => (
  <>
    <Header chapter="GITHUB CLI" title="Step 2：安裝 GitHub CLI" />
    <Paper at={0.6} x={130} y={230} w={880} label="TERMINAL">
      <Typed text="$ gh --version" at={0.9} dur={0.7} cursor={false} style={{ fontFamily: monoZ, fontSize: 40, fontWeight: 600, color: C.cardInk }} />
    </Paper>
    <Note at={2.8} x={1100} y={220} w={690} h={260} color={B} rot={2} head={<span style={{ fontFamily: monoZ, fontSize: 64 }}>gh</span>}
      body={<Show at={4.5}>GitHub 官方的命令列工具</Show>} />
    <div style={{ position: "absolute", left: 140, top: 430, width: 900 }}>
      <Chip at={6.4} text="登入" color={Y} size={40} />
      <Chip at={7.9} text="建立 repo" color={G} size={40} />
      <Chip at={8.8} text="開啟 Pages" color={O} size={40} />
    </div>
    <Note at={10.5} x={130} y={600} w={700} h={210} color={G} rot={-1.5} head="單元 01 裝過了？" headSize={42} body="AI 只會回報版本" />
    <Note at={13.6} x={940} y={590} w={850} h={220} color={P} rot={1.5} head="剛裝好 gh" headSize={42} body="完全關閉 Antigravity，再重新開啟" />
  </>
);

/* ───────── s10 — login without a token ───────── */
export const Login: React.FC = () => {
  const strike = useRamp(2.9, 3.4);
  return (
    <>
      <Header chapter="GITHUB CLI" title="登入 GitHub：不用 Token" />
      <Paper at={0.6} x={130} y={220} w={880} label="AI 在背景執行">
        <Typed text="$ gh auth login --web" at={0.9} dur={0.8} cursor={false} style={{ fontFamily: monoZ, fontSize: 40, fontWeight: 600, color: C.cardInk }} />
      </Paper>
      <Note at={2.5} x={1100} y={210} w={690} h={190} color={O} rot={2} headSize={40} body="不需要"
        head={<span style={{ position: "relative" }}>Personal Access Token
          <span style={{ position: "absolute", left: 0, top: "52%", width: `${strike * 100}%`, height: 6, background: C.warn }} /></span>} />
      <Paper at={5.6} x={130} y={460} w={560} label="一次性驗證碼">
        <Mono size={72}>ABCD-1234</Mono>
      </Paper>
      <Paper at={6.3} x={760} y={460} w={760} label="登入網址">
        <Mono size={44}>github.com/login/device</Mono>
      </Paper>
      <Scribble at={7.8} x={1540} y={520} size={50} rot={-6}>輸入・授權</Scribble>
      <In at={10.0} x={130} y={720} w={560}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, background: G, padding: "16px 26px", boxShadow: "0 12px 18px rgba(0,0,0,0.25)" }}>
          <Check at={10.2} size={44} />
          <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 38, color: INK }}>登入成功</div>
        </div>
      </In>
      <Paper at={10.8} x={760} y={690} w={1030} label="GIT EMAIL">
        <Mono size={30}>&lt;ID&gt;+&lt;帳號&gt;@users.noreply.github.com</Mono>
      </Paper>
    </>
  );
};

/* ───────── s11 — publish to Pages ───────── */
const pubSteps: [number, string, string, string][] = [
  [7.6, "確認已登入", "gh auth status", Y], [8.7, "第一次 commit", "git init・commit", B], [10.2, "公開 repo", "gh repo create", G], [12.3, "開啟 Pages", "gh api", O]];
export const Publish: React.FC = () => (
  <>
    <Header chapter="發布上網" title="Step 3：發布到 GitHub Pages" />
    <Note at={3.9} x={130} y={210} w={440} h={220} color={G} rot={-2} head="純 HTML" headSize={48} body={<Show at={5.1}>不需要建置</Show>} />
    <Note at={13.7} x={640} y={215} w={500} h={200} color={P} rot={1.5} head="先讓你確認" headSize={42} body="repo 名稱" />
    <Paper at={15.8} x={1210} y={220} w={600} label="網址">
      <Typed text="<帳號>.github.io/my-snake-game/" at={16.0} dur={1.0} cursor={false} style={{ fontFamily: monoZ, fontSize: 30, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
    </Paper>
    <Scribble at={17.1} x={1230} y={370} size={48} rot={-3}>約 1–2 分鐘後生效</Scribble>
    <In at={6.3} x={130} y={455} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>PROMPT 分四步</div>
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
    <Header chapter="發布上網" title="發布前後要注意" />
    <Note at={1.9} x={130} y={220} w={520} h={450} color={P} rot={-2} head={<Bang text="公開 repo" />}
      body={<>任何人都看得到<br />裡面所有檔案<Show at={4.0} style={{ fontWeight: 900, marginTop: 18 }}>密碼、金鑰、私人資料<br />不要放進去</Show></>} />
    <Note at={5.9} x={700} y={235} w={520} h={450} color={O} rot={1.5} head={<Bang text="公用電腦" />}
      body={<>用完請 AI 登出<Show at={7.1} style={{ background: "rgba(255,255,255,0.75)", padding: "8px 14px", marginTop: 18 }}><Mono size={30}>gh auth logout</Mono></Show></>} />
    <Note at={10.5} x={1270} y={220} w={520} h={450} color={B} rot={-1.5} head={<span style={{ fontSize: 64 }}>Vite</span>}
      body={<>記憶翻牌也想發布？<Show at={12.5} style={{ fontWeight: 900, marginTop: 14 }}>要先建置</Show>
        <Show at={14.9} style={{ marginTop: 14 }}>再用 GitHub Actions 發布</Show></>} />
  </>
);

/* ───────── s13 — challenge: Sky Glider (prompt excerpt from README, roles boxed as they are named) ───────── */
const RoleLine: React.FC<{ at: number; mark: number; name: string; files: string; job: string }> = ({ at, mark, name, files, job }) => (
  <Line at={at} mark={mark}>
    <b style={{ fontFamily: monoZ }}>{name}</b><span style={{ fontFamily: monoZ, fontSize: 24, color: C.muted }}>（只改 {files}）</span>
    <div style={{ marginTop: 2 }}>{job}</div>
  </Line>
);
export const Challenge: React.FC = () => (
  <>
    <Header chapter="挑戰" title="挑戰：擴充天際滑翔（選做）" />
    <Paper at={2.6} x={110} y={200} w={1170} label="PROMPT（節錄，完整版見 README）">
      <div style={{ fontSize: 31, lineHeight: 1.4 }}>
        <Line at={2.8}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/swarm</span> 請基於 <span style={{ fontFamily: monoZ }}>@samples/swarm-sky-glider/</span> 目前的架構，
          不引入外部套件，加入 3 項新功能，<span style={{ fontWeight: 800 }}>嚴格維持 4 角色檔案所有權邊界</span>（@coordinator 只拆工與驗收）：
        </Line>
        <RoleLine at={5.8} mark={8.2} name="@world" files="src/terrain_math.js、src/world.js" job="第 4 種「極光」夜間天空，加上高空上升氣流區域" />
        <RoleLine at={6.1} mark={9.2} name="@physics" files="src/player.js" job="飛入氣流區時的「風切與上升氣流」物理效果" />
        <RoleLine at={6.4} mark={9.9} name="@gameplay" files="src/gameplay.js、src/main.js、index.html" job="計時挑戰與 localStorage 前 3 名排行榜" />
        <RoleLine at={6.7} mark={10.6} name="@verifier" files="tests/world_math.test.mjs" job="擴充單元測試，node --test 全數通過後再回報" />
      </div>
    </Paper>
    <Paper at={0.6} x={1340} y={200} w={470} label="SKY GLIDER">
      <div style={{ fontWeight: 900, fontSize: 52 }}>天際滑翔</div>
      <Show at={2.7} style={{ fontSize: 28, marginTop: 8 }}>專為練習 /swarm<br />做的飛行遊戲</Show>
    </Paper>
    <Note at={12.0} x={1350} y={530} w={460} h={280} color={B} rot={2} head="怎麼玩" headSize={40}
      body={<><div style={{ fontWeight: 800 }}>ES modules<br />要用網頁伺服器開</div><Show at={14.8} style={{ marginTop: 10 }}>請 AI 啟動本機伺服器</Show></>} />
  </>
);

/* ───────── s14 — takeaways + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="總結" title="學到的事" />
      <Note at={1.4} x={130} y={220} w={520} h={360} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/swarm</span>}
        body={<>各管各的檔案<Show at={4.0}>驗收通過才回報</Show></>} />
      <Note at={4.8} x={700} y={235} w={520} h={360} color={B} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>gh</span>}
        body={<>登入<ShowSpan at={6.3}>・建立 repo</ShowSpan><ShowSpan at={7.6}>・開啟 Pages</ShowSpan></>} />
      <Note at={8.5} x={1270} y={220} w={540} h={360} color={O} rot={-1.5} head="下一步：單元 06" headSize={42}
        body={<Show at={9.9}>用 /browser 讓 AI<br />填網頁表單</Show>} />
      <Scribble at={10.6} x={420} y={700} size={80}>動手試試看！</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
