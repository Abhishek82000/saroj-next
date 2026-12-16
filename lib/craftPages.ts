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

const PRINT = "https://saroj-textile-store.b-cdn.net/products/";

export interface CraftSeo {
  /** The page's name: H1, breadcrumb, link text. */
  title: string;
  /** <title> (the layout adds " · Saroj Textile"), used unless the admin typed a title of their own. */
  seoTitle: string;
  /** Meta description, used unless the admin filled page_meta_desc. ~155 characters. */
  description: string;
  keywords: string;
  /** What the page is about, for the WebPage node's `about`. */
  about: string;
  /** Share / primary image: one of the print photos (1200×1600). */
  image: string;
  imageAlt: string;
  /** One line for the "more handmade pieces" links. */
  blurb: string;
}

/** Search and share copy for each landing page — written from the page's own text. */
export const CRAFT_SEO: Record<CraftSlug, CraftSeo> = {
  "handmade-tissue-boxes": {
    title: "Handmade Tissue Boxes",
    seoTitle: "Handmade Tissue Boxes – Fabric-Covered, Bulk & Custom",
    description: "Handmade tissue boxes crafted from hard cardboard and wrapped in elegant traditional print fabric. Wholesale orders with 100% customisation — Jaipur.",
    keywords: "handmade tissue boxes, fabric tissue box, fabric covered tissue box, decorative tissue box, wholesale tissue boxes, custom tissue box, tissue box for car, Jaipur handicraft",
    about: "Fabric-covered handmade tissue boxes",
    image: PRINT + "1796001739354-p1mhax3b.webp",
    imageAlt: "Lemon slice print cotton fabric used for handmade tissue boxes",
    blurb: "Everyday functionality with creativity, in fabric-wrapped cardboard.",
  },
  "handmade-desk-organisers": {
    title: "Handmade Desk Organisers",
    seoTitle: "Handmade Desk Organisers – Fabric-Covered, Bulk & Custom",
    description: "Handmade desk organisers wrapped in hand-printed textiles for stationery, pens and notebooks. Ideal for corporate gifting — custom bulk orders from Jaipur.",
    keywords: "handmade desk organiser, fabric desk organiser, pen stand, stationery organiser, corporate gifting desk organiser, wholesale desk organisers, custom desk organiser, Jaipur handicraft",
    about: "Fabric-covered handmade desk organisers",
    image: PRINT + "1796001869614-thn7oflm.webp",
    imageAlt: "Indigo floral buti print cotton fabric used for handmade desk organisers",
    blurb: "Traditional Indian textile techniques with practical contemporary design.",
  },
  "handmade-decorative-trays": {
    title: "Handmade Decorative Trays",
    seoTitle: "Handmade Decorative Trays – Fabric-Covered, Wholesale",
    description: "Fabric-covered handmade decorative trays for home organisation, displays, gifting and retail. Wholesale orders with 100% customisation of colour and design.",
    keywords: "handmade decorative trays, fabric covered trays, decorative wall trays, cardboard trays, wholesale decorative trays, gifting trays, home decor trays, Jaipur handicraft",
    about: "Fabric-covered handmade decorative trays",
    image: PRINT + "1796001946397-qgbistb9.webp",
    imageAlt: "Mustard motif print cotton fabric used for handmade decorative trays",
    blurb: "Practical utility with attractive designs, chosen with 30 years in textiles.",
  },
  "handmade-wall-hangings": {
    title: "Handmade Wall Hangings",
    seoTitle: "Handmade Wall Hangings – Fabric Wall Decor, Custom Orders",
    description: "Unique handmade wall hangings crafted with beautiful fabrics and patterns for every corner of your home. A thoughtful gift — 100% customisation available.",
    keywords: "handmade wall hangings, fabric wall hanging, wall decor, handmade wall decor, housewarming gift, wedding gift, custom wall hanging, wholesale wall hangings, Jaipur handicraft",
    about: "Handmade fabric wall hangings",
    image: PRINT + "1796002114203-ordsjxar.webp",
    imageAlt: "Red circles print cotton fabric used for handmade wall hangings",
    blurb: "Colour, creativity and handmade charm for every wall of your home.",
  },
  "handmade-jewellery-boxes-organisers": {
    title: "Handmade Jewellery Boxes/Organisers",
    seoTitle: "Handmade Jewellery Boxes & Organisers – Custom, Bulk",
    description: "Handmade jewellery boxes with paper-based structures covered in traditional print fabrics — for earrings, rings and accessories. Custom bulk orders welcome.",
    keywords: "handmade jewellery box, jewellery organiser, fabric jewellery box, earring organiser, ring box, wholesale jewellery boxes, custom jewellery box, Jaipur handicraft",
    about: "Fabric-covered handmade jewellery boxes and organisers",
    image: PRINT + "1796001260419-mfyfkbiz.webp",
    imageAlt: "Multicolour ikat print cotton fabric used for handmade jewellery boxes",
    blurb: "A beautiful place for your earrings, rings and small accessories.",
  },
};
