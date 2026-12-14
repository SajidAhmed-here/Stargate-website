import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: {
    default: "Stargate Education Consultants | University admissions, made clear",
    template: "%s | Stargate Education Consultants",
  },
  description:
    "Honest, free guidance into UK degrees, HNDs and master's courses, including routes for people without A-levels. Choose, apply, enrol.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${cormorant.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks JS as available before first paint, so scroll reveals never hide content without it. */}
        {/* Before first paint: mark JS as available, so scroll reveals never hide content without it,
            and decide whether the homepage's logo opening plays (once a visit, never for reduced motion). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement;d.classList.add('js');try{d.dataset.intro=sessionStorage.getItem('stargate-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches?'skip':'play'}catch(e){d.dataset.intro='skip'}})()",
          }}
        />
        {children}
      </body>
    </html>
  );
}
