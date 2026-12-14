import Image from "next/image";
import Link from "next/link";
import { COURSES, type Level } from "@/lib/courses";
import styles from "./RouteCards.module.css";

const ROUTES: {
  who: string;
  route: string;
  detail: string;
  level: Level;
  image: string;
  alt: string;
  tone: string;
}[] = [
  {
    who: "I’m leaving school or college",
    route: "A degree with a foundation year",
    detail: "Four years in total. The first year builds your study skills, so A-levels aren’t required.",
    level: "foundation-year",
    image: "/images/photos/route-leavers.jpg",
    alt: "Two young women smiling together on a city street",
    tone: "var(--vermilion)",
  },
  {
    who: "I’m returning to study as an adult",
    route: "An HND or a foundation year degree",
    detail: "Practical, part-week study. Work and life experience can count, often from age 21.",
    level: "hnd",
    image: "/images/photos/route-adult.jpg",
    alt: "A woman reading on a sofa in a bright office",
    tone: "var(--cobalt)",
  },
  {
    who: "I have an HND or foundation degree",
    route: "A one-year top-up",
    detail: "Turn the qualification you already have into a full honours degree.",
    level: "top-up",
    image: "/images/photos/route-topup.jpg",
    alt: "A smiling man working at his laptop in an office",
    tone: "var(--clay)",
  },
  {
    who: "I already have a degree",
    route: "A master’s, on campus or online",
    detail: "Specialise or change direction. Some master’s courses are studied online, part-time.",
    level: "masters",
    image: "/images/photos/route-masters.jpg",
    alt: "A professional woman in glasses sitting at her desk",
    tone: "#6b4fa8",
  },
];

/*
 * Tall poster cards: the picture fills the card, words sit on its foot.
 * Each card has its own colour, which floods up over the photo on hover.
 */
export default function RouteCards() {
  return (
    <section
      className={`surface-black on-dark screen ${styles.section}`}
      style={{ "--accent": "var(--vermilion)" } as React.CSSProperties}
      aria-labelledby="routes-title"
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <h2 id="routes-title" className="h2">
              Where are you <em>starting from?</em>
            </h2>
            <p className="lede">Pick the line that sounds like you. We&rsquo;ll show you the usual route from there.</p>
          </div>
          <Link href="/courses" className="text-link">
            All {COURSES.length} courses
          </Link>
        </div>

        <ul className={styles.grid} data-reveal-group>
          {ROUTES.map((r) => {
            const n = COURSES.filter((c) => c.level === r.level).length;
            return (
              <li key={r.level}>
                <Link
                  href={`/courses?level=${r.level}`}
                  className={styles.card}
                  style={{ "--tone": r.tone } as React.CSSProperties}
                >
                  <Image
                    src={r.image}
                    alt={r.alt}
                    fill
                    className={styles.img}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                  />
                  <span className={styles.flood} aria-hidden />
                  <span className={styles.body}>
                    <span className="kicker">{r.who}</span>
                    <span className={styles.route}>{r.route}</span>
                    <span className={styles.reveal}>
                      <span className={styles.revealInner}>
                      <span className={styles.detail}>{r.detail}</span>
                      <span className={styles.more}>
                        See {n} {n === 1 ? "course" : "courses"}
                        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                          <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                        </svg>
                      </span>
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
