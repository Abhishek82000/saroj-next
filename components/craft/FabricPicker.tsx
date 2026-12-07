"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Icon from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { PRINTS, fab } from "./prints";
import { DeskOrganiser, JewelleryBox, WallHanging } from "./drawings";

const DRAW = { box: JewelleryBox, hanging: WallHanging, desk: DeskOrganiser } as const;

/**
 * "Fabric of your choice", made literal: pick one of the shop's prints and the
 * piece re-wraps itself in it, with a close-up of the cloth beside it. The
 * WhatsApp button carries the chosen print into the enquiry. The swatches are
 * a radio group (arrow keys move between them).
 */
export default function FabricPicker({ kind, product, kicker, title, children, initial = "ikat" }: {
  kind: keyof typeof DRAW;
  /** e.g. "handmade jewellery boxes" — goes into the WhatsApp message. */
  product: string;
  kicker: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  initial?: string;
}) {
  const start = Math.max(0, PRINTS.findIndex((p) => p.id === initial));
  const [i, setI] = useState(start);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const chosen = PRINTS[i];
  const Draw = DRAW[kind];

  const move = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + PRINTS.length) % PRINTS.length;
    setI(next);
    btns.current[next]?.focus();
  };

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi ${site.name}, I'd like to enquire about your ${product} in the ${chosen.name} print.`,
  )}`;

  return (
    <section className={`cp-pick cp-pick--${kind}`}>
      <div className="cp-pick__in">
        <div className="cp-pick__stage">
          <Draw src={chosen.src} key={chosen.id} className="cp-pick__draw" />
          <figure className="cp-pick__loupe">
            <span className="cp-pick__cloth" style={fab(chosen.src)} />
            <figcaption>{chosen.name}</figcaption>
          </figure>
        </div>

        <div className="cp-pick__copy">
          <p className="cp-kicker cp-kicker--ink">{kicker}</p>
          <h2 className="cp-h2">{title}</h2>
          {children}

          <div className="cp-pick__swatches" role="radiogroup" aria-label="Choose a print" onKeyDown={move}>
            {PRINTS.map((p, k) => (
              <button
                key={p.id}
                ref={(el) => { btns.current[k] = el; }}
                type="button"
                role="radio"
                aria-checked={k === i}
                tabIndex={k === i ? 0 : -1}
                className="cp-pick__sw"
                onClick={() => setI(k)}
                title={p.name}
              >
                <span className="cp-pick__swimg" style={fab(p.src)} />
                <span className="cp-pick__swname">{p.name}</span>
              </button>
            ))}
          </div>

          <p className="cp-pick__now" aria-live="polite">Showing <b>{chosen.name}</b> · one of {PRINTS.length} prints, with many more on request</p>
          <a className="cp-wa cp-pick__wa" href={wa} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={17} fill="currentColor" strokeWidth={0} />
            Ask about this print
          </a>
        </div>
      </div>
    </section>
  );
}
