import Link from "next/link";
import Icon from "@/components/ui/Icon";
import CraftHouse from "@/components/home/CraftHouse";
import { site } from "@/lib/site";
import type { CommonFeaturedCategory } from "@/lib/types";

const CDN = "https://saroj-textile-store.b-cdn.net/category/";

/** The house's own print fabrics (category photographs), used as the "cloth" wrapped round the CSS-built products. */
export const FABRIC = {
  ajrakh: CDN + "17934477967332.webp",
  jaipur: CDN + "17934407095820.webp",
  kalamkari: CDN + "17934469044951.webp",
  garden: CDN + "17934447436525.webp",
  jugal: CDN + "17934453928552.webp",
  paisley: CDN + "17934465371734.webp",
} as const;

/** `style` for an element wrapped in one of the fabrics. */
export const fab = (src: string, pos = "center"): React.CSSProperties => ({
  backgroundImage: `url(${src})`,
  backgroundSize: "cover",
  backgroundPosition: pos,
});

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

/** The home page's craft bazaar, when the admin switched it on for this page. */
export function CraftBazaar({ show, categories }: { show: boolean; categories: CommonFeaturedCategory[] }) {
  if (!show || categories.length === 0) return null;
  return <div id="crafts" className="cp-bazaar"><CraftHouse categories={categories} /></div>;
}

export interface CraftPageProps {
  /** The admin's page_name, or the page's own fallback. */
  name: string;
  showCategory: boolean;
  categories: CommonFeaturedCategory[];
}
