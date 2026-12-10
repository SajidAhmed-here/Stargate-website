/**
 * The Stargate mark, drawn from the logo's proportions on a 100-unit grid:
 * circle r=40 centred at (50,50), line weight 9% of the radius, open from
 * three o'clock over the top to the lower left. Star above centre, two
 * centred steps beneath, the longer one at the base.
 *
 * Swap these for the supplied master artwork when the SVG files are
 * available; the brand book asks that the mark is never redrawn.
 */

export const GATE = {
  cx: 50,
  cy: 50,
  r: 40,
  weight: 3.6,
  /** Arc from (90,50) counter-clockwise over the top to 210°. */
  arc: "M90 50 A40 40 0 1 0 15.36 70",
  steps: [
    { x: 34, y: 64.4, w: 32.4, h: 4.4 },
    { x: 24.4, y: 72, w: 51.6, h: 4.4 },
  ],
  star: { cx: 50, cy: 42, ax: 17, ay: 16.4, waist: 2.4 },
};

export function starPath(cx: number, cy: number, ax: number, ay: number, w: number) {
  return [
    `M${cx} ${cy - ay}`,
    `Q${cx + w} ${cy - w} ${cx + ax} ${cy}`,
    `Q${cx + w} ${cy + w} ${cx} ${cy + ay}`,
    `Q${cx - w} ${cy + w} ${cx - ax} ${cy}`,
    `Q${cx - w} ${cy - w} ${cx} ${cy - ay}`,
    "Z",
  ].join(" ");
}

const { star } = GATE;
export const STAR_D = starPath(star.cx, star.cy, star.ax, star.ay, star.waist);

/** The four-point star on its own. Gold by default. */
export function Star({
  size = 16,
  color = "var(--gold)",
  className,
  style,
}: {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden
      className={className}
      style={style}
      focusable="false"
    >
      <path d={starPath(20, 20, 20, 20, 2.8)} fill={color} />
    </svg>
  );
}

/** The mark: circle, star and steps. */
export function Mark({
  height = 40,
  tone = "dark",
  className,
}: {
  height?: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const ink = tone === "dark" ? "#000" : "#fff";
  return (
    <svg
      viewBox="8 8 84 70"
      height={height}
      width={(height * 84) / 70}
      className={className}
      aria-hidden
      focusable="false"
    >
      <path d={GATE.arc} fill="none" stroke={ink} strokeWidth={GATE.weight} strokeLinecap="butt" />
      <path d={STAR_D} fill="var(--gold, #EAC46E)" />
      {GATE.steps.map((s) => (
        <rect key={s.y} x={s.x} y={s.y} width={s.w} height={s.h} fill={ink} />
      ))}
    </svg>
  );
}
