import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import styles from "../content.module.css";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Stargate Education Consultants helps school leavers, adults and graduates find the right UK course and apply with confidence.",
};

const AUDIENCES = [
  {
    who: "School leavers",
    need: "Aged 17 to 19. You need confidence, clear choices and someone who takes your ambition seriously.",
  },
  {
    who: "Adults returning to study",
    need: "Career changers and returners. You need plain answers on funding, entry routes and fitting study around life.",
  },
  {
    who: "Parents and families",
    need: "You need to trust the advice your family is getting, and to see that it is sound.",
  },
  {
    who: "Universities and partners",
    need: "You need a professional, careful partner that sends well-prepared applicants.",
  },
];

const VALUES = [
  { name: "Honesty", text: "We recommend what is right for the student, even when it is a different route." },
  { name: "Clarity", text: "Every next step is written down and understood." },
  { name: "Care", text: "One point of contact, from first call to first day." },
  { name: "Ambition", text: "We help students aim high, then show them the way up." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image={{ src: "/images/photos/about.jpg", alt: "A smiling man sitting at a desk" }}
        title="Honest advice, from first call to first day."
        lede="Stargate Education Consultants helps people into UK higher education, whatever their starting point."
      />

      <section className={styles.section} aria-labelledby="story-title">
        <div className={`wrap ${styles.story}`}>
          <div className={`photo ${styles.storyImage}`}>
            <Image
              src="/images/photos/guidance.jpg"
              alt="Three people working at laptops; one listens as the others talk"
              fill
              sizes="(max-width: 900px) 90vw, 36vw"
            />
          </div>
          <div className={styles.stack}>
            <h2 id="story-title" className="h2">
              Guidance that starts with listening.
            </h2>
            <p className="lede">
              We help people choose a course, apply with confidence and start university ready, wherever they are
              starting from.
            </p>
            <p className="body">
              Choosing a university course can feel daunting, especially if you have been out of education for a
              while, or if nobody in your family has been to university before. We know the system, and we explain
              it calmly. We listen first, then help you find a course that fits your goals and your week.
            </p>
            <p className="body">
              The way we work is simple: personal, careful and honest about what will and won&rsquo;t suit you.
              One adviser stays with you from the first call to your first day.
            </p>
          </div>
        </div>
      </section>

      <section className="surface-white band" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title" className={`h2 ${styles.blockTitle}`}>
            Open to every kind of student.
          </h2>
          <ul className={styles.grid4} data-reveal-group>
            {AUDIENCES.map((a) => (
              <li key={a.who} className={styles.ruled}>
                <h3 className="h4">{a.who}</h3>
                <p className="small">{a.need}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="values-title">
        <div className={`wrap ${styles.twoCol}`}>
          <h2 id="values-title" className="h2">
            What we hold to.
          </h2>
          <dl className={styles.values} data-reveal-group>
            {VALUES.map((v) => (
              <div key={v.name}>
                <dt>{v.name}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Let's find your way in." />
    </>
  );
}
