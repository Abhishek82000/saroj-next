import FabricPicker from "./FabricPicker";
import { JewelleryBox } from "./drawings";
import { CraftMore, PrintImg, CraftCrumb, CraftEnquiry, CraftRail, PRINTS, WaButton, print, type CraftPageProps } from "./shared";

const PRODUCT = "handmade jewellery boxes";

const OPTIONS = [
  {
    title: "Customised Designs",
    text: "Being in the handicraft market, if you are tired of seeing the same products everywhere and have a unique idea or pattern of your own, we welcome custom design enquiries and help you explore available options to bring your ideas to life.",
  },
  {
    title: "Customised Quantity",
    text: "Whether you are looking to buy a small number of boxes or a larger quantity for gifting, events, or reselling, we are open to discussing your requirements.",
  },
  {
    title: "Handcrafted Details",
    text: "Each jewellery box is thoughtfully handmade, with fabric carefully selected and wrapped around its paper-based structure. The flexibility to choose your ideal combination of patterns, textures, and handcrafted finishing gives every piece its own distinctive charm.",
  },
];

const RIBBON = ["Handmade", "Paper-based structure", "Traditional print fabrics", "100% customisation for bulk orders"];

/** /handmade-jewellery-boxes-organisers — a velvet vitrine: an open box glowing on plum, a print picker, the custom options as compartments. */
export default function JewelleryBoxesPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp cj">
      {/* ================= HERO — the open box ================= */}
      <section className="cj-hero">
        <div className="cj-hero__in">
          <div className="cj-hero__copy">
            <CraftCrumb name={name} className="cp-crumb--light" />
            <p className="cp-kicker">Handmade · Paper-based · Fabric-covered</p>
            <h1 className="cj-hero__title">Handmade Jewellery <em>Boxes</em></h1>
            <p className="cj-hero__lede">Some things deserve more than ordinary storage.</p>
            <p className="cj-hero__text">
              Find a beautiful place to keep your precious jewellery with our handmade jewellery boxes. Unique jewellery boxes designed with paper-based structures and covered with traditional print fabrics designed to bring charm to your beautiful jewellery.
            </p>
            <div className="cj-hero__cta">
              <WaButton product={PRODUCT} className="cp-wa--brass" />
              <a className="cp-ghost" href="#prints">Choose a print</a>
            </div>
          </div>

          <div className="cj-hero__art">
            {/* two fabric swatches fanned behind the box */}
            <PrintImg p={print("madder")} context={PRODUCT} className="cj-hero__sw cj-hero__sw--a" eager />
            <PrintImg p={print("mustard")} context={PRODUCT} className="cj-hero__sw cj-hero__sw--b" eager />
            <JewelleryBox src={print("ikat").src} />
          </div>
        </div>
      </section>

      <div className="cp-ribbon cp-ribbon--plum" aria-hidden="true">
        <div className="cp-ribbon__track">
          {[...RIBBON, ...RIBBON, ...RIBBON, ...RIBBON].map((r, k) => <span key={k}>{r}</span>)}
        </div>
      </div>

      {/* ================= A PLACE FOR EVERY PIECE ================= */}
      <section className="cj-place">
        <div className="cj-place__in">
          <div className="cj-place__photos">
            {PRINTS.slice(0, 3).map((p, k) => (
              <PrintImg key={p.id} p={p} context={PRODUCT} className={`cj-place__ph cj-place__ph--${k}`} />
            ))}
          </div>
          <div className="cj-place__copy">
            <ul className="cj-place__tags" aria-label="Made for">
              <li>Earrings</li><li>Rings</li><li>Small accessories</li>
            </ul>
            <p className="cj-place__text">
              Made with creativity and beautiful prints and colours, these boxes offer lovely ways to organise your jewellery. For your favourite earrings, rings, and other small accessories, these boxes provide space to keep your items so you can find your smallest piece of jewellery in time.
            </p>
            <p className="cj-place__sign">
              These attractive handcrafted boxes are perfect for turning simple storage into <em>displays worth showcasing.</em>
            </p>
          </div>
        </div>
      </section>

      {/* ================= FABRIC OF YOUR CHOICE — live picker ================= */}
      <div id="prints">
        <FabricPicker kind="box" product={PRODUCT} kicker="01 · Fabric of your choice" title={<>Wrap it in <em>your print</em></>}>
          <p className="cp-prose">
            With our proven experience in textiles, we provide limitless options in prints, colours, and patterns to choose from for your unique product.
          </p>
        </FabricPicker>
      </div>

      {/* ================= MADE TO MATCH YOUR STYLE — the compartments ================= */}
      <section className="cj-style" id="make-it-yours">
        <div className="cj-style__in">
          <header className="cj-style__head">
            <p className="cp-kicker cp-kicker--ink">100% customisation for bulk orders</p>
            <h2 className="cp-h2">Made to Match <em>Your Style</em></h2>
            <p className="cp-prose">
              Why choose those regular, ordinary jewellery boxes? Can you have one in your own style? We provide 100% customisation options for bulk orders. So, if you are a retailer or a wholesaler looking to have a unique design of handmade jewellery boxes of your own, from fabric to designs that reflect your style or can be your signature product, we have something for you.
            </p>
          </header>

          <ol className="cj-tray">
            {OPTIONS.map((o, k) => (
              <li className="cj-tray__cell" key={o.title}>
                <span className="cj-tray__no">{String(k + 2).padStart(2, "0")}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="plum" kicker="Retailers & wholesalers" title={<>Your signature box, <em>made by hand</em></>}>
        <p>We welcome custom design enquiries and help you explore available options to bring your ideas to life.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
