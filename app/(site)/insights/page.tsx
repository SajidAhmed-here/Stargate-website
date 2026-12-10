import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { ARTICLES, formatDate, readingTime } from "@/lib/insights";
import styles from "./insights.module.css";

export const metadata: Metadata = {
  title: "Insights",
  description: "Plain-English guides to entry routes, student finance and going to university in the UK.",
};

export default function InsightsPage() {
  const [lead, ...rest] = ARTICLES;
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/insights.jpg", alt: "A man reading a red book on a sofa" }}
        title="Complicated things, made simple."
        lede="Plain-English guides to entry routes, student finance and going to university as an adult."
      />

      <section className={styles.section} aria-label="Guides">
        <div className="wrap">
          <Link href={`/insights/${lead.slug}`} className={styles.lead} data-reveal>
            <div className={`photo ${styles.leadPhoto}`}>
              <Image src={lead.image} alt={lead.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className={styles.text}>
              <p className={styles.meta}>
                <span className="tag">{lead.topic}</span>
                <span>{readingTime(lead)} min read</span>
              </p>
              <h2 className="h2">{lead.title}</h2>
              <p className="lede">{lead.excerpt}</p>
              <span className={styles.more}>Read the guide</span>
            </div>
          </Link>

          <ul className={styles.grid} data-reveal-group>
            {rest.map((a) => (
              <li key={a.slug}>
                <Link href={`/insights/${a.slug}`} className={styles.card}>
                  <div className={`photo ${styles.cardPhoto}`}>
                    <Image src={a.image} alt={a.imageAlt} fill sizes="(max-width: 700px) 100vw, 33vw" />
                  </div>
                  <p className={styles.meta}>
                    <span className="tag">{a.topic}</span>
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </p>
                  <h2 className="h3">{a.title}</h2>
                  <p className={styles.excerpt}>{a.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Got a question we haven’t answered?" text="Ask an adviser. We’ll answer it directly, for free." />
    </>
  );
}
