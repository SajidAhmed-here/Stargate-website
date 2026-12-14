import Link from "next/link";
import Window from "@/components/brand/Window";
import type { DrawingKind, DrawingOptions, DrawingTone } from "@/lib/drawings";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import { CONTACT } from "@/lib/site";
import styles from "./CtaBand.module.css";

/* Brand book p.31, the billboard: five windows on their side, each running
   into a letter of APPLY. Letters take the light tone, for black. */
const APPLY: ({ letter: string; kind: DrawingKind; tone: DrawingTone; hue: string; width: number } & DrawingOptions)[] = [
  { letter: "A", kind: "facade-wide", tone: "dusk", hue: "var(--dusk)", width: 86 },
  { letter: "P", kind: "shelves", tone: "brick", hue: "var(--terracotta)", width: 82, position: "50% 0" },
  { letter: "P", kind: "grid", tone: "deep-sage", hue: "var(--sage)", width: 88 },
  { letter: "L", kind: "contour", tone: "gold", hue: "var(--gold)", width: 84 },
  { letter: "Y", kind: "lattice", tone: "dusk-light", hue: "var(--dusk)", width: 80, position: "50% 0" },
];

/*
 * The close of every page (brand book p.32): "Ready when you are. Your
 * move." on black beside the APPLY windows, with the booking button in gold.
 */
export default function CtaBand({
  lead = "Ready when you are.",
  title = (
    <>
      Your <em>move.</em>
    </>
  ),
  text = "Tell us about your grades, your week and your goals, and an adviser will call you back.",
  screen = false,
}: {
  lead?: string;
  title?: React.ReactNode;
  text?: string;
  /** Fill one screen, as the homepage's last section. */
  screen?: boolean;
}) {
  return (
    <section
      className={`surface-black on-dark ${styles.band} ${screen ? styles.full : ""}`}
      aria-labelledby="cta-title"
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.apply} aria-hidden data-reveal-group>
          {APPLY.map(({ letter, hue, width, kind, tone, ...opts }, i) => (
            <div key={i} className={styles.row} style={{ "--w": `${width}%`, "--hue": hue } as React.CSSProperties}>
              <Window kind={kind} tone={tone} shape="bar" className={`live ${styles.bar}`} {...opts} />
              <span className={styles.letter}>{letter}</span>
            </div>
          ))}
        </div>
        <div className={styles.side} data-reveal>
          <p className={styles.lead}>{lead}</p>
          <h2 id="cta-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <Link href={CTA_HREF} className="btn btn-gold">
              {CTA_LABEL}
            </Link>
            <a href={CONTACT.phoneHref} className="text-link">
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <hr className={`rule ${styles.rule}`} />
      </div>
    </section>
  );
}
