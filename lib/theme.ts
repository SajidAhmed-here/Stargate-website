/**
 * Brand colours (Stargate Brand Guidelines V6). Keys are kept stable because
 * the admin area and auth pages read them; the public site uses the CSS
 * custom properties in app/globals.css.
 */
export const colors = {
  bg: "#FFFFFF",
  ink: "#000000",
  gold: "#EAC46E",
  goldDeep: "#C9A24D",
  muted: "#6B6B6B",
  silver: "#A8A39A",
  cream: "#F7F4EE",
  border: "#E4DED3",
  danger: "#A9573B",
} as const;

export const NAV_LINKS = [
  { href: "/courses", label: "Courses" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
] as const;

export const CTA_LABEL = "Book a free consultation";
export const CTA_HREF = "/contact";
