import { Fragment } from "react";
import Hero from "@/components/home/Hero";
import MidBanners from "@/components/home/MidBanners";
import CraftHouse from "@/components/home/CraftHouse";
import CraftRoll from "@/components/home/CraftRoll";
import WaysToBuy from "@/components/home/WaysToBuy";
import OffersSlider from "@/components/home/OffersSlider";
import { getOffersFeed, offerSlides } from "@/lib/offers";
import Shelf from "@/components/home/Shelf";
import VideoBanner from "@/components/home/VideoBanner";
import Reels from "@/components/home/Reels";
import Voices from "@/components/home/Voices";
import Bulk from "@/components/home/Bulk";
import Journal from "@/components/home/Journal";
import Rail from "@/components/product/Rail";
import HandicraftRail from "@/components/product/HandicraftRail";
import JsonLd from "@/components/seo/JsonLd";
import { getBlogList } from "@/lib/blogs";
import { apiProductToProduct, buildReels, loadHomeData } from "@/lib/home";
import { getFeaturedCategories } from "@/lib/nav";
import { breadcrumbLd, graph, itemListLd } from "@/lib/seo";
import { WHOLESALE_HOME } from "@/lib/wholesale";
import type { WholesalePage } from "@/lib/wholesalePage";

/**
 * The home page's sections. `/` and `/wholesale-fabric` are the same page:
 * the wholesale one takes its banners and category rails from the wholesale
 * feed (see getWholesalePage) and everything else from the retail one, and
 * because it is in wholesale mode its cards carry no add-to-cart.
 */
export default async function HomeSections({ wholesale }: { wholesale?: WholesalePage | null }) {
  const homeData = await loadHomeData();
  const tagSections = homeData.tagSections;
  const apiReels = buildReels(homeData);
  const featuredCategories = await getFeaturedCategories();
  const { posts: journalPosts } = await getBlogList();
  const isWholesale = wholesale !== undefined;
  const hasBanner = !isWholesale && homeData.slides.length > 0;
  /* Live coupons, cart-milestone steps and free shipping (GET /api/offers) — a retail offer. */
  const feed = isWholesale ? null : await getOffersFeed();
  const offers = feed ? offerSlides(feed) : [];

  /* Category rails: the wholesale feed's own in wholesale, the storefront's otherwise. */
  const categoryRails = isWholesale && wholesale?.rails.length
    ? wholesale.rails.map((r) => ({ id: r.id, slug: r.slug, name: r.name, items: r.items }))
    : homeData.categorySections.map((c) => ({ id: c.cat_id, slug: c.cat_slug, name: c.cat_name, items: c.products.map(apiProductToProduct) }));

  return (
    <main id="main">
      {/* `top_slider` banners, in the same small-card slider as the mid-page ones. */}
      {hasBanner && <MidBanners slides={homeData.slides} top />}
      {/* Under a banner the plates are off the first screen on a phone: preloading them
          at high priority only slows the banner, which is the page's largest paint. */}
      <Hero categories={homeData.categories} priority={!hasBanner} />
      <CraftRoll />
      {tagSections.map((tag) => (
        <Rail
            key={tag.id}
            id={tag.slug}
            eyebrow="Off the kiln and off the loom"
            heading={tag.name}
            items={tag.products.map(apiProductToProduct)}
          />
      ))}
      {/* The handicraft categories, then the handicraft rails — retail only. */}
      {!isWholesale && <CraftHouse categories={homeData.handCategories} />}
      {/* Paper and quilted handicraft categories, one screen tall; each opens its category page. */}
      
      <Reels items={apiReels} />
      <Shelf categories={featuredCategories} />
      {categoryRails.map((cat, n) => (
        <Fragment key={cat.id}>
          <Rail id={cat.slug} eyebrow="Off the kiln and off the loom" heading={cat.name} items={cat.items} />
          {/* `middle_slider` banners after the second category rail (or the only one, if there's just one). */}
          {n === Math.min(1, categoryRails.length - 1) && <MidBanners slides={homeData.midSlides} />}
        </Fragment>
      ))}
      <HandicraftRail cats={homeData.handicraftCats} />
      <VideoBanner />
      
      {/* `top_slider` banners — their own section under the hero, retail only. */}
         
      {offers.length > 1 && <OffersSlider slides={offers} />}
      <Bulk />
      <Voices items={homeData.voices} />
      {/* Wholesale + handicraft, each with its way in — retail only, wholesale is already inside. */}
      {!isWholesale && <WaysToBuy />}
      
      <Journal posts={journalPosts} />

      <JsonLd data={graph([
        breadcrumbLd(isWholesale
          ? [{ name: "Home", path: "/" }, { name: "Wholesale", path: WHOLESALE_HOME }]
          : [{ name: "Home", path: "/" }]),
        itemListLd((tagSections[0]?.products ?? []).slice(0, 8).map(apiProductToProduct), "/"),
      ])} />
    </main>
  );
}
