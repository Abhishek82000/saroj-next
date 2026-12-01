import { redirect } from "next/navigation";

/**
 * Every 404 — an unmatched URL, or a page calling notFound() (a missing
 * product, blog post, etc.) — sends the visitor to the home page instead of
 * showing an error screen. Served as a 307; when the response is already
 * streaming, Next falls back to a client-side redirect via a meta tag.
 */
export default function NotFound() {
  redirect("/");
}
