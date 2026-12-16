import FabricPicker from "./FabricPicker";
import { DeskOrganiser } from "./drawings";
import { CraftMore, PrintImg, CraftCrumb, CraftEnquiry, CraftGallery, CraftRail, PRINTS, REF_PHOTOS, WaButton, fab, print, type CraftPageProps } from "./shared";

const PRODUCT = "handmade desk organisers";

const HOLDS = ["Stationery", "Pens", "Notebooks", "Small essentials"];
const GIFTING = ["Corporate gifting", "Employee welcome", "Promotional gifting"];

const BUSINESSES = ["Retail Stores", "Corporate Buyers", "Gift Shops", "Wholesalers & Resellers", "Online Businesses", "Educational Institutions"];

const CUSTOM = ["Fabric", "Prints", "Design patterns", "Quantity"];

/** /handmade-desk-organisers — a blueprint workbench: the organiser drawn with callouts, a swatch strip, a print picker, the businesses as fabric-fronted drawers. */
export default function DeskOrganisersPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp cd">
      {/* ================= HERO — the blueprint ================= */}
      <section className="cd-hero">
        <div className="cd-hero__in">
          <div className="cd-hero__copy">
            <CraftCrumb name={name} className="cp-crumb--light" />
            <p className="cp-kicker">Workspace · Handmade</p>
            <h1 className="cd-hero__title">Handmade Desk <em>Organisers</em></h1>
            <p className="cd-hero__lede">
              Are we not habitual to leave our work things around and search for hours when needed? Our Handmade Desk Organiser solves this problem for you.
            </p>
            <p className="cd-hero__text">
              Designing your workspace with colourful handmade decors makes a significant impact on overall satisfaction and boosts your productivity and creativity.
            </p>
            <div className="cd-hero__cta">
              <WaButton product={PRODUCT} className="cp-wa--brass" />
              <a className="cp-ghost" href="#prints">Choose a print</a>
            </div>
          </div>

          <div className="cd-draw" aria-hidden="true">
            <PrintImg p={print("mustard")} context={PRODUCT} className="cd-draw__swatch cd-draw__swatch--a" eager />
            <PrintImg p={print("madder")} context={PRODUCT} className="cd-draw__swatch cd-draw__swatch--b" eager />
            <DeskOrganiser src={print("indigo").src} />
            <span className="cd-call cd-call--a">Hand-printed textiles</span>
            <span className="cd-call cd-call--b">Carefully selected materials</span>
            <span className="cd-call cd-call--c">Contemporary design</span>
          </div>
        </div>
        <div className="cd-ruler" aria-hidden="true" />
      </section>

      {/* ================= TRADITION × CONTEMPORARY — over a strip of prints ================= */}
      <section className="cd-blend">
        <div className="cd-strip">
          {PRINTS.map((p) => <PrintImg key={p.id} p={p} context={PRODUCT} />)}
        </div>
        <div className="cd-blend__in">
          <p className="cd-blend__text">
            Wrapped in hand-printed textiles and crafted from carefully selected materials, each organiser combines <em>traditional Indian textile techniques</em> with <em>practical contemporary design.</em>
          </p>
        </div>
      </section>

      {/* ================= FUNCTIONAL DESIGNS — the spec sheet ================= */}
      <section className="cd-spec">
        <div className="cd-spec__in">
          <header className="cd-spec__head">
            <h2 className="cp-h2">Functional Designs with <em>Handmade Charm</em></h2>
            <p className="cp-prose">
              An organised workspace makes your life easier. Our handmade organiser provides convenience to your work and enough space to arrange your stationery, pen, notebooks and other small essentials. We design a range of beautiful handmade fabric-covered desk organisers that add a personal touch to your office decor.
            </p>
          </header>

          <dl className="cd-sheet">
            <div className="cd-sheet__row">
              <dt>Space for</dt>
              <dd><ul>{HOLDS.map((h) => <li key={h}>{h}</li>)}</ul></dd>
            </div>
            <div className="cd-sheet__row">
              <dt>Ideal for</dt>
              <dd><ul>{GIFTING.map((g) => <li key={g}>{g}</li>)}</ul></dd>
            </div>
            <div className="cd-sheet__row">
              <dt>Finish</dt>
              <dd>Handmade, fabric-covered</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ================= DESIGN REFERENCES ================= */}
      <CraftGallery photos={REF_PHOTOS.deskOrganisers} title={<>On the <em>desk</em></>}>
        <p className="cp-prose">Organisers with compartments and drawers, and pen holders to match: designs to start from, each made to order in your print.</p>
      </CraftGallery>

      {/* ================= PICK A PRINT ================= */}
      <div id="prints">
        <FabricPicker kind="desk" product={PRODUCT} initial="indigo" kicker="Hand-printed textiles" title={<>Your desk, <em>your print</em></>}>
          <p className="cp-prose">
            Each organiser is wrapped in hand-printed textiles. Pick a print to see it on the organiser.
          </p>
        </FabricPicker>
      </div>

      {/* ================= A GREAT ADDITION — the drawers ================= */}
      <section className="cd-range">
        <div className="cd-range__in">
          <header>
            <h2 className="cp-h2">A Great Addition to <em>Your Product Range</em></h2>
            <p className="cp-prose">Our handmade desk organisers are suitable for businesses in different categories:</p>
          </header>
          <ul className="cd-drawers">
            {BUSINESSES.map((b, k) => (
              <li key={b}>
                <span className="cd-drawers__label" style={fab(PRINTS[k % PRINTS.length].src)} aria-hidden="true" />
                <span className="cd-drawers__pull" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= CUSTOMISE YOUR BULK COLLECTION ================= */}
      <section className="cd-custom" id="custom">
        <div className="cd-custom__in">
          <div>
            <p className="cp-kicker cp-kicker--ink">100% customisation</p>
            <h2 className="cp-h2">Customise Your <em>Bulk Collection</em></h2>
          </div>
          <div>
            <p className="cp-prose">
              We understand that every business has different product requirements; that’s where we help you. We provide 100% customisation in the product in the sense of fabric, prints, design patterns or quantity. We are also open for your ideas and give them a life that suits your needs. We welcome enquiries for customised desk organiser orders.
            </p>
            <ul className="cd-checks">
              {CUSTOM.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="indigo" kicker="Customised orders" title={<>Connect with us on <em>WhatsApp</em></>}>
        <p>Explore available designs, request product pictures, share customisation ideas, and enquire about wholesale pricing and order quantities.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
