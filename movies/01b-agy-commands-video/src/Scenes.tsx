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
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 01 補充</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 96, color: C.text, marginTop: 10, lineHeight: 1.15 }}>常用指令</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 8 }}>指令 × 內建 Skills</div>
      </div>
      <Note at={0.9} x={1000} y={150} w={400} h={240} color={P} rot={-4} head={<>還沒問清楚<br />就動手改檔？</>} headSize={40} />
      <Note at={3.1} x={1440} y={190} w={380} h={240} color={B} rot={3} head={<>每個新對話<br />都要再講一次？</>} headSize={40} />
      <Paper at={5.6} x={150} y={520} w={1100} label="輸入框">
        <div style={{ display: "flex", gap: 56, alignItems: "baseline" }}>
          <Mono size={84} color={C.warn}>+</Mono><Mono size={84} color={C.warn}>@</Mono><Mono size={84} color={C.warn}>/</Mono>
          <div style={{ display: "flex", gap: 0, flexWrap: "wrap", marginLeft: 20 }}>
            <Chip at={6.4} text="/plan" color={Y} size={32} />
            <Chip at={6.7} text="/grill-me" color={B} size={32} />
            <Chip at={7.0} text="/goal" color={G} size={32} />
            <Chip at={7.3} text="/learn" color={O} size={32} />
          </div>
        </div>
      </Paper>
      <Note at={8.4} x={1320} y={540} w={480} h={220} color={G} rot={2} head="內建 Skills" headSize={44} body="不用安裝" />
      <Scribble at={9.0} x={190} y={800} size={66}>每天都會用到</Scribble>
    </>
  );
};

/* ───────── s2 — four steps + Open Folder ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="開場" title="四個步驟" />
    <Note at={1.5} x={130} y={210} w={390} h={290} color={Y} rot={-2} num="1" head="三個符號" body={<Mono size={34}>+ @ /</Mono>} headSize={42} />
    <Note at={2.8} x={560} y={225} w={390} h={290} color={B} rot={1.5} num="2" head="斜線指令" body={<Mono size={28}>/plan /grill-me /goal</Mono>} headSize={42} />
    <Note at={3.6} x={990} y={210} w={390} h={290} color={G} rot={-1.5} num="3" head="內建 Skills" body="不用安裝" headSize={42} />
    <Note at={6.4} x={1420} y={225} w={390} h={290} color={O} rot={2} num="4" head="/learn" body="存一條規則" headSize={42} />
    <Paper at={9.0} x={130} y={600} w={1000} label="OPEN FOLDER 開啟這個資料夾">
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Mono size={40}>01b-ai-workshop-agy-commands</Mono><Check at={10.2} size={50} color={C.accent2} />
      </div>
    </Paper>
    <Note at={13.2} x={1200} y={590} w={610} h={230} color={P} rot={1.5} head="不要開外層的" headSize={42} body={<Mono size={28}>ai-workshop-antigravity</Mono>} />
  </>
);

/* ───────── s3 — practice files ───────── */
export const Files: React.FC = () => (
  <>
    <Header chapter="開場" title="練習檔：一份會議紀錄、一份規則" />
    <In at={0.5} x={130} y={200} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 30, color: C.text, fontWeight: 700 }}>example/</div>
    </In>
    <Paper at={2.6} x={130} y={260} w={900} label="週會紀錄">
      <Mono size={34}>lab_meeting_notes.zh-TW.md</Mono>
      <div style={{ fontSize: 30, marginTop: 8 }}>實驗室週會，4 項待辦</div>
    </Paper>
    <Scribble at={4.1} x={160} y={478} size={52} rot={-3}>漏了 1 個負責人、1 個截止日</Scribble>
    <Paper at={7.2} x={130} y={610} w={900} label="寫週報摘要的規則">
      <Mono size={34}>summary_rules.zh-TW.md</Mono>
      <div style={{ fontSize: 26, marginTop: 8, color: C.muted }}>沒有 .zh-TW 的同名檔是英文版</div>
    </Paper>
    <Note at={9.1} x={1110} y={230} w={700} h={540} color={Y} rot={1.5} head={<>輸入 <span style={{ fontFamily: monoZ }}>/</span> 找不到某個指令？</>} headSize={42}
      body={<>
        <Show at={10.9} style={{ marginTop: 18 }}>1. 先更新 Antigravity</Show>
        <Show at={13.3} style={{ marginTop: 14 }}>2. 或拿掉指令，直接用白話描述你要做的事</Show>
      </>} />
  </>
);

/* ───────── s4 — the three symbols ───────── */
const Sym: React.FC<{ at: number; x: number; color: string; rot: number; sym: string; head: string; body: React.ReactNode }> = ({ at, x, color, rot, sym, head, body }) => (
  <Note at={at} x={x} y={210} w={520} h={470} color={color} rot={rot}
    head={<><div style={{ fontFamily: monoZ, fontSize: 110, lineHeight: 1 }}>{sym}</div><div style={{ marginTop: 10 }}>{head}</div></>} headSize={48} body={body} />
);
export const Symbols: React.FC = () => (
  <>
    <Header chapter="三個符號" title="Step 1：輸入框的三個符號" />
    <Sym at={2.4} x={130} color={Y} rot={-2} sym="+" head="附加檔案" body={<Show at={3.8}>從電腦任何位置挑<br />檔案、圖片或 PDF</Show>} />
    <Sym at={6.6} x={700} color={B} rot={1.5} sym="@" head="點名檔案"
      body={<><Show at={7.2}>目前資料夾的檔案、資料夾</Show><Show at={9.5}>或之前的對話 <span style={{ fontFamily: monoZ, fontSize: 26 }}>@conversation</span></Show></>} />
    <Sym at={10.3} x={1270} color={G} rot={-1.5} sym="/" head="選指令" body={<><Show at={10.6}>打在句子最前面</Show><Show at={12.4}>選一個指令或 skill</Show></>} />
    <Scribble at={14.7} x={1000} y={760} size={58} rot={-3}>改變 AI 這一回合的做事方式</Scribble>
  </>
);

/* ───────── s5 — + attach ───────── */
export const Plus: React.FC = () => (
  <>
    <Header chapter="三個符號" title="① 用 + 附加檔案" />
    <Paper at={1.3} x={130} y={200} w={1100} label="操作">
      <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
        <Mono size={44}><span style={{ color: C.warn }}>+</span> → Files</Mono>
        <Show at={3.1}><Mono size={30}>→ example/lab_meeting_notes.zh-TW.md</Mono></Show>
      </div>
    </Paper>
    <Paper at={4.3} x={130} y={400} w={1100} label="PROMPT">
      <div style={{ fontSize: 36, lineHeight: 1.5 }}>
        <Line at={4.4}>請把附上的會議紀錄整理成待辦清單。</Line>
        <Line at={4.6} mark={6.5}>沒寫負責人或截止日的，直接標「未註明」，不要自己猜。</Line>
      </div>
    </Paper>
    <Note at={10.4} x={1300} y={210} w={510} h={520} color={G} rot={1.5} head="預期結果" headSize={44}
      body={<>
        <div>列出 4 項待辦</div>
        <Show at={10.9} style={{ marginTop: 14 }}>第 2 項的截止日 →「未註明」</Show>
        <Show at={11.6} style={{ marginTop: 14 }}>第 3 項的負責人 →「未註明」</Show>
      </>} />
    <Stamp at={9.0} x={560} y={760} text="不要自己猜" size={56} rot={-6} />
  </>
);

/* ───────── s6 — @ mention ───────── */
export const Mention: React.FC = () => (
  <>
    <Header chapter="三個符號" title="② 用 @ 點名檔案" />
    <Paper at={0.5} x={130} y={200} w={1100} label="PROMPT">
      <div style={{ fontSize: 33, lineHeight: 1.5 }}>
        <Line at={1.6}>請依照 <At>@example/summary_rules.zh-TW.md</At> 的規則，</Line>
        <Line at={3.5}>檢查 <At>@example/lab_meeting_notes.zh-TW.md</At> 哪些待辦缺少摘要需要的資訊，</Line>
        <Line at={5.0} mark={5.7}>條列出來就好，不要修改任何檔案。</Line>
      </div>
    </Paper>
    <Note at={6.6} x={1300} y={210} w={510} h={300} color={G} rot={1.5} head="預期結果" headSize={44} body={<>指出第 2、3 項<br />不動到任何檔案</>} />
    <Note at={8.2} x={130} y={630} w={1100} h={200} color={P} rot={-1} head={<><span style={{ fontFamily: monoZ }}>@</span> 只找得到 Open Folder 開啟的資料夾裡的檔案</>} headSize={38}
      body={<Show at={13.0}>放在別處（例如「下載」資料夾）→ 改用 <span style={{ fontFamily: monoZ, fontWeight: 800 }}>+ → Files</span></Show>} />
  </>
);

/* ───────── s7 — /plan ───────── */
const flow: [number, string, string][] = [[4.1, "先讀相關檔案", Y], [6.7, "提出計畫", B], [7.6, "等你同意才改檔", O]];
export const Plan: React.FC = () => (
  <>
    <Header chapter="斜線指令" title="/plan：先看計畫，再動手" />
    <Paper at={0.6} x={110} y={200} w={1160} label="PROMPT">
      <div style={{ fontSize: 31, lineHeight: 1.5 }}>
        <Line at={0.7} mark={9.3}>
          <Cmd>/plan</Cmd> 我想把 <At>@example/lab_meeting_notes.zh-TW.md</At> 做成一頁 HTML 任務看板，存成 <At>output/board.html</At>：每項待辦一張卡片，缺少的資訊用紅字標出。
        </Line>
        <Line at={0.9} mark={12.5}>請先給我看計畫，還不要建立任何檔案。</Line>
      </div>
    </Paper>
    <Scribble at={1.0} x={130} y={850} size={46} rot={-2}>↑ 放在句子最前面，後面照平常說話</Scribble>
    {flow.map(([at, text, color], i) => (
      <Note key={text} at={at} x={1340} y={200 + i * 200} w={470} h={170} color={color} rot={i % 2 ? 1.5 : -1.5} num={String(i + 1)} head={text} headSize={38} />
    ))}
    <Say at={13.0} x={130} y={700} w={600} text="可以，開始做" />
    <Arrow at={14.4} x1={560} y1={745} x2={700} y2={745} />
    <Paper at={14.5} x={730} y={680} w={540} label="用瀏覽器打開">
      <Mono size={34}>output/board.html</Mono>
    </Paper>
  </>
);

/* ───────── s8 — /grill-me ───────── */
export const Grill: React.FC = () => (
  <>
    <Header chapter="斜線指令" title="/grill-me：讓 AI 一題一題問你" />
    <Note at={0.5} x={130} y={200} w={540} h={230} color={P} rot={-2} head={<>腦中有點子<br />細節還沒想清楚</>} headSize={42} />
    <Paper at={2.9} x={740} y={200} w={1070} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.5 }}>
        <Cmd>/grill-me</Cmd> 我想做一個簡單的網頁，讓實驗室成員看到這週誰在做什麼，但還沒想好要顯示哪些資訊。請一次問我一個問題。
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 130, top: 500, width: 900 }}>
      <Chip at={4.6} text="AI 當顧問" color={Y} size={36} />
      <Chip at={5.5} text="一次只問一題" color={B} size={36} />
      <Chip at={6.6} text="每題附建議答案" color={G} size={36} />
    </div>
    <In at={8.0} x={130} y={640} w={300}>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 34, color: C.text, marginTop: 18 }}>時間不夠？</div>
    </In>
    <Say at={9.0} x={380} y={630} w={640} text="剩下的都用你的建議" />
    <Note at={11.3} x={1110} y={500} w={700} h={320} color={O} rot={1.5} head="疊加使用" headSize={40}
      body={<><Mono size={40}>/plan /grill-me</Mono><Show at={13.1} style={{ marginTop: 12 }}>先訪談，</Show><Show at={14.3}>再交一份計畫給你確認</Show></>} />
  </>
);

/* ───────── s9 — /goal ───────── */
export const Goal: React.FC = () => (
  <>
    <Header chapter="斜線指令" title="/goal：寫清楚完成條件，讓 AI 做到完" />
    <Note at={0.9} x={130} y={200} w={520} h={300} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 60 }}>/goal</span>}
      body={<>一路做到底<Show at={3.8}>結束前自己檢查結果</Show></>} />
    <Scribble at={5.9} x={130} y={545} size={50} rot={-3}>關鍵：怎樣才算完成？</Scribble>
    <Paper at={9.0} x={720} y={190} w={1090} label="PROMPT">
      <div style={{ fontSize: 28, lineHeight: 1.45 }}>
        <Line at={9.1}>
          <Cmd>/goal</Cmd> 請依照 <At>@example/summary_rules.zh-TW.md</At>，把 <At>@example/lab_meeting_notes.zh-TW.md</At> 寫成週報摘要，存成 <At>output/weekly_summary.md</At>。
        </Line>
        <div style={{ fontWeight: 900, marginBottom: 14 }}>完成條件：</div>
        <Line at={9.3} mark={10.0}>三節依規定順序排列</Line>
        <Line at={9.5} mark={11.7}>每項待辦都有負責人和截止日或寫「未註明」</Line>
        <Line at={9.7} mark={15.2}>全文不超過 400 字</Line>
        <div>請逐條自行檢查，最後列出檢查結果。</div>
      </div>
    </Paper>
    <In at={18.0} x={130} y={650} w={520}>
      <div style={{ background: G, padding: "22px 28px", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK, rotate: "-1.5deg" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}><Check at={18.2} size={46} /><div style={{ fontWeight: 900, fontSize: 40 }}>逐條對照</div></div>
        <Show at={19.9} style={{ fontWeight: 600, fontSize: 32, marginTop: 8 }}>不合格就自己修</Show>
      </div>
    </In>
  </>
);

/* ───────── s10 — how to choose + /btw ───────── */
const pick: [number, string, string, string][] = [[1.3, "/plan", "改錯會很麻煩", Y], [4.2, "/grill-me", "需求還沒想清楚", B], [7.2, "/goal", "寫得出完成條件", G]];
export const Choose: React.FC = () => (
  <>
    <Header chapter="斜線指令" title="四個指令怎麼選" />
    {pick.map(([at, cmd, when, color], i) => (
      <Note key={cmd} at={at} x={130 + i * 435} y={210} w={400} h={330} color={color} rot={i % 2 ? 1.5 : -2} head={when} headSize={38}
        body={<Show at={at + 1.3} style={{ marginTop: 22 }}><Mono size={44} weight={700}>{cmd}</Mono></Show>} />
    ))}
    <Note at={10.4} x={1435} y={210} w={380} h={330} color={O} rot={2} head={<>長任務跑到一半<br />順口問個小問題</>} headSize={34}
      body={<Show at={13.4} style={{ marginTop: 18 }}><Mono size={44} weight={700}>/btw</Mono></Show>} />
    <Paper at={13.6} x={130} y={630} w={1000} label="例如">
      <Mono size={36}><span style={{ color: C.warn }}>/btw</span> 週會日期寫在哪個檔案？</Mono>
      <Show at={15.5} style={{ fontSize: 28, marginTop: 10 }}>直接回答・不打斷主任務</Show>
    </Paper>
    <Stamp at={17.9} x={1240} y={690} text="不要叫它改檔" size={50} rot={-6} />
  </>
);

/* ───────── s11 — built-in skills ───────── */
export const Builtin: React.FC = () => (
  <>
    <Header chapter="內建 SKILLS" title="Step 3：內建 Skills，不用安裝" />
    <Note at={0.9} x={130} y={200} w={620} h={260} color={Y} rot={-2} head="Skill" headSize={60} body="寫給 AI Agent 的工作說明書" />
    <div style={{ position: "absolute", left: 830, top: 220, width: 980 }}>
      <Chip at={4.3} text="Antigravity 內建" color={B} size={36} />
      <Chip at={7.9} text="不用安裝" color={G} size={36} />
      <Chip at={8.5} text="不用點名" color={O} size={36} />
      <Chip at={9.2} text="描述任務 → 自動載入" color={V} size={36} />
    </div>
    <Paper at={10.5} x={130} y={560} w={1300} label="PROMPT">
      <div style={{ fontSize: 34, lineHeight: 1.5 }}>
        <Line at={10.6}>你現在可以使用哪些 Skills？</Line>
        <Line at={10.8} mark={12.8}>請分成「內建」和「這個資料夾安裝的」兩類，每個用一句話說明用途。</Line>
      </div>
    </Paper>
  </>
);

/* ───────── s12 — four built-in skills ───────── */
const skills: [number, string, string, string, string][] = [
  [2.6, "antigravity-guide", "回答 Antigravity 本身的操作問題", "「Antigravity 的專案規則存在哪裡？」", Y],
  [6.6, "document_deliverables", "產出 Word、Excel、PowerPoint、PDF", "「把 weekly_summary.md 轉成 .docx」", B],
  [12.2, "agy-customizations", "說明 Rule 和 Skill 怎麼寫", "「整理週會紀錄的 skill 要放在哪裡？」", G],
  [16.1, "conversations", "列出、重新命名、封存之前的對話", "「列出最近 10 個對話」", O]];
export const Skills: React.FC = () => (
  <>
    <Header chapter="內建 SKILLS" title="值得認識的 4 個內建 Skill" />
    {skills.map(([at, name, use, ask, color], i) => (
      <Note key={name} at={at} x={130 + (i % 2) * 850} y={190 + Math.floor(i / 2) * 250} w={810} h={220} color={color} rot={i % 2 ? 1 : -1}
        head={<span style={{ fontFamily: monoZ, fontSize: 36 }}>{name}</span>} headSize={36}
        body={<><div style={{ fontWeight: 700 }}>{use}</div><Show at={at + 0.9} style={{ fontSize: 24, marginTop: 4 }}>{ask}</Show></>} bodySize={28} />
    ))}
    <Paper at={19.1} x={130} y={700} w={1100} label="用完再問一句">
      <Typed text="在這個 Case 你使用了哪些 Skills" at={20.3} dur={1.0} cursor={false} style={{ fontFamily: sans, fontSize: 40, fontWeight: 700, color: C.cardInk }} />
    </Paper>
  </>
);

/* ───────── s13 — /learn ───────── */
export const Learn: React.FC = () => (
  <>
    <Header chapter="/LEARN 規則" title="Step 4：用 /learn 存一條規則" />
    <Note at={0.9} x={130} y={200} w={480} h={240} color={P} rot={-2} head={<>每個新對話<br />都要重講一次？</>} headSize={40} />
    <Paper at={4.1} x={680} y={200} w={1130} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.5 }}>
        <Cmd>/learn</Cmd> 在這個資料夾裡，整理會議紀錄時，缺少負責人或截止日一律寫「未註明」，不要猜。存檔前先讓我看規則內容。
      </div>
    </Paper>
    <Paper at={7.0} x={130} y={500} w={480} label="存成一條 RULE">
      <Mono size={36}>.agents/rules/</Mono>
      <Show at={11.1} style={{ fontSize: 28, marginTop: 10, fontWeight: 700 }}>你同意後才存檔</Show>
    </Paper>
    <Note at={12.8} x={680} y={480} w={1130} h={330} color={G} rot={1} head="驗收：開一個新對話" headSize={40}
      body={<>
        <Mono size={28}>請整理 @example/lab_meeting_notes.zh-TW.md 的待辦事項。</Mono>
        <Show at={15.8} style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 16, fontWeight: 800 }}>
          <Check at={16.0} size={40} />不用提醒，也會寫「未註明」
        </Show>
      </>} />
  </>
);

/* ───────── s14 — Rule or Skill ───────── */
export const RuleSkill: React.FC = () => (
  <>
    <Header chapter="/LEARN 規則" title="Rule 還是 Skill？" />
    <Note at={1.0} x={130} y={200} w={800} h={600} color={Y} rot={-1.5} head={<span style={{ fontSize: 84 }}>Rule</span>}
      body={<>
        <Show at={2.8} style={{ fontWeight: 800 }}>一句話說得完、要一直記得的事</Show>
        <Show at={5.3} style={{ marginTop: 14 }}>「回覆用繁體中文」</Show>
        <Show at={7.2}>「不要改 data/ 資料夾」</Show>
        <Show at={9.1} style={{ marginTop: 18 }}>用 <span style={{ fontFamily: monoZ, fontWeight: 800 }}>/learn</span> 一句話存起來</Show>
      </>} />
    <Note at={11.6} x={1000} y={215} w={810} h={585} color={B} rot={1.5} head={<span style={{ fontSize: 84 }}>Skill</span>}
      body={<>
        <div style={{ fontWeight: 800 }}>多步驟的標準流程</div>
        <Show at={13.2} style={{ marginTop: 14 }}>附帶規則和腳本</Show>
        <Show at={15.9} style={{ marginTop: 18 }}>單元 04：把驗證過的流程<br />存成自己的 skill</Show>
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
      <Header chapter="總結" title="其他指令與學到的事" />
      <Paper at={0.9} x={130} y={180} w={1680} label="其他指令（本單元不實作）">
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          <Chip at={3.1} text="/swarm → 單元 05" color={Y} size={26} />
          <Chip at={5.4} text="/browser → 單元 06" color={B} size={26} />
          <Chip at={6.0} text="/boost・/teamwork 限付費方案" color={P} size={26} />
          <Chip at={6.4} text="/schedule・/run-workflow" color={V} size={26} />
        </div>
      </Paper>
      <Note at={9.1} x={130} y={470} w={400} h={330} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>+ @</span>} body="決定 AI 看什麼" />
      <Note at={11.8} x={570} y={485} w={400} h={330} color={G} rot={1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/指令</span>} body="決定它怎麼做" />
      <Note at={14.0} x={1010} y={470} w={400} h={330} color={B} rot={-1.5} head={<span style={{ fontFamily: monoZ, fontSize: 56 }}>/learn</span>} body="記住你的規矩" />
      <Note at={16.3} x={1450} y={485} w={360} h={330} color={O} rot={2} head="下一步：單元 02" headSize={38}
        body={<Show at={17.1}>安裝第一個 skill：<br /><span style={{ fontFamily: monoZ, fontSize: 26 }}>frontend-design</span></Show>} />
      <In at={7.8} x={130} y={410} w={600}>
        <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 700 }}>記住三件事</div>
      </In>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
