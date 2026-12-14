import Link from "next/link";
import { WORRIES } from "@/lib/site";
import { CTA_HREF } from "@/lib/theme";
import styles from "./Worries.module.css";

/*
 * Brand book p.18: the doubts people arrive with, struck through in brick
 * as each row comes into view, with the plain fact beside it. We never
 * argue; we give the fact and one next step.
 */
export default function Worries() {
  return (
    <section className={`surface-paper screen ${styles.section}`} aria-labelledby="worries-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">Doubts we hear, and how we answer</p>
            <h2 id="worries-title" className="h2">
              Four doubts, <em>answered honestly.</em>
            </h2>
          </div>
          <Link href={CTA_HREF} className="text-link">
            Ask us yours
          </Link>
        </div>

        <ul className={styles.list}>
          {WORRIES.map((w) => (
            <li key={w.q} className={styles.row} data-reveal>
              <h3 className={styles.q}>
                <span className="strike">{w.q}</span>
              </h3>
              <p className={styles.a}>
                <span className="visually-hidden">Our answer: </span>
                {w.a}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
