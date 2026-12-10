import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { ARTICLES, formatDate, getArticle, readingTime } from "@/lib/insights";
import styles from "../insights.module.css";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className={styles.articleHead}>
          <div className="wrap-narrow">
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href="/insights">Insights</Link>
            </nav>
            <p className={styles.meta}>
              <span className="tag">{a.topic}</span>
              <time dateTime={a.date}>{formatDate(a.date)}</time>
              <span>{readingTime(a)} min read</span>
            </p>
            <h1 className="h1">{a.title}</h1>
            <p className="lede">{a.excerpt}</p>
          </div>
          <div className={`wrap ${styles.articlePhotoWrap}`}>
            <div className={`photo ${styles.articlePhoto}`}>
              <Image src={a.image} alt={a.imageAlt} fill loading="eager" fetchPriority="high" sizes="(max-width: 1280px) 100vw, 1200px" />
            </div>
          </div>
        </header>

        <div className={`wrap-narrow ${styles.prose}`}>
          {a.sections.map((s, i) => (
            <section key={i}>
              {s.heading && <h2 className="h3">{s.heading}</h2>}
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          {a.slug === "student-finance-explained" && (
            <p className={styles.source}>
              Current amounts and thresholds:{" "}
              <a className="text-link" href="https://www.gov.uk/student-finance" rel="noopener" target="_blank">
                GOV.UK student finance
              </a>
            </p>
          )}
        </div>
      </article>

      <section className="surface-mist band-tight" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="h2" style={{ marginBottom: 28 }}>
            More guides
          </h2>
          <ul className={styles.grid} data-reveal-group>
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/insights/${m.slug}`} className={styles.card}>
                  <div className={`photo ${styles.cardPhoto}`}>
                    <Image src={m.image} alt={m.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                  </div>
                  <p className={styles.meta}>
                    <span className="tag">{m.topic}</span>
                  </p>
                  <h3 className="h3">{m.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
