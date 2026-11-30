/**
 * A section wrapper carrying the `.rv` hook and its `data-d` index. The
 * scroll-in reveal it used to run is gone: content shows as soon as it lays out.
 */
export default function Reveal({
  as: Tag = "div", delay, className = "", children, ...rest
}: { as?: React.ElementType; delay?: 1 | 2 | 3 | 4; className?: string; children: React.ReactNode } & Record<string, unknown>) {
  return <Tag className={`rv ${className}`.trim()} data-d={delay} {...rest}>{children}</Tag>;
}
