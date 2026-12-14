import Link from "next/link";
import Window from "@/components/brand/Window";
import { drawing, type DrawingKind, type DrawingTone } from "@/lib/drawings";
import { AREAS, AREA_ORDER, COURSES, coursesInArea } from "@/lib/courses";
import styles from "./SubjectGrid.module.css";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/* Deep tones only: each must carry ivory text when the cell floods. */
const ART: { kind: DrawingKind; tone: DrawingTone }[] = [
  { kind: "grid", tone: "dusk" },
  { kind: "contour", tone: "deep-sage" },
  { kind: "facade-tall", tone: "brick" },
  { kind: "iso", tone: "graphite" },
  { kind: "shelves", tone: "dusk" },
  { kind: "grid", tone: "deep-sage" },
  { kind: "contour", tone: "brick" },
  { kind: "facade-tall", tone: "graphite" },
  { kind: "iso", tone: "dusk" },
];

/*
 * The prospectus grid (brand book p.31): nine subjects in a ruled grid,
 * each with its own small arched window. Hover or focus floods the cell
 * with that window's drawing, opening out from the arch.
 */
export default function SubjectGrid() {
  return (
    <section className={`surface-mist screen ${styles.section}`} aria-labelledby="subjects-title">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">Nine subject areas</p>
            <h2 id="subjects-title" className="h2">
              Explore by <em>subject.</em>
            </h2>
          </div>
          <Link href="/courses" className="text-link">
            All {COURSES.length} courses
          </Link>
        </div>

        <ul className={styles.grid} data-reveal-group>
          {AREA_ORDER.map((a, i) => {
            const n = coursesInArea(a).length;
            const art = ART[i % ART.length];
            return (
              <li key={a} className={styles.item}>
                <Link href={`/courses?area=${a}`} className={styles.cell} style={drawing(art.kind, art.tone)}>
                  <span className={styles.num} aria-hidden>
                    {ROMAN[i]}
                  </span>
                  <span className={styles.name}>{AREAS[a].name}</span>
                  <span className={styles.meta}>
                    {n} {n === 1 ? "course" : "courses"}
                    <svg className={styles.go} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                  <Window kind={art.kind} tone={art.tone} shape="arch" className={styles.arch} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
