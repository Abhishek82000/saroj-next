"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import Modal from "@/components/ui/Modal";
import Portal from "@/components/ui/Portal";
import { useStore } from "@/components/shell/StoreProvider";
import CutPicker from "./CutPicker";
import VariantPicker, { type VariantState } from "./VariantPicker";
import LiveViewers from "./LiveViewers";
import Countdown from "./Countdown";
import { productHref } from "@/lib/product-api";
import { makes } from "@/lib/content";
import { discount } from "@/lib/price";
import { submitReview } from "@/lib/reviews";
import { inr, site, unitLabel } from "@/lib/site";
import { WHOLESALE_MIN_METRES } from "@/lib/wholesale";
import type { Product, ProductDetail } from "@/lib/types";

/** Handicraft orders of this many pieces or more are quoted on WhatsApp. */
const BULK_MOQ = 20;

/**
 * Everything interactive on a product page.
 *
 * With a `detail` from the API it follows the Laravel rules exactly: which
 * price column applies, how the length picker steps, whether the cart is a
 * login gate, whether GST is extra. Without one it falls back to the static
 * catalogue so the marketing pages keep working.
 */
export default function BuyBox({ p, detail }: { p: Product; detail?: ProductDetail }) {
  const { add, wishlist, toggleFav, say, user, openLogin, withLogin } = useStore();
  const live = detail?.live ?? p.live;
  const wholesale = detail?.mode === "wholesale";
  const mode = live?.cut.mode ?? (p.cut ? "length" : "quantity");

  const [variant, setVariant] = useState<VariantState | null>(null);
  /* product_stock (or the chosen variation's) caps every quantity on the page. */
  const stockKnown = variant?.stock ?? live?.stock;
  const stockLeft = stockKnown ?? 999;

  const minQty = live?.cut.min ?? p.cut?.min ?? 1;
  const maxQty = Math.min(live?.cut.max ?? p.cut?.max ?? 999, stockLeft);
  const stepQty = live?.cut.step ?? p.cut?.step ?? 1;

  /* Wholesale opens at its minimum; retail fabric opens at a useful 3 m. */
  const [qty, setQty] = useState(() => {
    if (mode === "enquiry") return 0;
    if (wholesale) return minQty;
    return mode === "length" ? Math.max(minQty, 3) : minQty;
  });

  const [guide, setGuide] = useState(false);
  const [ask, setAsk] = useState(false);
  const [stick, setStick] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const addRef = useRef<HTMLButtonElement>(null);

  /* A chosen variation overrides the price the page was rendered with. */
  const price = variant?.price?.selling ?? live?.price.selling ?? p.price;
  const mrp = variant?.price?.mrp ?? live?.price.mrp ?? p.mrp;
  const off = variant?.price?.discount ?? live?.price.discount ?? discount(p);
  const image = variant?.image ?? p.images[0].src;

  const total = price * (qty || 1);
  const saved = !!wishlist[wholesale ? "wholesale" : "retail"][p.slug];
  const soldOut = stockLeft <= 0 || p.stock === "out";
  /* The API renders without the visitor's session, so it always says "log in"
     for wholesale — only gate while nobody is actually logged in here. */
  const gateCart = !user && (detail?.requiresLogin ?? wholesale);

  /* Coupons are a retail offer only — wholesale has none. From the API, never made up. */
  const coupons = wholesale ? [] : detail?.coupons ?? [];

  /* For the box that points across to this product's other page. */
  const isMeter = live?.cut.unit === "meter";
  const unitShort = isMeter ? " m" : " pcs";
  const unitEach = isMeter ? "a meter" : "a piece";
  const tradeMin = live?.wholesale.minQty || WHOLESALE_MIN_METRES;

  useEffect(() => {
    const el = addRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([e]) => setStick(!e.isIntersecting && e.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Clamp to whatever the chosen variation actually has on the shelf. */
  useEffect(() => {
    if (mode === "enquiry") return;
    setQty((q) => Math.min(Math.max(q, minQty), Math.max(minQty, stockLeft)));
  }, [stockLeft, minQty, mode]);

  const onVariant = useCallback((state: VariantState) => setVariant(state), []);

  const addThis = () => {
    if (soldOut) { say("Out of stock just now"); return; }
    const line = {
      id: variant?.variationId ? `${p.slug}#${variant.variationId}` : p.slug,
      name: variant?.combination ? `${p.name} · ${variant.combination}` : p.name,
      price,
      unit: live?.cut.unit ?? p.unit,
      image,
      step: stepQty,
      qty: qty || 1,
      href: productHref(p.slug, wholesale),
      productId: live?.id ?? p.productId,
      variationId: variant?.variationId ?? null,
      minQty,
      ...(stockKnown != null ? { maxQty: stockKnown } : {}),
    };
    /* Wholesale pages fill the wholesale cart only, and only for a logged-in account. */
    if (wholesale) withLogin("Log in to add wholesale products to cart", () => add(line, "wholesale"));
    else add(line);
  };

  const copy = async (code: string) => {
    try { await navigator.clipboard?.writeText(code); } catch { /* the code is on screen anyway */ }
    setCopied(code); say(`${code} copied`);
    setTimeout(() => setCopied(null), 1800);
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const data = { title: p.name, text: `${inr(price)} ${unitLabel(p.unit)}`, url };
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share(data); return; } catch { /* dismissed */ }
    }
    try { await navigator.clipboard?.writeText(url); say("Link copied"); }
    catch { say("Copy the address from the bar above"); }
  };

  const enquiryHref = useMemo(() => {
    const url = typeof window !== "undefined" ? window.location.href : site.url;
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, I'd like to ask about ${p.name} — ${url}`)}`;
  }, [p.name]);

  /* Handicraft in bulk (BULK_MOQ+ pieces) is quoted on WhatsApp — the message
     carries the piece, its SKU, the chosen variation, price and link. */
  /* Only pieces marked product_is_handicraft = 1 in the admin. */
  const handicraft = !!live?.isHandicraft;
  const bulkHref = useMemo(() => {
    if (!handicraft) return "";
    const url = typeof window !== "undefined" ? window.location.href : site.url + productHref(p.slug, wholesale);
    const lines = [
      `Hi Saroj Textile, I'd like a bulk quote (${BULK_MOQ}+ pieces) for this handicraft:`,
      `Product: ${p.name}`,
      live?.sku ? `SKU: ${live.sku}` : "",
      variant?.combination ? `Variation: ${variant.combination}` : "",
      `Listed price: ${inr(price)} ${unitLabel(live?.cut.unit ?? p.unit)}`,
      `Quantity needed: ${Math.max(qty, BULK_MOQ)} pieces`,
      `Link: ${url}`,
    ].filter(Boolean);
    return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [handicraft, p.name, p.slug, p.unit, live?.sku, live?.cut.unit, variant?.combination, price, qty, wholesale]);

  return (
    <>
      {/* ---------- badges ---------- */}
      {(live?.label || (live?.inCarts ?? 0) > 0) && (
        <div className="st-pd__badges">
          {live?.label && <span className="st-pd__label">{live.label}</span>}
          {live && live.inCarts > 0 && (
            <span className="st-pd__hot">
              Selling fast — <b>{live.inCarts} {live.inCarts === 1 ? "person has" : "people have"}</b> this in their cart
            </span>
          )}
        </div>
      )}

      {/* ---------- price ---------- */}
      <div className="st-price">
        <b>{inr(price)}</b>
        {mrp > price && <s>{inr(mrp)}</s>}
        {off > 0 && <em>{off}% off</em>}
        <small>
          {unitLabel(live?.cut.unit ?? p.unit)} ·{" "}
          {/* Wholesale is quoted before GST; retail prices include it. */}
          {wholesale ? "GST extra" : "inclusive of all taxes"}
        </small>
      </div>

      <div className="st-live">
        <LiveViewers />
        {soldOut && <span><i /> Out of stock</span>}
      </div>

      {/* ---------- the other side of the counter ----------
          Each page points at this product's other page. Retail only points at
          wholesale when this product has a trade rate that actually saves. */}
      {live && mode !== "enquiry" && (
        wholesale ? (
          <div className="st-whole">
            <p>Ordering less than <b>{minQty}{unitShort}</b>? Buy this at the retail rate instead.</p>
            <Link href={productHref(p.slug, false)}>Retail →</Link>
          </div>
        ) : live.wholesale.available && live.wholesale.sellingPrice > 0 && live.wholesale.sellingPrice < price ? (
          <div className="st-whole">
            <p>
              {qty >= tradeMin
                ? <>At this {isMeter ? "length" : "quantity"} the wholesale rate is <b>{inr(live.wholesale.sellingPrice)} {unitEach}</b> — {inr(live.wholesale.sellingPrice * qty)} instead of {inr(total)}.</>
                : <>Taking <b>{tradeMin}{unitShort}</b> or more? The wholesale rate is {inr(live.wholesale.sellingPrice)} {unitEach}.</>}
            </p>
            <Link href={productHref(p.slug, true)}>Wholesale →</Link>
          </div>
        ) : null
      )}

      {/* Today's deal is a retail promo only — never on the wholesale page. */}
      {!wholesale && detail?.promo && (
        <Countdown seconds={detail.promo.seconds_remaining} code={detail.promo.code}
          description={detail.promo.description} />
      )}

      {/* <hr className="st-rule" /> */}

      {/* ---------- variations ---------- */}
      {detail && live && detail.variants.length > 0 && (
        <VariantPicker productId={live.id} groups={detail.variants} wholesale={wholesale} onChange={onVariant} />
      )}
      {/* ---------- how much ---------- */}
      {mode === "enquiry" ? (
        <div className="st-enquire">
          <p>This one is made to order. Tell us the colours and the print you want and we’ll quote it.</p>
          <a className="st-btn st-btn--solid" href={enquiryHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={16} fill="currentColor" strokeWidth={0} /> Enquire on WhatsApp
          </a>
        </div>
      ) : mode === "length" ? (
        <CutPicker
          p={{ ...p, price, cut: { min: minQty, max: maxQty, step: stepQty, wholesale: live?.wholesale.sellingPrice ?? 0 } }}
          value={qty}
          onChange={setQty}
          onOpenGuide={() => setGuide(true)}
          wholesale={wholesale}
        />
      ) : (
        <div className="st-cut">
          <div className="st-cut__row">
            <span className="st-qty-step">
              <button type="button" onClick={() => setQty(Math.max(minQty, qty - stepQty))}
                disabled={qty <= minQty} aria-label="One fewer">−</button>
              <input type="number" min={minQty} max={maxQty} value={qty} aria-label="Quantity"
                onChange={(e) => setQty(Math.max(minQty, Math.min(maxQty, parseInt(e.target.value, 10) || minQty)))} />
              <button type="button" aria-label="One more" onClick={() => {
                if (qty + stepQty > maxQty) { say("That’s all we have in stock"); return; }
                setQty(qty + stepQty);
              }}>+</button>
            </span>
            <span className="st-cut__unit">{live?.cut.unit ?? p.unit}</span>
            <span className="st-cut__sum"><b>{inr(total)}</b><small>{price} × {qty}</small></span>
          </div>
        </div>
      )}

      {/* ---------- buy ---------- */}
      {mode !== "enquiry" && (
        <div className="st-buy">
          {gateCart ? (
            <button type="button" className="st-btn st-btn--solid" style={{ flex: 1 }}
              onClick={() => openLogin("Log in to buy wholesale")}>
              Sign in to buy wholesale
            </button>
          ) : (
            <button ref={addRef} type="button" className="st-btn st-btn--solid" disabled={soldOut} onClick={addThis}>
              {soldOut ? "Sold out" : `Add to cart · ${inr(total)}`}
            </button>
          )}
          <button type="button" className={`st-heart${saved ? " on" : ""}`} aria-pressed={saved}
            aria-label="Save to wishlist" onClick={() => toggleFav(p, wholesale ? "wholesale" : "retail")}>
            <Icon name="heart" size={19} fill={saved ? "currentColor" : "none"} strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* ---------- handicraft in bulk ---------- */}
      {handicraft && mode !== "enquiry" && (
        <div className="st-whole st-whole--wa">
          <p>Need <b>{BULK_MOQ}+ pieces</b>? WhatsApp us for a bulk price on this piece.</p>
          <a href={bulkHref} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={14} fill="currentColor" strokeWidth={0} /> WhatsApp us
          </a>
        </div>
      )}

      {live?.wholesale.lFoldNote && (
        <p className="st-cart__note" style={{ marginTop: ".8rem" }}>
          Cut in an L fold, so a meter measures 95–98 cm.
        </p>
      )}

      {/* ---------- trust ---------- */}
      <div className="st-trust">
        <div>
          <Icon name="truck" size={17} />
          <b>{detail?.shipping.estimate ?? site.delivery.domestic}</b><small>to your door</small>
        </div>
        {wholesale ? (
          <div>
            <Icon name="shield" size={17} />
            <b>Minimum {detail?.shipping.minimum ?? `${minQty}m`}</b><small>per order</small>
          </div>
        ) : (
          <div>
            <Icon name="shield" size={17} />
            <b>Free over {inr(detail?.shipping.free_shipping_above ?? site.freeShippingOver)}</b><small>shipping</small>
          </div>
        )}
        <div><Icon name="lock" size={17} /><b>Safe checkout</b><small>UPI, cards, net banking</small></div>
      </div>

      {/* ---------- coupons ---------- */}
      {coupons.length > 0 && (
        <div className="st-offers">
          <p className="st-offers__head">
            <Icon name="gift" size={15} strokeWidth={1.7} /> Offers for you
            <span>{Math.min(coupons.length, 4)} available</span>
          </p>
          <div className="st-coupons">
            {coupons.slice(0, 4).map((c) => (
              <button type="button" key={c.code} className={`st-coupon${copied === c.code ? " copied" : ""}`}
                onClick={() => copy(c.code)}>
                <span className="st-coupon__ic" aria-hidden><Icon name="percent" size={16} strokeWidth={1.8} /></span>
                <span className="st-coupon__body">
                  <b>{c.description}</b>
                  <span className="st-coupon__row">
                    <code>{c.code}</code>
                    <em>{copied === c.code ? <><Icon name="check" size={12} strokeWidth={2.2} /> Copied</> : "Tap to copy"}</em>
                  </span>
                  <small>Valid till {c.valid_to}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="st-quiet">
        <button type="button" onClick={() => setAsk(true)}><Icon name="help" size={14} strokeWidth={1.6} /> Ask about this</button>
        {mode === "length" && <button type="button" onClick={() => setGuide(true)}><Icon name="ruler" size={14} strokeWidth={1.6} /> Meter guide</button>}
        <button type="button" onClick={share}><Icon name="share" size={14} strokeWidth={1.6} /> Share</button>
      </div>

      {/* ---------- sticky bar ---------- */}
      {mode !== "enquiry" && (
        <Portal>
          <div className={`st-stick${stick && !soldOut ? " on" : ""}`}>
            <div className="st-stick__ph">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" />
            </div>
            <div className="st-stick__t">
              <b>{p.short}</b>
              <small>{qty}{mode === "length" ? " m" : ""} · {inr(total)}</small>
            </div>
            {gateCart
              ? <button type="button" className="st-btn st-btn--solid" onClick={() => openLogin("Log in to buy wholesale")}>Sign in</button>
              : <button type="button" className="st-btn st-btn--solid" onClick={addThis}>Add to cart</button>}
          </div>
        </Portal>
      )}

      {/* ---------- meter guide ---------- */}
      <Modal open={guide} onClose={() => setGuide(false)} title="How much do I need?" wide>
        <p className="st-lede" style={{ marginTop: 0 }}>
          At 42 inches wide, these are the lengths our customers usually ask for.
          Tap a row and we’ll set the cut for you.
        </p>
        <table className="st-sizetable">
          <thead><tr><th>What you’re making</th><th>Length</th></tr></thead>
          <tbody>
            {makes.map((m) => (
              <tr key={m.name} style={{ cursor: "pointer" }}
                onClick={() => {
                  const cut = Math.min(Math.max(minQty, m.hi), maxQty);
                  setQty(cut); setGuide(false); say(cut < m.hi ? `Only ${maxQty} m in stock` : `Cut set to ${m.hi} m`);
                }}>
                <td>{m.name}</td>
                <td>{m.lo === m.hi ? `${m.lo} m` : `${m.lo}–${m.hi} m`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>

      <Modal open={ask} onClose={() => setAsk(false)} title="Ask about this">
        <AskForm onSent={() => { setAsk(false); say("Sent — usually answered the same day"); }} say={say} />
      </Modal>
    </>
  );
}

function AskForm({ onSent, say }: { onSent: () => void; say: (m: string) => void }) {
  const [contact, setContact] = useState("");
  const [question, setQuestion] = useState("");
  return (
    <>
      <p className="st-lede" style={{ marginTop: 0 }}>
        Colour, shrinkage, how it takes a dye — ask and someone at the Saroj Textilecounter answers, usually the same day.
      </p>
      <label className="st-field"><span>Phone or email</span>
        <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="95879 86226" /></label>
      <label className="st-field"><span>Your question</span>
        <textarea rows={4} value={question} onChange={(e) => setQuestion(e.target.value)}
          placeholder="Does the maroon bleed on the first wash?" /></label>
      <button type="button" className="st-btn st-btn--solid w-full"
        onClick={() => {
          if (!question.trim()) return say("Type your question first");
          if (!contact.trim()) return say("Add a phone or email so we can reply");
          onSent();
        }}>Send the question</button>
      <p className="st-cart__note center" style={{ marginTop: ".7rem" }}>
        Or WhatsApp <a href={`https://wa.me/${site.whatsapp}`} style={{ textDecoration: "underline" }}>{site.phone}</a>
      </p>
    </>
  );
}

const MAX_IMAGE_MB = 5;
const MAX_VIDEO_MB = 20;

/** Posts to /api/process/{productId}/reviews — the caller only opens this for a signed-in visitor. */
export function ReviewForm({ productId, onSent, say }: { productId?: number; onSent: () => void; say: (m: string) => void }) {
  const { user, openLogin } = useStore();
  const [score, setScore] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [image1, setImage1] = useState<File | null>(null);
  const [image2, setImage2] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  const pick = (set: (f: File | null) => void, maxMb: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f && f.size > maxMb * 1024 * 1024) {
      e.target.value = "";
      say(`Keep it under ${maxMb} MB`);
      return set(null);
    }
    set(f);
  };

  const post = async () => {
    if (!score) return say("Pick a rating first");
    if (!text.trim()) return say("Add a line about the fabric");
    if (!productId) return say("Reviews aren't open for this piece yet");
    if (!user?.token) return openLogin("Log in to write a review");
    setBusy(true);
    const r = await submitReview(productId, user.token, { rating: score, text, image1, image2, video });
    setBusy(false);
    if (!r.ok) return say(r.message);
    onSent();
  };

  const shown = hover || score;

  return (
    <div className="st-review">
      <div className="st-review__rate">
        <span className="st-review__label">Your rating</span>
        <div className="st-review__stars" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={score === i} aria-label={`${i} star${i > 1 ? "s" : ""}`}
              className={i <= shown ? "on" : undefined}
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(0)}
              onClick={() => setScore(i)}>★</button>
          ))}
        </div>
        <span className="st-review__word">{shown ? RATING_WORDS[shown] : "Tap a star"}</span>
      </div>

      <label className="st-field"><span>What did you make with it?</span>
        <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Three metres came out as a kurta with fabric to spare…" /></label>

      <div className="st-review__media">
        <span className="st-review__label">Photos or a video <em>optional</em></span>
        <div className="st-review__drops">
          <MediaPick label="Photo" hint={`Up to ${MAX_IMAGE_MB} MB`} accept="image/*" file={image1}
            onPick={pick(setImage1, MAX_IMAGE_MB)} onClear={() => setImage1(null)} />
          <MediaPick label="Photo" hint={`Up to ${MAX_IMAGE_MB} MB`} accept="image/*" file={image2}
            onPick={pick(setImage2, MAX_IMAGE_MB)} onClear={() => setImage2(null)} />
          <MediaPick label="Video" hint={`Up to ${MAX_VIDEO_MB} MB`} accept="video/*" file={video}
            onPick={pick(setVideo, MAX_VIDEO_MB)} onClear={() => setVideo(null)} />
        </div>
      </div>

      <button type="button" className="st-btn st-btn--solid w-full" disabled={busy} onClick={post}>
        {busy ? "Posting…" : "Post review"}
      </button>
    </div>
  );
}

const RATING_WORDS = ["", "Not for me", "Could be better", "It's okay", "Liked it", "Loved it"];

/** One upload tile: a dashed box that opens the file picker, then shows a preview of the pick with a remove button. */
function MediaPick({ label, hint, accept, file, onPick, onClear }: {
  label: string; hint: string; accept: string; file: File | null;
  onPick: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void;
}) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file) return setUrl(null);
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  if (file && url) {
    return (
      <div className="st-review__drop has">
        {file.type.startsWith("video/")
          ? <video src={url} muted playsInline />
          : <img src={url} alt="" />}
        <button type="button" className="st-review__clear" onClick={onClear} aria-label={`Remove ${label.toLowerCase()}`}>
          <Icon name="close" size={12} strokeWidth={2} />
        </button>
      </div>
    );
  }

  return (
    <label className="st-review__drop">
      <input type="file" accept={accept} onChange={onPick} />
      <Icon name="plus" size={18} strokeWidth={1.6} />
      <b>{label}</b>
      <small>{hint}</small>
    </label>
  );
}
