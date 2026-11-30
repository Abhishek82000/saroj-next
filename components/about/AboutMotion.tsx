/**
 * The timeline's thread: the wrapper the CSS draws the full line down. It
 * used to draw itself on scroll; now the line and every knot show at once.
 */
export function Thread({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

/** A figure, shown as is (it used to count up from zero on scroll). */
export function CountUp({ to, suffix = "", group = true }: { to: number; suffix?: string; group?: boolean }) {
  return <span>{group ? to.toLocaleString("en-IN") : to}{suffix}</span>;
}
