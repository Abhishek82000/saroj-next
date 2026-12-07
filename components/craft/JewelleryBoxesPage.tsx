import { CraftBazaar, CraftCrumb, CraftEnquiry, FABRIC, WaButton, fab, type CraftPageProps } from "./shared";

const PRODUCT = "handmade jewellery boxes";

const OPTIONS = [
  {
    title: "Fabric of your choice",
    text: "With our proven experience in textiles, we provide limitless options in prints, colours, and patterns to choose from for your unique product.",
  },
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

/** /handmade-jewellery-boxes-organisers — a velvet vitrine: an open box glowing on plum, its compartments carrying the custom options. */
export default function JewelleryBoxesPage({ name, showCategory, categories }: CraftPageProps) {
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
              <a className="cp-ghost" href="#make-it-yours">Make it yours</a>
            </div>
          </div>

          <div className="cj-box" aria-hidden="true">
            <span className="cj-box__glow" />
            <div className="cj-box__lid" style={fab(FABRIC.kalamkari)}><span className="cj-box__mirror" /></div>
            <div className="cj-box__body" style={fab(FABRIC.kalamkari, "30% 70%")}>
              <div className="cj-box__tray">
                <span className="cj-cell"><i className="cj-ring" /><i className="cj-ring cj-ring--b" /></span>
                <span className="cj-cell"><i className="cj-drop" /><i className="cj-drop cj-drop--b" /></span>
                <span className="cj-cell cj-cell--wide"><i className="cj-chain" /></span>
                <span className="cj-cell"><i className="cj-stud" /><i className="cj-stud cj-stud--b" /><i className="cj-stud cj-stud--c" /></span>
                <span className="cj-cell"><i className="cj-ring cj-ring--c" /></span>
              </div>
            </div>
            <span className="cj-spark cj-spark--1" /><span className="cj-spark cj-spark--2" /><span className="cj-spark cj-spark--3" />
          </div>
        </div>
      </section>

      {/* ================= A PLACE FOR EVERY PIECE ================= */}
      <section className="cj-place">
        <div className="cj-place__in">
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
      </section>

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
            {OPTIONS.map((o, i) => (
              <li className="cj-tray__cell" key={o.title}>
                <span className="cj-tray__no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CraftEnquiry product={PRODUCT} tone="plum" kicker="Retailers & wholesalers" title={<>Your signature box, <em>made by hand</em></>}>
        <p>We welcome custom design enquiries and help you explore available options to bring your ideas to life.</p>
      </CraftEnquiry>

      <CraftBazaar show={showCategory} categories={categories} />
    </main>
  );
}
