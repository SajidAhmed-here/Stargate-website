import Image from "next/image";
import Link from "next/link";
import GateHero from "@/components/home/GateHero";
import KeySlider from "@/components/home/KeySlider";
import RouteCards from "@/components/home/RouteCards";
import CampusMap from "@/components/home/CampusMap";
import Ribbons from "@/components/home/Ribbons";
import Steps from "@/components/sections/Steps";
import Worries from "@/components/sections/Worries";
import CtaBand from "@/components/CtaBand";
import { AREAS, AREA_ORDER, COURSES, coursesInArea } from "@/lib/courses";
import { TESTIMONIALS } from "@/lib/site";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import styles from "./home.module.css";

/* Subject tiles each fill with their own poster colour on hover. Gold
   takes dark words; the others take white. */
const SUBJECT_TONES = [
  "var(--cobalt)",
  "var(--vermilion)",
  "var(--clay)",
  "var(--black)",
  "var(--gold)",
  "#6b4fa8",
  "var(--vermilion)",
  "var(--cobalt)",
  "var(--clay)",
];

const accent = (c: string) => ({ "--accent": c }) as React.CSSProperties;

export default function HomePage() {
  const [featured, ...others] = TESTIMONIALS;

  return (
    <>
      <GateHero />

      <KeySlider />

      <RouteCards />

      <section
        className={`surface-gold screen ${styles.goldSteps}`}
        style={accent("var(--cobalt)")}
        aria-labelledby="steps-title"
      >
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="steps-title" className="h2">
                Three steps, <em>one adviser.</em>
              </h2>
              <p className={`lede ${styles.onGold}`}>
                You always know what happens next, and who to call. Universities make the admissions decisions; we
                make sure your application is ready for them.
              </p>
            </div>
            <Link href="/how-it-works" className="text-link">
              How it works
            </Link>
          </div>
          <Steps detailed />
          <div className={styles.stepsCta}>
            <Link href={CTA_HREF} className="btn btn-black">
              {CTA_LABEL}
            </Link>
          </div>
        </div>
      </section>

      <section className="screen" style={accent("var(--vermilion)")} aria-labelledby="subjects-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2 id="subjects-title" className="h2">
                Explore by <em>subject.</em>
              </h2>
              <p className="lede">Nine subject areas, from business and health to law, computing and design.</p>
            </div>
            <Link href="/courses" className="text-link">
              All {COURSES.length} courses
            </Link>
          </div>

          <ul className={styles.index} data-reveal-group>
            {AREA_ORDER.map((a, i) => {
              const n = coursesInArea(a).length;
              const tone = SUBJECT_TONES[i % SUBJECT_TONES.length];
              return (
                <li key={a}>
                  <Link
                    href={`/courses?area=${a}`}
                    className={styles.subject}
                    data-light={tone === "var(--gold)" || undefined}
                    style={{ "--tone": tone } as React.CSSProperties}
                  >
                    <span className={styles.subjectName}>{AREAS[a].name}</span>
                    <span className={styles.subjectMeta}>
                      <span className={styles.subjectCount}>
                        {n} {n === 1 ? "course" : "courses"}
                      </span>
                      <svg className={styles.subjectGo} width="18" height="18" viewBox="0 0 16 16" aria-hidden>
                        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Ribbons />

      <Worries />

      <CampusMap />

      <section className="screen" aria-labelledby="voices-title">
        <div className={`wrap ${styles.voices}`}>
          <div className={styles.voicesCopy}>
            <h2 id="voices-title" className="kicker">
              In their words
            </h2>
            <figure className={styles.featured} data-reveal>
              <svg className={styles.quoteMark} viewBox="0 0 28 22" aria-hidden>
                <path
                  d="M0 22V13C0 5.6 4 1.3 11 0l1.2 3C8 4.3 6 7 5.8 10H11v12H0Zm16 0V13c0-7.4 4-11.7 11-13l1 3c-4.2 1.3-6.2 4-6.4 7H27v12H16Z"
                  fill="currentColor"
                />
              </svg>
              <blockquote>
                <p>{featured.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{featured.name}</strong>
                <span>{featured.role}</span>
              </figcaption>
            </figure>
            <div className={styles.others} data-reveal-group>
              {others.map((t) => (
                <figure key={t.name} className={styles.quote}>
                  <blockquote>
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className={`photo ${styles.voicesPhoto}`} data-reveal>
            <Image
              src="/images/photos/voices.jpg"
              alt="A group of friends laughing together outdoors"
              fill
              sizes="(max-width: 900px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
