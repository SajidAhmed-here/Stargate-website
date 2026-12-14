import Image from "next/image";
import Link from "next/link";
import AspireHero from "@/components/home/AspireHero";
import GateIntro from "@/components/home/GateIntro";
import IsoSteps from "@/components/home/IsoSteps";
import RouteCards from "@/components/home/RouteCards";
import ServiceSlider from "@/components/home/ServiceSlider";
import SubjectGrid from "@/components/home/SubjectGrid";
import SectionRail from "@/components/home/SectionRail";
import CampusMap from "@/components/home/CampusMap";
import Steps from "@/components/sections/Steps";
import Worries from "@/components/sections/Worries";
import CtaBand from "@/components/CtaBand";
import { TESTIMONIALS } from "@/lib/site";
import styles from "./home.module.css";

/*
 * How the page reads (brand book p.32): open on ivory with the ASPIRE
 * windows, fall into black, let every section lead with a line of wordplay,
 * show the four steps as drawn tiles, and close on "Your move." beside the
 * APPLY windows. Each idea is said once, and each section is one screen.
 */

/* The page index on the right: one mark per screen, named for its heading. */
const RAIL = [
  { id: "hero-title", label: "Welcome" },
  { id: "steps-title", label: "Four steps" },
  { id: "routes-title", label: "Your route" },
  { id: "statement-title", label: "Personal statements" },
  { id: "services-title", label: "How we help" },
  { id: "subjects-title", label: "Subjects" },
  { id: "campus-title", label: "Cities" },
  { id: "worries-title", label: "Doubts" },
  { id: "voices-title", label: "Stories" },
  { id: "cta-title", label: "Your move" },
];

export default function HomePage() {
  const [featured, ...others] = TESTIMONIALS;

  return (
    <>
      <GateIntro />
      <AspireHero />

      <section className={`surface-black on-dark fall screen ${styles.board}`} aria-labelledby="steps-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">Your journey</p>
              <h2 id="steps-title" className="h2">
                Four steps. <em>One future.</em>
              </h2>
            </div>
            <Link href="/how-it-works" className="text-link">
              How it works
            </Link>
          </div>
          <Steps tone="dark" />
        </div>
      </section>



      <RouteCards />

      <section className="surface-black on-dark screen" aria-labelledby="statement-title">
        <div className={`wrap ${styles.statement}`}>
          <div className={styles.statementWords} data-reveal>
            <p className="kicker">Personal statements</p>
            <h2 id="statement-title" className={`h2 ${styles.statementTitle}`}>
              <span className={styles.ask}>Lost for words?</span>
              We&rsquo;ll find <em>the right ones.</em>
            </h2>
            <p className={styles.statementText}>
              Your story, in your voice. We help you shape your personal statement and your application so they show
              who you are, and we never write them for you.
            </p>
            <Link href="/services" className="text-link">
              How we help
            </Link>
          </div>
          <div className={styles.statementArt}>
            <IsoSteps words={["Show", "up.", "Stand", "out."]} label="Show up. Stand out." />
          </div>
        </div>
      </section>

      <ServiceSlider />

      <SubjectGrid />


      <CampusMap />

      <Worries />

      <section className="surface-mist screen" aria-labelledby="voices-title">
        <div className={`wrap ${styles.voices}`}>
          <div className={`mount ${styles.voicesMount}`} data-reveal>
            <div className={`photo ${styles.voicesPhoto}`}>
              <Image
                src="/images/photos/voices.jpg"
                alt="A group of friends laughing together outdoors"
                fill
                sizes="(max-width: 900px) 100vw, 36vw"
              />
            </div>
          </div>
          <div className={styles.voicesCopy}>
            <p className="kicker">Stories</p>
            <h2 id="voices-title" className="visually-hidden">
              In their words
            </h2>
            <figure className={styles.featured} data-reveal>
              <blockquote>
                <p>&ldquo;{featured.quote}&rdquo;</p>
              </blockquote>
              <figcaption>
                <strong>{featured.name}</strong>
                <span>{featured.role}</span>
              </figcaption>
            </figure>
            <div className={styles.others} data-reveal-group>
              {others.map((t) => (
                <figure key={t.name} className={styles.quote}>
                  <blockquote>
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand screen />

      <SectionRail items={RAIL} />
    </>
  );
}
