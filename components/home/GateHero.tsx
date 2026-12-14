import Link from "next/link";
import { GATE, STAR_D } from "@/components/brand/Mark";
import Counter from "@/components/anim/Counter";
import Marquee from "@/components/home/Marquee";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import { COURSES } from "@/lib/courses";
import { CAMPUSES } from "@/lib/site";
import styles from "./GateHero.module.css";

/*
 * The mark at the scale of a doorway, drawn in white on black. It is the
 * logo exactly (same 100-unit geometry) and nothing is added to it or
 * placed on it: the arc draws itself, the steps settle and the star
 * arrives. The colour lives around it instead: the headline's last word
 * shuffles through a few before it settles on "opened.", the facts sit on
 * coloured cards, and route stickers float in the corners clear of the
 * mark. A ticker of campus cities runs along the foot of the screen.
 */

/* Shown in turn, quickly, before the headline settles; under five seconds. */
const PASSING = [
  { word: "mapped.", tone: "var(--vermilion-light)" },
  { word: "planned.", tone: "var(--sky)" },
  { word: "started.", tone: "var(--white)" },
];

const STICKERS = [
  { label: "Foundation year", level: "foundation-year", tone: "vermilion", spot: "tl" },
  { label: "HND", level: "hnd", tone: "gold", spot: "bl" },
  { label: "Top-up", level: "top-up", tone: "cobalt", spot: "tr" },
  { label: "Master’s", level: "masters", tone: "white", spot: "br" },
] as const;

/* Words set around the spinning badge. */
const RING = "Free advice ✦ One adviser ✦ First call to first day ✦ ";

export default function GateHero() {
  return (
    <section className={`surface-black on-dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.pill}>
            <span className={styles.live} aria-hidden />
            Education consultants for UK study
          </p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <span className={styles.line}>
              <span>Your</span>
            </span>
            <span className={styles.line}>
              <span>future,</span>
            </span>
            <span className={styles.line}>
              <span>
                <span className="visually-hidden">opened.</span>
                <span className={styles.rotator} aria-hidden>
                  {PASSING.map((p, i) => (
                    <em
                      key={p.word}
                      className={styles.passing}
                      style={{ color: p.tone, animationDelay: `${600 + i * 700}ms` }}
                    >
                      {p.word}
                    </em>
                  ))}
                  <em className={styles.final} style={{ animationDelay: `${600 + PASSING.length * 700}ms` }}>
                    opened.
                  </em>
                </span>
              </span>
            </span>
          </h1>
          <p className={`lede ${styles.lede}`}>
            Free, honest guidance into UK degrees, HNDs and master&rsquo;s courses, including routes for people without
            A-levels. One adviser, from first call to first day.
          </p>
          <div className={styles.actions}>
            <Link href={CTA_HREF} className={`btn btn-gold ${styles.round}`}>
              {CTA_LABEL}
            </Link>
            <Link href="/courses" className={`btn btn-line ${styles.round}`}>
              Browse courses
            </Link>
          </div>
          <dl className={styles.facts}>
            <div className={styles.factRed}>
              <dd>
                <Counter to={COURSES.length} delay={1200} />
              </dd>
              <dt>courses</dt>
            </div>
            <div className={styles.factBlue}>
              <dd>
                <Counter to={CAMPUSES.length} delay={1300} />
              </dd>
              <dt>cities, plus online</dt>
            </div>
            <div className={styles.factGold}>
              <dd>£0</dd>
              <dt>for our advice</dt>
            </div>
          </dl>
        </div>

        <div className={styles.gate}>
          <svg className={styles.drawing} viewBox="-20 6 140 88" focusable="false" aria-hidden>
            <path className={styles.arc} d={GATE.arc} pathLength={1} />
            {GATE.steps.map((s, i) => (
              <rect
                key={s.y}
                className={`${styles.step} ${i === 0 ? styles.stepTop : styles.stepBase}`}
                x={s.x}
                y={s.y}
                width={s.w}
                height={s.h}
              />
            ))}
            <path className={styles.star} d={STAR_D} />
          </svg>

          {/* Route stickers sit in the corners, well clear of the mark. */}
          <ul className={styles.stickers} aria-label="Course routes">
            {STICKERS.map((s, i) => (
              <li key={s.level} className={`${styles.sticker} ${styles[s.spot]}`} style={{ animationDelay: `${1900 + i * 120}ms` }}>
                <Link href={`/courses?level=${s.level}`} className={`${styles.chip} ${styles[s.tone]}`}>
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>

          <svg className={styles.badge} viewBox="0 0 120 120" aria-hidden focusable="false">
            <defs>
              <path id="hero-ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
            </defs>
            <circle cx="60" cy="60" r="58" className={styles.badgeDisc} />
            <g className={styles.badgeSpin}>
              <text className={styles.badgeText}>
                <textPath href="#hero-ring" textLength="272">
                  {RING}
                </textPath>
              </text>
            </g>
            <path d="M48 72 72 48M54 48h18v18" className={styles.badgeArrow} />
          </svg>
        </div>
      </div>

      <Marquee className={styles.ticker} items={[...CAMPUSES.slice().sort(), "Online"]} />
    </section>
  );
}
