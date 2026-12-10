"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import CourseCard, { type CardCourse } from "./CourseCard";
import { AREAS, AREA_ORDER, LEVELS, LEVEL_ORDER, type Area, type Level } from "@/lib/courses";
import { CAMPUSES } from "@/lib/site";
import styles from "./CourseExplorer.module.css";

export interface Filters {
  q: string;
  level: Level | "";
  area: Area | "";
  city: string;
}

function matches(c: CardCourse, f: Filters, skip?: keyof Filters) {
  if (skip !== "level" && f.level && c.level !== f.level) return false;
  if (skip !== "area" && f.area && c.area !== f.area) return false;
  if (skip !== "city" && f.city) {
    if (f.city === "Online" ? !c.online : !c.cities.includes(f.city)) return false;
  }
  if (skip !== "q" && f.q.trim()) {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    const hay = `${c.title} ${AREAS[c.area].name} ${LEVELS[c.level].name}`.toLowerCase();
    if (!words.every((w) => hay.includes(w))) return false;
  }
  return true;
}

/*
 * Every filter is visible at once (recognition over recall), results update
 * as you type, the count is announced, and the URL keeps the filters so a
 * shared or bookmarked link opens the same list.
 */
export default function CourseExplorer({ courses, initial }: { courses: CardCourse[]; initial: Filters }) {
  const id = useId();
  const [f, setF] = useState<Filters>(initial);

  function update(next: Partial<Filters>) {
    const merged = { ...f, ...next };
    setF(merged);
    const params = new URLSearchParams();
    if (merged.q.trim()) params.set("q", merged.q.trim());
    if (merged.level) params.set("level", merged.level);
    if (merged.area) params.set("area", merged.area);
    if (merged.city) params.set("city", merged.city);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `/courses?${qs}` : "/courses");
  }

  const results = useMemo(() => courses.filter((c) => matches(c, f)), [courses, f]);
  const levelCounts = useMemo(() => {
    const base = courses.filter((c) => matches(c, f, "level"));
    return { all: base.length, ...Object.fromEntries(LEVEL_ORDER.map((l) => [l, base.filter((c) => c.level === l).length])) } as Record<
      Level | "all",
      number
    >;
  }, [courses, f]);
  const active = Boolean(f.q.trim() || f.level || f.area || f.city);
  const clear = () => update({ q: "", level: "", area: "", city: "" });

  return (
    <div className={styles.explorer}>
      <div className={styles.toolbar}>
        <div className={`wrap ${styles.toolbarInner}`}>
          <div className={styles.fields} role="search">
            <div className={`field ${styles.search}`}>
              <label className="field-label" htmlFor={`${id}-q`}>
                Search
              </label>
              <input
                id={`${id}-q`}
                className="control"
                type="search"
                placeholder="For example, psychology or business"
                value={f.q}
                onChange={(e) => update({ q: e.target.value })}
                autoComplete="off"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor={`${id}-area`}>
                Subject
              </label>
              <select
                id={`${id}-area`}
                className="control"
                value={f.area}
                onChange={(e) => update({ area: e.target.value as Area | "" })}
              >
                <option value="">All subjects</option>
                {AREA_ORDER.map((a) => (
                  <option key={a} value={a}>
                    {AREAS[a].name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label className="field-label" htmlFor={`${id}-city`}>
                City
              </label>
              <select id={`${id}-city`} className="control" value={f.city} onChange={(e) => update({ city: e.target.value })}>
                <option value="">All cities</option>
                {CAMPUSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Online">Online</option>
              </select>
            </div>
          </div>

          <div className={styles.levels} role="group" aria-label="Level of study">
            <button
              type="button"
              className={styles.chip}
              aria-pressed={!f.level}
              onClick={() => update({ level: "" })}
            >
              All levels <span className={styles.chipN}>{levelCounts.all}</span>
            </button>
            {LEVEL_ORDER.map((l) => (
              <button
                key={l}
                type="button"
                className={styles.chip}
                aria-pressed={f.level === l}
                onClick={() => update({ level: f.level === l ? "" : l })}
                disabled={levelCounts[l] === 0 && f.level !== l}
              >
                {LEVELS[l].short} <span className={styles.chipN}>{levelCounts[l]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`wrap ${styles.results}`}>
        <div className={styles.status}>
          <p aria-live="polite" className={styles.count}>
            {results.length === courses.length
              ? `Showing all ${courses.length} courses`
              : `Showing ${results.length} of ${courses.length} courses`}
          </p>
          {active && (
            <button type="button" className="text-link" onClick={clear}>
              Clear filters
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className={styles.grid}>
            {results.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <h2 className="h3">No courses match those filters</h2>
            <p className="body">
              Try a different city or level, or clear the filters to see everything. If you can&rsquo;t find what
              you&rsquo;re looking for, ask us: we can check options for you.
            </p>
            <div className={styles.emptyActions}>
              <button type="button" className="btn btn-black" onClick={clear}>
                Clear filters
              </button>
              <Link href="/contact" className="btn btn-line">
                Ask an adviser
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
