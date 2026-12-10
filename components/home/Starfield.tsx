import styles from "./Starfield.module.css";

/* A fixed, seeded scatter so server and client render the same sky. */
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const r = rand(7);
const DOTS = Array.from({ length: 90 }, () => ({
  x: r() * 1600,
  y: r() * 900,
  size: 0.6 + r() * 1.4,
  delay: (r() * 6).toFixed(2),
  dur: (3 + r() * 5).toFixed(2),
}));

/** Decorative night sky: small dots that twinkle on their own beats. */
export default function Starfield({ className }: { className?: string }) {
  return (
    <svg
      className={`${styles.sky} ${className ?? ""}`}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      {DOTS.map((d, i) => (
        <circle
          key={i}
          cx={d.x.toFixed(1)}
          cy={d.y.toFixed(1)}
          r={d.size.toFixed(2)}
          className={i % 9 === 0 ? styles.gold : styles.dot}
          style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}
        />
      ))}
    </svg>
  );
}
