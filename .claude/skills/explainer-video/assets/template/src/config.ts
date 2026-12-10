// One place for the choices made in the Q&A. Everything visual reads from here.
export type ThemeName = "broadcast" | "blueprint" | "kraft" | "light";
export type TransitionName = "fade" | "fadeScale" | "cut" | "slide" | "scanline";

export const CONFIG = {
  theme: "broadcast" as ThemeName, // dark teal "lab broadcast" (default; the epilepsy v13 look)
  transition: "fade" as TransitionName, // soft 8-frame fade in/out (default; the user's favourite)
  brand: "NCHC · DEMO", // small footer tag on the backdrop
  sourceTag: "", // e.g. "Source: SAFES × NCHC brochure · SC26" (top-left on every scene when non-empty)
  cjk: false, // true when any on-screen text is Chinese: run scripts/subset_font.py first
};
