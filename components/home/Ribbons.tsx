import { starPath } from "@/components/brand/Mark";
import styles from "./Ribbons.module.css";

const STAR = starPath(10, 10, 10, 10, 1.4);

const STEPS = ["Choose", "Apply", "Enrol", "Begin"];
const ROUTES = ["Foundation year", "HND", "Top-up", "Master’s"];

/*
 * Two bands of type cross like posters pasted over each other: a vermilion
 * band of the steps runs one way, a black band of the routes the other.
 * Words alternate solid and outlined, so the repetition reads as motion.
 * Decorative: the same words are real links and headings elsewhere.
 */
function Band({ words, tone, reverse }: { words: string[]; tone: "red" | "black"; reverse?: boolean }) {
  const list = [...words, ...words];
  const run = (copy: number) => (
    <ul className={styles.run} key={copy}>
      {list.map((w, i) => (
        <li key={i} className={styles.item}>
          <span className={i % 2 ? styles.hollow : styles.solid}>{w}</span>
          <svg className={styles.star} viewBox="0 0 20 20" focusable="false">
            <path d={STAR} />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`${styles.band} ${tone === "red" ? styles.red : styles.black}`}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}

export default function Ribbons() {
  return (
    <div className={styles.ribbons} aria-hidden>
      <Band words={ROUTES} tone="black" reverse />
      <Band words={STEPS} tone="red" />
    </div>
  );
}
