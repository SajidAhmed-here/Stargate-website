import { starPath } from "@/components/brand/Mark";
import styles from "./Marquee.module.css";

const STAR = starPath(10, 10, 10, 10, 1.4);

/*
 * A slow ticker of words in outlined capitals, separated by the star.
 * Decorative: the same words appear as real links elsewhere on the page,
 * so it is hidden from assistive technology. Pauses on hover.
 */
export default function Marquee({
  items,
  className,
  speed = 48,
}: {
  items: readonly string[];
  className?: string;
  /** Seconds for one full loop. */
  speed?: number;
}) {
  const run = (copy: number) => (
    <ul className={styles.run} key={copy}>
      {items.map((w) => (
        <li key={w} className={styles.item}>
          <span className={styles.word}>{w}</span>
          <svg className={styles.star} viewBox="0 0 20 20" focusable="false">
            <path d={STAR} />
          </svg>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`${styles.marquee} ${className ?? ""}`} aria-hidden>
      <div className={styles.track} style={{ animationDuration: `${speed}s` }}>
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
