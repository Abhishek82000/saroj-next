import Icon from "@/components/ui/Icon";
import SalonWall from "./SalonWall";
import { CraftMore, CraftCrumb, CraftEnquiry, CraftRail, HeroPhotos, PrintRange, REF_PHOTOS, RefImg, WaButton, type CraftPageProps } from "./shared";

const PRODUCT = "handmade wall hangings";

const WH = REF_PHOTOS.wallHangings;

const CORNERS = ["Entrance", "Bedroom", "Living room", "Workspace"];

const OCCASIONS = ["Housewarmings", "Weddings", "Festive celebrations", "Special occasions"];

/** /handmade-wall-hangings — a limewashed gallery wall: reference photos up front, a salon hang, the prints, a toran of occasions. */
export default function WallHangingsPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp cw">
      {/* ================= HERO ================= */}
      <section className="cw-hero">
        <div className="cw-hero__in">
          <div className="cw-hero__copy">
            <CraftCrumb name={name} />
            <h1 className="cw-hero__title">Handmade Wall <em>Hangings</em></h1>
            <p className="cw-hero__lede">
              What about people visiting your house and suddenly starting to stare at a colourful decorated wall? That’s what our ideas were while designing our handmade wall hangings.
            </p>
            <div className="cw-hero__cta">
              <WaButton product={PRODUCT} />
              <a className="cp-ghost cp-ghost--ink" href="#your-design">Your design</a>
            </div>
          </div>
          <HeroPhotos main={WH[0]} alt={WH[1]} />
        </div>
      </section>

      {/* ================= THE DREAM — a salon hang of reference pieces ================= */}
      <section className="cw-dream">
        <div className="cw-dream__in">
          <div className="cw-wall">
            <SalonWall photos={REF_PHOTOS.wallHangings} />
          </div>
          <div className="cw-dream__copy">
            <p className="cp-kicker cp-kicker--ink">Crafted by creative artists</p>
            <p className="cw-dream__quote">
              We dreamed of creating an attractive space in your house/living room that catches all the attention that one can’t stop staring at.
            </p>
            <p className="cp-prose">
              We have designed some unique handmade wall hangings for your homes that bring colour, creativity and a touch of creativity to your wall. These wall hangings are crafted by the creative artists with beautiful fabrics and patterns to bring handmade charm to your home.
            </p>
          </div>
        </div>
      </section>

      {/* ================= THE BEAUTY OF HANDMADE WALL DECOR — every corner ================= */}
      <section className="cw-decor">
        <div className="cw-decor__in">
          <header className="cw-decor__head">
            <h2 className="cp-h2">The Beauty of <em>Handmade Wall Decor</em></h2>
            <p className="cp-prose">
              Every design we make is not just a decorative piece but also the result of creativity, handmade artistic skills, and craftsmanship. From colourful fabric patterns to product designs, these handmade products are made with attention to detail to add warmth and colours to your space.
            </p>
          </header>

          <p className="cw-decor__lead">We make our designs to suit every corner of your home</p>
          <ul className="cw-rooms">
            {CORNERS.map((c) => (
              <li className="cw-room" key={c}>
                <span className="cw-room__icon" aria-hidden="true"><Icon name="home" size={26} /></span>
                <span className="cw-room__name">{c}</span>
              </li>
            ))}
          </ul>
          <p className="cw-decor__foot">Whether it’s your entrance, bedroom, living room or your workspace; our wall hangings bring colours and creativity to your wall.</p>
        </div>
      </section>

      {/* ================= YOUR COLOURS — live picker ================= */}
      <PrintRange photo={WH[2]} product={PRODUCT} kicker="Your Colours" title={<>Hang it in <em>your print</em></>}>
        <p className="cp-prose">
          From colourful fabric patterns to product designs — pick a print to see it on the wall.
        </p>
      </PrintRange>

      {/* ================= GIFTING — a toran of occasions ================= */}
      <section className="cw-gift">
        <div className="cw-gift__in">
          <p className="cw-gift__text">Our collection also makes a thoughtful gifting option for</p>
          <ul className="cw-toran">
            {OCCASIONS.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </div>
      </section>

      {/* ================= MADE TO MATCH YOUR STYLE ================= */}
      <section className="cw-style" id="your-design">
        <div className="cw-style__in">
          <p className="cp-kicker cp-kicker--ink">Made to Match Your Style</p>
          <h2 className="cw-style__big">
            <span>Your Space,</span>
            <span><em>Your Colours,</em></span>
            <span>Your Design</span>
          </h2>
          <div className="cw-style__row">
            <div className="cw-style__art">
              <RefImg p={WH[4]} />
            </div>
            <div className="cw-style__body">
              <p className="cp-prose">
                Why choose all those regular wall hangings when you can customise them to suit your vibe? We provide 100% customisation to suit your requirements.
              </p>
              <ul className="cw-style__list">
                <li>Fabric colours &amp; patterns</li>
                <li>Decor designs</li>
                <li>Quantity</li>
              </ul>
              <p className="cp-prose">We are open to customisation enquiries and would love to explore your ideas.</p>
            </div>
          </div>
        </div>
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="madder" kicker="100% customisation" title={<>Connect with us on <em>WhatsApp</em></>}>
        <p>Connect with us on WhatsApp to browse available designs, share references, discuss quantity, pricing and more.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
