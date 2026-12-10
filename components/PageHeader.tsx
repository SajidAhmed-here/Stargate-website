import Image from "next/image";
import Link from "next/link";
import Starfield from "@/components/home/Starfield";
import styles from "./PageHeader.module.css";

/*
 * Inner-page header. With an image (or any media, such as a video) it
 * becomes a split header: words left, picture right. Text rises in and the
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
  const visual = media ?? (image ? (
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
  ) : null);

  return (
    <header className={`surface-black on-dark ${styles.header} ${visual ? styles.withMedia : ""}`}>
      <Starfield className={styles.sky} />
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
