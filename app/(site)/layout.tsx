import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/anim/RevealObserver";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main" style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
