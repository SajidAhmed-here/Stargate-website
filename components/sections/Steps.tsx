import Window from "@/components/brand/Window";
import { STEPS } from "@/lib/site";
import type { DrawingKind, DrawingTone } from "@/lib/drawings";
import styles from "./Steps.module.css";

const ROMAN = ["I", "II", "III", "IV"];

/* Brand book p.30, "How it works": one drawing per step, with its name on a
   tab and its numeral set large over the drawing. Gold marks the goal. */
const ART: { kind: DrawingKind; tone: DrawingTone; ink: string; tab: string; tabInk: string }[] = [
  { kind: "facade-tall", tone: "paper", ink: "var(--black)", tab: "var(--black)", tabInk: "var(--paper)" },
  { kind: "grid", tone: "deep-sage", ink: "var(--paper)", tab: "var(--paper)", tabInk: "var(--black)" },
  { kind: "shelves", tone: "paper", ink: "var(--black)", tab: "var(--black)", tabInk: "var(--paper)" },
  { kind: "iso", tone: "graphite", ink: "var(--gold)", tab: "var(--gold)", tabInk: "var(--black)" },
];

/** Consult, match, apply, enrol: a real sequence, so it is numbered. */
export default function Steps({ detailed = false, tone = "light" }: { detailed?: boolean; tone?: "light" | "dark" }) {
  return (
    <ol
      className={`${styles.steps} ${tone === "dark" ? styles.dark : ""} ${detailed ? "" : styles.fill}`}
      data-reveal-group
    >
      {STEPS.map((s, i) => {
        const art = ART[i % ART.length];
        return (
          <li
            key={s.word}
            className={styles.step}
            style={{ "--ink": art.ink, "--tab": art.tab, "--tab-ink": art.tabInk } as React.CSSProperties}
          >
            <Window kind={art.kind} tone={art.tone} shape="tile" className={`live ${styles.tile}`}>
              <span className={styles.tab} aria-hidden>
                {s.word}
              </span>
              <span className={styles.num} aria-hidden>
                {ROMAN[i]}
              </span>
            </Window>
            <h3 className={styles.title}>
              <span className="visually-hidden">
                Step {i + 1}, {s.word}:{" "}
              </span>
              {s.title}
            </h3>
            {detailed && <p className={styles.text}>{s.text}</p>}
            {detailed && <p className={styles.time}>{s.time}</p>}
          </li>
        );
      })}
    </ol>
  );
}
