import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, Typed, cjkFamily, hand, mono, sans, useIn, useRamp } from "./ui";

// 08 remotion — kraft paper + sticky notes (same look as units 00–05). Every `at` is scene seconds (voice starts after lead).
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
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 08</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 96, color: C.text, marginTop: 10, lineHeight: 1.15 }}>用程式做動畫影片</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 44, color: C.text, marginTop: 8 }}>Remotion</div>
      </div>
      <div style={{ position: "absolute", left: 1080, top: 150, width: 760 }}>
        <Chip at={1.0} text="網頁" color={B} size={36} />
        <Chip at={2.6} text="Excel" color={G} size={36} />
        <Chip at={3.1} text="簡報" color={O} size={36} />
      </div>
      <Note at={4.0} x={1080} y={260} w={640} h={190} color={P} rot={-2} head="做成動畫影片？" headSize={54} />
      <FilmStrip at={7.9} x={150} y={520} />
      <Scribble at={9.8} x={170} y={760} size={58}>每一格都是程式畫的</Scribble>
      <div style={{ position: "absolute", left: 1080, top: 540, width: 740 }}>
        <Chip at={12.35} text="數字精準" color={Y} size={40} />
        <Chip at={13.35} text="說一句就改" color={B} size={40} />
        <Chip at={14.54} text="換資料＝新影片" color={G} size={40} />
      </div>
    </>
  );
};

/* ───────── s2 — five steps + two challenges ───────── */
const steps: [number, string, string, string][] = [
  [1.0, "裝 skill", "官方版", Y], [3.74, "建專案", "打開預覽", B], [5.4, "片頭", "10 秒", G], [6.78, "數據動畫", "CSV → 影片", O], [8.48, "輸出", "MP4", V]];
export const Steps: React.FC = () => (
  <>
    <Header chapter="開場" title="五個步驟＋兩個挑戰" />
    {steps.map(([at, head, body, color], i) => (
      <Note key={head} at={at} x={130 + i * 335} y={230} w={310} h={290} color={color} rot={i % 2 ? 1.5 : -2} num={String(i + 1)} head={head} body={body} headSize={42} />
    ))}
    <Note at={9.22} x={130} y={610} w={800} h={210} color={P} rot={-1} head="挑戰（選做）" headSize={44}
      body={<>A 簡報做成影片<br />B 存成自己的 skill</>} />
    <Paper at={10.94} x={1010} y={620} w={790} label="OPEN FOLDER">
      <Mono size={40}>08-ai-workshop-remotion/</Mono>
    </Paper>
  </>
);

/* ───────── s3 — why code ───────── */
const Bullet: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Show at={at} style={{ display: "flex", gap: 14, marginBottom: 14 }}><span style={{ fontWeight: 900 }}>・</span><span>{children}</span></Show>
);
export const Why: React.FC = () => (
  <>
    <Header chapter="開場" title="為什麼用程式做影片" />
    <Note at={0.9} x={130} y={210} w={800} h={430} color={P} rot={-1.5} head="AI 直接生成影片" headSize={50}
      body={<div style={{ marginTop: 14 }}>
        <Bullet at={6.92}>數字、文字不保證正確</Bullet>
        <Bullet at={9.24}>修改要重新生成，每次都不一樣</Bullet>
        <Bullet at={10.46}>換資料從頭再來</Bullet>
        <Show at={10.6} style={{ marginTop: 26, fontSize: 28, background: "rgba(255,255,255,0.7)", padding: "8px 16px" }}>適合：意境畫面、真實場景</Show>
      </div>} />
    <Note at={11.12} x={990} y={220} w={800} h={430} color={G} rot={1.5} head="Remotion：AI 寫程式做影片" headSize={46}
      body={<div style={{ marginTop: 14 }}>
        <Bullet at={15.19}>照資料呈現，數字精準</Bullet>
        <Bullet at={16.21}>只改要改的地方，其他不變</Bullet>
        <Bullet at={17.56}>同一個範本，換資料就是新影片</Bullet>
        <Show at={17.9} style={{ marginTop: 26, fontSize: 28, background: "rgba(255,255,255,0.7)", padding: "8px 16px" }}>適合：數據、教學、簡報、片頭</Show>
      </div>} />
    <Scribble at={4.45} x={700} y={720} size={60} rot={-2}>兩者用途不同</Scribble>
  </>
);

/* ───────── s4 — before you start ───────── */
export const Before: React.FC = () => (
  <>
    <Header chapter="開始之前" title="開始之前：版本與空間" />
    <Note at={0.99} x={130} y={220} w={760} h={330} color={Y} rot={-2} head={<span style={{ fontSize: 60 }}>Node.js</span>}
      body={<><Show at={1.81}>20.19 以上（或 22.13 以上）</Show><Show at={6.03} style={{ marginTop: 12, fontWeight: 800 }}>不確定就問 AI</Show></>} />
    <Note at={7.41} x={950} y={235} w={840} h={330} color={B} rot={1.5} head={<span style={{ fontSize: 60 }}>約 700 MB／專案</span>}
      body={<><Show at={9.48}>第一次輸出：下載算圖用的瀏覽器</Show><Show at={12.25} style={{ marginTop: 12, fontWeight: 800 }}>課堂電腦先建好一次</Show></>} />
    <Paper at={14.91} x={130} y={630} w={1660} label="PROMPT　自己的電腦：安裝缺少的工具">
      <div style={{ fontSize: 30, lineHeight: 1.45 }}>
        這個單元要用 Remotion 做影片。請幫我安裝缺少的工具：ffmpeg、LibreOffice、Poppler（pdftoppm）和 Noto Sans TC 中文字型；Node.js 低於 20.19 的話也幫我更新。…
      </div>
    </Paper>
  </>
);

/* ───────── s5 — license ───────── */
export const License: React.FC = () => (
  <>
    <Header chapter="開始之前" title="授權：用在工作上之前先確認" />
    <Note at={0.72} x={130} y={200} w={1660} h={150} color={O} rot={-0.8}
      head={<><span style={{ fontFamily: handZ, fontSize: 80, color: C.warn, marginRight: 22 }}>!</span><ShowSpan at={1.66}>Remotion 不是一般的免費開源授權</ShowSpan></>} headSize={50} />
    <Note at={4.71} x={130} y={420} w={520} h={300} color={G} rot={-2} head="免費" headSize={50}
      body={<>個人、3 人以下的公司、<br />非營利組織<div style={{ fontSize: 24, marginTop: 10 }}>評估是否適用（尚未商用）時也可試用</div></>} />
    <Note at={8.19} x={700} y={435} w={520} h={260} color={P} rot={1.5} head="要購買授權" headSize={50} body="4 人以上的公司" />
    <Note at={10.22} x={1270} y={420} w={520} h={260} color={B} rot={-1.5} head="先取得書面同意" headSize={46}
      body={<>政府機關、<ShowSpan at={11.54}>公部門、教育機構</ShowSpan></>} />
    <Paper at={16.24} x={130} y={800} w={640} label="官方授權說明">
      <Mono size={36}>remotion.dev/license</Mono>
    </Paper>
    <Say at={17.48} x={850} y={815} w={960} text="我的單位使用 Remotion 需要付費嗎？" dur={1.2} />
  </>
);

/* ───────── s6 — Step 1: install the skill ───────── */
export const Skill: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1：安裝 Remotion 官方 skill" />
    <Paper at={0.92} x={130} y={200} w={1660} label="在終端機執行">
      <Typed text="$ npx skills add remotion-dev/skills@remotion-best-practices" at={1.2} dur={1.4} cursor={false}
        style={{ fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "nowrap" }} />
      <Typed text="    -a antigravity -a claude-code --copy -y" at={2.6} dur={0.9} cursor={false}
        style={{ fontFamily: monoZ, fontSize: 36, fontWeight: 600, color: C.cardInk, whiteSpace: "pre" }} />
    </Paper>
    <In at={6.21} x={140} y={440} w={600}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>官方 SKILL 教 AI</div>
    </In>
    <div style={{ position: "absolute", left: 140, top: 490, width: 1700 }}>
      <Chip at={6.21} text="建專案" color={Y} />
      <Chip at={8.19} text="排版" color={B} />
      <Chip at={8.57} text="動畫" color={G} />
      <Chip at={9.07} text="預覽" color={O} />
      <Chip at={9.5} text="輸出" color={V} />
    </div>
    <Note at={10.51} x={130} y={610} w={700} h={220} color={G} rot={-1.5} head="裝好之後" headSize={42} body="重新開啟 AI Agent 的對話才生效" />
    <Note at={13.99} x={900} y={600} w={900} h={190} color={P} rot={1.5} head="skill 說明只有一句" headSize={40}
      body={<span style={{ fontFamily: monoZ, fontSize: 30 }}>"Router for all Remotion skills"</span>} />
    <Scribble at={15.63} x={930} y={830} size={56} rot={-2}>prompt 裡要寫出 Remotion</Scribble>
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
            fontFamily: sans, fontSize: 28, color: "#8796ab" }}>預覽畫面</div>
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
    <Header chapter="STEP 2" title="Step 2：建立影片專案、打開預覽" />
    <Paper at={1.06} x={110} y={200} w={900} label="PROMPT">
      <div style={{ fontSize: 32, lineHeight: 1.5 }}>
        <Line at={1.2} mark={5.24}>請用 Remotion 在這個資料夾的 video/ 建立一個新的影片專案（空白範本，不要 Tailwind）。</Line>
        <Line at={1.4} mark={6.0}>裝好後啟動 Remotion Studio，給我預覽的網址。</Line>
      </div>
    </Paper>
    <Paper at={6.6} x={110} y={560} w={900} label="AI 會執行">
      <Mono size={23}>npx create-video@latest --yes --blank --no-tailwind video</Mono>
      <Mono size={23}>npx remotion studio</Mono>
    </Paper>
    <Studio at={6.0} x={1060} y={210} urlAt={9.13} dragAt={11.64} />
    <Scribble at={13.44} x={1080} y={800} size={54} rot={-3}>改程式 → 畫面立刻更新</Scribble>
  </>
);

/* ───────── intro mock (the Step 3 target) ───────── */
const TITLE = "讓 AI Agent 動手幫你做事";
const IntroMock: React.FC<{ titleAt: number; subAt: number; fadeAt?: number; size?: number; still?: "t0" | "t3" | "t9" }> = ({ titleAt, subAt, fadeAt, size = 1, still }) => {
  const fadeLive = useRamp(fadeAt ?? 999, (fadeAt ?? 999) + 1.2);
  const fade = still === "t9" ? 0.55 : fadeLive;
  const typedN = Array.from(TITLE).length;
  return (
    <div style={{ width: 480 * size, height: 270 * size, background: "linear-gradient(135deg, #1a1f3a, #3a2457)", position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 18px 30px rgba(0,0,0,0.35)" }}>
      <div style={{ opacity: 1 - fade, textAlign: "center" }}>
        {still === "t0" ? <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34 * size, color: "#fff" }}>讓</div>
          : still ? <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34 * size, color: "#fff" }}>{TITLE}</div>
          : <Typed text={TITLE} at={titleAt} dur={typedN * 0.08} cursor={false} style={{ fontFamily: sans, fontWeight: 900, fontSize: 34 * size, color: "#fff" }} />}
        {still === "t3" || still === "t9" ? <div style={{ fontFamily: sans, fontSize: 20 * size, color: "#d8cff0", marginTop: 10 * size }}>單元 08：用程式做動畫影片</div>
          : still ? null : <Show at={subAt}><div style={{ fontFamily: sans, fontSize: 20 * size, color: "#d8cff0", marginTop: 10 * size }}>單元 08：用程式做動畫影片</div></Show>}
      </div>
    </div>
  );
};

/* ───────── s8 — Step 3: intro prompt ───────── */
export const Intro: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Step 3：做一支 10 秒片頭" />
    <Paper at={0.5} x={110} y={200} w={1140} label="PROMPT">
      <div style={{ fontSize: 34, lineHeight: 1.5 }}>
        <Line at={0.7}>用 Remotion 做一支 10 秒的片頭，1920×1080、每秒 30 格：</Line>
        <Line at={0.9} mark={4.51}>1. 深色背景，加上慢慢變化的漸層。</Line>
        <Line at={1.1} mark={5.88}>2. 標題「讓 AI Agent 動手幫你做事」一個字一個字出現，第 3 秒出現副標題「單元 08：用程式做動畫影片」。</Line>
        <Line at={1.3} mark={9.33}>3. 最後 2 秒整個畫面淡出。</Line>
        <Line at={1.5} mark={12.53}>中文要清楚好讀，不能出現方框。做好後在 Remotion Studio 讓我預覽。</Line>
      </div>
    </Paper>
    <In at={4.51} x={1310} y={230} w={500}>
      <div style={{ fontFamily: monoZ, fontSize: 22, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 12 }}>片頭的樣子</div>
      <IntroMock titleAt={5.88} subAt={7.65} fadeAt={9.33} size={1.04} />
      <Show at={10.3} style={{ fontFamily: handZ, fontWeight: 700, fontSize: 44, color: C.warn, marginTop: 10 }}>最後 2 秒淡出</Show>
    </In>
    <Note at={2.75} x={1320} y={700} w={480} h={200} color={Y} rot={2} head="寫清楚三件事" headSize={40} body="背景・標題順序・淡出" />
  </>
);

/* ───────── s9 — check + revise ───────── */
const thumbs: [number, string, "t0" | "t3" | "t9"][] = [[0.79, "第 0 秒", "t0"], [2.63, "第 3 秒", "t3"], [2.91, "第 9 秒", "t9"]];
export const Revise: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="檢查順序，不滿意就用說的" />
    {thumbs.map(([at, label, still], i) => (
      <In key={label} at={at} x={130 + i * 560} y={210} w={500}>
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.text, fontWeight: 700, marginBottom: 10 }}>{label}</div>
        <IntroMock titleAt={0} subAt={0} still={still} size={1.04} />
      </In>
    ))}
    <Scribble at={4.03} x={1250} y={580} size={56} rot={-3}>照順序出現？</Scribble>
    <Say at={6.25} x={130} y={700} w={860} text="標題再大一點，出現的速度慢一點" />
    <Note at={8.46} x={1080} y={700} w={720} h={230} color={P} rot={1.5} head={<>中文變成 <span style={{ fontFamily: mono }}>□□□</span>？</>} headSize={42}
      body={<Show at={9.61}>請 AI 用 Google Fonts<br />載入 Noto Sans TC</Show>} />
  </>
);

/* ───────── s10 — Step 4: CSV data animation ───────── */
export const Data: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="Step 4：把 CSV 做成數據動畫" />
    <Paper at={0.5} x={110} y={190} w={1180} label="PROMPT">
      <div style={{ fontSize: 28, lineHeight: 1.45 }}>
        <Line at={0.7} mark={3.17}>用 Remotion 把 example/臺灣採購經理人指數(pmi及nmi).csv 做成一支 30 秒的數據動畫，1920×1080：</Line>
        <Line at={0.9} mark={7.63}>1. 先用程式從 CSV 算出每年的 PMI、NMI 平均。NMI 是「-」的月份當成沒有資料，不要當成 0；2012 和 2026 不是完整年度，要標註。算好後先把年度平均表格給我看，我確認後再做影片。</Line>
        <Line at={1.1} mark={16.56}>2. 兩條折線從左到右慢慢畫出來，在 50 的地方畫一條虛線，標上「榮枯線」。</Line>
        <Line at={1.3} mark={19.13}>3. 標出 PMI 最高和最低的年份，並顯示數值。</Line>
        <Line at={1.5}>4. 最後 5 秒用一句話總結近年的走勢。</Line>
        <Line at={1.7}>影片裡的數字要從 CSV 讀出來，不要寫死在程式裡。做好後在 Remotion Studio 讓我預覽。</Line>
      </div>
    </Paper>
    <Paper at={0.5} x={1340} y={190} w={470} label="單元 03 的同一份資料">
      <div style={{ fontWeight: 800, fontSize: 30 }}>每月 PMI・NMI</div>
      <div style={{ fontSize: 26, marginTop: 6 }}>2012 年 7 月 – 2026 年 9 月</div>
    </Paper>
    <Note at={7.63} x={1350} y={420} w={460} h={200} color={Y} rot={2} head="先算、你確認" headSize={40} body="再做影片" />
    <Note at={10.93} x={1350} y={650} w={460} h={200} color={P} rot={-1.5} head={<>「-」不是 0</>} headSize={40}
      body={<Show at={13.53}>2012、2026 標註不完整</Show>} />
  </>
);

/* ───────── s11 — check the numbers ───────── */
const checks: [number, string, string, string, number][] = [
  [4.16, "抽兩個年份自己算", "Excel 打開 CSV，或對照 pmi.xlsx", Y, 4.6],
  [6.19, "NMI 從 2014 才開始", "不是從 0 往上衝", B, 6.6],
  [8.92, "標註不完整年度", "2012、2026", G, 9.3],
  [11.79, "數字從 CSV 讀", "不寫死", O, 14.13]];
export const CheckNums: React.FC = () => (
  <>
    <Header chapter="STEP 4" title="影片裡的數字也會錯：要核對" />
    <Note at={2.15} x={130} y={190} w={760} h={130} color={P} rot={-1} head="回到原始資料核對" headSize={44} />
    {checks.map(([at, head, body, color, bodyAt], i) => (
      <In key={head} at={at} x={130 + i * 420} y={370} w={390} style={{ rotate: `${i % 2 ? 2 : -2}deg` }}>
        <div style={{ background: color, height: 320, padding: "24px 26px", boxSizing: "border-box", boxShadow: "0 18px 24px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
          <Check at={at + 0.25} />
          <div style={{ fontWeight: 900, fontSize: 36, marginTop: 12, lineHeight: 1.25 }}>{head}</div>
          <Show at={bodyAt} style={{ fontWeight: 500, fontSize: 28, marginTop: 10, lineHeight: 1.4 }}>{body}</Show>
        </div>
      </In>
    ))}
    <Say at={10.68} x={130} y={760} w={900} text="數字是從 CSV 讀出來的，還是寫死的？" />
    <Stamp at={16.87} x={1130} y={770} text="換一份 CSV＝新影片" size={46} rot={-6} />
  </>
);

/* ───────── s12 — Step 5: export ───────── */
const FileCard: React.FC<{ at: number; name: string; color: string }> = ({ at, name, color }) => (
  <In at={at} w={330} style={{ display: "inline-block", marginRight: 30, position: "relative" }}>
    <div style={{ background: "#fff", padding: "18px 22px", boxShadow: "0 14px 24px rgba(0,0,0,0.3)", borderTop: `14px solid ${color}` }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 30, color: C.cardInk }}>MP4</div>
      <Mono size={26} color={C.cardInk}>{name}</Mono>
    </div>
  </In>
);
const outChecks: [number, string][] = [[11.36, "長度"], [12.0, "中文"], [12.6, "動畫和預覽一樣"]];
export const Export: React.FC = () => (
  <>
    <Header chapter="STEP 5" title="Step 5：輸出 MP4" />
    <Paper at={1.44} x={110} y={190} w={1000} label="PROMPT">
      <div style={{ fontSize: 30, lineHeight: 1.45 }}>
        把片頭和數據動畫各輸出成 MP4，存到 output/（例如 output/intro.mp4、output/pmi.mp4）。輸出完告訴我每支影片的長度和檔案大小。
      </div>
    </Paper>
    <div style={{ position: "absolute", left: 1170, top: 200, width: 760 }}>
      <FileCard at={4.2} name="intro.mp4" color={B} />
      <FileCard at={4.5} name="pmi.mp4" color={G} />
    </div>
    <Note at={5.45} x={1170} y={400} w={640} h={230} color={O} rot={2} head="第一次比較慢" headSize={42}
      body={<>先下載算圖用的瀏覽器<Show at={8.25} style={{ fontWeight: 800, marginTop: 8 }}>30 秒影片：約一到數分鐘</Show></>} />
    <In at={11.36} x={130} y={500} w={900}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 14 }}>打開 MP4 檢查</div>
      <div style={{ display: "flex", gap: 22 }}>
        {outChecks.map(([at, text]) => (
          <div key={text} style={{ display: "flex", alignItems: "center", gap: 12, background: G, padding: "14px 24px", boxShadow: "0 12px 18px rgba(0,0,0,0.25)" }}>
            <Check at={at + 0.2} size={40} />
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 34, color: INK }}>{text}</div>
          </div>
        ))}
      </div>
    </In>
    <Paper at={13.79} x={130} y={700} w={1680} label="接成一支（用到 FFMPEG）">
      <Typed text="「把片頭接在數據動畫前面，輸出成 output/full.mp4」" at={14.7} dur={1.2} cursor={false}
        style={{ fontFamily: sans, fontSize: 36, fontWeight: 700, color: C.cardInk }} />
    </Paper>
  </>
);

/* ───────── s13 — challenges ───────── */
export const Challenges: React.FC = () => (
  <>
    <Header chapter="挑戰" title="兩個選做挑戰" />
    <Paper at={2.46} x={110} y={190} w={850} label="挑戰 A：簡報做成影片">
      <div style={{ fontSize: 27, lineHeight: 1.42 }}>
        <Line at={2.6}><span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/plan</span> 請用 Remotion 把 example/slides.pptx 做成影片：</Line>
        <Line at={2.8} mark={4.19}>1. 用 LibreOffice 把簡報轉成 PDF，再把每一頁轉成圖片。</Line>
        <Line at={3.0} mark={5.58}>2. 每頁停 6 秒，換頁用淡入淡出。</Line>
        <Line at={3.2} mark={6.8}>3. 把每頁的講者備註當成畫面下方的字幕。</Line>
        <Line at={3.4}>先給我看計畫，我同意後再做。最後輸出成 output/slides.mp4。</Line>
      </div>
    </Paper>
    <Note at={8.42} x={130} y={760} w={760} h={140} color={O} rot={-1.5} head="點擊動畫 → 只剩最後畫面" headSize={38} />
    <Stamp at={10.84} x={700} y={860} text="正常" size={44} rot={-8} />
    <Paper at={12.07} x={1010} y={190} w={800} label="挑戰 B：存成自己的 skill">
      <div style={{ fontSize: 27, lineHeight: 1.42 }}>
        請把剛剛「CSV 做成數據動畫影片」的做法，整理成這個資料夾裡的 skill，名稱叫 <b style={{ fontFamily: monoZ, color: C.warn }}>csv-to-video</b>。規則要包含：先算好數字給我確認再做影片、數字一定要從資料檔讀取不能寫死、缺值不能當成 0、影片輸出到 output/。…
      </div>
    </Paper>
    <In at={18.73} x={1010} y={690} w={800}>
      <div style={{ fontFamily: monoZ, fontSize: 22, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 10 }}>新對話試試看</div>
      <div style={{ background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "16px 26px", fontFamily: sans, fontWeight: 700, fontSize: 26,
        lineHeight: 1.4, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        請用 csv-to-video，把 example/臺灣採購經理人指數(pmi及nmi).csv 只取 2020 年以後的資料，做一支 20 秒的影片。
      </div>
    </In>
  </>
);

/* ───────── s14 — takeaways + next unit + fade to black ───────── */
const takeaways: [number, number, string, string, string][] = [
  [1.72, 3.08, "程式畫每一格", "換資料就是新影片", Y], [4.98, 7.26, "Studio 即時預覽", "說一句，畫面就改", B],
  [8.5, 9.2, "數字也要核對", "從資料檔讀，不寫死", G], [10.96, 12.14, "先確認授權", "用在工作上之前", O]];
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="總結" title="學到的事" />
      {takeaways.map(([at, bodyAt, head, body, color], i) => (
        <Note key={head} at={at} x={130 + i * 420} y={200} w={390} h={290} color={color} rot={i % 2 ? 1.5 : -2} head={head} headSize={40}
          body={<Show at={bodyAt}>{body}</Show>} />
      ))}
      <Note at={13.48} x={130} y={590} w={1100} h={250} color={V} rot={-1} head="下一步：單元 09　分組專題「聽聲辨位」" headSize={42}
        body={<><Show at={15.73}>用幾支手機做一套聽聲辨位系統</Show><Show at={18.83} style={{ fontWeight: 800 }}>找出豬舍裡是哪一欄的豬在咳嗽</Show></>} />
      <Scribble at={19.6} x={1300} y={700} size={76}>動手試試看！</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
