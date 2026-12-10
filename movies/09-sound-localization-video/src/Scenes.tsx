import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, Header, In, Stamp, cjkFamily, hand, mono, sans, useIn, useRamp, useSceneFrame } from "./ui";

// 09 sound-localization — kraft paper + sticky notes (same look as units 00–05). Every `at` is scene seconds (voice starts after lead).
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
        <div style={{ fontFamily: monoZ, fontSize: 30, color: C.accent2, letterSpacing: 3, fontWeight: 600 }}>AI 工作坊 · 單元 09</div>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 104, color: C.text, marginTop: 10, lineHeight: 1.15 }}>聽聲辨位</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: C.text, marginTop: 8 }}>分組專題</div>
      </div>
      <Note at={2.1} x={1010} y={130} w={760} h={200} color={P} rot={-2} head="哪一欄的豬在咳嗽？" headSize={58} body="聽到一聲咳嗽，你說得出來嗎？" bodySize={32} />
      <Note at={6.6} x={150} y={520} w={680} h={250} color={B} rot={1.5} head="幾支手機＋一台筆電" headSize={46}
        body={<Show at={8.6}>自己做出一套聽聲辨位系統</Show>} />
      <PenGrid at={6.8} x={gx} y={gy} cell={cell} hot="B2" hotAt={11.1} labelSize={36} />
      {[[gx - 30, gy - 30], [gx + 3 * cell + 30, gy - 30], [gx - 30, gy + 2 * cell + 30], [gx + 3 * cell + 30, gy + 2 * cell + 30]].map(([px, py], i) => (
        <Phone key={i} x={px} y={py} at={7.2 + i * 0.15} size={0.9} />
      ))}
      <Phone x={gx + 1.5 * cell} y={gy + 1.5 * cell} at={8.0} pig />
      <Rings cx={gx + 1.5 * cell} cy={gy + 1.5 * cell} at={8.2} max={130} />
      <Scribble at={11.9} x={170} y={800} size={60} rot={-3}>聽到咳嗽 → 說出是哪一欄</Scribble>
    </>
  );
};

/* ───────── s2 — no fixed steps ───────── */
export const NoSteps: React.FC = () => (
  <>
    <Header chapter="開場" title="這個單元沒有標準答案" />
    <Paper at={0.6} x={130} y={220} w={760} label="前面每個單元">
      <div style={{ fontWeight: 800, fontSize: 40 }}>Step 1 → Step 2 → 預期結果</div>
    </Paper>
    <Stamp at={3.4} x={420} y={380} text="這個單元沒有" size={50} rot={-6} />
    <In at={4.2} x={960} y={225} w={420}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600, marginBottom: 14 }}>手冊提供</div>
    </In>
    <div style={{ position: "absolute", left: 960, top: 280, width: 860 }}>
      <Chip at={4.3} text="情境" color={Y} size={38} />
      <Chip at={5.5} text="論文" color={B} size={38} />
      <Chip at={6.0} text="線索" color={G} size={38} />
      <Chip at={6.4} text="注意事項" color={O} size={38} />
    </div>
    <Note at={7.4} x={130} y={540} w={620} h={260} color={V} rot={-1.5} head="方法、做到哪一關" headSize={42} body={<Show at={8.4}>由你們決定</Show>} />
    <Note at={9.7} x={800} y={555} w={480} h={250} color={Y} rot={1.5} head="半天（約 3 小時）" headSize={38} body={<span style={{ fontWeight: 900, fontSize: 40 }}>關卡 1–2</span>} />
    <Note at={12.2} x={1330} y={540} w={480} h={250} color={G} rot={-1.5} head="一整天" headSize={38} body={<span style={{ fontWeight: 900, fontSize: 40 }}>挑戰關卡 3–4</span>} />
  </>
);

/* ───────── s3 — why the AI can't do this ───────── */
export const WhyNotAI: React.FC = () => (
  <>
    <Header chapter="開場" title="為什麼這題 AI 不能代勞" />
    <Note at={0.7} x={130} y={220} w={500} h={250} color={B} rot={-2} head="AI 會寫程式" headSize={46} body="手機網頁、伺服器、定位程式" bodySize={28} />
    <Note at={2.5} x={700} y={235} w={520} h={250} color={P} rot={1.5} head="聲音從哪裡來？" headSize={46} body={<Show at={3.6}>AI 不知道</Show>} />
    <Note at={5.4} x={1290} y={220} w={520} h={250} color={G} rot={-1.5} head="答案在真實世界" headSize={44} body={<Show at={6.9}>要靠你們的手機去量</Show>} />
    <Paper at={8.2} x={130} y={560} w={1680} label="分工">
      <div style={{ display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ fontWeight: 900, fontSize: 48, whiteSpace: "nowrap" }}>AI：寫程式</div>
        <div style={{ width: 4, height: 90, background: C.muted }} />
        <Show at={10.2} style={{ fontWeight: 900, fontSize: 48, whiteSpace: "nowrap" }}>
          你們：設計實驗<ShowSpan at={11.9}>・收集資料</ShowSpan><ShowSpan at={12.8}>・判斷對錯</ShowSpan>
        </Show>
      </div>
    </Paper>
  </>
);

/* ───────── s4 — scenario: coughs in a pig barn ───────── */
export const Scenario: React.FC = () => (
  <>
    <Header chapter="情境" title="情境：豬舍裡的咳嗽聲" />
    <Note at={1.4} x={130} y={220} w={520} h={270} color={Y} rot={-2} head="呼吸道疾病" headSize={46} body="養豬場常見的問題" />
    <Note at={4.4} x={700} y={235} w={520} h={270} color={P} rot={1.5} head="咳嗽" headSize={46} body="早期徵兆之一" />
    <Note at={5.8} x={1270} y={220} w={540} h={270} color={O} rot={-1.5} head="豬舍很大、豬很多" headSize={42} body={<Show at={7.6}>沒人能整天守著聽</Show>} />
    <Paper at={9.2} x={130} y={580} w={1680} label="比利時魯汶大學（KU LEUVEN）等團隊 · 2000 年代起">
      <div style={{ display: "flex", alignItems: "center", gap: 40, height: 120 }}>
        <Show at={12.7} style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ position: "relative", width: 60, height: 90 }}><Phone x={30} y={45} at={12.7} /></div>
          <div style={{ fontWeight: 900, fontSize: 44, whiteSpace: "nowrap" }}>豬舍裝麥克風</div>
        </Show>
        <Show at={14.2} style={{ fontFamily: handZ, fontSize: 70, color: C.warn }}>→</Show>
        <Show at={14.2} style={{ fontWeight: 900, fontSize: 44, whiteSpace: "nowrap" }}>電腦自動辨識咳嗽</Show>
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
      <Header chapter="情境" title="用時間差算出位置" />
      <PenGrid at={0.6} x={270} y={290} cell={220} labelSize={32} hot="A3" hotAt={13.1} />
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
      <Note at={5.6} x={1100} y={210} w={710} h={220} color={Y} rot={1.5} head="2007：7 支麥克風" headSize={44} body="吊在 1.2 公尺高" />
      <Note at={9.0} x={1100} y={470} w={710} h={220} color={B} rot={-1.5} head="平均誤差" headSize={44}
        body={<>長邊約 ±61 cm・短邊約 ±34 cm<Show at={11.8} style={{ fontWeight: 800 }}>作者：夠用了</Show></>} />
      <Scribble at={13.1} x={1080} y={740} size={48} rot={-3}>找出哪一欄，不一定是哪一頭豬</Scribble>
    </>
  );
};

/* ───────── s6 — classroom version ───────── */
export const Classroom: React.FC = () => {
  const gx = 150, gy = 250, cell = 230;
  const mics: [number, number, number][] = [[gx - 30, gy - 30, 9.5], [gx + 3 * cell + 30, gy - 30, 9.7], [gx - 30, gy + 2 * cell + 30, 9.9], [gx + 3 * cell + 30, gy + 2 * cell + 30, 10.1]];
  const dim = useIn(3.8, 16);
  return (
    <>
      <Header chapter="課堂任務" title="課堂版：6 個豬欄" />
      <PenGrid at={1.2} x={gx} y={gy} cell={cell} labelsAt={6.1} hot="B2" hotAt={7.8} labelSize={38} />
      <div style={{ position: "absolute", left: gx, top: gy + 2 * cell + 64, width: cell, textAlign: "center", opacity: dim, fontFamily: monoZ, fontWeight: 700, fontSize: 28, color: C.text, zIndex: 27 }}>
        ← 1.5 m →</div>
      <Show at={3.8} style={{ position: "absolute", left: gx + cell + 20, top: gy + 2 * cell + 60, fontFamily: sans, fontWeight: 700, fontSize: 30, color: C.text, zIndex: 27 }}>
        每欄 1.5 m × 1.5 m</Show>
      {mics.map(([x, y, at], i) => <Phone key={i} x={x} y={y} at={at} />)}
      <Phone x={gx + 1.5 * cell} y={gy + 1.5 * cell} at={7.8} pig />
      <Rings cx={gx + 1.5 * cell} cy={gy + 1.5 * cell} at={8.0} max={120} />
      <Scribble at={11.1} x={gx + 2 * cell - 40} y={gy + 2 * cell + 100} size={46} rot={-2}>麥克風位置自己決定</Scribble>
      <Note at={7.8} x={1080} y={200} w={730} h={190} color={P} rot={-1.5} head="一支手機＝咳嗽的豬" headSize={40} body="放進某一欄播放咳嗽聲" bodySize={28} />
      <Note at={9.5} x={1080} y={420} w={730} h={190} color={B} rot={1.5} head="其他手機＝麥克風" headSize={40} body="擺在豬欄周圍或上方" bodySize={28} />
      <Note at={12.7} x={1080} y={640} w={730} h={200} color={Y} rot={-1.5} head="筆電：伺服器＋結果" headSize={40}
        body={<Show at={14.0}>至少顯示「哪一欄在咳嗽」</Show>} bodySize={28} />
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
    <Header chapter="課堂任務" title="怎麼驗收" />
    <Note at={1.9} x={130} y={220} w={520} h={560} color={Y} rot={-2} num="10" head="定位測試" headSize={46}
      body={<>隨機放進一欄<br />系統回答欄位<Show at={5.0} style={{ fontWeight: 800, marginTop: 10 }}>測 10 次，記錄答對幾次</Show><Tally at={5.4} /></>} />
    <Note at={7.0} x={700} y={235} w={520} h={560} color={B} rot={1.5} num="×" head="干擾測試" headSize={46}
      body={<><ShowSpan at={9.6}>說話、</ShowSpan><ShowSpan at={10.1}>拍手、</ShowSpan><ShowSpan at={10.6}>關門</ShowSpan>
        <Show at={10.9} style={{ fontWeight: 800 }}>不能算成咳嗽</Show>
        <div style={{ background: "rgba(255,255,255,0.75)", padding: "6px 14px", marginTop: 16, fontSize: 28, fontWeight: 700 }}>做到關卡 4 才需要</div></>} />
    <Note at={12.4} x={1270} y={220} w={540} h={560} color={G} rot={-1.5} num="3" head="分鐘報告" headSize={46}
      body={<><Show at={14.7}>怎麼運作</Show><Show at={15.6}>最常錯在哪</Show><Show at={16.6}>為什麼</Show>
        <div style={{ fontSize: 26, marginTop: 16 }}>加分：用單元 08 的 Remotion 做 1 分鐘成果影片</div></>} />
  </>
);

/* ───────── s8 — teams, equipment, cough clips ───────── */
const Item: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <Show at={at} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
    <Check at={at + 0.1} size={34} />
    <div style={{ fontWeight: 700, fontSize: 34 }}>{children}</div>
  </Show>
);
export const Equipment: React.FC = () => (
  <>
    <Header chapter="分組" title="分組、器材與咳嗽聲" />
    <Paper at={0.5} x={110} y={210} w={640} label="每組 4–5 人，準備">
      <Item at={1.7}>每人一支手機</Item>
      <Show at={3.0} style={{ fontSize: 28, margin: "-6px 0 16px 48px", color: C.cardInk }}>iPhone、Android 可以混用</Show>
      <Item at={6.4}>一台筆電</Item>
      <Item at={7.7}>捲尺、紙膠帶</Item>
    </Paper>
    <Paper at={8.5} x={810} y={200} w={1000} label="example/ · 4 段 5 秒的真實豬場錄音">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px" }}>
        {[1, 2, 3, 4].map((i) => (
          <Show key={i} at={8.9 + i * 0.35}>
            <Mono size={22}>pig_cough_0{i}.wav</Mono>
            <Img src={staticFile(`img/wave${i}.png`)} style={{ width: 440, height: 88, display: "block", background: "#f4efe2" }} />
          </Show>
        ))}
      </div>
      <div style={{ fontSize: 22, color: C.muted, marginTop: 14 }}>節錄自 aSwine Audio Dataset（CC BY-NC 4.0：非商業、標示出處）</div>
    </Paper>
    <Note at={13.4} x={810} y={630} w={700} h={200} color={G} rot={-1.5} head="也可以用人的咳嗽聲" headSize={42} body={<Show at={14.9}>定位方法都一樣</Show>} />
  </>
);

/* ───────── s9 — roles + agree on the protocol first ───────── */
const ROLES: [number, string, string, string][] = [
  [2.1, "手機端", "收音、偵測事件|回報時間和音量", Y], [2.8, "伺服器", "收集各手機回報|配對「同一個聲音」", B],
  [4.0, "定位", "時間差或音量|→ 位置 → 欄位", G], [4.3, "畫面與實驗", "豬欄地圖、量位置|實驗紀錄", O]];
export const Protocol: React.FC = () => (
  <>
    <Header chapter="分組" title="四個角色，先約定介面" />
    {ROLES.map(([at, head, body, color], i) => (
      <Note key={head} at={at} x={130 + i * 425} y={200} w={385} h={260} color={color} rot={i % 2 ? 2 : -2} head={head} headSize={40} body={<>{body.split("|").map((t) => <div key={t}>{t}</div>)}</>} bodySize={28} />
    ))}
    <Scribble at={4.7} x={140} y={490} size={48} rot={-2}>每個人用自己的 AI 做自己的部分</Scribble>
    <Paper at={8.9} x={130} y={600} w={1060} label="動手之前，全組先約定">
      <div style={{ fontWeight: 800, fontSize: 36 }}>手機 ↔ 伺服器 傳什麼訊息（附 JSON 範例）</div>
      <Show at={12.5} style={{ marginTop: 10 }}><Mono size={52} color={C.warn}>docs/protocol.md</Mono></Show>
    </Paper>
    <Stamp at={15.8} x={1270} y={680} text="最後才接得起來" size={46} rot={-6} />
  </>
);

/* ───────── s10 — read these first ───────── */
export const ReadFirst: React.FC = () => (
  <>
    <Header chapter="先讀" title="先讀這些" />
    <Note at={1.0} x={130} y={210} w={800} h={430} color={Y} rot={-1.5} num="①" head="BeepBeep 論文" headSize={46}
      body={<><Show at={2.6}>兩支手機沒有對時</Show><Show at={3.7}>也能用聲音量出距離</Show>
        <Show at={5.7} style={{ fontWeight: 900, marginTop: 6 }}>10 m 內誤差約 1–2 cm</Show></>} />
    <Stamp at={7.5} x={420} y={680} text="最關鍵的想法" size={46} rot={-6} />
    <Note at={9.1} x={1000} y={225} w={810} h={430} color={B} rot={1.5} num="②" head={<span style={{ fontFamily: monoZ }}>beep-locator</span>} headSize={44}
      body={<>Simon Willison 用 AI coding agent<br />做的完整系統：定位神秘嗶聲<br />誤差約 40 cm
        <Show at={15.5} style={{ fontWeight: 900, marginTop: 8 }}>可以借用，保留 Apache-2.0 授權聲明</Show></>} bodySize={30} />
    <Note at={16.4} x={1040} y={700} w={700} h={150} color={P} rot={-1} head="但它找嗶聲，你們找咳嗽" headSize={36} />
  </>
);

/* ───────── s11 — suggested levels (staircase) ───────── */
const LEVELS: [number, string, string, string, string, string][] = [
  [2.6, "0", "起步", "QR code 加入", "看到即時音量", "#ffffff"], [5.5, "1", "最大聲那欄", "3 欄各一支", "10 次對 8", Y],
  [9.6, "2", "量距離", "BeepBeep", "差 10 cm 內", B], [12.9, "3", "時間差定位", "6 欄・麥克風較少", "10 次對 7", G],
  [14.9, "4", "只聽咳嗽", "干擾聲不算", "統計每欄次數", O], [15.8, "+", "加分", "自動算位置", "熱點圖、影片", V]];
export const Levels: React.FC = () => (
  <>
    <Header chapter="關卡" title="建議的關卡：一關一關往上" />
    {LEVELS.map(([at, n, head, a, b, color], i) => {
      const h = 230 + i * 50;
      return (
        <In key={n} at={at} x={130 + i * 280} y={860 - h} w={260} h={h}>
          <div style={{ background: color, height: "100%", padding: "18px 20px", boxSizing: "border-box", boxShadow: "0 14px 22px rgba(0,0,0,0.28)", fontFamily: sans, color: INK }}>
            <div style={{ fontFamily: handZ, fontSize: 70, lineHeight: 0.9 }}>{n}</div>
            <div style={{ fontWeight: 900, fontSize: 32, marginTop: 4 }}>{head}</div>
            <div style={{ fontWeight: 500, fontSize: 24, marginTop: 6, lineHeight: 1.4 }}>{a}<br /><b>{b}</b></div>
          </div>
        </In>
      );
    })}
    <Note at={16.8} x={130} y={200} w={830} h={190} color={P} rot={-1.5} head="關卡 3 的問題" headSize={36}
      body={<Show at={19.0}>能不能用更少的麥克風，做到「每欄一支」一樣的事？</Show>} bodySize={30} />
  </>
);

/* ───────── s12 — starter prompts ①: understand + requirements ───────── */
export const Prompts1: React.FC = () => (
  <>
    <Header chapter="起手 PROMPT" title="起手 prompt：先讀懂、釐清需求" />
    <Scribble at={1.0} x={1100} y={110} size={44} rot={-2}>不用照抄，改成你們這組的情況</Scribble>
    <PromptCard at={3.4} x={110} y={240} w={820} label="PROMPT · 讀懂論文" size={25}>
      <Line at={3.5}>請把 <span style={{ fontFamily: monoZ, fontWeight: 600, wordBreak: "break-all" }}>https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf</span> 下載到 <Path>papers/</Path>，讀完後用白話說明：</Line>
      <Line at={3.6}>1. 兩支手機沒有對時，為什麼還能量出距離？請畫一張時間線圖說明它的公式。<br />
        2. 如果要「找出咳嗽聲來自哪一欄」，這個方法哪些地方可以直接用、哪些地方要改？</Line>
      <Line at={3.7} mark={6.4}><b>先不要寫程式。</b></Line>
      <Show at={4.6} style={{ fontSize: 22, color: C.muted }}>參考實作 beep-locator 也一樣：git clone 到 reference/，先讀懂、不安裝不執行</Show>
    </PromptCard>
    <PromptCard at={6.4} x={990} y={240} w={820} label="PROMPT · 釐清需求" size={27}>
      <Line at={6.5}><Cmd>/grill-me</Cmd> 我們這組要用 4 支手機和一台筆電，做一套找出「哪一欄在咳嗽」的系統：教室地板貼了 6 個豬欄，一支手機播放咳嗽聲，其他手機當麥克風。
        請一題一題問我問題，幫我們釐清需求和限制，</Line>
      <Line at={6.6} mark={10.4}>最後整理成 <Path>docs/requirements.md</Path>。先不要寫程式。</Line>
    </PromptCard>
  </>
);

/* ───────── s13 — starter prompts ②: plan, simulate, analyze ───────── */
export const Prompts2: React.FC = () => (
  <>
    <Header chapter="起手 PROMPT" title="起手 prompt：約定介面、模擬、分析" />
    <PromptCard at={0.5} x={110} y={200} w={540} label="約定介面、分工" size={24}>
      <Line at={0.6}><Cmd>/plan</Cmd> 根據 <Path>docs/requirements.md</Path> 提出系統架構：手機網頁、伺服器、定位程式各做什麼，彼此之間傳什麼訊息。
        把訊息格式（附 JSON 範例）寫成 <Path>docs/protocol.md</Path>，並列出每個人可以分頭做的工作。先給我看計畫，我同意後再寫文件，先不要寫程式。</Line>
    </PromptCard>
    <PromptCard at={5.3} x={690} y={200} w={540} label="先模擬、再實測" size={24}>
      <Line at={5.4} mark={9.1}>先不用手機：用 Python 和 <Path>pyroomacoustics</Path> 模擬一間 6 m × 4 m 的教室，6 個豬欄和 4 支麥克風的位置照 <Path>docs/requirements.md</Path>。
        在每一欄各播放一次咳嗽聲，用我們的定位程式算出欄位，列出每一欄有沒有答對。</Line>
    </PromptCard>
    <PromptCard at={10.9} x={1270} y={200} w={540} label="分析實驗紀錄" size={24}>
      <Line at={11.0}>這是我們 10 次測試的紀錄（實際欄位、系統回答、麥克風位置、當時的狀況）。請整理成表格、算出答對率，分析最常錯的是哪幾欄、可能的原因，</Line>
      <Line at={11.1} mark={13.6}>並建議下一步只改哪一個地方。</Line>
    </PromptCard>
    <Note at={2.9} x={130} y={700} w={500} h={150} color={Y} rot={-1.5} head="各做各的" headSize={36} body="只改自己的資料夾" bodySize={28} />
  </>
);

/* ───────── s14 — clues + cautions ───────── */
export const Cautions: React.FC = () => (
  <>
    <Header chapter="注意" title="線索與注意事項" />
    <In at={0.9} x={130} y={190} w={560}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>線索：卡關時再打開</div>
    </In>
    <Note at={2.3} x={130} y={240} w={560} h={270} color={B} rot={-2} head="麥克風打不開？" headSize={40}
      body={<>瀏覽器只准 HTTPS<br /><span style={{ fontSize: 28 }}>→ Cloudflare Quick Tunnel</span></>} />
    <Note at={6.4} x={130} y={560} w={560} h={270} color={G} rot={1.5} head="不能用手機時鐘" headSize={40}
      body={<><Show at={6.6} style={{ fontWeight: 900 }}>1 ms ≈ 34 cm</Show><span style={{ fontSize: 28 }}>用錄音裡的樣本編號算</span></>} />
    <In at={9.8} x={780} y={190} w={560}>
      <div style={{ fontFamily: monoZ, fontSize: 24, color: C.text, letterSpacing: 2, fontWeight: 600 }}>注意事項</div>
    </In>
    <Note at={10.1} x={780} y={240} w={500} h={270} color={P} rot={1.5} head="防疫" headSize={42} body="不要為了錄音進入真的豬舍" />
    <Note at={12.8} x={1320} y={240} w={490} h={270} color={O} rot={-1.5} head="授權" headSize={42}
      body={<>範例音檔：CC BY-NC 4.0<Show at={15.7} style={{ fontWeight: 800 }}>不能商用<ShowSpan at={16.5}>、要標示出處</ShowSpan></Show></>} bodySize={30} />
    <Note at={17.4} x={780} y={570} w={1030} h={200} color={Y} rot={-1} head="學習專題" headSize={42} body="豬隻的健康，請交給獸醫判斷" />
  </>
);

/* ───────── s15 — what this project practices + fade to black ───────── */
const LESSONS: [number, number, string, string, string][] = [[2.7, 3.2, "答案靠量測", "AI 寫程式，你們判斷對錯", Y], [3.8, 5.3, "先讀論文找方法", "再請 AI 實作", B],
  [6.6, 7.8, "先約定介面", "每個人的 AI 才能分頭做", G], [10.1, 11.8, "失敗也是資料", "一次只改一個地方", O]];
export const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const black = interpolate(frame, [durationInFrames - 24, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Header chapter="總結" title="這個專題要練的事" />
      {LESSONS.map(([at, bAt, head, body, color], i) => (
        <Note key={head} at={at} x={130 + (i % 2) * 520} y={210 + Math.floor(i / 2) * 300} w={480} h={260} color={color} rot={i % 2 ? 1.5 : -1.5}
          head={head} headSize={40} body={<Show at={bAt}>{body}</Show>} bodySize={30} />
      ))}
      <Note at={13.1} x={1230} y={225} w={580} h={340} color={V} rot={2} head="最後一個單元" headSize={44}
        body={<Show at={14.2}>整門課的 prompt<br />都整理在<b>提示詞速查表</b></Show>} />
      <Scribble at={17.8} x={1220} y={650} size={64} rot={-4}>祝大家做得開心！</Scribble>
      <AbsoluteFill style={{ background: "black", opacity: black, zIndex: 80 }} />
    </>
  );
};
