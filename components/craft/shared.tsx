import Link from "next/link";
import Icon from "@/components/ui/Icon";
import HandicraftRail from "@/components/product/HandicraftRail";
import { site } from "@/lib/site";
import type { HandiCat } from "@/lib/home";
import { CRAFT_SEO, CRAFT_SLUGS, type CraftSlug } from "@/lib/craftPages";
import type { RefPhoto } from "./prints";
import { RefImg } from "./RefImg";
import { PRINTS as PRINT_LIST } from "./prints";

export { PRINTS, REF_PHOTOS, type Print, type RefPhoto } from "./prints";
export { RefImg } from "./RefImg";

/** A WhatsApp chat with the enquiry already typed. */
export const waLink = (product: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}, I'd like to enquire about your ${product}.`)}`;

export function CraftCrumb({ name, className = "" }: { name: string; className?: string }) {
  return (
    <nav className={`cp-crumb ${className}`.trim()} aria-label="Breadcrumb">
      <Link href="/">Home</Link><span aria-hidden="true">/</span>
      <Link href="/handicraft">Handicraft</Link><span aria-hidden="true">/</span>
      <span aria-current="page">{name}</span>
    </nav>
  );
}

export function WaButton({ product, label = "Enquire on WhatsApp", className = "" }: { product: string; label?: string; className?: string }) {
  return (
    <a className={`cp-wa ${className}`.trim()} href={waLink(product)} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" size={17} fill="currentColor" strokeWidth={0} />
      {label}
    </a>
  );
}

/** The closing enquiry band every page ends its own copy with. */
export function CraftEnquiry({ product, tone, kicker, title, children }: {
  product: string; tone: string; kicker: string; title: React.ReactNode; children: React.ReactNode;
}) {
  return (
    <section className={`cp-enq cp-enq--${tone}`}>
      <div className="cp-enq__in">
        <p className="cp-kicker">{kicker}</p>
        <h2 className="cp-enq__title">{title}</h2>
        <div className="cp-enq__text">{children}</div>
        <div className="cp-enq__cta">
          <WaButton product={product} />
          <a className="cp-enq__tel" href={`tel:${site.phoneRaw}`}>
            <Icon name="phone" size={15} />{site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

/** The handicraft rail (paper and quilted lanes), when the admin switched it on for this page. */
export function CraftRail({ show, cats }: { show: boolean; cats: HandiCat[] }) {
  if (!show || cats.length === 0) return null;
  return <div className="cp-rail"><HandicraftRail cats={cats} id="bazaar" /></div>;
}


/** A hero’s picture: one large reference photo, with a second smaller one overlapping its corner. */
export function HeroPhotos({ main, alt, className = "" }: { main: RefPhoto; alt?: RefPhoto; className?: string }) {
  const wide = main.w > main.h;
  return (
    <div className={`cp-hero-ph${wide ? " cp-hero-ph--wide" : ""} ${className}`.trim()}>
      <RefImg p={main} eager className="cp-hero-ph__main" />
      {alt && <RefImg p={alt} eager className="cp-hero-ph__alt" />}
    </div>
  );
}

/**
 * The prints a piece can be made in: a reference photo of the made piece beside the shop’s print
 * fabrics (real fabric photographs, cropped into the cloth), and a WhatsApp button for the enquiry.
 */
export function PrintRange({ photo, product, kicker, title, children }: {
  photo: RefPhoto;
  product: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="cp-prints">
      <div className="cp-prints__in">
        <div className="cp-prints__photo">
          <RefImg p={photo} />
        </div>
        <div className="cp-prints__copy">
          <p className="cp-kicker cp-kicker--ink">{kicker}</p>
          <h2 className="cp-h2">{title}</h2>
          {children}
          <ul className="cp-prints__grid">
            {PRINT_LIST.map((p) => (
              <li key={p.id}>
                <span className="cp-prints__sw">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={`${p.alt} for ${product}`} width={1200} height={1600} loading="lazy" decoding="async" />
                </span>
                <span className="cp-prints__name">{p.name}</span>
              </li>
            ))}
          </ul>
          <p className="cp-prints__note">{PRINT_LIST.length} prints shown, with many more on request</p>
          <WaButton product={product} label="Ask about a print" />
        </div>
      </div>
    </section>
  );
}

/** A section of design-reference photos for a handmade page. */
export function CraftGallery({ photos, kicker = "Design references", title, children, wide = false }: {
  photos: RefPhoto[];
  kicker?: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  /** Landscape photos: fewer, wider tiles. */
  wide?: boolean;
}) {
  return (
    <section className={`cp-gallery${photos.length <= 2 ? " cp-gallery--split" : ""}`}>
      <div className="cp-gallery__in">
        <header className="cp-gallery__head">
          <p className="cp-kicker cp-kicker--ink">{kicker}</p>
          <h2 className="cp-h2">{title}</h2>
          {children}
        </header>
        <ul className={`cp-gallery__grid${wide ? " cp-gallery__grid--wide" : ""}`}>
          {photos.map((p) => (
            <li key={p.id}><RefImg p={p} /></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Links on to the other handmade pages — keyword anchors, one print photo each. */
export function CraftMore({ slug }: { slug: CraftSlug }) {
  const others = CRAFT_SLUGS.filter((s) => s !== slug);
  return (
    <section className="cp-more" aria-labelledby="cp-more-title">
      <div className="cp-more__in">
        <header className="cp-more__head">
          <p className="cp-kicker cp-kicker--ink">Handcrafted in Jaipur</p>
          <h2 className="cp-h2" id="cp-more-title">More <em>handmade pieces</em></h2>
        </header>
        <ul className="cp-more__list">
          {others.map((s) => {
            const seo = CRAFT_SEO[s];
            return (
              <li key={s}>
                <Link href={`/${s}`} className="cp-more__card">
                  <span className="cp-more__ph">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={seo.image} alt={seo.imageAlt} width={1200} height={1600} loading="lazy" decoding="async" />
                  </span>
                  <span className="cp-more__body">
                    <h3 className="cp-more__title">{seo.title}</h3>
                    <span className="cp-more__blurb">{seo.blurb}</span>
                    <span className="cp-more__go">Explore <Icon name="right" size={14} /></span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export interface CraftPageProps {
  slug: CraftSlug;
  /** The admin's page_name, or the page's own fallback. */
  name: string;
  showCategory: boolean;
  /** The handicraft categories for HandicraftRail (empty unless showCategory). */
  handiCats: HandiCat[];
}
