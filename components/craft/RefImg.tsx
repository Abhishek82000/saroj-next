import Icon from "@/components/ui/Icon";
import type { RefPhoto } from "./prints";

/**
 * A design-reference photo: shown slightly enlarged from its top-left corner inside a clipped frame,
 * so the photo's bottom-right corner (where the source image carries a mark) never shows, with a
 * small "Design reference" tag sitting in that corner instead.
 */
export function RefImg({ p, className = "", eager = false }: { p: RefPhoto; className?: string; eager?: boolean }) {
  return (
    <figure className={`cp-ref ${className}`.trim()} style={{ aspectRatio: `${p.w} / ${p.h}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="cp-ref__img"
        src={p.src}
        alt={p.alt}
        width={p.w}
        height={p.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
      <figcaption className="cp-ref__tag">
        <Icon name="textile" size={12} />
        <span>Design reference</span>
      </figcaption>
    </figure>
  );
}
