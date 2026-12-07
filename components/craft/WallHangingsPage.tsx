import FabricPicker from "./FabricPicker";
import { WallHanging } from "./drawings";
import { CraftMore, PrintImg, CraftCrumb, CraftEnquiry, CraftRail, PRINTS, WaButton, fab, print, type CraftPageProps } from "./shared";

const PRODUCT = "handmade wall hangings";

/** The hero's bunting: one panel per print, each with its own length and cut. */
const PANELS = PRINTS.map((p, i) => ({
  src: p.src,
  h: [62, 84, 56, 92, 60, 78, 52][i],
  shape: (["flag", "scroll", "tassel", "scroll", "flag", "tassel", "flag"] as const)[i],
}));

const CORNERS = [
  { name: "Entrance", src: print("indigo").src },
  { name: "Bedroom", src: print("grey").src },
  { name: "Living room", src: print("ikat").src },
  { name: "Workspace", src: print("mustard").src },
];

const OCCASIONS = ["Housewarmings", "Weddings", "Festive celebrations", "Special occasions"];

/** /handmade-wall-hangings — a limewashed gallery wall: prints swaying on a cord, a salon hang, a live print picker, a toran of occasions. */
export default function WallHangingsPage({ slug, name, showCategory, handiCats }: CraftPageProps) {
  return (
    <main id="main" className="cp cw">
      {/* ================= HERO — panels on a cord ================= */}
      <section className="cw-hero">
        <div className="cw-cord" aria-hidden="true">
          <svg className="cw-cord__line" viewBox="0 0 1000 60" preserveAspectRatio="none">
            <path d="M0 8 Q500 70 1000 8" />
          </svg>
          <div className="cw-cord__panels">
            {PANELS.map((p, i) => {
              /* Hang each panel where the cord is: the path is a quadratic dip,
                 y = 8 + 124·t·(1−t) px across a 60px-tall SVG, and space-around
                 centres panel i at t = (i + ½) / n. */
              const t = (i + 0.5) / PANELS.length;
              const y = 8 + 124 * t * (1 - t) - 2;
              return (
                <span
                  key={i}
                  className={`cw-panel cw-panel--${p.shape}`}
                  style={{ "--h": `${p.h}%`, "--y": `${y.toFixed(1)}px`, "--i": i, ...fab(p.src) } as React.CSSProperties}
                />
              );
            })}
          </div>
        </div>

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
      </section>

      {/* ================= THE DREAM — a salon hang of prints ================= */}
      <section className="cw-dream">
        <div className="cw-dream__in">
          <div className="cw-salon">
            <span className="cw-salon__f cw-salon__f--1"><PrintImg p={print("ikat")} context={PRODUCT} /></span>
            <span className="cw-salon__f cw-salon__f--2"><PrintImg p={print("lemon")} context={PRODUCT} /></span>
            <span className="cw-salon__f cw-salon__f--3"><PrintImg p={print("indigo")} context={PRODUCT} /></span>
            <span className="cw-salon__f cw-salon__f--4"><PrintImg p={print("melon")} context={PRODUCT} /></span>
            <span className="cw-salon__f cw-salon__f--5"><PrintImg p={print("madder")} context={PRODUCT} /></span>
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
            {CORNERS.map((c, i) => (
              <li className="cw-room" key={c.name} style={{ "--i": i } as React.CSSProperties}>
                <WallHanging src={c.src} className="cw-room__piece" />
                <span className="cw-room__name">{c.name}</span>
              </li>
            ))}
          </ul>
          <p className="cw-decor__foot">Whether it’s your entrance, bedroom, living room or your workspace; our wall hangings bring colours and creativity to your wall.</p>
        </div>
      </section>

      {/* ================= YOUR COLOURS — live picker ================= */}
      <FabricPicker kind="hanging" product={PRODUCT} initial="madder" kicker="Your Colours" title={<>Hang it in <em>your print</em></>}>
        <p className="cp-prose">
          From colourful fabric patterns to product designs — pick a print to see it on the wall.
        </p>
      </FabricPicker>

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
      </section>

      <CraftMore slug={slug} />


      <CraftEnquiry product={PRODUCT} tone="madder" kicker="100% customisation" title={<>Connect with us on <em>WhatsApp</em></>}>
        <p>Connect with us on WhatsApp to browse available designs, share references, discuss quantity, pricing and more.</p>
      </CraftEnquiry>

      <CraftRail show={showCategory} cats={handiCats} />
    </main>
  );
}
