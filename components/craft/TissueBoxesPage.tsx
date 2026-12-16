import { CraftMore, CraftRail, CraftCrumb, CraftEnquiry, CraftGallery, FABRIC, REF_PHOTOS, WaButton, fab, type CraftPageProps } from "./shared";

const PRODUCT = "handmade tissue boxes";

const SPACES = ["Living rooms", "Bedrooms", "Offices", "Cars"];

const CUSTOM = ["Bulk Order Opportunities", "Fabric & pattern Selection", "Customised Designs", "Customised Quantities", "Handcrafted Finish"];

const BUYERS = [
  "Home décor and lifestyle retailers",
  "Gift shops and corporate gifting companies",
  "Wholesalers and distributors",
  "Online sellers and resellers",
  "Hotels and hospitality businesses",
  "Interior designers and décor businesses",
  "Event planners and bulk gifting buyers",
];

/** /handmade-tissue-boxes — soft and playful on mint: a fabric box with a billowing tissue, the custom options pulled out like sheets. */
export default function TissueBoxesPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp cx">
      {/* ================= HERO — the box and its tissue ================= */}
      <section className="cx-hero">
        <div className="cx-hero__in">
          <div className="cx-hero__copy">
            <CraftCrumb name={name} />
            <h1 className="cx-hero__title">Handmade <em>Tissue Boxes</em></h1>
            <p className="cx-hero__lede">No more boring tissue boxes around you.</p>
            <p className="cx-hero__text">
              Find the range of beautiful handmade tissue boxes to bring a creative touch to your surroundings. Crafted with hard cardboard boxes and decorated with elegant fabric, these boxes are a perfect combination of everyday functionality with creativity.
            </p>
            <div className="cx-hero__cta">
              <WaButton product={PRODUCT} className="cp-wa--teal" />
              <a className="cp-ghost cp-ghost--ink" href="#bulk">Bulk &amp; custom</a>
            </div>
          </div>

          <div className="cx-box" aria-hidden="true">
            <span className="cx-box__tissue"><i /><i /><i /></span>
            <span className="cx-box__top" style={fab(FABRIC.jaipur)}><span className="cx-box__slot" /></span>
            <span className="cx-box__front" style={fab(FABRIC.jaipur, "40% 60%")} />
            <span className="cx-box__side" style={fab(FABRIC.jaipur, "80% 40%")} />
            <span className="cx-box__shadow" />
          </div>
        </div>
      </section>

      {/* ================= TRADITIONAL PATTERNS, EVERY SPACE ================= */}
      <section className="cx-spaces">
        <div className="cx-spaces__in">
          <p className="cx-spaces__text">
            The colourful traditional patterns of these boxes add spark to your interiors. These eye-catching prints and designs are perfect for
          </p>
          <ul className="cx-spaces__list">
            {SPACES.map((s, i) => <li key={s} style={{ "--i": i } as React.CSSProperties}>{s}</li>)}
            <li className="cx-spaces__more" style={{ "--i": SPACES.length } as React.CSSProperties}>or any other spaces</li>
          </ul>
        </div>
      </section>

      {/* ================= ART OF FABRIC-COVERED CRAFTSMANSHIP ================= */}
      <section className="cx-art">
        <div className="cx-art__in">
          <p className="cp-kicker cp-kicker--ink">Art of Fabric-Covered Craftsmanship</p>
          <blockquote className="cx-art__quote">Sometimes it’s the smallest things that make a space feel complete.</blockquote>
          <p className="cp-prose cx-art__text">
            Our handmade tissue boxes are designed to turn your everyday necessity into a beautiful home decorative item. The elegantly fabric-wrapped boxes bring colour, pattern and charm of handicraft.
          </p>
        </div>
      </section>

      {/* ================= DESIGN REFERENCES ================= */}
      <CraftGallery photos={REF_PHOTOS.tissueBoxes} title={<>Boxes for <em>every room</em></>} wide>
        <p className="cp-prose">Rectangular and oval boxes in florals, block prints and checks: designs to start from, each made to order in the fabric you choose.</p>
      </CraftGallery>

      {/* ================= BULK — the sheets ================= */}
      <section className="cx-bulk" id="bulk">
        <div className="cx-bulk__in">
          <h2 className="cx-bulk__title">
            <span>Bulk Quantities.</span>
            <span><em>Custom Designs.</em></span>
            <span>Multiple Possibilities.</span>
          </h2>
          <p className="cp-prose cx-bulk__text">
            Are you looking to source handmade tissue boxes for your business or resell them? We welcome wholesale enquiries from businesses looking for customised fabric-covered tissue boxes. Reach out to us to explore available designs and discuss your requirements directly with our team. Share your idea with us as we provide 100% customisation as per your requirements that include
          </p>
          <ol className="cx-sheets">
            {CUSTOM.map((c, i) => (
              <li key={c} style={{ "--i": i } as React.CSSProperties}>
                <span className="cx-sheets__no">{i + 1}</span>{c}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= IDEAL FOR WHOLESALE & BUSINESS BUYERS ================= */}
      <section className="cx-buyers">
        <div className="cx-buyers__in">
          <header>
            <h2 className="cp-h2">Ideal for Wholesale <em>&amp; Business Buyers</em></h2>
            <p className="cp-prose">Our fabric-covered tissue boxes can be explored by:</p>
          </header>
          <ul className="cx-buyers__list">
            {BUYERS.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="teal" kicker="Wholesale enquiries" title={<>Reach out to <em>our team</em></>}>
        <p>Explore available designs and discuss your requirements directly with our team.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
