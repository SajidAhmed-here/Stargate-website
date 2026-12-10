import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import CourseExplorer, { type Filters } from "@/components/courses/CourseExplorer";
import { toCard } from "@/components/courses/CourseCard";
import { AREAS, COURSES, LEVELS, type Area, type Level } from "@/lib/courses";
import { CAMPUSES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Degrees with a foundation year, HNDs, top-up degrees and master’s courses, taught in ten cities across England and online.",
};

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const level = one(sp.level);
  const area = one(sp.area);
  const city = one(sp.city);
  const initial: Filters = {
    q: one(sp.q),
    level: level in LEVELS ? (level as Level) : "",
    area: area in AREAS ? (area as Area) : "",
    city: CAMPUSES.includes(city) || city === "Online" ? city : "",
  };

  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/courses-journey.jpg", alt: "A young woman with a yellow backpack walking towards the light" }}
        title="Find your course"
        lede={`${COURSES.length} courses in ${CAMPUSES.length} cities and online. Filter by subject, city or level, then ask us about any course: the advice is free.`}
      />
      <CourseExplorer courses={COURSES.map(toCard)} initial={initial} />
      <section className="wrap" aria-label="About entry requirements">
        <p className="small" style={{ maxWidth: "70ch", margin: "0 0 var(--section)" }}>
          Entry requirements vary by course and campus. Foundation year routes are designed for students without
          standard A-level entry requirements. Not every course runs in every city at every intake: speak to us to
          check your eligibility and the campus nearest you.
        </p>
      </section>
      <CtaBand title="Not sure which one?" text="Tell us what you enjoy and where you live. We’ll suggest two or three courses that fit, and explain why." />
    </>
  );
}
