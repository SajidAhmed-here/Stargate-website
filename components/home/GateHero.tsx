import Link from "next/link";
import { GATE, STAR_D } from "@/components/brand/Mark";
import Counter from "@/components/anim/Counter";
import Marquee from "@/components/home/Marquee";
import Starfield from "@/components/home/Starfield";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import { COURSES } from "@/lib/courses";
import { CAMPUSES } from "@/lib/site";
import styles from "./GateHero.module.css";

/*
 * The mark at the scale of a doorway, drawn in light on a night sky. It is
 * the logo exactly (same 100-unit geometry) and nothing is placed inside it:
 * the arc draws itself, the steps settle, the star arrives and keeps a slow
 * pulse. A thin orbit circles the gate. A ticker of campus cities runs
 * along the foot of the screen.
 */
export default function GateHero() {
  return (
    <section className={`surface-black on-dark ${styles.hero}`} aria-labelledby="hero-title">
      <Starfield className={styles.sky} />

      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`kicker ${styles.kicker}`}>Education consultants for UK study</p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <span className={styles.line}>
              <span>Your</span>
            </span>
            <span className={styles.line}>
              <span>future,</span>
            </span>
            <span className={styles.line}>
              <span>
                <em>opened.</em>
              </span>
            </span>
          </h1>
          <p className={`lede ${styles.lede}`}>
            Free, honest guidance into UK degrees, HNDs and master&rsquo;s courses, including routes for people without
            A-levels. One adviser, from first call to first day.
          </p>
          <div className={styles.actions}>
            <Link href={CTA_HREF} className="btn btn-gold">
              {CTA_LABEL}
            </Link>
            <Link href="/courses" className="btn btn-line">
              Browse courses
            </Link>
          </div>
          <dl className={styles.facts}>
            <div>
              <dd>
                <Counter to={COURSES.length} delay={1200} />
              </dd>
              <dt>courses</dt>
            </div>
            <div>
              <dd>
                <Counter to={CAMPUSES.length} delay={1300} />
              </dd>
              <dt>cities, plus online</dt>
            </div>
            <div>
              <dd>£0</dd>
              <dt>for our advice</dt>
            </div>
          </dl>
        </div>

        <div className={styles.gate} aria-hidden>
          <svg className={styles.drawing} viewBox="-20 6 140 88" focusable="false">
            <defs>
              {/* The orbit passes behind the gate, so nothing crosses the mark. */}
              <mask id="gate-orbit-mask" maskUnits="userSpaceOnUse" x="-20" y="6" width="140" height="88">
                <rect x="-20" y="6" width="140" height="88" fill="#fff" />
                <circle cx="50" cy="50" r="44.5" fill="#000" />
              </mask>
            </defs>
            <g mask="url(#gate-orbit-mask)">
              <g transform="translate(50 52) rotate(-14)">
                <ellipse rx="68" ry="16.3" className={styles.orbit} />
                <circle r="1.9" className={styles.body}>
                  <animateMotion
                    dur="24s"
                    begin="2s"
                    repeatCount="indefinite"
                    path="M68 0 A68 16.3 0 1 1 -68 0 A68 16.3 0 1 1 68 0"
                  />
                </circle>
              </g>
            </g>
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
        </div>
      </div>

      <Marquee className={styles.ticker} items={[...CAMPUSES.slice().sort(), "Online"]} />
    </section>
  );
}
