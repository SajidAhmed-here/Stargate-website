import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import CourseCard, { toCard } from "@/components/courses/CourseCard";
import { AREAS, COURSES, LEVELS, getCourse, relatedTo } from "@/lib/courses";
import { CONTACT } from "@/lib/site";
import styles from "./course.module.css";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const level = LEVELS[course.level];
  const askHref = `/contact?course=${course.slug}`;
  const places = [...course.cities, ...(course.online ? ["Online"] : [])];
  const related = relatedTo(course, 3);

  return (
    <>
      <header className={`surface-black on-dark ${styles.hero}`}>
        <div className={`wrap ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <ol>
                <li>
                  <Link href="/courses">Courses</Link>
                </li>
                <li>
                  <Link href={`/courses?area=${course.area}`}>{AREAS[course.area].name}</Link>
                </li>
              </ol>
            </nav>
            <p className={styles.level}>{level.name}</p>
            <h1 className="h1">{course.title}</h1>
            <p className="lede">{course.summary}</p>

            <dl className={styles.facts}>
              <div>
                <dt>How long</dt>
                <dd>{course.duration ?? "Ask us"}</dd>
              </div>
              <div>
                <dt>How you study</dt>
                <dd>{course.mode}</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>{places.length > 3 ? `${places.length} locations` : places.join(", ")}</dd>
              </div>
            </dl>

            <div className={styles.actions}>
              <Link href={askHref} className="btn btn-gold">
                Ask about this course
              </Link>
              <Link href={`/apply?course=${course.slug}`} className="btn btn-line">
                Start an application
              </Link>
            </div>
          </div>
          <div className={`photo ${styles.heroPhoto}`}>
            <Image src={course.image} alt={course.imageAlt} fill loading="eager" fetchPriority="high" sizes="(max-width: 900px) 100vw, 44vw" />
          </div>
        </div>
      </header>

      <div className={`wrap ${styles.layout}`}>
        <div className={styles.main}>
          <section aria-labelledby="overview-title" className={styles.block}>
            <h2 id="overview-title" className="h2">
              About the course
            </h2>
            {course.overview.map((p) => (
              <p key={p.slice(0, 40)} className="body">
                {p}
              </p>
            ))}
          </section>

          {course.modules.length > 0 && (
            <section aria-labelledby="modules-title" className={styles.block}>
              <h2 id="modules-title" className="h2">
                What you&rsquo;ll study
              </h2>
              <p className="small">
                An example of the modules on this course. Modules can differ between campuses and intakes; we&rsquo;ll
                send you the list for the campus you choose.
              </p>
              <div className={styles.modules}>
                {course.modules.map((m, i) => (
                  <details key={m.label} className={styles.module} open={i === 0}>
                    <summary>
                      <span>{m.label}</span>
                      <span className={styles.moduleCount}>{m.items.length} modules</span>
                    </summary>
                    <ul>
                      {m.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="entry-title" className={styles.block}>
            <h2 id="entry-title" className="h2">
              Who can apply
            </h2>
            <ul className={styles.ticks}>
              {course.entry.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <p className="small">
              Requirements vary by campus. A free consultation is the quickest way to check your eligibility.
            </p>
          </section>

          <section aria-labelledby="careers-title" className={styles.block}>
            <h2 id="careers-title" className="h2">
              Where it can lead
            </h2>
            <dl className={styles.careers}>
              {course.careers.map((c) => (
                <div key={c.area}>
                  <dt>{c.area}</dt>
                  <dd>{c.roles}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <aside className={styles.aside} aria-label="Where to study and how to ask">
          <div className={styles.card}>
            <h2 className="h4">Where you can study</h2>
            <ul className={styles.places}>
              {places.map((p) => (
                <li key={p}>
                  <Link href={`/courses?city=${p}`} className="tag">
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="small">Not every campus runs every intake. We&rsquo;ll confirm what&rsquo;s available near you.</p>
          </div>
          <div className={`${styles.card} ${styles.cardDark}`}>
            <h2 className="h4">Questions about this course?</h2>
            <p className={styles.cardText}>Free, no-obligation advice from a real person.</p>
            <Link href={askHref} className="btn btn-gold">
              Ask about this course
            </Link>
            <a href={CONTACT.phoneHref} className={styles.call}>
              or call {CONTACT.phone}
            </a>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="surface-mist band-tight" aria-labelledby="related-title">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2 id="related-title" className="h2">
                  Similar courses
                </h2>
              </div>
              <Link href={`/courses?area=${course.area}`} className="text-link">
                All {AREAS[course.area].name.toLowerCase()} courses
              </Link>
            </div>
            <ul className={styles.related} data-reveal-group>
              {related.map((c) => (
                <li key={c.slug}>
                  <CourseCard course={toCard(c)} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title="Is this the one?"
        text="Talk it through with an adviser. We’ll check your eligibility and the campus nearest you, for free."
      />
    </>
  );
}
