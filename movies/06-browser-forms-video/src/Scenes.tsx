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
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 06</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 96, color: C.text, marginTop: 10, lineHeight: 1.15 }}>讓 AI 操作網頁</div>
        <div style={{ fontFamily: monoZ, fontWeight: 600, fontSize: 40, color: C.text, marginTop: 8 }}>用 /browser 填網頁表單</div>
      </div>
      <Note at={0.8} x={1010} y={130} w={250} h={150} color={Y} rot={-4} head="工時週報" headSize={38} />
      <Note at={1.7} x={1290} y={150} w={250} h={150} color={B} rot={3} head="出差申請" headSize={38} />
      <Note at={2.5} x={1570} y={130} w={250} h={150} color={G} rot={-2} head="活動報名" headSize={38} />
      <Scribble at={3.6} x={1040} y={320} size={56} rot={-3}>一格一格填進網頁…</Scribble>
      <Browser at={7.96} x={150} y={470} w={880} url={FORM_URL}>
        <Field label="Text input" value="王小明" fill={13.1} />
        <Field label="Dropdown" value="Two" fill={13.5} />
        <Field label="Date picker" value="2026-12-11" fill={13.9} />
        <div style={{ display: "inline-block", marginTop: 6, background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 26, padding: "8px 26px", borderRadius: 6 }}>Submit</div>
      </Browser>
      <Tape at={7.96} x={500} y={452} rot={-3} />
      <Note at={7.08} x={1110} y={470} w={660} h={190} color={P} rot={2} head="能不能交給 AI 來填？" headSize={44} />
      <Stamp at={14.9} x={1150} y={730} text="停在送出前" size={56} rot={-6} />
    </>
  );
};

/* ───────── s2 — three steps + optional ───────── */
export const Steps: React.FC = () => (
  <>
    <Header chapter="開場" title="三個步驟＋一個選做" />
    <Note at={2.53} x={130} y={230} w={390} h={290} color={Y} rot={-2} num="1" head="連上 Chrome" body={<>打開遠端除錯<br />按 Allow</>} headSize={42} />
    <Note at={4.03} x={560} y={245} w={390} h={290} color={B} rot={1.5} num="2" head="填練習表單" body={<>照資料檔填<br />停在送出前</>} headSize={42} />
    <Note at={6.17} x={990} y={230} w={390} h={290} color={G} rot={-1.5} num="3" head="用在工作上" body={<>四個原則<br />一個範本</>} headSize={42} />
    <Note at={8.34} x={1420} y={245} w={390} h={290} color={O} rot={2} num="+" head="選做" body={<>假旅行社<br />模擬訂機票</>} headSize={42} />
    <Paper at={10.13} x={130} y={620} w={1100} label="OPEN FOLDER">
      <Mono size={50}>06-ai-workshop-browser-forms</Mono>
    </Paper>
    <Scribble at={12.2} x={1290} y={660} size={50} rot={-3}>不要開外層資料夾</Scribble>
  </>
);

/* ───────── s3 — practice sites (all fake) ───────── */
const fieldTypes: [string, string][] = [["文字", Y], ["密碼", P], ["下拉選單", B], ["勾選框", G], ["日期", O], ["滑桿", V]];
export const Sites: React.FC = () => (
  <>
    <Header chapter="開場" title="練習網站：全部是假的" />
    <Note at={0.5} x={130} y={220} w={1680} h={150} color={Y} rot={-0.8} head="公開給人練習網頁自動化" headSize={46}
      body={<Show at={3.83}>填什麼都不會送到真實的系統</Show>} />
    <Paper at={6.1} x={130} y={430} w={1000} label="SELENIUM 練習表單">
      <Mono size={34}>{FORM_URL}</Mono>
      <div style={{ marginTop: 22 }}>
        {fieldTypes.map(([t, c], i) => <Chip key={t} at={8.31 + i * 0.15} text={t} color={c} size={30} />)}
      </div>
    </Paper>
    <Paper at={10.49} x={1200} y={430} w={610} label="BLAZEDEMO（選做）">
      <Mono size={40}>blazedemo.com</Mono>
      <div style={{ fontWeight: 800, fontSize: 36, marginTop: 14 }}>示範用的假旅行社</div>
      <div style={{ fontSize: 28, marginTop: 6, color: C.muted }}>查航班到付款全是假的</div>
    </Paper>
  </>
);

/* ───────── s4 — requirements ───────── */
export const Requirements: React.FC = () => (
  <>
    <Header chapter="開場" title="電腦需求" />
    <Note at={2.2} x={130} y={240} w={520} h={420} color={Y} rot={-2} num="1" head="Chrome 144+"
      body={<><div>查版本：</div><div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 8 }}><Mono size={28}>chrome://version</Mono></div></>} />
    <Note at={3.84} x={700} y={255} w={520} h={420} color={B} rot={1.5} num="2" head="Node.js"
      body={<><div>單元 01 已安裝</div><Show at={6.18} style={{ marginTop: 10 }}>/browser 會用到 <span style={{ fontFamily: monoZ, fontWeight: 800 }}>npx</span></Show></>} />
    <Note at={8.98} x={1270} y={240} w={520} h={420} color={G} rot={-1.5} num="3" head="本機資料夾"
      body={<Show at={10.42}><Strike at={10.8}>Remote-SSH</Strike><br /><Strike at={11.1}>Dev Containers</Strike><div style={{ fontWeight: 800, marginTop: 6 }}>不能用</div></Show>} />
  </>
);

/* ───────── s5 — safety ───────── */
export const Safety: React.FC = () => (
  <>
    <Header chapter="開場" title="最重要的提醒" />
    <Note at={1.75} x={130} y={210} w={1680} h={230} color={P} rot={-0.8} head={<Bang text="開啟遠端除錯後" />} headSize={50}
      body={<Show at={3.36} style={{ fontSize: 44, fontWeight: 900 }}>AI 可以操作這個 Chrome 裡所有已登入的網站</Show>} />
    <In at={6.89} x={130} y={500} w={1000}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 10 }}>練習前：關掉不相關的分頁</div>
    </In>
    <Browser at={6.89} x={130} y={550} w={1000} url={FORM_URL}
      tabs={<><Tab text="網路銀行" close={7.6} /><Tab text="信箱" close={8.87} /><Tab text="Web form" active /></>}>
      <div style={{ height: 110, display: "flex", alignItems: "center", fontSize: 30, color: C.muted }}>只留練習用的分頁</div>
    </Browser>
    <Paper at={10.73} x={1210} y={530} w={600} label="練習完">
      <div style={{ fontWeight: 800, fontSize: 34, marginBottom: 18 }}>把遠端除錯關掉</div>
      <Toggle on={0} off={11.6} label="遠端除錯" />
    </Paper>
  </>
);

/* ───────── s6 — turn on remote debugging ───────── */
export const RemoteDebug: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="Step 1：讓 AI 連上你的 Chrome" />
    <Paper at={1.55} x={130} y={220} w={560} label="斜線指令">
      <Mono size={80}>/browser</Mono>
    </Paper>
    <Arrow at={3.0} x1={720} y1={300} x2={880} y2={300} />
    <Note at={3.0} x={910} y={210} w={900} h={170} color={B} rot={1.5} head="透過 Chrome 的遠端除錯" headSize={44} body="操作你的瀏覽器" />
    <div style={{ position: "absolute", left: 140, top: 430, width: 1700 }}>
      <Chip at={5.71} text="打開網址" color={Y} size={38} />
      <Chip at={6.54} text="點按鈕" color={G} size={38} />
      <Chip at={7.28} text="打字" color={O} size={38} />
      <Chip at={7.89} text="截圖" color={V} size={38} />
    </div>
    <Browser at={8.76} x={130} y={560} w={1240} url={<Typed text="chrome://inspect/#remote-debugging" at={10.6} dur={2.4} cursor={false} />}>
      <div style={{ height: 120, display: "flex", alignItems: "center" }}>
        <Toggle on={16.2} label="Remote debugging" />
      </div>
    </Browser>
    <Scribble at={8.76} x={1420} y={620} size={56} rot={-4}>第一次：</Scribble>
    <Scribble at={9.4} x={1420} y={700} size={56} rot={-4}>打開開關</Scribble>
  </>
);

/* ───────── s7 — list the fields ───────── */
const listed: [number, string, string][] = [[12.72, "文字", Y], [13.43, "密碼", P], [14.05, "下拉選單", B], [15.09, "勾選框", G], [15.99, "日期", O], [16.57, "滑桿", V]];
export const ListFields: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="先只列出欄位" />
    <Paper at={0.61} x={110} y={200} w={1130} label="PROMPT　列出欄位">
      <div style={{ fontSize: 33, lineHeight: 1.5 }}>
        <Line at={0.8}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> 請打開 <span style={{ fontFamily: monoZ, fontSize: 28 }}>https://www.selenium.dev/selenium/web/web-form.html</span> ，
        </Line>
        <Line at={1.0} mark={4.29}>列出這張表單有哪些欄位（畫面上的名稱和欄位類型），</Line>
        <Line at={1.2} mark={5.33}>先不要填任何東西。</Line>
      </div>
    </Paper>
    <Paper at={6.73} x={1300} y={200} w={510} label="CHROME 連線提示">
      <div style={{ fontSize: 30, marginBottom: 20 }}>允許連線嗎？</div>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 30, padding: "10px 30px", borderRadius: 6 }}>Allow</div>
        <div style={{ border: "2px solid #b9c0c8", fontWeight: 700, fontSize: 30, padding: "8px 26px", borderRadius: 6, color: C.muted }}>Deny</div>
      </div>
    </Paper>
    <Scribble at={8.53} x={1320} y={470} size={60} rot={-4}>60 秒內按 Allow</Scribble>
    <In at={10.59} x={130} y={640} w={900}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600 }}>預期：AI 列出十幾個欄位</div>
    </In>
    <div style={{ position: "absolute", left: 130, top: 700, width: 1700 }}>
      {listed.map(([at, t, c]) => <Chip key={t} at={at} text={t} color={c} size={40} />)}
    </div>
  </>
);

/* ───────── s8 — troubleshooting ───────── */
export const Trouble: React.FC = () => (
  <>
    <Header chapter="STEP 1" title="連不上時" />
    <Note at={1.54} x={130} y={220} w={1000} h={560} color={O} rot={-1.2} head="? 沒有回應、逾時" headSize={48}
      body={<>
        <Show at={3.14} style={{ marginTop: 10 }}>・沒在 60 秒內按 Allow</Show>
        <Show at={5.42}>・或找不到 <span style={{ fontFamily: monoZ, fontWeight: 800 }}>npx</span></Show>
        <Show at={7.03} style={{ background: "rgba(255,255,255,0.75)", padding: "12px 18px", marginTop: 22, fontWeight: 700 }}>
          請 AI 檢查 <span style={{ fontFamily: monoZ }}>node</span>、<span style={{ fontFamily: monoZ }}>npx</span> 的版本，再重送一次
        </Show>
      </>} bodySize={36} />
    <Note at={9.62} x={1190} y={240} w={620} h={400} color={B} rot={1.8} head={<>? 找不到 <span style={{ fontFamily: monoZ }}>/browser</span></>} headSize={44}
      body={<>輸入 / 後沒有出現<Show at={10.78} style={{ fontWeight: 900, marginTop: 18, fontSize: 40 }}>先更新 Antigravity</Show></>} bodySize={34} />
  </>
);

/* ───────── s9 — fill the form from the data file ───────── */
const dataRows: [string, string][] = [["Text input", "王小明"], ["Password", "practice-only-2026"], ["Dropdown (select)", "Two"], ["Date picker", "2026-12-11"], ["Example range", "8"]];
export const FillForm: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="Step 2：照資料檔填練習表單" />
    <Paper at={0.5} x={110} y={200} w={760} label="@example/form_data.zh-TW.md">
      {dataRows.slice(0, 2).map(([k, v]) => <Mono key={k} size={27}><span style={{ color: C.muted }}>{k}：</span>{v}</Mono>)}
      <div style={{ height: 14 }} />
      <Line at={0.5} mark={3.62}>
        <Mono size={27}><span style={{ color: C.muted }}>Disabled input：</span>測試文字</Mono>
      </Line>
      {dataRows.slice(2).map(([k, v]) => <Mono key={k} size={27}><span style={{ color: C.muted }}>{k}：</span>{v}</Mono>)}
      <Mono size={27} color={C.muted}>…</Mono>
    </Paper>
    <Note at={6.2} x={130} y={640} w={740} h={180} color={P} rot={-1.5} head="網頁上是停用的欄位" headSize={40}
      body={<Show at={8.36}>故意放進來：看 AI 會不會硬填</Show>} />
    <Paper at={11.26} x={930} y={200} w={880} label="PROMPT　照資料檔填表">
      <div style={{ fontSize: 27, lineHeight: 1.45 }}>
        <Line at={11.4}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> 請打開 …/web-form.html ，依照 <span style={{ fontFamily: monoZ }}>@example/form_data.zh-TW.md</span> 填寫表單：
        </Line>
        <Line at={12.87} mark={12.87}>1. 只填資料檔有寫的欄位；填不進去的欄位不要想辦法硬改，跳過並告訴我原因。</Line>
        <Line at={17.57} mark={17.57}>2. 填完後截圖，停在 Submit 前，不要按 Submit。</Line>
        <Line at={20.18} mark={20.18}>3. 用表格列出每個欄位：資料檔的值、畫面上實際的值、是否一致。</Line>
      </div>
    </Paper>
  </>
);

/* ───────── s10 — you check, then submit ───────── */
export const CheckSubmit: React.FC = () => (
  <>
    <Header chapter="STEP 2" title="你來核對，再送出" />
    <Browser at={0.5} x={110} y={200} w={860} url={FORM_URL}>
      <Field label="Text input" value="王小明" fill={0} check={1.6} />
      <Field label="Password" value="••••••••••" fill={0} check={2.0} />
      <Field label="Disabled input" disabled />
      <Field label="Dropdown" value="Two" fill={0} check={2.4} />
      <Field label="Date picker" value="2026-12-11" fill={0} check={2.8} />
      <div style={{ display: "inline-block", marginTop: 6, background: "#1a73e8", color: "#fff", fontWeight: 800, fontSize: 26, padding: "8px 26px", borderRadius: 6 }}>Submit</div>
    </Browser>
    <Scribble at={1.44} x={140} y={790} size={52} rot={-3}>你自己看畫面，和對照表一致？</Scribble>
    <In at={4.5} x={1030} y={210} w={780}>
      <div style={{ display: "inline-block", background: C.accent, color: "#fff", borderRadius: 24, borderBottomRightRadius: 6, padding: "18px 30px", fontFamily: sans,
        fontWeight: 700, fontSize: 32, boxShadow: "0 12px 20px rgba(0,0,0,0.25)" }}>
        <Typed text="核對過了，請按 Submit，告訴我結果頁顯示什麼。" at={4.7} dur={1.6} cursor={false} style={{ color: "#fff" }} />
      </div>
    </In>
    <Paper at={8.22} x={1030} y={380} w={780} label="結果頁">
      <div style={{ fontWeight: 900, fontSize: 44 }}>Form submitted</div>
      <div style={{ fontSize: 34, marginTop: 4 }}>Received!</div>
    </Paper>
    <Note at={9.64} x={1030} y={620} w={780} h={190} color={O} rot={1.5} head="真實表單送出後通常改不回來" headSize={36}
      body="請假單・報名表・付款" />
    <Stamp at={12.86} x={1080} y={860} text="AI 只填，你來送出" size={50} rot={-4} />
  </>
);

/* ───────── s11 — four principles ───────── */
const principles: [number, string, React.ReactNode, number, string][] = [
  [4.84, "你自己登入", "密碼不寫進 prompt 或檔案", 5.89, Y],
  [8.22, "資料來源寫清楚", <>用 <b style={{ fontFamily: monoZ }}>@</b> 指定資料檔<br />沒有的欄位留空回報</>, 9.87, B],
  [14.08, "只填不送", "停在送出前，或只按「暫存」", 15.05, G],
  [17.65, "先確認可以用", "單位允許自動化工具", 18.4, O],
];
export const Principles: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="Step 3：用在自己工作的四個原則" />
    {principles.map(([at, head, body, bAt, color], i) => (
      <Note key={head} at={at} x={130 + i * 425} y={260} w={390} h={460} color={color} rot={i % 2 ? 2 : -2} num={String(i + 1)} head={head} headSize={42}
        body={<Show at={bAt}>{body}</Show>} />
    ))}
  </>
);

/* ───────── s12 — template prompt + good fits ───────── */
const Ang: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ background: "#ffe9a8", padding: "0 6px", fontFamily: monoZ, fontSize: 26 }}>{children}</span>;
const fits: [number, string, string, string][] = [[11.12, "工作紀錄", "工時系統", Y], [13.76, "出差行程", "差旅申請單", B]];
export const Template: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="範本：套用到你的表單" />
    <Paper at={0.5} x={110} y={200} w={1100} label="PROMPT　範本（README 裡有完整版）">
      <div style={{ fontSize: 29, lineHeight: 1.5 }}>
        <Line at={0.7}>
          <span style={{ color: C.warn, fontWeight: 800, fontFamily: monoZ }}>/browser</span> 我已經在 Chrome 登入 <Ang>&lt;系統名稱&gt;</Ang>，畫面停在 <Ang>&lt;表單名稱&gt;</Ang>。請依照 <Ang>@&lt;資料檔&gt;</Ang> 填寫這張表單：
        </Line>
        <Line at={0.9} mark={4.82}>1. 先列出畫面上的所有欄位和你打算填的值，等我確認再開始填。</Line>
        <Line at={1.1}>2. 資料檔沒有的欄位留空並告訴我，不要自己猜。</Line>
        <Line at={1.3} mark={9.05}>3. 填完後截圖，停在送出前；有「暫存」按鈕就按暫存，不要按送出。</Line>
      </div>
    </Paper>
    <Scribble at={1.97} x={160} y={770} size={54} rot={-3}>把 &lt;&gt; 換成你的系統和資料檔</Scribble>
    <In at={11.12} x={1290} y={200} w={520}>
      <div style={{ fontFamily: monoZ, fontSize: 26, color: C.text, letterSpacing: 2, fontWeight: 600 }}>適合的工作</div>
    </In>
    {fits.map(([at, a, b, color], i) => (
      <Note key={a} at={at} x={1290} y={260 + i * 220} w={520} h={180} color={color} rot={i % 2 ? 2 : -2} head={a} headSize={40} body={<>→ {b}</>} bodySize={36} />
    ))}
    <Stamp at={16.44} x={1270} y={720} text="每填完一筆就確認" size={38} rot={-5} />
  </>
);

/* ───────── s13 — cautions + checking your own pages ───────── */
export const Cautions: React.FC = () => (
  <>
    <Header chapter="STEP 3" title="要小心的事" />
    <Note at={1.68} x={130} y={220} w={520} h={560} color={P} rot={-2} head={<Bang text="網頁藏著指令" />} headSize={44}
      body={<>網頁文字可能是寫給 AI 的指令
        <Show at={4.52} style={{ fontWeight: 900, marginTop: 16 }}>只操作信任的網站</Show>
        <Show at={6.4} style={{ marginTop: 16 }}>做出沒要求的動作 → 立刻停止</Show></>} />
    <Note at={9.23} x={700} y={235} w={520} h={560} color={O} rot={1.5} head={<Bang text="禁止的用途" />} headSize={44}
      body={<>搶票、搶購、大量註冊
        <Show at={10.83} style={{ fontWeight: 900, marginTop: 16 }}>台灣用程式搶購藝文票券是違法的</Show>
        <Show at={11.6} style={{ fontSize: 24, marginTop: 10 }}>《文化創意產業發展法》第 10 條之 1</Show></>} />
    <Note at={14.91} x={1270} y={220} w={540} h={240} color={G} rot={-1.5} head="最常見的用法" headSize={40}
      body={<Show at={16.75} style={{ fontWeight: 800 }}>檢查自己做的網頁</Show>} />
    <SnakeBoard at={19.05} x={1300} y={510} cell={26} />
    <Scribble at={19.3} x={1340} y={780} size={44} rot={-4}>單元 05 的貪食蛇</Scribble>
  </>
);

/* ───────── s14 — optional: mock booking, report must match the screen ───────── */
export const Booking: React.FC = () => (
  <>
    <Header chapter="選做" title="選做：模擬訂機票" />
    <Paper at={0.5} x={110} y={200} w={480} label="BLAZEDEMO">
      <Mono size={38}>blazedemo.com</Mono>
      <Show at={3.0} style={{ fontWeight: 800, fontSize: 32, marginTop: 10 }}>全是假的・不會扣款</Show>
    </Paper>
    <Note at={4.15} x={650} y={200} w={360} h={190} color={Y} rot={-2} num="1" head="選最便宜的航班" headSize={34} />
    <Note at={6.2} x={1040} y={210} w={360} h={190} color={B} rot={1.5} num="2" head="填好購買頁" headSize={34} />
    <Note at={7.22} x={1430} y={200} w={380} h={190} color={G} rot={-1.5} num="3" head={<>停在 Purchase<br />Flight 前</>} headSize={32} />
    <Paper at={9.11} x={110} y={470} w={700} label="AI 選的：最便宜">
      <div style={{ fontWeight: 900, fontSize: 48 }}>Aer Lingus 9696</div>
      <Mono size={34}>$200.98</Mono>
    </Paper>
    <Show at={11.79} style={{ position: "absolute", left: 840, top: 500, fontFamily: handZ, fontSize: 150, color: C.warn, fontWeight: 700 }}>≠</Show>
    <Paper at={11.79} x={1010} y={470} w={800} label="購買頁顯示：網站的固定畫面">
      <div style={{ fontWeight: 900, fontSize: 48 }}>United UA954</div>
      <Mono size={34}>TLV → SFO</Mono>
    </Paper>
    <Stamp at={15.61} x={150} y={760} text="好的回報：主動指出不一樣" size={44} rot={-4} />
    <Scribble at={18.35} x={1060} y={770} size={52} rot={-3}>先停下來，不要送出</Scribble>
  </>
);

/* ───────── s15 — takeaways + fade to black ───────── */
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="總結" title="學到的事" />
      <Note at={1.42} x={130} y={220} w={390} h={430} color={Y} rot={-2} head={<span style={{ fontFamily: monoZ, fontSize: 50 }}>/browser</span>}
        body={<>打開網頁<br /><ShowSpan at={4.59}>填欄位</ShowSpan><ShowSpan at={5.2}>・截圖</ShowSpan></>} />
      <Note at={5.5} x={555} y={235} w={390} h={430} color={B} rot={1.5} head="填表三關鍵" headSize={42}
        body={<><div><b style={{ fontFamily: monoZ }}>@</b> 指定資料來源</div><Show at={7.69}>填不進去要回報</Show><Show at={9.35}>停在送出前</Show></>} />
      <Note at={11.45} x={980} y={220} w={390} h={430} color={G} rot={-1.5} head="你自己登入" headSize={42}
        body={<>密碼不寫進 prompt<Show at={12.6} style={{ marginTop: 8 }}>練習完關掉遠端除錯</Show></>} />
      <Note at={14.8} x={1405} y={235} w={410} h={430} color={O} rot={2} head="下一步：單元 07" headSize={40}
        body={<><Show at={15.6}>請 AI 下載開源工具</Show><Show at={17.0} style={{ fontFamily: monoZ, fontWeight: 800 }}>MarkItDown</Show>
          <Show at={18.81} style={{ marginTop: 8 }}>看懂・安裝・使用</Show><Show at={20.76}>再寫自己的小程式</Show></>} />
      <Scribble at={22.4} x={420} y={740} size={80}>動手試試看！</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
