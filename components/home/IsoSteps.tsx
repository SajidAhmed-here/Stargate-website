import styles from "./IsoSteps.module.css";

type P = [number, number];
const add = (a: P, b: P, k = 1): P => [a[0] + b[0] * k, a[1] + b[1] * k];
const pts = (ps: P[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

/* One slab: left corner A, edges v (to the front) and u (to the right). */
const A0: P = [0, 658];
const V: P = [175, 87];
const U: P = [188, -95];
const H = 65;
const STEP: P = [143, -145];
const ANGLE = (Math.atan2(U[1], U[0]) * 180) / Math.PI;

/*
 * "Type as architecture" (brand book p.28): words set on black slabs that
 * climb like steps. Drawn back to front, so each lower slab sits in front
 * of the one above it. The slabs rise into place one after another.
 */
export default function IsoSteps({ words, label }: { words: string[]; label: string }) {
  const slabs = words.map((w, i) => ({ w, i })).reverse();
  return (
    <svg className={styles.steps} viewBox="-4 110 806 712" role="img" aria-label={label} data-reveal>
      {slabs.map(({ w, i }) => {
        const A = add(A0, STEP, i);
        const B = add(A, V);
        const C = add(B, U);
        const D = add(A, U);
        const down: P = [0, H];
        const at = add(add(B, U, 0.09), V, -0.14);
        const last = i === words.length - 1;
        return (
          <g key={w + i} className={styles.slab} style={{ transitionDelay: `${150 + i * 170}ms` }}>
            <polygon points={pts([A, B, add(B, down), add(A, down)])} className={styles.left} />
            <polygon points={pts([B, C, add(C, down), add(B, down)])} className={styles.right} />
            <polygon points={pts([A, B, C, D])} className={styles.top} />
            <text
              x={at[0]}
              y={at[1]}
              transform={`rotate(${ANGLE.toFixed(2)} ${at[0]} ${at[1]})`}
              className={last ? styles.gold : styles.word}
            >
              {w}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
