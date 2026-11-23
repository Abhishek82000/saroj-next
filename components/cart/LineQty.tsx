"use client";
import { useEffect, useSyncExternalStore } from "react";
import Icon from "@/components/ui/Icon";
import Portal from "@/components/ui/Portal";
import { useStore } from "@/components/shell/StoreProvider";
import { lessQty, moreQty, qtyLabel } from "@/lib/cart";
import type { CartLine } from "@/lib/types";

/* ------------------------------------------------------------------
   "Can't go lower" — when − would take a line under its minimum, the
   line's Remove button is flagged and a notice shows top right. One flag
   for the whole page, so the cart drawer and the /cart page agree.
   ------------------------------------------------------------------ */

type Flag = { id: string; name: string; text: string; n: number };

let flag: Flag | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const snapshot = () => flag;
const serverSnapshot = () => null;

/** How long the notice and the Remove highlight stay up. */
const FLAG_MS = 5000;

export function flagRemove(l: CartLine, text: string) {
  flag = { id: l.id, name: l.name, text, n: (flag?.n ?? 0) + 1 };
  clearTimeout(timer);
  timer = setTimeout(clearFlag, FLAG_MS);
  emit();
}

export function clearFlag(id?: string) {
  if (!flag || (id && flag.id !== id)) return;
  clearTimeout(timer);
  flag = null;
  emit();
}

export const useRemoveFlag = () => useSyncExternalStore(subscribe, snapshot, serverSnapshot);

/** One line's − qty + control: ½ m steps for fabric by the meter, 1 for the rest.
    − at the minimum flags the line's Remove button rather than going lower. */
export function LineQty({ l }: { l: CartLine }) {
  const { setQty, mode } = useStore();
  const r = lessQty(l, mode === "wholesale");
  const atMin = "error" in r;
  return (
    <span className={`st-qty${atMin ? " st-qty--min" : ""}`}>
      <button type="button" aria-label={atMin ? "At the minimum — remove instead" : "Less"}
        title={atMin ? "That's the minimum — use Remove to take it out" : undefined}
        onClick={() => {
          if ("error" in r) return flagRemove(l, r.error);
          clearFlag(l.id);
          setQty(l.id, r.qty);
        }}>−</button>
      <span aria-live="polite">{qtyLabel(l)}</span>
      <button type="button" aria-label="More" onClick={() => { clearFlag(l.id); setQty(l.id, moreQty(l)); }}>+</button>
    </span>
  );
}

/** A line's Remove button — pulses and turns red while its line is flagged. */
export function RemoveButton({ l, className, onRemoved }: { l: CartLine; className: string; onRemoved?: () => void }) {
  const { remove } = useStore();
  const f = useRemoveFlag();
  const hot = f?.id === l.id;
  return (
    <button
      /* A new key per flag restarts the pulse on every repeated − tap. */
      key={hot ? `hot-${f.n}` : "idle"}
      type="button"
      className={`${className}${hot ? " st-rm-hot" : ""}`}
      aria-label={`Remove ${l.name}`}
      onClick={() => { clearFlag(l.id); remove(l.id); onRemoved?.(); }}
    >
      {hot && <Icon name="trash" size={12} strokeWidth={2} />}
      Remove
    </button>
  );
}

/** The top-right notice — mounted once, in the shell. */
export default function RemoveNotice() {
  const { cart, remove } = useStore();
  const f = useRemoveFlag();
  const line = f ? cart.find((l) => l.id === f.id) : undefined;

  /* The line went (removed, mode switched) — nothing left to point at. */
  useEffect(() => { if (f && !line) clearFlag(f.id); }, [f, line]);
  /* Esc dismisses it. */
  useEffect(() => {
    if (!f) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") clearFlag(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [f]);

  const show = !!(f && line);
  return (
    <Portal>
      <div className={`st-rmnote${show ? " on" : ""}`} role="alert" aria-hidden={!show}
        onMouseEnter={() => clearTimeout(timer)}
        onMouseLeave={() => { if (flag) timer = setTimeout(clearFlag, FLAG_MS / 2); }}>
        {show && f && line && (
          <div key={f.n} className="st-rmnote__card">
            <span className="st-rmnote__ic" aria-hidden="true"><Icon name="trash" size={16} strokeWidth={1.8} /></span>
            <div className="st-rmnote__t">
              <b>Can&apos;t go any lower</b>
              <p>{f.text}</p>
              <small title={line.name}>{line.name} · {qtyLabel(line)}</small>
              <div className="st-rmnote__act">
                <button type="button" className="st-rmnote__rm" onClick={() => { clearFlag(); remove(line.id); }}>
                  Remove item
                </button>
                <button type="button" className="st-rmnote__keep" onClick={() => clearFlag()}>Keep it</button>
              </div>
            </div>
            <button type="button" className="st-rmnote__x" aria-label="Dismiss" onClick={() => clearFlag()}>
              <Icon name="close" size={14} strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    </Portal>
  );
}
