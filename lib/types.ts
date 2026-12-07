export type Kind = "craft" | "fabric";
export type Stock = "in" | "low" | "out";

export interface Craft {
  key: string;
  name: string;
  hindi: string;
  lane: string;
  image: string;
}

export interface Product {
  /** The live API's numeric product id, when the piece came from the API (cart and wishlist calls need it). */
  productId?: number;
  slug: string;
  name: string;
  /** Short name for breadcrumbs and the sticky bar. */
  short: string;
  kind: Kind;
  craft: string;
  material: string;
  /** Price for one `unit`. */
  price: number;
  /** Struck-through list price. 0 when there is no reduction. */
  mrp: number;
  unit: string;
  stock: Stock;
  images: { src: string; note: string }[];
  /** Sort weights: how new it is, and how many have gone out. */
  fresh: number;
  sold: number;
  hindi?: string;
  /** Fabric is cut, so it carries a length range instead of a quantity. */
  cut?: { min: number; max: number; step: number; wholesale: number };
  description?: string;
  specs?: { label: string; value: string; note: string }[];
  /** Slugs shown in the "people also bought" rail. */
  alsoBought?: string[];
  /** Present only when the product came from the Laravel API. */
  live?: LiveProduct;
  /** The live API's own merchandising tag ("New", "Trending", ...), when it has one. */
  label?: string;
  /** Trade terms for this piece. Absent when the wholesale feed gave none. */
  wholesale?: WholesaleRate;
  /** product_shipping_free = 1: the card flags it as shipping free. */
  shippingFree?: boolean;
}

export interface CartLine {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  qty: number;
  step: number;
  href?: string;
  /** The smallest quantity the line may be cut down to (1 when absent). */
  minQty?: number;
  /** Stock on hand (product_stock, or the variation's) — the most the line may hold. Absent when unknown. */
  maxQty?: number;
  /** The live API's product id — what POST /api/cart/add needs. Absent on static-catalogue pieces. */
  productId?: number;
  /** The chosen variation, for a variable product. */
  variationId?: number | null;
  /** The server's id for this line (logged-in accounts only) — what update/remove address. */
  cartId?: number;
  /** product_shipping_free = 1: ships free and its weight isn't counted towards shipping. From POST /api/cart/price. */
  shippingFree?: boolean;
}

/* ============================================================
   Live storefront — the shapes ProductApiDetailController returns.
   The static catalogue above still drives the marketing pages; these
   describe a product that came out of the Laravel API instead.
   ============================================================ */

export interface PriceBlock {
  mrp: number;
  selling: number;
  /** Whole percent, already rounded server-side. */
  discount: number;
  currency: string;
  /** Wholesale quotes are pre-GST. */
  gst_extra: boolean;
}

/** How the buy box behaves, decided in PHP so React never re-derives it. */
export interface CutBlock {
  mode: "length" | "quantity" | "enquiry";
  min: number;
  max: number;
  step: number;
  unit: string;
  lgap: number;
}

export interface VariantTerm {
  id: number;
  name: string;
  /** A hex or colour name for swatch attributes. */
  value: string | null;
  image: string | null;
}

export interface VariantGroup {
  index: number;
  attribute: string;
  /** 1 = colour swatch, 3 = text size, anything else = image swatch. */
  type: number;
  default: string | null;
  terms: VariantTerm[];
}

export interface ReviewItem {
  id: number;
  rating: number;
  title: string | null;
  body: string;
  image: string | null;
  created: string | null;
  ago: string | null;
}

export interface ReviewSummary {
  average: number;
  total: number;
  buckets: Record<string, number>;
  items: ReviewItem[];
}

export interface Coupon { code: string; description: string; valid_to: string }
export interface Promo { code: string; description: string; seconds_remaining: number }
export interface Faq { title: string; html: string }

/** Everything about an API product that doesn't fit the static `Product` shape. */
export interface LiveProduct {
  id: number;
  sku: string | null;
  label: string | null;
  /** "Selling fast — N people have this in their carts". */
  inCarts: number;
  /** 0 simple, 1 variable. */
  type: number;
  /** 1 by the meter, 3 variant picker, 4 enquiry only. */
  styleType: number;
  /** product_is_handicraft = 1. */
  isHandicraft?: boolean;
  stock: number;
  /** product_shipping_free = 1: retail orders of it ship free. */
  shippingFree?: boolean;
  rating: number;
  reviewCount: number;
  price: PriceBlock;
  cut: CutBlock;
  descriptionHtml: string | null;
  shortDescription: string | null;
  tabs: { name: string; html: string }[];
  defaultVariationId: number | null;
  wholesale: {
    available: boolean;
    minQty: number;
    sellingPrice: number;
    isCurrent: boolean;
    lFoldNote: boolean;
  };
  meta: { title: string; description: string; keywords: string | null };
}

export interface CategoryRail {
  id: number;
  name: string;
  slug: string;
  products: Product[];
}

export interface ProductDetail {
  mode: "retail" | "wholesale";
  /** Mapped into the shape the existing UI components already accept. */
  product: Product;
  live: LiveProduct;
  variants: VariantGroup[];
  promo: Promo | null;
  coupons: Coupon[];
  reviews: ReviewSummary;
  faqs: Faq[];
  related: Product[];
  recentlyViewed: Product[];
  recentlyViewedIds: number[];
  categoryRails: CategoryRail[];
  /** Handicraft categories (cat_type 1) for the strip at the foot of the page. */
  handicraftCategories: { id: number; name: string; slug: string; image: string }[];
  /** The product's own category, parent first (e.g. Handmade Box → Magnetic Flap Rigid Box),
      for the breadcrumb; [] when unknown. */
  categoryTrail: { name: string; slug: string }[];
  isFavorite: boolean;
  /** Wholesale carts are gated behind a login, as in the Blade. */
  requiresLogin: boolean;
  shipping: {
    estimate: string;
    free_shipping_above: number | null;
    minimum: string | null;
  };
}

/* ---------- storefront API shapes (home, nav, blog, wholesale, ...) ---------- */

export interface WholesaleRate {
  price: number;
  /** Struck-through list price. 0 when there is no reduction. */
  mrp: number;
  /** Smallest quantity a wholesale order line may hold, in `unit`s. */
  minQty: number;
}

export interface HomeApiProduct {
  id: number;
  name: string;
  slug: string;
  price: string;
  selling_price: string;
  image: string;
  image_alt: string | null;
  moq: number;
  stock: number;
  inventory: number;
  type: number;
  label: string;
  rating: string;
  review_count: number;
  style_type: number;
  gallery: string[];
  /** ProductResource's product_shipping_free (1 = ships free). */
  shipping?: boolean | number | string | null;
}

export interface HomeTagSection {
  id: number;
  name: string;
  slug: string;
  products: HomeApiProduct[];
}

/** A `handicraft_show_home_page` entry. `cat_handi_type`: 1 = paper handicraft, 2 = quilted handicraft, 0 = neither (not shown). */
export interface HomeHandiCategory {
  cat_id: number;
  cat_name: string;
  cat_slug: string;
  cat_handi_type: number;
  /** Sent by /api/handicraft-data, sub-categories included; /api/home leaves it out. */
  image?: string | null;
}

export interface HomeCategorySection {
  cat_id: number;
  cat_name: string;
  cat_slug: string;
  products: HomeApiProduct[];
}

export interface ProductsApiTag {
  tag_id: number;
  tag_name: string;
  tag_slug: string;
}

export interface ProductsApiSaleProduct {
  product_name: string;
  product_price: string;
  product_selling_price: string;
  product_image: string;
  product_slug: string;
  product_image_cdn: string;
}

export interface ProductsApiResponse {
  success: boolean;
  data: {
    /** The listed category itself. `cat_short_desc` is editor HTML, null when unset. */
    category?: {
      id: number; name: string; slug: string; cat_short_desc?: string | null;
      /** The admin's on-page heading (cat_heading), shown as the listing's H1 instead of the name; null when unset. */
      cat_heading?: string | null;
      /** The category's long description (editor HTML), shown at the foot of its listing. */
      cat_desc?: string | null;
      /** SEO fields set in the admin; null/empty when unset. */
      cat_meta_title?: string | null;
      cat_meta_keyword?: string | null;
      cat_meta_desc?: string | null;
      /** The category's image (CDN URL), for og:image. */
      image?: string | null;
    } | null;
    /** Present instead of `category` when the listing was fetched by ?tag=<slug>. */
    tag?: { id: number; name: string; slug: string } | null;
    /** The listed category's active child categories (cat_parent = its id); empty when it has none. */
    subcategories?: CommonFeaturedCategory[];
    /** Every storefront category, for the "Product categories" sidebar list. */
    categoryList?: CommonCategoryRef[];
    tagsList?: ProductsApiTag[];
    price_range?: { min: string; max: string };
    products: HomeApiProduct[];
    /** A handful of reduced-price picks for the "Recommended" sidebar rail. */
    saleProducts?: ProductsApiSaleProduct[];
    /** The fabric categories (id, name, slug, image), for the fabric house under the list. */
    categories?: CommonFeaturedCategory[];
    /** The handicraft categories (id, name, slug, image). */
    handcategories?: CommonFeaturedCategory[];
    pagination: { current_page: number; last_page: number; total: number };
  };
}

export interface ProductDetailApiProduct {
  id: number;
  name: string;
  slug: string;
  image: string;
  meta_title: string;
  meta_description: string;
  gallery: string[];
  rating: number;
  review_count: number;
}

export interface ProductDetailApiResponse {
  success: boolean;
  data: {
    product: ProductDetailApiProduct;
    related_products: HomeApiProduct[];
  };
}

export interface HomeVideoProduct {
  product_id: number;
  product_name: string;
  product_price: string;
  product_selling_price: string;
  product_slug: string;
  product_video_cdn: string;
  /** Wholesale rates — sent in place of the two above by /api/wholesale-page-data. */
  product_wh_selling_price?: string | number | null;
  product_wh_mrp_price?: string | number | null;
}

/** One `top_slider` banner from GET /api/home. `type` 2 links a category, 3 a tag. */
export interface HomeApiSlide {
  id: number;
  name: string;
  image_web: string;
  image_mobile: string | null;
  url: string | null;
  category: { id: number; name: string; slug: string } | null;
  tag: { id: number; name: string; slug: string } | null;
}

/** A top banner as the slider draws it: desktop and phone artwork, optionally linked. */
export interface BannerSlide { id: number; alt: string; image: string; mobileImage: string; href: string | null }

export interface HomeApiResponse {
  success: boolean;
  data: {
    /** The fabric categories (id, name, slug, image) for the home page's hero. */
    categories?: CommonFeaturedCategory[];
    top_slider?: HomeApiSlide[];
    /** Small banners shown between the category rails. Same shape as top_slider. */
    middle_slider?: HomeApiSlide[];
    tag_show_home_page: HomeTagSection[];
    category_show_home_page: HomeCategorySection[];
    /** Handicraft categories for HandicraftRail — no products or image; the image comes from `handcategories`. */
    handicraft_show_home_page?: HomeHandiCategory[];
    /** Handicraft categories (id, name, slug, image) for the home page's craft house. */
    handcategories?: CommonFeaturedCategory[];
    video_products: HomeVideoProduct[];
    /** Customer reviews for the Voices wall; `content` is editor HTML. */
    testimonials?: { id: number; name: string; content: string | null; image: string | null; rating: number }[];
  };
}

export interface Reel {
  id: string;
  video: string;
  kind: "Fabric" | "Handicraft";
  name: string;
  price: number;
  mrp: number;
  unit: string;
  image: string;
  /** Catalogue slug when the piece has a page here; an outside URL otherwise. */
  slug?: string;
  /** The live API's product id — what the cart API needs. */
  productId?: number;
  href?: string;
  /** A category's film rather than a product's: links to `href`, no price or cart button. */
  category?: boolean;
}

export interface CommonCategoryRef {
  cat_id: number;
  cat_name: string;
  cat_slug: string;
}

export interface CommonMenuItem {
  id: number;
  name: string;
  order: number;
  categories: CommonCategoryRef | [];
  children: CommonMenuItem[];
}

export interface CommonFeaturedCategory {
  id: number;
  name: string;
  slug: string;
  image: string;
}

export interface CommonSettings {
  site_website_marque: string;
}

export interface CommonApiResponse {
  success: boolean;
  data: {
    settings: CommonSettings;
    menu: CommonMenuItem[];
    featured_categories: CommonFeaturedCategory[];
  };
}

export interface SaleProduct {
  name: string;
  slug: string;
  image: string;
  price: number;
  mrp: number;
}

export interface PageDataApiResponse {
  status: string;
  message: string;
  data: {
    page_id: number;
    page_name: string;
    page_url: string;
    /** null on pages this app renders with its own dedicated route instead (Contact). */
    page_content: string | null;
    page_meta_title?: string | null;
    page_meta_desc?: string | null;
    page_meta_keyword?: string | null;
    page_header_image?: string | null;
    /** 1 when the admin wants the craft bazaar (handicraft categories) shown on this page. */
    page_show_category?: number | string | null;
  } | null;
  /** The handicraft categories, raw ar_category rows (unused here: the page's rail reads /api/home's, which carry cat_handi_type). */
  handcategories?: PageDataHandCategory[];
  /** Base URL for page_header_image file names. */
  imgUrl?: string | null;
}

export interface PageDataHandCategory {
  cat_id: number;
  cat_name: string;
  cat_slug: string;
  cat_image?: string | null;
  cat_cdn_url?: string | null;
}

export interface BlogApiCategory {
  category_id: number;
  category_name: string;
  category_slug: string;
  blogs_count?: number;
}

export interface BlogApiPost {
  blog_id: number;
  blog_name: string;
  blog_slug: string;
  blog_short_description: string | null;
  blog_desc: string;
  blog_meta_desc: string | null;
  blog_meta_title?: string | null;
  blog_meta_keyword?: string | null;
  blog_image: string | null;
  blog_date: string;
  blog_featured: number;
  created_at?: string | null;
  updated_at?: string | null;
  categories?: BlogApiCategory;
}

export interface BlogsListApiResponse {
  success: boolean;
  data: {
    /** Present instead of null when the listing was fetched by ?category=<slug>. */
    category: { id: number; name: string; slug: string } | null;
    blogs: BlogApiPost[];
    pagination: { current_page: number; last_page: number; total: number };
    categories: BlogApiCategory[];
  };
}

/** One entry of a blog post's "related_products" — its own product shape,
    distinct from HomeApiProduct's field names. */

export interface BlogApiRelatedProduct {
  product_id: number;
  product_name: string;
  product_slug: string;
  product_price: string;
  product_selling_price: string;
  product_image_cdn: string;
  product_stock: number;
}

export interface BlogDetailApiResponse {
  success: boolean;
  data: {
    blog: BlogApiPost;
    related_products: BlogApiRelatedProduct[];
    /** The product categories the post is about (blog_prod_category_id), active ones only. */
    productCategory?: { cat_id: number; cat_name: string; cat_slug: string }[];
  };
}

/** POST /api/contact-process — the Contact page's message form. 201 on
    success; 422 with a field-keyed `errors` map when validation fails. */

export interface ContactProcessApiResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

export interface FaqApiPost {
  faq_id: number;
  faq_title: string;
  /** Rich-text HTML, usually just a <p> or two. */
  faq_description: string;
  faq_status: number;
  faq_featured: number;
}

export interface FaqsApiResponse {
  success: boolean;
  data: { faqs: FaqApiPost[] };
}

export interface WholesaleApiSlide {
  slider_id: number;
  slider_name: string;
  slider_image: string;
  slider_image_mobile: string | null;
  slider_url: string | null;
  slider_category: number | null;
  category: CommonCategoryRef | null;
}

export interface WholesaleApiCategory extends CommonCategoryRef {
  cat_heading: string | null;
  cat_short_desc: string | null;
  cat_cdn_url: string;
  cat_banner_cdn: string;
}

export interface WholesaleApiTestimonial {
  testimonial_id: number;
  testimonial_name: string;
  testimonial_rating: number;
  testimonial_desc: string;
  testimonial_status: number;
}

export type WholesaleApiProduct = Omit<HomeApiProduct, "price" | "selling_price" | "style_type"> & {
  price: string | null;
  selling_price: string | null;
  style_type: number | null;
};

export interface WholesalePageApiResponse {
  success: boolean;
  data: {
    top_slider: WholesaleApiSlide[];
    /** Prefix for the banners' image filenames. */
    slider_image: string;
    category_high: WholesaleApiCategory[];
    category_rayon: WholesaleApiCategory[];
    category_list: WholesaleApiCategory[];
    testimonials: WholesaleApiTestimonial[];
    category_show_home_page: { cat_id: number; cat_name: string; cat_slug: string; products: WholesaleApiProduct[] }[];
    /** Small banners between the category rails — the same shape as /api/home's. */
    middle_slider?: HomeApiSlide[];
    /** Wholesale pieces on film, priced at wholesale — the same shape as /api/home's video_products. */
    video_products?: HomeVideoProduct[];
    /** Tag rails ("New Arrivals", "Best Seller", ...) — being added on the backend
        and not live yet, so the key and field names are a best guess covering
        both the /api/home shape and the raw tag_* columns. */
    tag_show_home_page?: {
      id?: number; name?: string; slug?: string;
      tag_id?: number; tag_name?: string; tag_slug?: string;
      products?: WholesaleApiProduct[];
    }[];
  };
}
