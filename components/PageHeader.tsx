import Image from "next/image";
import Link from "next/link";
import Window from "./brand/Window";
import type { DrawingKind, DrawingTone } from "@/lib/drawings";
import styles from "./PageHeader.module.css";

/* Each page's picture sits in an arch in front of a window of its own
   drawing ("tones also fill the windows behind photography"). */
const ART: Record<string, { kind: DrawingKind; tone: DrawingTone }> = {
  "/images/photos/about.jpg": { kind: "facade-tall", tone: "dusk" },
  "/images/photos/apply.jpg": { kind: "shelves", tone: "deep-sage" },
  "/images/photos/partners.jpg": { kind: "grid", tone: "sage" },
  "/images/photos/careers.jpg": { kind: "iso", tone: "terracotta" },
  "/images/photos/contact.jpg": { kind: "contour", tone: "gold" },
  "/images/photos/courses-journey.jpg": { kind: "grid", tone: "deep-sage" },
  "/images/photos/insights.jpg": { kind: "shelves", tone: "dusk" },
  "/images/photos/services.jpg": { kind: "lattice", tone: "brick" },
};

/*
 * Inner-page header, on ivory. With an image (or any media, such as a video) it
 * becomes a split header: words left, picture right in an arch. Text rises in and the
 * picture unveils once on load; reduced motion turns both off.
 */
export default function PageHeader({
  title,
  lede,
  crumbs,
  children,
  image,
  media,
}: {
  title: React.ReactNode;
  lede?: React.ReactNode;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
  image?: { src: string; alt: string; position?: string };
  media?: React.ReactNode;
}) {
  const art = image ? (ART[image.src] ?? { kind: "facade-tall", tone: "dusk" }) : null;
  const visual = media ?? (image && art ? (
    <div className={styles.frame}>
    <Window kind={art.kind} tone={art.tone} shape="arch" className={styles.behind} />
    <div className={`photo ${styles.photo}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 900px) 100vw, 42vw"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </div>
    </div>
  ) : null);

  return (
    <header className={`surface-paper ${styles.header} ${visual ? styles.withMedia : ""}`}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          {crumbs && (
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <ol>
                {crumbs.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className={`h1 ${styles.title}`}>{title}</h1>
          {(lede || children) && (
            <div className={styles.side}>
              {lede && <p className="lede">{lede}</p>}
              {children}
            </div>
          )}
        </div>
        {visual && <div className={`${styles.visual} ${media ? "" : styles.visualImage}`}>{visual}</div>}
      </div>
    </header>
  );
}
