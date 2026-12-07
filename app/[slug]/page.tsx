import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/seo/JsonLd";
import { getStaticPage } from "@/lib/pages";
import { site } from "@/lib/site";
import { breadcrumbLd, graph, organizationLd, webPageLd } from "@/lib/seo";
import { withAdminMeta } from "@/lib/page-meta";
import { CRAFT_SEO, CRAFT_SLUGS, getCraftPageData, isCraftSlug, type CraftPageData, type CraftSlug } from "@/lib/craftPages";
import { CRAFT_PAGES } from "@/components/craft";
import { getHomeData } from "@/lib/home";

type Params = Promise<{ slug: string }>;

/** The print photos the handmade pages share are 1200×1600 portraits. */
const PRINT_SIZE = { width: 1200, height: 1600 };

/**
 * A handmade page's admin meta, minus a title that only repeats the page name
 * (the admin's default): the page's keyword-rich title is used instead. A title
 * the admin actually wrote, and any description or keywords, still win.
 */
const craftAdminMeta = (data: CraftPageData) =>
  data.meta && data.meta.title && data.meta.title === data.name ? { ...data.meta, title: "" } : data.meta;

const craftMetadata = async (slug: CraftSlug): Promise<Metadata> => {
  const seo = CRAFT_SEO[slug];
  const data = await getCraftPageData(slug);
  return withAdminMeta({
    title: seo.seoTitle,
    description: seo.description,
    keywords: seo.keywords,
    path: `/${slug}`,
    image: seo.image,
    imageAlt: seo.imageAlt,
    imageSize: PRINT_SIZE,
  }, craftAdminMeta(data));
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;

  if (isCraftSlug(slug)) return craftMetadata(slug);

  const page = await getStaticPage(slug);
  if (!page) return {};

  return withAdminMeta({
    title: page.name,
    description: `${page.name} — ${site.name}, ${site.address.city}.`,
    path: `/${slug}`,
  }, page.meta);
}

/**
 * Any static content page the storefront edits itself — Privacy Policy,
 * Terms, Return Policy — e.g. /privacy-policy. This app supplies the shell
 * (nav, breadcrumb, footer); GET /api/page-data/<slug> supplies the title
 * and the page's own rich-text HTML for everything in between. 404s when
 * the slug isn't a real page there, so this never swallows a typo'd route.
 */
export default async function StaticPage({ params }: { params: Params }) {
  const { slug } = await params;

  /* The handmade landing pages (/handmade-tissue-boxes …) have their own
     layouts in components/craft; the admin row only drives meta and whether
     the handicraft rail shows (page_show_category). */
  if (isCraftSlug(slug)) {
    const Page = CRAFT_PAGES[slug];
    const seo = CRAFT_SEO[slug];
    const data = await getCraftPageData(slug);
    const name = data.name || seo.title;
    const path = `/${slug}`;
    const related = CRAFT_SLUGS.filter((s) => s !== slug).map((s) => ({ name: CRAFT_SEO[s].title, path: `/${s}` }));
    /* The rail's lanes need cat_handi_type, which only /api/home carries (as on /shop). */
    const handiCats = data.showCategory ? (await getHomeData()).handicraftCats : [];
    return (
      <>
        <Page slug={slug} name={name} showCategory={data.showCategory} handiCats={handiCats} />
        <JsonLd data={graph([
          webPageLd({
            name, description: data.meta?.description || seo.description, path, about: seo.about,
            image: seo.image, imageAlt: seo.imageAlt, imageSize: PRINT_SIZE, related,
          }),
          breadcrumbLd([{ name: "Home", path: "/" }, { name: "Handicraft", path: "/handicraft" }, { name, path }]),
          organizationLd(),
        ])} />
      </>
    );
  }

  const page = await getStaticPage(slug);
  if (!page) notFound();

  return (
    <main id="main">
      <div className="st-plp__head">
        <div className="st-wrap">
          <nav className="st-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <span>{page.name}</span>
          </nav>
          <span className="st-eyebrow" style={{ marginTop: ".9rem" }}>Good to know</span>
          <h1>{page.name}</h1>
        </div>
      </div>

      <div className="st-wrap">
        <div className="st-static__grid">
          {/* The storefront's own editor output — sanitised on their end, not ours. */}
          <article className="st-richtext st-static__card" dangerouslySetInnerHTML={{ __html: page.html }} />

          <aside className="st-static__help">
            <Icon name="help" size={22} strokeWidth={1.6} />
            <h2>Still have a question?</h2>
            <p>Someone at the Saroj Textile reads every message — usually answered the same day.</p>
            <a className="st-btn st-btn--solid" href={`https://wa.me/${site.whatsapp}`}>
              <Icon name="whatsapp" size={15} fill="currentColor" />WhatsApp us
            </a>
            <a className="st-static__tel" href={`tel:${site.phoneRaw}`}>{site.phone}</a>
          </aside>
        </div>
      </div>

      <JsonLd data={graph([
        breadcrumbLd([{ name: "Home", path: "/" }, { name: page.name, path: `/${slug}` }]),
      ])} />
    </main>
  );
}
