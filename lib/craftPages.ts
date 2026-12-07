import { site } from "./site";
import { fixImages } from "./img";
import { adminMeta, type AdminMeta } from "./page-meta";
import { apiFetch } from "./api";
import type { PageDataApiResponse } from "./types";

/**
 * The handmade product landing pages. Their copy and layout live in this app
 * (components/craft/*); the admin's ar_pages row only supplies the meta tags
 * and the page_show_category switch for the handicraft rail.
 */
export const CRAFT_SLUGS = [
  "handmade-tissue-boxes",
  "handmade-desk-organisers",
  "handmade-decorative-trays",
  "handmade-wall-hangings",
  "handmade-jewellery-boxes-organisers",
] as const;

export type CraftSlug = (typeof CRAFT_SLUGS)[number];

export const isCraftSlug = (slug: string): slug is CraftSlug =>
  (CRAFT_SLUGS as readonly string[]).includes(slug);

export interface CraftPageData {
  /** page_name from the admin; null when the API couldn't be reached. */
  name: string | null;
  meta: AdminMeta | null;
  /** page_show_category === 1 — show the handicraft rail. */
  showCategory: boolean;
}

const EMPTY: CraftPageData = { name: null, meta: null, showCategory: false };

/**
 * GET /api/page-data/<slug> for a handmade landing page. Never throws and
 * never 404s the page: the copy is local, so an API outage only drops the
 * admin's meta tags and the handicraft rail.
 */
export async function getCraftPageData(slug: CraftSlug): Promise<CraftPageData> {
  try {
    const res = await apiFetch(`${site.api}/api/page-data/${encodeURIComponent(slug)}`, { next: { revalidate: 300 } });
    if (!res.ok) return EMPTY;
    const json: PageDataApiResponse = fixImages(await res.json());
    if (json.status !== "success" || !json.data) return EMPTY;
    const d = json.data;

    const img = d.page_header_image?.trim();
    const image = !img ? null
      : /^https?:\/\//.test(img) ? img
      : json.imgUrl ? `${json.imgUrl.replace(/\/$/, "")}/${img.replace(/^\//, "")}` : null;

    return {
      name: d.page_name || null,
      meta: adminMeta(d.page_meta_title, d.page_meta_desc, d.page_meta_keyword, image),
      showCategory: Number(d.page_show_category) === 1,
    };
  } catch {
    return EMPTY;
  }
}
