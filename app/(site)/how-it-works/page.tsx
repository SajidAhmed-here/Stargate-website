import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/sections/Steps";
import StoryVideo from "@/components/media/StoryVideo";
import CtaBand from "@/components/CtaBand";
import styles from "../content.module.css";

export const metadata: Metadata = {
  title: "How it works",
  description: "Four steps: consult, match, apply, enrol. One adviser walks each one with you.",
};

const FAQ = [
  {
    q: "Does it cost anything?",
    a: "Our guidance is free to you. We are paid by the universities and colleges we work with when a student enrols. Tuition fees are separate and set by each university; many students pay them with a tuition fee loan.",
  },
  {
    q: "Can you guarantee me a place?",
    a: "No, and nobody honestly can. Universities make every admissions decision. We promise good advice and a well-prepared application, not an outcome.",
  },
  {
    q: "Can I study while I work?",
    a: "Usually, yes. Most courses we advise on are timetabled across two days a week. Timetables are set by each university, so we confirm yours before you apply.",
  },
  {
    q: "I don’t have A-levels. Can I still apply?",
    a: "Often, yes. Degrees with a foundation year are built for this, and many providers consider work and life experience for applicants aged 21 and over. We check what applies to you in the first call.",
  },
  {
    q: "How long does it all take?",
    a: "The first conversation takes about 30 minutes. Preparing an application usually takes a few weeks. When you can start depends on the course’s next intake, which we tell you up front.",
  },
  {
    q: "Do you help with visas?",
    a: "No. Only a regulated immigration adviser can give immigration advice, so we will point you to the right people instead.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        media={
          <StoryVideo
            src="/videos/stargate-how-it-works.mp4"
            poster="/videos/stargate-how-it-works-poster.jpg"
            title="Stargate in 30 seconds"
            duration="0:29"
          />
        }
        title={
          <>
            One adviser, <em>start to finish.</em>
          </>
        }
        lede="Consult, match, apply, enrol, with every next step written down so you always know where you are."
      />

      <section className={styles.section} aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">The process</p>
              <h2 id="process-title" className="h2">
                What happens, <em>and when.</em>
              </h2>
            </div>
            <p className="note">Times are typical, not promised. You can pause between steps whenever you need to.</p>
          </div>
          <Steps detailed />
        </div>
      </section>

      <section className="surface-white band" aria-labelledby="faq-title">
        <div className={`wrap ${styles.twoCol}`}>
          <h2 id="faq-title" className="h2">
            Plain answers to fair questions.
          </h2>
          <div className={styles.faq}>
            {FAQ.map((f, i) => (
              <details key={f.q} className={styles.faqItem} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Start with <em>step one.</em>
          </>
        }
      />
    </>
  );
}
