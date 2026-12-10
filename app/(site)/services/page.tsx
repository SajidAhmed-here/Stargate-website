import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { SERVICES } from "@/lib/site";
import styles from "../content.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Admission consultation, application support, student finance guidance, interview preparation, career advice and CV help.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/services.jpg", alt: "A man talking a small group through ideas at a meeting table" }}
        title="Help at every stage, free to you."
        lede="From the first question to the first day of term. Use one service or all six; your adviser stays the same throughout."
      />

      <section className={styles.section} aria-label="Our services">
        <div className="wrap">
          <ul className={styles.serviceList} data-reveal-group>
            {SERVICES.map((s) => (
              <li key={s.key} className={styles.service}>
                <h2 className="h3">{s.title}</h2>
                <p className={styles.serviceText}>{s.text}</p>
                <ul className={styles.serviceDetail}>
                  {s.detail.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-white band-tight" aria-labelledby="paid-title">
        <div className={`wrap ${styles.twoCol}`}>
          <h2 id="paid-title" className="h2">
            How we are paid.
          </h2>
          <div className={styles.stack}>
            <p className="lede">
              Our guidance costs you nothing. The universities and colleges we work with pay us when a student
              enrols.
            </p>
            <p className="body">
              That is exactly why we are careful. A course that doesn&rsquo;t suit you is a bad result for everyone,
              so if a course isn&rsquo;t the right fit, we will say so and suggest ones that are. Tuition fees are
              separate, set by each university, and many students cover them with a tuition fee loan.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
