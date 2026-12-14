"use client";

import { useEffect, useState } from "react";
import styles from "./SectionRail.module.css";

type Item = { id: string; label: string };

/*
 * A page index on the right edge, for a page read one screen at a time.
 * Each mark is a button named for its section; the current one is longer
 * and gold, and announced with aria-current. Choosing one scrolls that
 * section into view and moves keyboard focus to its heading.
 */
export default function SectionRail({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((it) => document.getElementById(it.id)?.closest("section"))
      .filter((s): s is HTMLElement => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const hit = items.find((it) => e.target.contains(document.getElementById(it.id)));
          if (hit) setActive(hit.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  function jump(id: string) {
    const heading = document.getElementById(id);
    const section = heading?.closest("section");
    if (!heading || !section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  return (
    <nav className={styles.rail} aria-label="Sections on this page">
      <ol>
        {items.map((it, i) => {
          const current = it.id === active;
          return (
            <li key={it.id}>
              <button
                type="button"
                className={styles.mark}
                aria-current={current ? "true" : undefined}
                onClick={() => jump(it.id)}
              >
                <span className={styles.label}>
                  <span className={styles.n}>{String(i + 1).padStart(2, "0")}</span>
                  {it.label}
                </span>
                <span className={styles.tick} aria-hidden />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
