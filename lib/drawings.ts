/**
 * The brand book's "windows": arch, bar, pill and tile shapes filled with
 * fine line drawings on one tone. The SVGs live in public/drawings and are
 * drawn by scripts/drawings.mjs (`${kind}-${tone}.svg`).
 *
 * Deep tones sit on ivory, light ones on black (brand book p.13). "paper"
 * is ivory with black lines; "graphite" is near-black with ivory lines.
 */
export type DrawingKind = "facade-tall" | "facade-wide" | "grid" | "contour" | "iso" | "shelves" | "lattice";
export type DrawingTone =
  | "dusk"
  | "dusk-light"
  | "sage"
  | "deep-sage"
  | "gold"
  | "terracotta"
  | "brick"
  | "graphite"
  | "paper";

export const TONE_HEX: Record<DrawingTone, string> = {
  dusk: "#3E5A6B",
  "dusk-light": "#7E97A8",
  sage: "#8FAE96",
  "deep-sage": "#4F6B57",
  gold: "#C9A24D",
  terracotta: "#C8694A",
  brick: "#A9573B",
  graphite: "#2B2B2B",
  paper: "#ECE6DA",
};

export type DrawingOptions = { position?: string; size?: string; repeat?: string };

/** CSS custom properties for a `.window`. */
export function drawing(kind: DrawingKind, tone: DrawingTone, opts: DrawingOptions = {}) {
  const wide = kind === "facade-wide";
  return {
    "--draw": `url(/drawings/${kind}-${tone}.svg)`,
    "--draw-pos": opts.position ?? (wide ? "0 0" : "50% 50%"),
    "--draw-size": opts.size ?? (wide ? "auto 100%" : "cover"),
    "--draw-repeat": opts.repeat ?? (wide ? "repeat-x" : "no-repeat"),
    "--tone": TONE_HEX[tone],
  } as React.CSSProperties;
}
