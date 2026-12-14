"use client";

import { useEffect, useState } from "react";
import { GATE, STAR_D } from "@/components/brand/Mark";
import styles from "./GateIntro.module.css";

export const INTRO_KEY = "stargate-intro";

/*
 * The opening, once per visit: two black doors closed over the page carry
 * the full lockup (reversed, as the brand book shows it on black). The arc
 * draws, the star arrives, the name settles; then the doors part and the
 * ivory page is behind them.
 *
 * All of it is CSS, so it runs from first paint. The root layout's inline
 * script decides before paint whether it plays at all (already seen this
 * visit, reduced motion or no JS: it never shows). A click, key or scroll
 * skips it.
 */
export default function GateIntro() {
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    // Not playing this visit: the CSS keeps the doors hidden.
    if (document.documentElement.dataset.intro !== "play") return;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    const end = () => {
      // Let the page's own entrance run now rather than after the doors.
      document.documentElement.dataset.intro = "done";
      setSkip(true);
    };
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", end, opts);
    window.addEventListener("touchstart", end, opts);
    window.addEventListener("keydown", end, opts);
    return () => {
      window.removeEventListener("wheel", end);
      window.removeEventListener("touchstart", end);
      window.removeEventListener("keydown", end);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`${styles.intro} ${skip ? styles.skip : ""}`}
      aria-hidden
      onClick={() => {
        document.documentElement.dataset.intro = "done";
        setSkip(true);
      }}
      onAnimationEnd={(e) => {
        if (e.target !== e.currentTarget) return;
        document.documentElement.dataset.intro = "done";
        setDone(true);
      }}
    >
      <div className={`${styles.door} ${styles.left}`} />
      <div className={`${styles.door} ${styles.right}`} />
      <div className={styles.lockup}>
        <svg className={styles.mark} viewBox="8 8 84 70" focusable="false">
          <path className={styles.arc} d={GATE.arc} pathLength={1} />
          {GATE.steps.map((s, i) => (
            <rect
              key={s.y}
              className={`${styles.step} ${i === 0 ? styles.stepTop : styles.stepBase}`}
              x={s.x}
              y={s.y}
              width={s.w}
              height={s.h}
            />
          ))}
          <path className={styles.star} d={STAR_D} />
        </svg>
        <span className={styles.name}>STARGATE</span>
        <span className={styles.desc}>
          <i />
          EDUCATION CONSULTANTS
          <i />
        </span>
      </div>
    </div>
  );
}
