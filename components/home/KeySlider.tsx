"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState, useSyncExternalStore } from "react";
import { SLIDES } from "@/lib/site";
import styles from "./KeySlider.module.css";

const QUERY = "(prefers-reduced-motion: reduce)";

/* Each slide brings its own poster colour: [block, text-safe on white]. */
const ACCENTS: [string, string][] = [
  ["var(--cobalt)", "var(--cobalt)"],
  ["var(--vermilion)", "var(--vermilion)"],
  ["var(--gold)", "var(--gold-text)"],
  ["var(--clay)", "var(--clay)"],
];

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/*
 * Tabbed carousel (WAI-ARIA pattern). Labelled tabs double as the dots, so
 * people can see every key point and jump straight to one. Autoplay pauses
 * while the pointer is over a slide, while keyboard focus is inside, and on
 * request, and never starts for reduced motion.
 */
export default function KeySlider() {
  const id = useId();
  // `prev` stays painted under the arriving slide, so the new picture slides
  // over the old one instead of fading through an empty frame.
  const [view, setView] = useState({ index: 0, prev: -1, dir: 1 });
  const { index, prev, dir } = view;
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const playing = !userPaused && !reduced && !hovered && !focused;
  const count = SLIDES.length;

  const go = useCallback(
    (i: number, direction?: 1 | -1) =>
      setView((v) => {
        const next = ((i % count) + count) % count;
        if (next === v.index) return v;
        return { index: next, prev: v.index, dir: direction ?? (next > v.index ? 1 : -1) };
      }),
    [count],
  );

  function onTabKey(e: React.KeyboardEvent, i: number) {
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % count;
    if (e.key === "ArrowLeft") next = (i - 1 + count) % count;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = count - 1;
    if (next < 0) return;
    e.preventDefault();
    go(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      className={`surface-white screen ${styles.section}`}
      style={
        {
          "--accent": ACCENTS[index % ACCENTS.length][0],
          "--accent-ink": ACCENTS[index % ACCENTS.length][1],
        } as React.CSSProperties
      }
      aria-roledescription="carousel"
      aria-labelledby={`${id}-title`}
      onFocus={(e) => {
        // Keyboard focus inside pauses it; a mouse click, or focus on the
        // play/pause control itself, does not.
        const el = e.target as HTMLElement;
        setFocused(el.matches(":focus-visible") && !el.hasAttribute("data-rotation"));
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <h2 id={`${id}-title`} className="h2">
            Why students choose Stargate
          </h2>
          <div className={styles.controls}>
            <button type="button" className="icon-btn" onClick={() => go(index - 1, -1)} aria-label="Previous slide" title="Previous slide">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M11 3 5 9l6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
            {!reduced && (
              <button
                type="button"
                className="icon-btn"
                data-rotation
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                title={userPaused ? "Play slideshow" : "Pause slideshow"}
              >
                {userPaused ? (
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                    <path d="M5 3.5v11l9-5.5z" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                    <path d="M5 3.5h2.6v11H5zM10.4 3.5H13v11h-2.6z" fill="currentColor" />
                  </svg>
                )}
              </button>
            )}
            <button type="button" className="icon-btn" onClick={() => go(index + 1, 1)} aria-label="Next slide" title="Next slide">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="m7 3 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className={styles.stage}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-dir={dir > 0 ? "next" : "prev"}
          aria-live={playing ? "off" : "polite"}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <div
                key={s.key}
                id={`${id}-panel-${i}`}
                role="tabpanel"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${s.tab}`}
                className={`${styles.slide} ${active ? styles.active : i === prev ? styles.leaving : ""}`}
                inert={!active}
              >
                <div className={styles.copy}>
                  <p className={styles.count} aria-hidden>
                    <span className={styles.big}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={styles.of}>/ {String(count).padStart(2, "0")}</span>
                  </p>
                  <h3 className={styles.title}>{s.title}</h3>
                  <p className={styles.text}>{s.text}</p>
                  <Link href={s.href} className="btn btn-gold">
                    {s.cta}
                  </Link>
                </div>
                <div className={`photo ${styles.media}`}>
                  {/* Curtain moves in while the pan moves back by the same amount:
                      the picture stays put and is uncovered, using transforms only. */}
                  <div className={styles.curtain}>
                    <div className={styles.pan}>
                      <Image src={s.image} alt={s.alt} fill sizes="(max-width: 900px) 100vw, 46vw" loading="eager" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div role="tablist" aria-label="Key points" className={styles.tabs}>
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`${id}-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${id}-panel-${i}`}
                tabIndex={active ? 0 : -1}
                className={styles.tab}
                onClick={() => go(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className={styles.bar} aria-hidden>
                  {active &&
                    (reduced ? (
                      <span className={styles.fillFull} />
                    ) : (
                      // The bar is the timer: pausing freezes it where it is,
                      // and the slide advances when it fills.
                      <span
                        key={index}
                        className={styles.fillRun}
                        style={{ animationPlayState: playing ? "running" : "paused" }}
                        onAnimationEnd={() => go(index + 1, 1)}
                      />
                    ))}
                </span>
                <span className={styles.tabNum} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.tab}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
