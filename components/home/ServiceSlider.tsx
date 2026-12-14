"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import Window from "@/components/brand/Window";
import { SERVICES } from "@/lib/site";
import type { DrawingKind, DrawingTone } from "@/lib/drawings";
import styles from "./ServiceSlider.module.css";

const QUERY = "(prefers-reduced-motion: reduce)";
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/* One photo and one drawn window per service. Each photo is used only here. */
const ART: Record<(typeof SERVICES)[number]["key"], { image: string; alt: string; kind: DrawingKind; tone: DrawingTone }> = {
  consultation: {
    image: "/images/photos/listening.jpg",
    alt: "Two women talking one to one at a round table by a window",
    kind: "facade-tall",
    tone: "dusk",
  },
  application: {
    image: "/images/photos/route-topup.jpg",
    alt: "A man smiling as he types on a laptop at a desk",
    kind: "shelves",
    tone: "deep-sage",
  },
  finance: {
    image: "/images/photos/finance.jpg",
    alt: "Small stacks of coins on a table",
    kind: "contour",
    tone: "gold",
  },
  interview: {
    image: "/images/photos/route-masters.jpg",
    alt: "A woman in glasses sitting at a desk with her hands folded, listening",
    kind: "lattice",
    tone: "terracotta",
  },
  career: {
    image: "/images/photos/graduate.jpg",
    alt: "A smiling graduate holding her cap on her head",
    kind: "grid",
    tone: "brick",
  },
  cv: {
    image: "/images/photos/study-life.jpg",
    alt: "A mother writing notes at the kitchen table while her young son plays beside her",
    kind: "iso",
    tone: "dusk-light",
  },
};

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/*
 * "How we help": the six services as a tabbed carousel (WAI-ARIA pattern).
 * Each photo arrives over the last with a drawn window of its own tone
 * behind it. The labelled tabs are the dots and the timer; autoplay pauses
 * on hover, on keyboard focus and on request, and never runs for reduced
 * motion.
 */
export default function ServiceSlider() {
  const [view, setView] = useState({ index: 0, prev: -1, dir: 1 });
  const { index, prev, dir } = view;
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const playing = !userPaused && !reduced && !hovered && !focused;
  const count = SERVICES.length;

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
      className={`surface-paper screen ${styles.section}`}
      aria-roledescription="carousel"
      aria-labelledby="services-title"
      onFocus={(e) => {
        const el = e.target as HTMLElement;
        setFocused(el.matches(":focus-visible") && !el.hasAttribute("data-rotation"));
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false);
      }}
    >
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="kicker">How we help</p>
            <h2 id="services-title" className="h2">
              Six ways <em>we help.</em>
            </h2>
          </div>
          <div className={styles.controls}>
            <button type="button" className="icon-btn" onClick={() => go(index - 1, -1)} aria-label="Previous service" title="Previous service">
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
            <button type="button" className="icon-btn" onClick={() => go(index + 1, 1)} aria-label="Next service" title="Next service">
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="m7 3 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className={styles.stage}
          data-dir={dir > 0 ? "next" : "prev"}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-live={playing ? "off" : "polite"}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          {SERVICES.map((s, i) => {
            const art = ART[s.key];
            const active = i === index;
            return (
              <div
                key={s.key}
                id={`service-panel-${i}`}
                role="tabpanel"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}: ${s.title}`}
                className={`${styles.slide} ${active ? styles.active : i === prev ? styles.leaving : ""}`}
                inert={!active}
              >
                <div className={styles.media}>
                  <Window kind={art.kind} tone={art.tone} shape="tile" className={styles.behind} />
                  <div className={styles.photo}>
                    <Image src={art.image} alt={art.alt} fill sizes="(max-width: 900px) 100vw, 52vw" loading="eager" />
                  </div>
                </div>
                <div className={styles.copy}>
                  <p className={styles.num} aria-hidden>
                    {ROMAN[i]}
                    <span>/ {ROMAN[count - 1]}</span>
                  </p>
                  <h3 className={styles.title}>{s.title}</h3>
                  <p className={styles.text}>{s.text}</p>
                  <ul className={styles.detail}>
                    {s.detail.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <Link href="/services" className="text-link">
                    All services
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div role="tablist" aria-label="Services" className={styles.tabs}>
          {SERVICES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`service-panel-${i}`}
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
                      // The bar is the timer: pausing freezes it, and the
                      // next service arrives when it fills.
                      <span
                        key={index}
                        className={styles.fillRun}
                        style={{ animationPlayState: playing ? "running" : "paused" }}
                        onAnimationEnd={() => go(index + 1, 1)}
                      />
                    ))}
                </span>
                <span className={styles.tabNum} aria-hidden>
                  {ROMAN[i]}
                </span>
                {s.title}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
