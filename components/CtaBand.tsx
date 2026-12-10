import Link from "next/link";
import { GATE } from "@/components/brand/Mark";
import { CTA_HREF, CTA_LABEL } from "@/lib/theme";
import { CONTACT } from "@/lib/site";
import styles from "./CtaBand.module.css";

export default function CtaBand({
  title = "Aim high. We’ll guide the way.",
  text = "Book a free conversation with an adviser. Tell us where you are starting from, and we’ll tell you honestly what fits.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className={`surface-gold ${styles.band}`} aria-labelledby="cta-title">
      {/* The gate's outline, very large and empty, running off the edge. */}
      <svg className={styles.gate} viewBox="8 8 84 70" aria-hidden focusable="false">
        <path d={GATE.arc} pathLength={1} className={styles.arc} />
        {GATE.steps.map((s) => (
          <rect key={s.y} x={s.x} y={s.y} width={s.w} height={s.h} className={styles.step} />
        ))}
      </svg>

      <div className={`wrap ${styles.inner}`}>
        <h2 id="cta-title" className={styles.title} data-reveal>
          {title}
        </h2>
        <div className={styles.side} data-reveal>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <Link href={CTA_HREF} className="btn btn-black">
              {CTA_LABEL}
            </Link>
            <a href={CONTACT.phoneHref} className="btn btn-line">
              Call {CONTACT.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
