import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 07 codebase — kraft paper + sticky notes (same look as units 00–04). Every `at` is scene seconds (voice starts after lead).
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
const flow: [number, string, string][] = [[7.5, "讀懂", Y], [11.3, "安裝", B], [12.1, "轉檔", G], [12.9, "寫小工具", O]];
export const Opening: React.FC = () => {
  const t = useIn(0.6, 14);
  return (
    <>
      <div style={{ position: "absolute", left: 150, top: 140, opacity: t, translate: `${(1 - t) * -40}px 0px` }}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 07</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 96, color: C.text, marginTop: 10, lineHeight: 1.15 }}>讀懂別人的程式碼</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 8 }}>開源專案 × MarkItDown</div>
      </div>
      <Note at={1.0} x={1080} y={140} w={340} h={230} color={G} rot={-4} head={<>GitHub 上<br />好用的開源工具</>} headSize={38} />
      <Note at={3.5} x={1460} y={180} w={350} h={250} color={P} rot={3} head="README" headSize={46} body={<>寫給工程師看<Show at={6.6}>安裝步驟又長</Show></>} />
      {flow.map(([at, text, color], i) => (
        <Note key={text} at={at} x={150 + i * 420} y={560} w={360} h={200} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={text} headSize={46} />
      ))}
      {flow.slice(1).map(([at], i) => <Arrow key={at} at={at - 0.2} x1={515 + i * 420} y1={660} x2={565 + i * 420} y2={660} />)}
      <Scribble at={8.6} x={160} y={810} size={58}>請 AI 帶你讀懂一個真實的開源專案</Scribble>
    </>
  );
};

/* ───────── s2 — the project ───────── */
const fmts: [number, string, string][] = [[4.3, "PDF", P], [4.6, "Word", B], [4.9, "PowerPoint", O], [6.3, "Excel", G]];
export const Project: React.FC = () => (
  <>
    <Header chapter="開場" title="練習專案：MarkItDown" />
    <Tape at={0.6} x={480} y={190} rot={-3} />
    <Paper at={0.6} x={130} y={210} w={900} label="MICROSOFT 的開源專案">
      <Mono size={42}>github.com/microsoft/markitdown</Mono>
    </Paper>
    <div style={{ position: "absolute", left: 140, top: 440, width: 560 }}>
      {fmts.map(([at, text, color]) => <Chip key={text} at={at} text={text} color={color} size={40} />)}
      <Show at={6.6}><div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: C.text }}>…等檔案</div></Show>
    </div>
    <Arrow at={7.0} x1={720} y1={560} x2={870} y2={560} />
    <Paper at={7.2} x={900} y={420} w={520} label="MARKDOWN 純文字">
      <Mono size={32}># 標題<br />- 重點一<br />| 表格 | 欄位 |</Mono>
    </Paper>
    <Note at={9.1} x={1480} y={420} w={330} h={220} color={Y} rot={3} head="交給 AI" body="比較好讀" headSize={44} />
    <Stamp at={9.8} x={1160} y={180} text="MIT 授權" size={64} rot={-6} />
    <Scribble at={11.6} x={900} y={740} size={60}>可以自由使用</Scribble>
  </>
);

/* ───────── s3 — five steps + challenge ───────── */
const steps: [number, string, string, string, string][] = [
  [2.0, "1", "看懂", "下載、讀 README", Y], [2.7, "2", "安裝", ".venv 虛擬環境", B], [3.0, "3", "試轉", "四種測試檔", G],
  [3.4, "4", "讀程式", "PDF 怎麼轉", O], [4.0, "5", "小工具", "batch_convert.py", V], [4.8, "+", "挑戰", "跑專案測試", P]];
export const Steps: React.FC = () => (
  <>
    <Header chapter="開場" title="五個步驟＋一個挑戰" />
    {steps.map(([at, num, head, body, color], i) => (
      <Note key={num} at={at} x={110 + i * 287} y={220} w={262} h={290} color={color} rot={i % 2 ? 2 : -2} num={num} head={head} headSize={40}
        body={<span style={{ fontSize: num === "5" ? 21 : 26 }}>{body}</span>} />
    ))}
    <Note at={6.5} x={130} y={620} w={760} h={200} color={P} rot={-1} head="不在課程資料夾裡操作" headSize={44} body="在「文件」裡另外建資料夾" bodySize={30} />
    <Paper at={8.8} x={980} y={610} w={820} label="在「文件」裡新建空資料夾">
      <Mono size={48}>文件/codebase-practice/</Mono>
    </Paper>
    <Scribble at={13.6} x={1020} y={800} size={58} rot={-3}>→ Open Folder 開啟</Scribble>
  </>
);

/* ───────── s4 — before you start + choosing a project you can trust ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="開場" title="開始之前" />
    <Note at={0.6} x={130} y={220} w={620} h={330} color={Y} rot={-2} head="工具" body={<>單元 01 裝好的 Git、uv<Show at={4.2} style={{ fontWeight: 900, marginTop: 16 }}>uv 會自己準備 Python</Show></>} />
    <Paper at={6.7} x={850} y={210} w={950} label="挑專案先看三件事">
      <CheckRow at={7.7} text="有沒有清楚的授權" size={44} />
      <CheckRow at={9.2} text="最近有沒有人維護" size={44} />
      <CheckRow at={10.6} text="使用的人多不多" size={44} />
    </Paper>
    <Stamp at={12.0} x={180} y={680} text="來路不明的程式碼不要執行" size={56} rot={-5} />
  </>
);

/* ───────── s5 — Step 1: clone and understand ───────── */
const asks: [number, string, string][] = [[9.1, "能做什麼", Y], [9.6, "程式碼在哪", B], [10.3, "安裝需要什麼", G], [11.4, "授權", O]];
export const Clone: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1：下載並看懂" />
    <Paper at={3.0} x={110} y={210} w={1220} label="PROMPT">
      <div style={{ fontSize: 38, lineHeight: 1.45 }}>
        <Line at={3.2} mark={3.4}>
          請用 <b style={{ fontFamily: monoZ }}>git clone</b> 把 <span style={{ fontFamily: monoZ, fontSize: 32 }}>https://github.com/microsoft/markitdown</span> 下載到這個資料夾。
        </Line>
        <Line at={3.6} mark={1.9}>先不要安裝或執行任何程式，</Line>
        <Line at={5.2}>讀完 README 和資料夾結構後，用白話告訴我：</Line>
        <Line at={9.1}>
          <div style={{ fontSize: 33 }}>1. 這個工具能做什麼、適合誰用。<br />2. 主要的程式碼在哪個資料夾，裡面各部分大概負責什麼。<br />3. 安裝需要什麼（Python 版本、選用套件），授權是什麼。</div>
        </Line>
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1390, top: 210, width: 420 }}>
      <Chip at={0.5} text="只下載" color={G} size={40} />
      <Chip at={1.9} text="不安裝・不執行" color={P} size={40} />
    </div>
    <div style={{ position: "absolute", left: 1390, top: 450, width: 420 }}>
      {asks.map(([at, text, color]) => <Chip key={text} at={at} text={text} color={color} size={34} />)}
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
    <Header chapter="STEP 1" title="AI 的回答：專案結構" />
    <Paper at={0.6} x={130} y={210} w={860} label="MARKITDOWN/">
      <Tree at={0.8} depth={0}>packages/</Tree>
      <Tree at={1.7} depth={1} mark={2.2}>markitdown/src/markitdown/</Tree>
      <Tree at={6.8} depth={2} mark={7.0}>converters/</Tree>
      <Tree at={7.2} depth={3}><span style={{ fontSize: 32, color: C.muted }}>每種格式一個轉換器</span></Tree>
    </Paper>
    <Note at={2.3} x={1060} y={210} w={330} h={200} color={Y} rot={-2} head="主程式" headSize={44} body="在這裡" />
    <Note at={5.0} x={1440} y={225} w={370} h={200} color={B} rot={2} head="每種格式" headSize={40} body="各有一個轉換器" />
    <Note at={8.2} x={130} y={640} w={560} h={190} color={G} rot={-1.5} head={<span style={{ fontFamily: monoZ }}>Python 3.10–3.14</span>} headSize={42} />
    <Scribble at={10.8} x={1070} y={480} size={58} rot={-3}>看不懂就追問</Scribble>
    <Bubble at={11.7} x={1060} y={600} w={780} text="Markdown 是什麼？" />
    <Bubble at={13.5} x={1060} y={720} w={780} text="為什麼 AI 比較好讀？" />
  </>
);

/* ───────── s7 — Step 2: install from source ───────── */
const cmd = { fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" } as const;
export const Install: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="Step 2：照 README 安裝" />
    <Note at={0.6} x={130} y={210} w={560} h={190} color={Y} rot={-2} head="從原始碼安裝" headSize={46} body="照 README 的做法" />
    <Note at={1.6} x={760} y={225} w={600} h={190} color={P} rot={1.5} head="AI 會執行指令" headSize={42} body="每個指令先用白話說明用途" bodySize={28} />
    <Paper at={3.0} x={130} y={470} w={1240} label="TERMINAL">
      <Typed text="$ uv venv --python=3.12 .venv" at={3.2} dur={1.0} cursor={false} style={cmd} />
      <Typed text="$ uv pip install -e 'packages/markitdown[all]'" at={6.5} dur={1.4} cursor={false} style={{ ...cmd, marginTop: 14 }} />
      <Typed text="$ markitdown --version" at={10.2} dur={0.7} cursor={false} style={{ ...cmd, marginTop: 14 }} />
    </Paper>
    <div style={{ position: "absolute", left: 1440, top: 500, width: 380 }}>
      <Chip at={3.6} text="Python 3.12" color={B} size={34} />
      <Chip at={4.6} text="虛擬環境 .venv" color={G} size={34} />
      <Chip at={8.6} text="[all] 選項" color={O} size={34} />
      <Chip at={10.4} text="確認版本號" color={V} size={34} />
    </div>
  </>
);

/* ───────── s8 — why a virtual environment; when install fails ───────── */
const fixes: [number, string, string][] = [[10.7, "AI 讀錯誤訊息", Y], [11.7, "白話說明原因", B], [13.2, "你同意後再修", G]];
export const Venv: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="為什麼用虛擬環境？" />
    <Paper at={0.6} x={130} y={210} w={760} label="MARKITDOWN/">
      <div style={{ border: `4px dashed ${C.accent2}`, padding: "18px 24px" }}>
        <Mono size={42}>.venv/</Mono>
        <Show at={2.3} style={{ marginTop: 10, fontSize: 30, fontWeight: 700 }}>套件只裝在這個資料夾裡</Show>
      </div>
    </Paper>
    <Note at={4.2} x={960} y={215} w={420} h={230} color={B} rot={2} head="電腦上其他" headSize={40}
      body={<>Python 程式<Show at={5.0} style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 900, marginTop: 8 }}><Check at={5.1} size={40} />不受影響</Show></>} />
    <Note at={7.0} x={1420} y={225} w={400} h={230} color={O} rot={-2} head="不想要了？" headSize={40} body={<>整個資料夾刪掉<br />就乾淨了</>} />
    <Note at={9.3} x={130} y={590} w={420} h={220} color={P} rot={-1.5} head="安裝失敗？" headSize={48} />
    {fixes.map(([at, text, color], i) => (
      <Note key={text} at={at} x={620 + i * 410} y={600} w={370} h={200} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={text} headSize={34} />
    ))}
  </>
);

/* ───────── s9 — Step 3: try converting the test files ───────── */
const tests: [number, string, string][] = [[3.1, "test.pdf", P], [3.6, "test.docx", B], [4.6, "test.pptx", O], [5.8, "test.xlsx", G]];
const cols = ["檔案", "內容大概", "表格・標題", "轉得好？"];
export const TryConvert: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Step 3：拿測試檔試轉" />
    <Paper at={0.6} x={110} y={200} w={480} label="TESTS/TEST_FILES/">
      {tests.map(([at, f]) => <Show key={f} at={at}><Mono size={38}>{f}</Mono></Show>)}
    </Paper>
    <Arrow at={7.5} x1={610} y1={350} x2={720} y2={350} />
    <Paper at={7.9} x={740} y={200} w={560} label="OUTPUT/">
      {tests.map(([, f]) => <Mono key={f} size={38}>{f}<span style={{ color: C.warn }}>.md</span></Mono>)}
    </Paper>
    <Scribble at={10.4} x={1340} y={250} size={50} rot={-4}>保留原副檔名</Scribble>
    <Scribble at={11.0} x={1360} y={330} size={46} rot={-4}>避免同名覆蓋</Scribble>
    <In at={11.4} x={110} y={560} w={1190}>
      <div style={{ background: C.card, boxShadow: "0 20px 34px rgba(0,0,0,0.3)", padding: "22px 30px", fontFamily: sans, color: C.cardInk }}>
        <div style={{ fontFamily: monoZ, fontSize: 22, letterSpacing: 2, color: C.accent2, marginBottom: 10, fontWeight: 600 }}>用表格比較</div>
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.2fr 1.2fr 1fr", borderTop: `3px solid ${C.cardInk}` }}>
          {cols.map((c) => <div key={c} style={{ fontWeight: 900, fontSize: 30, padding: "10px 8px", borderBottom: "2px solid #bbb" }}>{c}</div>)}
          {tests.map(([, f]) => [f, "…", "…", "？"].map((v, j) => (
            <div key={f + j} style={{ fontFamily: j ? sans : monoZ, fontSize: 26, padding: "6px 8px", borderBottom: "1px solid #ddd", color: j ? C.muted : C.cardInk }}>{v}</div>
          )))}
        </div>
      </div>
    </In>
    <Note at={14.7} x={1380} y={560} w={430} h={260} color={Y} rot={2} head="也可以換成" headSize={40} body={<>單元 00 的論文<br />或你自己的 PDF</>} />
  </>
);

/* ───────── s10 — Step 4: read some code ───────── */
export const ReadCode: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="Step 4：讀一段程式" />
    <Paper at={1.9} x={130} y={210} w={1080} label="PROMPT（節錄）">
      <div style={{ fontWeight: 900, fontSize: 46, lineHeight: 1.3 }}>markitdown 是怎麼把 PDF<br />轉成文字的？</div>
    </Paper>
    <div style={{ position: "absolute", left: 1290, top: 230, width: 520 }}>
      <Chip at={6.0} text="只讀不改" color={P} size={42} />
      <Chip at={7.2} text="附上檔名和行號" color={Y} size={42} />
    </div>
    <Paper at={8.4} x={130} y={500} w={720} label="CONVERTERS/">
      <Mono size={46}>_pdf_converter.py</Mono>
    </Paper>
    <Arrow at={11.8} x1={870} y1={590} x2={960} y2={590} />
    <Note at={12.0} x={980} y={470} w={400} h={200} color={B} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 40 }}>pdfminer.six</span>} />
    <Note at={13.9} x={1420} y={490} w={390} h={200} color={G} rot={2} head={<span style={{ fontFamily: monoZ, fontSize: 40 }}>pdfplumber</span>} />
    <Scribble at={15.0} x={1000} y={730} size={60}>抽出文字和表格</Scribble>
  </>
);

/* ───────── s11 — scanned PDFs; jump to the code ───────── */
export const Scanned: React.FC = () => {
  const click = useIn(13.2, 10);
  return (
    <>
      <Header chapter="STEP 4" title="掃描檔為什麼轉不出來？" />
      <Paper at={0.7} x={130} y={210} w={460} label="掃描的 PDF">
        <div style={{ height: 230, background: "#d8d2c4", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800, color: "#6b6456" }}>只有圖片</div>
        <Show at={2.7} style={{ fontWeight: 900, fontSize: 34, marginTop: 14, color: C.warn }}>沒有文字</Show>
      </Paper>
      <Stamp at={3.6} x={180} y={590} text="轉不出內容" size={52} rot={-6} />
      <Arrow at={4.8} x1={610} y1={330} x2={700} y2={330} />
      <Note at={5.0} x={720} y={210} w={480} h={240} color={O} rot={2} head="另外做 OCR" headSize={46} body="文字辨識" />
      <Note at={7.6} x={1260} y={220} w={550} h={250} color={Y} rot={-2} head="單元 04" headSize={46} body={<>掃描發票<Show at={9.7}>請 AI 直接看圖辨識</Show></>} />
      <Paper at={12.2} x={720} y={600} w={780} label="AI 的說明裡">
        <div style={{ position: "relative", display: "inline-block" }}>
          <Mono size={40} color={C.accent}><span style={{ textDecoration: "underline" }}>_pdf_converter.py:行號</span></Mono>
          <svg width={40} height={52} viewBox="0 0 20 26" style={{ position: "absolute", left: 320, top: 30, opacity: click, scale: String(interpolate(click, [0, 1], [1.4, 1])) }}>
            <path d="M1 1 L1 20 L6 15 L10 24 L13 23 L9 14 L16 14 Z" fill="#fff" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
          </svg>
        </div>
      </Paper>
      <Scribble at={14.7} x={740} y={790} size={56}>點一下，直接跳到那段程式</Scribble>
    </>
  );
};

/* ───────── s12 — Step 5: your own tool ───────── */
export const Tool: React.FC = () => (
  <>
    <Header chapter="STEP 5" title="Step 5：寫自己的小工具" />
    <Paper at={2.8} x={110} y={200} w={1230} label="PROMPT（節錄，完整版見 README）">
      <div style={{ fontSize: 29, lineHeight: 1.42 }}>
        <Line at={3.0} mark={3.5}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/plan</span> 請用 markitdown 的 Python 寫法（<span style={{ fontFamily: monoZ, fontSize: 26 }}>from markitdown import MarkItDown</span>）寫一支 <b style={{ fontFamily: monoZ }}>batch_convert.py</b>：
        </Line>
        <Line at={3.3} mark={7.3}><Label>1</Label>把指定資料夾裡所有 PDF、Word、PowerPoint、Excel 檔轉成 Markdown 存到 output/，檔名保留原副檔名。</Line>
        <Line at={3.6} mark={13.5}><Label>2</Label>某個檔案轉換失敗就記下來，繼續轉下一個。</Line>
        <Line at={3.9} mark={15.0}><Label>3</Label>最後印出成功和失敗的檔案清單。</Line>
        <Line at={4.2} mark={16.5}>先給我看計畫，我同意後再寫。寫完用 .venv 實際跑一次。</Line>
      </div>
    </Paper>
    <Note at={16.5} x={1400} y={210} w={410} h={180} color={Y} rot={-2} num="1" head="先看計畫" headSize={40} />
    <Note at={17.5} x={1400} y={420} w={410} h={180} color={B} rot={2} num="2" head="同意後再寫" headSize={40} />
    <Note at={18.4} x={1400} y={630} w={410} h={180} color={G} rot={-1.5} num="3" head="實際跑一次" headSize={40} />
  </>
);

/* ───────── s13 — challenge: run the project's own tests ───────── */
const counts: [number, string, string][] = [[6.2, "通過", G], [7.1, "失敗", P], [7.9, "略過", B]];
export const Challenge: React.FC = () => (
  <>
    <Header chapter="挑戰" title="挑戰：跑專案自己的測試（選做）" />
    <Paper at={0.7} x={110} y={200} w={1060} label="PROMPT">
      <div style={{ fontSize: 31, lineHeight: 1.45 }}>
        <Line at={0.9} mark={3.7}>請照 markitdown 專案的設定，執行 packages/markitdown 自己附的測試，</Line>
        <Line at={1.2} mark={6.2}>告訴我通過、失敗、略過各幾個。</Line>
        <Line at={1.5} mark={9.1}>失敗的只解釋原因，不要修改專案的任何檔案。</Line>
      </div>
    </Paper>
    {counts.map(([at, text, color], i) => (
      <Note key={text} at={at} x={1230 + i * 200} y={220} w={180} h={200} color={color} rot={i % 2 ? 2 : -2} head={text} headSize={40}
        body={<span style={{ fontFamily: handZ, fontSize: 56 }}>?</span>} />
    ))}
    <Stamp at={10.6} x={1270} y={470} text="不改檔案" size={56} rot={-6} />
    <Note at={11.7} x={110} y={620} w={760} h={210} color={O} rot={-1.5} head="需要網路或雲端服務的測試" headSize={38} body={<Show at={14.5}>略過或失敗都可能發生</Show>} />
    <Scribble at={16.9} x={960} y={680} size={70}>重點是看懂原因</Scribble>
  </>
);

/* ───────── s14 — takeaways + next unit + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="總結" title="學到的事" />
      <Note at={1.7} x={130} y={210} w={520} h={330} color={Y} rot={-2} head="先讀懂再安裝" headSize={42} body={<Show at={2.4}>來路不明的程式碼<br />不執行</Show>} />
      <Note at={4.5} x={700} y={225} w={520} h={330} color={B} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 52 }}>.venv</span>}
        body={<>用虛擬環境安裝<Show at={5.6}>不弄亂電腦</Show></>} />
      <Note at={6.6} x={1270} y={210} w={540} h={330} color={G} rot={-1.5} head="組出自己的小工具" headSize={40}
        body={<Show at={7.4}><span style={{ fontFamily: monoZ, fontSize: 24 }}>from markitdown import MarkItDown</span></Show>} />
      <Note at={11.3} x={1070} y={600} w={740} h={240} color={O} rot={2} head="下一步：單元 08" headSize={44}
        body={<Show at={12.0}>請 AI 用 Remotion<br />把文字和資料做成動畫影片</Show>} />
      <Scribble at={14.0} x={180} y={680} size={80}>動手試試看！</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
