"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { Star } from "./brand/Mark";
import { NAV_LINKS, CTA_LABEL, CTA_HREF } from "@/lib/theme";
import { CONTACT } from "@/lib/site";
import styles from "./Nav.module.css";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll, trap focus and close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a, button"));
      const all = [toggleRef.current!, ...items];
      const idx = all.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && idx <= 0) {
        e.preventDefault();
        all[all.length - 1].focus();
      } else if (!e.shiftKey && idx === all.length - 1) {
        e.preventDefault();
        all[0].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className={`${styles.bar} on-dark ${scrolled ? styles.scrolled : ""} ${open ? styles.isOpen : ""}`}>
      <div className={`wrap ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Stargate Education Consultants, home">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Main" className={styles.links}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.link}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href={CTA_HREF} className={`btn btn-gold ${styles.cta}`}>
            {CTA_LABEL}
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className={styles.toggleIcon} aria-hidden>
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div
        id="site-menu"
        ref={panelRef}
        className={`${styles.panel} on-dark`}
        hidden={!open}
      >
        <div className={`wrap ${styles.panelInner}`} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          <nav aria-label="Mobile">
            <ul className={styles.panelList}>
              <li>
                <Link href="/" className={styles.panelLink} aria-current={pathname === "/" ? "page" : undefined}>
                  Home
                </Link>
              </li>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={styles.panelLink}
                    aria-current={isActive(l.href) ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className={styles.panelLink} aria-current={isActive("/contact") ? "page" : undefined}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
          <div className={styles.panelFoot}>
            <Link href={CTA_HREF} className="btn btn-gold">
              {CTA_LABEL}
            </Link>
            <p className={styles.panelContact}>
              <Star size={10} />
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
