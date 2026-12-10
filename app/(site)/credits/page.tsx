import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { PHOTO_CREDITS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photo credits",
  description: "Credits and licences for photographs used on this site.",
};

export default function CreditsPage() {
  return (
    <>
      <PageHeader title="Photo credits" lede="Our photographs are used under open licences. The people shown are not Stargate students or staff." />
      <section className="band-tight">
        <div className="wrap-narrow">
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 24 }}>
            {PHOTO_CREDITS.map((c) => (
              <li key={c.what} style={{ paddingBottom: 24, borderBottom: "1px solid var(--line)" }}>
                <h2 className="h4">{c.what}</h2>
                <p className="body">
                  By {c.who}. Licence:{" "}
                  <a className="text-link" href={c.licenceUrl} rel="license noopener" target="_blank">
                    {c.licence}
                  </a>
                  . {c.note}.{" "}
                  <a className="text-link" href={c.source} rel="noopener" target="_blank">
                    Source
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
