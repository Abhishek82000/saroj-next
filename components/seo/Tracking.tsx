"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window { fbq?: (...args: unknown[]) => void }
}

/**
 * The Pixel's own snippet only fires PageView on a full page load. Pages here
 * change in the browser without one, so this sends a PageView on every later
 * route change. (GA4 counts these itself through its history-change tracking.)
 * Rendered inside <Suspense> because it reads the query string.
 */
export function PixelPageViews() {
  const pathname = usePathname();
  const search = useSearchParams()?.toString();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; } // the snippet already sent this one
    window.fbq?.("track", "PageView");
  }, [pathname, search]);

  return null;
}

/**
 * Fires one standard Pixel event when the page it sits on opens — e.g.
 * <PixelEvent name="InitiateCheckout" /> on checkout. The ref keeps React's
 * dev double-mount from sending it twice.
 */
export function PixelEvent({ name, params }: { name: string; params?: Record<string, unknown> }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    if (params) window.fbq?.("track", name, params);
    else window.fbq?.("track", name);
  }, [name, params]);
  return null;
}
