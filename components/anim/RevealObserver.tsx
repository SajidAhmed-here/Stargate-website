"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "[data-reveal], [data-reveal-group] > *, main .section-head";

/*
 * One observer for the whole site. Elements marked data-reveal (or children
 * of data-reveal-group, staggered) rise into place the first time they
 * scroll into view. Reduced motion shows everything at once.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.classList.contains("is-in"),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    els.forEach((el) => {
      const parent = el.parentElement;
      if (parent?.hasAttribute("data-reveal-group")) {
        el.style.setProperty("--i", String(Math.min(Array.prototype.indexOf.call(parent.children, el), 8)));
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
