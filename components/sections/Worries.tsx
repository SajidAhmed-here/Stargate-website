import Link from "next/link";
import { WORRIES } from "@/lib/site";
import { CTA_HREF } from "@/lib/theme";
import styles from "./Worries.module.css";

/*
 * Common worries, each answered plainly. The heading repeats the doubt in
 * outline, then resolves it: "Doubts? Answered."
 */
export default function Worries() {
  return (
    <section className={`surface-cobalt on-dark screen ${styles.section}`} aria-labelledby="worries-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="worries-title" className={styles.title} data-reveal>
            <span className={styles.ghost} aria-hidden>
              Doubts?
            </span>
            <span className={styles.ghost} aria-hidden>
              Doubts?
            </span>
            <span className={styles.solid}>Doubts?</span>
            <em className={styles.resolve}>Answered.</em>
          </h2>
          <p className="lede">
            Most people we speak to have at least one of these. If yours isn&rsquo;t here, ask us.
          </p>
          <Link href={CTA_HREF} className="btn btn-gold">
            Talk it through
          </Link>
        </div>

        <ul className={styles.list} data-reveal-group>
          {WORRIES.map((w) => (
            <li key={w.q} className={styles.row}>
              <h3 className={styles.q}>{w.q}</h3>
              <p className={styles.a}>{w.a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
