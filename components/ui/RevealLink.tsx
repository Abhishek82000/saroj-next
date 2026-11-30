"use client";
import Link from "next/link";
import { useModeHref } from "@/components/shell/StoreProvider";

/**
 * A Next link carrying the `.rv` hook, for the link-shaped sections. Its
 * scroll-in reveal is gone: it shows as soon as it lays out.
 */
export default function RevealLink({
  href, className = "", delay, children, ...rest
}: { href: string; className?: string; delay?: 1 | 2 | 3 | 4; children: React.ReactNode } & Record<string, unknown>) {
  const modeHref = useModeHref();
  return <Link href={modeHref(href)} className={`rv ${className}`.trim()} data-d={delay} {...rest}>{children}</Link>;
}
