import Image from "next/image";
import Link from "next/link";
import { LEVELS, placesLabel, type Course } from "@/lib/courses";
import styles from "./CourseCard.module.css";

export type CardCourse = Pick<
  Course,
  "slug" | "title" | "level" | "area" | "image" | "imageAlt" | "cities" | "online" | "duration"
>;

export function toCard(c: Course): CardCourse {
  const { slug, title, level, area, image, imageAlt, cities, online, duration } = c;
  return { slug, title, level, area, image, imageAlt, cities, online, duration };
}

export default function CourseCard({ course, headingLevel = 3 }: { course: CardCourse; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Link href={`/courses/${course.slug}`} className={styles.card}>
      <div className={`photo ${styles.media}`}>
        <Image src={course.image} alt={course.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </div>
      <div className={styles.body}>
        <p className={styles.meta}>
          <span className="tag">{LEVELS[course.level].short}</span>
          {course.duration && <span className={styles.duration}>{course.duration.replace(", including a foundation year", "")}</span>}
        </p>
        <H className={styles.title}>{course.title}</H>
        <p className={styles.places}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <path d="M7 13s4.5-4.2 4.5-7.5a4.5 4.5 0 1 0-9 0C2.5 8.8 7 13 7 13Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="7" cy="5.5" r="1.6" fill="currentColor" />
          </svg>
          <span>{placesLabel(course)}</span>
        </p>
      </div>
    </Link>
  );
}
