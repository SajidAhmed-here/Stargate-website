import Link from "next/link";
import Logo from "./Logo";
import { CONTACT } from "@/lib/site";
import { LEVELS } from "@/lib/courses";
import styles from "./Footer.module.css";

export default function Footer() {

  return (
    <footer className={`surface-black on-dark ${styles.footer}`}>
      <div className="wrap">
        <div className={styles.top}>
          <p className={styles.line}>
            Your future, <em>opened.</em>
          </p>
          <Link href="/" aria-label="Stargate Education Consultants, home" className={styles.logo}>
            <Logo tone="light" size="lg" />
          </Link>
        </div>

        <div className={styles.grid}>
          <div>
            <h2 className={styles.head}>Courses</h2>
            <ul className={styles.list}>
              {(["foundation-year", "hnd", "top-up", "masters"] as const).map((l) => (
                <li key={l}>
                  <Link href={`/courses?level=${l}`}>{LEVELS[l].plural}</Link>
                </li>
              ))}
              <li>
                <Link href="/courses">All courses</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={styles.head}>Stargate</h2>
            <ul className={styles.list}>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
              <li><Link href="/insights">Insights</Link></li>
              <li><Link href="/become-partner">Partner with us</Link></li>
              <li><Link href="/careers">Work with us</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={styles.head}>Study near you</h2>
            <ul className={styles.list}>
              {["London", "Manchester", "Birmingham", "Leeds", "Newcastle"].map((c) => (
                <li key={c}>
                  <Link href={`/courses?city=${c}`}>Courses in {c}</Link>
                </li>
              ))}
              <li>
                <Link href="/courses?city=Online">Online courses</Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={styles.head}>Talk to us</h2>
            <ul className={styles.list}>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email.split("@")[0]}@<wbr />{CONTACT.email.split("@")[1]}</a></li>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li className={styles.muted}>{CONTACT.hours}</li>
            </ul>
          </div>
        </div>

        <div className={styles.base}>
          <p>
            &copy; 2026 Stargate Education Consultants. <Link href="/credits">Photo credits</Link>
          </p>
          <p className={styles.note}>
            Our guidance is free to students. We are paid by the universities and colleges we work with when a
            student enrols. Universities make every admissions decision. We do not give visa or immigration advice.
          </p>
        </div>
      </div>

      {/* The wordmark across the full width, in outline. */}
      <svg className={styles.wordmark} viewBox="0 0 1000 132" aria-hidden focusable="false">
        <text x="2" y="118" textLength="996" lengthAdjust="spacingAndGlyphs">
          STARGATE
        </text>
      </svg>
    </footer>
  );
}
