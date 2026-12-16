"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import Icon from "@/components/ui/Icon";
import type { RefPhoto } from "./prints";
import { RefImg } from "./RefImg";

/**
 * A salon hang of reference photos on a limewashed wall: each frame hangs from a nail on a wire,
 * and opens the photo large in a dialog (arrow keys step through, Esc or a click outside closes).
 */
export default function SalonWall({ photos }: { photos: RefPhoto[] }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);

  const open = (k: number) => { setAt(k); dlg.current?.showModal(); };
  const step = (d: number) => setAt((k) => (k + d + photos.length) % photos.length);
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };
  const p = photos[at];

  return (
    <>
      <div className="cw-salon">
        {photos.map((ph, k) => (
          <button
            key={ph.id}
            type="button"
            className={`cw-salon__f cw-salon__f--${k + 1}`}
            onClick={() => open(k)}
            aria-label={`${ph.alt} (${k + 1} of ${photos.length}), view larger`}
          >
            <RefImg p={ph} />
          </button>
        ))}
      </div>

      <dialog
        ref={dlg}
        className="cw-view"
        aria-label={p.alt}
        onKeyDown={keys}
        onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}
      >
        <div className="cw-view__stage">
          <RefImg p={p} key={p.id} eager className="cw-view__ph" />
          <button type="button" className="cw-view__btn cw-view__btn--close" onClick={() => dlg.current?.close()} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
          <button type="button" className="cw-view__btn cw-view__btn--prev" onClick={() => step(-1)} aria-label="Previous photo">
            <Icon name="left" size={22} />
          </button>
          <button type="button" className="cw-view__btn cw-view__btn--next" onClick={() => step(1)} aria-label="Next photo">
            <Icon name="right" size={22} />
          </button>
          <span className="cw-view__count" aria-hidden="true">{at + 1} / {photos.length}</span>
        </div>
      </dialog>
    </>
  );
}
