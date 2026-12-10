import { Mark } from "./brand/Mark";
import styles from "./Logo.module.css";

/**
 * Horizontal lockup: the mark at the full height of the wordmark block,
 * with a gap equal to the height of the S.
 *
 * The wordmark is set in Montserrat as a stand-in for the master artwork.
 * Replace with the supplied SVG when available.
 */
export default function Logo({
  tone = "dark",
  size = "md",
  descriptor = true,
}: {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  descriptor?: boolean;
}) {
  return (
    <span
      className={`${styles.lockup} ${size === "lg" ? styles.lg : ""} ${tone === "light" ? styles.light : ""}`}
      role="img"
      aria-label="Stargate Education Consultants"
    >
      <Mark tone={tone} className={styles.mark} height={size === "lg" ? 60 : 44} />
      <span className={styles.words} aria-hidden>
        <span className={styles.name}>STARGATE</span>
        {descriptor && (
          <span className={styles.desc}>
            <span className={styles.rule} />
            EDUCATION CONSULTANTS
            <span className={styles.rule} />
          </span>
        )}
      </span>
    </span>
  );
}
