import Link from "next/link";
import Window from "@/components/brand/Window";
import { COURSES, type Level } from "@/lib/courses";
import type { DrawingKind, DrawingTone } from "@/lib/drawings";
import styles from "./RouteCards.module.css";

const ROUTES: {
  who: string;
  route: string;
  detail: string;
  level: Level;
  kind: DrawingKind;
  tone: DrawingTone;
}[] = [
  {
    who: "Leaving school or college",
    route: "Foundation year",
    detail: "A degree whose first year builds your study skills, so A-levels aren’t required.",
    level: "foundation-year",
    kind: "facade-tall",
    tone: "dusk",
  },
  {
    who: "Returning as an adult",
    route: "HND",
    detail: "Practical, part-week study. Work and life experience can count, often from age 21.",
    level: "hnd",
    kind: "grid",
    tone: "sage",
  },
  {
    who: "Holding an HND",
    route: "Top-up",
    detail: "One year that turns the qualification you have into a full honours degree.",
    level: "top-up",
    kind: "contour",
    tone: "gold",
  },
  {
    who: "Already holding a degree",
    route: "Master’s",
    detail: "Specialise or change direction, on campus or, for some courses, online.",
    level: "masters",
    kind: "iso",
    tone: "terracotta",
  },
];

const ROMAN = ["I", "II", "III", "IV"];

/*
 * The brand book's contents page as a chooser: four arched windows, each a
 * drawing in its own tone, with a dark band across the foot carrying a gold
 * numeral, the route and how many courses it has. Everything a person needs
 * to choose is written under the arch, so nothing hides behind a hover.
 */
export default function RouteCards() {
  return (
    <section className={`surface-paper screen ${styles.section}`} aria-labelledby="routes-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">Choose your route</p>
            <h2 id="routes-title" className="h2">
              Where are you <em>starting from?</em>
            </h2>
          </div>
          <p className="note">
            Four routes into a UK qualification.
            <br />
            Pick the one that sounds like you.
          </p>
        </div>

        <ul className={styles.grid} data-reveal-group>
          {ROUTES.map((r, i) => {
            const n = COURSES.filter((c) => c.level === r.level).length;
            return (
              <li key={r.level}>
                <Link href={`/courses?level=${r.level}`} className={styles.card}>
                  <Window kind={r.kind} tone={r.tone} shape="arch" className={styles.arch}>
                    <span className={styles.band}>
                      <span className={styles.numeral} aria-hidden>
                        {ROMAN[i]}
                      </span>
                      <span className={styles.count}>
                        {n} {n === 1 ? "course" : "courses"}
                      </span>
                      <span className={styles.route}>{r.route}</span>
                    </span>
                  </Window>
                  <span className={styles.who}>{r.who}</span>
                  <span className={styles.detail}>{r.detail}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
