import Link from "next/link";
import { starPath } from "@/components/brand/Mark";
import { CITIES, coursesInCity, onlineCourses } from "@/lib/courses";
import styles from "./CampusMap.module.css";

/*
 * Campuses drawn as a constellation: each city is a gold star at its real
 * position (equirectangular, lon scaled by cos 53deg), sized by how many
 * courses run there. Every star is a link to that city's courses.
 */
const LON0 = -2.75;
const LAT0 = 55.2;
const X = (lon: number) => 120 + (lon - LON0) * 120;
const Y = (lat: number) => 24 + (LAT0 - lat) * 200;
const LEFT = new Set(["Newcastle", "Derby", "Bristol", "Birmingham", "Manchester", "Luton"]);
const LINKS: [string, string][] = [
  ["Sunderland", "Newcastle"],
  ["Newcastle", "Leeds"],
  ["Leeds", "Manchester"],
  ["Leeds", "Nottingham"],
  ["Nottingham", "Derby"],
  ["Derby", "Birmingham"],
  ["Manchester", "Birmingham"],
  ["Birmingham", "Bristol"],
  ["Birmingham", "Luton"],
  ["Luton", "London"],
];

export default function CampusMap() {
  const points = CITIES.map((c) => ({ ...c, x: X(c.lon), y: Y(c.lat), n: coursesInCity(c.name).length }));
  const at = (name: string) => points.find((p) => p.name === name)!;
  const byCount = [...points].sort((a, b) => b.n - a.n);
  const online = onlineCourses().length;

  return (
    <section className={`surface-black on-dark screen ${styles.section}`} aria-labelledby="campus-title">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="campus-title" className="h2">
            Ten cities. One adviser.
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
                <span className={styles.n}>{online} courses</span>
              </Link>
            </li>
          </ul>
          <p className="small">Not every course runs in every city. We&rsquo;ll confirm what&rsquo;s available near you.</p>
        </div>

        <svg className={styles.map} viewBox="0 0 582 820" role="group" aria-label="Map of campus cities in England">
          {LINKS.map(([a, b]) => (
            <line key={a + b} x1={at(a).x} y1={at(a).y} x2={at(b).x} y2={at(b).y} className={styles.line} />
          ))}
          {points.map((p) => {
            const size = 7 + Math.sqrt(p.n) * 2.1;
            const left = LEFT.has(p.name);
            const tx = left ? p.x - size - 10 : p.x + size + 10;
            return (
              <a key={p.name} href={`/courses?city=${p.name}`} className={styles.point} aria-label={`${p.name}: ${p.n} courses`}>
                <circle cx={p.x} cy={p.y} r={size + 14} className={styles.hit} />
                <path d={starPath(p.x, p.y, size, size, size * 0.16)} className={styles.star} />
                <text x={tx} y={p.y + 1} textAnchor={left ? "end" : "start"} className={styles.label}>
                  {p.name}
                </text>
                <text x={tx} y={p.y + 19} textAnchor={left ? "end" : "start"} className={styles.count}>
                  {p.n}
                </text>
              </a>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
