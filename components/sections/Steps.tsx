import { STEPS } from "@/lib/site";
import styles from "./Steps.module.css";

/** Choose, apply, enrol: a real sequence, so it is numbered. */
export default function Steps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={styles.steps} data-reveal-group>
      {STEPS.map((s, i) => (
        <li key={s.word} className={styles.step}>
          <span className={styles.num} aria-hidden>
            {i + 1}
          </span>
          <div className={styles.copy}>
            <p className={`kicker ${styles.word}`}>{s.word}</p>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.text}>{s.text}</p>
            {detailed && <p className={styles.time}>{s.time}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
