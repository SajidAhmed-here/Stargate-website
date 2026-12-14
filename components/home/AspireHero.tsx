import Link from "next/link";
import Window from "@/components/brand/Window";
import { TONE_HEX, type DrawingKind, type DrawingOptions, type DrawingTone } from "@/lib/drawings";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import styles from "./AspireHero.module.css";

type Row = { letter: string; kind: DrawingKind; tone: DrawingTone; width: number } & DrawingOptions;

/* Six windows turned on their side, each running into a letter of ASPIRE. */
const ASPIRE: Row[] = [
  { letter: "A", kind: "facade-wide", tone: "dusk", width: 84 },
  { letter: "S", kind: "grid", tone: "sage", width: 86 },
  { letter: "P", kind: "contour", tone: "gold", width: 89 },
  { letter: "I", kind: "lattice", tone: "terracotta", width: 87, position: "50% 0" },
  { letter: "R", kind: "shelves", tone: "deep-sage", width: 86, position: "50% 0" },
  { letter: "E", kind: "facade-wide", tone: "dusk-light", width: 83, position: "-60px 0" },
];

/* On a phone the windows stand up and spell OPEN. */
const OPEN: { letter: string; kind: DrawingKind; tone: DrawingTone; height: number }[] = [
  { letter: "O", kind: "facade-tall", tone: "dusk", height: 88 },
  { letter: "P", kind: "grid", tone: "sage", height: 100 },
  { letter: "E", kind: "contour", tone: "gold", height: 95 },
  { letter: "N", kind: "iso", tone: "terracotta", height: 90 },
];

/*
 * The brand book's website hero (p.32): ivory, one headline, one button,
 * and the ASPIRE windows. The windows slide out one after another; hovering
 * one pushes it a little further and eases its drawing in.
 */
export default function AspireHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`kicker ${styles.kicker}`}>University admissions guidance</p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <span className={styles.line}>
              <span>Your future,</span>
            </span>
            <span className={styles.line}>
              <em>opened.</em>
            </span>
          </h1>
          <p className={`lede ${styles.lede}`}>Free, one-to-one advice on foundation years, HNDs, top-ups and master&rsquo;s degrees.</p>
          <div className={styles.actions}>
            <Link href={CTA_HREF} className="btn btn-black">
              {CTA_LABEL}
            </Link>
            <Link href="/courses" className="text-link">
              Browse courses
            </Link>
          </div>
        </div>

        {/* Decorative: the words they spell are said in the headline. */}
        <div className={styles.aspire} aria-hidden>
          {ASPIRE.map(({ letter, width, kind, tone, ...opts }, i) => (
            <div
              key={letter + i}
              className={styles.row}
              style={{ "--w": `${width}%`, "--d": `${250 + i * 110}ms`, "--hue": TONE_HEX[tone] } as React.CSSProperties}
            >
              <Window kind={kind} tone={tone} shape="bar" className={`live ${styles.bar}`} {...opts} />
              <span className={styles.letter}>{letter}</span>
            </div>
          ))}
        </div>

        <div className={styles.open} aria-hidden>
          <div className={styles.pills}>
            {OPEN.map((o, i) => (
              <div
                key={o.letter}
                className={styles.pillCol}
                style={{ "--h": `${o.height}%`, "--d": `${200 + i * 120}ms`, "--hue": TONE_HEX[o.tone] } as React.CSSProperties}
              >
                <Window kind={o.kind} tone={o.tone} shape="pill" className={styles.pill} />
                <span className={styles.openLetter}>{o.letter}</span>
              </div>
            ))}
          </div>
          <p className={styles.toAll}>to all.</p>
        </div>
      </div>
    </section>
  );
}
