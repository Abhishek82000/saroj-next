import { CraftMore, CraftRail, CraftCrumb, CraftEnquiry, CraftGallery, FABRIC, REF_PHOTOS, WaButton, fab, type CraftPageProps } from "./shared";

const PRODUCT = "handmade decorative trays";

const USES = ["Home organisation", "Decorative displays", "Gift-giving", "Retail collections"];

const BUYERS = [
  "Home décor and lifestyle stores",
  "Gift shops and corporate gifting businesses",
  "Retailers and resellers",
  "Interior designers and décor consultants",
  "Wholesalers and distributors",
  "Event planners and gifting companies",
];

const STEPS = ["Request product images", "Discuss customisation", "Enquire about wholesale pricing", "Place your bulk order"];

/** /handmade-decorative-trays — a tabletop seen from above: nested fabric trays, the buyers laid out inside a rim. */
export default function DecorativeTraysPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp ctr">
      {/* ================= HERO — nested trays, top-down ================= */}
      <section className="ctr-hero">
        <div className="ctr-hero__in">
          <div className="ctr-hero__copy">
            <CraftCrumb name={name} />
            <p className="cp-kicker cp-kicker--ink">The Beauty of Fabric-Covered Trays</p>
            <h1 className="ctr-hero__title">Handmade Decorative <em>Trays</em></h1>
            <p className="ctr-hero__lede">
              Aren’t you tired of those regular show pieces and photo frames giving your wall those same old vibes? We have launched premium-quality decorative wall trays to elevate your walls’ feel.
            </p>
            <div className="ctr-hero__cta">
              <WaButton product={PRODUCT} className="cp-wa--terracotta" />
              <a className="cp-ghost cp-ghost--ink" href="#wholesale">For wholesale buyers</a>
            </div>
          </div>

          <div className="ctr-stack" aria-hidden="true">
            <span className="ctr-tray ctr-tray--lg" style={fab(FABRIC.ajrakh)}><span className="ctr-tray__floor" /></span>
            <span className="ctr-tray ctr-tray--md" style={fab(FABRIC.garden)}><span className="ctr-tray__floor" /></span>
            <span className="ctr-tray ctr-tray--sm" style={fab(FABRIC.jugal)}><span className="ctr-tray__floor" /></span>
          </div>
        </div>
      </section>

      {/* ================= PRACTICAL UTILITY ================= */}
      <section className="ctr-utility">
        <div className="ctr-utility__in">
          <p className="ctr-utility__lead">
            Fabric-covered cardboard trays are designed to provide a decorative touch to everyday organisation by combining <em>practical utility with attractive designs.</em>
          </p>
        </div>
      </section>

      {/* ================= DESIGN REFERENCES ================= */}
      <CraftGallery photos={REF_PHOTOS.trays} title={<>Trays in <em>every shape</em></>}>
        <p className="cp-prose">Hexagons, ovals, scalloped rounds and nested sets: a few designs to start from. Every tray is made to order in the fabric you choose.</p>
      </CraftGallery>

      {/* ================= 30 YEARS ================= */}
      <section className="ctr-years">
        <div className="ctr-years__in">
          <div className="ctr-years__num" aria-hidden="true">30</div>
          <div className="ctr-years__copy">
            <p className="cp-kicker cp-kicker--ink">Years of experience in textiles</p>
            <p className="cp-prose">
              Our artisans bring charm to simple cardboard trays by covering them with the right fabric. We bring out our 30 years of experience in textiles to choose the right fabric that brings colour, texture and styles to your space.
            </p>
            <p className="cp-prose">We have crafted these trays in different patterns, colours and styles that are perfect for</p>
            <ul className="ctr-uses">
              {USES.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= IDEAL FOR WHOLESALE BUYERS — laid out in a tray ================= */}
      <section className="ctr-buyers" id="wholesale">
        <div className="ctr-buyers__in">
          <header className="ctr-buyers__head">
            <h2 className="cp-h2">Ideal for <em>Wholesale Buyers</em></h2>
            <p className="cp-prose">Our fabric-covered cardboard trays are suitable for:</p>
          </header>
          <ol className="ctr-rim">
            {BUYERS.map((b, i) => (
              <li key={b}>
                <span className="ctr-rim__no">{String(i + 1).padStart(2, "0")}</span>
                <span>{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= WHOLESALE ORDERS MADE EASY ================= */}
      <section className="ctr-easy">
        <div className="ctr-easy__in">
          <h2 className="cp-h2">Wholesale Orders <em>Made Easy</em></h2>
          <p className="cp-prose ctr-easy__text">
            If you are a bulk buyer, reseller or someone looking to source products for your own store, we are there for you. We are available for 100% customisation of colour, pattern, designs and quality to meet your requirements.
          </p>
          <ol className="ctr-steps">
            {STEPS.map((s, i) => (
              <li key={s}><span className="ctr-steps__dot">{i + 1}</span>{s}</li>
            ))}
          </ol>
        </div>
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="terracotta" kicker="Bulk & custom orders" title={<>Connect directly on <em>WhatsApp</em></>}>
        <p>Request product images, discuss customisation, enquire about wholesale pricing, and place your bulk order.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
