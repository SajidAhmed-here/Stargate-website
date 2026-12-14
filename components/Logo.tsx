import { Mark } from "./brand/Mark";
import styles from "./Logo.module.css";

/**
 * Lockups from the brand book (p.10). Stacked: the mark centred over the
 * wordmark, as in the website mockup's header. Horizontal: the mark at the
 * full height of the wordmark block, with a gap equal to the height of the S.
 *
 * The wordmark is set in Montserrat as a stand-in for the master artwork.
 * Replace with the supplied SVG when available.
 */
export default function Logo({
  tone = "dark",
  size = "md",
  layout = "horizontal",
  descriptor = true,
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  layout?: "horizontal" | "stacked";
  descriptor?: boolean;
}) {
  const stacked = layout === "stacked";
  const markH = stacked ? { sm: 26, md: 34, lg: 48 }[size] : { sm: 34, md: 44, lg: 60 }[size];
  return (
    <span
      className={`${styles.lockup} ${styles[size]} ${stacked ? styles.stacked : ""} ${tone === "light" ? styles.light : ""}`}
      role="img"
      aria-label="Stargate Education Consultants"
    >
      <Mark tone={tone} className={styles.mark} height={markH} />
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
