import Link from "next/link";
import { CITIES, coursesInCity, onlineCourses } from "@/lib/courses";
import styles from "./CampusMap.module.css";

/*
 * Campuses on a plain map: each city is a gold dot at its real position
 * (equirectangular, lon scaled by cos 53deg), sized by how many courses run
 * there. Every dot is a link to that city's courses.
 */
const LON0 = -2.75;
const LAT0 = 55.2;
const X = (lon: number) => 120 + (lon - LON0) * 120;
const Y = (lat: number) => 24 + (LAT0 - lat) * 200;
const RING_TONES = ["var(--terracotta)", "var(--dusk)", "var(--sage)"];
const LEFT = new Set(["Newcastle", "Derby", "Bristol", "Birmingham", "Manchester", "Luton"]);

export default function CampusMap() {
  const points = CITIES.map((c) => ({ ...c, x: X(c.lon), y: Y(c.lat), n: coursesInCity(c.name).length }));
  const byCount = [...points].sort((a, b) => b.n - a.n);
  const online = onlineCourses().length;

  return (
    <section className={`surface-black on-dark screen ${styles.section}`} aria-labelledby="campus-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="kicker">Where you can study</p>
          <h2 id="campus-title" className="h2">
            Ten cities. <em>One adviser.</em>
          </h2>
          <p className="lede">
            Most courses are taught on campus about two days a week. Choose the city that suits your life, or study
            some master&rsquo;s degrees online.
          </p>

          <ul className={styles.list}>
            {byCount.map((p) => (
              <li key={p.name}>
                <Link href={`/courses?city=${p.name}`} className={styles.city}>
                  <span>{p.name}</span>
                  <span className={styles.n}>
                    {p.n} {p.n === 1 ? "course" : "courses"}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/courses?city=Online" className={styles.city}>
                <span>Online</span>
                <span className={styles.n}>
                  {online} {online === 1 ? "course" : "courses"}
                </span>
              </Link>
            </li>
          </ul>
          <p className="small">Not every course runs in every city. We&rsquo;ll confirm what&rsquo;s available near you.</p>
        </div>

        {/* The list above links every city, so the map is a pointer shortcut and stays out of the tab order. */}
        <svg className={styles.map} viewBox="0 0 582 820" aria-hidden>
          {points.map((p, i) => {
            const size = 3.5 + Math.sqrt(p.n) * 1.1;
            const left = LEFT.has(p.name);
            const tx = left ? p.x - size - 10 : p.x + size + 10;
            return (
              <a key={p.name} href={`/courses?city=${p.name}`} className={styles.point} tabIndex={-1}>
                <circle cx={p.x} cy={p.y} r={size + 14} className={styles.hit} />
                {/* A ring of colour widens from each city in turn. */}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={size}
                  className={styles.ring}
                  style={{ stroke: RING_TONES[i % RING_TONES.length], animationDelay: `${(i * 0.53).toFixed(2)}s` }}
                />
                <circle cx={p.x} cy={p.y} r={size} className={styles.star} />
                <text x={tx} y={p.y + 1} textAnchor={left ? "end" : "start"} className={styles.label}>
                  {p.name}
                </text>
              </a>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
