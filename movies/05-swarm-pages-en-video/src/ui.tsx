import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, continueRender, delayRender } from "remotion";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import clips from "./clips.json";
import { CONFIG } from "./config";

/* ───────── fonts ───────── */
export const inter = loadInter("normal", { weights: ["400", "600", "800", "900"], subsets: ["latin"] }).fontFamily;
export const mono = loadMono("normal", { weights: ["400", "600"], subsets: ["latin"] }).fontFamily;
export const hand = loadCaveat("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
// CJK: a local subset of Noto Sans TC (scripts/subset_font.py) — Google's TC font has 100+ chunks per weight, too slow to load.
export const cjkFamily = "NotoTC";
if (CONFIG.cjk && typeof document !== "undefined") {
  const h = delayRender("CJK font subset");
  new FontFace(cjkFamily, `url(${staticFile("fonts/NotoSansTC-subset.woff2")}) format("woff2")`, { weight: "100 900" })
    .load().then((f) => { document.fonts.add(f); continueRender(h); }).catch((e) => { console.error(e); continueRender(h); });
}
export const sans = `${inter}, ${cjkFamily}, sans-serif`;

/* ───────── themes ───────── */
const THEMES = {
  broadcast: { bg0: "#06121c", bg1: "#0b2a33", text: "#f2f7f8", muted: "#8fb0b8", accent: "#39d5c9", accent2: "#ffb547", warn: "#ff6b6b", violet: "#8f7bff",
    panel: "rgba(8, 30, 38, 0.82)", line: "rgba(57, 213, 201, 0.18)", card: "#f7f9fa", cardInk: "#1d2b30" },
  blueprint: { bg0: "#050d1c", bg1: "#10264a", text: "#f6f9fc", muted: "#9fb4cf", accent: "#5fe3f0", accent2: "#ffc94d", warn: "#e5383b", violet: "#a99cff",
    panel: "rgba(5, 13, 28, 0.82)", line: "rgba(110, 200, 230, 0.2)", card: "#f6f9fc", cardInk: "#14213d" },
  kraft: { bg0: "#4a3524", bg1: "#c8b08a", text: "#1d2433", muted: "#5b4a36", accent: "#1f2d5a", accent2: "#d42a32", warn: "#d42a32", violet: "#1f2d5a",
    panel: "rgba(251, 250, 246, 0.94)", line: "rgba(29, 36, 51, 0.15)", card: "#fbfaf6", cardInk: "#1d2433" },
  light: { bg0: "#f4f7f8", bg1: "#e6eef0", text: "#14232a", muted: "#5d7178", accent: "#0f8f86", accent2: "#d97706", warn: "#dc2626", violet: "#6d5bd0",
    panel: "rgba(255, 255, 255, 0.92)", line: "rgba(15, 143, 134, 0.18)", card: "#ffffff", cardInk: "#14232a" },
};
export const C = THEMES[CONFIG.theme];

/* ───────── per-scene time warp ─────────
 * Cues are authored in seconds against `cueAudio` (the voice take they were timed to). When a new take is installed,
 * timeline.json keeps cueAudio and updates `audio`; after the lead, the scene clock is stretched by audio/cueAudio so every
 * cue lands proportionally — no hand retiming. Use useSceneFrame() for anything tied to narration; keep useCurrentFrame()
 * for things tied to the scene's real end (fade-outs). */
export const Warp = React.createContext({ lead: 0, k: 1 });
export const useSceneFrame = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { lead, k } = React.useContext(Warp);
  const L = lead * fps;
  return f <= L ? f : L + (f - L) / k;
};
export const useIn = (at: number, damping = 16) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at * fps, fps, config: { damping, stiffness: 140, mass: 0.8 } });
};
export const useRamp = (from: number, to: number) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [from * fps, to * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

/* ───────── text ───────── */
/** **x** spans in the highlight colour. */
export const Rich: React.FC<{ text: string; hl?: string }> = ({ text, hl = C.accent }) => (
  <>{text.split(/(\*\*[^*]+\*\*)/).map((p, i) => (p.startsWith("**") ? <span key={i} style={{ color: hl }}>{p.slice(2, -2)}</span> : <span key={i}>{p}</span>))}</>
);
const closeMarks = (s: string) => {
  const t = (s.match(/\*/g) || []).length % 2 === 1 ? s.replace(/\*$/, "") : s; // drop a half-typed "*"
  return (t.match(/\*\*/g) || []).length % 2 === 1 ? t + "**" : t; // close an open ** span
};
/** Typewriter text (Unicode-safe: types CJK one character at a time). */
export const Typed: React.FC<{ text: string; at: number; dur?: number; style?: React.CSSProperties; hl?: string; cursor?: boolean }> = ({
  text, at, dur, style, hl, cursor = true }) => {
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const chars = Array.from(text);
  const d = dur ?? Math.max(0.3, chars.length * 0.04);
  const n = Math.round(interpolate(frame, [at * fps, (at + d) * fps], [0, chars.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  if (frame < at * fps) return null;
  const blink = cursor && n < chars.length && Math.floor(frame / 6) % 2 === 0;
  return (
    <div style={{ fontFamily: sans, color: C.text, ...style }}>
      <Rich text={closeMarks(chars.slice(0, n).join(""))} hl={hl} />
      {blink ? <span style={{ color: C.accent }}>▌</span> : null}
    </div>
  );
};

/* ───────── layout primitives ───────── */
export const In: React.FC<{ at: number; x?: number; y?: number; w?: number; h?: number; from?: "up" | "down" | "left" | "right" | "none"; children: React.ReactNode; style?: React.CSSProperties; z?: number }> = ({
  at, x, y, w, h, from = "up", children, style, z }) => {
  const p = useIn(at);
  const d = 50 * (1 - p);
  const tr = from === "up" ? `0px ${d}px` : from === "down" ? `0px ${-d}px` : from === "left" ? `${-d * 2}px 0px` : from === "right" ? `${d * 2}px 0px` : "0px 0px";
  return (
    <div style={{ position: x === undefined ? "relative" : "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.5), translate: tr, zIndex: z, ...style }}>
      {children}
    </div>
  );
};
/** Chapter tag + headline (top-left). */
export const Header: React.FC<{ chapter: string; title: string; at?: number }> = ({ chapter, title, at = 0.1 }) => {
  const p = useIn(at, 18);
  return (
    <div style={{ position: "absolute", left: 110, top: 64, opacity: p, translate: `${(1 - p) * -30}px 0px`, zIndex: 30 }}>
      <div style={{ fontFamily: mono, fontSize: 22, color: C.accent, letterSpacing: 3 }}>{chapter}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: C.text, marginTop: 6 }}><Rich text={title} /></div>
    </div>
  );
};
/** Short burned-in key phrase (bottom-left). Keep it to a few words; full subtitles go in the .srt. */
export const Caption: React.FC<{ text: string; at?: number; until?: number }> = ({ text, at = 0.3, until }) => {
  const p = useIn(at, 18);
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const out = until === undefined ? 1 : interpolate(frame, [until * fps, until * fps + 6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 120, bottom: 86, zIndex: 40, opacity: Math.min(1, p * 2) * out, translate: `${(1 - p) * -40}px 0px`,
      background: C.panel, borderLeft: `8px solid ${C.accent}`, padding: "14px 34px 16px", fontFamily: sans, fontWeight: 800, fontSize: 46, color: C.text,
      boxShadow: "0 12px 30px rgba(0,0,0,0.35)", whiteSpace: "nowrap" }}>
      <Rich text={text} hl={C.accent2} />
    </div>
  );
};
export const SourceTag: React.FC = () =>
  CONFIG.sourceTag ? (
    <div style={{ position: "absolute", left: 110, top: 22, zIndex: 40, fontFamily: mono, fontSize: 19, color: C.muted, border: `1px solid ${C.line}`, padding: "4px 12px", background: C.panel }}>
      {CONFIG.sourceTag}
    </div>
  ) : null;

/* ───────── cards & callouts ───────── */
export const Card: React.FC<{ at: number; x: number; y: number; w: number; children: React.ReactNode; pad?: number; from?: "up" | "down" | "left" | "right" | "none" }> = ({
  at, x, y, w, children, pad = 18, from = "up" }) => (
  <In at={at} x={x} y={y} w={w} from={from}>
    <div style={{ background: C.card, color: C.cardInk, padding: pad, borderRadius: 14, boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>{children}</div>
  </In>
);
export const ImgCard: React.FC<{ at: number; x: number; y: number; w: number; src: string; from?: "up" | "down" | "left" | "right" | "none" }> = ({ src, ...p }) => (
  <Card {...p}><Img src={staticFile(src)} style={{ width: "100%", display: "block", borderRadius: 6 }} /></Card>
);
/** Big number + label. */
export const Stat: React.FC<{ at: number; big: string; small: string; color?: string; x?: number; y?: number; w?: number; size?: number }> = ({
  at, big, small, color = C.accent, x, y, w = 380, size = 60 }) => (
  <In at={at} x={x} y={y} w={w} from="right">
    <div style={{ background: C.panel, border: `2px solid ${color}55`, borderLeft: `8px solid ${color}`, borderRadius: 14, padding: "16px 22px" }}>
      <div style={{ fontFamily: sans, fontWeight: 900, fontSize: size, color, lineHeight: 1.05 }}>{big}</div>
      <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 27, color: C.text, marginTop: 6 }}>{small}</div>
    </div>
  </In>
);
export const CountUp: React.FC<{ at: number; dur: number; from: number; to: number; decimals?: number; prefix?: string; suffix?: string }> = ({
  at, dur, from, to, decimals = 0, prefix = "", suffix = "" }) => {
  const p = useRamp(at, at + dur); const e = 1 - Math.pow(1 - p, 3);
  return <span>{prefix}{(from + (to - from) * e).toFixed(decimals)}{suffix}</span>;
};
export const Tick: React.FC<{ at: number; text: string; color?: string; size?: number }> = ({ at, text, color = C.accent, size = 36 }) => {
  const p = useIn(at, 15);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 18, opacity: Math.min(1, p * 2), translate: `${(1 - p) * 30}px 0px`, marginBottom: 16 }}>
      <div style={{ width: size + 8, height: size + 8, borderRadius: 999, background: color, color: C.bg0, fontFamily: inter, fontWeight: 900, fontSize: size * 0.7,
        display: "flex", alignItems: "center", justifyContent: "center", scale: String(interpolate(p, [0, 1], [0.3, 1])) }}>✓</div>
      <div style={{ fontFamily: sans, fontWeight: 600, fontSize: size, color: C.text }}>{text}</div>
    </div>
  );
};
/** Chat bubble (user right / assistant left). */
export const Bubble: React.FC<{ at: number; who: "user" | "agent"; children: React.ReactNode; w?: number; label?: string }> = ({ at, who, children, w = 1000, label }) => {
  const p = useIn(at, 15); const user = who === "user";
  return (
    <div style={{ display: "flex", justifyContent: user ? "flex-end" : "flex-start", opacity: Math.min(1, p * 2), translate: `0px ${(1 - p) * 30}px`, marginBottom: 20 }}>
      <div style={{ maxWidth: w, background: user ? C.accent : C.panel, color: user ? C.bg0 : C.text, border: user ? "none" : `2px solid ${C.line}`, borderRadius: 26,
        borderBottomRightRadius: user ? 6 : 26, borderBottomLeftRadius: user ? 26 : 6, padding: "18px 28px", fontFamily: sans, fontWeight: user ? 700 : 500, fontSize: 38 }}>
        <div style={{ fontFamily: mono, fontSize: 17, letterSpacing: 2, opacity: 0.7, marginBottom: 6 }}>{label ?? (user ? "RESEARCHER" : "AI AGENT")}</div>
        {children}
      </div>
    </div>
  );
};
/** Rubber stamp that slams down. */
export const Stamp: React.FC<{ x: number; y: number; at: number; text: string; color?: string; rot?: number; size?: number }> = ({ x, y, at, text, color = C.warn, rot = -8, size = 54 }) => {
  const frame = useSceneFrame(); const { fps } = useVideoConfig();
  const t = frame / fps - at; if (t < 0) return null;
  const p = interpolate(t, [0, 0.14], [0, 1], { extrapolateRight: "clamp", easing: (v) => v * v });
  const shake = t > 0.12 && t < 0.4 ? (Math.sin(t * 90) * 5 * (0.4 - t)) / 0.28 : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, zIndex: 30, scale: String(interpolate(p, [0, 1], [2.4, 1])), opacity: Math.min(1, p * 2.2), rotate: `${rot}deg`,
      translate: `${shake}px 0px`, border: `6px solid ${color}`, outline: `2px solid ${color}`, outlineOffset: 5, borderRadius: 8, padding: "8px 26px", color,
      fontFamily: inter, fontWeight: 900, fontSize: size, letterSpacing: 6, whiteSpace: "nowrap" }}>{text}</div>
  );
};
/** Box that draws itself on (highlight part of an image/clip). */
export const DrawBox: React.FC<{ x: number; y: number; w: number; h: number; at: number; color?: string; dur?: number }> = ({ x, y, w, h, at, color = C.accent2, dur = 0.5 }) => {
  const p = useRamp(at, at + dur); const len = 2 * (w + h);
  return (
    <svg style={{ position: "absolute", left: x, top: y, overflow: "visible", zIndex: 25 }} width={w} height={h}>
      <rect x={0} y={0} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - p)} />
    </svg>
  );
};
/** Kraft-style extras: sticky note and red handwriting. */
export const Sticky: React.FC<{ at: number; x: number; y: number; w: number; h?: number; color?: string; rot?: number; children: React.ReactNode; size?: number }> = ({
  at, x, y, w, h, color = "#f7dc4a", rot = -3, children, size = 40 }) => (
  <In at={at} x={x} y={y} w={w} style={{ rotate: `${rot}deg` }}>
    <div style={{ background: color, height: h, padding: 24, boxSizing: "border-box", boxShadow: "0 16px 22px rgba(0,0,0,0.3)", fontFamily: sans, fontWeight: 900,
      fontSize: size, lineHeight: 1.12, color: "#1d2433", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>{children}</div>
  </In>
);
export const Hand: React.FC<{ at: number; x: number; y: number; size?: number; rot?: number; children: React.ReactNode }> = ({ at, x, y, size = 64, rot = -5, children }) => {
  const p = useRamp(at, at + 0.6);
  return <div style={{ position: "absolute", left: x, top: y, rotate: `${rot}deg`, fontFamily: hand, fontSize: size, color: C.warn, clipPath: `inset(0 ${100 - p * 100}% 0 0)`, whiteSpace: "nowrap" }}>{children}</div>;
};

/* ───────── source clips (JPEG sequences from scripts/extract_clip.py) ───────── */
/** Holds the first frame until `playAt`, plays at `rate`, then holds the last frame. `overlay(idx)` draws in the clip's native
 *  pixel space (`native` = [w, h] of the crop) — e.g. English patches over a UI's foreign-language labels. */
export const ClipFrame: React.FC<{ src: string; x: number; y: number; w: number; h: number; at?: number; label?: string; playAt?: number; rate?: number;
  overlay?: (idx: number) => React.ReactNode; native?: [number, number] }> = ({ src, x, y, w, h, at = 0, label, playAt = 0, rate = 1, overlay, native }) => {
  const p = useIn(at, 18);
  const frame = useSceneFrame();
  const { fps } = useVideoConfig();
  const count = (clips.frames as Record<string, number>)[src] ?? 1;
  const t = Math.max(0, (frame / fps - playAt) * rate);
  const idx = Math.min(count, Math.floor(t * clips.fps) + 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 1.4), scale: String(interpolate(p, [0, 1], [0.96, 1])),
      borderRadius: 18, overflow: "hidden", border: `2px solid ${C.line}`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)", background: "#000" }}>
      <Img src={staticFile(`seq/${src}/${String(idx).padStart(4, "0")}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
      {overlay && native ? (() => {
        const sc = Math.min(w / native[0], h / native[1]);
        return <div style={{ position: "absolute", left: (w - native[0] * sc) / 2, top: (h - native[1] * sc) / 2, width: native[0], height: native[1], scale: String(sc), transformOrigin: "0 0" }}>{overlay(idx)}</div>;
      })() : null}
      {label ? <div style={{ position: "absolute", left: 0, top: 0, background: "rgba(6,18,28,0.85)", color: "#cfe3e8", fontFamily: mono, fontSize: 19, padding: "5px 13px", borderBottomRightRadius: 10 }}>{label}</div> : null}
    </div>
  );
};

/* ───────── backdrop (rendered ONCE to public/img/backdrop.png — live SVG filters every frame are far too slow) ───────── */
const torn = (seed: string, jag = 12, steps = 80) => {
  const r = (i: number) => random(`${seed}-${i}`) * jag; const pts: string[] = [];
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${r(i)}px`);
  for (let i = 0; i <= steps / 2; i++) pts.push(`calc(100% - ${r(i + 200)}px) ${(i / (steps / 2)) * 100}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${(i / steps) * 100}% calc(100% - ${r(i + 400)}px)`);
  for (let i = steps / 2; i >= 0; i--) pts.push(`${r(i + 600)}px ${(i / (steps / 2)) * 100}%`);
  return `polygon(${pts.join(",")})`;
};
export const BackdropLive: React.FC = () => {
  const t = CONFIG.theme;
  if (t === "kraft") {
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #8a6947 0%, #6f5238 60%, ${C.bg0} 100%)` }}>
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" />
            <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.35 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
        </svg>
        <div style={{ position: "absolute", left: 64, top: 44, right: 64, bottom: 44, filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.45))" }}>
          <div style={{ position: "absolute", inset: 0, clipPath: torn("sheet", 14, 90), background: "linear-gradient(170deg, #d2bb95 0%, #c8b08a 45%, #b39771 100%)" }}>
            <div style={{ position: "absolute", inset: 0, filter: "url(#grain)", background: "#fff", opacity: 0.5 }} />
          </div>
        </div>
      </AbsoluteFill>
    );
  }
  const grid = t === "blueprint" ? 32 : 36;
  return (
    <AbsoluteFill style={{ background: t === "light" ? `linear-gradient(160deg, ${C.bg0}, ${C.bg1})` : `radial-gradient(ellipse at 70% 30%, ${C.bg1} 0%, ${C.bg0} 70%)` }}>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <pattern id="g" width={grid} height={grid} patternUnits="userSpaceOnUse">
            {t === "blueprint" ? <path d={`M ${grid} 0 L 0 0 0 ${grid}`} fill="none" stroke={C.line} strokeWidth={1} /> : <circle cx={2} cy={2} r={1.5} fill={C.line} />}
          </pattern>
        </defs>
        <rect width={1920} height={1080} fill="url(#g)" />
        {t !== "light" ? <circle cx={1650} cy={180} r={420} fill={C.line} opacity={0.5} /> : null}
        <text x={1810} y={1046} textAnchor="end" fill={C.muted} opacity={0.6} fontFamily={mono} fontSize={18} letterSpacing={2}>{CONFIG.brand}</text>
      </svg>
    </AbsoluteFill>
  );
};
export const Backdrop: React.FC = () => (
  <AbsoluteFill><Img src={staticFile("img/backdrop.png")} style={{ width: "100%", height: "100%" }} /></AbsoluteFill>
);

/* ───────── scene transitions (CONFIG.transition) ───────── */
export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame(); // real scene clock: transitions belong to the scene edges, not the narration
  const { durationInFrames: D } = useVideoConfig();
  const c = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  switch (CONFIG.transition) {
    case "fadeScale":
      return <AbsoluteFill style={{ opacity: interpolate(frame, [0, 8, D - 8, D], [0, 1, 1, 0], c), scale: String(interpolate(frame, [0, 12], [1.012, 1], c)) }}>{children}</AbsoluteFill>;
    case "cut":
      return <AbsoluteFill style={{ opacity: interpolate(frame, [D - 7, D], [1, 0], c) }}>{children}</AbsoluteFill>;
    case "slide":
      return (
        <AbsoluteFill style={{ opacity: interpolate(frame, [0, 8, D - 8, D], [0, 1, 1, 0], c),
          translate: `${interpolate(frame, [0, 10], [60, 0], c) + interpolate(frame, [D - 8, D], [0, -60], c)}px 0px` }}>{children}</AbsoluteFill>
      );
    case "scanline": {
      const scan = interpolate(frame, [0, 12], [0, 1080], c);
      return (
        <AbsoluteFill style={{ opacity: interpolate(frame, [D - 7, D], [1, 0], c) }}>
          <AbsoluteFill style={{ clipPath: `inset(0 0 ${1080 - scan}px 0)` }}>{children}</AbsoluteFill>
          {frame < 13 ? <div style={{ position: "absolute", left: 0, right: 0, top: scan - 2, height: 3, background: C.accent, boxShadow: `0 0 18px ${C.accent}`, zIndex: 60 }} /> : null}
        </AbsoluteFill>
      );
    }
    default: // "fade"
      return <AbsoluteFill style={{ opacity: interpolate(frame, [0, 8, D - 8, D], [0, 1, 1, 0], c) }}>{children}</AbsoluteFill>;
  }
};

/* ───────── chapter progress bar (whole video, top edge) ───────── */
export const ChapterBar: React.FC<{ chapters: { label: string; from: number }[]; total: number }> = ({ chapters, total }) => {
  const frame = useCurrentFrame();
  const idx = chapters.filter((c) => c.from <= frame).length - 1;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 32, display: "flex", zIndex: 50, background: C.panel }}>
      {chapters.map((c, i) => {
        const end = i + 1 < chapters.length ? chapters[i + 1].from : total;
        const fill = Math.max(0, Math.min(1, (frame - c.from) / (end - c.from)));
        return (
          <div key={c.label + i} style={{ flex: end - c.from, position: "relative", borderRight: `2px solid ${C.bg0}`, overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, width: `${fill * 100}%`, background: i === idx ? C.accent : C.line }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 600, fontSize: 16,
              color: i === idx ? C.text : C.muted, textShadow: "0 1px 3px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{c.label}</div>
          </div>
        );
      })}
    </div>
  );
};
