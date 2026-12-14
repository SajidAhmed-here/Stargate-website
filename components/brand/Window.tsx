import { drawing, type DrawingKind, type DrawingOptions, type DrawingTone } from "@/lib/drawings";

/**
 * A window from the brand book: a shape filled with one line drawing in one
 * tone. Decorative, so hidden from assistive technology unless it carries
 * real content as children.
 */
export default function Window({
  kind,
  tone,
  shape = "arch",
  className = "",
  style,
  children,
  ...opts
}: {
  kind: DrawingKind;
  tone: DrawingTone;
  shape?: "arch" | "bar" | "pill" | "tile";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
} & DrawingOptions) {
  return (
    <span
      className={`window ${shape} ${className}`}
      style={{ ...drawing(kind, tone, opts), ...style }}
      aria-hidden={children ? undefined : true}
    >
      {children}
    </span>
  );
}
